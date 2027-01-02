import { describe, expect, it, vi } from "vitest";

// The Beginner "Azure is enough above 80" test (beginner-azure.ts) is off here: IQRA's own judging is tested.
vi.mock("@/lib/pronunciation/beginner-azure", async (original) => ({
  ...(await original<typeof import("@/lib/pronunciation/beginner-azure")>()),
  BEGINNER_WORD_BY_AZURE: false,
}));

import { buildAssessment } from "@/lib/pronunciation/assessment";
import { toStudentFeedback } from "@/lib/pronunciation/client";
import { DIAGNOSIS, errorDiagnosis, lettersNotHeard, responseDiagnosis, silenceDiagnosis, soundProblem } from "@/lib/pronunciation/diagnosis";
import type { AzureAssessment, PronunciationResponse } from "@/lib/pronunciation/types";

// The cases come from the server log of 26 December 2026 (A0 · Wörter, Beginner).

function azure(overrides: Partial<AzureAssessment> = {}): AzureAssessment & { accuracy: number; pronunciation: number } {
  return {
    referenceText: "أمير",
    recognized: "أمير.",
    accuracy: 100,
    pronunciation: 100,
    fluency: 100,
    completeness: 100,
    firstSoundScore: 100,
    words: [],
    ...overrides,
  } as AzureAssessment & { accuracy: number; pronunciation: number };
}

const speaking = (target: string, primary: ReturnType<typeof azure>, phonemes: string[] | null) =>
  buildAssessment({ target, primary, iqra: phonemes && { phonemes }, track: "speaking" });

describe("lettersNotHeard", () => {
  it("finds the letter IQRA heard differently", () => {
    expect(lettersNotHeard("جبن", ["l", "u", "b", "n"])).toEqual({ missing: ["ج"], extra: ["ل"] });
    expect(lettersNotHeard("أمير", ["<", "a", "m", "ii", "h"])).toEqual({ missing: ["ر"], extra: ["ه"] });
    expect(lettersNotHeard("حقيبة", ["E", "A", "T", "II", "b", "a"])).toEqual({ missing: ["ح", "ق"], extra: ["ع", "ط"] });
  });

  it("finds nothing when every letter was heard (a hamza form, a long vowel, a final ة)", () => {
    expect(lettersNotHeard("أمير", ["<", "a", "m", "ii", "r"]).missing).toEqual([]);
    expect(lettersNotHeard("حقيبة", ["H", "A", "q", "II", "b", "a"]).missing).toEqual([]);
    expect(lettersNotHeard("أُ", ["<", "u"]).missing).toEqual([]);
  });
});

describe("responseDiagnosis", () => {
  it("names the letter when Azure understood the word but IQRA heard another letter", () => {
    const message = responseDiagnosis(speaking("أمير", azure(), ["<", "a", "m", "ii", "h"]));
    expect(message).toContain("سمعنا «أَمِيهْ» بدل «أمير»");
    expect(message).toContain("حرف ر سُمع «ه»");
    expect(responseDiagnosis(speaking("جبن", azure({ recognized: "جبن." }), ["l", "u", "b", "n"]))).toContain("حرف ج سُمع «ل»");
  });

  it("says nothing for an accepted answer", () => {
    const passed = speaking("أمير", azure(), ["<", "a", "m", "ii", "r"]);
    expect(passed.passed).toBe(true);
    expect(responseDiagnosis(passed)).toBeUndefined();
    expect(toStudentFeedback(passed).diagnosis).toBeUndefined();
  });

  it("Azure heard nothing: noise, a quiet voice, or simply not understood", () => {
    const nothing = speaking("أمير", azure({ accuracy: 0, pronunciation: 0, recognized: ".", firstSoundScore: null }), null);
    expect(nothing.passed).toBe(false);
    expect(responseDiagnosis(nothing, { capped: true })).toBe(DIAGNOSIS.noise);
    expect(responseDiagnosis(nothing, { level: { recordedMs: 4140, sentMs: 4140, trimmed: false, floor: 0.002, peak: 0.01 } })).toBe(DIAGNOSIS.quiet);
    expect(responseDiagnosis(nothing, { level: { recordedMs: 4140, sentMs: 4140, trimmed: false, floor: 0.003, peak: 0.2 } })).toBe(DIAGNOSIS.noise);
    expect(responseDiagnosis(nothing, { level: { recordedMs: 2000, sentMs: 820, trimmed: true, floor: 0.001, peak: 0.2 } })).toBe(DIAGNOSIS.notUnderstood);
    expect(responseDiagnosis(nothing)).toBe(DIAGNOSIS.notUnderstood);
  });

  it("Azure understood another word", () => {
    const other = speaking("أمير", azure({ accuracy: 40, recognized: "أمل." }), null);
    expect(responseDiagnosis(other)).toContain("فهمنا «أمل» (الدرجة 40 من 100)، والمطلوب «أمير»");
  });

  it("goes in the learner feedback", () => {
    expect(toStudentFeedback(speaking("جبن", azure({ recognized: "جبن." }), ["l", "u", "b", "n"])).diagnosis).toContain("حرف ج");
  });
});

describe("silenceDiagnosis / soundProblem / errorDiagnosis", () => {
  it("tells silence, a quiet voice and noise apart (guided mode, no speech in 5 s)", () => {
    expect(silenceDiagnosis({ maxLevel: 0.001, noise: 0.0005 })).toBe(DIAGNOSIS.nothingHeard);
    expect(silenceDiagnosis({})).toBe(DIAGNOSIS.nothingHeard);
    expect(silenceDiagnosis({ maxLevel: 0.012, noise: 0.002 })).toBe(DIAGNOSIS.quiet);
    expect(silenceDiagnosis({ maxLevel: 0.03, noise: 0.008 })).toBe(DIAGNOSIS.noise);
  });

  it("says nothing about a clean recording", () => {
    expect(soundProblem({ level: { recordedMs: 2000, sentMs: 1500, trimmed: true, floor: 0.001, peak: 0.2 } })).toBeUndefined();
    expect(soundProblem({})).toBeUndefined();
  });

  it("explains a request that was not evaluated", () => {
    expect(errorDiagnosis({ status: 402, code: "free_limit" })).toBe(DIAGNOSIS.freeLimit);
    expect(errorDiagnosis({ status: 401, code: "login_required" })).toBe(DIAGNOSIS.loginRequired);
    expect(errorDiagnosis({ status: 422, code: "unclear_audio" }, { capped: true })).toBe(DIAGNOSIS.noise);
    expect(errorDiagnosis({ status: 422, code: "unclear_audio" })).toBe(DIAGNOSIS.notUnderstood);
    expect(errorDiagnosis({ status: 502, code: "service_unavailable" })).toBe(DIAGNOSIS.notReached);
    expect(errorDiagnosis({ status: null, code: null })).toBe(DIAGNOSIS.notReached);
  });
});

describe("A0 letter drill (letter_conditions.json checks only the first letter and Azure's score)", () => {
  const letter = (target: string, azureAccuracy: number, iqraPhonemes: string[]) =>
    ({
      passed: false,
      target,
      scores: { accuracy: azureAccuracy },
      feedback: { rule: "wrong", message: "" },
      conditionEvaluation: { target, azureAccuracy, iqraPhonemes, matchedRule: "wrong", message: "" },
    }) as unknown as PronunciationResponse;

  it("names the letter itself, not a final hamza no rule asks for", () => {
    expect(responseDiagnosis(letter("باء", 80, ["t", "aa"]), { letterName: true })).toBe("سمعنا «تَا» بدل «باء»: حرف ب سُمع «ت». لو نطقته صحيحاً فأعد المحاولة.");
  });

  it("the letter was heard: the low score is the reason; ألف has no letter check", () => {
    expect(responseDiagnosis(letter("باء", 50, ["b", "aa"]), { letterName: true })).toBe("سمعنا «بَا» بدل «باء»: درجة النطق 50 من 100، وهي منخفضة. قل اسم الحرف مرة أخرى بوضوح كما في المثال.");
    const alif = responseDiagnosis(letter("ألف", 40, ["a", "l", "i", "f"]), { letterName: true });
    expect(alif).toContain("درجة النطق 40 من 100");
    expect(alif).not.toContain("حرف ء");
  });
});

describe("silenceDiagnosis in the letter drill", () => {
  it("uses the drill's own text when nothing was heard", () => {
    expect(silenceDiagnosis({}, DIAGNOSIS.drillNothingHeard)).toBe(DIAGNOSIS.drillNothingHeard);
    expect(silenceDiagnosis({ maxLevel: 0.012, noise: 0.002 }, DIAGNOSIS.drillNothingHeard)).toBe(DIAGNOSIS.quiet);
  });
});
