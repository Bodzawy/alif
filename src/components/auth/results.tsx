import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { T } from "@/i18n/use-locale";
import { lessonResults, type LessonResult, type LevelSummary, type ResultRow } from "@/lib/server/progress-store";
import { LEVELS, lessonsInLevel, stepInfo } from "@/lib/server/step-info";

import { RestartButton } from "./restart-button";

const TRACK_NAME = { pronunciation: "Advanced", speaking: "Beginner" } as const;

export function LevelCards({ summary }: { summary: LevelSummary[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3" data-testid="level-cards">
      {LEVELS.map((level) => {
        const s = summary.find((item) => item.level === level.id);
        const total = level.id === "a0" ? undefined : lessonsInLevel(level.id);
        const percent = total ? Math.min(100, Math.round(((s?.completed ?? 0) / total) * 100)) : undefined;
        return (
          <div key={level.id} className="rounded-3xl border bg-card p-5 shadow-sm" data-testid={`level-${level.id}`}>
            <p className="text-sm font-semibold text-muted-foreground">{level.name}</p>
            <p className="mt-1 text-3xl font-bold text-primary">{s?.started ? `${s.averageBest} %` : "–"}</p>
            <p className="text-xs text-muted-foreground">
              <T>durchschnittliche Punktzahl</T>
            </p>
            {percent !== undefined && (
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted" aria-hidden>
                <div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
              </div>
            )}
            <p className="mt-2 text-sm">
              {s?.completed ?? 0}
              {total ? ` / ${total}` : ""} <T>{level.id === "a0" ? "Übungen abgeschlossen" : "Lektionen abgeschlossen"}</T>
              {s && s.started > s.completed ? (
                <span className="text-muted-foreground">
                  {" "}
                  · {s.started - s.completed} <T>begonnen</T>
                </span>
              ) : null}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function Bar({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-2 w-20 overflow-hidden rounded-full bg-muted" aria-hidden>
        <div className="h-full rounded-full bg-primary" style={{ width: `${value}%` }} />
      </div>
      <span className="w-10 text-right tabular-nums">{value} %</span>
    </div>
  );
}

function StepRows({ rows, restart }: { rows: ResultRow[]; restart: boolean }) {
  return (
    <table className="w-full min-w-[36rem] text-left text-sm">
      <thead className="border-b bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
        <tr>
          <th className="px-4 py-2"><T>Übung</T></th>
          <th className="px-4 py-2"><T>Beste Punktzahl</T></th>
          <th className="px-4 py-2"><T>Letzte</T></th>
          <th className="px-4 py-2"><T>Versuche</T></th>
          <th className="px-4 py-2"><T>Stand</T></th>
          {restart && <th className="px-4 py-2" />}
        </tr>
      </thead>
      <tbody className="divide-y">
        {rows.map((row) => {
          const info = stepInfo(row.key);
          return (
            <tr key={`${row.track}/${row.key}`}>
              <td className="px-4 py-2.5">
                {info ? (
                  <Link href={info.href} className="font-semibold text-primary hover:underline">
                    <T>{info.stepTitle}</T>
                  </Link>
                ) : (
                  <span dir="ltr">{row.key}</span>
                )}{" "}
                <span className="text-xs text-muted-foreground">{TRACK_NAME[row.track as keyof typeof TRACK_NAME]}</span>
              </td>
              <td className="px-4 py-2.5"><Bar value={row.best_score} /></td>
              <td className="px-4 py-2.5 tabular-nums">{row.last_score} %</td>
              <td className="px-4 py-2.5 tabular-nums">{row.attempts}</td>
              <td className="px-4 py-2.5">{row.completed_at ? <span className="font-semibold text-success">✓ <T>fertig</T></span> : <span className="text-muted-foreground"><T>begonnen</T></span>}</td>
              {restart && <td className="px-4 py-2.5 text-right">{info && <RestartButton track={row.track as "pronunciation" | "speaking"} stepKey={row.key} href={info.href} />}</td>}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function LessonCard({ lesson, restart }: { lesson: LessonResult; restart: boolean }) {
  const title = lesson.info ? (
    <>
      <T params={{ n: lesson.info.unitNumber }}>{"Lektion {n}"}</T> · <T>{lesson.info.lessonLabel}</T>
    </>
  ) : (
    <span dir="ltr">{lesson.key}</span>
  );
  return (
    <details className="group overflow-hidden rounded-3xl border bg-card" data-testid={`lesson-${lesson.key}`}>
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4 sm:px-5 [&::-webkit-details-marker]:hidden">
        <div className="min-w-0 flex-1">
          <p className="font-bold">{title}</p>
          {lesson.info && lesson.info.unitTitle !== lesson.info.lessonLabel && (
            <p className="text-xs text-muted-foreground">
              <T>{lesson.info.unitTitle}</T>
            </p>
          )}
        </div>
        <div className="flex items-center gap-2" title="Punktzahl der Lektion">
          <div className="h-2.5 w-28 overflow-hidden rounded-full bg-muted" aria-hidden>
            <div className="h-full rounded-full bg-primary" style={{ width: `${lesson.score}%` }} />
          </div>
          <span className="w-12 text-right text-lg font-bold tabular-nums text-primary">{lesson.score} %</span>
        </div>
        <p className="text-sm tabular-nums text-muted-foreground">
          <T params={{ done: lesson.completedSteps, total: lesson.totalSteps }}>{"{done} von {total} Übungen"}</T>
          {lesson.restarts > 0 && (
            <>
              {" · "}
              {lesson.restarts} <T>Wiederholungen</T>
            </>
          )}
        </p>
        {lesson.completed ? <span className="font-semibold text-success">✓ <T>fertig</T></span> : null}
        <ChevronDown className="h-4 w-4 transition group-open:rotate-180" aria-hidden />
      </summary>
      <div className="overflow-x-auto border-t">
        <StepRows rows={lesson.rows} restart={restart} />
      </div>
    </details>
  );
}

/** The lessons the learner has worked on – each with its score and, opened, the exercise pages. `restart`: the learner's own profile. */
export function ResultsTable({ rows, restart = false }: { rows: ResultRow[]; restart?: boolean }) {
  const lessons = lessonResults(rows);
  if (!lessons.length) {
    return (
      <p className="rounded-2xl bg-muted px-4 py-6 text-center text-muted-foreground">
        <T>Noch keine Übung begonnen.</T>
      </p>
    );
  }
  return (
    <div className="space-y-8">
      {LEVELS.map((level) => {
        const own = lessons.filter((lesson) => lesson.level === level.id);
        if (!own.length) return null;
        return (
          <section key={level.id}>
            <h3 className="mb-3 text-lg font-bold">
              {level.name} · <T>{level.title}</T>
            </h3>
            <div className="space-y-3">
              {own.map((lesson) => (
                <LessonCard key={lesson.key} lesson={lesson} restart={restart} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
