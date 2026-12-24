
import "server-only";
import mongoose, { Schema, type InferSchemaType } from "mongoose";

const storeSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },

    address: {
      street: {
        type: String,
        trim: true,
        default: "",
      },
      city: {
        type: String,
        required: true,
        trim: true,
      },
      country: {
        type: String,
        required: true,
        default: "Morocco",
      },
    },

    phone: {
      type: String,
      trim: true,
      default: "",
    },

    email: {
      type: String,
      lowercase: true,
      trim: true,
      default: "",
    },

    currency: {
      type: String,
      required: true,
      default: "MAD",
      uppercase: true,
    },

    timezone: {
      type: String,
      required: true,
      default: "Africa/Casablanca",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

export type StoreDocument = InferSchemaType<typeof storeSchema>;

export const StoreModel =
  mongoose.models.Store ||
  mongoose.model("Store", storeSchema);
