import { NextRequest, NextResponse } from "next/server";

// Resolves the page locale before any rendering happens and forwards it as a
// request header, so the root layout can set the correct <html lang> on the
// very first server-rendered response — no client-side flash/fallback to
// Romanian on the English routes, no waiting for hydration.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const locale = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "ro";

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-grandio-locale", locale);

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/|_vinext/|favicon.svg|og.png|invitations/|brand/).*)"],
};
