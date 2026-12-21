import "server-only";

import { NextResponse } from "next/server";

import { createRateLimiter, clientKey } from "@/lib/rate-limit";

export const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

const limiters = new Map<string, ReturnType<typeof createRateLimiter>>();

/** At most `limit` requests per `windowMs` from one client for this `name`; otherwise a 429 response to return. */
export function limited(request: Request, name: string, limit: number, windowMs: number): NextResponse | null {
  let limiter = limiters.get(name);
  if (!limiter) limiters.set(name, (limiter = createRateLimiter({ limit, windowMs })));
  const result = limiter(clientKey(request));
  return result.allowed ? null : json({ error: "Zu viele Versuche. Bitte warte einen Moment und versuche es dann erneut." }, 429);
}

export async function body(request: Request): Promise<Record<string, unknown>> {
  try {
    const value = (await request.json()) as unknown;
    return value && typeof value === "object" ? (value as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}
