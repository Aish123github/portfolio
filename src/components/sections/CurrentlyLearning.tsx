"use client";

import { motion, useReducedMotion } from "motion/react";
import { Sparkles } from "lucide-react";
import { CURRENTLY_LEARNING } from "@/data/portfolio";

export default function CurrentlyLearning() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div id="currently-learning" className="mt-12">
      <div className="flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-[#B7A9D6]" />
        <h3 className="text-lg font-semibold tracking-tight text-[#E8E6ED]">
          Currently Learning
        </h3>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        {CURRENTLY_LEARNING.map((item, index) => (
          <motion.div
            key={item.title}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.35,
              delay: prefersReducedMotion ? 0 : index * 0.06,
            }}
            className="flex flex-col justify-between rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] p-5 transition-colors duration-200 hover:border-[#B7A9D6]/32"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <h4 className="text-sm font-semibold text-[#E8E6ED]">
                  {item.title}
                </h4>
                <span className="shrink-0 rounded-full border border-[#B7A9D6]/25 bg-[#17171D] px-2.5 py-0.5 font-mono text-[11px] text-[#B7A9D6]">
                  {item.status}
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#96939F] sm:text-sm">
                {item.focus}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
