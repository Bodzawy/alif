import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";

import { T } from "@/i18n/use-locale";
import { A2_VISIBLE } from "@/lib/features";
import { COUNTRY_CODES, countryName } from "@/lib/countries";
import { listLearners, overview, requireAdmin } from "@/lib/server/admin";
import { formatUsd, monthOrCurrent, monthSummary } from "@/lib/server/azure-usage";

export const metadata: Metadata = { title: "Verwaltung · Arabisan" };
export const dynamic = "force-dynamic";

const date = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" }) : "–");
const input = "h-11 rounded-2xl border bg-card px-3 text-sm focus-ring";

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ q?: string; country?: string; level?: string }> }) {
  await requireAdmin();
  const filter = await searchParams;
  const stats = overview();
  const azureMonth = monthSummary(monthOrCurrent(undefined));
  const learners = listLearners(filter);
  const exportQuery = new URLSearchParams(Object.entries(filter).filter(([, value]) => value) as Array<[string, string]>).toString();

  return (
    <div className="container max-w-7xl space-y-8 py-8 sm:py-12" data-testid="admin">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold"><T>Verwaltung</T></h1>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/azure" className="rounded-2xl border px-4 py-2 text-sm font-semibold text-primary hover:bg-primary-soft focus-ring" data-testid="azure-link"><T>Azure-Verbrauch</T></Link>
          <Link href="/admin/purchases" className="rounded-2xl border px-4 py-2 text-sm font-semibold text-primary hover:bg-primary-soft focus-ring" data-testid="purchases-link"><T>Käufe</T></Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          [stats.total, "Registrierte Lernende"],
          [stats.newThisWeek, "Neu in den letzten 7 Tagen"],
          [stats.activeThisWeek, "Aktiv in den letzten 7 Tagen"],
        ].map(([n, label]) => (
          <div key={label as string} className="rounded-3xl border bg-card p-5 shadow-sm">
            <p className="text-4xl font-bold text-primary" data-testid="stat">{n}</p>
            <p className="text-sm text-muted-foreground"><T>{label as string}</T></p>
          </div>
        ))}
        <Link href="/admin/azure" className="rounded-3xl border bg-card p-5 shadow-sm hover:bg-primary-soft focus-ring" data-testid="azure-card">
          <p className="text-4xl font-bold tabular-nums text-primary" dir="ltr">{formatUsd(azureMonth.cost)}</p>
          <p className="text-sm text-muted-foreground"><T>Azure diesen Monat (geschätzt)</T></p>
        </Link>
      </div>

      {stats.countries.length > 0 && (
        <p className="text-sm text-muted-foreground">
          <T>Länder</T>: {stats.countries.slice(0, 8).map((c) => `${countryName(c.country)} (${c.n})`).join(" · ")}
        </p>
      )}

      <form className="flex flex-wrap items-end gap-3" action="/admin">
        <label className="text-sm font-semibold">
          <T>Suche</T>
          <input name="q" defaultValue={filter.q ?? ""} placeholder="Name / E-Mail" className={`${input} mt-1 block w-56`} />
        </label>
        <label className="text-sm font-semibold">
          <T>Land</T>
          <select name="country" defaultValue={filter.country ?? ""} className={`${input} mt-1 block`}>
            <option value="">–</option>
            {COUNTRY_CODES.map((code) => ({ code, name: countryName(code) })).sort((a, b) => a.name.localeCompare(b.name, "de")).map((c) => (
              <option key={c.code} value={c.code}>{c.name}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold">
          <T>Stufe</T>
          <select name="level" defaultValue={filter.level ?? ""} className={`${input} mt-1 block`}>
            <option value="">–</option>
            <option value="a0">A0</option>
            <option value="a1">A1</option>
            {A2_VISIBLE && <option value="a2">A2</option>}
          </select>
        </label>
        <button type="submit" className="h-11 rounded-2xl bg-primary px-5 text-sm font-semibold text-primary-foreground focus-ring"><T>Filtern</T></button>
        <Link href={`/admin/export${exportQuery ? `?${exportQuery}` : ""}`} className="ml-auto inline-flex h-11 items-center gap-2 rounded-2xl border px-4 text-sm font-semibold text-primary hover:bg-primary-soft focus-ring" data-testid="export">
          <Download className="h-4 w-4" aria-hidden /> CSV
        </Link>
      </form>

      <div className="overflow-x-auto rounded-3xl border bg-card">
        <table className="w-full min-w-[60rem] text-left text-sm" data-testid="learners">
          <thead className="border-b bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3"><T>Land</T></th>
              <th className="px-4 py-3"><T>Alter</T></th>
              <th className="px-4 py-3"><T>Registriert</T></th>
              <th className="px-4 py-3"><T>Zuletzt aktiv</T></th>
              <th className="px-4 py-3">A0</th>
              <th className="px-4 py-3">A1</th>
              {A2_VISIBLE && <th className="px-4 py-3">A2</th>}
              <th className="px-4 py-3"><T>Ø Lektion</T></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {learners.map((learner) => (
              <tr key={learner.id} className="hover:bg-muted/40">
                <td className="px-4 py-3">
                  <Link href={`/admin/learners/${learner.id}`} className="font-semibold text-primary hover:underline">{learner.name}</Link>
                  {learner.role === "admin" && <span className="ml-2 rounded-full bg-primary-soft px-2 py-0.5 text-xs font-semibold text-primary">Admin</span>}
                  <span className="block text-xs text-muted-foreground" dir="ltr">{learner.email}</span>
                </td>
                <td className="px-4 py-3">{learner.country ? countryName(learner.country) : "–"}</td>
                <td className="px-4 py-3 tabular-nums">{learner.age ?? "–"}</td>
                <td className="px-4 py-3">{date(learner.createdAt)}</td>
                <td className="px-4 py-3">{date(learner.lastSeenAt)}</td>
                <td className="px-4 py-3 tabular-nums">{learner.done.a0}</td>
                <td className="px-4 py-3 tabular-nums">{learner.done.a1}</td>
                {A2_VISIBLE && <td className="px-4 py-3 tabular-nums">{learner.done.a2}</td>}
                <td className="px-4 py-3 tabular-nums">{learner.started ? `${learner.average} %` : "–"}</td>
              </tr>
            ))}
            {learners.length === 0 && (
              <tr>
                <td colSpan={A2_VISIBLE ? 9 : 8} className="px-4 py-8 text-center text-muted-foreground"><T>Keine Lernenden gefunden.</T></td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted-foreground"><T>{A2_VISIBLE ? "Die Zahlen unter A0 / A1 / A2 sind abgeschlossene Lektionen." : "Die Zahlen unter A0 / A1 sind abgeschlossene Lektionen."}</T></p>
    </div>
  );
}
