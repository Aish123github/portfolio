import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import {
  getAllAdminProjects,
  getPublicProjects,
  serializeProject,
} from "@/lib/projects";
import { projectSchema } from "@/lib/validations/project";
import Project, { type ProjectDocument } from "@/models/Project";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const scope = url.searchParams.get("scope");

  try {
    if (scope === "admin") {
      const session = await getAdminSession();
      if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      const projects = await getAllAdminProjects();
      return NextResponse.json({ projects });
    }

    const projects = await getPublicProjects();
    return NextResponse.json({ projects });
  } catch (error) {
    console.error("GET /api/projects failed:", error);
    return NextResponse.json(
      { error: "Unable to load projects." },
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

  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return NextResponse.json(
      {
        error: "Please fix the project validation errors.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();
    const created = await Project.create(parsed.data);
    revalidatePath("/projects");

    return NextResponse.json(
      { project: serializeProject(created as ProjectDocument) },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/projects failed:", error);
    return NextResponse.json(
      { error: "Unable to create project." },
      { status: 500 }
    );
  }
}
