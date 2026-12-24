import mongoose, { Types } from "mongoose";

import connectToDatabase  from "@/lib/db/mongoose";
import { ProductVariantModel } from "../db/models/products/product-variant.model";
import { InventoryModel } from "../db/models/inventory/inventory.model";
import { StockMovementModel } from "../db/models/inventory/inventory-movement.model";
import { StoreModel } from "../db/models/stores/store.model";



type MovementType =
  | "opening_balance"
  | "purchase_receipt"
  | "sale"
  | "customer_return"
  | "adjustment"
  | "transfer_in"
  | "transfer_out";

type ReferenceType =
  | "opening_balance"
  | "purchase"
  | "sale"
  | "return"
  | "adjustment"
  | "transfer";

type StockOperationInput = {
  storeId: string | Types.ObjectId;
  variantId: string | Types.ObjectId;
  quantityDelta: number;
  type: MovementType;
  referenceType: ReferenceType;
  referenceId?: string | Types.ObjectId;
  unitCostCents?: number;
  note?: string;
  idempotencyKey?: string;
};

type QuantityInput = {
  storeId: string | Types.ObjectId;
  variantId: string | Types.ObjectId;
  quantity: number;
  referenceId?: string | Types.ObjectId;
  unitCostCents?: number;
  idempotencyKey?: string;
};

export class InventoryError extends Error {
  constructor(
    message: string,
    public readonly code: string
  ) {
    super(message);
    this.name = "InventoryError";
  }
}

function toObjectId(
  value: string | Types.ObjectId,
  fieldName: string
): Types.ObjectId {
  if (value instanceof Types.ObjectId) {
    return value;
  }

  if (!Types.ObjectId.isValid(value)) {
    throw new InventoryError(
      `Invalid ${fieldName}`,
      "INVALID_ID"
    );
  }

  return new Types.ObjectId(value);
}

function validatePositiveQuantity(quantity: number): void {
  if (!Number.isSafeInteger(quantity) || quantity <= 0) {
    throw new InventoryError(
      "Quantity must be a positive safe integer",
      "INVALID_QUANTITY"
    );
  }
}

function validateOptionalCost(cost?: number): void {
  if (
    cost !== undefined &&
    (!Number.isSafeInteger(cost) || cost < 0)
  ) {
    throw new InventoryError(
      "Unit cost must be a non-negative safe integer",
      "INVALID_UNIT_COST"
    );
  }
}

async function assertActiveReferences(
  storeId: Types.ObjectId,
  variantId: Types.ObjectId,
  session: mongoose.ClientSession
): Promise<void> {
  const [store, variant] = await Promise.all([
    StoreModel.exists({
      _id: storeId,
      isActive: true,
    }).session(session),

    ProductVariantModel.exists({
      _id: variantId,
      isActive: true,
    }).session(session),
  ]);

  if (!store) {
    throw new InventoryError(
      "Store not found or inactive",
      "STORE_NOT_FOUND"
    );
  }

  if (!variant) {
    throw new InventoryError(
      "Product variant not found or inactive",
      "VARIANT_NOT_FOUND"
    );
  }
}

/**
 * The central operation used by all stock-changing functions.
 *
 * Inventory balance and movement history are written
 * in one MongoDB transaction.
 */
async function applyStockMovement(
  input: StockOperationInput
) {
  await connectToDatabase();

  const storeId = toObjectId(input.storeId, "store ID");
  const variantId = toObjectId(input.variantId, "variant ID");

  if (
    !Number.isSafeInteger(input.quantityDelta) ||
    input.quantityDelta === 0
  ) {
    throw new InventoryError(
      "Quantity change must be a non-zero safe integer",
      "INVALID_QUANTITY_DELTA"
    );
  }

  validateOptionalCost(input.unitCostCents);

  const referenceId = input.referenceId
    ? toObjectId(input.referenceId, "reference ID")
    : undefined;

  const idempotencyKey = input.idempotencyKey?.trim();

  if (idempotencyKey !== undefined && idempotencyKey.length === 0) {
    throw new InventoryError(
      "Idempotency key cannot be empty",
      "INVALID_IDEMPOTENCY_KEY"
    );
  }

  const session = await mongoose.startSession();

  try {
    let result:
      | {
          inventory: NonNullable<
            Awaited<ReturnType<typeof InventoryModel.findOne>>
          >;
          movement: InstanceType<typeof StockMovementModel>;
        }
      | undefined;

    await session.withTransaction(
      async () => {
        await assertActiveReferences(
          storeId,
          variantId,
          session
        );

        // If this operation was already processed, return it
        // rather than changing stock a second time.
        if (idempotencyKey) {
          const existingMovement =
            await StockMovementModel.findOne({
              idempotencyKey,
            }).session(session);

          if (existingMovement) {
            const sameOperation =
              existingMovement.storeId.equals(storeId) &&
              existingMovement.variantId.equals(variantId) &&
              existingMovement.quantityDelta === input.quantityDelta &&
              existingMovement.type === input.type &&
              existingMovement.referenceType === input.referenceType &&
              String(existingMovement.referenceId ?? "") ===
                String(referenceId ?? "");

            if (!sameOperation) {
              throw new InventoryError(
                "This idempotency key was already used for a different operation",
                "IDEMPOTENCY_KEY_CONFLICT"
              );
            }

            const currentInventory =
              await InventoryModel.findOne({
                storeId,
                variantId,
              }).session(session);

            if (!currentInventory) {
              throw new InventoryError(
                "Inventory record is missing for an existing movement",
                "INVENTORY_RECORD_MISSING"
              );
            }

            result = {
              inventory: currentInventory,
              movement: existingMovement,
            };

            return;
          }
        }

        let inventory;

        if (input.quantityDelta > 0) {
          // Add stock. Upsert creates the balance if it does
          // not exist yet.
          inventory = await InventoryModel.findOneAndUpdate(
            { storeId, variantId },
            {
              $inc: {
                quantityOnHand: input.quantityDelta,
              },
              $setOnInsert: {
                storeId,
                variantId,
              },
            },
            {
              new: true,
              upsert: true,
              session,
              runValidators: true,
              setDefaultsOnInsert: true,
            }
          );
        } else {
          // Remove stock only if enough units are available.
          inventory = await InventoryModel.findOneAndUpdate(
            {
              storeId,
              variantId,
              quantityOnHand: {
                $gte: Math.abs(input.quantityDelta),
              },
            },
            {
              $inc: {
                quantityOnHand: input.quantityDelta,
              },
            },
            {
              new: true,
              session,
              runValidators: true,
            }
          );

          if (!inventory) {
            const currentInventory =
              await InventoryModel.findOne({
                storeId,
                variantId,
              }).session(session);

            const availableQuantity =
              currentInventory?.quantityOnHand ?? 0;

            throw new InventoryError(
              `Insufficient stock. Available: ${availableQuantity}`,
              "INSUFFICIENT_STOCK"
            );
          }
        }

        const [movement] = await StockMovementModel.create(
          [
            {
              storeId,
              variantId,
              quantityDelta: input.quantityDelta,
              quantityAfter: inventory.quantityOnHand,
              type: input.type,
              referenceType: input.referenceType,
              referenceId,
              unitCostCents: input.unitCostCents,
              note: input.note,
              idempotencyKey,
            },
          ],
          { session }
        );

        result = {
          inventory,
          movement,
        };
      },
      {
        readConcern: { level: "snapshot" },
        writeConcern: { w: "majority" },
      }
    );

    if (!result) {
      throw new InventoryError(
        "Stock operation did not complete",
        "STOCK_OPERATION_FAILED"
      );
    }

    return result;
  } finally {
    await session.endSession();
  }
}

/**
 * Read current stock for one variant in one store.
 */
export async function getStock(input: {
  storeId: string | Types.ObjectId;
  variantId: string | Types.ObjectId;
}) {
  await connectToDatabase();

  const storeId = toObjectId(input.storeId, "store ID");
  const variantId = toObjectId(input.variantId, "variant ID");

  const inventory = await InventoryModel.findOne({
    storeId,
    variantId,
  }).lean();

  return {
    quantityOnHand: inventory?.quantityOnHand ?? 0,
  };
}

/**
 * Receive new stock.
 */
export async function receiveStock(input: QuantityInput) {
  validatePositiveQuantity(input.quantity);

  return applyStockMovement({
    storeId: input.storeId,
    variantId: input.variantId,
    quantityDelta: input.quantity,
    type: "purchase_receipt",
    referenceType: "purchase",
    referenceId: input.referenceId,
    unitCostCents: input.unitCostCents,
    idempotencyKey: input.idempotencyKey,
  });
}

/**
 * Correct stock after a physical stock count.
 *
 * quantityDelta can be positive or negative.
 * Example: -2 means the physical count is two units lower.
 */
export async function adjustStock(input: {
  storeId: string | Types.ObjectId;
  variantId: string | Types.ObjectId;
  quantityDelta: number;
  note: string;
  idempotencyKey?: string;
}) {
  const note = input.note.trim();

  if (!note) {
    throw new InventoryError(
      "An adjustment reason is required",
      "ADJUSTMENT_REASON_REQUIRED"
    );
  }

  return applyStockMovement({
    storeId: input.storeId,
    variantId: input.variantId,
    quantityDelta: input.quantityDelta,
    type: "adjustment",
    referenceType: "adjustment",
    note,
    idempotencyKey: input.idempotencyKey,
  });
}

/**
 * Deduct stock for a sale.
 */
export async function recordSale(input: QuantityInput) {
  validatePositiveQuantity(input.quantity);

  if (!input.referenceId) {
    throw new InventoryError(
      "A sale reference ID is required",
      "SALE_REFERENCE_REQUIRED"
    );
  }

  if (!input.idempotencyKey?.trim()) {
    throw new InventoryError(
      "A sale idempotency key is required",
      "IDEMPOTENCY_KEY_REQUIRED"
    );
  }

  return applyStockMovement({
    storeId: input.storeId,
    variantId: input.variantId,
    quantityDelta: -input.quantity,
    type: "sale",
    referenceType: "sale",
    referenceId: input.referenceId,
    idempotencyKey: input.idempotencyKey,
  });
}

/**
 * Restore stock for a customer return.
 */
export async function recordReturn(input: QuantityInput) {
  validatePositiveQuantity(input.quantity);

  if (!input.referenceId) {
    throw new InventoryError(
      "A return reference ID is required",
      "RETURN_REFERENCE_REQUIRED"
    );
  }

  if (!input.idempotencyKey?.trim()) {
    throw new InventoryError(
      "A return idempotency key is required",
      "IDEMPOTENCY_KEY_REQUIRED"
    );
  }

  return applyStockMovement({
    storeId: input.storeId,
    variantId: input.variantId,
    quantityDelta: input.quantity,
    type: "customer_return",
    referenceType: "return",
    referenceId: input.referenceId,
    idempotencyKey: input.idempotencyKey,
  });
}