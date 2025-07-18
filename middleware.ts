import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Protected routes that require authentication
  const protectedRoutes = [
    "/dashboard",
    "/create",
    "/templates",
    "/analytics",
    "/optimize",
    "/publish",
    "/settings",
    "/editor",
  ]

  // Auth routes that should redirect if already logged in
  const authRoutes = ["/login", "/signup"]

  // Check if the current path is protected
  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route))

  // Check if the current path is an auth route
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route))

  // For protected routes, check authentication
  if (isProtectedRoute) {
    // In a real app, you'd check for a valid session/token
    // For now, we'll let the client-side handle auth checks
    return NextResponse.next()
  }

  // For auth routes, redirect if already authenticated
  if (isAuthRoute) {
    // In a real app, you'd check for a valid session/token
    // For now, we'll let the client-side handle auth checks
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
