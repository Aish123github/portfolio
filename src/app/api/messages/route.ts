import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import Message from "@/models/Message";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectToDatabase();
    const docs = await Message.find().sort({ createdAt: -1 }).lean();

    const messages = docs.map((doc) => ({
      id: doc._id.toString(),
      name: doc.name,
      message: doc.message,
      isRead: Boolean(doc.isRead),
      createdAt: doc.createdAt.toISOString(),
    }));

    return NextResponse.json({ messages });
  } catch (error) {
    console.error("GET /api/messages failed:", error);
    return NextResponse.json(
      { error: "Unable to load messages." },
      { status: 500 }
    );
  }
}
