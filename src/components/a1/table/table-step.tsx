"use client";

import { useState, useSyncExternalStore, type CSSProperties } from "react";
import { CheckCircle2, XCircle } from "lucide-react";

import { ListenButton } from "@/components/a1/listen-button";
import { RuleAnimationPanel } from "@/components/a1/table/rule-animation";
import { isArabicScript, tableStacking, type TableStacking } from "@/components/a1/table/layout";
import { StarMark } from "@/components/home/ornament";
import { MixedText } from "@/components/ui/mixed-text";
import type { RuleAnimation, TableBlock, TableCell, TableQuiz } from "@/data/types";
import { getLessonProgress, markLessonCompleted, subscribeProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { T, useT } from "@/i18n/use-locale";

// Step type "table" – the book's grammar tables ("لاحظ القواعد", "تذكر"): the
// columns as in the book (right to left), each Arabic cell with its German
// meaning and "Anhören", masculine and feminine forms marked. A short check
// ("Kurzer Check") asks about the tables: German question, Arabic answers.
// Wrong answers can be changed as often as needed; the step is done when every
// question is answered right.
//
// Small screens: a table of three or more columns does not fit side by side (the
// Arabic overlapped). There every COLUMN becomes one card, in book order: its
// heading on top, then all its cells top to bottom – e.g. "مُفْرَدٌ مُذَكَّرٌ · ein Mann":
// أَنْتَ؟, below it أَنَا مُحَمَّد. The cards carry exactly the table's texts (none
// left out); which width switches is in ./layout.ts. On larger screens the
// table as before; its columns size to their content (table-auto), and a table
// still too wide scrolls inside its frame instead of overlapping.

const GENDER = {
  m: { sign: "♂", label: "zu einem Mann", className: "border-primary/30 bg-primary-soft text-primary" },
  f: { sign: "♀", label: "zu einer Frau", className: "border-accent/40 bg-accent-soft text-accent-foreground" },
} as const;

/** Below the breakpoint the cards, from it on the table. Written out so Tailwind sees every class. */
const SWITCH = {
  sm: { table: "max-sm:hidden", cards: "sm:hidden" },
  md: { table: "max-md:hidden", cards: "md:hidden" },
  lg: { table: "max-lg:hidden", cards: "lg:hidden" },
} as const satisfies Record<TableStacking, { table: string; cards: string }>;

const hasLabel = (column: TableBlock["columns"][number]) => Boolean(column.arabic.trim() || column.german.trim());

const noop = () => () => undefined;

/** A cell's texts – the same in the table and on a card. */
function CellBody({ cell }: { cell: TableCell }) {
  const t = useT();
  return (
    <>
      {cell.gender && (
        <span dir="ltr" className={cn("mb-1 inline-block rounded-full border px-2 py-0.5 text-xs font-semibold", GENDER[cell.gender].className)}>
          {GENDER[cell.gender].sign} {t(GENDER[cell.gender].label)}
        </span>
      )}
      {isArabicScript(cell.arabic) || !cell.arabic.trim() ? (
        <span lang="ar" className="block font-arabic text-3xl font-bold leading-[1.9]">
          {cell.arabic}
        </span>
      ) : (
        <span dir="ltr" className="block py-1 text-lg font-semibold leading-snug">
          {t(cell.arabic)}
        </span>
      )}
      {cell.transliteration && (
        <span dir="ltr" className="block text-sm italic text-muted-foreground">
          {cell.transliteration}
        </span>
      )}
      {cell.german && (
        <span dir="auto" className="block text-sm font-semibold">
          {t(cell.german)}
        </span>
      )}
    </>
  );
}

/** A column heading's texts – the same on top of the table and of a card. */
function ColumnHeading({ column }: { column: TableBlock["columns"][number] }) {
  const t = useT();
  return (
    <>
      <span lang="ar" className="block font-arabic text-xl font-bold leading-[2.2] text-primary">
        {column.arabic}
      </span>
      <span dir="auto" className="block text-xs font-semibold text-muted-foreground">
        {column.german && t(column.german)}
      </span>
    </>
  );
}

function Listen({ cell, className }: { cell: TableCell; className?: string }) {
  const t = useT();
  return cell.listen !== false ? <ListenButton text={cell.arabic} compact label={`${t("Anhören")}: ${cell.arabic}`} className={className} /> : null;
}

/** Where the little stars of a right answer fly (px from the middle of the button). */
const STAR_PATHS = [[-90, -45], [0, -60], [90, -45], [-100, 25], [100, 25]] as const;

/** Only an ornament; none when motion is reduced. */
function AnswerStars() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 hidden motion-safe:block">
      {STAR_PATHS.map(([dx, dy], i) => (
        <span key={i} className="absolute left-1/2 top-1/2 animate-burst text-2xl leading-none text-brand-gold" style={{ "--dx": `${dx}px`, "--dy": `${dy}px` } as CSSProperties}>
          ★
        </span>
      ))}
    </span>
  );
}

export function TableStep({ tables, quiz, progressKey, animation }: { tables: TableBlock[]; quiz: TableQuiz[]; progressKey: string; animation?: RuleAnimation }) {
  const t = useT();
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  const completedBefore = useSyncExternalStore(subscribeProgress, () => Boolean(getLessonProgress(progressKey).completedAt), () => false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const right = quiz.filter((q) => answers[q.id] === q.answer).length;
  const done = right === quiz.length;
  const [read, setRead] = useState(false);

  function understood() {
    setRead(true);
    markLessonCompleted(progressKey);
  }

  function answer(q: TableQuiz, option: number) {
    const next = { ...answers, [q.id]: option };
    setAnswers(next);
    if (quiz.every((item) => next[item.id] === item.answer)) markLessonCompleted(progressKey);
  }

  return (
    <div data-testid="table-step">
      {animation && animation.scenes.length > 0 && <RuleAnimationPanel animation={animation} stepId={progressKey.replace(/[^a-z0-9]+/gi, "-")} />}
      <div className="flex flex-col gap-8">
        {tables.map((table) => {
          const stack = tableStacking(table);
          const show = stack ? SWITCH[stack] : null;
          return (
            <section key={table.id} aria-labelledby={`table-${table.id}`} data-testid={`table-${table.id}`} data-stack={stack ?? "none"}>
              <p lang="ar" dir="rtl" className="text-right font-arabic text-2xl font-bold leading-[2.2] text-primary">
                {table.titleArabic}
              </p>
              <h2 id={`table-${table.id}`} className="text-lg font-bold">
                {t(table.title)}
              </h2>

              <div className={cn("mt-2 overflow-x-auto rounded-3xl border bg-card shadow-card", show?.table)} data-testid={`table-frame-${table.id}`}>
                <table dir="rtl" className="w-full table-auto border-collapse text-center">
                  <thead>
                    <tr className="bg-primary-soft">
                      {table.columns.map((column, c) => (
                        <th key={c} scope="col" className="border-b px-2 py-2 align-top">
                          <ColumnHeading column={column} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map((row, r) => (
                      <tr key={r} className="border-b last:border-b-0">
                        {row.map((cell, c) => (
                          <td key={c} className="border-l px-2 py-3 align-top last:border-l-0" data-testid={`table-cell-${table.id}-${r}-${c}`} data-gender={cell.gender}>
                            <CellBody cell={cell} />
                            <Listen cell={cell} className="mt-1" />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {show && (
                <div className={cn("mt-2 flex flex-col gap-3", show.cards)} data-testid={`table-cards-${table.id}`}>
                  {table.columns.map((column, c) => (
                    <div key={c} dir="rtl" className="overflow-hidden rounded-2xl border bg-card shadow-card" data-testid={`table-card-${table.id}-${c}`}>
                      {hasLabel(column) && (
                        <div className="border-b bg-primary-soft px-4 py-2 text-right" data-testid={`table-card-heading-${table.id}-${c}`}>
                          <ColumnHeading column={column} />
                        </div>
                      )}
                      <ul>
                        {table.rows.map((row, r) =>
                          row[c] ? (
                            <li
                              key={r}
                              className="flex items-center gap-3 border-t px-4 py-3 text-right first:border-t-0"
                              data-testid={`table-card-cell-${table.id}-${r}-${c}`}
                              data-gender={row[c]!.gender}
                            >
                              <div className="min-w-0 flex-1">
                                <CellBody cell={row[c]!} />
                              </div>
                              <Listen cell={row[c]!} className="shrink-0" />
                            </li>
                          ) : null
                        )}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {table.note && (
                <p className="mt-2 rounded-2xl border border-primary/15 bg-primary-soft px-4 py-3 text-sm" data-testid={`table-note-${table.id}`}>
                  <MixedText text={t(table.note)} />
                </p>
              )}
            </section>
          );
        })}
      </div>

      {quiz.length === 0 ? (
        <section className="mt-8 flex flex-wrap items-center justify-between gap-3" data-testid="table-read">
          <p className="text-sm text-muted-foreground"><T>Lies die Tabellen und hör die Beispiele an. Wenn du sie verstanden hast, tippe auf „Verstanden“.</T></p>
          {hydrated && (read || completedBefore) ? (
            <p className="inline-flex items-center gap-1 rounded-full bg-success px-2.5 py-1 text-xs font-semibold text-success-foreground shadow" data-testid="step-completed">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> <T>Geschafft</T>
            </p>
          ) : (
            <button type="button" onClick={understood} data-testid="table-understood" className="min-h-12 rounded-2xl border bg-card px-5 font-semibold transition focus-ring hover:bg-muted">
              <T>Verstanden</T>
            </button>
          )}
        </section>
      ) : (
      <section className="mt-10 rounded-[2rem] border-2 border-brand-gold/40 bg-brand-gold-soft/40 p-4 shadow-card sm:p-6" aria-labelledby="table-quiz" data-testid="table-quiz">
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 id="table-quiz" className="flex items-center gap-3 text-2xl font-bold text-primary">
            <StarMark className="h-6 w-6 text-brand-gold" />
            <T>Kurzer Check</T>
            <StarMark className="h-6 w-6 text-brand-gold" />
          </h2>
          {/* One star per question, gold once it is answered right. */}
          <div className="flex flex-wrap justify-center gap-1.5" aria-hidden data-testid="table-quiz-stars">
            {quiz.map((q) => (
              <StarMark key={q.id} className={cn("h-4 w-4 transition-all duration-300", answers[q.id] === q.answer ? "scale-125 text-brand-gold" : "text-muted-foreground/25")} />
            ))}
          </div>
          <p className="text-sm font-semibold text-muted-foreground" aria-live="polite" data-testid="table-quiz-count">
            <T params={{ n: right, total: quiz.length }}>{"{n} von {total} richtig"}</T>
          </p>
        </div>
        <ol className="mt-5 flex flex-col gap-4">
          {quiz.map((q, n) => {
            const chosen = answers[q.id];
            const correct = chosen === q.answer;
            return (
              <li
                key={q.id}
                data-testid={`quiz-${q.id}`}
                data-correct={correct ? "true" : chosen === undefined ? "" : "false"}
                className={cn("rounded-3xl border-2 bg-card p-4 shadow-sm transition-colors duration-300 sm:p-5", correct ? "border-success/50 bg-success-soft" : "border-transparent")}
              >
                <div className="flex items-start gap-3">
                  <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-bold shadow-sm transition-colors", correct ? "bg-success text-success-foreground" : "bg-primary text-primary-foreground")}>{n + 1}</span>
                  <p className="min-w-0 flex-1 pt-1 text-lg font-bold leading-relaxed">
                    <MixedText text={t(q.prompt)} />
                  </p>
                </div>
                <div dir="rtl" className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  {q.options.map((option, i) => {
                    const picked = chosen === i;
                    const good = picked && i === q.answer;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => answer(q, i)}
                        aria-pressed={picked}
                        data-testid={`quiz-${q.id}-option-${i}`}
                        className={cn(
                          "relative flex min-h-16 flex-1 items-center justify-center gap-2 rounded-2xl border-2 px-5 font-arabic text-2xl font-bold leading-[2.2] transition focus-ring sm:min-w-40",
                          !picked && "border-primary/20 bg-background hover:border-primary/60 hover:bg-primary-soft motion-safe:hover:-translate-y-1 hover:shadow-lift",
                          good && "border-success bg-success text-success-foreground shadow-lift motion-safe:animate-cheer",
                          picked && !good && "border-destructive bg-destructive/10 text-destructive motion-safe:animate-shake"
                        )}
                      >
                        <span lang="ar" dir="auto">{t(option)}</span>
                        {good && <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden />}
                        {picked && !good && <XCircle className="h-6 w-6 shrink-0" aria-hidden />}
                        {good && <AnswerStars />}
                      </button>
                    );
                  })}
                </div>
                {chosen !== undefined && (
                  <p dir="auto" role="status" className={cn("mt-3 flex animate-fade-in items-center justify-center gap-1.5 text-sm font-bold", correct ? "text-success" : "text-destructive")}>
                    {correct ? <CheckCircle2 className="h-4 w-4" aria-hidden /> : <XCircle className="h-4 w-4" aria-hidden />}
                    <T>{correct ? "Richtig!" : "Nicht ganz – schau noch einmal in die Tabelle und wähle neu."}</T>
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        {hydrated && (done || completedBefore) && (
          <div className="mt-5 flex animate-fade-in flex-col items-center gap-2 rounded-3xl border-2 border-success/40 bg-card p-5 text-center shadow-card">
            {done && (
              <p className="text-3xl font-bold text-success">
                <T>Ausgezeichnet!</T> 👏
              </p>
            )}
            <p className="inline-flex items-center gap-1 rounded-full bg-success px-3 py-1 text-sm font-semibold text-success-foreground shadow" data-testid="step-completed">
              <CheckCircle2 className="h-4 w-4" aria-hidden /> <T>Geschafft</T>
            </p>
          </div>
        )}
      </section>
      )}
    </div>
  );
}
