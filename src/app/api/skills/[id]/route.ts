import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { getAdminSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { serializeSkill } from "@/lib/skills";
import { partialSkillSchema } from "@/lib/validations/skill";
import Skill, { type SkillDocument } from "@/models/Skill";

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
    return NextResponse.json({ error: "Invalid skill ID." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = partialSkillSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message || "Invalid skill update.",
      },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();
    const updated = await Skill.findByIdAndUpdate(id, parsed.data, {
      returnDocument: "after",
      runValidators: true,
    }).lean();

    if (!updated) {
      return NextResponse.json({ error: "Skill not found." }, { status: 404 });
    }

    revalidatePath("/about");
    return NextResponse.json({
      skill: serializeSkill(updated as SkillDocument),
    });
  } catch (error) {
    console.error("PATCH /api/skills/[id] failed:", error);
    return NextResponse.json(
      { error: "Unable to update skill." },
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
    return NextResponse.json({ error: "Invalid skill ID." }, { status: 400 });
  }

  try {
    await connectToDatabase();
    const deleted = await Skill.findByIdAndDelete(id).lean();

    if (!deleted) {
      return NextResponse.json({ error: "Skill not found." }, { status: 404 });
    }

    revalidatePath("/about");
    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error("DELETE /api/skills/[id] failed:", error);
    return NextResponse.json(
      { error: "Unable to delete skill." },
      { status: 500 }
    );
  }
}
