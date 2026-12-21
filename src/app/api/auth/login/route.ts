import { findUserByEmail, promoteIfAdmin, startSession, verifyPassword } from "@/lib/server/auth";
import { body, json, limited } from "@/lib/server/http";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const tooMany = limited(request, "login", 15, 15 * 60 * 1000);
  if (tooMany) return tooMany;
  const input = await body(request);
  const email = typeof input.email === "string" ? input.email : "";
  const password = typeof input.password === "string" ? input.password : "";
  const user = email ? findUserByEmail(email) : undefined;
  // The same answer for an unknown address and a wrong password.
  if (!user || !(await verifyPassword(password, user.password_hash))) return json({ error: "E-Mail-Adresse oder Passwort stimmt nicht." }, 401);
  promoteIfAdmin(user.id);
  await startSession(user.id);
  return json({ ok: true });
}
