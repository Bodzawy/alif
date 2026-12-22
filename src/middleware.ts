import { NextResponse, type NextRequest } from "next/server";

import { A2_VISIBLE } from "@/lib/features";
import { readSessionCookie, SESSION_COOKIE } from "@/lib/session-token";

// Alif needs an account: the lessons (and the paid services behind them: speech evaluation, text to speech)
// are only open to a logged-in learner. The home page, the log-in / registration pages and the privacy page are open.
// Here only the signed cookie is checked (the middleware cannot open the database); the pages that
// show personal data check the session itself.
// ALIF_REQUIRE_LOGIN=0 switches the check off (automated tests).

const PROTECTED = /^\/(a0|a1|a2|profile|admin|preise)(\/|$)|^\/api\/(pronunciation|tts|check-writing|progress)(\/|$)/;

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  // A2 is hidden (src/lib/features.ts): its pages lead back to the home page.
  if (!A2_VISIBLE && /^\/a2(\/|$)/.test(pathname)) return NextResponse.redirect(new URL("/", request.url));
  if (process.env.ALIF_REQUIRE_LOGIN === "0") return NextResponse.next();
  if (!PROTECTED.test(pathname)) return NextResponse.next();
  if (await readSessionCookie(request.cookies.get(SESSION_COOKIE)?.value)) return NextResponse.next();
  if (pathname.startsWith("/api/")) return NextResponse.json({ error: "Bitte melde dich an." }, { status: 401 });
  const url = request.nextUrl.clone();
  url.pathname = "/login";
  url.search = `?next=${encodeURIComponent(pathname + search)}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/a0/:path*", "/a1/:path*", "/a2/:path*", "/profile/:path*", "/preise/:path*", "/admin/:path*", "/api/:path*"] };
