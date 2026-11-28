import type { TechIconKey } from "@/components/icons/TechIcons";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";
import { connectToDatabase } from "@/lib/mongodb";
import { SKILL_CATEGORY_OPTIONS } from "@/lib/validations/skill";
import Skill, { type SkillDocument } from "@/models/Skill";

export interface AdminSkillItem {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: TechIconKey;
}

export function serializeSkill(doc: SkillDocument): AdminSkillItem {
  return {
    id: doc._id.toString(),
    name: doc.name,
    category: doc.category,
    description: doc.description,
    icon: (doc.icon || "code") as TechIconKey,
  };
}

export async function getPublicSkillCategories(): Promise<SkillCategory[]> {
  try {
    await connectToDatabase();
    const count = await Skill.countDocuments();

    // Before skills are imported/created in MongoDB, show the default portfolio skills
    if (count === 0) {
      return SKILL_CATEGORIES;
    }

    const docs = await Skill.find().sort({ createdAt: 1 }).lean();
    const grouped = new Map<string, SkillCategory["items"]>();

    for (const cat of SKILL_CATEGORY_OPTIONS) {
      grouped.set(cat, []);
    }

    for (const doc of docs) {
      const categoryName = doc.category;
      if (!grouped.has(categoryName)) {
        grouped.set(categoryName, []);
      }
      grouped.get(categoryName)!.push({
        name: doc.name,
        icon: (doc.icon || "code") as TechIconKey,
        description: doc.description,
      });
    }

    return Array.from(grouped.entries())
      .filter(([, items]) => items.length > 0)
      .map(([title, items]) => ({ title, items }));
  } catch {
    return SKILL_CATEGORIES;
  }
}

export async function getAllAdminSkills(): Promise<AdminSkillItem[]> {
  await connectToDatabase();
  const docs = await Skill.find().sort({ createdAt: 1 }).lean();
  return docs.map((doc) => serializeSkill(doc as SkillDocument));
}
