"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Info, X } from "lucide-react";
import CurrentlyLearning from "@/components/sections/CurrentlyLearning";
import SkillCard from "@/components/ui/SkillCard";
import {
  ABOUT_DATA,
  SKILL_CATEGORIES,
  type SkillCategory,
  type SkillItem,
} from "@/data/portfolio";

interface AboutSkillsProps {
  skillCategories?: SkillCategory[];
}

export default function AboutSkills({
  skillCategories = SKILL_CATEGORIES,
}: AboutSkillsProps) {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleToggleSkill = (skill: SkillItem) => {
    setSelectedSkill((prev) => (prev?.name === skill.name ? null : skill));
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      {/* Back to Home link */}
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#96939F] transition-colors hover:text-[#D2C8E5] sm:text-sm"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#B7A9D6]" />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Section Header */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#B7A9D6]">
            About &amp; Skills
          </p>
          <h1
            id="about-heading"
            className="mt-1.5 text-3xl font-bold tracking-tight text-[#E8E6ED] sm:text-4xl"
          >
            {ABOUT_DATA.heading}
          </h1>
          <p className="mt-2 text-sm text-[#96939F] sm:text-base">
            {ABOUT_DATA.subheading}
          </p>
        </div>

        <p className="inline-flex items-center gap-1.5 text-xs text-[#96939F]">
          <Info className="h-3.5 w-3.5 text-[#B7A9D6]" />
          <span>Hover or tap any card to view details</span>
        </p>
      </motion.div>

      {/* Interactive Selected Skill Detail Banner (Mobile & Click Accessible) */}
      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            role="status"
            aria-live="polite"
            className="mt-6 flex items-start justify-between gap-4 rounded-xl border border-[#B7A9D6]/35 bg-[#25242E] p-4 shadow-md"
          >
            <div>
              <p className="text-sm font-semibold text-[#B7A9D6]">
                {selectedSkill.name}
              </p>
              <p className="mt-1 text-sm text-[#E8E6ED]/90">
                {selectedSkill.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              aria-label="Dismiss skill explanation"
              className="cursor-pointer rounded-lg border border-[#B7A9D6]/15 bg-[#17171D] p-1 text-[#96939F] transition-colors hover:text-[#E8E6ED]"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Skill Categories */}
      <div className="mt-8 space-y-8">
        {skillCategories.map((category) => (
          <div key={category.title}>
            <h3 className="mb-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#B7A9D6]/90">
              {category.title}
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
              {category.items.map((skill) => (
                <SkillCard
                  key={skill.name}
                  skill={skill}
                  isSelected={selectedSkill?.name === skill.name}
                  onSelect={handleToggleSkill}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Authentic About Description below Skill Cards */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45 }}
        className="mt-12 rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] p-6 sm:p-8"
      >
        <h3 className="text-lg font-semibold text-[#E8E6ED]">
          My Journey &amp; Approach
        </h3>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#96939F] sm:text-base">
          {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </motion.div>

      {/* Currently Learning */}
      <CurrentlyLearning />

      {/* View My Projects CTA */}
      <div className="mt-10 flex justify-start">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-xl bg-[#B7A9D6] px-6 py-3 text-sm font-semibold text-[#17171D] shadow-sm shadow-[#B7A9D6]/10 transition-colors duration-200 hover:bg-[#D2C8E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7A9D6]"
        >
          <span>{ABOUT_DATA.ctaLabel}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
