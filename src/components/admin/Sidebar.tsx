"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Cpu,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  MessageSquare,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

interface SidebarProps {
  adminEmail: string;
}

const NAV_ITEMS = [
  {
    label: "Overview",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Messages",
    href: "/admin/dashboard/messages",
    icon: MessageSquare,
  },
  {
    label: "Projects",
    href: "/admin/dashboard/projects",
    icon: FolderKanban,
  },
  {
    label: "Skills",
    href: "/admin/dashboard/skills",
    icon: Cpu,
  },
] as const;

export default function Sidebar({ adminEmail }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } finally {
      setIsLoggingOut(false);
    }
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <div className="flex items-center justify-between border-b border-[#B7A9D6]/12 pb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#B7A9D6]">
              Admin Panel
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[#E8E6ED]">
              {SITE_CONFIG.name}
            </p>
            <p className="mt-0.5 truncate text-xs text-[#96939F]">
              {adminEmail}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close navigation"
            className="rounded-lg p-1 text-[#96939F] hover:text-[#E8E6ED] lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav aria-label="Admin navigation" className="mt-4 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "border border-[#B7A9D6]/35 bg-[#17171D] text-[#D2C8E5]"
                    : "border border-transparent text-[#96939F] hover:bg-[#17171D]/60 hover:text-[#E8E6ED]"
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    isActive ? "text-[#B7A9D6]" : "text-[#96939F]"
                  }`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 space-y-2 border-t border-[#B7A9D6]/12 pt-4">
        <Link
          href="/"
          className="flex items-center justify-between rounded-xl border border-[#B7A9D6]/16 bg-[#17171D]/70 px-3.5 py-2 text-xs font-medium text-[#96939F] transition-colors hover:border-[#B7A9D6]/35 hover:text-[#E8E6ED]"
        >
          <span>View Public Site</span>
          <ExternalLink className="h-3.5 w-3.5 text-[#B7A9D6]" />
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#B7A9D6]/20 bg-[#17171D] px-3.5 py-2.5 text-xs font-semibold text-[#E8E6ED] transition-colors hover:border-rose-400/40 hover:text-rose-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoggingOut ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Signing out...</span>
            </>
          ) : (
            <>
              <LogOut className="h-3.5 w-3.5 text-[#B7A9D6]" />
              <span>Logout</span>
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Header Bar */}
      <div className="flex items-center justify-between rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] px-4 py-3 lg:hidden">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#B7A9D6]">
            Admin Dashboard
          </p>
          <p className="text-sm font-semibold text-[#E8E6ED]">
            {SITE_CONFIG.name}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsMobileOpen((prev) => !prev)}
          aria-expanded={isMobileOpen}
          aria-label="Toggle admin menu"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#B7A9D6]/20 bg-[#17171D] px-3 py-1.5 text-xs font-medium text-[#E8E6ED]"
        >
          <Menu className="h-4 w-4 text-[#B7A9D6]" />
          <span>Menu</span>
        </button>
      </div>

      {/* Mobile Collapsible Sidebar */}
      {isMobileOpen && (
        <div className="rounded-2xl border border-[#B7A9D6]/18 bg-[#25242E] lg:hidden">
          {navContent}
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] lg:block">
        {navContent}
      </aside>
    </>
  );
}
