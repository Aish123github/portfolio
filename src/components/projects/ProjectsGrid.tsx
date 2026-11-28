"use client";

import { useMemo, useState } from "react";
import ProjectCard from "@/components/projects/ProjectCard";
import type { ProjectItem } from "@/types/project";

interface ProjectsGridProps {
  projects: ProjectItem[];
}

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const publicProjects = useMemo(
    () => projects.filter((project) => project.isPublic),
    [projects]
  );

  const filterTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of publicProjects) {
      for (const tech of project.techStack) {
        counts.set(tech, (counts.get(tech) ?? 0) + 1);
      }
    }
    return ["All", ...Array.from(counts.keys())];
  }, [publicProjects]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return publicProjects;
    return publicProjects.filter((project) =>
      project.techStack.includes(activeFilter)
    );
  }, [publicProjects, activeFilter]);

  return (
    <div>
      {/* Tech filter pills */}
      <div
        role="group"
        aria-label="Filter projects by technology"
        className="mt-8 flex flex-wrap gap-2"
      >
        {filterTags.map((tag) => {
          const isActive = activeFilter === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveFilter(tag)}
              aria-pressed={isActive}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                isActive
                  ? "border-[#B7A9D6] bg-[#B7A9D6] font-semibold text-[#17171D]"
                  : "border-[#B7A9D6]/18 bg-[#25242E] text-[#96939F] hover:border-[#B7A9D6]/40 hover:text-[#E8E6ED]"
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] p-8 text-center text-sm text-[#96939F]">
          No projects match the selected technology filter.
        </div>
      )}
    </div>
  );
}
