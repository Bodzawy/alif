import { beforeAll, beforeEach, describe, expect, it } from "vitest";

process.env.ALIF_DB_PATH = ":memory:";
process.env.ALIF_PAYWALL = "1";

const { getDb } = await import("@/lib/server/db");
const billing = await import("@/lib/server/billing");

type U = import("@/lib/server/auth").User;
const user = (id: number, role: "user" | "admin" = "user"): U => ({ id, email: `u${id}@example.com`, name: "U", phone: null, age: null, gender: null, country: null, role, emailVerified: true, plan: "free", planExpiresAt: null, createdAt: "", lastLoginAt: null, lastSeenAt: null, lastPath: null });

beforeAll(() => {
  const db = getDb();
  for (const id of [1, 2, 3]) db.prepare("INSERT INTO users (id, email, name, created_at) VALUES (?, ?, 'U', '2026-01-01')").run(id, `u${id}@example.com`);
});
beforeEach(() => {
  getDb().exec("DELETE FROM purchases; DELETE FROM usage;");
  delete process.env.FREE_LIMIT_SPEECH;
  delete process.env.PAID_DAILY_LIMIT;
});

describe("what is open", () => {
  it("the letters Alif and Ba are free; everything else needs the level", () => {
    const u = user(1);
    expect(billing.canOpen(u, { level: "a0-letter", letter: "alif" })).toBe(true);
    expect(billing.canOpen(u, { level: "a0-letter", letter: "baa" })).toBe(true);
    expect(billing.canOpen(u, { level: "a0-letter", letter: "taa" })).toBe(false);
    expect(billing.canOpen(u, { level: "a0" })).toBe(false);
    expect(billing.canOpen(u, { level: "a1" })).toBe(false);
    expect(billing.canOpen(null, { level: "a0-letter", letter: "alif" })).toBe(false);
  });
  it("a paid level opens only that level; an administrator everything", () => {
    billing.grantLevel(1, "a0", { source: "admin" });
    expect(billing.canOpen(user(1), { level: "a0" })).toBe(true);
    expect(billing.canOpen(user(1), { level: "a0-letter", letter: "taa" })).toBe(true);
    expect(billing.canOpen(user(1), { level: "a1" })).toBe(false);
    expect(billing.canOpen(user(2, "admin"), { level: "a1" })).toBe(true);
  });
});

describe("purchases", () => {
  it("open a level for two months; buying again adds two more after the end", () => {
    billing.grantLevel(1, "a1", { source: "stripe", stripeSessionId: "cs_1", amountCents: 4000 });
    const first = billing.openLevels(1).a1!;
    const days = (first - Math.floor(Date.now() / 1000)) / 86400;
    expect(days).toBeGreaterThan(58);
    expect(days).toBeLessThan(63);
    billing.grantLevel(1, "a1", { source: "stripe", stripeSessionId: "cs_2", amountCents: 4000 });
    expect((billing.openLevels(1).a1! - first) / 86400).toBeGreaterThan(58);
  });
  it("the same Stripe payment counts once", () => {
    expect(billing.grantLevel(1, "a0", { source: "stripe", stripeSessionId: "cs_same" })).toBe(true);
    expect(billing.grantLevel(1, "a0", { source: "stripe", stripeSessionId: "cs_same" })).toBe(false);
    expect(billing.purchasesOf(1)).toHaveLength(1);
  });
});

describe("the free limit", () => {
  it("a free account may evaluate FREE_LIMIT_SPEECH words, then is refused for good", () => {
    process.env.FREE_LIMIT_SPEECH = "3";
    const u = user(1);
    for (let i = 0; i < 3; i++) expect(billing.consumeUsage(u, "speech")).toEqual({ allowed: true });
    expect(billing.consumeUsage(u, "speech")).toEqual({ allowed: false, reason: "free_limit" });
    expect(billing.usageOf(1).speech).toBe(3);
  });
  it("the limit is per account", () => {
    process.env.FREE_LIMIT_SPEECH = "1";
    expect(billing.consumeUsage(user(1), "speech").allowed).toBe(true);
    expect(billing.consumeUsage(user(2), "speech").allowed).toBe(true);
    expect(billing.consumeUsage(user(1), "speech").allowed).toBe(false);
  });
  it("a paying learner has a daily limit instead; an administrator none", () => {
    process.env.FREE_LIMIT_SPEECH = "1";
    process.env.PAID_DAILY_LIMIT = "2";
    billing.grantLevel(3, "a0", { source: "admin" });
    expect(billing.consumeUsage(user(3), "speech").allowed).toBe(true);
    expect(billing.consumeUsage(user(3), "speech").allowed).toBe(true);
    expect(billing.consumeUsage(user(3), "speech")).toEqual({ allowed: false, reason: "daily_limit" });
    for (let i = 0; i < 5; i++) expect(billing.consumeUsage(user(2, "admin"), "speech").allowed).toBe(true);
  });
});
