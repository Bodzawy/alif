import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Check } from "lucide-react";

import { BuyButton } from "@/components/billing/buy-button";
import { T } from "@/i18n/use-locale";
import { ACCESS_MONTHS, FREE_LETTERS, PLANS, formatPrice, type PaidLevel } from "@/lib/billing";
import { currentUser } from "@/lib/server/auth";
import { freeLimits, openLevels, usageOf } from "@/lib/server/billing";
import { stripeReady } from "@/lib/server/stripe";

export const metadata: Metadata = { title: "Preise · Arabisan" };
export const dynamic = "force-dynamic";

const date = (seconds: number) => new Date(seconds * 1000).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });

export default async function PricesPage({ searchParams }: { searchParams: Promise<{ paid?: string }> }) {
  const user = await currentUser();
  if (!user) redirect("/login?next=/preise");
  const { paid } = await searchParams;
  const open = openLevels(user.id);
  const used = usageOf(user.id);
  const limits = freeLimits();
  const ready = stripeReady();

  return (
    <div className="container max-w-5xl space-y-8 py-8 sm:py-12" data-testid="prices">
      {paid === "1" && <p className="rounded-2xl bg-success-soft px-4 py-3 font-semibold text-success"><T>Danke für deinen Kauf! Dein Zugang wird gleich freigeschaltet.</T></p>}
      {paid === "0" && <p className="rounded-2xl bg-muted px-4 py-3"><T>Die Zahlung wurde abgebrochen.</T></p>}

      <header>
        <h1 className="text-3xl font-bold"><T>Preise</T></h1>
        <p className="mt-2 text-muted-foreground">
          <T>Die ersten beiden Buchstaben sind kostenlos. Alles andere schaltest du pro Stufe frei: einmal bezahlen, zwei Monate Zugang.</T>
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-3">
        <section className="rounded-3xl border bg-card p-6 shadow-sm">
          <h2 className="text-xl font-bold"><T>Kostenlos</T></h2>
          <p className="mt-1 text-3xl font-bold text-primary">0 €</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden /> <span><T>Die Buchstaben Alif und Ba</T> ({FREE_LETTERS.length})</span></li>
            <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden /> <span><T params={{ n: limits.speech }}>{"{n} Sprachbewertungen insgesamt"}</T></span></li>
          </ul>
          <p className="mt-4 text-xs text-muted-foreground" data-testid="usage">
            <T params={{ used: Math.min(used.speech, limits.speech), limit: limits.speech }}>{"Genutzt: {used} von {limit} Sprachbewertungen"}</T>
          </p>
        </section>

        {(Object.keys(PLANS) as PaidLevel[]).map((level) => {
          const plan = PLANS[level];
          const until = open[level];
          return (
            <section key={level} className="rounded-3xl border-2 border-primary/30 bg-card p-6 shadow-sm" data-testid={`plan-${level}`}>
              <h2 className="text-xl font-bold">{plan.name} · <T>{plan.title}</T></h2>
              <p className="mt-1 text-3xl font-bold text-primary">{formatPrice(plan.cents)}</p>
              <p className="text-sm text-muted-foreground"><T params={{ n: ACCESS_MONTHS }}>{"{n} Monate Zugang"}</T></p>
              <ul className="mt-4 space-y-2 text-sm">
                <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden /> <span><T>Alle Lektionen dieser Stufe</T></span></li>
                <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden /> <span><T>Sprachbewertung mit großzügigem Tageslimit</T></span></li>
              </ul>
              {until ? (
                <p className="mt-4 rounded-2xl bg-success-soft px-3 py-2 text-sm font-semibold text-success" data-testid={`open-${level}`}>
                  <T params={{ date: date(until) }}>{"Freigeschaltet bis {date}"}</T>
                </p>
              ) : null}
              <BuyButton level={level} label={until ? "Verlängern" : "Jetzt freischalten"} ready={ready} />
            </section>
          );
        })}
      </div>

      <p className="text-xs text-muted-foreground"><T>Preise inklusive Mehrwertsteuer. Die Zahlung läuft über Stripe.</T></p>
    </div>
  );
}
