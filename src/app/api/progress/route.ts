import { currentUser } from "@/lib/server/auth";
import { body, json, limited } from "@/lib/server/http";
import { isTrack, pullProgress, pushProgress, recordPosition, restartStep } from "@/lib/server/progress-store";

export const dynamic = "force-dynamic";

/** All progress of the logged-in learner, per programme. */
export async function GET() {
  const user = await currentUser();
  if (!user) return json({ error: "Nicht angemeldet." }, 401);
  return json({ pronunciation: pullProgress(user.id, "pronunciation"), speaking: pullProgress(user.id, "speaking"), lastPath: user.lastPath });
}

/** { track, entries } stores pages; { track, restart: key } starts a page again; { position } remembers where the learner is. */
export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) return json({ error: "Nicht angemeldet." }, 401);
  const tooMany = limited(request, `progress-${user.id}`, 120, 60_000);
  if (tooMany) return tooMany;
  const input = await body(request);
  if (typeof input.position === "string") recordPosition(user.id, input.position);
  if (!isTrack(input.track)) return json({ ok: true });
  if (typeof input.restart === "string") restartStep(user.id, input.track, input.restart);
  const merged = input.entries && typeof input.entries === "object" ? pushProgress(user.id, input.track, input.entries as Record<string, unknown>) : {};
  return json({ ok: true, merged });
}
