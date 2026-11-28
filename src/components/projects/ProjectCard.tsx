"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ExternalLink, Globe } from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import type { ProjectItem } from "@/types/project";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasGithubUrl = Boolean(project.githubUrl.trim());
  const hasLiveUrl = Boolean(project.liveUrl.trim());

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: prefersReducedMotion ? 0 : index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] transition-colors duration-200 hover:border-[#B7A9D6]/42 hover:shadow-xl hover:shadow-black/30"
    >
      {/* Project Image / Preview */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-[#B7A9D6]/12 bg-[#1B1A23]">
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={`${project.title} preview`}
            fill
            unoptimized={!project.imageUrl.startsWith("/")}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-mono text-xs text-[#96939F]">
            No preview image
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-[#E8E6ED] transition-colors group-hover:text-[#D2C8E5]">
            {project.title}
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-[#96939F]">
            {project.description}
          </p>

          {/* Tech Stack Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#B7A9D6]/18 bg-[#17171D] px-2.5 py-1 font-mono text-[11px] text-[#B7A9D6]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Links Footer */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#B7A9D6]/10 pt-4">
          {hasGithubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#B7A9D6]/25 bg-[#17171D] px-3 py-1.5 text-xs font-medium text-[#E8E6ED] transition-colors hover:border-[#B7A9D6]/55 hover:text-[#D2C8E5]"
            >
              <GitHubIcon className="h-3.5 w-3.5 text-[#B7A9D6]" />
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3 text-[#96939F]" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#B7A9D6]/12 bg-[#17171D]/60 px-3 py-1.5 font-mono text-[11px] text-[#96939F]">
              <GitHubIcon className="h-3.5 w-3.5 text-[#96939F]/70" />
              <span>GitHub link pending</span>
            </span>
          )}

          {hasLiveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#B7A9D6] px-3 py-1.5 text-xs font-semibold text-[#17171D] transition-colors hover:bg-[#D2C8E5]"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>Live Demo</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#B7A9D6]/12 bg-[#17171D]/60 px-3 py-1.5 font-mono text-[11px] text-[#96939F]">
              <Globe className="h-3.5 w-3.5 text-[#96939F]/70" />
              <span>Demo link pending</span>
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
