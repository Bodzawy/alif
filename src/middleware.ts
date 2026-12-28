import { NextResponse, type NextRequest } from "next/server";

import { A2_VISIBLE } from "@/lib/features";
import { clientKey, createRateLimiter } from "@/lib/rate-limit";
import { readSessionCookie, SESSION_COOKIE } from "@/lib/session-token";

// Alif needs an account: the lessons (and the paid services behind them: speech evaluation, text to speech)
// are only open to a logged-in learner. The home page, the log-in / registration pages and the privacy page are open.
// Here only the signed cookie is checked (the middleware cannot open the database); the pages that
// show personal data check the session itself.
// ALIF_REQUIRE_LOGIN=0 switches the check off (automated tests).

const PROTECTED = /^\/(a0|a1|a2|profile|admin|preise|audio|videos)(\/|$)|^\/api\/(pronunciation|tts|check-writing|progress)(\/|$)/;

// Recordings and videos: a logged-in learner only, and a limit per address so nobody can pull the whole library with a
// script (a lesson needs a few dozen clips; the limit is far above real use). In production nginx serves /audio/ar/ and
// /videos/ itself and never reaches this code: the same two rules for nginx are in DEPLOY-PROTECT-MEDIA.md.
const MEDIA = /^\/(audio|videos)(\/|$)/;
const mediaLimit = createRateLimiter({ limit: 400, windowMs: 60_000 });

/**
 * The address the learner sees. Behind the server's reverse proxy the request itself says "localhost:3100", so a redirect built
 * from it sends the browser to the wrong place: APP_URL (the server's environment), else the proxy's forwarded host.
 */
function publicUrl(request: NextRequest, path: string): URL {
  const configured = process.env.APP_URL?.replace(/\/$/, "");
  if (configured) return new URL(path, configured);
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? request.nextUrl.host;
  const proto = request.headers.get("x-forwarded-proto") ?? request.nextUrl.protocol.replace(":", "");
  return new URL(path, `${proto}://${host}`);
}

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  // A2 is hidden (src/lib/features.ts): its pages lead back to the home page.
  if (!A2_VISIBLE && /^\/a2(\/|$)/.test(pathname)) return NextResponse.redirect(publicUrl(request, "/"));
  if (process.env.ALIF_REQUIRE_LOGIN === "0") return NextResponse.next();
  if (!PROTECTED.test(pathname)) return NextResponse.next();
  if (MEDIA.test(pathname)) {
    const result = mediaLimit(clientKey(request));
    if (!result.allowed) {
      return new NextResponse("Too many requests", { status: 429, headers: { "Retry-After": String(result.retryAfterSeconds) } });
    }
  }
  if (await readSessionCookie(request.cookies.get(SESSION_COOKIE)?.value)) return NextResponse.next();
  if (MEDIA.test(pathname)) return new NextResponse("Login required", { status: 401 });
  if (pathname.startsWith("/api/")) return NextResponse.json({ error: "Bitte melde dich an." }, { status: 401 });
  return NextResponse.redirect(publicUrl(request, `/login?next=${encodeURIComponent(pathname + search)}`));
}

export const config = { matcher: ["/a0/:path*", "/a1/:path*", "/a2/:path*", "/profile/:path*", "/preise/:path*", "/admin/:path*", "/audio/:path*", "/videos/:path*", "/api/:path*"] };
