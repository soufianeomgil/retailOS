
import "server-only";
import mongoose, { Schema, type InferSchemaType } from "mongoose";

const stockMovementSchema = new Schema(
  {
    inventoryId: {
      type: Schema.Types.ObjectId,
      ref: "Inventory",
      required: true,
    },

    variantId: {
      type: Schema.Types.ObjectId,
      ref: "ProductVariant",
      required: true,
    },

    storeId: {
      type: Schema.Types.ObjectId,
      ref: "Store",
      required: true,
    },

    type: {
      type: String,
      enum: [
        "RECEIVE",
        "ADJUSTMENT",
        "SALE",
        "RETURN",
        "TRANSFER_IN",
        "TRANSFER_OUT",
      ],
      required: true,
    },

    // Positive = stock increases. Negative = stock decreases.
    quantityChange: {
      type: Number,
      required: true,
      validate: {
        validator: (value: number) =>
          Number.isInteger(value) && value !== 0,
        message: "Quantity change must be a non-zero integer",
      },
    },

    // Stock level immediately before this movement.
    quantityBefore: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isInteger,
    },

    // Stock level immediately after this movement.
    quantityAfter: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isInteger,
    },

    reason: {
      type: String,
      trim: true,
      default: "",
      maxlength: 500,
    },

    referenceType: {
      type: String,
      enum: [
        "PURCHASE",
        "SALE",
        "RETURN",
        "MANUAL_ADJUSTMENT",
        "TRANSFER",
      ],
      default: undefined,
    },

    referenceId: {
      type: Schema.Types.ObjectId,
      default: undefined,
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

// Inventory movement history, newest first.
stockMovementSchema.index({
  inventoryId: 1,
  createdAt: -1,
});

// All stock movements belonging to a store.
stockMovementSchema.index({
  storeId: 1,
  createdAt: -1,
});

// Find movements related to a particular transaction.
stockMovementSchema.index({
  referenceType: 1,
  referenceId: 1,
});

export type StockMovementDocument =
  InferSchemaType<typeof stockMovementSchema>;

export const StockMovementModel =
  mongoose.models.StockMovement ||
  mongoose.model("StockMovement", stockMovementSchema);
