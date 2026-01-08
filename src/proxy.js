import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";

export async function middleware(request) {
  // 1. Create a simplified response object that we can attach cookies to
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  // 2. Setup the Supabase Client specifically for the Middleware
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        // This logic helps Supabase read/write cookies to keep the session alive
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // 3. Check if the user is actually logged in
  // getUser() is safer than getSession() because it validates the token with the server
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 4. THE RULES:
  
  // Rule A: If user is NOT logged in, and tries to visit a protected page...
  // Redirect them to login.
  if (!user && request.nextUrl.pathname !== "/login") {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Rule B: If user IS logged in, and tries to visit the Login page...
  // Redirect them to the Dashboard (or Home).
  if (user && request.nextUrl.pathname === "/login") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // 5. Return the response (which updates the cookies!)
  return response;
}

// 6. Tell Next.js WHERE to run this middleware
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};