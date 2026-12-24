
import "server-only";

import { compare } from "bcryptjs";
import { z } from "zod";

import { UserModel } from "../db/models/users/user.model";
import connectToDatabase from "../db/mongoose";



const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z
    .string()
    .min(1)
    .refine(
      (password) => Buffer.byteLength(password, "utf8") <= 72,
      "Invalid credentials",
    ),
});

export type AuthenticatedUser = {
  id: string;
  name: string;
  email: string;
};

export async function authenticateUser(
  credentials: unknown,
): Promise<AuthenticatedUser | null> {
  const result = loginSchema.safeParse(credentials);

  if (!result.success) {
    return null;
  }

  await connectToDatabase();

  const email = result.data.email.toLowerCase();

  // const user = await UserModel.findOne({ email })
  //   .select("+passwordHash");

  // if (!user || !user.isActive) {
  //   return null;
  // }

  // const passwordIsValid = await compare(
  //   result.data.password,
  //   user.passwordHash,
  // );

  // if (!passwordIsValid) {
  //   return null;
  // }
  const user = await UserModel.findOne({ email })
  .select("+passwordHash");

console.info("[AUTH DEBUG]", {
  userFound: Boolean(user),
  isActive: user?.isActive,
  hasPasswordHash: Boolean(user?.passwordHash),
});

if (!user || !user.isActive || !user.passwordHash) {
  return null;
}

const passwordIsValid = await compare(
  result.data.password,
  user.passwordHash,
);

console.info("[AUTH DEBUG]", {
  passwordIsValid,
});

if (!passwordIsValid) return null;

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
  };
}
