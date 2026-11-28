"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, Mic } from "lucide-react";
import { CURRICULAR_ACTIVITIES_DATA } from "@/data/portfolio";

export default function CurricularActivities() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="activities-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#96939F] transition-colors hover:text-[#D2C8E5] sm:text-sm"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#B7A9D6]" />
          <span>Back to Home</span>
        </Link>
      </div>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="max-w-3xl"
      >
        <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#B7A9D6]">
          <Mic className="h-3.5 w-3.5" />
          <span>Beyond Code</span>
        </p>
        <h1
          id="activities-heading"
          className="mt-1.5 text-3xl font-bold tracking-tight text-[#E8E6ED] sm:text-4xl"
        >
          {CURRICULAR_ACTIVITIES_DATA.heading}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#96939F] sm:text-base">
          {CURRICULAR_ACTIVITIES_DATA.intro}
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {CURRICULAR_ACTIVITIES_DATA.items.map((item, index) => (
          <motion.article
            key={item.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: prefersReducedMotion ? 0 : index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group overflow-hidden rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] transition-colors duration-200 hover:border-[#B7A9D6]/38"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#B7A9D6]/12 bg-[#1D1C26]">
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover object-[50%_25%] transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>

            <div className="p-5">
              <h2 className="text-base font-semibold text-[#E8E6ED]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#96939F]">
                {item.caption}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
