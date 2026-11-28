import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import {
  getAllAdminSkills,
  getPublicSkillCategories,
  serializeSkill,
} from "@/lib/skills";
import { skillSchema } from "@/lib/validations/skill";
import Skill, { type SkillDocument } from "@/models/Skill";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const scope = url.searchParams.get("scope");

  try {
    if (scope === "admin") {
      const session = await getAdminSession();
      if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      const skills = await getAllAdminSkills();
      return NextResponse.json({ skills });
    }

    const categories = await getPublicSkillCategories();
    return NextResponse.json({ categories });
  } catch (error) {
    console.error("GET /api/skills failed:", error);
    return NextResponse.json(
      { error: "Unable to load skills." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = skillSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message || "Invalid skill data.",
      },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();
    const created = await Skill.create(parsed.data);
    revalidatePath("/about");

    return NextResponse.json(
      { skill: serializeSkill(created as SkillDocument) },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/skills failed:", error);
    return NextResponse.json(
      { error: "Unable to add skill." },
      { status: 500 }
    );
  }
}
