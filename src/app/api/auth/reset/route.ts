import { consumeToken, dropOtherSessions, hashPassword, promoteIfAdmin, startSession } from "@/lib/server/auth";
import { getDb } from "@/lib/server/db";
import { body, json, limited } from "@/lib/server/http";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const tooMany = limited(request, "reset", 10, 60 * 60 * 1000);
  if (tooMany) return tooMany;
  const input = await body(request);
  const password = typeof input.password === "string" ? input.password : "";
  if (password.length < 8 || password.length > 200) return json({ error: "Das Passwort braucht mindestens 8 Zeichen." }, 400);
  const userId = typeof input.token === "string" ? consumeToken(input.token, "reset") : null;
  if (!userId) return json({ error: "Der Link ist abgelaufen oder wurde schon benutzt. Bitte fordere einen neuen an." }, 400);
  // The mail reached the owner of the address: that confirms it too.
  getDb().prepare("UPDATE users SET password_hash = ?, email_verified_at = COALESCE(email_verified_at, ?) WHERE id = ?").run(await hashPassword(password), new Date().toISOString(), userId);
  promoteIfAdmin(userId);
  await dropOtherSessions(userId);
  await startSession(userId);
  return json({ ok: true });
}
