
import "server-only";
import mongoose from "mongoose";
//import { env } from "@/lib/env";

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};


declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

const cached = global.mongooseCache ?? {
  conn: null,
  promise: null,
};

global.mongooseCache = cached;

// export async function connectToDatabase(): Promise<typeof mongoose> {
//   if (cached.conn) return cached.conn;

//   if (!cached.promise) {
//     cached.promise = mongoose.connect(env.MONGODB_URI, {
//       bufferCommands: false,
//     });
//   }

//   try {
//     cached.conn = await cached.promise;
//   } catch (error) {
//     cached.promise = null;
//     throw error;
//   }

//   return cached.conn;
// }



let isConnected : boolean = false; // Track connection state

const connectToDatabase = async (): Promise<void> => {
    try {
        if (isConnected) {
            console.log("⚡ Using existing MongoDB connection");
            return;
        }

        if (!process.env.MONGODB_URL) {
            throw new Error("❌ MONGODB_URL is not defined in environment variables.");
        }

        const db = await mongoose.connect(process.env.MONGODB_URL, {
        } as mongoose.ConnectOptions);

        isConnected = db.connection.readyState === 1; // Set state if connected
        console.log("✅ MongoDB connected successfully");
    } catch (error) {
        console.error("❌ Failed to connect to MongoDB:", error);
        process.exit(1); // Exit process on failure
    }
};

export default connectToDatabase