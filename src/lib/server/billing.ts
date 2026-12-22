import "server-only";

import { ACCESS_MONTHS, FREE_LETTERS, FREE_LIMITS, PAID_DAILY_LIMIT, isPaidLevel, type PaidLevel } from "@/lib/billing";

import type { User } from "./auth";
import { getDb, nowIso } from "./db";

/** The payment wall is switched on with ALIF_PAYWALL=1 (server environment); off, everything is open (development, tests). */
export const paywallOn = () => process.env.ALIF_PAYWALL === "1";

const nowSeconds = () => Math.floor(Date.now() / 1000);

export type Purchase = { id: number; level: string; amountCents: number; source: string; startsAt: number; expiresAt: number; note: string | null; createdAt: string };

type PurchaseRow = { id: number; level: string; amount_cents: number; source: string; starts_at: number; expires_at: number; note: string | null; created_at: string };

const toPurchase = (row: PurchaseRow): Purchase => ({ id: row.id, level: row.level, amountCents: row.amount_cents, source: row.source, startsAt: row.starts_at, expiresAt: row.expires_at, note: row.note, createdAt: row.created_at });

export function purchasesOf(userId: number): Purchase[] {
  return (getDb().prepare("SELECT id, level, amount_cents, source, starts_at, expires_at, note, created_at FROM purchases WHERE user_id = ? ORDER BY id DESC").all(userId) as PurchaseRow[]).map(toPurchase);
}

/** Until when each level is open for this learner (seconds since 1970), only levels still open. A later purchase starts when the one before ends, so the end of the last counts. */
export function openLevels(userId: number): Partial<Record<PaidLevel, number>> {
  const rows = getDb().prepare("SELECT level, MAX(expires_at) AS until FROM purchases WHERE user_id = ? AND expires_at > ? GROUP BY level HAVING MIN(starts_at) <= ?").all(userId, nowSeconds(), nowSeconds()) as Array<{ level: string; until: number }>;
  const out: Partial<Record<PaidLevel, number>> = {};
  for (const row of rows) if (isPaidLevel(row.level)) out[row.level] = row.until;
  return out;
}

function addMonths(fromSeconds: number, months: number): number {
  const date = new Date(fromSeconds * 1000);
  date.setUTCMonth(date.getUTCMonth() + months);
  return Math.floor(date.getTime() / 1000);
}

/**
 * Opens a level for ACCESS_MONTHS months (a payment, or the administrator's gift). Buying again while the level is still open
 * adds the months after the current end. A Stripe payment is recorded once (its session id is unique): repeated notices change nothing.
 */
export function grantLevel(userId: number, level: PaidLevel, options: { source: "stripe" | "admin"; amountCents?: number; stripeSessionId?: string; months?: number; note?: string }): boolean {
  const db = getDb();
  if (options.stripeSessionId && db.prepare("SELECT 1 FROM purchases WHERE stripe_session_id = ?").get(options.stripeSessionId)) return false;
  const now = nowSeconds();
  const current = openLevels(userId)[level];
  const startsAt = current && current > now ? current : now;
  db.prepare("INSERT INTO purchases (user_id, level, amount_cents, source, stripe_session_id, starts_at, expires_at, note, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)").run(
    userId, level, options.amountCents ?? 0, options.source, options.stripeSessionId ?? null, startsAt, addMonths(startsAt, options.months ?? ACCESS_MONTHS), options.note ?? null, nowIso()
  );
  return true;
}

export type Area = { level: "a0-letter"; letter: string } | { level: "a0" } | { level: "a1" } | { level: "a2" };

/** May this learner open this part of the course? Without the paywall everything is open. */
export function canOpen(user: User | null, area: Area): boolean {
  if (!paywallOn()) return true;
  if (!user) return false;
  if (user.role === "admin") return true;
  if (area.level === "a0-letter" && FREE_LETTERS.includes(area.letter)) return true;
  const open = openLevels(user.id);
  if (area.level === "a2") return false;
  return Boolean(open[area.level === "a1" ? "a1" : "a0"]);
}

// ---------- use of the paid speech services ----------

export type UsageKind = "speech" | "tts";
export type UsageResult = { allowed: true } | { allowed: false; reason: "free_limit" | "daily_limit" };

const limitFromEnv = (name: string, fallback: number) => {
  const value = Number(process.env[name]);
  return Number.isFinite(value) && value >= 0 && process.env[name] ? value : fallback;
};

/** Counts one use; refuses it when the learner is over the limit (free accounts: for good; paying ones: per day). */
export function consumeUsage(user: User, kind: UsageKind): UsageResult {
  if (!paywallOn() || user.role === "admin") return { allowed: true };
  const db = getDb();
  const day = new Date().toISOString().slice(0, 10);
  const paying = Object.keys(openLevels(user.id)).length > 0;
  if (paying) {
    const today = (db.prepare("SELECT COALESCE(SUM(count), 0) AS n FROM usage WHERE user_id = ? AND day = ?").get(user.id, day) as { n: number }).n;
    if (today >= limitFromEnv("PAID_DAILY_LIMIT", PAID_DAILY_LIMIT)) return { allowed: false, reason: "daily_limit" };
  } else {
    const total = (db.prepare("SELECT COALESCE(SUM(count), 0) AS n FROM usage WHERE user_id = ? AND kind = ?").get(user.id, kind) as { n: number }).n;
    if (total >= limitFromEnv(kind === "speech" ? "FREE_LIMIT_SPEECH" : "FREE_LIMIT_TTS", FREE_LIMITS[kind])) return { allowed: false, reason: "free_limit" };
  }
  db.prepare("INSERT INTO usage (user_id, day, kind, count) VALUES (?, ?, ?, 1) ON CONFLICT(user_id, day, kind) DO UPDATE SET count = count + 1").run(user.id, day, kind);
  return { allowed: true };
}

export function usageOf(userId: number): { speech: number; tts: number } {
  const rows = getDb().prepare("SELECT kind, SUM(count) AS n FROM usage WHERE user_id = ? GROUP BY kind").all(userId) as Array<{ kind: string; n: number }>;
  return { speech: rows.find((r) => r.kind === "speech")?.n ?? 0, tts: rows.find((r) => r.kind === "tts")?.n ?? 0 };
}

export function freeLimits() {
  return { speech: limitFromEnv("FREE_LIMIT_SPEECH", FREE_LIMITS.speech), tts: limitFromEnv("FREE_LIMIT_TTS", FREE_LIMITS.tts) };
}
