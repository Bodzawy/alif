import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, AudioLines, BookOpenCheck, Check, MessageCircle } from "lucide-react";

import { A1_LEVEL, a1Entries, a1LessonHref, a1StepKey, getA1Unit } from "@/data/a1";
import { arabicLessonLabel } from "@/data/a1/ordinals";
import { WORDS_LEVEL, getLesson, lessonHref } from "@/data/curriculum";
import { T } from "@/i18n/use-locale";
import { StarMark } from "@/components/home/ornament";
import { cn } from "@/lib/utils";
import { tone } from "@/lib/tones";
import { PartStatusPill, ProgressLink } from "@/components/progress/progress-ui";

type Params = { unit: string };

export function generateStaticParams(): Params[] {
  return A1_LEVEL.units.map((unit) => ({ unit: unit.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const unit = getA1Unit((await params).unit);
  return unit ? { title: `${A1_LEVEL.code} · Lektion ${unit.number}: ${unit.titleGerman}` } : {};
}

// The contents of an A1 lesson: its letters, the review and the phrase, in
// book order. Old URLs still lead somewhere: an entry's slug (/a1/ba) goes to
// that entry; the former A1 word lessons (/a1/lesson-N, now
// /a0/words/lesson-N) go there as long as A1 has no lesson with that slug.
export default async function A1UnitPage({ params }: { params: Promise<Params> }) {
  const { unit: slug } = await params;
  const unit = getA1Unit(slug);
  if (!unit) {
    const entry = a1Entries().find(({ lesson }) => lesson.slug === slug);
    if (entry) redirect(a1LessonHref(entry.unit, entry.lesson));
    const moved = getLesson(WORDS_LEVEL.slug, slug);
    if (moved) redirect(lessonHref(WORDS_LEVEL.slug, moved.lesson));
    notFound();
  }

  return (
    <div className="container max-w-4xl py-8 sm:py-12">
      <Link href={`/${A1_LEVEL.slug}`} className="mb-6 inline-flex items-center gap-1.5 rounded-full border bg-card/80 px-3.5 py-1.5 text-sm font-medium text-muted-foreground shadow-sm transition hover:border-primary/40 hover:text-primary focus-ring" data-testid="back-to-a1">
        <ArrowLeft className="h-4 w-4" aria-hidden /> {A1_LEVEL.code}
      </Link>

      <header className="level-header text-center">
        <p className="text-sm font-semibold text-muted-foreground">
          {A1_LEVEL.code} · <T params={{ n: unit.number }}>{"Lektion {n}"}</T> · <T>{unit.titleGerman}</T>
        </p>
        <p lang="ar" dir="rtl" className="mt-3 font-arabic text-2xl text-muted-foreground">{unit.bookLabel ?? arabicLessonLabel(unit.number)}</p>
        <h1 lang="ar" dir="rtl" className="font-arabic text-5xl font-bold leading-[2.2] text-primary" data-testid="unit-title">
          {unit.title}
        </h1>
      </header>

      <ol dir="rtl" className="mt-8 flex flex-col gap-3" aria-label="Inhalt der Lektion" data-testid="unit-contents">
        {unit.lessons.map((lesson, i) => (
          <li key={lesson.slug} className="w-full">
            <ProgressLink
              href={a1LessonHref(unit, lesson)}
              parts={[lesson.steps.map((step) => a1StepKey(unit, lesson, step.slug))]}
              data-testid={`unit-entry-${lesson.slug}`}
              data-kind={lesson.kind}
              className="group flex w-full flex-row items-center gap-4 rounded-3xl border bg-card p-3 text-right shadow-card transition hover:-translate-y-0.5 hover:shadow-lift focus-ring data-[progress=done]:border-success/40 data-[progress=done]:bg-success-soft/50 motion-reduce:hover:translate-y-0 sm:gap-5 sm:p-4"
            >
              {/* The entry's letter (or its kind) in a coloured arch; its number on a gold dot. */}
              <span className={cn("relative flex h-20 w-16 shrink-0 items-center justify-center rounded-b-xl rounded-t-[2rem] text-white shadow-sm sm:h-24 sm:w-20 sm:rounded-t-[2.5rem]", tone(i).solid)}>
                {lesson.kind === "letter" ? (
                  <span lang="ar" className="pt-4 font-arabic text-[2.6rem] font-bold leading-none sm:pt-5 sm:text-5xl" data-testid={`unit-entry-${lesson.slug}-label`}>
                    {lesson.label}
                  </span>
                ) : lesson.kind === "review" ? (
                  <BookOpenCheck className="h-8 w-8" aria-hidden />
                ) : lesson.kind === "phrase" ? (
                  <MessageCircle className="h-8 w-8" aria-hidden />
                ) : lesson.kind === "topic" ? (
                  <AudioLines className="h-8 w-8" aria-hidden />
                ) : (
                  <StarMark className="h-7 w-7" />
                )}
                {/* The number on a gold dot; a green tick once the part is done. */}
                <span dir="ltr" className="absolute -bottom-2 -end-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-card bg-brand-gold text-xs font-bold text-white group-data-[progress=done]:bg-success">
                  <span className="group-data-[progress=done]:hidden">{i + 1}</span>
                  <Check className="hidden h-4 w-4 group-data-[progress=done]:block" strokeWidth={3} aria-hidden />
                </span>
              </span>
              <span className="min-w-0 flex-1">
                {lesson.kind !== "letter" && (
                  <span lang="ar" className="block font-arabic text-3xl font-bold leading-[2.2] text-primary" data-testid={`unit-entry-${lesson.slug}-label`}>
                    {lesson.label}
                  </span>
                )}
                <span dir="ltr" className="block font-semibold">
                  <T>{lesson.labelGerman}</T>
                </span>
              </span>
              <PartStatusPill keys={lesson.steps.map((step) => a1StepKey(unit, lesson, step.slug))} testId={`unit-entry-${lesson.slug}-status`} />
            </ProgressLink>
          </li>
        ))}
      </ol>
    </div>
  );
}
