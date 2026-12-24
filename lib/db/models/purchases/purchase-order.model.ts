
import "server-only";
import mongoose, { Schema, type InferSchemaType } from "mongoose";

const purchaseOrderItemSchema = new Schema(
  {
    variantId: {
      type: Schema.Types.ObjectId,
      ref: "ProductVariant",
      required: true,
    },

    productName: {
      type: String,
      required: true,
      trim: true,
    },

    variantName: {
      type: String,
      required: true,
      trim: true,
    },

    sku: {
      type: String,
      required: true,
      trim: true,
    },

    orderedQuantity: {
      type: Number,
      required: true,
      min: 1,
      validate: Number.isInteger,
    },

    receivedQuantity: {
      type: Number,
      default: 0,
      min: 0,
      validate: Number.isInteger,
    },

    unitCostCents: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isInteger,
    },

    lineTotalCents: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isInteger,
    },
  },
  {
    _id: false,
  },
);

const purchaseOrderSchema = new Schema(
  {
    purchaseOrderNumber: {
      type: String,
      required: true,
      trim: true,
    },

    supplierId: {
      type: Schema.Types.ObjectId,
      ref: "Supplier",
      required: true,
    },

    storeId: {
      type: Schema.Types.ObjectId,
      ref: "Store",
      required: true,
    },

    items: {
      type: [purchaseOrderItemSchema],
      required: true,
      validate: {
        validator: (items: unknown[]) => items.length > 0,
        message: "A purchase order must contain at least one item",
      },
    },

    subtotalCents: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isInteger,
    },

    discountCents: {
      type: Number,
      default: 0,
      min: 0,
      validate: Number.isInteger,
    },

    totalCents: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isInteger,
    },

    status: {
      type: String,
      enum: [
        "DRAFT",
        "ORDERED",
        "PARTIALLY_RECEIVED",
        "RECEIVED",
        "CANCELLED",
      ],
      default: "DRAFT",
      required: true,
    },

    orderedAt: {
      type: Date,
      default: undefined,
    },

    expectedDeliveryAt: {
      type: Date,
      default: undefined,
    },

    receivedAt: {
      type: Date,
      default: undefined,
    },

    notes: {
      type: String,
      trim: true,
      default: "",
      maxlength: 1000,
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// Purchase order numbers must be unique within a store.
purchaseOrderSchema.index(
  { storeId: 1, purchaseOrderNumber: 1 },
  { unique: true },
);

// Retrieve a supplier's purchase history.
purchaseOrderSchema.index({
  storeId: 1,
  supplierId: 1,
  createdAt: -1,
});

// Retrieve recent purchase orders for a store.
purchaseOrderSchema.index({
  storeId: 1,
  createdAt: -1,
});

export type PurchaseOrderItemDocument =
  InferSchemaType<typeof purchaseOrderItemSchema>;

export type PurchaseOrderDocument =
  InferSchemaType<typeof purchaseOrderSchema>;

export const PurchaseOrderModel =
  mongoose.models.PurchaseOrder ||
  mongoose.model("PurchaseOrder", purchaseOrderSchema);
