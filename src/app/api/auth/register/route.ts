import { appUrl, checkRegistration, createToken, createUser, findUserByEmail, startSession } from "@/lib/server/auth";
import { sendVerificationMail } from "@/lib/server/mail";
import { body, json, limited } from "@/lib/server/http";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const tooMany = limited(request, "register", 8, 60 * 60 * 1000);
  if (tooMany) return tooMany;
  const checked = checkRegistration(await body(request));
  if (!checked.ok) return json({ error: checked.error, field: checked.field }, 400);
  if (findUserByEmail(checked.data.email)) return json({ error: "Mit dieser E-Mail-Adresse gibt es schon ein Konto. Bitte melde dich an.", field: "email" }, 409);
  const id = await createUser(checked.data);
  await startSession(id);
  const url = `${await appUrl()}/api/auth/verify?token=${createToken(id, "verify", 72)}`;
  void sendVerificationMail(checked.data.email, checked.data.name, url);
  return json({ ok: true });
}
