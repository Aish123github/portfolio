import { z } from "zod";

function isValidOptionalUrlOrPath(value: string): boolean {
  if (!value) return true;
  if (value.startsWith("/")) return true;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isValidOptionalHttpUrl(value: string): boolean {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export const projectSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Title must be at least 2 characters.")
    .max(100, "Title must be 100 characters or fewer."),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters.")
    .max(1000, "Description must be 1000 characters or fewer."),
  techStack: z
    .array(z.string().trim().min(1).max(40))
    .min(1, "Add at least one technology tag.")
    .max(15, "Maximum 15 technology tags allowed."),
  imageUrl: z
    .string()
    .trim()
    .refine(
      isValidOptionalUrlOrPath,
      "Image must be a relative path (/images/...) or a valid http(s) URL."
    )
    .default(""),
  githubUrl: z
    .string()
    .trim()
    .refine(
      isValidOptionalHttpUrl,
      "GitHub URL must start with http:// or https://"
    )
    .default(""),
  liveUrl: z
    .string()
    .trim()
    .refine(
      isValidOptionalHttpUrl,
      "Live demo URL must start with http:// or https://"
    )
    .default(""),
  isPublic: z.boolean().default(true),
});

export const partialProjectSchema = projectSchema.partial();

export type ProjectInput = z.infer<typeof projectSchema>;
