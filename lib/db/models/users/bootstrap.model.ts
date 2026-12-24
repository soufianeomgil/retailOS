
import "server-only";

import mongoose, {
  Schema,
  type InferSchemaType,
} from "mongoose";

const bootstrapSchema = new Schema(
  {
    _id: {
      type: String,
      default: "initial-setup",
    },

    completedAt: {
      type: Date,
      required: true,
    },

    adminId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    storeId: {
      type: Schema.Types.ObjectId,
      ref: "Store",
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export type BootstrapDocument =
  InferSchemaType<typeof bootstrapSchema>;

export const BootstrapModel =
  mongoose.models.Bootstrap ||
  mongoose.model("Bootstrap", bootstrapSchema);
