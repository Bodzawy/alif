import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { LevelCards, ResultsTable } from "@/components/auth/results";
import { T } from "@/i18n/use-locale";
import { countryName } from "@/lib/countries";
import { learnerById, requireAdmin } from "@/lib/server/admin";
import { GrantForm } from "@/components/billing/grant-form";
import { openLevels, purchasesOf, usageOf } from "@/lib/server/billing";
import { resultsOf, summarize } from "@/lib/server/progress-store";

export const metadata: Metadata = { title: "Lernende(r) · Arabisan" };
export const dynamic = "force-dynamic";

const when = (iso: string | null) => (iso ? new Date(iso).toLocaleString("de-DE", { dateStyle: "medium", timeStyle: "short" }) : "–");

export default async function LearnerPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const learner = learnerById(Number((await params).id));
  if (!learner) notFound();
  const rows = resultsOf(learner.id);
  const facts: Array<[string, string]> = [
    ["E-Mail", `${learner.email}${learner.emailVerified ? " ✓" : " (nicht bestätigt)"}`],
    ["Telefon", learner.phone ?? "–"],
    ["Alter", String(learner.age ?? "–")],
    ["Geschlecht", learner.gender === "male" ? "männlich" : learner.gender === "female" ? "weiblich" : "–"],
    ["Land", learner.country ? countryName(learner.country) : "–"],
    ["Registriert", when(learner.createdAt)],
    ["Zuletzt angemeldet", when(learner.lastLoginAt)],
    ["Zuletzt aktiv", when(learner.lastSeenAt)],
    ["Zuletzt bei", learner.lastPath ?? "–"],
    ["Tarif", learner.plan],
  ];

  return (
    <div className="container max-w-6xl space-y-8 py-8 sm:py-12" data-testid="learner">
      <Link href="/admin" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" aria-hidden /> <T>Alle Lernenden</T>
      </Link>
      <h1 className="text-3xl font-bold">{learner.name}</h1>
      <dl className="grid gap-x-8 gap-y-3 rounded-3xl border bg-card p-6 text-sm sm:grid-cols-2">
        {facts.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 border-b border-dashed pb-2">
            <dt className="text-muted-foreground"><T>{label}</T></dt>
            <dd className="font-medium" dir="ltr">{value}</dd>
          </div>
        ))}
      </dl>
      <section data-testid="learner-access">
        <h2 className="mb-3 text-xl font-bold"><T>Zugang</T></h2>
        <p className="mb-3 text-sm text-muted-foreground">
          {Object.entries(openLevels(learner.id)).map(([level, until]) => `${level.toUpperCase()} ${new Date(until * 1000).toLocaleDateString("de-DE")}`).join(" · ") || "–"}
          {" · "}
          <T params={{ used: usageOf(learner.id).speech }}>{"Sprachbewertungen genutzt: {used}"}</T>
        </p>
        <GrantForm email={learner.email} />
        {purchasesOf(learner.id).length > 0 && (
          <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
            {purchasesOf(learner.id).map((purchase) => (
              <li key={purchase.id}>
                {purchase.level.toUpperCase()} · {purchase.source === "stripe" ? `${(purchase.amountCents / 100).toLocaleString("de-DE")} €` : "Admin"} · {new Date(purchase.createdAt).toLocaleDateString("de-DE")} → {new Date(purchase.expiresAt * 1000).toLocaleDateString("de-DE")}
              </li>
            ))}
          </ul>
        )}
      </section>
      <section>
        <h2 className="mb-3 text-xl font-bold"><T>Fortschritt</T></h2>
        <LevelCards summary={summarize(rows)} />
      </section>
      <section>
        <h2 className="mb-3 text-xl font-bold"><T>Ergebnisse</T></h2>
        <ResultsTable rows={rows} />
      </section>
    </div>
  );
}
