import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { decrypt } from "./lib/auth";

export async function proxy(request: NextRequest) {
  const sessionCookie = request.cookies.get("session")?.value;
  const session = await decrypt(sessionCookie);
  const { pathname } = request.nextUrl;

  if (!session && (pathname.startsWith("/admin") || pathname.startsWith("/teacher") || pathname.startsWith("/student"))) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (session) {
    if (pathname.startsWith("/admin") && session.role !== "admin") return NextResponse.redirect(new URL(`/${session.role}`, request.url));
    if (pathname.startsWith("/teacher") && session.role !== "teacher") return NextResponse.redirect(new URL(`/${session.role}`, request.url));
    if (pathname.startsWith("/student") && session.role !== "student") return NextResponse.redirect(new URL(`/${session.role}`, request.url));
  }

  if (session && (pathname === "/login" || pathname === "/register" || pathname === "/")) {
    return NextResponse.redirect(new URL(`/${session.role}`, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login", "/register", "/admin/:path*", "/teacher/:path*", "/student/:path*"],
};