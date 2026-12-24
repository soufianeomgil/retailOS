
import "server-only";
import mongoose, { Schema, type InferSchemaType } from "mongoose";

const cashMovementSchema = new Schema(
  {
    type: {
      type: String,
      enum: [
        "SALE",
        "EXPENSE",
        "SUPPLIER_PAYMENT",
        "CUSTOMER_REFUND",
        "OPENING_BALANCE",
        "ADJUSTMENT",
      ],
      required: true,
    },

    direction: {
      type: String,
      enum: ["IN", "OUT"],
      required: true,
    },

    amountCents: {
      type: Number,
      required: true,
      min: 1,
      validate: Number.isInteger,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 300,
    },

    referenceId: {
      type: Schema.Types.ObjectId,
      default: undefined,
    },

    referenceType: {
      type: String,
      enum: [
        "SALE",
        "EXPENSE",
        "SUPPLIER_PAYMENT",
        "RETURN",
        "MANUAL",
      ],
      default: undefined,
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    occurredAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  {
    _id: true,
  },
);

const cashRegisterSessionSchema = new Schema(
  {
    sessionNumber: {
      type: String,
      required: true,
      trim: true,
    },

    storeId: {
      type: Schema.Types.ObjectId,
      ref: "Store",
      required: true,
    },

    openingBalanceCents: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isInteger,
    },

    expectedClosingBalanceCents: {
      type: Number,
      default: 0,
      min: 0,
      validate: Number.isInteger,
    },

    actualClosingBalanceCents: {
      type: Number,
      default: undefined,
      min: 0,
      validate: Number.isInteger,
    },

    differenceCents: {
      type: Number,
      default: undefined,
      validate: Number.isInteger,
    },

    movements: {
      type: [cashMovementSchema],
      default: [],
    },

    status: {
      type: String,
      enum: ["OPEN", "CLOSED"],
      required: true,
      default: "OPEN",
    },

    openedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },

    closedAt: {
      type: Date,
      default: undefined,
    },

    openedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    closedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: undefined,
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

// Retrieve register sessions for a store.
cashRegisterSessionSchema.index({
  storeId: 1,
  openedAt: -1,
});

// Enforce one OPEN session per store.
cashRegisterSessionSchema.index(
  { storeId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      status: "OPEN",
    },
  },
);

export type CashMovementDocument =
  InferSchemaType<typeof cashMovementSchema>;

export type CashRegisterSessionDocument =
  InferSchemaType<typeof cashRegisterSessionSchema>;

export const CashRegisterSessionModel =
  mongoose.models.CashRegisterSession ||
  mongoose.model("CashRegisterSession", cashRegisterSessionSchema);
