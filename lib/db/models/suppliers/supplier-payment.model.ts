
import "server-only";
import mongoose, { Schema, type InferSchemaType } from "mongoose";

const supplierPaymentSchema = new Schema(
  {
    paymentNumber: {
      type: String,
      required: true,
      trim: true,
    },

    supplierId: {
      type: Schema.Types.ObjectId,
      ref: "Supplier",
      required: true,
    },

    purchaseOrderId: {
      type: Schema.Types.ObjectId,
      ref: "PurchaseOrder",
      default: undefined,
    },

    storeId: {
      type: Schema.Types.ObjectId,
      ref: "Store",
      required: true,
    },

    amountCents: {
      type: Number,
      required: true,
      min: 1,
      validate: Number.isInteger,
    },

    paymentMethod: {
      type: String,
      enum: ["CASH","CHECK"],
      required: true,
      default: "CASH",
    },

    paymentDate: {
      type: Date,
      required: true,
      default: Date.now,
    },

    reference: {
      type: String,
      trim: true,
      default: "",
      maxlength: 150,
    },

    notes: {
      type: String,
      trim: true,
      default: "",
      maxlength: 1000,
    },

    status: {
      type: String,
      enum: ["COMPLETED", "VOIDED"],
      required: true,
      default: "COMPLETED",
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

// Payment numbers must be unique within a store.
supplierPaymentSchema.index(
  { storeId: 1, paymentNumber: 1 },
  { unique: true },
);

// Retrieve payments made to a supplier.
supplierPaymentSchema.index({
  storeId: 1,
  supplierId: 1,
  paymentDate: -1,
});

// Retrieve payments associated with a purchase order.
supplierPaymentSchema.index({
  purchaseOrderId: 1,
  paymentDate: -1,
});

export type SupplierPaymentDocument =
  InferSchemaType<typeof supplierPaymentSchema>;

export const SupplierPaymentModel =
  mongoose.models.SupplierPayment ||
  mongoose.model("SupplierPayment", supplierPaymentSchema);
