import type Stripe from "stripe";

import { isPaidLevel } from "@/lib/billing";
import { getDb } from "@/lib/server/db";
import { grantLevel } from "@/lib/server/billing";
import { stripe } from "@/lib/server/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Stripe tells us about a payment here. The signature is checked with STRIPE_WEBHOOK_SECRET; only payments of Alif
 * (metadata app=alif) count – the same Stripe account serves another site, whose events are ignored.
 * A paid checkout session opens the level once (its session id is unique).
 */
export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return new Response("not configured", { status: 500 });
  let event: Stripe.Event;
  try {
    event = stripe().webhooks.constructEvent(await request.text(), request.headers.get("stripe-signature") ?? "", secret, 300);
  } catch {
    return new Response("invalid signature", { status: 400 });
  }
  if (event.type !== "checkout.session.completed" && event.type !== "checkout.session.async_payment_succeeded") return new Response("ignored", { status: 200 });
  const session = event.data.object as Stripe.Checkout.Session;
  if (session.metadata?.app !== "alif" || session.payment_status !== "paid") return new Response("ignored", { status: 200 });
  const userId = Number(session.metadata.user_id);
  const level = session.metadata.level;
  if (!Number.isInteger(userId) || !isPaidLevel(level) || !getDb().prepare("SELECT 1 FROM users WHERE id = ?").get(userId)) {
    console.error("[billing] payment for an unknown user or level", session.id);
    return new Response("unknown user", { status: 200 });
  }
  grantLevel(userId, level, { source: "stripe", amountCents: session.amount_total ?? 0, stripeSessionId: session.id });
  return new Response("ok", { status: 200 });
}
