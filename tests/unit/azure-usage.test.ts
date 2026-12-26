// @vitest-environment node
import { beforeAll, beforeEach, describe, expect, it } from "vitest";

import { lookup } from "@/i18n/translate";
import { LOCALE_ORDER } from "@/lib/locale";

process.env.ALIF_DB_PATH = ":memory:";

const { getDb } = await import("@/lib/server/db");
const meter = await import("@/lib/server/azure-usage");

const today = () => new Date().toISOString().slice(0, 10);
const thisMonth = () => today().slice(0, 7);

beforeAll(() => {
  const db = getDb();
  for (const id of [1, 2]) db.prepare("INSERT OR IGNORE INTO users (id, email, name, created_at) VALUES (?, ?, ?, '2026-01-01')").run(id, `u${id}@example.com`, `User ${id}`);
});
beforeEach(() => {
  getDb().exec("DELETE FROM azure_usage;");
  delete process.env.AZURE_PRICE_STT_PER_HOUR;
  delete process.env.AZURE_PRICE_TTS_PER_MILLION;
});

describe("the Azure meter", () => {
  it("sums the requests per day, service and learner; a failed request only counts", () => {
    meter.recordAzureUse({ service: "stt", userId: 1, ok: true, audioMs: 1800 });
    meter.recordAzureUse({ service: "stt", userId: 1, ok: true, audioMs: 2200 });
    meter.recordAzureUse({ service: "stt", userId: 1, ok: false, audioMs: 5000 });
    meter.recordAzureUse({ service: "tts", userId: null, ok: true, chars: 120 });
    const rows = getDb().prepare("SELECT service, user_id, calls, failed, audio_ms, chars FROM azure_usage ORDER BY service").all();
    expect(rows).toEqual([
      { service: "stt", user_id: 1, calls: 2, failed: 1, audio_ms: 4000, chars: 0 },
      { service: "tts", user_id: 0, calls: 1, failed: 0, audio_ms: 0, chars: 120 },
    ]);
  });

  it("a month: totals, the estimated cost at the S0 prices and the average per logged-in learner", () => {
    // 1 hour of audio (1 $) by learner 1, half an hour by learner 2 (0.50 $), 100 000 characters without login (1.50 $).
    meter.recordAzureUse({ service: "stt", userId: 1, ok: true, audioMs: 3_600_000 });
    meter.recordAzureUse({ service: "stt", userId: 2, ok: true, audioMs: 1_800_000 });
    meter.recordAzureUse({ service: "tts", userId: null, ok: true, chars: 100_000 });
    meter.recordAzureUse({ service: "tts", userId: 2, ok: false });
    const month = meter.monthSummary(thisMonth());
    expect(month).toMatchObject({ sttCalls: 2, sttFailed: 0, audioMs: 5_400_000, ttsCalls: 1, ttsFailed: 1, chars: 100_000, learners: 2 });
    expect(month.cost).toBeCloseTo(3, 6);
    expect(month.perLearner).toBeCloseTo(0.75, 6);
    expect(meter.monthSummary("2020-01")).toMatchObject({ sttCalls: 0, cost: 0, learners: 0, perLearner: null });
  });

  it("the last 30 days and the learners who used the most, by cost", () => {
    meter.recordAzureUse({ service: "stt", userId: 1, ok: true, audioMs: 60_000 });
    meter.recordAzureUse({ service: "stt", userId: 2, ok: true, audioMs: 600_000 });
    meter.recordAzureUse({ service: "tts", userId: null, ok: true, chars: 10 });
    getDb().prepare("INSERT INTO azure_usage (day, service, user_id, calls, audio_ms) VALUES ('2020-01-05', 'stt', 1, 9, 9000)").run();
    const days = meter.dailyUsage(30);
    expect(days.map((d) => d.day)).toEqual([today()]);
    expect(days[0]).toMatchObject({ sttCalls: 2, audioMs: 660_000, chars: 10 });
    const users = meter.topUsers(thisMonth());
    expect(users.map((u) => [u.userId, u.name])).toEqual([[2, "User 2"], [1, "User 1"], [0, null]]);
    expect(meter.usageMonths()).toEqual([thisMonth(), "2020-01"]);
  });

  it("prices can be changed in the server environment", () => {
    process.env.AZURE_PRICE_STT_PER_HOUR = "2";
    process.env.AZURE_PRICE_TTS_PER_MILLION = "30";
    expect(meter.azurePrices()).toEqual({ sttPerHour: 2, ttsPerMillion: 30 });
    expect(meter.costOf({ audioMs: 1_800_000, chars: 500_000 })).toBeCloseTo(16, 6);
    process.env.AZURE_PRICE_STT_PER_HOUR = "nonsense";
    expect(meter.azurePrices().sttPerHour).toBe(1);
  });

  it("only valid months are used; anything else is the current month", () => {
    expect(meter.monthOrCurrent("2026-11")).toBe("2026-11");
    expect(meter.monthOrCurrent("2026-13")).toBe(thisMonth());
    expect(meter.monthOrCurrent("'; DROP TABLE users; --")).toBe(thisMonth());
    expect(meter.monthOrCurrent(undefined)).toBe(thisMonth());
  });

  it("dollar amounts: four decimals under one dollar, so a few cents still show", () => {
    expect(meter.formatUsd(0)).toBe("$0.00");
    expect(meter.formatUsd(0.0056)).toBe("$0.0056");
    expect(meter.formatUsd(1)).toBe("$1.00");
    expect(meter.formatUsd(15)).toBe("$15.00");
  });

  it("counts the spoken characters of an SSML request, not its tags", () => {
    const ssml = `<speak version="1.0" xml:lang="ar-SA"><voice name="ar-SA-ZariyahNeural"><prosody rate="-8%">بَيْتٌ<bookmark mark="tanwin-end"/> وَ &amp; x</prosody></voice></speak>`;
    expect(meter.billableChars(ssml)).toBe([..."بَيْتٌ وَ & x"].length);
  });

  it("a length that is not a number counts as nothing (and never throws)", () => {
    expect(() => meter.recordAzureUse({ service: "stt", userId: 1, ok: true, audioMs: Number.NaN })).not.toThrow();
    expect(getDb().prepare("SELECT calls, audio_ms FROM azure_usage").get()).toEqual({ calls: 1, audio_ms: 0 });
  });
});

describe("the texts of /admin/azure are translated", () => {
  it("the prices line with its placeholders, in every language", () => {
    const text = "Preise: {stt} pro Audiostunde (Aussprache-Bewertung), {tts} pro 1 Million Zeichen (Sprachausgabe).";
    for (const locale of LOCALE_ORDER.filter((l) => l !== "de")) {
      const translated = lookup(text, locale);
      expect(translated, locale).toBeDefined();
      expect(translated, locale).toContain("{stt}");
      expect(translated, locale).toContain("{tts}");
    }
  });
});
