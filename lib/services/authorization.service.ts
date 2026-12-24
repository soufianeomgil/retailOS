
import "server-only";

import { auth } from "@clerk/nextjs/server";
import { Types } from "mongoose";

import { AppError } from "@/lib/errors/app-error";
import connectToDatabase from "../db/mongoose";
import { UserModel } from "../db/models/users/user.model";


export type UserRole = "ADMIN" | "MANAGER" | "STAFF";

export type AuthenticatedContext = {
  userId: string;
  clerkUserId: string;
  name: string;
  email: string;
};

export type StoreContext = AuthenticatedContext & {
  storeId: string;
  role: UserRole;
};

export async function requireAuth(): Promise<AuthenticatedContext> {
  const { userId: clerkUserId } = await auth();

  if (!clerkUserId) {
    throw new AppError("Authentication required", {
      statusCode: 401,
      code: "UNAUTHORIZED",
    });
  }

  await connectToDatabase();

  const user = await UserModel.findOne({
    clerkUserId,
    isActive: true,
  }).lean();

  if (!user) {
    throw new AppError("Your account is not linked to RetailOS", {
      statusCode: 403,
      code: "ACCOUNT_NOT_LINKED",
    });
  }

  return {
    userId: user._id.toString(),
    clerkUserId,
    name: user.name,
    email: user.email,
  };
}

export async function requireStoreAccess(
  storeId: string,
): Promise<StoreContext> {
  if (!Types.ObjectId.isValid(storeId)) {
    throw new AppError("Invalid store ID", {
      statusCode: 400,
      code: "INVALID_STORE_ID",
    });
  }

  const user = await requireAuth();

  await connectToDatabase();

  const membership = await UserModel.findOne(
    {
      _id: user.userId,
      isActive: true,
      memberships: {
        $elemMatch: {
          storeId: new Types.ObjectId(storeId),
        },
      },
    },
    { "memberships.$": 1 },
  ).lean();

  const role = membership?.memberships?.[0]?.role as
    | UserRole
    | undefined;

  if (!role) {
    throw new AppError("You do not have access to this store", {
      statusCode: 403,
      code: "STORE_ACCESS_DENIED",
    });
  }

  return {
    ...user,
    storeId,
    role,
  };
}

export async function requireRole(
  storeId: string,
  allowedRoles: UserRole[],
): Promise<StoreContext> {
  const context = await requireStoreAccess(storeId);

  if (!allowedRoles.includes(context.role)) {
    throw new AppError(
      "You do not have permission to perform this action",
      {
        statusCode: 403,
        code: "INSUFFICIENT_PERMISSIONS",
      },
    );
  }

  return context;
}
