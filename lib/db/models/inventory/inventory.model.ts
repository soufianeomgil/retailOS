
import "server-only";
import mongoose, { Schema, type InferSchemaType } from "mongoose";

const inventorySchema = new Schema(
  {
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

    quantity: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
      validate: Number.isInteger,
    },

    lowStockThreshold: {
      type: Number,
      required: true,
      default: 5,
      min: 0,
      validate: Number.isInteger,
    },
  },
  {
    timestamps: true,
  },
);

// One inventory record per variant per store.
inventorySchema.index(
  { variantId: 1, storeId: 1 },
  { unique: true },
);

// Useful for finding low-stock inventory in a store.
inventorySchema.index({
  storeId: 1,
  quantity: 1,
});

export type InventoryDocument =
  InferSchemaType<typeof inventorySchema>;

export const InventoryModel =
  mongoose.models.Inventory ||
  mongoose.model("Inventory", inventorySchema);
