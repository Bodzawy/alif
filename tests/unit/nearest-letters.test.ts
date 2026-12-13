import { describe, expect, it, vi } from "vitest";

import { buildAssessment } from "@/lib/pronunciation/assessment";
import { distance, evaluateNearest, lettersVerdict, skeleton } from "@/lib/pronunciation/nearest-letters";
import type { TanwinResult } from "@/lib/pronunciation/types";
import WORD_FORMS from "@/lib/pronunciation/word_forms.json";

import { buildWordForms } from "../../scripts/word-forms";

// «الحرف الأقرب» (src/lib/pronunciation/nearest-letters.ts): the letters of an Advanced vocabulary word.
// Tested switched on whatever NEAREST_LETTERS says, so turning it off (docs/pronunciation-changes.md) keeps
// the tests green; switched off the word's rules decide alone: tests/unit/vocabulary-iqra-gates.test.ts.
vi.mock("@/lib/pronunciation/nearest-check", () => ({ NEAREST_LETTERS: true }));

const azure = (target: string, accuracy = 92): Parameters<typeof buildAssessment>[0]["primary"] => ({
  referenceText: target,
  recognized: target,
  accuracy,
  pronunciation: accuracy,
  fluency: 90,
  completeness: 100,
  firstSoundScore: 80,
  words: [],
});
const assess = (target: string, iqra: string, tanwin?: TanwinResult | null, accuracy = 92) =>
  buildAssessment({ target, primary: azure(target, accuracy), iqra: { phonemes: iqra.split(" ") }, ...(tanwin === undefined ? {} : { tanwin }) });
const rule = (target: string, iqra: string, tanwin?: TanwinResult | null) => assess(target, iqra, tanwin).conditionEvaluation.matchedRule;
const heardN: TanwinResult = { phones: ["k", "a", "d", "i", "m", "u", "n"], heard: true };
const noN: TanwinResult = { phones: ["k", "a", "d", "i", "m"], heard: false };

describe("«الحرف الأقرب»", () => {
  it("word_forms.json is what scripts/word-forms.ts makes from the texts the app speaks (re-run it with -- --write)", () => {
    expect(WORD_FORMS).toEqual(buildWordForms());
    expect(Object.keys(WORD_FORMS).length).toBeGreaterThan(500);
  });

  it("compares IQRA's consonants: vowels, و ي and doubling left out", () => {
    expect(skeleton(["q", "a", "d", "ii", "m", "u", "n"])).toEqual(["q", "d", "m", "n"]);
    expect(skeleton(["<", "u", "mm", "u", "n"])).toEqual(["<", "m", "n"]);
    expect(skeleton(["D", "a", "y", "f", "<unk>"])).toEqual(["D", "f"]);
    expect(distance(["q", "d", "m"], ["k", "d", "m"])).toBe(1);
    expect(distance(["q", "d", "m"], ["q", "d", "m", "n"])).toBe(1);
    expect(distance([], ["a", "b"])).toBe(2);
  });

  it("right, a learner mistake, IQRA's own mishearing, or another word", () => {
    expect(lettersVerdict("قديم", "q a d ii m".split(" "))).toEqual({ verdict: "correct" });
    expect(lettersVerdict("قديم", "k a d ii m u n".split(" "))).toEqual({ verdict: "error", letter: "ق" });
    // The doctor's recordings: صقر heard «صهر», حصان «حصام» – no learner says that, IQRA mishears it.
    expect(lettersVerdict("صقر", "S A h r".split(" "))).toEqual({ verdict: "tie" });
    expect(lettersVerdict("حصان", "H I S AA m".split(" "))).toEqual({ verdict: "correct" });
    expect(lettersVerdict("صقر", "s a q r u n".split(" "))).toEqual({ verdict: "error", letter: "ص" });
    expect(lettersVerdict("قديم", "s a m a k u n".split(" "))).toEqual({ verdict: "far" });
    // Not a word of ALIF Pronunciation: the word's rules answer.
    expect(lettersVerdict("باء", ["b", "aa"])).toBeNull();
  });

  it("a learner mistake is refused with the letter named", () => {
    const result = assess("قديم", "k a d ii m u n");
    expect(result.passed).toBe(false);
    expect(result.feedback).toEqual({ rule: "said_wrong_letter", message: "حاول مرة أخرى، انتبه لصوت ق في كلمة قديم" });
    expect(result.failureReason).toBe("rule_not_matched");
  });

  it("another word is refused as before (said_wrong_sound with the word's message)", () => {
    const result = assess("قديم", "s a m a k u n");
    expect(result.passed).toBe(false);
    expect(result.conditionEvaluation.matchedRule).toBe("said_wrong_sound");
  });

  it("the doctor's words: IQRA's mishearings pass, the Tanwin from the Tanwin model", () => {
    // What IQRA heard in the doctor's WhatsApp recordings (docs/evaluation-exam.md §9).
    expect(rule("صقر", "S A h r", heardN)).toBe("excellent");
    expect(rule("حصان", "H I S AA m", heardN)).toBe("excellent");
    expect(rule("قديم", "q a d ii m", heardN)).toBe("excellent");
  });

  it("the Tanwin: IQRA's n, or the Tanwin model's; neither → «لا تنسَ التنوين»; the model down → not judged", () => {
    expect(rule("قديم", "q a d ii m u n")).toBe("excellent");
    expect(rule("قديم", "q a d ii m", heardN)).toBe("excellent");
    expect(rule("قديم", "q a d ii m", noN)).toBe("said_without_tanwin");
    expect(rule("قديم", "q a d ii m", null)).toBe("excellent");
    // Not asked (e.g. decided without IQRA): IQRA alone, as before.
    expect(rule("قديم", "q a d ii m")).toBe("said_without_tanwin");
    // A wrong letter comes first: the Tanwin does not hide it.
    expect(rule("قديم", "k a d ii m", noN)).toBe("said_wrong_letter");
  });

  it("the Hamza at the start and the first vowel are still the word's rules", () => {
    expect(rule("أرنب", "< a r n a b u n")).toBe("excellent");
    expect(rule("أرنب", "a r n a b u n")).toBe("said_without_hamza");
    expect(rule("أنا", "< a n aa")).toBe("excellent");
    expect(rule("أنا", "< i n aa")).toBe("said_wrong_vowel");
    expect(rule("أذن", "< u * u n u n")).toBe("excellent");
    expect(rule("أذن", "< a * u n u n")).toBe("said_wrong_vowel");
  });

  it("does not apply without IQRA or below Azure's minimum: the word's rules answer exactly as before", () => {
    const context = { target: "قديم", azureAccuracy: 92, azureRecognized: "قديم" };
    expect(evaluateNearest({ ...context, iqraPhonemes: [] })).toBeNull();
    expect(evaluateNearest({ ...context, azureAccuracy: 60, iqraPhonemes: ["k", "a", "d", "ii", "m"] })).toBeNull();
    expect(assess("قديم", "q a d ii m u n", undefined, 60).conditionEvaluation.matchedRule).toBe("needs_improvement");
    // Letters, sounds and sentences keep their own rules.
    expect(evaluateNearest({ target: "باء", azureAccuracy: 92, azureRecognized: "باء", iqraPhonemes: ["b", "aa"] })).toBeNull();
  });

  it("switched off (NEAREST_LETTERS = false): never answers, so the word's rules decide", async () => {
    vi.resetModules();
    vi.doMock("@/lib/pronunciation/nearest-check", () => ({ NEAREST_LETTERS: false }));
    const off = await import("@/lib/pronunciation/nearest-letters");
    expect(off.evaluateNearest({ target: "قديم", azureAccuracy: 92, azureRecognized: "قديم", iqraPhonemes: ["k", "a", "d", "ii", "m", "u", "n"] })).toBeNull();
    const { buildAssessment: offAssess } = await import("@/lib/pronunciation/assessment");
    // د heard as ت: «الأقرب» accepts it (one letter, not a learner mistake); the word's rules do not.
    expect(offAssess({ target: "أسد", primary: azure("أسد"), iqra: { phonemes: ["<", "a", "s", "a", "t", "u", "n"] } }).conditionEvaluation.matchedRule).toBe("said_wrong_sound");
    vi.doUnmock("@/lib/pronunciation/nearest-check");
    vi.resetModules();
  });
});
