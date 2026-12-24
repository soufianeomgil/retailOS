
import "server-only";
import { z } from "zod";

const envSchema = z.object({
  MONGODB_URI: z
    .string()
    .min(1, "MONGODB_URI is required")
    .refine(
      (value) =>
        value.startsWith("mongodb://") ||
        value.startsWith("mongodb+srv://"),
      "MONGODB_URI must be a valid MongoDB connection string",
    ),
    BOOTSTRAP_SECRET: z
  .string()
  .min(32, "BOOTSTRAP_SECRET must contain at least 32 characters"),
});

export const env = envSchema.parse({
  MONGODB_URI: process.env.MONGODB_URI,
  BOOTSTRAP_SECRET: process.env.BOOTSTRAP_SECRET,
});

