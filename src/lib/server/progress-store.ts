import "server-only";

import { getDb, nowIso } from "./db";
import { allLessons, LEVELS, lessonKeyOf, stepInfo, type LessonInfo } from "./step-info";

export type LessonProgress = { passed: string[]; completedAt?: string; skipped?: string[]; introSeenAt?: string };
export type TrackName = "pronunciation" | "speaking";
export type ProgressState = Record<string, LessonProgress>;

const earliest = (a?: string, b?: string) => (a && b ? (a < b ? a : b) : (a ?? b));

/** Two records of the same page become one: nothing the learner did is lost. */
export function mergeLesson(a: LessonProgress | undefined, b: LessonProgress | undefined): LessonProgress {
  const out: LessonProgress = { passed: [...new Set([...(a?.passed ?? []), ...(b?.passed ?? [])])] };
  const completedAt = earliest(a?.completedAt, b?.completedAt);
  if (completedAt) out.completedAt = completedAt;
  const skipped = [...new Set([...(a?.skipped ?? []), ...(b?.skipped ?? [])])].filter((id) => !out.passed.includes(id));
  if (skipped.length) out.skipped = skipped;
  const intro = earliest(a?.introSeenAt, b?.introSeenAt);
  if (intro) out.introSeenAt = intro;
  return out;
}

export function isTrack(value: unknown): value is TrackName {
  return value === "pronunciation" || value === "speaking";
}

/** Anything from the browser, cleaned to a LessonProgress. */
export function cleanLesson(value: unknown): LessonProgress | null {
  if (!value || typeof value !== "object") return null;
  const v = value as Record<string, unknown>;
  const ids = (x: unknown) => (Array.isArray(x) ? x.filter((id): id is string => typeof id === "string" && id.length < 120).slice(0, 500) : []);
  const out: LessonProgress = { passed: ids(v.passed) };
  if (typeof v.completedAt === "string") out.completedAt = v.completedAt.slice(0, 40);
  const skipped = ids(v.skipped);
  if (skipped.length) out.skipped = skipped;
  if (typeof v.introSeenAt === "string") out.introSeenAt = v.introSeenAt.slice(0, 40);
  return out;
}

export function pullProgress(userId: number, track: TrackName): ProgressState {
  const rows = getDb().prepare("SELECT key, data FROM progress WHERE user_id = ? AND track = ?").all(userId, track) as Array<{ key: string; data: string }>;
  const state: ProgressState = {};
  for (const row of rows) {
    try {
      state[row.key] = JSON.parse(row.data) as LessonProgress;
    } catch {
      // A damaged row is skipped.
    }
  }
  return state;
}

/** 0–100 for the current attempt of a page. */
export function scoreOf(data: LessonProgress, total: number | undefined): number {
  if (data.completedAt) return 100;
  if (!total) return 0;
  return Math.round((Math.min(data.passed.length, total) / total) * 100);
}

const levelOf = (key: string) => key.split("/")[0] ?? "";

/** Stores what the browser has; returns the merged records of the pushed keys. */
export function pushProgress(userId: number, track: TrackName, entries: Record<string, unknown>): ProgressState {
  const db = getDb();
  const now = nowIso();
  const merged: ProgressState = {};
  const read = db.prepare("SELECT data FROM progress WHERE user_id = ? AND track = ? AND key = ?");
  const write = db.prepare(
    "INSERT INTO progress (user_id, track, key, data, updated_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(user_id, track, key) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at"
  );
  const result = db.prepare(
    `INSERT INTO step_results (user_id, track, key, level, total, passed_count, best_score, last_score, attempts, completed_at, first_at, updated_at)
     VALUES (@user, @track, @key, @level, @total, @passed, @score, @score, 1, @completed, @now, @now)
     ON CONFLICT(user_id, track, key) DO UPDATE SET total = excluded.total, passed_count = excluded.passed_count,
       best_score = MAX(best_score, excluded.last_score), last_score = excluded.last_score,
       completed_at = COALESCE(completed_at, excluded.completed_at), updated_at = excluded.updated_at`
  );
  db.transaction(() => {
    for (const [key, raw] of Object.entries(entries).slice(0, 2000)) {
      const incoming = cleanLesson(raw);
      if (!incoming || key.length > 160 || !/^[a-z0-9/_-]+$/.test(key)) continue;
      const stored = read.get(userId, track, key) as { data: string } | undefined;
      const data = mergeLesson(stored ? (JSON.parse(stored.data) as LessonProgress) : undefined, incoming);
      write.run(userId, track, key, JSON.stringify(data), now);
      merged[key] = data;
      const level = levelOf(key);
      if (level === "a0" || level === "a1" || level === "a2") {
        const total = stepInfo(key)?.total;
        result.run({ user: userId, track, key, level, total: total ?? null, passed: data.passed.length, score: scoreOf(data, total), completed: data.completedAt ?? null, now });
      }
    }
  })();
  return merged;
}

/** "Start again": the page's progress is cleared, the best score stays, the attempts go up. */
export function restartStep(userId: number, track: TrackName, key: string): void {
  const db = getDb();
  db.prepare("DELETE FROM progress WHERE user_id = ? AND track = ? AND key = ?").run(userId, track, key);
  db.prepare("UPDATE step_results SET attempts = attempts + 1, passed_count = 0, last_score = 0, completed_at = NULL, updated_at = ? WHERE user_id = ? AND track = ? AND key = ?").run(nowIso(), userId, track, key);
}

export function recordPosition(userId: number, path: string): void {
  if (!/^\/a[012](\/[a-z0-9-]+)*$/.test(path) || path.length > 160) return;
  getDb().prepare("UPDATE users SET last_path = ? WHERE id = ?").run(path, userId);
}

export type ResultRow = { track: string; key: string; level: string; total: number | null; passed_count: number; best_score: number; last_score: number; attempts: number; completed_at: string | null; updated_at: string };

export function resultsOf(userId: number): ResultRow[] {
  return getDb().prepare("SELECT track, key, level, total, passed_count, best_score, last_score, attempts, completed_at, updated_at FROM step_results WHERE user_id = ? ORDER BY key").all(userId) as ResultRow[];
}

export type LessonResult = {
  key: string;
  level: string;
  info?: LessonInfo;
  totalSteps: number;
  startedSteps: number;
  completedSteps: number;
  /** The lesson's score: the average of the best scores of ALL its exercise pages (a page not started counts 0). */
  score: number;
  /** Exercise pages started again with "Neu starten" (all pages together). */
  restarts: number;
  completed: boolean;
  /** The pages worked on, best result of each (a page done in both programmes counts once). */
  rows: ResultRow[];
};

/** The results grouped by lesson. A0 has no lessons with pages: each of its records stands for itself. */
export function lessonResults(rows: ResultRow[]): LessonResult[] {
  const byKey = new Map<string, ResultRow & { restarts: number }>();
  for (const row of rows) {
    const old = byKey.get(row.key);
    const restarts = row.attempts - 1 + (old?.restarts ?? 0);
    if (!old || row.best_score > old.best_score || (row.completed_at && !old.completed_at)) byKey.set(row.key, { ...row, completed_at: row.completed_at ?? old?.completed_at ?? null, restarts });
    else old.restarts = restarts;
  }
  const groups = new Map<string, Array<ResultRow & { restarts: number }>>();
  for (const row of byKey.values()) {
    const info = stepInfo(row.key);
    const key = info ? lessonKeyOf(row.key) : row.key;
    groups.set(key, [...(groups.get(key) ?? []), row]);
  }
  return [...groups.entries()].map(([key, own]) => {
    const info = allLessons().get(key);
    const total = info?.steps.length ?? 1;
    const completedSteps = own.filter((row) => row.completed_at).length;
    return {
      key,
      level: own[0]!.level,
      info,
      totalSteps: total,
      startedSteps: own.length,
      completedSteps,
      score: Math.round(own.reduce((sum, row) => sum + row.best_score, 0) / total),
      restarts: own.reduce((sum, row) => sum + row.restarts, 0),
      completed: completedSteps >= total,
      rows: own,
    };
  });
}

export type LevelSummary = { level: string; started: number; completed: number; averageBest: number };

/** Per level: lessons started, lessons completed, and the average score of the started lessons. */
export function summarize(rows: ResultRow[]): LevelSummary[] {
  const lessons = lessonResults(rows);
  return LEVELS.map((entry) => entry.id).map((level) => {
    const own = lessons.filter((lesson) => lesson.level === level);
    return { level, started: own.length, completed: own.filter((lesson) => lesson.completed).length, averageBest: own.length ? Math.round(own.reduce((sum, lesson) => sum + lesson.score, 0) / own.length) : 0 };
  });
}
