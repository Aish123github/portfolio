"use client";

import { motion, useReducedMotion } from "motion/react";
import { QUICK_STATS } from "@/data/portfolio";

interface QuickStatsProps {
  publicRepos?: number | null;
}

export default function QuickStats({ publicRepos }: QuickStatsProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Quick statistics"
      className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {QUICK_STATS.map((stat, index) => {
          const isGitHubStat = stat.id === "github" && typeof publicRepos === "number";
          const displayLabel = isGitHubStat ? "Public GitHub Repos" : stat.label;
          const displayValue = isGitHubStat ? String(publicRepos) : stat.value;

          return (
            <motion.div
              key={stat.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.4,
                delay: prefersReducedMotion ? 0 : index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] p-5 transition-colors duration-200 hover:border-[#B7A9D6]/32"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-[#96939F]">
                {displayLabel}
              </p>
              <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-[#E8E6ED]">
                {displayValue}
              </p>
              <p className="mt-1 text-xs text-[#B7A9D6]/85">{stat.detail}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
