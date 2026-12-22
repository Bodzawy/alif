import { isPaidLevel } from "@/lib/billing";
import { currentUser, findUserByEmail } from "@/lib/server/auth";
import { grantLevel } from "@/lib/server/billing";
import { body, json } from "@/lib/server/http";

export const dynamic = "force-dynamic";

/** The administrator opens a level for a learner (cash payment, gift): { email, level, months? }. */
export async function POST(request: Request) {
  const admin = await currentUser();
  if (!admin || admin.role !== "admin") return json({ error: "Nicht erlaubt." }, 403);
  const input = await body(request);
  const user = typeof input.email === "string" ? findUserByEmail(input.email) : undefined;
  if (!user) return json({ error: "Kein Konto mit dieser E-Mail-Adresse." }, 404);
  if (!isPaidLevel(input.level)) return json({ error: "Bitte wähle eine Stufe." }, 400);
  const months = typeof input.months === "number" && input.months >= 1 && input.months <= 24 ? Math.floor(input.months) : undefined;
  grantLevel(user.id, input.level, { source: "admin", months, note: `von ${admin.email}` });
  return json({ ok: true });
}
