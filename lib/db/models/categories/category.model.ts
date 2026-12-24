
import "server-only";
import mongoose, { Schema, type InferSchemaType } from "mongoose";

const categorySchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
    },

    slug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    parentId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      default: null,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    sortOrder: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  },
);

categorySchema.index(
  { parentId: 1, slug: 1 },
  { unique: true },
);

export type CategoryDocument =
  InferSchemaType<typeof categorySchema>;

export const CategoryModel =
  mongoose.models.Category ||
  mongoose.model("Category", categorySchema);
