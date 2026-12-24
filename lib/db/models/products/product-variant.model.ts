
import "server-only";
import mongoose, { Schema, type InferSchemaType } from "mongoose";

const productVariantSchema = new Schema(
  {
    productId: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 100,
    },

    sku: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },

    barcode: {
      type: String,
      trim: true,
      default: undefined,
    },

    costPriceCents: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isInteger,
    },

    sellingPriceCents: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isInteger,
    },

    status: {
      type: String,
      enum: ["ACTIVE", "INACTIVE"],
      default: "ACTIVE",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// Useful when retrieving all variants belonging to a product.
productVariantSchema.index({ productId: 1 });

// Barcodes are optional, but if provided they must be unique.
productVariantSchema.index(
  { barcode: 1 },
  {
    unique: true,
    partialFilterExpression: {
      barcode: { $type: "string" },
    },
  },
);

export type ProductVariantDocument =
  InferSchemaType<typeof productVariantSchema>;

export const ProductVariantModel =
  mongoose.models.ProductVariant ||
  mongoose.model("ProductVariant", productVariantSchema);
