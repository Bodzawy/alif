import "server-only";

import { currentUser } from "./auth";
import { getDb } from "./db";

// The Azure meter: what the Alif site sends to Azure Speech, summed per day, service and learner
// (table azure_usage; user 0 = nobody logged in). Pronunciation checking ("stt") is billed by the
// length of the audio, speech output ("tts") by the characters spoken. Shown in /admin/azure.
// Only this site is counted: the old Masaar platform and local scripts use the same Azure key.

export type AzureService = "stt" | "tts";

/** The logged-in learner's id, or null (no account, or outside a request). */
export async function meterUserId(): Promise<number | null> {
  try {
    return (await currentUser())?.id ?? null;
  } catch {
    return null;
  }
}

/**
 * Adds one Azure request to the meter. A failed request is only counted (Azure did not do the work);
 * a successful one also adds its audio length or characters. Never throws: the meter must not stop a lesson.
 */
export function recordAzureUse(use: { service: AzureService; userId: number | null; ok: boolean; audioMs?: number; chars?: number }): void {
  try {
    const amount = (n: number | undefined) => (use.ok && n !== undefined && Number.isFinite(n) && n > 0 ? Math.round(n) : 0);
    const audioMs = amount(use.audioMs);
    const chars = amount(use.chars);
    getDb()
      .prepare(
        `INSERT INTO azure_usage (day, service, user_id, calls, failed, audio_ms, chars) VALUES (?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(day, service, user_id) DO UPDATE SET calls = calls + excluded.calls, failed = failed + excluded.failed,
           audio_ms = audio_ms + excluded.audio_ms, chars = chars + excluded.chars`
      )
      .run(new Date().toISOString().slice(0, 10), use.service, use.userId ?? 0, use.ok ? 1 : 0, use.ok ? 0 : 1, audioMs, chars);
  } catch (error) {
    console.error("AZURE USAGE: could not record a request.", error);
  }
}

const ENTITIES: Record<string, string> = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&apos;": "'" };

/** The characters Azure bills for an SSML request: the spoken text, without the tags. */
export function billableChars(ssml: string): number {
  const text = ssml
    .replace(/<[^>]*>/g, " ")
    .replace(/&(?:amp|lt|gt|quot|apos);/g, (entity) => ENTITIES[entity] ?? entity)
    .replace(/\s+/g, " ")
    .trim();
  return [...text].length;
}

// ---------- prices and the figures for /admin/azure ----------

export type AzurePrices = { sttPerHour: number; ttsPerMillion: number };

const priceFromEnv = (name: string, fallback: number) => {
  const value = Number(process.env[name]);
  return process.env[name] && Number.isFinite(value) && value >= 0 ? value : fallback;
};

/** Azure Speech S0 in Germany West Central (USD): 1 $ per audio hour of speech to text (pronunciation assessment included), 15 $ per million characters of neural speech output. Changeable in the server environment. */
export function azurePrices(): AzurePrices {
  return { sttPerHour: priceFromEnv("AZURE_PRICE_STT_PER_HOUR", 1), ttsPerMillion: priceFromEnv("AZURE_PRICE_TTS_PER_MILLION", 15) };
}

export type UsageSums = { sttCalls: number; sttFailed: number; audioMs: number; ttsCalls: number; ttsFailed: number; chars: number };
export type CostedSums = UsageSums & { cost: number };

/** US dollars, as Azure bills: sums under 1 $ with four decimals, so a few cents still show. */
export const formatUsd = (amount: number) => `$${amount > 0 && amount < 1 ? amount.toFixed(4) : amount.toFixed(2)}`;

export function costOf(sums: Pick<UsageSums, "audioMs" | "chars">, prices: AzurePrices = azurePrices()): number {
  return (sums.audioMs / 3_600_000) * prices.sttPerHour + (sums.chars / 1_000_000) * prices.ttsPerMillion;
}

const SUMS = `
  COALESCE(SUM(CASE WHEN service = 'stt' THEN calls END), 0) AS sttCalls,
  COALESCE(SUM(CASE WHEN service = 'stt' THEN failed END), 0) AS sttFailed,
  COALESCE(SUM(audio_ms), 0) AS audioMs,
  COALESCE(SUM(CASE WHEN service = 'tts' THEN calls END), 0) AS ttsCalls,
  COALESCE(SUM(CASE WHEN service = 'tts' THEN failed END), 0) AS ttsFailed,
  COALESCE(SUM(chars), 0) AS chars`;

const withCost = <T extends UsageSums>(row: T, prices: AzurePrices): T & { cost: number } => ({ ...row, cost: costOf(row, prices) });

const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

/** "2026-12" for a valid month, otherwise the current month (UTC, as the days are stored). */
export function monthOrCurrent(month: string | undefined): string {
  return month && MONTH.test(month) ? month : new Date().toISOString().slice(0, 7);
}

/** One month: the sums, the estimated cost and the average cost per logged-in learner who used Azure. */
export function monthSummary(month: string, prices: AzurePrices = azurePrices()): CostedSums & { learners: number; perLearner: number | null } {
  const db = getDb();
  const all = db.prepare(`SELECT ${SUMS} FROM azure_usage WHERE substr(day, 1, 7) = ?`).get(month) as UsageSums;
  const known = db.prepare(`SELECT COUNT(DISTINCT user_id) AS learners, COALESCE(SUM(audio_ms), 0) AS audioMs, COALESCE(SUM(chars), 0) AS chars FROM azure_usage WHERE substr(day, 1, 7) = ? AND user_id > 0`).get(month) as {
    learners: number;
    audioMs: number;
    chars: number;
  };
  return { ...withCost(all, prices), learners: known.learners, perLearner: known.learners ? costOf(known, prices) / known.learners : null };
}

/** The last `days` days that had any Azure request, newest first. */
export function dailyUsage(days = 30, prices: AzurePrices = azurePrices()): Array<CostedSums & { day: string }> {
  const since = new Date(Date.now() - (days - 1) * 86_400_000).toISOString().slice(0, 10);
  const rows = getDb().prepare(`SELECT day, ${SUMS} FROM azure_usage WHERE day >= ? GROUP BY day ORDER BY day DESC`).all(since) as Array<UsageSums & { day: string }>;
  return rows.map((row) => withCost(row, prices));
}

/** The learners who used the most in a month, by estimated cost (user 0 = nobody logged in; name null = account deleted). */
export function topUsers(month: string, limit = 20, prices: AzurePrices = azurePrices()): Array<CostedSums & { userId: number; name: string | null; email: string | null }> {
  const rows = getDb()
    // users has no column of the same name as azure_usage's counters, so SUMS needs no table prefix.
    .prepare(`SELECT a.user_id AS userId, u.name AS name, u.email AS email, ${SUMS}
              FROM azure_usage a LEFT JOIN users u ON u.id = a.user_id WHERE substr(a.day, 1, 7) = ? GROUP BY a.user_id`)
    .all(month) as Array<UsageSums & { userId: number; name: string | null; email: string | null }>;
  return rows
    .map((row) => withCost(row, prices))
    .sort((a, b) => b.cost - a.cost || b.sttCalls + b.ttsCalls - (a.sttCalls + a.ttsCalls))
    .slice(0, limit);
}

/** The months with Azure use, newest first; the current month is always there. */
export function usageMonths(): string[] {
  const rows = getDb().prepare("SELECT DISTINCT substr(day, 1, 7) AS month FROM azure_usage").all() as Array<{ month: string }>;
  return [...new Set([monthOrCurrent(undefined), ...rows.map((row) => row.month)])].sort().reverse();
}
