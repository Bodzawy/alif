"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { Check, Lock } from "lucide-react";

import { useTestPassed } from "@/components/a1/picture-test/test-gate";

import { T, TPillTitle } from "@/i18n/use-locale";
import { getLessonProgress, subscribeProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

export type StepSidebarItem = { slug: string; title: string; href: string; progressKey: string };

/** Which of the steps are completed (read from the browser's progress; nothing on the server). */
function useDone(items: StepSidebarItem[]): string {
  return useSyncExternalStore(
    subscribeProgress,
    () => items.map((item) => (getLessonProgress(item.progressKey).completedAt ? "1" : "0")).join(""),
    () => ""
  );
}

/**
 * The exercises of a lesson: a vertical list in a column beside the page on wide screens,
 * a horizontally scrolling strip above the page on narrow ones.
 */
export function StepSidebar({ items, current, gate }: { items: StepSidebarItem[]; current: number; gate?: { testKey: string; after: number } }) {
  const done = useDone(items);
  const passed = useTestPassed(gate?.testKey);
  /** Closed until the letter's picture test is passed. */
  const locked = (i: number) => gate !== undefined && i > gate.after && passed === false;
  const doneCount = done.split("").filter((c) => c === "1").length;
  const stripRef = useRef<HTMLOListElement>(null);

  // On a narrow screen the current exercise is scrolled into view in the strip.
  useEffect(() => {
    const strip = stripRef.current;
    const active = strip?.querySelector<HTMLElement>('[aria-current="step"]');
    if (strip && active) strip.scrollLeft = active.offsetLeft - strip.clientWidth / 2 + active.clientWidth / 2;
  }, [current]);

  return (
    <>
      {/* Narrow screens: a strip */}
      <ol ref={stripRef} dir="ltr" className="sticky top-[65px] z-20 -mx-4 flex gap-2 overflow-x-auto border-b bg-background/95 px-4 py-2 backdrop-blur lg:hidden" aria-label="Schritte">
        {items.map((item, i) => (
          <li key={item.slug} className="shrink-0">
            <Link
              href={item.href}
              aria-current={i === current ? "step" : undefined}
              data-testid={`step-tab-${item.slug}`}
              className={cn(
                "inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1.5 text-sm font-medium transition focus-ring",
                i === current ? "border-primary bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {locked(i) ? <Lock className="h-4 w-4" aria-hidden /> : done[i] === "1" && i !== current ? <Check className="h-4 w-4 text-primary" aria-hidden /> : <span className="font-bold">{i + 1}</span>} <TPillTitle title={item.title} />
            </Link>
          </li>
        ))}
      </ol>

      {/* Wide screens: a column */}
      <aside dir="ltr" className="sticky top-20 hidden self-start text-left lg:block lg:w-72 lg:shrink-0" aria-label="Schritte">
        <div className="max-h-[calc(100vh-6rem)] overflow-y-auto rounded-3xl border bg-card p-3 shadow-sm">
          <div className="mb-3 px-2 pt-1">
            <p className="text-sm font-bold text-foreground">
              <T>Übungen</T>
            </p>
            <div className="mt-2 flex items-center gap-2">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted" aria-hidden>
                <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${items.length ? (doneCount / items.length) * 100 : 0}%` }} />
              </div>
              <span className="text-xs font-semibold text-muted-foreground" data-testid="steps-done">
                {doneCount}/{items.length}
              </span>
            </div>
          </div>
          <ol className="space-y-1">
            {items.map((item, i) => {
              const isDone = done[i] === "1";
              return (
                <li key={item.slug}>
                  <Link
                    href={item.href}
                    aria-current={i === current ? "step" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition focus-ring",
                      i === current ? "bg-primary text-primary-foreground shadow-sm" : "text-foreground/80 hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                        i === current ? "bg-primary-foreground/20" : isDone ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      )}
                    >
                      {locked(i) ? <Lock className="h-4 w-4" aria-hidden /> : isDone && i !== current ? <Check className="h-4 w-4" aria-hidden /> : i + 1}
                    </span>
                    <span className="min-w-0 flex-1 leading-snug">
                      <TPillTitle title={item.title} />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </aside>
    </>
  );
}
