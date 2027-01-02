import { readdirSync } from "node:fs";
import path from "node:path";

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { FormsStep } from "@/components/a1/forms/forms-step";
import { GapsStep } from "@/components/a1/gaps/gaps-step";
import { WritingStep } from "@/components/a1/writing/writing-step";
import { GuidedSoundWords } from "@/components/a1/guided/guided-sound-words";
import { DialogueStep } from "@/components/a1/dialogue/dialogue-step";
import { LetterFindStep } from "@/components/a1/letter-find/letter-find-step";
import { GuidedPhrases, PhrasesStep } from "@/components/a1/phrases/phrases-step";
import { ClozeStep } from "@/components/a1/cloze/cloze-step";
import { CompareStep } from "@/components/a1/compare/compare-step";
import { OrderStep } from "@/components/a1/order/order-step";
import { ReadingStep } from "@/components/a1/reading/reading-step";
import { writingContext } from "@/components/a1/reading/writing-check";
import { SentencesStep } from "@/components/a1/sentences/sentences-step";
import { QuizStep } from "@/components/a1/quiz/quiz-step";
import { SpellStep } from "@/components/a1/spell/spell-step";
import { MatchStep } from "@/components/a1/match/match-step";
import { AfterTest, TestGate } from "@/components/a1/picture-test/test-gate";
import { PictureTestStep } from "@/components/a1/picture-test/picture-test-step";
import { PositionsStep } from "@/components/a1/positions/positions-step";
import { hasWideTable } from "@/components/a1/table/layout";
import { TableStep } from "@/components/a1/table/table-step";
import { WordPickStep } from "@/components/a1/word-pick/word-pick-step";
import { InstructionArabic } from "@/components/a1/instruction-arabic";
import { BookLine, InstructionTranslation } from "@/components/a1/instruction-translation";
import { StepSidebar } from "@/components/a1/step-sidebar";
import { LessonCelebration } from "@/components/progress/lesson-celebration";
import { buttonClasses } from "@/components/ui/button";
import { T, TMixed } from "@/i18n/use-locale";
import { A1_LEVEL, a1Entries, a1LessonHref, a1StepHref, a1StepKey, a1UnitHref, getA1Unit, nextA1Entry } from "@/data/a1";
import type { A1Step } from "@/data/types";
import { cn } from "@/lib/utils";

type Params = { unit: string; lesson: string; step: string };

export function generateStaticParams(): Params[] {
  return a1Entries().flatMap(({ unit, lesson }) => lesson.steps.map((step) => ({ unit: unit.slug, lesson: lesson.slug, step: step.slug })));
}

function find(params: Params) {
  const unit = getA1Unit(params.unit);
  const at = unit?.lessons.findIndex((lesson) => lesson.slug === params.lesson) ?? -1;
  const lesson = unit?.lessons[at];
  const index = lesson?.steps.findIndex((step) => step.slug === params.step) ?? -1;
  // The next entry: in this lesson, or the first entry of the next lesson (Lektion 1 → Lektion 2).
  return unit && lesson && index >= 0 ? { unit, lesson, next: nextA1Entry(unit.slug, lesson.slug), step: lesson.steps[index]!, index } : undefined;
}

/**
 * Recordings that exist under public/ (checked at build time, so missing files
 * are never requested), as paths relative to `base` without ".wav" – e.g.
 * "g_ok", or "shared/g_ok" and "ba/uebungen/banat" for the base /audio/a1.
 */
function availableAudio(base: string): string[] {
  try {
    return readdirSync(path.join(process.cwd(), "public", base), { recursive: true, encoding: "utf8" })
      .filter((file) => file.endsWith(".wav"))
      .map((file) => file.split(path.sep).join("/").slice(0, -".wav".length));
  } catch {
    return [];
  }
}

const navLabel = (step: A1Step) => step.navLabel ?? step.title;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const found = find(await params);
  return found ? { title: `${A1_LEVEL.code} · Lektion ${found.unit.number}: ${found.unit.titleGerman} · ${found.lesson.labelGerman} · Schritt ${found.index + 1}` } : {};
}

export default async function A1StepPage({ params }: { params: Promise<Params> }) {
  const found = find(await params);
  if (!found) notFound();
  const { unit, lesson, next: nextEntry, step, index } = found;
  const progressKey = a1StepKey(unit, lesson, step.slug);
  const previous = lesson.steps[index - 1];
  const next = lesson.steps[index + 1];
  /** The words the picture test asks about. */
  const wordsStep = lesson.steps.find((item) => item.kind === "sound-words");
  /** The steps after the picture test open only once it is passed. */
  const testAt = lesson.steps.findIndex((item) => item.kind === "picture-test");
  const test = testAt >= 0 ? { at: testAt, key: a1StepKey(unit, lesson, lesson.steps[testAt]!.slug), href: a1StepHref(unit, lesson, lesson.steps[testAt]!.slug) } : undefined;
  const gated = test && index > test.at;
  /** For the celebration when the whole lesson is done: every exercise of every part, and the next lesson. */
  const lessonParts = unit.lessons.map((part) => part.steps.map((item) => a1StepKey(unit, part, item.slug)));
  const nextUnit = A1_LEVEL.units[A1_LEVEL.units.findIndex((u) => u.slug === unit.slug) + 1];
  /** Words and adjectives of the lesson: what the worksheet pages check the learner's writing against. */
  const writing = step.kind === "worksheet" || (step.kind === "phrases" && step.reading) ? writingContext(lesson) : { lexicon: [], adjectives: [] };

  return (
    <div className="container max-w-7xl py-6 sm:py-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
      <StepSidebar
        current={index}
        gate={test && { testKey: test.key, after: test.at }}
        items={lesson.steps.map((item) => ({ slug: item.slug, title: item.title, href: a1StepHref(unit, lesson, item.slug), progressKey: a1StepKey(unit, lesson, item.slug) }))}
      />
      <div className="min-w-0 flex-1">
      <nav aria-label="Brotkrumen" className="mb-4 flex items-center justify-between gap-2 text-sm text-muted-foreground">
        <Link href={a1UnitHref(unit)} className="inline-flex items-center gap-1.5 rounded-full border bg-card/80 px-3.5 py-1.5 font-medium shadow-sm transition hover:border-primary/40 hover:text-primary focus-ring" data-testid="back-to-unit">
          <ArrowLeft className="h-4 w-4" aria-hidden /> <T params={{ n: unit.number }}>{"Lektion {n}"}</T>
        </Link>
        <span data-testid="step-position">
          <T params={{ n: index + 1, total: lesson.steps.length }}>{"Schritt {n} von {total}"}</T>
        </span>
      </nav>

      <header className="lesson-banner mb-6 rounded-[2rem] border bg-gradient-to-b from-primary-soft/70 to-card px-4 py-6 text-center shadow-sm sm:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold sm:text-sm">
          <span className="rounded-full bg-primary px-3 py-1 text-primary-foreground">{A1_LEVEL.code}</span>
          <span className="rounded-full border bg-card px-3 py-1 text-muted-foreground">
            <T params={{ n: unit.number }}>{"Lektion {n}"}</T>
          </span>
          <span className="text-muted-foreground">
            <T>{unit.titleGerman}</T>
          </span>
        </div>
        <h1 lang="ar" dir="rtl" className="mt-4 font-arabic text-4xl font-bold leading-[2.2] text-primary sm:text-5xl" data-testid="lesson-title">
          {unit.title}
        </h1>
        <p className="mx-auto mt-2 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-lg font-semibold text-foreground/80" data-testid="entry-title">
          {lesson.label !== unit.title && (
            <>
              <span lang="ar" dir="rtl" className="rounded-full bg-primary-soft px-4 font-arabic text-2xl leading-[2.2] text-primary">{lesson.label}</span>{" "}
            </>
          )}
          <span>
            <T>{lesson.labelGerman}</T>
          </span>
        </p>
      </header>

      <div className="rounded-[2rem] border bg-card p-4 shadow-sm sm:p-8" data-testid="step-frame">
      <div
        className={cn(
          "mx-auto",
        step.kind === "dialogue" || step.kind === "picture-test" || step.kind === "letter-find" || step.kind === "word-pick" || step.kind === "spell"
            ? "max-w-3xl"
            : step.kind === "table" && hasWideTable(step.tables)
              ? "max-w-5xl"
            : step.kind === "phrases" || step.kind === "positions" || step.kind === "compare" || step.kind === "table" || step.kind === "quiz" || step.kind === "cloze" || step.kind === "order" || step.kind === "sentences" || step.kind === "worksheet"
              ? "max-w-4xl"
              : step.kind === "forms" || step.kind === "gaps"
                ? "max-w-3xl"
                : step.kind === "writing" || step.kind === "match"
                  ? "max-w-5xl"
                  : "max-w-none"
        )}
      >
      {step.instruction && (
        <div className="mb-6 rounded-3xl border border-primary/15 bg-primary-soft/60 px-4 py-4 text-center sm:px-6" data-testid="step-instruction">
          {step.instruction.arabic && (
            <BookLine german={step.instruction.german} arabic={step.instruction.arabic}>
              <div lang="ar" dir="rtl" data-testid="step-instruction-arabic">
                <InstructionArabic arabic={step.instruction.arabic} />
              </div>
            </BookLine>
          )}
          <InstructionTranslation german={step.instruction.german} arabic={step.instruction.arabic} listen={step.kind === "table"} />
          {step.instruction.note && (
            <p className="mt-1 whitespace-pre-line text-sm text-muted-foreground" data-testid="step-instruction-note">
              <TMixed text={step.instruction.note} />
            </p>
          )}
        </div>
      )}

      {(() => {
        const exercise = step.kind === "sound-words" || step.kind === "words" ? (
        <GuidedSoundWords groups={step.groups} progressKey={progressKey} />
      ) : step.kind === "forms" ? (
        <FormsStep forms={step.forms} availableAudio={availableAudio(step.forms.audioBase)} progressKey={progressKey} />
      ) : step.kind === "writing" ? (
        <WritingStep letterSet={step.letterSet} progressKey={progressKey} nextHref={next ? a1StepHref(unit, lesson, next.slug) : undefined} />
      ) : step.kind === "dialogue" ? (
        <DialogueStep dialogue={step.dialogue} mode={step.mode} progressKey={progressKey} quiz={step.quiz} />
      ) : step.kind === "phrases" ? (
        step.guided ? (
          <GuidedPhrases groups={step.groups} progressKey={progressKey} />
        ) : (
          <PhrasesStep groups={step.groups} progressKey={progressKey} />
        )
      ) : step.kind === "letter-find" ? (
        <LetterFindStep find={step.find} progressKey={progressKey} />
      ) : step.kind === "positions" ? (
        <PositionsStep positions={step.positions} progressKey={progressKey} />
      ) : step.kind === "compare" ? (
        <CompareStep sections={step.sections} progressKey={progressKey} />
      ) : step.kind === "match" ? (
        <MatchStep match={step.match} progressKey={progressKey} />
      ) : step.kind === "word-pick" ? (
        <WordPickStep pick={step.pick} progressKey={progressKey} />
      ) : step.kind === "table" ? (
        <TableStep tables={step.tables} quiz={step.quiz} progressKey={progressKey} />
      ) : step.kind === "spell" ? (
        <SpellStep words={step.words} progressKey={progressKey} />
      ) : step.kind === "quiz" ? (
        <QuizStep items={step.items} progressKey={progressKey} />
      ) : step.kind === "picture-test" ? (
        <PictureTestStep items={step.items} progressKey={progressKey} wordsKey={a1StepKey(unit, lesson, wordsStep!.slug)} wordsHref={a1StepHref(unit, lesson, wordsStep!.slug)} />
      ) : step.kind === "cloze" ? (
        <ClozeStep items={step.items} bank={step.bank} progressKey={progressKey} />
      ) : step.kind === "order" ? (
        <OrderStep order={step.order} progressKey={progressKey} />
      ) : step.kind === "worksheet" ? (
        <ReadingStep parts={step.parts} {...writing} progressKey={progressKey} />
      ) : step.kind === "sentences" ? (
        <SentencesStep items={step.items} progressKey={progressKey} image={step.image} />
      ) : (
        <GapsStep gaps={step.gaps} availableAudio={availableAudio(step.gaps.audioBase)} progressKey={progressKey} />
      );
        return gated ? <TestGate testKey={test.key} testHref={test.href}>{exercise}</TestGate> : exercise;
      })()}

      </div>
      </div>

      {(
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          {previous ? (
            <Link href={a1StepHref(unit, lesson, previous.slug)} className={buttonClasses({ variant: "secondary", size: "lg" })} data-testid="step-prev">
              <ArrowLeft className="h-5 w-5" aria-hidden /> <T>Zurück:</T> <T>{navLabel(previous)}</T>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            test && index === test.at ? (
              <AfterTest testKey={test.key}>
                <Link href={a1StepHref(unit, lesson, next.slug)} className={buttonClasses({ size: "lg" })} data-testid="step-next">
              <T>Weiter:</T> <T>{navLabel(next)}</T> <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
              </AfterTest>
            ) : (
              <Link href={a1StepHref(unit, lesson, next.slug)} className={buttonClasses({ size: "lg" })} data-testid="step-next">
              <T>Weiter:</T> <T>{navLabel(next)}</T> <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
            )
          ) : (
            // The last step: back to the lesson's contents, or on to its next entry.
            <div className="flex flex-col-reverse gap-3 sm:flex-row">
              <Link href={a1UnitHref(unit)} className={buttonClasses({ variant: "secondary", size: "lg" })} data-testid="back-to-unit-end">
                <T params={{ n: unit.number }}>{"Zur Lektion {n}"}</T>
              </Link>
              {nextEntry && (
                <Link href={a1LessonHref(nextEntry.unit, nextEntry.lesson)} className={buttonClasses({ size: "lg" })} data-testid="next-entry">
                  <T>Weiter:</T>{" "}
                  {nextEntry.unit.slug !== unit.slug && (
                    <>
                      <T params={{ n: nextEntry.unit.number }}>{"Lektion {n}"}</T> ·{" "}
                    </>
                  )}
                  <span lang="ar" className="font-arabic text-xl leading-none">{nextEntry.lesson.label}</span> <T>{nextEntry.lesson.labelGerman}</T> <ArrowRight className="h-5 w-5" aria-hidden />
                </Link>
              )}
            </div>
          )}
        </div>
      )}
      </div>
      </div>
      <LessonCelebration
        parts={lessonParts}
        currentKey={progressKey}
        title={unit.title}
        number={unit.number}
        titleGerman={unit.titleGerman}
        nextHref={nextUnit ? a1UnitHref(nextUnit) : undefined}
        listHref={`/${A1_LEVEL.slug}`}
      />
    </div>
  );
}
