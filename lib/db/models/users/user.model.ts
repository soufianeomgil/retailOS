
import "server-only";

import mongoose, { Schema, type InferSchemaType } from "mongoose";

const userSchema = new Schema(
  {
    // Clerk identity: linked explicitly to a MongoDB user.
    clerkUserId: {
      type: String,
      trim: true,
      default: undefined,
    },

    picture: {
      type: String,
    },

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

    // Clerk handles authentication.
    passwordHash: {
      type: String,
      select: false,
    },

    // MongoDB controls store access and roles.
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
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    joinedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// One Clerk identity per MongoDB user.
userSchema.index(
  { clerkUserId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      clerkUserId: { $type: "string" },
    },
  }
);

export type UserDocument = InferSchemaType<typeof userSchema>;

export const UserModel =
  mongoose.models.User ||
  mongoose.model("User", userSchema);
