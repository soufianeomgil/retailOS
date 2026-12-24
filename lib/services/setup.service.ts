
import "server-only";

import { BootstrapModel } from "../db/models/users/bootstrap.model";
import connectToDatabase from "../db/mongoose";



export async function getSetupStatus() {
  await connectToDatabase();

  const setupExists = await BootstrapModel.exists({
    _id: "initial-setup",
  });

  return {
    isComplete: Boolean(setupExists),
  };
}
