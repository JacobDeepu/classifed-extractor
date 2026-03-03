import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Paths that don't require authentication
  const publicPaths = ["/login", "/api/auth/login", "/manifest.json", "/icons/"];
  const isPublicPath = publicPaths.some((path) => pathname.startsWith(path));

  // Skip middleware for static assets
  if (
    pathname.includes(".") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/static")
  ) {
    return NextResponse.next();
  }

  const authSession = request.cookies.get("auth_session");

  if (!authSession && !isPublicPath) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  if (authSession && pathname === "/login") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Apply to all routes except those starting with /_next or /static
  matcher: ["/((?!_next|static|favicon.ico).*)"],
};
