"use client";

import { useEffect, type ReactNode } from "react";

import { VocabularyCard } from "@/components/lessons/vocabulary-card";
import { markExercisePassed } from "@/lib/progress";
import { cn } from "@/lib/utils";
import type { A1Word, SoundItem } from "@/data/types";

import { SoundCard } from "./sound-card";
import { usePracticeSession } from "./use-practice-session";
import { useT } from "@/i18n/use-locale";

// Step type "sound-words", laid out like the lesson sheet: one row per sound,
// read right to left – the sound (with listen and speak) first, then the
// words that begin with it, each a card with the picture on top.
//   wide (xl): [ sound ] [ word 1 ] [ word 2 ] [ word 3 ]   (RTL, sound on the right)
//   narrower:  the sound as a strip, then the word cards in three / two / one columns.
//
// `guided` (guided mode, see guided/guided-sound-words.tsx): every card is
// wrapped in a block frame and its listen / record buttons are hidden. Without
// it the page is exactly the button page.
export type GuidedView = {
  /** `inline`: a card that holds several blocks (a running text) – no blur, no zoom; only the signs (microphone, arrows, caption). */
  frame: (id: string, card: ReactNode, inline?: boolean) => ReactNode;
  passed: (id: string) => boolean;
  /** The block whose turn it is (null before the start and when finished). */
  active: string | null;
  /** "done" / "practice" (skipped) once a block was answered. */
  mark: (id: string) => "done" | "practice" | undefined;
  /** Asks one answered block again (for running texts; cards get their button from `frame`). */
  repeat?: (id: string) => void;
};

/** A row of "Wörter": the sound and its words – or (step "words") a titled group of picture words. */
export type WordRow = { sound?: SoundItem; id?: string; title?: string; titleArabic?: string; paired?: boolean; words: A1Word[] };

export function SoundWordsStep({ groups, progressKey, guided }: { groups: WordRow[]; progressKey?: string; guided?: GuidedView }) {
  const session = usePracticeSession();
  const t = useT();
  const passed = (id: string) => (guided ? guided.passed(id) : session.passed.has(id));

  // With the buttons (no microphone flow) a right answer is saved too, under the guided block's id.
  useEffect(() => {
    if (!progressKey) return;
    for (const { sound, words } of groups) {
      if (sound && session.passed.has(sound.exercise.id)) markExercisePassed(progressKey, sound.id);
      for (const word of words) if (session.passed.has(word.exercise.id)) markExercisePassed(progressKey, word.id);
    }
  }, [session.passed, groups, progressKey]);

  const wordCard = (word: A1Word) =>
    guided ? (
      guided.frame(
        word.id,
        <VocabularyCard item={word} passed={passed(word.id)} locked onBusyChange={session.busyHandler(word.exercise.id)} onResult={session.resultHandler(word.exercise.id)} simpleFeedback hideControls />
      )
    ) : (
      <VocabularyCard
        item={word}
        passed={passed(word.exercise.id)}
        locked={session.isLocked(word.exercise.id)}
        onBusyChange={session.busyHandler(word.exercise.id)}
        onResult={session.resultHandler(word.exercise.id)}
        simpleFeedback
      />
    );

  return (
    <div className="space-y-6 lg:space-y-8" data-testid="sound-words-step">
      {groups.map(({ sound, words, id, title, titleArabic, paired }) => (
        <section
          key={sound?.id ?? id}
          dir="rtl"
          aria-label={sound ? t("Wörter mit {glyph}", { glyph: sound.glyph }) : t(title ?? "Wörter")}
          data-testid={`word-group-${sound?.id ?? id}`}
          className={cn(
            "grid gap-4 rounded-[2rem] border border-primary/10 bg-card/60 p-3 xl:p-4 [&_svg]:shrink-0",
            paired ? "lg:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3",
            sound ? "xl:grid-cols-[13rem_repeat(3,minmax(0,1fr))]" : !paired && "xl:grid-cols-4"
          )}
        >
          {!sound ? (
            (title || titleArabic) && (
              <header className={cn("text-center", paired ? "lg:col-span-2" : "sm:col-span-2 lg:col-span-3 xl:col-span-4")} data-testid={`word-group-title-${id}`}>
                {titleArabic && (
                  <p lang="ar" className="font-arabic text-2xl font-bold leading-[2.2] text-primary">
                    {titleArabic}
                  </p>
                )}
                {title && (
                  <p dir="ltr" className="text-sm font-semibold text-muted-foreground">
                    {t(title)}
                  </p>
                )}
              </header>
            )
          ) : guided ? (
            <div className="grid sm:col-span-2 lg:col-span-3 xl:col-span-1">
              {guided.frame(
                sound.id,
                <SoundCard
                  sound={sound}
                  size="side"
                  passed={passed(sound.id)}
                  locked
                  onBusyChange={session.busyHandler(sound.exercise.id)}
                  onResult={session.resultHandler(sound.exercise.id)}
                  className="h-full"
                  hideControls
                />
              )}
            </div>
          ) : (
            <SoundCard
              sound={sound}
              size="side"
              passed={passed(sound.exercise.id)}
              locked={session.isLocked(sound.exercise.id)}
              onBusyChange={session.busyHandler(sound.exercise.id)}
              onResult={session.resultHandler(sound.exercise.id)}
              className="sm:col-span-2 lg:col-span-3 xl:col-span-1"
            />
          )}
          <ol className="contents" aria-label={sound ? t("Wörter mit {glyph}", { glyph: sound.glyph }) : t(title ?? "Wörter")}>
            {paired
              ? // Opposites: every two words are one block, side by side.
                Array.from({ length: Math.ceil(words.length / 2) }, (_, n) => words.slice(n * 2, n * 2 + 2)).map((pair) => (
                  <li key={pair[0]!.id} dir="ltr" data-testid={`word-pair-${pair[0]!.id}`} className="grid grid-cols-2 gap-3 rounded-[1.75rem] border-2 border-primary/20 bg-background/70 p-2.5 shadow-sm">
                    {pair.map((word) => (
                      <div key={word.id} className="grid" data-testid={`word-slot-${word.id}`}>
                        {wordCard(word)}
                      </div>
                    ))}
                  </li>
                ))
              : words.map((word) => (
                  <li key={word.id} dir="ltr" className="grid" data-testid={`word-slot-${word.id}`}>
                    {wordCard(word)}
                  </li>
                ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
