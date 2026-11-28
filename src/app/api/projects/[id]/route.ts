import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { getAdminSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { serializeProject } from "@/lib/projects";
import { partialProjectSchema } from "@/lib/validations/project";
import Project, { type ProjectDocument } from "@/models/Project";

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
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = partialProjectSchema.safeParse(body);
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
    const updated = await Project.findByIdAndUpdate(id, parsed.data, {
      returnDocument: "after",
      runValidators: true,
    }).lean();

    if (!updated) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    revalidatePath("/projects");
    return NextResponse.json({
      project: serializeProject(updated as ProjectDocument),
    });
  } catch (error) {
    console.error("PATCH /api/projects/[id] failed:", error);
    return NextResponse.json(
      { error: "Unable to update project." },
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
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  try {
    await connectToDatabase();
    const deleted = await Project.findByIdAndDelete(id).lean();

    if (!deleted) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    revalidatePath("/projects");
    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error("DELETE /api/projects/[id] failed:", error);
    return NextResponse.json(
      { error: "Unable to delete project." },
      { status: 500 }
    );
  }
}
