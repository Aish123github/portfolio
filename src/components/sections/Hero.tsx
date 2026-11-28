"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, MessageSquare } from "lucide-react";
import { TechIcon } from "@/components/icons/TechIcons";
import {
  FLOATING_TECH_ICONS,
  HERO_DATA,
  SITE_CONFIG,
} from "@/data/portfolio";

interface HeroProps {
  onOpenContact: () => void;
}

export default function Hero({ onOpenContact }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden py-14 sm:py-20 lg:py-24"
    >
      {/* Very soft ambient lavender radial tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#B7A9D6]/6 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left side: Name, Role, Intro & CTA Buttons */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#B7A9D6]/20 bg-[#25242E] px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#B7A9D6]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B7A9D6]" />
            <span>{HERO_DATA.role}</span>
          </div>

          <p className="mt-6 text-sm font-medium tracking-wide text-[#96939F] sm:text-base">
            {HERO_DATA.greeting}
          </p>

          <h1
            id="hero-heading"
            className="mt-2 text-4xl font-bold tracking-tight text-[#E8E6ED] sm:text-5xl lg:text-6xl"
          >
            {HERO_DATA.name}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E8E6ED]/90 sm:text-lg">
            {HERO_DATA.intro}
          </p>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#96939F] sm:text-base">
            {HERO_DATA.subIntro}
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Link
              href="/about"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#B7A9D6] px-6 py-3 text-sm font-semibold text-[#17171D] shadow-sm shadow-[#B7A9D6]/10 transition-all duration-200 hover:bg-[#D2C8E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7A9D6]"
            >
              <span>{HERO_DATA.primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#B7A9D6]/25 bg-[#25242E] px-6 py-3 text-sm font-semibold text-[#E8E6ED] transition-all duration-200 hover:border-[#B7A9D6]/55 hover:bg-[#25242E]/90 hover:text-[#D2C8E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7A9D6]"
            >
              <MessageSquare className="h-4 w-4 text-[#B7A9D6]" />
              <span>{HERO_DATA.secondaryCta}</span>
            </button>
          </div>
        </motion.div>

        {/* Right side: Profile Photograph + Subtle Floating Tech Badges */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="relative mx-4 my-4 flex items-center justify-center sm:mx-6 sm:my-6">
            {/* Soft radial ambient glow behind photo */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-[#B7A9D6]/12 blur-2xl"
            />

            {/* Clean frame — replace public/images/profile.png anytime */}
            <div className="relative h-64 w-64 overflow-hidden rounded-3xl border border-[#B7A9D6]/22 bg-[#25242E] p-2 shadow-xl shadow-black/35 sm:h-76 sm:w-76 lg:h-84 lg:w-84">
              <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#B7A9D6]/10 bg-[#1E1D26]">
                <Image
                  src={SITE_CONFIG.profileImage}
                  alt={`${SITE_CONFIG.name} — ${SITE_CONFIG.role}`}
                  fill
                  priority
                  sizes="(max-width: 640px) 256px, (max-width: 1024px) 304px, 336px"
                  className="object-cover object-[50%_35%]"
                />
              </div>
            </div>

            {/* Subtle floating technology badges around perimeter */}
            {FLOATING_TECH_ICONS.map((item) => (
              <motion.div
                key={item.name}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, item.yOffset, 0] }
                }
                transition={{
                  duration: item.duration,
                  delay: item.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={`group absolute z-10 ${item.positionClass}`}
              >
                <div
                  tabIndex={0}
                  aria-label={item.name}
                  className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#B7A9D6]/22 bg-[#25242E]/95 opacity-90 shadow-lg shadow-black/30 backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:border-[#B7A9D6]/55 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7A9D6] sm:h-11 sm:w-11"
                >
                  <TechIcon name={item.icon} colored className="h-5 w-5 sm:h-5.5 sm:w-5.5" />
                  <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[#B7A9D6]/25 bg-[#17171D] px-2 py-0.5 text-[11px] font-medium text-[#E8E6ED] opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100">
                    {item.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
