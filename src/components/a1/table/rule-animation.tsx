"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";

import { MixedText } from "@/components/ui/mixed-text";
import type { RuleAnimation, RuleFrame, RuleRole, RuleRow } from "@/data/types";
import { cn } from "@/lib/utils";
import { T, useT } from "@/i18n/use-locale";

// "Zuschauen" for a grammar rule (A2): the sentence or word is built up on screen,
// piece by piece – subject, predicate, لَيْسَ, a pronoun ending – each piece in the
// colour of its role. Pieces written without a space between them stay joined, so
// عِنْدَ + هُ really becomes عِنْدَهُ. Everything that was already there in the step
// before stays still; only what is new appears (one piece after the other).
// No sound. The learner can play, pause, step back and forth and start again; with
// "reduce motion" nothing plays by itself and the pieces simply stand there
// (see globals.css: .rule-seg-new).

const SEG_STEP_MS = 520;
const MIN_HOLD_MS = 1500;
const READ_MS_PER_CHAR = 28;
const MAX_HOLD_MS = 6500;

const ROLE: Record<RuleRole, string> = {
  subject: "rounded-sm bg-primary-soft text-primary",
  predicate: "rounded-sm bg-accent-soft text-accent-foreground",
  negation: "rounded-sm bg-destructive-soft text-destructive",
  pronoun: "rounded-sm bg-success-soft text-success",
  ending: "rounded-sm bg-warning-soft text-warning",
  preposition: "rounded-sm bg-muted text-foreground",
  plain: "",
};

const LEGEND_CHIP: Record<RuleRole, string> = {
  subject: "border-primary/30 bg-primary-soft text-primary",
  predicate: "border-accent/40 bg-accent-soft text-accent-foreground",
  negation: "border-destructive/30 bg-destructive-soft text-destructive",
  pronoun: "border-success/30 bg-success-soft text-success",
  ending: "border-warning/30 bg-warning-soft text-warning",
  preposition: "border-border bg-muted text-foreground",
  plain: "border-border bg-card text-foreground",
};

/**
 * A piece is known by its row, its text and how often that text came before it in the row – not by
 * its position, so a piece that only moves (لَيْسَ put in front of it) stays still instead of appearing again.
 */
export function segmentKeys(row: RuleRow, r: number): string[] {
  const seen = new Map<string, number>();
  return row.segs.map((seg) => {
    const n = seen.get(seg.t) ?? 0;
    seen.set(seg.t, n + 1);
    return `${r}|${seg.t}|${n}`;
  });
}

/** Which pieces of `frame` are not yet there in `previous`: they are the ones that appear, in reading order. */
export function newSegmentKeys(frame: RuleFrame, previous: RuleFrame | undefined): string[] {
  const before = new Set<string>();
  previous?.rows.forEach((row, r) => segmentKeys(row, r).forEach((key) => before.add(key)));
  return frame.rows.flatMap((row, r) => segmentKeys(row, r)).filter((key) => !before.has(key));
}

function holdFor(frame: RuleFrame, fresh: number) {
  return Math.min(MAX_HOLD_MS, MIN_HOLD_MS + frame.caption.length * READ_MS_PER_CHAR) + fresh * SEG_STEP_MS;
}

function prefersReducedMotion() {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function RuleAnimationPanel({ animation, stepId }: { animation: RuleAnimation; stepId: string }) {
  const t = useT();
  const [sceneIndex, setSceneIndex] = useState(0);
  const [frameIndex, setFrameIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  // Counts every start from scratch, so all pieces are mounted again and appear again.
  const [epoch, setEpoch] = useState(0);

  const scene = animation.scenes[sceneIndex]!;
  const frame = scene.frames[frameIndex]!;
  const previous = frameIndex > 0 ? scene.frames[frameIndex - 1] : undefined;
  const last = frameIndex === scene.frames.length - 1;
  const fresh = useMemo(() => newSegmentKeys(frame, previous), [frame, previous]);
  const freshOrder = useMemo(() => new Map(fresh.map((key, n) => [key, n])), [fresh]);

  // Plays by itself once, unless the person asked for less motion.
  useEffect(() => {
    if (!prefersReducedMotion()) setPlaying(true);
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (last) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setFrameIndex((n) => n + 1), holdFor(frame, fresh.length));
    return () => window.clearTimeout(timer);
  }, [playing, last, frame, fresh.length, frameIndex]);

  function restart(nextScene = sceneIndex) {
    setSceneIndex(nextScene);
    setFrameIndex(0);
    setEpoch((n) => n + 1);
    setPlaying(!prefersReducedMotion());
  }

  function step(delta: number) {
    setPlaying(false);
    setFrameIndex((n) => Math.min(scene.frames.length - 1, Math.max(0, n + delta)));
  }

  const legend = (Object.keys(scene.legend) as RuleRole[]).filter((role) => scene.legend[role]);

  return (
    <section className="mb-8 rounded-3xl border bg-card p-4 shadow-card sm:p-6" aria-labelledby={`rule-animation-${stepId}`} data-testid="rule-animation">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id={`rule-animation-${stepId}`} className="text-lg font-bold">
          <T>Zuschauen</T>
        </h2>
        {animation.scenes.length > 1 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Szene wählen">
            {animation.scenes.map((s, n) => (
              <button
                key={s.id}
                type="button"
                onClick={() => restart(n)}
                aria-pressed={n === sceneIndex}
                data-testid={`rule-scene-${s.id}`}
                className={cn(
                  "min-h-10 rounded-full border px-3 text-sm font-semibold transition focus-ring",
                  n === sceneIndex ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-muted"
                )}
              >
                <MixedText text={t(s.title)} />
              </button>
            ))}
          </div>
        )}
      </div>

      {legend.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Farben" data-testid="rule-legend">
          {legend.map((role) => (
            <li key={role} className={cn("rounded-full border px-2.5 py-0.5 text-xs font-semibold", LEGEND_CHIP[role])}>
              <MixedText text={t(scene.legend[role]!)} />
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex flex-col gap-3 rounded-2xl border bg-background px-3 py-4 sm:px-6" data-testid="rule-stage" data-frame={frameIndex}>
        {frame.rows.map((row, r) => {
          const rowKeys = segmentKeys(row, r);
          const rowOrders = rowKeys.map((key) => freshOrder.get(key)).filter((n): n is number => n !== undefined);
          const labelDelay = rowOrders.length ? Math.max(...rowOrders) * SEG_STEP_MS : 0;
          return (
            <div key={`${epoch}-${r}`} className="text-center">
              <p dir="rtl" lang="ar" className="font-arabic text-3xl font-bold leading-[2.2] sm:text-4xl" data-testid={`rule-row-${r}`}>
                {row.segs.map((seg, i) => {
                  const key = rowKeys[i]!;
                  const order = freshOrder.get(key);
                  const lead = seg.t.match(/^\s*/)![0];
                  const trail = seg.t.match(/\s*$/)![0];
                  const core = seg.t.trim();
                  return (
                    <span
                      key={`${epoch}-${key}`}
                      className={order !== undefined ? "rule-seg-new" : undefined}
                      style={order !== undefined ? { animationDelay: `${order * SEG_STEP_MS}ms` } : undefined}
                      data-role={seg.role}
                    >
                      {lead}
                      <span className={ROLE[seg.role]}>{core}</span>
                      {trail}
                    </span>
                  );
                })}
              </p>
              {row.german && (
                <p
                  dir="auto"
                  className={cn("text-sm font-semibold text-muted-foreground", rowOrders.length > 0 && "rule-seg-new")}
                  style={rowOrders.length > 0 ? { animationDelay: `${labelDelay}ms` } : undefined}
                >
                  {t(row.german)}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <p dir="ltr" className="mt-3 min-h-[3.5rem] text-base leading-relaxed" aria-live="polite" data-testid="rule-caption">
        <MixedText text={t(frame.caption)} />
      </p>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => step(-1)} disabled={frameIndex === 0} aria-label="Zurück" data-testid="rule-prev" className="inline-flex h-11 w-11 items-center justify-center rounded-full border bg-card transition focus-ring hover:bg-muted disabled:opacity-40">
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          {playing ? (
            <button type="button" onClick={() => setPlaying(false)} aria-label="Pause" data-testid="rule-pause" className="inline-flex h-11 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition focus-ring hover:brightness-110">
              <Pause className="h-4 w-4" aria-hidden /> <T>Pause</T>
            </button>
          ) : last ? (
            <button type="button" onClick={() => restart()} aria-label="Nochmal ansehen" data-testid="rule-replay" className="inline-flex h-11 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition focus-ring hover:brightness-110">
              <RotateCcw className="h-4 w-4" aria-hidden /> <T>Nochmal</T>
            </button>
          ) : (
            <button type="button" onClick={() => setPlaying(true)} aria-label="Abspielen" data-testid="rule-play" className="inline-flex h-11 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition focus-ring hover:brightness-110">
              <Play className="h-4 w-4" aria-hidden /> <T>Abspielen</T>
            </button>
          )}
          <button type="button" onClick={() => step(1)} disabled={last} aria-label="Weiter" data-testid="rule-next" className="inline-flex h-11 w-11 items-center justify-center rounded-full border bg-card transition focus-ring hover:bg-muted disabled:opacity-40">
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <p className="text-sm text-muted-foreground" data-testid="rule-progress">
          <T params={{ n: frameIndex + 1, total: scene.frames.length }}>{"Schritt {n} von {total}"}</T>
        </p>
      </div>
    </section>
  );
}
