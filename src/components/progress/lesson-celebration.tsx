"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";

import { StarMark } from "@/components/home/ornament";
import { buttonClasses } from "@/components/ui/button";
import { T, useT } from "@/i18n/use-locale";
import { getLessonProgress, subscribeProgress } from "@/lib/progress";

import { Seal } from "./progress-ui";

// The moment an A1/A2 lesson is finished: the learner completes an exercise on this page, and with it
// every exercise of every part of the lesson is done → stars, "Super gemacht!" and the way on.
// Only a change seen on this page counts (finished elsewhere, or synced from the account, shows nothing).

const STARS = [
  { dx: "-150px", dy: "-90px", d: "0ms" },
  { dx: "150px", dy: "-80px", d: "60ms" },
  { dx: "-110px", dy: "60px", d: "120ms" },
  { dx: "120px", dy: "70px", d: "40ms" },
  { dx: "0px", dy: "-140px", d: "90ms" },
  { dx: "-170px", dy: "-10px", d: "150ms" },
  { dx: "175px", dy: "0px", d: "30ms" },
];

export function LessonCelebration({
  parts,
  currentKey,
  title,
  number,
  titleGerman,
  nextHref,
  listHref,
}: {
  /** Every progress key of the lesson, per part. */
  parts: string[][];
  /** The exercise of this page. */
  currentKey: string;
  /** The lesson's Arabic title. */
  title: string;
  /** The lesson's number and German title: "Lektion 1 · Guten Morgen". */
  number: number;
  titleGerman: string;
  nextHref?: string;
  listHref: string;
}) {
  const t = useT();
  const current = useSyncExternalStore(subscribeProgress, () => Boolean(getLessonProgress(currentKey).completedAt), () => null);
  const previous = useRef<boolean | null>(null);
  const [open, setOpen] = useState(false);
  const primary = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (current === null) return;
    const allDone = parts.every((keys) => keys.every((key) => Boolean(getLessonProgress(key).completedAt)));
    if (previous.current === false && current && allDone) setOpen(true);
    previous.current = current;
  }, [current, parts]);

  useEffect(() => {
    if (!open) return;
    primary.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4 backdrop-blur-sm animate-fade-in" onClick={() => setOpen(false)} data-testid="lesson-celebration">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="celebration-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-b-3xl rounded-t-[12rem] border bg-card px-6 pb-7 pt-14 text-center shadow-lift outline outline-2 outline-offset-[-10px] outline-brand-gold/40 animate-fade-in"
      >
        <button type="button" onClick={() => setOpen(false)} className="absolute end-4 top-4 rounded-full p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground focus-ring" aria-label={t("Schließen")}>
          <X className="h-5 w-5" aria-hidden />
        </button>

        <div className="relative mx-auto h-24 w-24">
          {STARS.map((s, i) => (
            <span key={i} aria-hidden className="absolute left-1/2 top-1/2 animate-burst" style={{ "--dx": s.dx, "--dy": s.dy, animationDelay: s.d } as CSSProperties}>
              <StarMark className="h-5 w-5 text-brand-gold" />
            </span>
          ))}
          <Seal className="h-24 w-24" />
        </div>

        <h2 id="celebration-title" className="mt-5 text-3xl font-extrabold tracking-tight text-brand-navy">
          <T>Super gemacht!</T>
        </h2>
        <p className="mt-2 text-muted-foreground">
          <T>Du hast die ganze Lektion geschafft:</T>
        </p>
        <p lang="ar" dir="rtl" className="mt-1 font-arabic text-3xl font-bold text-primary">
          {title}
        </p>
        <p className="font-semibold">
          <T params={{ n: number }}>{"Lektion {n}"}</T> · <T>{titleGerman}</T>
        </p>

        <div className="mt-6 flex flex-col gap-3">
          {nextHref && (
            <Link ref={primary} href={nextHref} className={buttonClasses({ size: "lg", className: "w-full" })} data-testid="celebration-next">
              <T>Nächste Lektion</T> <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
          )}
          <Link
            ref={nextHref ? undefined : primary}
            href={listHref}
            className={buttonClasses({ variant: nextHref ? "secondary" : "primary", size: "lg", className: "w-full" })}
            data-testid="celebration-list"
          >
            <T>Zu allen Lektionen</T>
          </Link>
        </div>
      </div>
    </div>
  );
}
