import { Suspense } from "react";
import type { Metadata } from "next";
import Sidebar from "@/components/admin/Sidebar";
import { SITE_CONFIG } from "@/data/portfolio";
import { requireAdminSession } from "@/lib/auth";

export const metadata: Metadata = {
  title: `Admin Dashboard | ${SITE_CONFIG.name}`,
  robots: { index: false, follow: false },
};

async function ProtectedAdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdminSession();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-start lg:px-8">
      <Sidebar adminEmail={session.sub} />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:px-8">
          <div className="h-24 w-full animate-pulse rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] lg:h-96 lg:w-64" />
          <div className="h-96 flex-1 animate-pulse rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E]" />
        </div>
      }
    >
      <ProtectedAdminShell>{children}</ProtectedAdminShell>
    </Suspense>
  );
}
