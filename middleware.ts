import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_NAME } from "@/lib/auth-cookie";

const protectedRoutes = ["/dashboard", "/writer", "/history", "/documents", "/profile", "/settings"];
const authRoutes = ["/login", "/signup"];

export function middleware(request: NextRequest) {
  const hasToken = Boolean(request.cookies.get(COOKIE_NAME)?.value);
  const path = request.nextUrl.pathname;

  if (protectedRoutes.some((route) => path.startsWith(route)) && !hasToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (authRoutes.includes(path) && hasToken) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"]
};
