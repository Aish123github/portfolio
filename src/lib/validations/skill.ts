import { z } from "zod";
import type { TechIconKey } from "@/components/icons/TechIcons";

export const SKILL_CATEGORY_OPTIONS = [
  "Frontend",
  "Backend",
  "Database",
  "Programming & CS Fundamentals",
  "Tools",
] as const;

export const SKILL_ICON_OPTIONS: Array<{ value: TechIconKey; label: string }> = [
  { value: "code", label: "Generic Code" },
  { value: "cloud", label: "Cloud / DevOps" },
  { value: "terminal", label: "CLI / Shell" },
  { value: "html", label: "HTML" },
  { value: "css", label: "CSS" },
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "react", label: "React" },
  { value: "nextjs", label: "Next.js" },
  { value: "tailwind", label: "Tailwind CSS" },
  { value: "nodejs", label: "Node.js" },
  { value: "express", label: "Express.js" },
  { value: "rest", label: "REST API / Web" },
  { value: "mongodb", label: "MongoDB" },
  { value: "mongodb-atlas", label: "MongoDB Atlas" },
  { value: "sql", label: "SQL / Database" },
  { value: "cpp", label: "C++" },
  { value: "python", label: "Python" },
  { value: "dsa", label: "DSA / Algorithms" },
  { value: "oop", label: "OOP / Architecture" },
  { value: "dbms", label: "DBMS / Server" },
  { value: "os", label: "Operating Systems" },
  { value: "networks", label: "Computer Networks" },
  { value: "git", label: "Git" },
  { value: "github", label: "GitHub" },
  { value: "vscode", label: "VS Code" },
  { value: "postman", label: "Postman" },
  { value: "mailtrap", label: "Mailtrap / Email" },
];

export const skillSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Technology name is required.")
    .max(60, "Name must be 60 characters or fewer."),
  category: z.enum(SKILL_CATEGORY_OPTIONS, {
    message: "Please select a valid category.",
  }),
  description: z
    .string()
    .trim()
    .min(5, "Explanation must be at least 5 characters.")
    .max(300, "Explanation must be 300 characters or fewer."),
  icon: z.string().trim().min(1).default("code"),
});

export const partialSkillSchema = skillSchema.partial();
