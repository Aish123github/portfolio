"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  FolderPlus,
  Globe,
  Loader2,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import { projectSchema } from "@/lib/validations/project";
import type { ProjectItem } from "@/types/project";

interface ProjectsManagerProps {
  initialProjects: ProjectItem[];
}

interface ProjectFormState {
  title: string;
  description: string;
  techStack: string[];
  imageUrl: string;
  githubUrl: string;
  liveUrl: string;
  isPublic: boolean;
}

const EMPTY_FORM: ProjectFormState = {
  title: "",
  description: "",
  techStack: [],
  imageUrl: "",
  githubUrl: "",
  liveUrl: "",
  isPublic: true,
};

export default function ProjectsManager({
  initialProjects,
}: ProjectsManagerProps) {
  const router = useRouter();
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [tagInput, setTagInput] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [pageError, setPageError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [isSeeding, setIsSeeding] = useState(false);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setTagInput("");
    setFormError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (project: ProjectItem) => {
    setEditingId(project.id);
    setForm({
      title: project.title,
      description: project.description,
      techStack: [...project.techStack],
      imageUrl: project.imageUrl,
      githubUrl: project.githubUrl,
      liveUrl: project.liveUrl,
      isPublic: project.isPublic,
    });
    setTagInput("");
    setFormError(null);
    setIsModalOpen(true);
  };

  const addTechTag = (raw: string) => {
    const parts = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length === 0) return;

    setForm((prev) => {
      const next = [...prev.techStack];
      for (const part of parts) {
        if (!next.includes(part) && next.length < 15) {
          next.push(part);
        }
      }
      return { ...prev, techStack: next };
    });
    setTagInput("");
  };

  const removeTechTag = (tagToRemove: string) => {
    setForm((prev) => ({
      ...prev,
      techStack: prev.techStack.filter((t) => t !== tagToRemove),
    }));
  };

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSaving) return;

    // Include any pending text typed into the tag input before submitting
    const finalTechStack = [...form.techStack];
    if (tagInput.trim()) {
      const extra = tagInput
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      for (const item of extra) {
        if (!finalTechStack.includes(item) && finalTechStack.length < 15) {
          finalTechStack.push(item);
        }
      }
    }

    const payloadToValidate = {
      ...form,
      techStack: finalTechStack,
    };

    const parsed = projectSchema.safeParse(payloadToValidate);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message;
      setFormError(firstIssue || "Please check all required project fields.");
      return;
    }

    setFormError(null);
    setIsSaving(true);

    try {
      const endpoint = editingId
        ? `/api/projects/${editingId}`
        : "/api/projects";
      const method = editingId ? "PATCH" : "POST";

      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        project?: ProjectItem;
        error?: string;
      };

      if (!response.ok || !data.project) {
        throw new Error(data.error || "Unable to save project.");
      }

      if (editingId) {
        setProjects((prev) =>
          prev.map((p) => (p.id === editingId ? data.project! : p))
        );
      } else {
        setProjects((prev) => [data.project!, ...prev]);
      }

      setIsModalOpen(false);
      router.refresh();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleVisibility = async (project: ProjectItem) => {
    if (busyId) return;
    setPageError(null);
    setBusyId(project.id);

    try {
      const response = await fetch(`/api/projects/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublic: !project.isPublic }),
      });

      const data = (await response.json()) as {
        project?: ProjectItem;
        error?: string;
      };

      if (!response.ok || !data.project) {
        throw new Error(data.error || "Failed to update visibility.");
      }

      setProjects((prev) =>
        prev.map((p) => (p.id === project.id ? data.project! : p))
      );
      router.refresh();
    } catch (err) {
      setPageError(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (busyId) return;
    setPageError(null);
    setBusyId(id);

    try {
      const response = await fetch(`/api/projects/${id}`, {
        method: "DELETE",
      });

      const data = (await response.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || "Failed to delete project.");
      }

      setProjects((prev) => prev.filter((p) => p.id !== id));
      setConfirmDeleteId(null);
      router.refresh();
    } catch (err) {
      setPageError(err instanceof Error ? err.message : "Delete failed.");
    } finally {
      setBusyId(null);
    }
  };

  const handleSeedStarterProjects = async () => {
    if (isSeeding) return;
    setPageError(null);
    setIsSeeding(true);

    try {
      const response = await fetch("/api/projects/seed", { method: "POST" });
      const data = (await response.json()) as {
        projects?: ProjectItem[];
        error?: string;
      };

      if (!response.ok || !data.projects) {
        throw new Error(data.error || "Unable to seed starter projects.");
      }

      setProjects(data.projects);
      router.refresh();
    } catch (err) {
      setPageError(err instanceof Error ? err.message : "Seeding failed.");
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#B7A9D6]">
            Portfolio Content
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#E8E6ED] sm:text-3xl">
            Projects Manager
          </h1>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#B7A9D6] px-4 py-2.5 text-xs font-semibold text-[#17171D] transition-colors hover:bg-[#D2C8E5] sm:text-sm"
        >
          <Plus className="h-4 w-4" />
          <span>Add Project</span>
        </button>
      </div>

      {pageError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3.5 text-xs text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
          <span>{pageError}</span>
        </div>
      )}

      {/* Empty DB state with 1-click Starter Seed */}
      {projects.length === 0 ? (
        <div className="rounded-2xl border border-[#B7A9D6]/18 bg-[#25242E] p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <FolderPlus className="mt-0.5 h-5 w-5 shrink-0 text-[#B7A9D6]" />
            <div>
              <h2 className="text-base font-semibold text-[#E8E6ED]">
                No projects in MongoDB yet
              </h2>
              <p className="mt-1 max-w-xl text-sm text-[#96939F]">
                You can import your 3 starter projects (VedioTube, Project
                Management Backend, Next.js Authentication System) into MongoDB
                with one click so you can edit their links, images, and public
                visibility right here—or create a brand-new project.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  disabled={isSeeding}
                  onClick={handleSeedStarterProjects}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#B7A9D6] px-4 py-2 text-xs font-semibold text-[#17171D] transition-colors hover:bg-[#D2C8E5] disabled:opacity-60"
                >
                  {isSeeding ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5" />
                  )}
                  <span>Import 3 Starter Projects</span>
                </button>
                <button
                  type="button"
                  onClick={openCreateModal}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#B7A9D6]/25 bg-[#17171D] px-4 py-2 text-xs font-medium text-[#E8E6ED] hover:border-[#B7A9D6]/50"
                >
                  <Plus className="h-3.5 w-3.5 text-[#B7A9D6]" />
                  <span>Add Custom Project</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col gap-4 rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] p-5 sm:flex-row sm:items-start"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl border border-[#B7A9D6]/15 bg-[#17171D] sm:w-44">
                {project.imageUrl ? (
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    unoptimized={!project.imageUrl.startsWith("/")}
                    sizes="176px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center font-mono text-[11px] text-[#96939F]">
                    No image
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-base font-semibold text-[#E8E6ED]">
                      {project.title}
                    </h2>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] ${
                        project.isPublic
                          ? "bg-[#B7A9D6]/20 text-[#D2C8E5]"
                          : "border border-[#B7A9D6]/15 bg-[#17171D] text-[#96939F]"
                      }`}
                    >
                      {project.isPublic ? "Public" : "Hidden"}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={busyId === project.id}
                      onClick={() => handleToggleVisibility(project)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#B7A9D6]/20 bg-[#17171D] px-2.5 py-1.5 text-xs text-[#E8E6ED] transition-colors hover:border-[#B7A9D6]/45 disabled:opacity-50"
                    >
                      {project.isPublic ? (
                        <EyeOff className="h-3.5 w-3.5 text-[#B7A9D6]" />
                      ) : (
                        <Eye className="h-3.5 w-3.5 text-[#B7A9D6]" />
                      )}
                      <span>{project.isPublic ? "Hide" : "Publish"}</span>
                    </button>

                    <button
                      type="button"
                      disabled={busyId === project.id}
                      onClick={() => openEditModal(project)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#B7A9D6]/20 bg-[#17171D] px-2.5 py-1.5 text-xs text-[#E8E6ED] transition-colors hover:border-[#B7A9D6]/45 disabled:opacity-50"
                    >
                      <Pencil className="h-3.5 w-3.5 text-[#B7A9D6]" />
                      <span>Edit</span>
                    </button>

                    {confirmDeleteId === project.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={busyId === project.id}
                          onClick={() => handleDelete(project.id)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-rose-500/80 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-500 disabled:opacity-50"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Confirm</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="cursor-pointer rounded-lg border border-[#B7A9D6]/20 bg-[#17171D] px-2 py-1.5 text-xs text-[#96939F]"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={busyId === project.id}
                        onClick={() => setConfirmDeleteId(project.id)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-400/25 bg-[#17171D] px-2.5 py-1.5 text-xs text-rose-200 transition-colors hover:border-rose-400/55 disabled:opacity-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-[#96939F] sm:text-sm">
                  {project.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.techStack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#B7A9D6]/18 bg-[#17171D] px-2 py-0.5 font-mono text-[11px] text-[#B7A9D6]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#96939F]">
                  <span className="inline-flex items-center gap-1">
                    <GitHubIcon className="h-3.5 w-3.5 text-[#B7A9D6]" />
                    <span>
                      {project.githubUrl ? project.githubUrl : "No GitHub URL"}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Globe className="h-3.5 w-3.5 text-[#B7A9D6]" />
                    <span>
                      {project.liveUrl ? project.liveUrl : "No Live URL"}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-form-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => !isSaving && setIsModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#B7A9D6]/22 bg-[#25242E] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#B7A9D6]">
                  {editingId ? "Edit Project" : "New Project"}
                </p>
                <h2
                  id="project-form-title"
                  className="mt-1 text-xl font-semibold text-[#E8E6ED]"
                >
                  {editingId ? "Update Project Details" : "Add Portfolio Project"}
                </h2>
              </div>
              <button
                type="button"
                disabled={isSaving}
                onClick={() => setIsModalOpen(false)}
                aria-label="Close form"
                className="cursor-pointer rounded-lg border border-[#B7A9D6]/15 bg-[#17171D] p-1.5 text-[#96939F] hover:text-[#E8E6ED]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              {formError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-xs text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                  <span>{formError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-[#E8E6ED]">
                  Project Title
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  placeholder="e.g. VedioTube"
                  className="mt-1.5 w-full rounded-xl border border-[#B7A9D6]/18 bg-[#17171D] px-3.5 py-2.5 text-sm text-[#E8E6ED] placeholder-[#96939F]/50 focus:border-[#B7A9D6] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#E8E6ED]">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Describe what the project does and its architecture..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#B7A9D6]/18 bg-[#17171D] px-3.5 py-2.5 text-sm text-[#E8E6ED] placeholder-[#96939F]/50 focus:border-[#B7A9D6] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#E8E6ED]">
                  Technology Tags
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === ",") {
                        e.preventDefault();
                        addTechTag(tagInput);
                      }
                    }}
                    placeholder="Type tag & press Enter (e.g. Node.js, MongoDB)"
                    className="flex-1 rounded-xl border border-[#B7A9D6]/18 bg-[#17171D] px-3.5 py-2 text-sm text-[#E8E6ED] placeholder-[#96939F]/50 focus:border-[#B7A9D6] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => addTechTag(tagInput)}
                    className="cursor-pointer rounded-xl border border-[#B7A9D6]/25 bg-[#17171D] px-3 py-2 text-xs font-medium text-[#D2C8E5] hover:border-[#B7A9D6]/55"
                  >
                    Add
                  </button>
                </div>
                {form.techStack.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {form.techStack.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-md border border-[#B7A9D6]/25 bg-[#17171D] px-2.5 py-1 font-mono text-[11px] text-[#B7A9D6]"
                      >
                        <span>{tag}</span>
                        <button
                          type="button"
                          onClick={() => removeTechTag(tag)}
                          aria-label={`Remove ${tag}`}
                          className="cursor-pointer text-[#96939F] hover:text-[#E8E6ED]"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#E8E6ED]">
                  Image Path or URL (optional)
                </label>
                <input
                  type="text"
                  value={form.imageUrl}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, imageUrl: e.target.value }))
                  }
                  placeholder="/images/projects/vediotube.png or https://..."
                  className="mt-1.5 w-full rounded-xl border border-[#B7A9D6]/18 bg-[#17171D] px-3.5 py-2 text-sm text-[#E8E6ED] placeholder-[#96939F]/50 focus:border-[#B7A9D6] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#E8E6ED]">
                    GitHub URL (optional)
                  </label>
                  <input
                    type="url"
                    value={form.githubUrl}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        githubUrl: e.target.value,
                      }))
                    }
                    placeholder="https://github.com/..."
                    className="mt-1.5 w-full rounded-xl border border-[#B7A9D6]/18 bg-[#17171D] px-3.5 py-2 text-sm text-[#E8E6ED] placeholder-[#96939F]/50 focus:border-[#B7A9D6] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#E8E6ED]">
                    Live Demo URL (optional)
                  </label>
                  <input
                    type="url"
                    value={form.liveUrl}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, liveUrl: e.target.value }))
                    }
                    placeholder="https://..."
                    className="mt-1.5 w-full rounded-xl border border-[#B7A9D6]/18 bg-[#17171D] px-3.5 py-2 text-sm text-[#E8E6ED] placeholder-[#96939F]/50 focus:border-[#B7A9D6] focus:outline-none"
                  />
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-xs text-[#E8E6ED]">
                <input
                  type="checkbox"
                  checked={form.isPublic}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, isPublic: e.target.checked }))
                  }
                  className="h-4 w-4 rounded border-[#B7A9D6]/30 bg-[#17171D] accent-[#B7A9D6]"
                />
                <span>Display publicly on /projects page</span>
              </label>

              <div className="flex justify-end gap-3 border-t border-[#B7A9D6]/12 pt-4">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => setIsModalOpen(false)}
                  className="cursor-pointer rounded-xl border border-[#B7A9D6]/20 bg-[#17171D] px-4 py-2 text-xs font-medium text-[#96939F] hover:text-[#E8E6ED]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#B7A9D6] px-5 py-2 text-xs font-semibold text-[#17171D] transition-colors hover:bg-[#D2C8E5] disabled:opacity-60"
                >
                  {isSaving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>{editingId ? "Save Changes" : "Create Project"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
