
import "server-only";

import { hash } from "bcryptjs";
import { AppError } from "@/lib/errors/app-error";

const BCRYPT_ROUNDS = 12;

export async function hashPassword(
  password: string,
): Promise<string> {
  if (Buffer.byteLength(password, "utf8") > 72) {
    throw new AppError("Password is too long", {
      statusCode: 400,
      code: "INVALID_PASSWORD",
    });
  }

  return hash(password, BCRYPT_ROUNDS);
}
