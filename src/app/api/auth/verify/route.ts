import { NextResponse } from "next/server";

import { appUrl, consumeToken, promoteIfAdmin } from "@/lib/server/auth";
import { getDb } from "@/lib/server/db";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  const userId = consumeToken(token, "verify");
  const base = await appUrl();
  if (!userId) return NextResponse.redirect(`${base}/profile?verified=0`);
  getDb().prepare("UPDATE users SET email_verified_at = COALESCE(email_verified_at, ?) WHERE id = ?").run(new Date().toISOString(), userId);
  promoteIfAdmin(userId);
  return NextResponse.redirect(`${base}/profile?verified=1`);
}
