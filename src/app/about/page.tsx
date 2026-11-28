import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import AboutSkills from "@/components/sections/AboutSkills";
import { SITE_CONFIG } from "@/data/portfolio";
import { getPublicSkillCategories } from "@/lib/skills";

export const metadata: Metadata = {
  title: `About & Skills | ${SITE_CONFIG.name}`,
  description:
    "Explore Aastha Kumari's technical skills, core computer science fundamentals, learning journey, and current focus.",
};

async function AboutPageContent() {
  await connection();
  const skillCategories = await getPublicSkillCategories();
  return <AboutSkills skillCategories={skillCategories} />;
}

export default function AboutPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="h-96 animate-pulse rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E]" />
        </div>
      }
    >
      <AboutPageContent />
    </Suspense>
  );
}
