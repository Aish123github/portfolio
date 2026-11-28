import { Suspense } from "react";
import { AlertCircle } from "lucide-react";
import SkillsManager from "@/components/admin/SkillsManager";
import { requireAdminSession } from "@/lib/auth";
import { getAllAdminSkills, type AdminSkillItem } from "@/lib/skills";

async function AdminSkillsContent() {
  await requireAdminSession();

  let skills: AdminSkillItem[] = [];
  let errMsg: string | null = null;

  try {
    skills = await getAllAdminSkills();
  } catch (error) {
    errMsg =
      error instanceof Error
        ? error.message
        : "Unable to load skills from MongoDB.";
  }

  if (errMsg) {
    return (
      <div
        role="alert"
        className="flex items-start gap-3 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-5 text-sm text-rose-200"
      >
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
        <div>
          <p className="font-semibold">Unable to load skills</p>
          <p className="mt-1 text-xs text-rose-200/85">{errMsg}</p>
        </div>
      </div>
    );
  }

  return <SkillsManager initialSkills={skills} />;
}

export default function AdminSkillsPage() {
  return (
    <Suspense
      fallback={
        <div className="h-96 animate-pulse rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E]" />
      }
    >
      <AdminSkillsContent />
    </Suspense>
  );
}
