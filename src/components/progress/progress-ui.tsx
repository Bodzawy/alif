"use client";

import type { ComponentProps, CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check, PlayCircle } from "lucide-react";

import { StarMark } from "@/components/home/ornament";
import { T } from "@/i18n/use-locale";
import { cn } from "@/lib/utils";

import { useStepsProgress } from "./use-steps-progress";

// What a learner sees of his progress in the lists of lessons: a link that knows its state
// (data-progress = new | started | done, for group-data-[progress=…] styles of the server-rendered
// card inside), the gold seal of a finished lesson, the pills and bars of a lesson begun.

/** A Next link with `data-progress` from the given parts (see use-steps-progress.ts). */
export function ProgressLink({ parts, ...props }: ComponentProps<typeof Link> & { parts: string[][] }) {
  const { status } = useStepsProgress(parts);
  return <Link {...props} data-progress={status} />;
}

/** The seal of a finished lesson: a gold eight-pointed star with a white tick. */
export function Seal({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("relative inline-flex h-8 w-8 shrink-0 animate-[seal-in_.55s_cubic-bezier(.3,1.6,.5,1)_both] items-center justify-center", className)}>
      <StarMark className="absolute inset-0 h-full w-full text-brand-gold drop-shadow-[0_3px_6px_hsl(var(--brand-gold)/0.5)]" />
      <Check className="relative h-[45%] w-[45%] text-white" strokeWidth={3.5} />
    </span>
  );
}

/** Seal and "Super! Lektion geschafft" – a finished lesson, in every list. */
export function DoneBadge({ className, testId }: { className?: string; testId?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-bold text-success", className)} data-testid={testId}>
      <Seal />
      <T>Super! Lektion geschafft</T>
    </span>
  );
}

/** A1/A2 lesson card, top corner: "N Teile" – then "3 von 10 Teilen" – then the seal. */
export function UnitStatusPill({ parts, testId }: { parts: string[][]; testId?: string }) {
  const p = useStepsProgress(parts);
  const total = parts.length;
  if (p.status === "done") return <DoneBadge testId={testId} />;
  if (p.status === "started") {
    return (
      <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-accent-foreground" data-testid={testId}>
        <PlayCircle className="h-4 w-4" aria-hidden />
        {p.partsDone === 0 ? (
          <T>Lektion begonnen</T>
        ) : (
          <T params={{ done: p.partsDone, total }}>{"{done} von {total} Teilen"}</T>
        )}
      </span>
    );
  }
  return (
    <span className="whitespace-nowrap rounded-full bg-primary-soft px-3 py-1 text-sm font-medium text-primary" data-testid={testId}>
      {total === 1 ? <T>1 Teil</T> : <T params={{ n: total }}>{"{n} Teile"}</T>}
    </span>
  );
}

/** A lesson begun: a thin bar along the bottom of its card (by exercises done). */
export function ProgressBottomBar({ parts }: { parts: string[][] }) {
  const p = useStepsProgress(parts);
  if (p.status !== "started" || p.stepsTotal === 0) return null;
  return (
    <span aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 bg-muted">
      <span className="block h-full rounded-e-full bg-accent transition-all duration-700" style={{ width: `${(p.stepsDone / p.stepsTotal) * 100}%` }} />
    </span>
  );
}

/** The arrow of a card; "Weitermachen" before it while the lesson is begun. */
export function ContinueArrow({ parts }: { parts: string[][] }) {
  const p = useStepsProgress(parts);
  return (
    <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-muted-foreground transition group-hover:text-primary">
      {p.status === "started" && <T>Weitermachen</T>}
      <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" aria-hidden />
    </span>
  );
}

/** A1/A2 entry row (alif, ba, …): "5 Schritte" – "2 von 5 Schritten" – "Geschafft". */
export function PartStatusPill({ keys, testId }: { keys: string[]; testId?: string }) {
  const p = useStepsProgress([keys]);
  if (p.status === "done") {
    return (
      <span dir="auto" className="inline-flex shrink-0 items-center gap-1 rounded-full bg-success px-3 py-1 text-sm font-semibold text-success-foreground" data-testid={testId}>
        <Check className="h-4 w-4" strokeWidth={3} aria-hidden /> <T>Geschafft</T>
      </span>
    );
  }
  if (p.status === "started") {
    return (
      <span dir="auto" className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-accent-foreground transition group-hover:bg-primary group-hover:text-primary-foreground" data-testid={testId}>
        <T params={{ done: p.stepsDone, total: keys.length }}>{"{done} von {total} Schritten"}</T> <ArrowRight className="h-4 w-4" aria-hidden />
      </span>
    );
  }
  return (
    <span dir="auto" className="inline-flex shrink-0 items-center gap-1 rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground transition group-hover:bg-primary group-hover:text-primary-foreground" data-testid={testId}>
      <T params={{ n: keys.length }}>{"{n} Schritte"}</T> <ArrowRight className="h-4 w-4" aria-hidden />
    </span>
  );
}

/**
 * Over a level's list of lessons: "3 von 20 Lektionen geschafft" with a bar and a row of seals.
 * `lessons`: per lesson, all its progress keys.
 */
export function LevelProgressSummary({ lessons, testId = "level-progress" }: { lessons: string[][]; testId?: string }) {
  const p = useStepsProgress(lessons);
  const total = lessons.length;
  const done = p.partsDone;
  let message: ReactNode;
  if (done === 0) message = <T>Noch keine Lektion geschafft – fang mit Lektion 1 an!</T>;
  else if (done === total) message = <T params={{ total }}>{"Alle {total} Lektionen geschafft – großartig!"}</T>;
  else message = <T params={{ done, total }}>{"{done} von {total} Lektionen geschafft – weiter so!"}</T>;
  return (
    <section
      aria-label="Dein Fortschritt"
      className={cn("mt-6 flex items-center gap-4 rounded-3xl border bg-card p-4 shadow-card sm:p-5", done === total && total > 0 && "border-success/40 bg-success-soft/50", !p.hydrated && "invisible")}
      data-testid={testId}
      data-done={done}
    >
      <span className="relative flex h-14 w-14 shrink-0 items-center justify-center">
        <StarMark className={cn("absolute inset-0 h-full w-full", done > 0 ? "text-brand-gold" : "text-muted")} />
        <span className={cn("relative text-sm font-bold", done > 0 ? "text-white" : "text-muted-foreground")}>{done}</span>
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"><T>Dein Fortschritt</T></p>
        <p className="mt-0.5 font-semibold">{message}</p>
        <div className="mt-2 flex items-center gap-3">
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}>
            <div className="h-full rounded-full bg-success transition-all duration-700" style={{ width: `${total ? (done / total) * 100 : 0}%` } as CSSProperties} />
          </div>
          <span dir="ltr" className="text-sm font-bold text-muted-foreground">
            {done} / {total}
          </span>
        </div>
      </div>
    </section>
  );
}
