import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE_NAME } from "@/lib/auth";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasSessionCookie = Boolean(
    request.cookies.get(ADMIN_COOKIE_NAME)?.value
  );

  // Optimistic redirect if accessing dashboard without a cookie.
  // Full cryptographic JWT verification runs inside Server Components and API routes.
  if (pathname.startsWith("/admin/dashboard") && !hasSessionCookie) {
    const loginUrl = new URL("/admin/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/dashboard/:path*"],
};
