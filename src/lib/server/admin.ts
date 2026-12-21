import "server-only";

import { redirect } from "next/navigation";

import { currentUser, toUser, type User } from "./auth";
import { getDb } from "./db";
import { lessonResults, type ResultRow } from "./progress-store";

/** The logged-in administrator; anybody else is sent away. */
export async function requireAdmin(): Promise<User> {
  const user = await currentUser();
  if (!user) redirect("/login?next=/admin");
  if (user.role !== "admin") redirect("/");
  return user;
}

export type LearnerFilter = { q?: string; country?: string; level?: string };

export type LearnerRow = User & { done: Record<"a0" | "a1" | "a2", number>; average: number; started: number };

type Raw = Parameters<typeof toUser>[0];

/** The learners (filtered); per level the lessons completed, over all levels the average lesson score. */
export function listLearners(filter: LearnerFilter): LearnerRow[] {
  const where: string[] = [];
  const params: Array<string | number> = [];
  if (filter.q) {
    where.push("(u.name LIKE ? OR u.email LIKE ?)");
    params.push(`%${filter.q}%`, `%${filter.q}%`);
  }
  if (filter.country) {
    where.push("u.country = ?");
    params.push(filter.country);
  }
  if (filter.level === "a0" || filter.level === "a1" || filter.level === "a2") {
    where.push("EXISTS (SELECT 1 FROM step_results r WHERE r.user_id = u.id AND r.level = ?)");
    params.push(filter.level);
  }
  const db = getDb();
  const users = db
    .prepare(`SELECT u.* FROM users u ${where.length ? `WHERE ${where.join(" AND ")}` : ""} ORDER BY COALESCE(u.last_seen_at, u.created_at) DESC LIMIT 1000`)
    .all(...params) as Raw[];
  const results = new Map<number, ResultRow[]>();
  for (const row of db.prepare("SELECT user_id, track, key, level, total, passed_count, best_score, last_score, attempts, completed_at, updated_at FROM step_results").all() as Array<ResultRow & { user_id: number }>) {
    results.set(row.user_id, [...(results.get(row.user_id) ?? []), row]);
  }
  return users.map((row) => {
    const lessons = lessonResults(results.get(row.id) ?? []);
    const doneIn = (level: string) => lessons.filter((lesson) => lesson.level === level && lesson.completed).length;
    return {
      ...toUser(row),
      done: { a0: doneIn("a0"), a1: doneIn("a1"), a2: doneIn("a2") },
      average: lessons.length ? Math.round(lessons.reduce((sum, lesson) => sum + lesson.score, 0) / lessons.length) : 0,
      started: lessons.length,
    };
  });
}

export function learnerById(id: number): User | undefined {
  const row = getDb().prepare("SELECT * FROM users WHERE id = ?").get(id) as Parameters<typeof toUser>[0] | undefined;
  return row ? toUser(row) : undefined;
}

export function overview() {
  const db = getDb();
  const week = new Date(Date.now() - 7 * 86400_000).toISOString();
  const one = (sql: string, ...args: string[]) => (db.prepare(sql).get(...args) as { n: number }).n;
  return {
    total: one("SELECT COUNT(*) AS n FROM users"),
    newThisWeek: one("SELECT COUNT(*) AS n FROM users WHERE created_at >= ?", week),
    activeThisWeek: one("SELECT COUNT(*) AS n FROM users WHERE last_seen_at >= ?", week),
    countries: db.prepare("SELECT country, COUNT(*) AS n FROM users WHERE country IS NOT NULL GROUP BY country ORDER BY n DESC").all() as Array<{ country: string; n: number }>,
  };
}
