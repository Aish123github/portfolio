"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Cpu,
  Loader2,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { TechIcon, type TechIconKey } from "@/components/icons/TechIcons";
import type { AdminSkillItem } from "@/lib/skills";
import {
  SKILL_CATEGORY_OPTIONS,
  SKILL_ICON_OPTIONS,
  skillSchema,
} from "@/lib/validations/skill";

interface SkillsManagerProps {
  initialSkills: AdminSkillItem[];
}

interface SkillFormState {
  name: string;
  category: (typeof SKILL_CATEGORY_OPTIONS)[number];
  description: string;
  icon: TechIconKey;
}

const EMPTY_FORM: SkillFormState = {
  name: "",
  category: "Frontend",
  description: "",
  icon: "code",
};

export default function SkillsManager({ initialSkills }: SkillsManagerProps) {
  const router = useRouter();
  const [skills, setSkills] = useState<AdminSkillItem[]>(initialSkills);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<SkillFormState>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [pageError, setPageError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [isSeeding, setIsSeeding] = useState(false);

  const groupedSkills = useMemo(() => {
    const groups = new Map<string, AdminSkillItem[]>();
    for (const cat of SKILL_CATEGORY_OPTIONS) {
      groups.set(cat, []);
    }
    for (const skill of skills) {
      if (!groups.has(skill.category)) {
        groups.set(skill.category, []);
      }
      groups.get(skill.category)!.push(skill);
    }
    return Array.from(groups.entries()).filter(([, list]) => list.length > 0);
  }, [skills]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (skill: AdminSkillItem) => {
    setEditingId(skill.id);
    const validCat = SKILL_CATEGORY_OPTIONS.includes(
      skill.category as (typeof SKILL_CATEGORY_OPTIONS)[number]
    )
      ? (skill.category as (typeof SKILL_CATEGORY_OPTIONS)[number])
      : "Frontend";

    setForm({
      name: skill.name,
      category: validCat,
      description: skill.description,
      icon: skill.icon || "code",
    });
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSaving) return;

    const parsed = skillSchema.safeParse(form);
    if (!parsed.success) {
      setFormError(
        parsed.error.issues[0]?.message || "Please check all skill fields."
      );
      return;
    }

    setFormError(null);
    setIsSaving(true);

    try {
      const endpoint = editingId ? `/api/skills/${editingId}` : "/api/skills";
      const method = editingId ? "PATCH" : "POST";

      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        skill?: AdminSkillItem;
        error?: string;
      };

      if (!response.ok || !data.skill) {
        throw new Error(data.error || "Unable to save skill.");
      }

      if (editingId) {
        setSkills((prev) =>
          prev.map((s) => (s.id === editingId ? data.skill! : s))
        );
      } else {
        setSkills((prev) => [...prev, data.skill!]);
      }

      setIsModalOpen(false);
      router.refresh();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (busyId) return;
    setPageError(null);
    setBusyId(id);

    try {
      const response = await fetch(`/api/skills/${id}`, { method: "DELETE" });
      const data = (await response.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || "Unable to delete skill.");
      }

      setSkills((prev) => prev.filter((s) => s.id !== id));
      setConfirmDeleteId(null);
      router.refresh();
    } catch (err) {
      setPageError(err instanceof Error ? err.message : "Delete failed.");
    } finally {
      setBusyId(null);
    }
  };

  const handleSeedStarterSkills = async () => {
    if (isSeeding) return;
    setPageError(null);
    setIsSeeding(true);

    try {
      const response = await fetch("/api/skills/seed", { method: "POST" });
      const data = (await response.json()) as {
        skills?: AdminSkillItem[];
        error?: string;
      };

      if (!response.ok || !data.skills) {
        throw new Error(data.error || "Unable to import starter skills.");
      }

      setSkills(data.skills);
      router.refresh();
    } catch (err) {
      setPageError(err instanceof Error ? err.message : "Import failed.");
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
            About Page Skills
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#E8E6ED] sm:text-3xl">
            Skills &amp; Technologies Manager
          </h1>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#B7A9D6] px-4 py-2.5 text-xs font-semibold text-[#17171D] transition-colors hover:bg-[#D2C8E5] sm:text-sm"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Tech</span>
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

      {skills.length === 0 ? (
        <div className="rounded-2xl border border-[#B7A9D6]/18 bg-[#25242E] p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <Cpu className="mt-0.5 h-5 w-5 shrink-0 text-[#B7A9D6]" />
            <div>
              <h2 className="text-base font-semibold text-[#E8E6ED]">
                No custom skills saved in MongoDB yet
              </h2>
              <p className="mt-1 max-w-xl text-sm text-[#96939F]">
                Right now your `/about` page shows your default 24 skills. Click
                below to import them into MongoDB so you can add newly learned
                technologies, edit descriptions, or remove items anytime.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  disabled={isSeeding}
                  onClick={handleSeedStarterSkills}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#B7A9D6] px-4 py-2 text-xs font-semibold text-[#17171D] transition-colors hover:bg-[#D2C8E5] disabled:opacity-60"
                >
                  {isSeeding ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5" />
                  )}
                  <span>Import 24 Existing Skills</span>
                </button>
                <button
                  type="button"
                  onClick={openCreateModal}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#B7A9D6]/25 bg-[#17171D] px-4 py-2 text-xs font-medium text-[#E8E6ED] hover:border-[#B7A9D6]/50"
                >
                  <Plus className="h-3.5 w-3.5 text-[#B7A9D6]" />
                  <span>Add New Tech</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {groupedSkills.map(([categoryName, items]) => (
            <div
              key={categoryName}
              className="rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] p-5"
            >
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#B7A9D6]">
                {categoryName} ({items.length})
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                {items.map((skill) => (
                  <div
                    key={skill.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-[#B7A9D6]/14 bg-[#17171D]/75 p-3.5"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#B7A9D6]/20 bg-[#25242E] text-[#B7A9D6]">
                        <TechIcon name={skill.icon} className="h-4.5 w-4.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#E8E6ED]">
                          {skill.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#96939F]">
                          {skill.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        disabled={busyId === skill.id}
                        onClick={() => openEditModal(skill)}
                        aria-label={`Edit ${skill.name}`}
                        className="cursor-pointer rounded-lg border border-[#B7A9D6]/18 bg-[#25242E] p-1.5 text-[#96939F] hover:text-[#D2C8E5] disabled:opacity-50"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>

                      {confirmDeleteId === skill.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={busyId === skill.id}
                            onClick={() => handleDelete(skill.id)}
                            aria-label={`Confirm delete ${skill.name}`}
                            className="cursor-pointer rounded-lg bg-rose-500/80 p-1.5 text-white hover:bg-rose-500 disabled:opacity-50"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            aria-label="Cancel delete"
                            className="cursor-pointer rounded-lg border border-[#B7A9D6]/18 bg-[#25242E] p-1.5 text-[#96939F]"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={busyId === skill.id}
                          onClick={() => setConfirmDeleteId(skill.id)}
                          aria-label={`Delete ${skill.name}`}
                          className="cursor-pointer rounded-lg border border-rose-400/20 bg-[#25242E] p-1.5 text-rose-200 hover:border-rose-400/50 disabled:opacity-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Skill Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="skill-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => !isSaving && setIsModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#B7A9D6]/22 bg-[#25242E] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#B7A9D6]">
                  {editingId ? "Edit Skill" : "New Technology"}
                </p>
                <h2
                  id="skill-modal-title"
                  className="mt-1 text-xl font-semibold text-[#E8E6ED]"
                >
                  {editingId ? "Update Technology" : "Add Learned Technology"}
                </h2>
              </div>
              <button
                type="button"
                disabled={isSaving}
                onClick={() => setIsModalOpen(false)}
                aria-label="Close modal"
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
                  Technology Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="e.g. Docker, PostgreSQL, Redis"
                  className="mt-1.5 w-full rounded-xl border border-[#B7A9D6]/18 bg-[#17171D] px-3.5 py-2.5 text-sm text-[#E8E6ED] placeholder-[#96939F]/50 focus:border-[#B7A9D6] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#E8E6ED]">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        category: e.target
                          .value as (typeof SKILL_CATEGORY_OPTIONS)[number],
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#B7A9D6]/18 bg-[#17171D] px-3 py-2.5 text-sm text-[#E8E6ED] focus:border-[#B7A9D6] focus:outline-none"
                  >
                    {SKILL_CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#E8E6ED]">
                    Icon
                  </label>
                  <select
                    value={form.icon}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        icon: e.target.value as TechIconKey,
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#B7A9D6]/18 bg-[#17171D] px-3 py-2.5 text-sm text-[#E8E6ED] focus:border-[#B7A9D6] focus:outline-none"
                  >
                    {SKILL_ICON_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#E8E6ED]">
                  What it is used for (Tooltip)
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
                  placeholder="e.g. Used to containerize applications for consistent deployment."
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#B7A9D6]/18 bg-[#17171D] px-3.5 py-2.5 text-sm text-[#E8E6ED] placeholder-[#96939F]/50 focus:border-[#B7A9D6] focus:outline-none"
                />
              </div>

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
                  <span>{editingId ? "Save Changes" : "Add Tech"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
