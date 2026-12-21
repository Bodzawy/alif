import { describe, expect, it } from "vitest";

import { checkRegistration, hashPassword, verifyPassword } from "@/lib/server/auth";
import { cleanLesson, mergeLesson, scoreOf } from "@/lib/server/progress-store";
import { makeSessionCookie, readSessionCookie } from "@/lib/session-token";

const valid = { name: "Reham", email: "Reham@Example.com", password: "geheim123", phone: "+49 170 1234567", age: "30", gender: "female", country: "DE", consent: true };

describe("registration", () => {
  it("accepts a complete form and cleans it", () => {
    const result = checkRegistration(valid);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data).toMatchObject({ email: "reham@example.com", age: 30, country: "DE" });
  });
  it.each([
    ["name", { name: " " }],
    ["email", { email: "not-an-email" }],
    ["password", { password: "short" }],
    ["phone", { phone: "abc" }],
    ["age", { age: "" }],
    ["gender", { gender: "x" }],
    ["country", { country: "ZZ" }],
    ["consent", { consent: false }],
  ])("names the field %s when it is wrong", (field, change) => {
    const result = checkRegistration({ ...valid, ...change });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.field).toBe(field);
  });
  it("puts no limit on the age", () => {
    expect(checkRegistration({ ...valid, age: "9" }).ok).toBe(true);
  });
});

describe("passwords", () => {
  it("verifies the right password only and never stores it as text", async () => {
    const hash = await hashPassword("geheim123");
    expect(hash).not.toContain("geheim123");
    expect(await verifyPassword("geheim123", hash)).toBe(true);
    expect(await verifyPassword("geheim124", hash)).toBe(false);
    expect(await verifyPassword("x", null)).toBe(false);
  });
});

describe("session cookie", () => {
  it("is accepted when genuine, refused when changed or expired", async () => {
    const cookie = await makeSessionCookie("abc", 2_000_000_000);
    expect(await readSessionCookie(cookie, 1_000_000_000)).toBe("abc");
    expect(await readSessionCookie(cookie.replace("abc", "abd"), 1_000_000_000)).toBeNull();
    expect(await readSessionCookie(cookie, 2_000_000_001)).toBeNull();
    expect(await readSessionCookie("garbage", 1)).toBeNull();
    expect(await readSessionCookie(undefined, 1)).toBeNull();
  });
});

describe("progress records", () => {
  it("merging loses nothing", () => {
    const merged = mergeLesson({ passed: ["a", "b"], skipped: ["c"] }, { passed: ["b", "c"], completedAt: "2026-12-21T10:00:00Z" });
    expect(merged.passed.sort()).toEqual(["a", "b", "c"]);
    expect(merged.completedAt).toBe("2026-12-21T10:00:00Z");
    expect(merged.skipped).toBeUndefined();
  });
  it("cleans what the browser sends", () => {
    expect(cleanLesson({ passed: ["a", 5, null], completedAt: 7 })).toEqual({ passed: ["a"] });
    expect(cleanLesson("x")).toBeNull();
  });
  it("scores a page as a percentage; a completed page is 100", () => {
    expect(scoreOf({ passed: ["a", "b", "c"] }, 4)).toBe(75);
    expect(scoreOf({ passed: ["a", "b", "c", "d", "e"] }, 4)).toBe(100);
    expect(scoreOf({ passed: [] }, undefined)).toBe(0);
    expect(scoreOf({ passed: [], completedAt: "2026-12-21" }, undefined)).toBe(100);
  });
});
