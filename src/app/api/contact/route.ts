import { NextResponse } from "next/server";
import { sendContactNotification } from "@/lib/mailer";
import { connectToDatabase } from "@/lib/mongodb";
import { contactSchema } from "@/lib/validations/contact";
import Message from "@/models/Message";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return NextResponse.json(
      {
        error: "Please fix the validation errors below.",
        fieldErrors: {
          name: fieldErrors.name?.[0],
          message: fieldErrors.message?.[0],
        },
      },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();

    const savedMessage = await Message.create({
      name: parsed.data.name,
      message: parsed.data.message,
      isRead: false,
    });

    // Optional email notification: do not fail the contact submission if SMTP fails
    try {
      await sendContactNotification({
        name: parsed.data.name,
        message: parsed.data.message,
      });
    } catch (emailError) {
      console.error("Optional contact email notification failed:", emailError);
    }

    return NextResponse.json(
      {
        success: true,
        id: savedMessage._id.toString(),
        message: "Thank you! Your message has been sent.",
      },
      { status: 201 }
    );
  } catch (error) {
    const errMessage =
      error instanceof Error ? error.message : "Database error";

    if (errMessage.includes("MONGODB_URI")) {
      return NextResponse.json(
        {
          error:
            "Contact database is not configured yet. Add MONGODB_URI to .env.local.",
        },
        { status: 503 }
      );
    }

    console.error("POST /api/contact failed:", error);
    return NextResponse.json(
      {
        error: "Could not save your message right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
