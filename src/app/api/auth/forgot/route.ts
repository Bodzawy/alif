import { appUrl, createToken, findUserByEmail } from "@/lib/server/auth";
import { sendResetMail } from "@/lib/server/mail";
import { body, json, limited } from "@/lib/server/http";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const tooMany = limited(request, "forgot", 5, 60 * 60 * 1000);
  if (tooMany) return tooMany;
  const input = await body(request);
  const user = typeof input.email === "string" ? findUserByEmail(input.email) : undefined;
  if (user) {
    const url = `${await appUrl()}/reset-password?token=${createToken(user.id, "reset", 1)}`;
    void sendResetMail(user.email, user.name, url);
  }
  // Always the same answer: nobody can find out which addresses have an account.
  return json({ ok: true });
}
