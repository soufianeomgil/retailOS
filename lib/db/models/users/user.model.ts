
import "server-only";
import mongoose, { Schema, type InferSchemaType } from "mongoose";
// check the jsm project TO UPDATE THIS FILE
const userSchema = new Schema(
  {
    // Clerk identity. Linked explicitly to an existing MongoDB user.
    clerkUserId: {
      type: String,
      trim: true,
      default: undefined,
    },
    picture: {type: String},
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: false,
    },

    // Retained temporarily for compatibility with existing accounts.
    // Clerk will handle authentication.
    passwordHash: {
      type: String,
      select: false,
   memberships: {
  type: [
    {
      storeId: {
        type: Schema.Types.ObjectId,
        ref: "Store",
        required: true,
      },
      role: {
        type: String,
        enum: ["ADMIN", "MANAGER", "STAFF"],
        required: true,
      },
    },
  ],
  default: [],
}, },

    // MongoDB remains the authority for store access and roles.
   

    isActive: {
      type: Boolean,
      default: true,
    },
     joinedAt: {type: Date, default : Date.now}
  },
  {
    timestamps: true,
  },
);

// A Clerk identity can belong to only one MongoDB user.
// Multiple unlinked users can still have no clerkUserId.
userSchema.index(
  { clerkUserId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      clerkUserId: { $type: "string" },
    },
  },
);

export type UserDocument = InferSchemaType<typeof userSchema>;

export const UserModel =
  mongoose.models.User ||
  mongoose.model("User", userSchema);
