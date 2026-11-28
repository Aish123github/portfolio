import { INITIAL_PROJECTS } from "@/data/portfolio";
import { connectToDatabase } from "@/lib/mongodb";
import Project, { type ProjectDocument } from "@/models/Project";
import type { ProjectItem } from "@/types/project";

export function serializeProject(doc: ProjectDocument): ProjectItem {
  return {
    id: doc._id.toString(),
    title: doc.title,
    description: doc.description,
    techStack: Array.isArray(doc.techStack) ? doc.techStack : [],
    imageUrl: doc.imageUrl || "",
    githubUrl: doc.githubUrl || "",
    liveUrl: doc.liveUrl || "",
    isPublic: Boolean(doc.isPublic),
  };
}

export async function getPublicProjects(): Promise<ProjectItem[]> {
  try {
    await connectToDatabase();
    const totalCount = await Project.countDocuments();

    // Before any project is created or imported in MongoDB, show the starter portfolio projects
    if (totalCount === 0) {
      return INITIAL_PROJECTS.filter((project) => project.isPublic);
    }

    const docs = await Project.find({ isPublic: true })
      .sort({ createdAt: -1 })
      .lean();

    return docs.map((doc) => serializeProject(doc as ProjectDocument));
  } catch {
    // Graceful fallback if database is not reachable
    return INITIAL_PROJECTS.filter((project) => project.isPublic);
  }
}

export async function getAllAdminProjects(): Promise<ProjectItem[]> {
  await connectToDatabase();
  const docs = await Project.find().sort({ createdAt: -1 }).lean();
  return docs.map((doc) => serializeProject(doc as ProjectDocument));
}
