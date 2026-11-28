"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, Eye, EyeOff, Loader2, Lock } from "lucide-react";
import { adminLoginSchema } from "@/lib/validations/auth";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
  }>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setServerError(null);
    const parsed = adminLoginSchema.safeParse({ email, password });

    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        email: flattened.email?.[0],
        password: flattened.password?.[0],
      });
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        success?: boolean;
        error?: string;
        fieldErrors?: { email?: string; password?: string };
      };

      if (!response.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setServerError(data.error || "Invalid credentials.");
        return;
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setServerError("Network error while signing in. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-[#B7A9D6]/18 bg-[#25242E] p-6 shadow-2xl shadow-black/40 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#B7A9D6]/25 bg-[#17171D] text-[#B7A9D6]">
          <Lock className="h-4.5 w-4.5" />
        </span>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#B7A9D6]">
            Private Access
          </p>
          <h1 className="text-xl font-bold tracking-tight text-[#E8E6ED]">
            Admin Sign In
          </h1>
        </div>
      </div>

      <p className="mt-3 text-sm text-[#96939F]">
        Sign in to manage portfolio messages and projects.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {serverError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-xs text-rose-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
            <span>{serverError}</span>
          </div>
        )}

        <div>
          <label
            htmlFor="admin-email"
            className="block text-xs font-medium text-[#E8E6ED]"
          >
            Admin Email
          </label>
          <input
            id="admin-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) {
                setFieldErrors((prev) => ({ ...prev, email: undefined }));
              }
            }}
            disabled={isSubmitting}
            placeholder="kumariaastha8698@gmail.com"
            className="mt-1.5 w-full rounded-xl border border-[#B7A9D6]/18 bg-[#17171D] px-3.5 py-2.5 text-sm text-[#E8E6ED] placeholder-[#96939F]/50 transition-colors focus:border-[#B7A9D6] focus:outline-none disabled:opacity-60"
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="admin-password"
            className="block text-xs font-medium text-[#E8E6ED]"
          >
            Password
          </label>
          <div className="relative mt-1.5">
            <input
              id="admin-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) {
                  setFieldErrors((prev) => ({ ...prev, password: undefined }));
                }
              }}
              disabled={isSubmitting}
              placeholder="Enter admin password"
              className="w-full rounded-xl border border-[#B7A9D6]/18 bg-[#17171D] py-2.5 pl-3.5 pr-10 text-sm text-[#E8E6ED] placeholder-[#96939F]/50 transition-colors focus:border-[#B7A9D6] focus:outline-none disabled:opacity-60"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-[#96939F] transition-colors hover:text-[#E8E6ED]"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          {fieldErrors.password && (
            <p className="mt-1.5 text-xs text-rose-300">
              {fieldErrors.password}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#B7A9D6] px-4 py-2.5 text-sm font-semibold text-[#17171D] transition-colors hover:bg-[#D2C8E5] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Signing in...</span>
            </>
          ) : (
            <span>Sign In</span>
          )}
        </button>
      </form>

      <div className="mt-6 border-t border-[#B7A9D6]/12 pt-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#96939F] transition-colors hover:text-[#D2C8E5]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#B7A9D6]" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    </div>
  );
}
