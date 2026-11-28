import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { getAdminSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { serializeSkill } from "@/lib/skills";
import Skill, { type SkillDocument } from "@/models/Skill";

export async function POST() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectToDatabase();
    const existingCount = await Skill.countDocuments();

    if (existingCount > 0) {
      return NextResponse.json(
        { error: "Skills already exist in the database." },
        { status: 409 }
      );
    }

    const docsToInsert = SKILL_CATEGORIES.flatMap((category) =>
      category.items.map((item) => ({
        name: item.name,
        category: category.title,
        description: item.description,
        icon: item.icon,
      }))
    );

    const inserted = await Skill.insertMany(docsToInsert);
    revalidatePath("/about");

    return NextResponse.json(
      {
        skills: inserted.map((doc) =>
          serializeSkill(doc as unknown as SkillDocument)
        ),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/skills/seed failed:", error);
    return NextResponse.json(
      { error: "Unable to import starter skills." },
      { status: 500 }
    );
  }
}
