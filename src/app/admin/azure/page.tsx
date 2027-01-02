import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { T } from "@/i18n/use-locale";
import { requireAdmin } from "@/lib/server/admin";
import { azurePrices, dailyUsage, formatUsd as usd, monthOrCurrent, monthSummary, topUsers, usageMonths, type CostedSums } from "@/lib/server/azure-usage";

export const metadata: Metadata = { title: "Azure · Arabisan" };
export const dynamic = "force-dynamic";

const minutes = (ms: number) => (ms / 60_000).toLocaleString("en-US", { maximumFractionDigits: 1 });
const count = (n: number) => n.toLocaleString("en-US");
const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("de-DE", { timeZone: "UTC" });
const cell = "px-4 py-3 tabular-nums";

function UsageCells({ row }: { row: CostedSums }) {
  return (
    <>
      <td className={cell}>{count(row.sttCalls)}</td>
      <td className={cell}>{minutes(row.audioMs)}</td>
      <td className={cell}>{count(row.chars)}</td>
      <td className={cell}>{count(row.sttFailed + row.ttsFailed)}</td>
      <td className={`${cell} font-semibold`}>{usd(row.cost)}</td>
    </>
  );
}

function UsageHead({ first }: { first: string }) {
  return (
    <thead className="border-b bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
      <tr>
        <th className="px-4 py-3"><T>{first}</T></th>
        <th className="px-4 py-3"><T>Aussprache-Bewertungen</T></th>
        <th className="px-4 py-3"><T>Audio-Minuten</T></th>
        <th className="px-4 py-3"><T>Sprachausgabe (Zeichen)</T></th>
        <th className="px-4 py-3"><T>Fehlgeschlagene Anfragen</T></th>
        <th className="px-4 py-3"><T>Geschätzte Kosten</T></th>
      </tr>
    </thead>
  );
}

export default async function AzureUsagePage({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  await requireAdmin();
  const month = monthOrCurrent((await searchParams).month);
  const prices = azurePrices();
  const summary = monthSummary(month, prices);
  const days = dailyUsage(30, prices);
  const users = topUsers(month, 20, prices);
  const months = usageMonths();

  const cards: Array<[string, string]> = [
    [usd(summary.cost), "Geschätzte Kosten"],
    [count(summary.sttCalls), "Aussprache-Bewertungen"],
    [minutes(summary.audioMs), "Audio-Minuten"],
    [count(summary.chars), "Sprachausgabe (Zeichen)"],
    [summary.perLearner === null ? "–" : usd(summary.perLearner), "Durchschnitt pro Lernende(r)"],
    [count(summary.sttFailed + summary.ttsFailed), "Fehlgeschlagene Anfragen"],
  ];

  return (
    <div className="container max-w-6xl space-y-8 py-8 sm:py-12" data-testid="azure-usage">
      <Link href="/admin" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" aria-hidden /> <T>Verwaltung</T>
      </Link>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold"><T>Azure-Verbrauch</T></h1>
        <p className="max-w-3xl text-sm text-muted-foreground">
          <T>Gezählt wird nur, was die Arabisan-Seite bei Azure verbraucht, seit es diesen Zähler gibt. Die alte Masaar-Plattform, Tests auf einem lokalen Rechner und die Herstellung der Intro-Videos nutzen denselben Azure-Schlüssel und fehlen hier. Die genaue Rechnung steht im Azure-Portal.</T>
        </p>
      </div>

      <nav className="flex flex-wrap items-center gap-2 text-sm">
        <span className="font-semibold"><T>Monat</T>:</span>
        {months.map((m) => (
          <Link
            key={m}
            href={`/admin/azure?month=${m}`}
            className={`rounded-full border px-3 py-1 tabular-nums focus-ring ${m === month ? "border-primary bg-primary text-primary-foreground" : "hover:bg-primary-soft"}`}
            aria-current={m === month ? "page" : undefined}
            dir="ltr"
          >
            {m}
          </Link>
        ))}
      </nav>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {cards.map(([value, label]) => (
          <div key={label} className="rounded-3xl border bg-card p-5 shadow-sm">
            <p className="text-3xl font-bold tabular-nums text-primary" data-testid="azure-stat" dir="ltr">{value}</p>
            <p className="text-sm text-muted-foreground"><T>{label}</T></p>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground" data-testid="azure-prices">
        <T params={{ stt: usd(prices.sttPerHour), tts: usd(prices.ttsPerMillion) }}>{"Preise: {stt} pro Audiostunde (Aussprache-Bewertung), {tts} pro 1 Million Zeichen (Sprachausgabe)."}</T>
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-bold"><T>Letzte 30 Tage</T></h2>
        <div className="overflow-x-auto rounded-3xl border bg-card">
          <table className="w-full min-w-[44rem] text-start text-sm" data-testid="azure-days">
            <UsageHead first="Datum" />
            <tbody className="divide-y">
              {days.map((row) => (
                <tr key={row.day}>
                  <td className="px-4 py-3">{day(row.day)}</td>
                  <UsageCells row={row} />
                </tr>
              ))}
              {days.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground"><T>Noch kein Verbrauch.</T></td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold"><T>Wer am meisten verbraucht</T> <span className="font-normal tabular-nums text-muted-foreground" dir="ltr">({month})</span></h2>
        <div className="overflow-x-auto rounded-3xl border bg-card">
          <table className="w-full min-w-[44rem] text-start text-sm" data-testid="azure-users">
            <UsageHead first="Lernende(r)" />
            <tbody className="divide-y">
              {users.map((row) => (
                <tr key={row.userId}>
                  <td className="px-4 py-3">
                    {row.userId === 0 ? (
                      <T>Ohne Anmeldung</T>
                    ) : row.name ? (
                      <>
                        <Link href={`/admin/learners/${row.userId}`} className="font-semibold text-primary hover:underline">{row.name}</Link>
                        <span className="block text-xs text-muted-foreground" dir="ltr">{row.email}</span>
                      </>
                    ) : (
                      <span dir="ltr">#{row.userId}</span>
                    )}
                  </td>
                  <UsageCells row={row} />
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground"><T>Noch kein Verbrauch.</T></td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
