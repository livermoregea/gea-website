import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { BUILDERS_ENABLED } from "@/lib/site-features";
import { getActiveGraduationYear } from "@/lib/acceptance-cohorts";
import { isAcceptancePath } from "@/lib/acceptance-path";
import { hasSupabaseConfig } from "@/lib/supabase/config";
import { hasSupabaseSessionCookie } from "@/lib/supabase/session-cookie";

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  if (isAcceptancePath(pathname)) {
    const headers = { "X-Robots-Tag": "noindex, nofollow" };
    const year = pathname.match(/\d{4}/)?.[0];
    const destination = request.nextUrl.clone();
    if (!year) {
      destination.pathname = `/acceptance${getActiveGraduationYear()}`;
      return NextResponse.redirect(destination, {
        status: 307,
        headers: { ...headers, "Cache-Control": "no-store" },
      });
    }

    if (pathname.startsWith("/acceptance/")) {
      destination.pathname = `/acceptance${year}`;
      return NextResponse.redirect(destination, { status: 308, headers });
    }
    return NextResponse.next({ headers });
  }

  // Supabase may send OAuth failures to its Site URL instead of redirect_to.
  if (request.nextUrl.pathname === '/' && request.nextUrl.searchParams.get('error_code') === 'identity_already_exists') {
    const callback = new URL('/auth/callback', request.url);
    callback.searchParams.set('error_code', 'identity_already_exists');
    return NextResponse.redirect(callback);
  }
  // Discord authenticates with Ed25519 (or the worker bearer secret). Do not
  // spend its three-second ACK budget refreshing a browser session.
  if (request.nextUrl.pathname.startsWith('/api/discord/')) return NextResponse.next();
  // Return an actual 404 before streaming or authentication begins.
  if (!BUILDERS_ENABLED && (request.nextUrl.pathname === "/builders" || request.nextUrl.pathname.startsWith("/builders/"))) {
    const unavailable = request.nextUrl.clone();
    unavailable.pathname = "/_not-found";
    unavailable.search = "";
    return NextResponse.rewrite(unavailable, { status: 404, headers: { "X-Robots-Tag": "noindex" } });
  }

  if (pathname === "/" || !hasSupabaseConfig() || !hasSupabaseSessionCookie(request.cookies.getAll().map(({ name }) => name))) {
    return NextResponse.next();
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options?: any }[]) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  await supabase.auth.getUser();

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
