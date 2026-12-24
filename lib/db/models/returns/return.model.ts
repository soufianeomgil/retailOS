
import "server-only";
import mongoose, { Schema, type InferSchemaType } from "mongoose";

const returnItemSchema = new Schema(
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

    refundAmountCents: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isInteger,
    },

    restockStatus: {
      type: String,
      enum: ["RESTOCKED", "DAMAGED", "NOT_RESTOCKED"],
      required: true,
    },
  },
  {
    _id: false,
  },
);

const returnSchema = new Schema(
  {
    returnNumber: {
      type: String,
      required: true,
      trim: true,
    },

    saleId: {
      type: Schema.Types.ObjectId,
      ref: "Sale",
      required: true,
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

    customerName: {
      type: String,
      required: true,
      trim: true,
    },

    items: {
      type: [returnItemSchema],
      required: true,
      validate: {
        validator: (items: unknown[]) => items.length > 0,
        message: "A return must contain at least one item",
      },
    },

    refundAmountCents: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isInteger,
    },

    refundMethod: {
      type: String,
      enum: ["CASH"],
      required: true,
      default: "CASH",
    },

    reason: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },

    status: {
      type: String,
      enum: ["COMPLETED", "PENDING", "REJECTED"],
      required: true,
      default: "PENDING",
    },

    processedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: undefined,
    },

    createdBy: {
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

// Return numbers must be unique within a store.
returnSchema.index(
  { storeId: 1, returnNumber: 1 },
  { unique: true },
);

// Retrieve returns associated with a particular sale.
returnSchema.index({
  saleId: 1,
  createdAt: -1,
});

// Retrieve a customer's return history.
returnSchema.index({
  storeId: 1,
  customerId: 1,
  createdAt: -1,
});

// Retrieve returns belonging to a store.
returnSchema.index({
  storeId: 1,
  createdAt: -1,
});

export type ReturnItemDocument =
  InferSchemaType<typeof returnItemSchema>;

export type CustomerReturnDocument =
  InferSchemaType<typeof returnSchema>;

export const ReturnModel =
  mongoose.models.Return ||
  mongoose.model("Return", returnSchema);
