import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { GrantForm } from "@/components/billing/grant-form";
import { T } from "@/i18n/use-locale";
import { formatPrice } from "@/lib/billing";
import { requireAdmin } from "@/lib/server/admin";
import { getDb } from "@/lib/server/db";

export const metadata: Metadata = { title: "Käufe · Arabisan" };
export const dynamic = "force-dynamic";

const day = (seconds: number) => new Date(seconds * 1000).toLocaleDateString("de-DE");

type Row = { id: number; level: string; amount_cents: number; source: string; starts_at: number; expires_at: number; created_at: string; name: string; email: string; user_id: number };

export default async function PurchasesPage() {
  await requireAdmin();
  const rows = getDb()
    .prepare("SELECT p.*, u.name, u.email FROM purchases p JOIN users u ON u.id = p.user_id ORDER BY p.id DESC LIMIT 500")
    .all() as Row[];
  const total = rows.filter((row) => row.source === "stripe").reduce((sum, row) => sum + row.amount_cents, 0);

  return (
    <div className="container max-w-6xl space-y-8 py-8 sm:py-12" data-testid="purchases">
      <Link href="/admin" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" aria-hidden /> <T>Verwaltung</T>
      </Link>
      <h1 className="text-3xl font-bold"><T>Käufe</T></h1>
      <p className="text-muted-foreground"><T>Eingenommen über Stripe</T>: <span className="font-bold text-foreground">{formatPrice(total)}</span></p>

      <section>
        <h2 className="mb-3 text-xl font-bold"><T>Zugang freischalten</T></h2>
        <GrantForm />
      </section>

      <div className="overflow-x-auto rounded-3xl border bg-card">
        <table className="w-full min-w-[44rem] text-left text-sm">
          <thead className="border-b bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3"><T>Datum</T></th>
              <th className="px-4 py-3"><T>Lernende(r)</T></th>
              <th className="px-4 py-3"><T>Stufe</T></th>
              <th className="px-4 py-3"><T>Betrag</T></th>
              <th className="px-4 py-3"><T>Quelle</T></th>
              <th className="px-4 py-3"><T>Gültig bis</T></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="px-4 py-3">{new Date(row.created_at).toLocaleDateString("de-DE")}</td>
                <td className="px-4 py-3">
                  <Link href={`/admin/learners/${row.user_id}`} className="font-semibold text-primary hover:underline">{row.name}</Link>
                  <span className="block text-xs text-muted-foreground" dir="ltr">{row.email}</span>
                </td>
                <td className="px-4 py-3">{row.level.toUpperCase()}</td>
                <td className="px-4 py-3 tabular-nums">{row.source === "stripe" ? formatPrice(row.amount_cents) : "–"}</td>
                <td className="px-4 py-3">{row.source === "stripe" ? "Stripe" : "Admin"}</td>
                <td className="px-4 py-3">{day(row.expires_at)}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground"><T>Noch keine Käufe.</T></td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
