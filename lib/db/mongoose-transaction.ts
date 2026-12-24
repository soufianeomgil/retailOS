
import "server-only";
import mongoose, { type ClientSession } from "mongoose";
import  connectToDatabase  from "./mongoose";


type TransactionCallback<T> = (
  session: ClientSession,
) => Promise<T>;

export async function runInTransaction<T>(
  callback: TransactionCallback<T>,
): Promise<T> {
  
  await connectToDatabase();

  const session = await mongoose.startSession();

  try {
    return await session.withTransaction(async () => {
      return callback(session);
    });
  } finally {
    await session.endSession();
  }
}
