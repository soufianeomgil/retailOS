import { UserModel } from "@/lib/db/models/users/user.model";
import  connectToDatabase  from "@/lib/db/mongoose";
import { NextResponse } from "next/server";


export async function GET() {
  try {
    await connectToDatabase();

    const users = await UserModel.find({})
      .select("name email isActive memberships")
      .lean();

    return NextResponse.json({
      count: users.length,
      users: users.map((user) => ({
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        isActive: user.isActive,
        memberships: user.memberships,
      })),
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Database query failed" },
      { status: 500 },
    );
  }
}