import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const ADMIN_COOKIE_NAME = "portfolio_admin_token";

export interface AdminTokenPayload {
  sub: string;
  role: "admin";
}

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error(
      "JWT_SECRET is missing or too short (minimum 16 characters)."
    );
  }
  return secret;
}

export function isAuthConfigured(): boolean {
  return Boolean(
    process.env.ADMIN_EMAIL &&
      process.env.ADMIN_PASSWORD_HASH &&
      process.env.JWT_SECRET &&
      process.env.JWT_SECRET.length >= 16
  );
}

function resolvePasswordHash(rawValue: string): string {
  const cleaned = rawValue.trim().replace(/^['"]|['"]$/g, "");
  if (cleaned.startsWith("$2")) {
    return cleaned;
  }
  const decoded = Buffer.from(cleaned, "base64").toString("utf8").trim();
  return decoded.startsWith("$2") ? decoded : cleaned;
}

export async function verifyAdminCredentials(
  email: string,
  password: string
): Promise<boolean> {
  const adminEmail = process.env.ADMIN_EMAIL;
  const rawPasswordHash = process.env.ADMIN_PASSWORD_HASH;

  if (!adminEmail || !rawPasswordHash) {
    throw new Error("Admin credentials are not configured.");
  }

  const adminPasswordHash = resolvePasswordHash(rawPasswordHash);

  const emailMatches =
    email.trim().toLowerCase() === adminEmail.trim().toLowerCase();

  if (!emailMatches) {
    // Run a dummy compare so response timing does not leak email validity
    await bcrypt.compare(password, "$2b$10$invalidhashplaceholder00000000000000000000000");
    return false;
  }

  return bcrypt.compare(password, adminPasswordHash);
}

export function signAdminToken(email: string): string {
  const payload: AdminTokenPayload = {
    sub: email.trim().toLowerCase(),
    role: "admin",
  };

  return jwt.sign(payload, getJwtSecret(), {
    expiresIn: "7d",
  });
}

export function verifyAdminToken(token: string): AdminTokenPayload | null {
  try {
    const decoded = jwt.verify(token, getJwtSecret());
    if (
      typeof decoded === "object" &&
      decoded !== null &&
      "role" in decoded &&
      decoded.role === "admin" &&
      "sub" in decoded &&
      typeof decoded.sub === "string"
    ) {
      return { sub: decoded.sub, role: "admin" };
    }
    return null;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminTokenPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyAdminToken(token);
}

export async function requireAdminSession(): Promise<AdminTokenPayload> {
  await connection();
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
}

export function getAdminCookieOptions(maxAgeSeconds = 60 * 60 * 24 * 7) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: maxAgeSeconds,
  };
}
