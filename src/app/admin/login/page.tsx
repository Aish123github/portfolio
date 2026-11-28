import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import LoginForm from "@/components/admin/LoginForm";
import { SITE_CONFIG } from "@/data/portfolio";
import { getAdminSession } from "@/lib/auth";

export const metadata: Metadata = {
  title: `Admin Login | ${SITE_CONFIG.name}`,
  robots: { index: false, follow: false },
};

async function RedirectIfAuthenticated() {
  await connection();
  const session = await getAdminSession();
  if (session) {
    redirect("/admin/dashboard");
  }
  return <LoginForm />;
}

export default function AdminLoginPage() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-6xl items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <div className="h-96 w-full max-w-md animate-pulse rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E]" />
        }
      >
        <RedirectIfAuthenticated />
      </Suspense>
    </section>
  );
}
