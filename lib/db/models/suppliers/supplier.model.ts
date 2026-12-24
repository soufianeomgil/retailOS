
import "server-only";
import mongoose, { Schema, type InferSchemaType } from "mongoose";

const supplierSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 150,
    },

    contactPerson: {
      type: String,
      trim: true,
      default: "",
      maxlength: 100,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 30,
    },

    email: {
      type: String,
      lowercase: true,
      trim: true,
      default: undefined,
      maxlength: 254,
    },

    address: {
      street: {
        type: String,
        trim: true,
        default: "",
      },

      city: {
        type: String,
        trim: true,
        default: "",
      },

      country: {
        type: String,
        trim: true,
        default: "Morocco",
      },
    },

    paymentTermsDays: {
      type: Number,
      default: 0,
      min: 0,
      validate: Number.isInteger,
    },

    notes: {
      type: String,
      trim: true,
      default: "",
      maxlength: 1000,
    },

    storeId: {
      type: Schema.Types.ObjectId,
      ref: "Store",
      required: true,
    },

    isActive: {
      type: Boolean,
      default: true,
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

// Retrieve suppliers belonging to a store.
supplierSchema.index({
  storeId: 1,
  createdAt: -1,
});

// Search suppliers by name.
supplierSchema.index({
  storeId: 1,
  name: 1,
});

// Search suppliers by phone.
supplierSchema.index({
  storeId: 1,
  phone: 1,
});

export type SupplierDocument =
  InferSchemaType<typeof supplierSchema>;

export const SupplierModel =
  mongoose.models.Supplier ||
  mongoose.model("Supplier", supplierSchema);
