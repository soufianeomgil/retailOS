
import "server-only";
import mongoose, { Schema, type InferSchemaType } from "mongoose";

const expenseSchema = new Schema(
  {
    expenseNumber: {
      type: String,
      required: true,
      trim: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 150,
    },

    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: 1000,
    },

    category: {
      type: String,
      enum: [
        "RENT",
        "SALARIES",
        "UTILITIES",
        "MARKETING",
        "TRANSPORTATION",
        "SUPPLIES",
        "MAINTENANCE",
        "OTHER",
      ],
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
      enum: ["CASH"],
      required: true,
      default: "CASH",
    },

    expenseDate: {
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

    storeId: {
      type: Schema.Types.ObjectId,
      ref: "Store",
      required: true,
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

// Expense numbers must be unique within a store.
expenseSchema.index(
  { storeId: 1, expenseNumber: 1 },
  { unique: true },
);

// Retrieve expenses by date.
expenseSchema.index({
  storeId: 1,
  expenseDate: -1,
});

// Filter expenses by category and date.
expenseSchema.index({
  storeId: 1,
  category: 1,
  expenseDate: -1,
});

export type ExpenseDocument =
  InferSchemaType<typeof expenseSchema>;

export const ExpenseModel =
  mongoose.models.Expense ||
  mongoose.model("Expense", expenseSchema);
