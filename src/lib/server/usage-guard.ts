import "server-only";

import { apiError } from "@/lib/pronunciation/errors";

import { currentUser } from "./auth";
import { consumeUsage, paywallOn, type UsageKind } from "./billing";

/**
 * Counts one use of a paid speech service for the logged-in learner and refuses it over the limit
 * (a 402 answer: the page shows "Du hast das kostenlose Nutzungslimit erreicht"). Null = go on.
 * Only with the payment wall on (ALIF_PAYWALL=1).
 */
export async function guardUsage(kind: UsageKind): Promise<Response | null> {
  if (!paywallOn()) return null;
  let user = null;
  try {
    user = await currentUser();
  } catch {
    // Outside a request (a test): no account, so no limit to apply.
    return null;
  }
  if (!user) return apiError("login_required", 401);
  const result = consumeUsage(user, kind);
  return result.allowed ? null : apiError(result.reason, 402);
}
