import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Routes that require authentication
const protectedRoutes = ["/dashboard"];

// Routes that should redirect to dashboard if authenticated
const authRoutes = ["/auth/sign-in", "/auth/sign-up"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if the route is protected
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  // Check if the route is an auth route
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));

  if (isProtectedRoute || isAuthRoute) {
    // Fetch session from an internal API route running in the Node runtime.
    // This avoids importing `better-auth` inside the Edge middleware (which causes
    // dynamic-eval errors during the Next build).
    try {
      const sessionRes = await fetch(new URL("/api/auth/session", request.url).toString(), {
        method: "GET",
        headers: request.headers,
        cache: "no-store",
      });

      const session = sessionRes.ok ? await sessionRes.json() : null;

      const isAuthenticated = !!(
        session && (session.user || session.data?.user || session?.userId)
      );

      // Redirect to sign-in if not authenticated and trying to access protected route
      if (isProtectedRoute && !isAuthenticated) {
        const signInUrl = new URL("/auth/sign-in", request.url);
        signInUrl.searchParams.set("callbackUrl", pathname);
        return NextResponse.redirect(signInUrl);
      }

      // Redirect to dashboard if authenticated and trying to access auth routes
      if (isAuthRoute && isAuthenticated) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
      }
    } catch (err) {
      // If the session fetch fails, allow the request to continue.
      console.error("Middleware session check failed:", err);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!api|_next/static|_next/image|favicon.ico|public).*)",
  ],
};
