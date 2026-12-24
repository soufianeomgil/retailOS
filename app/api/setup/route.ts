
import { timingSafeEqual } from "node:crypto";

import { env } from "@/lib/env";
import { AppError } from "@/lib/errors/app-error";
import { errorResponse, successResponse } from "@/lib/api/api-response";
import { createInitialSetup } from "@/lib/services/user.service";
import { getSetupStatus } from "@/lib/services/setup.service";


function isValidBootstrapSecret(provided: string | null): boolean {
  if (!provided) return false;

  const expectedBuffer = Buffer.from(env.BOOTSTRAP_SECRET);
  const providedBuffer = Buffer.from(provided);

  if (expectedBuffer.length !== providedBuffer.length) {
    return false;
  }

  return timingSafeEqual(expectedBuffer, providedBuffer);
}

export async function POST(request: Request) {
  try {
    const providedSecret = request.headers.get("x-bootstrap-secret");

    if (!isValidBootstrapSecret(providedSecret)) {
      throw new AppError("Invalid setup credentials", {
        statusCode: 401,
        code: "INVALID_BOOTSTRAP_SECRET",
      });
    }
const status = await getSetupStatus();

if (status.isComplete) {
  throw new AppError("Initial setup has already been completed", {
    statusCode: 409,
    code: "INITIAL_SETUP_COMPLETED",
  });
}
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      throw new AppError("Invalid JSON request body", {
        statusCode: 400,
        code: "INVALID_REQUEST_BODY",
      });
    }

    const result = await createInitialSetup(body);

    return successResponse(result, 201);
  } catch (error) {
    return errorResponse(error);
  }
}
