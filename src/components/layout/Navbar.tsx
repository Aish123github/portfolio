"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Code2, ExternalLink, Menu, X } from "lucide-react";
import {
  CodeforcesIcon,
  GfgIcon,
  GitHubIcon,
  LeetCodeIcon,
} from "@/components/icons/BrandIcons";
import {
  CODING_PROFILES,
  SITE_CONFIG,
  type CodingProfileItem,
} from "@/data/portfolio";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Curricular Activities", href: "/activities" },
  { label: "Terminal", href: "/#terminal" },
  { label: "Activity", href: "/#github" },
] as const;

function ProfilePlatformIcon({ id }: { id: CodingProfileItem["id"] }) {
  switch (id) {
    case "github":
      return <GitHubIcon className="h-4 w-4 text-[#B7A9D6]" />;
    case "leetcode":
      return <LeetCodeIcon className="h-4 w-4 text-[#B7A9D6]" />;
    case "gfg":
      return <GfgIcon className="h-4 w-4 text-[#B7A9D6]" />;
    case "codeforces":
      return <CodeforcesIcon className="h-4 w-4 text-[#B7A9D6]" />;
  }
}

function ProfilesDropdown({
  isOpen,
  onToggle,
  onClose,
}: {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#B7A9D6]/20 bg-[#25242E] px-3 py-1.5 text-xs font-medium text-[#E8E6ED] transition-colors hover:border-[#B7A9D6]/45 hover:text-[#D2C8E5] sm:text-sm"
      >
        <Code2 className="h-3.5 w-3.5 text-[#B7A9D6]" />
        <span>Profiles</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#96939F] transition-transform duration-150 ${
            isOpen ? "rotate-180 text-[#B7A9D6]" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="menu"
            aria-label="Coding profiles"
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 6, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 6, scale: 0.97 }
            }
            transition={{ duration: 0.15 }}
            className="absolute right-0 z-50 mt-2 w-60 rounded-2xl border border-[#B7A9D6]/22 bg-[#25242E] p-1.5 shadow-2xl shadow-black/55"
          >
            {CODING_PROFILES.map((profile) => (
              <a
                key={profile.id}
                role="menuitem"
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#17171D]/85"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#B7A9D6]/15 bg-[#17171D]">
                    <ProfilePlatformIcon id={profile.id} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#E8E6ED] group-hover:text-[#D2C8E5]">
                      {profile.name}
                    </p>
                    <p className="truncate font-mono text-[10px] text-[#96939F]">
                      {profile.handle}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#96939F] transition-colors group-hover:text-[#B7A9D6]" />
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopProfilesOpen, setDesktopProfilesOpen] = useState(false);
  const [mobileProfilesOpen, setMobileProfilesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#B7A9D6]/12 bg-[#17171D]/85 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          onClick={() => {
            setMobileMenuOpen(false);
            setDesktopProfilesOpen(false);
            setMobileProfilesOpen(false);
          }}
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#E8E6ED] transition-colors hover:text-[#D2C8E5]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#B7A9D6]/25 bg-[#25242E] font-mono text-xs font-semibold text-[#B7A9D6] transition-colors group-hover:border-[#B7A9D6]/50 group-hover:text-[#D2C8E5]">
            {SITE_CONFIG.initials}
          </span>
          <span>{SITE_CONFIG.name}</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-5 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              !link.href.includes("#") && pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#D2C8E5]"
                    : "text-[#96939F] hover:text-[#E8E6ED]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <ProfilesDropdown
            isOpen={desktopProfilesOpen}
            onToggle={() => setDesktopProfilesOpen((prev) => !prev)}
            onClose={() => setDesktopProfilesOpen(false)}
          />
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2.5 md:hidden">
          <ProfilesDropdown
            isOpen={mobileProfilesOpen}
            onToggle={() => {
              setMobileProfilesOpen((prev) => !prev);
              setMobileMenuOpen(false);
            }}
            onClose={() => setMobileProfilesOpen(false)}
          />
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
              setMobileProfilesOpen(false);
            }}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-[#B7A9D6]/20 bg-[#25242E] p-1.5 text-[#E8E6ED]"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4 text-[#B7A9D6]" />
            ) : (
              <Menu className="h-4 w-4 text-[#B7A9D6]" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#B7A9D6]/12 bg-[#17171D]/95 px-4 py-3 md:hidden">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                !link.href.includes("#") && pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#25242E] text-[#D2C8E5]"
                      : "text-[#96939F] hover:bg-[#25242E]/60 hover:text-[#E8E6ED]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
