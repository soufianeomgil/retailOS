
import { errorResponse, successResponse } from "@/lib/api/api-response";
import { getSetupStatus } from "@/lib/services/setup.service";


export async function GET() {
  try {
    const status = await getSetupStatus();

    return successResponse(status);
  } catch (error) {
    return errorResponse(error);
  }
}
