
import { z } from "zod";

export const createInitialSetupSchema = z.object({
  admin: z.object({
    name: z.string().trim().min(2).max(100),

    email: z.string().trim().email().max(254),
    phone: z.string(),
    password: z
      .string()
      .min(12, "Password must contain at least 12 characters")
      .max(72, "Password must not exceed 72 characters")
      .refine(
        (value) => Buffer.byteLength(value, "utf8") <= 72,
        "Password is too long",
      ),
  }),

  store: z.object({
    name: z.string().trim().min(2).max(100),

    code: z
      .string()
      .trim()
      .min(2)
      .max(30)
      .regex(
        /^[A-Za-z0-9-]+$/,
        "Store code can only contain letters, numbers, and hyphens",
      ),

    address: z.object({
      street: z.string().trim().max(200).default(""),
      city: z.string().trim().min(2).max(100),
      country: z.string().trim().min(2).max(100).default("Morocco"),
    }),

    phone: z.string().trim().max(30).default(""),

    email: z
      .union([z.string().trim().email().max(254), z.literal("")])
      .default(""),

    currency: z
      .string()
      .trim()
      .length(3)
      .transform((value) => value.toUpperCase())
      .default("MAD"),

    timezone: z.string().trim().min(1).default("Africa/Meknes"),
  }),
});
