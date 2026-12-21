"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RotateCcw } from "lucide-react";

import { T } from "@/i18n/use-locale";
import { clearStepProgress } from "@/lib/progress";

/** "Start again": clears the page's progress (browser and account); the best score stays. */
export function RestartButton({ track, stepKey, href }: { track: "pronunciation" | "speaking"; stepKey: string; href: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function restart() {
    setBusy(true);
    try {
      await fetch("/api/progress", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ track, restart: stepKey }) });
      clearStepProgress(track, stepKey);
      router.push(href);
    } finally {
      setBusy(false);
    }
  }
  return (
    <button type="button" onClick={() => void restart()} disabled={busy} className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary-soft focus-ring">
      <RotateCcw className="h-3.5 w-3.5" aria-hidden /> <T>Neu starten</T>
    </button>
  );
}
