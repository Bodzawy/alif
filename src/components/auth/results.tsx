import Link from "next/link";

import { T } from "@/i18n/use-locale";
import { LEVELS, stepInfo, stepsInLevel } from "@/lib/server/step-info";
import type { LevelSummary, ResultRow } from "@/lib/server/progress-store";

import { RestartButton } from "./restart-button";

const TRACK_NAME = { pronunciation: "Advanced", speaking: "Beginner" } as const;

export function LevelCards({ summary }: { summary: LevelSummary[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3" data-testid="level-cards">
      {LEVELS.map((level) => {
        const s = summary.find((item) => item.level === level.id);
        const total = level.id === "a0" ? undefined : stepsInLevel(level.id);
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
              {total ? ` / ${total}` : ""} <T>Übungen abgeschlossen</T>
              {s && s.started > s.completed ? <span className="text-muted-foreground"> · {s.started - s.completed} <T>begonnen</T></span> : null}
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

/** Every exercise page the learner has worked on: best score, last score, attempts. `restart`: the learner's own profile. */
export function ResultsTable({ rows, restart = false }: { rows: ResultRow[]; restart?: boolean }) {
  if (!rows.length) {
    return (
      <p className="rounded-2xl bg-muted px-4 py-6 text-center text-muted-foreground">
        <T>Noch keine Übung begonnen.</T>
      </p>
    );
  }
  return (
    <div className="space-y-8">
      {LEVELS.map((level) => {
        const own = rows.filter((row) => row.level === level.id);
        if (!own.length) return null;
        return (
          <section key={level.id}>
            <h3 className="mb-3 text-lg font-bold">
              {level.name} · <T>{level.title}</T>
            </h3>
            <div className="overflow-x-auto rounded-3xl border bg-card">
              <table className="w-full min-w-[40rem] text-left text-sm">
                <thead className="border-b bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3"><T>Übung</T></th>
                    <th className="px-4 py-3"><T>Beste Punktzahl</T></th>
                    <th className="px-4 py-3"><T>Letzte</T></th>
                    <th className="px-4 py-3"><T>Versuche</T></th>
                    <th className="px-4 py-3"><T>Stand</T></th>
                    {restart && <th className="px-4 py-3" />}
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {own.map((row) => {
                    const info = stepInfo(row.key);
                    return (
                      <tr key={`${row.track}/${row.key}`}>
                        <td className="px-4 py-3">
                          {info ? (
                            <>
                              <Link href={info.href} className="font-semibold text-primary hover:underline">
                                <T>{info.stepTitle}</T>
                              </Link>
                              <span className="block text-xs text-muted-foreground">
                                <T params={{ n: info.unitNumber }}>{"Lektion {n}"}</T> · <T>{info.lessonLabel}</T>
                              </span>
                            </>
                          ) : (
                            <span dir="ltr">{row.key}</span>
                          )}
                          <span className="text-xs text-muted-foreground">{TRACK_NAME[row.track as keyof typeof TRACK_NAME]}</span>
                        </td>
                        <td className="px-4 py-3"><Bar value={row.best_score} /></td>
                        <td className="px-4 py-3 tabular-nums">{row.last_score} %</td>
                        <td className="px-4 py-3 tabular-nums">{row.attempts}</td>
                        <td className="px-4 py-3">{row.completed_at ? <span className="font-semibold text-success">✓ <T>fertig</T></span> : <span className="text-muted-foreground"><T>begonnen</T></span>}</td>
                        {restart && (
                          <td className="px-4 py-3 text-right">
                            {info && <RestartButton track={row.track as "pronunciation" | "speaking"} stepKey={row.key} href={info.href} />}
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}
    </div>
  );
}
