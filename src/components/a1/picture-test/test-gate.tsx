"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";

import { buttonClasses } from "@/components/ui/button";
import { useT } from "@/i18n/use-locale";
import { getLessonProgress, subscribeProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

// The steps of a letter after its picture test open only once the test is passed.

/** Switched off for now (Reham, 2 January 2027): every step is open. `true` locks them again. */
export const LOCK_AFTER_TEST: boolean = false;

const noop = () => () => undefined;

/** Whether the test is passed; `null` on the server and while hydrating (the browser's progress is unknown there). */
export function useTestPassed(key: string | undefined): boolean | null {
  const testKey = LOCK_AFTER_TEST ? key : undefined;
  return useSyncExternalStore(
    testKey ? subscribeProgress : noop,
    () => (testKey ? Boolean(getLessonProgress(testKey).completedAt) : true),
    () => (testKey ? null : true)
  );
}

export function TestGate({ testKey, testHref, children }: { testKey: string; testHref: string; children: ReactNode }) {
  const t = useT();
  const passed = useTestPassed(testKey);
  if (passed === null) return <div className="min-h-64" />;
  if (passed) return <>{children}</>;
  return (
    <div className="mx-auto max-w-md rounded-3xl border bg-card p-6 text-center shadow-card" data-testid="test-gate">
      <Lock className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden />
      <p className="mt-3 font-semibold">{t("Bestehe zuerst den Test – dann öffnet sich diese Übung.")}</p>
      <Link href={testHref} className={cn(buttonClasses({ size: "lg" }), "mt-4")} data-testid="test-gate-link">
        {t("Zum Test")} <ArrowRight className="h-5 w-5" aria-hidden />
      </Link>
    </div>
  );
}

/** "Weiter" under the test itself: greyed out until the test is passed. */
export function AfterTest({ testKey, children }: { testKey: string; children: ReactNode }) {
  const passed = useTestPassed(testKey);
  if (passed) return <>{children}</>;
  return (
    <span aria-disabled className="pointer-events-none inline-flex items-center gap-2 opacity-50" data-testid="step-next-locked">
      <Lock className="h-5 w-5" aria-hidden />
      <span inert>{children}</span>
    </span>
  );
}
