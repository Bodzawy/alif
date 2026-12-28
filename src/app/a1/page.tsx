import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { A1_LEVEL, a1StepKey, a1UnitHref } from "@/data/a1";
import type { A1Unit, A1UnitGroup } from "@/data/types";
import { T } from "@/i18n/use-locale";
import { cn } from "@/lib/utils";
import { tone } from "@/lib/tones";
import { StarMark } from "@/components/home/ornament";
import { ContinueArrow, LevelProgressSummary, ProgressBottomBar, ProgressLink, UnitStatusPill } from "@/components/progress/progress-ui";

export const metadata: Metadata = {
  title: `${A1_LEVEL.code} – ${A1_LEVEL.title}`,
  description: A1_LEVEL.description,
};

/** The lessons in book order, one section per group (the beginning, then each unit of the book). */
function sections(units: A1Unit[]): Array<{ group: A1UnitGroup; units: A1Unit[] }> {
  const out: Array<{ group: A1UnitGroup; units: A1Unit[] }> = [];
  for (const unit of units) {
    const last = out.at(-1);
    if (last && last.group.id === unit.group.id) last.units.push(unit);
    else out.push({ group: unit.group, units: [unit] });
  }
  return out;
}

/** A lesson's progress keys, per part (alif, ba, …): every exercise of the part. */
const unitParts = (unit: A1Unit) => unit.lessons.map((lesson) => lesson.steps.map((step) => a1StepKey(unit, lesson, step.slug)));

// /a1: the lessons of the book, grouped by unit (two per row). A lesson's
// letters, review and phrase are its contents (/a1/<lesson>), not lessons of
// their own. Every card has the same skeleton so a row lines up: badge and
// parts · Arabic title (two lines high) · German line · footer with the letters.
export default function A1Page() {
  return (
    <div className="container max-w-4xl py-8 sm:py-12">
      <Link href="/" className="mb-6 inline-flex items-center gap-1.5 rounded-full border bg-card/80 px-3.5 py-1.5 text-sm font-medium text-muted-foreground shadow-sm transition hover:border-primary/40 hover:text-primary focus-ring">
        <ArrowLeft className="h-4 w-4" aria-hidden /> <T>Startseite</T>
      </Link>

      <header className="level-header flex items-center gap-4">
        <span className="level-badge">{A1_LEVEL.code}</span>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            <T>{A1_LEVEL.title}</T>
          </h1>
          <p className="mt-1 text-muted-foreground">
            <T>{A1_LEVEL.description}</T>
          </p>
        </div>
      </header>

      <LevelProgressSummary lessons={A1_LEVEL.units.map((unit) => unitParts(unit).flat())} />

      <div className="mt-10 space-y-10">
        {sections(A1_LEVEL.units).map(({ group, units }) => (
          <section key={group.id} aria-labelledby={`a1-group-${group.id}`} data-testid={`a1-group-${group.id}`}>
            <div className="mb-4 flex items-center gap-3 border-b pb-2 sm:border-0 sm:pb-0">
              <StarMark className="h-4 w-4 text-brand-gold" />
              <h2 id={`a1-group-${group.id}`} className="flex min-w-0 flex-wrap items-baseline gap-x-2">
                <span lang="ar" dir="rtl" className="font-arabic text-xl font-bold leading-[2.2] text-foreground">
                  {group.arabic}
                </span>
                <span className="text-sm font-medium text-muted-foreground">
                  <T>{group.german}</T>
                </span>
              </h2>
              <span className="hidden h-px min-w-8 flex-1 bg-gradient-to-r from-brand-gold/50 to-transparent sm:block rtl:bg-gradient-to-l" aria-hidden />
            </div>

            <ol className="grid gap-4 sm:grid-cols-2" aria-label="Lektionen">
              {units.map((unit, i) => {
                const letters = unit.lessons.filter((lesson) => lesson.letter).map((lesson) => lesson.label);
                const keys = unitParts(unit);
                // An odd last card sits centred at the width of one column instead of stretching.
                const lone = units.length % 2 === 1 && i === units.length - 1 && units.length > 1;
                const alone = units.length === 1;
                return (
                  <li key={unit.slug} className={cn((lone || alone) && "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.5rem)]")}>
                    <ProgressLink
                      href={a1UnitHref(unit)}
                      parts={keys}
                      data-testid={`a1-lesson-${unit.slug}`}
                      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-card p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift focus-ring data-[progress=done]:border-success/40 data-[progress=done]:bg-success-soft/50 motion-reduce:hover:translate-y-0"
                    >
                      <span className={cn("absolute inset-x-0 top-0 h-1.5 opacity-80 transition group-hover:opacity-100", tone(Number(unit.number) - 1).bar, "group-data-[progress=done]:bg-success group-data-[progress=done]:opacity-100")} aria-hidden />

                      <div className="flex items-center justify-between gap-3">
                        <span className={cn("flex h-12 w-11 shrink-0 items-center justify-center rounded-b-lg rounded-t-[1.375rem] pt-1 text-lg font-bold text-white shadow-sm", tone(Number(unit.number) - 1).solid)}>{unit.number}</span>
                        <UnitStatusPill parts={keys} testId={`a1-lesson-${unit.slug}-status`} />
                      </div>

                      <h3 lang="ar" dir="rtl" className="mt-3 line-clamp-2 min-h-[3.2em] text-right font-arabic text-[1.75rem] font-bold leading-[2.2] text-primary">
                        {unit.title}
                      </h3>

                      <p className="mb-4 mt-1 line-clamp-2 font-semibold leading-6">
                        <T params={{ n: unit.number }}>{"Lektion {n}"}</T> · <T>{unit.titleGerman}</T>
                      </p>

                      <div className="mt-auto flex min-h-[3.5rem] items-center justify-between gap-3 border-t pt-3">
                        {letters.length > 0 ? (
                          <ul dir="rtl" lang="ar" className="flex flex-wrap gap-1.5" aria-label="Neue Buchstaben" data-testid={`a1-lesson-${unit.slug}-letters`}>
                            {letters.map((letter) => (
                              <li key={letter} className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-soft font-arabic text-lg font-bold leading-none text-primary group-data-[progress=done]:bg-success-soft group-data-[progress=done]:text-success">
                                {letter}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <span aria-hidden />
                        )}
                        <ContinueArrow parts={keys} />
                      </div>
                      <ProgressBottomBar parts={keys} />
                    </ProgressLink>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
