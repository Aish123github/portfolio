import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowLeft, FolderCode } from "lucide-react";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import { SITE_CONFIG } from "@/data/portfolio";
import { getPublicProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: `Projects | ${SITE_CONFIG.name}`,
  description:
    "Explore full-stack and backend projects built by Aastha Kumari including VedioTube, Project Management Backend, and Next.js Authentication System.",
};

async function PublicProjectsContent() {
  await connection();
  const projects = await getPublicProjects();
  return <ProjectsGrid projects={projects} />;
}

export default function ProjectsPage() {
  return (
    <section
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      {/* Top navigation back */}
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#96939F] transition-colors hover:text-[#D2C8E5] sm:text-sm"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#B7A9D6]" />
          <span>Back to Home</span>
        </Link>
        <span className="text-[#96939F]/40">/</span>
        <Link
          href="/about"
          className="text-xs font-medium text-[#96939F] transition-colors hover:text-[#D2C8E5] sm:text-sm"
        >
          About &amp; Skills
        </Link>
      </div>

      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#B7A9D6]">
            <FolderCode className="h-3.5 w-3.5" />
            <span>Selected Work</span>
          </p>
          <h1
            id="projects-heading"
            className="mt-1.5 text-3xl font-bold tracking-tight text-[#E8E6ED] sm:text-4xl"
          >
            Projects
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#96939F] sm:text-base">
            Backend architectures and full-stack applications focused on clean
            API design, database modeling, and secure authentication.
          </p>
        </div>
      </div>

      {/* Interactive Filterable Projects Grid backed by MongoDB */}
      <Suspense
        fallback={
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="h-80 animate-pulse rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E]"
              />
            ))}
          </div>
        }
      >
        <PublicProjectsContent />
      </Suspense>
    </section>
  );
}
