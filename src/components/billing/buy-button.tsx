"use client";

import { useState } from "react";
import Link from "next/link";

import { T, useLocale } from "@/i18n/use-locale";
import { cn } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/button";

/** The consent boxes and the button to Stripe's payment page. */
export function BuyButton({ level, label, ready }: { level: "a0" | "a1"; label: string; ready: boolean }) {
  const locale = useLocale();
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  async function buy() {
    setBusy(true);
    setError(undefined);
    try {
      const response = await fetch("/api/billing/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ level, consent, locale }) });
      const data = (await response.json().catch(() => ({}))) as { url?: string; error?: string };
      if (response.ok && data.url) {
        window.location.href = data.url;
        return;
      }
      setError(data.error ?? "Etwas ist schiefgegangen. Bitte versuche es noch einmal.");
    } catch {
      setError("Keine Verbindung. Bitte versuche es noch einmal.");
    }
    setBusy(false);
  }

  return (
    <div className="mt-4 space-y-3">
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[hsl(var(--primary))]" data-testid={`consent-${level}`} />
        <span>
          <T>Ich stimme den</T>{" "}
          <Link href="/agb" target="_blank" className="font-semibold text-primary underline-offset-2 hover:underline">
            <T>Bedingungen</T>
          </Link>{" "}
          <T>zu und weiß, dass mein Widerrufsrecht erlischt, sobald ich die digitalen Inhalte nutze.</T>
        </span>
      </label>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          <T>{error}</T>
        </p>
      )}
      <button type="button" onClick={() => void buy()} disabled={!consent || busy || !ready} className={cn(buttonClasses({ size: "lg" }), "w-full disabled:opacity-50")} data-testid={`buy-${level}`}>
        <T>{label}</T>
      </button>
      {!ready && (
        <p className="text-xs text-muted-foreground">
          <T>Die Bezahlung ist noch nicht freigeschaltet.</T>
        </p>
      )}
    </div>
  );
}
