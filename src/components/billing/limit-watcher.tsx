"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Lock } from "lucide-react";

import { buttonClasses } from "@/components/ui/button";
import { T } from "@/i18n/use-locale";

/**
 * Watches the answers of Alif's own API: a 402 ("payment required") means the free limit of speech services is used up;
 * a dialog says so and leads to the prices. (No visible part until then.)
 */
export function LimitWatcher() {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const original = window.fetch;
    window.fetch = async (...args) => {
      const response = await original(...args);
      if (response.status === 402) {
        const url = typeof args[0] === "string" ? args[0] : args[0] instanceof URL ? args[0].pathname : args[0].url;
        if (url.includes("/api/")) {
          const data = (await response.clone().json().catch(() => ({}))) as { error?: string; code?: string };
          setMessage(data.code === "daily_limit" ? "Du hast das Tageslimit erreicht. Bitte versuche es morgen wieder." : "Du hast das kostenlose Nutzungslimit erreicht.");
        }
      }
      return response;
    };
    return () => {
      window.fetch = original;
    };
  }, []);

  if (!message) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true" data-testid="limit-dialog">
      <div className="w-full max-w-md rounded-3xl bg-card p-7 text-center shadow-xl">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-soft text-primary">
          <Lock className="h-7 w-7" aria-hidden />
        </span>
        <h2 className="mt-4 text-xl font-bold">
          <T>{message}</T>
        </h2>
        {message.startsWith("Du hast das kostenlose") && (
          <p className="mt-2 text-muted-foreground">
            <T>Schalte eine Stufe frei, um weiter zu üben.</T>
          </p>
        )}
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          {message.startsWith("Du hast das kostenlose") && (
            <Link href="/preise" onClick={() => setMessage(null)} className={buttonClasses({ size: "lg" })} data-testid="limit-prices">
              <T>Zu den Preisen</T>
            </Link>
          )}
          <button type="button" onClick={() => setMessage(null)} className={buttonClasses({ variant: "secondary", size: "lg" })}>
            <T>Schließen</T>
          </button>
        </div>
      </div>
    </div>
  );
}
