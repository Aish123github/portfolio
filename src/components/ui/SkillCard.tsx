"use client";

import { motion, useReducedMotion } from "motion/react";
import { TechIcon } from "@/components/icons/TechIcons";
import type { SkillItem } from "@/data/portfolio";

interface SkillCardProps {
  skill: SkillItem;
  isSelected: boolean;
  onSelect: (skill: SkillItem) => void;
}

export default function SkillCard({
  skill,
  isSelected,
  onSelect,
}: SkillCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="group relative"
    >
      <button
        type="button"
        onClick={() => onSelect(skill)}
        aria-expanded={isSelected}
        aria-label={`${skill.name}: ${skill.description}`}
        className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7A9D6] ${
          isSelected
            ? "border-[#B7A9D6]/60 bg-[#2C2A37] shadow-md shadow-[#B7A9D6]/8"
            : "border-[#B7A9D6]/14 bg-[#25242E] hover:border-[#B7A9D6]/38 hover:bg-[#2A2935]"
        }`}
      >
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
            isSelected
              ? "border-[#B7A9D6]/40 bg-[#17171D] text-[#D2C8E5]"
              : "border-[#B7A9D6]/14 bg-[#17171D]/80 text-[#B7A9D6] group-hover:border-[#B7A9D6]/30 group-hover:text-[#D2C8E5]"
          }`}
        >
          <TechIcon name={skill.icon} className="h-4.5 w-4.5" />
        </span>

        <span className="min-w-0 flex-1 truncate text-sm font-medium text-[#E8E6ED]">
          {skill.name}
        </span>
      </button>

      {/* Desktop hover & keyboard-focus tooltip */}
      <div
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 hidden w-56 -translate-x-1/2 rounded-xl border border-[#B7A9D6]/30 bg-[#17171D]/95 p-3 text-xs leading-relaxed text-[#E8E6ED] opacity-0 shadow-xl shadow-black/50 backdrop-blur-sm transition-all duration-150 group-hover:opacity-100 group-focus-within:opacity-100 sm:block"
      >
        <p className="font-semibold text-[#B7A9D6]">{skill.name}</p>
        <p className="mt-1 text-[#96939F]">{skill.description}</p>
      </div>
    </motion.div>
  );
}
