"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { RotateCcw } from "lucide-react";

import { Sheet, SheetHeader, SheetRow, tileClass } from "@/components/a1/worksheet";
import { Button } from "@/components/ui/button";
import type { SentenceItem } from "@/data/types";
import { getLessonProgress, markLessonCompleted, subscribeProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { T, useT } from "@/i18n/use-locale";

// Step type "sentences" – the book's "رتب الكلمات لتكون جملا": all the exercises on one sheet. Every
// exercise is a row: tap the words below in the right order, they line up in the sentence (right to
// left). Tap a word in the sentence to take it out again. A full sentence turns green when it is right
// and red when it is not. Done when every sentence is right.

const noop = () => () => undefined;

export function SentencesStep({ items, progressKey, image }: { items: SentenceItem[]; progressKey: string; /** The book's picture of the situation, above the exercises. */ image?: { src: string; alt: string } }) {
  const t = useT();
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  const completedBefore = useSyncExternalStore(subscribeProgress, () => Boolean(getLessonProgress(progressKey).completedAt), () => false);
  /** Per exercise: the indexes of its words, in the order the learner put them. */
  const [placed, setPlaced] = useState<Record<string, number[]>>({});

  /** What stands in the sentence: what the learner placed, or – for a sentence the book prints complete – the sentence itself. */
  const placedOf = (all: Record<string, number[]>, item: SentenceItem) => all[item.id] ?? (item.given ? (item.solutions[0] ?? []) : []);
  const rightIn = (all: Record<string, number[]>, item: SentenceItem) => {
    const mine = placedOf(all, item);
    return mine.length === item.words.length && item.solutions.some((solution) => solution.every((word, i) => mine[i] === word));
  };
  const rightCount = items.filter((item) => rightIn(placed, item)).length;

  function set(item: SentenceItem, next: number[]) {
    const all = { ...placed, [item.id]: next };
    setPlaced(all);
    if (items.every((other) => rightIn(all, other))) markLessonCompleted(progressKey);
  }

  const sheet = (
    <Sheet testId="sentences-step">
      <SheetHeader label={t("{n} von {total} richtig", { n: rightCount, total: items.length })} ratio={rightCount / items.length} done={hydrated && (completedBefore || rightCount === items.length)} testId="sentences-count" />
      <div role="list">
        {items.map((item, i) => {
          const mine = placedOf(placed, item);
          const full = mine.length === item.words.length;
          const right = rightIn(placed, item);
          const left = item.words.map((_, w) => w).filter((w) => !mine.includes(w));
          return (
            <div key={item.id} role="listitem">
              <SheetRow number={item.number} state={right ? "right" : "open"} ruled={i > 0} testId={`sentence-${item.id}`} dataState={right ? "right" : full ? "wrong" : "open"}>
                {item.lead && (
                  <div className="mb-3 rounded-2xl bg-muted/60 px-3 py-2" data-testid={`sentence-lead-${item.id}`}>
                    <p lang="ar" dir="rtl" className="font-arabic text-2xl font-bold leading-[1.9]">
                      <span className="ml-2 text-primary">{item.lead.speaker}:</span>
                      {item.lead.arabic}
                    </p>
                    <p dir="ltr" className="text-sm text-muted-foreground">{item.lead.german}</p>
                  </div>
                )}
                {item.lead && (
                  <p lang="ar" dir="rtl" className="mb-1 font-arabic text-xl font-bold text-primary">
                    {item.lead.replySpeaker}:
                  </p>
                )}
                <div
                  className={cn(
                    "flex min-h-16 flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed px-3 py-2 transition",
                    right && "border-success bg-success-soft",
                    full && !right && "border-destructive bg-destructive/10"
                  )}
                  data-testid={`sentence-line-${item.id}`}
                >
                  {mine.length === 0 && (
                    <span dir="ltr" className="px-1 text-sm text-muted-foreground">
                      <T>Tippe die Wörter in der richtigen Reihenfolge an …</T>
                    </span>
                  )}
                  {mine.map((w) => (
                    <button key={w} type="button" onClick={() => set(item, mine.filter((x) => x !== w))} disabled={right} data-testid={`sentence-placed-${item.id}-${w}`} className={cn(tileClass, "bg-card disabled:cursor-default")}>
                      <span lang="ar">{item.words[w]}</span>
                    </button>
                  ))}
                </div>
                {item.given && (
                  <p dir="ltr" className="mt-2 text-sm text-muted-foreground" data-testid={`sentence-given-${item.id}`}>
                    <T>Dieser Satz steht im Buch schon vollständig da – lies ihn und geh weiter.</T>
                  </p>
                )}
                {full && !right && (
                  <p dir="ltr" className="mt-2 text-sm font-semibold text-destructive" role="status" data-testid={`sentence-wrong-${item.id}`}>
                    <T>Nicht ganz – tippe ein Wort im Satz an, um es wieder herauszunehmen.</T>
                  </p>
                )}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <div className="flex flex-1 flex-wrap gap-2">
                    {left.map((w) => (
                      <button key={w} type="button" onClick={() => set(item, [...mine, w])} data-testid={`sentence-word-${item.id}-${w}`} className={tileClass}>
                        <span lang="ar">{item.words[w]}</span>
                      </button>
                    ))}
                  </div>
                  {mine.length > 0 && !right && (
                    <Button type="button" variant="secondary" size="sm" onClick={() => set(item, [])} data-testid={`sentence-reset-${item.id}`}>
                      <RotateCcw className="h-4 w-4" aria-hidden /> <T>Neu anfangen</T>
                    </Button>
                  )}
                </div>
              </SheetRow>
            </div>
          );
        })}
      </div>
    </Sheet>
  );

  if (!image) return sheet;
  return (
    <>
      <Image src={image.src} alt={image.alt} width={1200} height={900} unoptimized className="mx-auto mb-6 h-auto w-full max-w-2xl rounded-3xl border bg-card" data-testid="sentences-image" />
      {sheet}
    </>
  );
}
