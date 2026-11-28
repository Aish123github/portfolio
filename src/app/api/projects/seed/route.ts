import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { INITIAL_PROJECTS } from "@/data/portfolio";
import { getAdminSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { serializeProject } from "@/lib/projects";
import Project, { type ProjectDocument } from "@/models/Project";

export async function POST() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectToDatabase();
    const existingCount = await Project.countDocuments();

    if (existingCount > 0) {
      return NextResponse.json(
        { error: "Projects already exist in the database." },
        { status: 409 }
      );
    }

    const docsToInsert = INITIAL_PROJECTS.map((item) => ({
      title: item.title,
      description: item.description,
      techStack: item.techStack,
      imageUrl: item.imageUrl,
      githubUrl: item.githubUrl,
      liveUrl: item.liveUrl,
      isPublic: item.isPublic,
    }));

    const inserted = await Project.insertMany(docsToInsert);
    revalidatePath("/projects");

    return NextResponse.json(
      {
        projects: inserted.map((doc) =>
          serializeProject(doc as unknown as ProjectDocument)
        ),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/projects/seed failed:", error);
    return NextResponse.json(
      { error: "Unable to seed starter projects." },
      { status: 500 }
    );
  }
}
