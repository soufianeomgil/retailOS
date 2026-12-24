
import "server-only";
import mongoose, { Schema, type InferSchemaType } from "mongoose";

const customerSchema = new Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
    },

    lastName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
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

// Find customers belonging to a store.
customerSchema.index({
  storeId: 1,
  createdAt: -1,
});

// Search customers by phone within a store.
customerSchema.index({
  storeId: 1,
  phone: 1,
});

// Search customers by name.
customerSchema.index({
  storeId: 1,
  firstName: 1,
  lastName: 1,
});

export type CustomerDocument =
  InferSchemaType<typeof customerSchema>;

export const CustomerModel =
  mongoose.models.Customer ||
  mongoose.model("Customer", customerSchema);
