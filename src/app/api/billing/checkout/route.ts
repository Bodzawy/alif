import { isPaidLevel } from "@/lib/billing";
import { appUrl, currentUser } from "@/lib/server/auth";
import { body, json, limited } from "@/lib/server/http";
import { createCheckout, stripeReady } from "@/lib/server/stripe";

export const dynamic = "force-dynamic";

/** { level, consent } → the address of Stripe's payment page. */
export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) return json({ error: "Bitte melde dich an." }, 401);
  const tooMany = limited(request, `checkout-${user.id}`, 10, 10 * 60 * 1000);
  if (tooMany) return tooMany;
  const input = await body(request);
  if (!isPaidLevel(input.level)) return json({ error: "Etwas ist schiefgegangen. Bitte versuche es noch einmal." }, 400);
  if (input.consent !== true) return json({ error: "Bitte bestätige die Bedingungen.", field: "consent" }, 400);
  if (!stripeReady()) return json({ error: "Die Bezahlung ist noch nicht freigeschaltet.", code: "not_ready" }, 503);
  try {
    return json({ url: await createCheckout(user, input.level, await appUrl(), typeof input.locale === "string" ? input.locale : undefined) });
  } catch (error) {
    console.error("[billing] checkout failed", error);
    return json({ error: "Etwas ist schiefgegangen. Bitte versuche es noch einmal." }, 502);
  }
}
