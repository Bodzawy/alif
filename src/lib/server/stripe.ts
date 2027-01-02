import "server-only";

import Stripe from "stripe";

import { ACCESS_MONTHS, CURRENCY, PLANS, type PaidLevel } from "@/lib/billing";

import type { User } from "./auth";

// Payment through Stripe Checkout (the learner pays on Stripe's page – card data never reaches Alif).
// STRIPE_SECRET: the same Stripe account as the other site; STRIPE_WEBHOOK_SECRET: from the webhook endpoint of THIS site
// (Stripe dashboard → Developers → Webhooks → https://<this site>/api/stripe/webhook, events checkout.session.completed
// and checkout.session.async_payment_succeeded). Every payment of Alif carries metadata app=alif.

let client: Stripe | undefined;

export function stripeReady(): boolean {
  return Boolean(process.env.STRIPE_SECRET && process.env.STRIPE_WEBHOOK_SECRET);
}

export function stripe(): Stripe {
  const key = process.env.STRIPE_SECRET;
  if (!key) throw new Error("STRIPE_SECRET is not set");
  return (client ??= new Stripe(key));
}

export async function createCheckout(user: User, level: PaidLevel, baseUrl: string, locale?: string): Promise<string> {
  const plan = PLANS[level];
  const session = await stripe().checkout.sessions.create({
    mode: "payment",
    customer_email: user.email,
    client_reference_id: String(user.id),
    locale: (locale as Stripe.Checkout.SessionCreateParams.Locale | undefined) ?? "auto",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: CURRENCY,
          unit_amount: plan.cents,
          product_data: { name: `Arabisan ${plan.name} – ${ACCESS_MONTHS} Monate Zugang`, description: plan.title },
        },
      },
    ],
    metadata: { app: "alif", user_id: String(user.id), level },
    payment_intent_data: { metadata: { app: "alif", user_id: String(user.id), level }, description: `Arabisan ${plan.name}` },
    success_url: `${baseUrl}/preise?paid=1`,
    cancel_url: `${baseUrl}/preise?paid=0`,
  });
  if (!session.url) throw new Error("Stripe returned no checkout url");
  return session.url;
}
