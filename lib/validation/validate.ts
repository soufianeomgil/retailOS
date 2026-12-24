
import "server-only";
import { z } from "zod";
import { AppError } from "@/lib/errors/app-error";

export function validateData<TSchema extends z.ZodType>(
  schema: TSchema,
  data: unknown,
): z.infer<TSchema> {
  const result = schema.safeParse(data);

  if (!result.success) {
    const details = result.error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
      code: issue.code,
    }));

    throw new AppError("Validation failed", {
      statusCode: 400,
      code: "VALIDATION_ERROR",
      details,
      cause: result.error,
    });
  }

  return result.data;
}
