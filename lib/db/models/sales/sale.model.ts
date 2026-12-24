
import "server-only";
import mongoose, { Schema, type InferSchemaType } from "mongoose";

const saleItemSchema = new Schema(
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

    quantity: {
      type: Number,
      required: true,
      min: 1,
      validate: Number.isInteger,
    },

    unitPriceCents: {
      type: Number,
      required: true,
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

const saleSchema = new Schema(
  {
    saleNumber: {
      type: String,
      required: true,
      trim: true,
    },

    storeId: {
      type: Schema.Types.ObjectId,
      ref: "Store",
      required: true,
    },

    customerId: {
      type: Schema.Types.ObjectId,
      ref: "Customer",
      default: undefined,
    },

    // Preserve the customer's name at the time of sale.
    customerName: {
      type: String,
      required: true,
      trim: true,
    },

    items: {
      type: [saleItemSchema],
      required: true,
      validate: {
        validator: (items: unknown[]) => items.length > 0,
        message: "A sale must contain at least one item",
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

    refundedCents: {
      type: Number,
      default: 0,
      min: 0,
      validate: Number.isInteger,
    },

    paymentMethod: {
      type: String,
      enum: ["CASH"],
      required: true,
      default: "CASH",
    },

    status: {
      type: String,
      enum: [
        "COMPLETED",
        "PARTIALLY_REFUNDED",
        "REFUNDED",
      ],
      required: true,
      default: "COMPLETED",
    },

    soldBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    notes: {
      type: String,
      trim: true,
      default: "",
      maxlength: 1000,
    },
  },
  {
    timestamps: true,
  },
);

// Sale numbers must be unique within a store.
saleSchema.index(
  { storeId: 1, saleNumber: 1 },
  { unique: true },
);

// Retrieve a store's sales, newest first.
saleSchema.index({
  storeId: 1,
  createdAt: -1,
});

// Retrieve a customer's purchase history.
saleSchema.index({
  storeId: 1,
  customerId: 1,
  createdAt: -1,
});

export type SaleItemDocument =
  InferSchemaType<typeof saleItemSchema>;

export type SaleDocument =
  InferSchemaType<typeof saleSchema>;

export const SaleModel =
  mongoose.models.Sale ||
  mongoose.model("Sale", saleSchema);
