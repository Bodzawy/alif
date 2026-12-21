import "server-only";

import { redirect } from "next/navigation";

import { currentUser, toUser, type User } from "./auth";
import { getDb } from "./db";

/** The logged-in administrator; anybody else is sent away. */
export async function requireAdmin(): Promise<User> {
  const user = await currentUser();
  if (!user) redirect("/login?next=/admin");
  if (user.role !== "admin") redirect("/");
  return user;
}

export type LearnerFilter = { q?: string; country?: string; level?: string };

export type LearnerRow = User & { done: Record<"a0" | "a1" | "a2", number>; average: number; started: number };

type Raw = Parameters<typeof toUser>[0] & { a0_done: number; a1_done: number; a2_done: number; average: number | null; started: number };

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
  const rows = getDb()
    .prepare(
      `SELECT u.*,
        (SELECT COUNT(DISTINCT key) FROM step_results r WHERE r.user_id = u.id AND r.level = 'a0' AND r.completed_at IS NOT NULL) AS a0_done,
        (SELECT COUNT(DISTINCT key) FROM step_results r WHERE r.user_id = u.id AND r.level = 'a1' AND r.completed_at IS NOT NULL) AS a1_done,
        (SELECT COUNT(DISTINCT key) FROM step_results r WHERE r.user_id = u.id AND r.level = 'a2' AND r.completed_at IS NOT NULL) AS a2_done,
        (SELECT ROUND(AVG(best_score)) FROM step_results r WHERE r.user_id = u.id) AS average,
        (SELECT COUNT(DISTINCT key) FROM step_results r WHERE r.user_id = u.id) AS started
       FROM users u ${where.length ? `WHERE ${where.join(" AND ")}` : ""}
       ORDER BY COALESCE(u.last_seen_at, u.created_at) DESC LIMIT 1000`
    )
    .all(...params) as Raw[];
  return rows.map((row) => ({ ...toUser(row), done: { a0: row.a0_done, a1: row.a1_done, a2: row.a2_done }, average: row.average ?? 0, started: row.started }));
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
