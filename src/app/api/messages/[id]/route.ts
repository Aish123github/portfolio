import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { getAdminSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { updateMessageSchema } from "@/lib/validations/message";
import Message from "@/models/Message";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, { params }: RouteContext) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid message ID." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = updateMessageSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid message update payload." },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();
    const updated = await Message.findByIdAndUpdate(
      id,
      { isRead: parsed.data.isRead },
      { returnDocument: "after" }
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "Message not found." }, { status: 404 });
    }

    return NextResponse.json({
      message: {
        id: updated._id.toString(),
        name: updated.name,
        message: updated.message,
        isRead: Boolean(updated.isRead),
        createdAt: updated.createdAt.toISOString(),
      },
    });
  } catch (error) {
    console.error("PATCH /api/messages/[id] failed:", error);
    return NextResponse.json(
      { error: "Unable to update message." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid message ID." }, { status: 400 });
  }

  try {
    await connectToDatabase();
    const deleted = await Message.findByIdAndDelete(id).lean();

    if (!deleted) {
      return NextResponse.json({ error: "Message not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error("DELETE /api/messages/[id] failed:", error);
    return NextResponse.json(
      { error: "Unable to delete message." },
      { status: 500 }
    );
  }
}
