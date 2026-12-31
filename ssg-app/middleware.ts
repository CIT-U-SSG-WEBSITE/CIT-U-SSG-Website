// middleware.ts — protects /admin/* routes
// Verifies the Supabase session cookie and admin role. Redirects to /admin/login if unauthorized.

import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isAdminUser } from "@/lib/admin-auth";

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Refresh session if expired (getUser() validates the token server-side)
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;
  const isAdminPath = pathname.startsWith("/admin");
  const isLoginPage = pathname === "/admin/login";
  const authorized = isAdminUser(user);

  const copyCookiesToRedirect = (redirectRes: NextResponse) => {
    response.cookies.getAll().forEach((cookie) => {
      redirectRes.cookies.set(cookie);
    });
    redirectRes.headers.set("Cache-Control", "private, no-store, max-age=0");
    return redirectRes;
  };

  // Not logged in or not an authorized admin → redirect to login
  if (isAdminPath && !isLoginPage && !authorized) {
    const loginUrl = new URL("/admin/login", request.url);
    if (user) {
      loginUrl.searchParams.set("error", "unauthorized");
    }
    return copyCookiesToRedirect(NextResponse.redirect(loginUrl));
  }

  // Already logged in as authorized admin + trying to access login → redirect to dashboard
  if (isLoginPage && authorized) {
    return copyCookiesToRedirect(
      NextResponse.redirect(new URL("/admin", request.url))
    );
  }

  response.headers.set("Cache-Control", "private, no-store, max-age=0");
  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
