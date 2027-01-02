import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { LevelCards, ResultsTable } from "@/components/auth/results";
import { buttonClasses } from "@/components/ui/button";
import { T } from "@/i18n/use-locale";
import { countryName } from "@/lib/countries";
import { PLANS, type PaidLevel } from "@/lib/billing";
import { currentUser } from "@/lib/server/auth";
import { freeLimits, openLevels, paywallOn, usageOf } from "@/lib/server/billing";
import { resultsOf, summarize } from "@/lib/server/progress-store";

export const metadata: Metadata = { title: "Mein Profil · Arabisan" };
export const dynamic = "force-dynamic";

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ verified?: string }> }) {
  const user = await currentUser();
  if (!user) redirect("/login?next=/profile");
  const { verified } = await searchParams;
  const rows = resultsOf(user.id);

  return (
    <div className="container max-w-5xl space-y-8 py-8 sm:py-12" data-testid="profile">
      {verified === "1" && <p className="rounded-2xl bg-success-soft px-4 py-3 font-semibold text-success"><T>Danke! Deine E-Mail-Adresse ist bestätigt.</T></p>}
      {verified === "0" && <p className="rounded-2xl bg-destructive-soft px-4 py-3 text-destructive"><T>Der Bestätigungslink ist abgelaufen oder wurde schon benutzt.</T></p>}

      <header className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border bg-gradient-to-b from-primary-soft/70 to-card p-6 shadow-sm sm:p-8">
        <div>
          <h1 className="text-3xl font-bold">{user.name}</h1>
          <p className="mt-1 text-muted-foreground" dir="ltr">
            {user.email}
            {!user.emailVerified && <span className="ml-2 rounded-full bg-warning-soft px-2 py-0.5 text-xs font-semibold text-warning"><T>E-Mail noch nicht bestätigt</T></span>}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            {user.country ? countryName(user.country) : ""}
            {user.age ? ` · ${user.age}` : ""}
          </p>
        </div>
        {user.lastPath ? (
          <Link href={user.lastPath} className={buttonClasses({ size: "lg" })} data-testid="continue">
            <T>Weiter lernen</T> <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
        ) : (
          <Link href="/a0/letters" className={buttonClasses({ size: "lg" })} data-testid="continue">
            <T>Jetzt starten</T> <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
        )}
      </header>

      {paywallOn() && (
        <section data-testid="access">
          <h2 className="mb-3 text-xl font-bold"><T>Dein Zugang</T></h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {(Object.keys(PLANS) as PaidLevel[]).map((level) => {
              const until = openLevels(user.id)[level];
              return (
                <div key={level} className="rounded-3xl border bg-card p-4 text-sm">
                  <p className="font-bold">{PLANS[level].name}</p>
                  <p className={until ? "text-success" : "text-muted-foreground"}>
                    {until ? <T params={{ date: new Date(until * 1000).toLocaleDateString("de-DE") }}>{"Freigeschaltet bis {date}"}</T> : <T>Nicht freigeschaltet</T>}
                  </p>
                </div>
              );
            })}
            <Link href="/preise" className="flex items-center justify-center rounded-3xl border bg-primary-soft p-4 text-sm font-semibold text-primary hover:bg-primary-soft/70">
              <T>Zu den Preisen</T>
            </Link>
          </div>
          {Object.keys(openLevels(user.id)).length === 0 && (
          <p className="mt-2 text-xs text-muted-foreground">
            <T params={{ used: Math.min(usageOf(user.id).speech, freeLimits().speech), limit: freeLimits().speech }}>{"Genutzt: {used} von {limit} Sprachbewertungen"}</T>
          </p>
          )}
        </section>
      )}

      <section>
        <h2 className="mb-3 text-xl font-bold"><T>Dein Fortschritt</T></h2>
        <LevelCards summary={summarize(rows)} />
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold"><T>Deine Ergebnisse</T></h2>
        <p className="mb-4 text-sm text-muted-foreground"><T>Mit „Neu starten“ kannst du eine Übung wiederholen. Deine beste Punktzahl bleibt gespeichert.</T></p>
        <ResultsTable rows={rows} restart />
      </section>
    </div>
  );
}
