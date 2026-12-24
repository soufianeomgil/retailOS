
import "server-only";

import { AppError } from "@/lib/errors/app-error";
import { createInitialSetupSchema } from "../validation/usersValidation";
import { hashPassword } from "./password.service";
import { runInTransaction } from "../db/mongoose-transaction";
import { BootstrapModel } from "../db/models/users/bootstrap.model";
import { UserModel } from "../db/models/users/user.model";
import { StoreModel } from "../db/models/stores/store.model";


export async function createInitialSetup(input: unknown) {
  const data = createInitialSetupSchema.parse(input);

  const passwordHash = await hashPassword(data.admin.password);

  return runInTransaction(async (session) => {
    const existingSetup = await BootstrapModel.exists({
      _id: "initial-setup",
    }).session(session);

    if (existingSetup) {
      throw new AppError("Initial setup has already been completed", {
        statusCode: 409,
        code: "INITIAL_SETUP_COMPLETED",
      });
    }

    const existingUser = await UserModel.exists({}).session(session);

    if (existingUser) {
      throw new AppError("Users already exist in the database", {
        statusCode: 409,
        code: "USERS_ALREADY_EXIST",
      });
    }

    const [store] = await StoreModel.create(
      [
        {
          name: data.store.name,
          code: data.store.code.toUpperCase(),
          address: data.store.address,
          phone: data.store.phone,
          email: data.store.email || undefined,
          currency: data.store.currency,
          timezone: data.store.timezone,
          isActive: true,
        },
      ],
      { session },
    );

    const [admin] = await UserModel.create(
      [
        {
          name: data.admin.name,
          email: data.admin.email.toLowerCase(),
          phone: data.admin.phone,
          passwordHash,
          memberships: [
            {
              storeId: store._id,
              role: "ADMIN",
            },
          ],
          isActive: true,
        },
      ],
      { session },
    );

    await BootstrapModel.create(
      [
        {
          _id: "initial-setup",
          completedAt: new Date(),
          adminId: admin._id,
          storeId: store._id,
        },
      ],
      { session },
    );

    return {
      user: {
        id: admin._id.toString(),
        name: admin.name,
        email: admin.email,
      },
      store: {
        id: store._id.toString(),
        name: store.name,
        code: store.code,
        currency: store.currency,
      },
    };
  });
}
