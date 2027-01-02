"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Lock, Play, RotateCcw, XCircle } from "lucide-react";

import { ListenButton } from "@/components/a1/listen-button";
import { Button, buttonClasses } from "@/components/ui/button";
import type { PictureTestItem } from "@/data/types";
import { useT } from "@/i18n/use-locale";
import { getLessonProgress, markExercisePassed, markLessonCompleted, subscribeProgress } from "@/lib/progress";
import { speakArabic } from "@/lib/tts/player";
import { cn } from "@/lib/utils";

// Step type "picture-test", after "Wörter" of every letter: one picture, three
// words, one try. The score is the number of right answers; the step is done
// only when all of them are right. Otherwise the learner goes back to the words
// (?repeat=1: they are played again from the first one) and takes it again.

const noop = () => () => undefined;

const shuffled = <T,>(list: T[]): T[] => {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
};

export function PictureTestStep({ items, progressKey, wordsKey, wordsHref }: { items: PictureTestItem[]; progressKey: string; wordsKey: string; wordsHref: string }) {
  const t = useT();
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  const completed = useSyncExternalStore(subscribeProgress, () => Boolean(getLessonProgress(progressKey).completedAt), () => false);
  // Open once every word was said (or skipped) on the words page.
  const open = useSyncExternalStore(
    subscribeProgress,
    () => {
      const words = getLessonProgress(wordsKey);
      const answered = new Set([...words.passed, ...(words.skipped ?? [])]);
      return Boolean(words.completedAt) || items.every((item) => answered.has(item.id));
    },
    () => false
  );
  const [questions, setQuestions] = useState<PictureTestItem[] | null>(null);
  const [at, setAt] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const total = items.length;

  function start() {
    setQuestions(shuffled(items).map((item) => ({ ...item, options: shuffled(item.options) })));
    setAt(0);
    setChosen(null);
    setScore(0);
  }

  function choose(item: PictureTestItem, option: string) {
    if (chosen !== null) return;
    setChosen(option);
    if (option === item.arabic) setScore((n) => n + 1);
    void speakArabic(item.spoken).catch(() => undefined);
  }

  function forward() {
    const next = at + 1;
    // The last answer: the result – and with every answer right, the step is done.
    if (next === total && score === total) {
      for (const item of items) markExercisePassed(progressKey, item.id);
      markLessonCompleted(progressKey);
    }
    setAt(next);
    setChosen(null);
  }

  if (!hydrated) return <div className="min-h-64" data-testid="picture-test" />;

  const done = completed && (
    <p className="inline-flex items-center gap-1 rounded-full bg-success px-2.5 py-1 text-xs font-semibold text-success-foreground shadow" data-testid="step-completed">
      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> {t("Geschafft")}
    </p>
  );
  const card = "mx-auto max-w-md rounded-3xl border bg-card p-6 text-center shadow-card";

  if (!open && !completed)
    return (
      <div className={card} data-testid="picture-test">
        <Lock className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden />
        <p className="mt-3 font-semibold" data-testid="picture-test-locked">
          {t("Sprich zuerst alle Wörter nach – dann öffnet sich der Test.")}
        </p>
        <Link href={wordsHref} className={cn(buttonClasses({ size: "lg" }), "mt-4")} data-testid="picture-test-words">
          {t("Zu den Wörtern")} <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
      </div>
    );

  if (!questions)
    return (
      <div className={card} data-testid="picture-test">
        {done}
        <p className="mt-3 text-muted-foreground">{t("Was ist auf dem Bild? Tippe auf das richtige Wort.")}</p>
        <Button size="lg" onClick={start} className="mt-4 min-h-14" data-testid="picture-test-start">
          <Play className="h-5 w-5" aria-hidden /> {t("Test starten")}
        </Button>
      </div>
    );

  const item = questions[at];

  if (!item) {
    const perfect = score === total;
    return (
      <div className={cn(card, "animate-fade-in", perfect && "border-success/40")} data-testid="picture-test">
        <p className="text-5xl font-bold text-primary" dir="ltr" data-testid="picture-test-score">
          {score} / {total}
        </p>
        <p className="mt-2 font-semibold">{t("{n} von {total} richtig", { n: score, total })}</p>
        {perfect ? (
          <p className="mt-3 text-2xl font-bold text-success">{t("Ausgezeichnet!")} 👏</p>
        ) : (
          <>
            <p className="mt-3 text-muted-foreground">{t("Noch nicht ganz: Alle Antworten müssen richtig sein. Sieh dir die Wörter noch einmal an und sprich sie nach.")}</p>
            <Link href={`${wordsHref}?repeat=1`} className={cn(buttonClasses({ size: "lg" }), "mt-4")} data-testid="picture-test-repeat">
              <RotateCcw className="h-5 w-5" aria-hidden /> {t("Wörter noch einmal üben")}
            </Link>
          </>
        )}
      </div>
    );
  }

  const right = chosen === item.arabic;
  const question = t("Was ist auf dem Bild?");

  return (
    <div className="mx-auto max-w-md" data-testid="picture-test">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-muted-foreground" data-testid="picture-test-count">
          {t("Frage {n} von {total}", { n: at + 1, total })}
        </p>
        {done}
      </div>

      <div className="rounded-3xl border bg-card p-4 text-center shadow-card" data-testid={`picture-question-${item.id}`}>
        <p lang="ar" dir="rtl" className="font-arabic text-2xl font-bold leading-[2.2] text-primary">
          مَاذَا فِي الصُّورَةِ؟
        </p>
        {question.replace(/[ً-ْ]/g, "") !== "ماذا في الصورة؟" && <p className="text-sm text-muted-foreground">{question}</p>}
        {/* The alt text must not say the word that is asked for. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image} alt={question} className="mx-auto mt-3 aspect-[4/3] w-full rounded-2xl bg-accent-soft object-contain" data-testid="picture-test-image" />

        <div className="mt-4 grid gap-3" dir="rtl">
          {item.options.map((option) => {
            const isRight = chosen !== null && option === item.arabic;
            const isWrong = chosen === option && !right;
            return (
              <button
                key={option}
                type="button"
                onClick={() => choose(item, option)}
                disabled={chosen !== null}
                data-testid="picture-option"
                data-correct={isRight ? "true" : isWrong ? "false" : ""}
                className={cn(
                  "flex min-h-16 items-center justify-center gap-3 rounded-2xl border-2 bg-card px-4 transition focus-ring",
                  chosen === null && "hover:border-primary/50 hover:bg-primary-soft",
                  isRight && "border-success bg-success-soft text-success",
                  isWrong && "border-destructive bg-destructive/10 text-destructive"
                )}
              >
                <span lang="ar" className="font-arabic text-3xl font-bold leading-[2]">
                  {option}
                </span>
                {isRight && <CheckCircle2 className="h-6 w-6" aria-label={t("richtig")} />}
                {isWrong && <XCircle className="h-6 w-6" aria-label={t("falsch")} />}
              </button>
            );
          })}
        </div>

        {chosen !== null && (
          <div className="mt-4 flex animate-fade-in flex-wrap items-center justify-center gap-3" role="status">
            <ListenButton text={item.spoken} testId="picture-test-listen" />
            <Button size="lg" onClick={forward} data-testid="picture-test-next">
              {at + 1 === total ? t("Ergebnis ansehen") : t("Nächstes Bild")} <ArrowRight className="h-5 w-5" aria-hidden />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
