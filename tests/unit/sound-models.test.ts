import { describe, expect, it, vi } from "vitest";

// The switch on (it is on today; these tests describe the new way, the switch-off way is tested elsewhere).
vi.mock("@/lib/pronunciation/sound-check", () => ({ SOUNDS_BY_MODELS: true }));

import { buildAssessment } from "@/lib/pronunciation/assessment";
import { toStudentFeedback } from "@/lib/pronunciation/client";
import { evaluateSound, judgesSound } from "@/lib/pronunciation/sound-models";
import { modelTokens } from "@/lib/pronunciation/sound-phones";
import type { AzureAssessment } from "@/lib/pronunciation/types";

// The cases are the app's own sound recordings (results/eval-measure.jsonl: IQRA; results/phoneme-model-…
// -int8.jsonl: the Tanwin model, as on the server).

const beginner = (target: string, iqra: string[], model: string[] | null) =>
  evaluateSound({ target, iqraPhonemes: iqra, modelPhones: model, track: "speaking" })?.rule;
const advanced = (target: string, iqra: string[], model: string[] | null) =>
  evaluateSound({ target, iqraPhonemes: iqra, modelPhones: model, track: "pronunciation" })?.rule;

describe("single sounds: IQRA and the Tanwin model decide", () => {
  it("only the 84 single sounds – not letter names, words or sentences", () => {
    for (const target of ["أَ", "إِ", "أُ", "بَ", "بُ", "طَ", "يُ"]) expect(judgesSound(target), target).toBe(true);
    for (const target of ["باء", "ألف", "أمير", "جبن", "صباح الخير"]) expect(judgesSound(target), target).toBe(false);
  });

  it("the vowel IQRA dropped or got wrong comes from the Tanwin model", () => {
    // بُ: IQRA «b a» (a wrong vowel), the model «b uː».
    expect(beginner("بُ", ["b", "a"], ["b", "uː"])).toBe("excellent");
    expect(advanced("بُ", ["b", "a"], ["b", "uː"])).toBe("excellent");
    // أُ: IQRA heard only the hamza, the model «uː» – the learner's sound Azure never heard.
    expect(beginner("أُ", ["<"], ["uː"])).toBe("excellent");
    expect(advanced("أُ", ["<"], ["uː"])).toBe("excellent");
    // سُ: IQRA «s» without a vowel.
    expect(advanced("سُ", ["s"], ["s", "u"])).toBe("excellent");
  });

  it("the letter IQRA misheard counts when the Tanwin model heard it", () => {
    // قَ: IQRA «h», the model «q a».
    expect(beginner("قَ", ["h"], ["q", "a"])).toBe("excellent");
    expect(advanced("قَ", ["h"], ["q", "a"])).toBe("excellent");
    // رُ: IQRA nothing at all, the model «r u».
    expect(advanced("رُ", [], ["r", "u"])).toBe("excellent");
  });

  it("Advanced: the model does not tell emphatic letters apart – for ط ص ض ظ ح only IQRA counts", () => {
    // طَ: IQRA «q A h», the model «t ɔ». Beginner accepts ت for ط (its family), Advanced does not.
    expect(beginner("طَ", ["q", "A", "h"], ["t", "ɔ"])).toBe("excellent");
    expect(advanced("طَ", ["q", "A", "h"], ["t", "ɔ"])).toBe("said_wrong_letter");
    expect(advanced("طَ", ["T", "A"], ["t", "ɔ"])).toBe("excellent");
    // ك said for ق: a Beginner family (ق or ك), not the Advanced letter.
    expect(beginner("قَ", ["k", "a"], ["k", "ɛ"])).toBe("excellent");
    expect(advanced("قَ", ["k", "a"], ["k", "ɛ"])).toBe("said_wrong_letter");
  });

  it("a wrong vowel is refused with its own message", () => {
    // The recording of بَ (IQRA «b aa h», the model «b aː») as بِ.
    const wrong = evaluateSound({ target: "بِ", iqraPhonemes: ["b", "aa", "h"], modelPhones: ["b", "aː"], track: "speaking" });
    expect(wrong).toMatchObject({ rule: "said_wrong_vowel", message: "حاول مرة أخرى، نريد بِ بالكسرة" });
    expect(advanced("بِ", ["b", "aa", "h"], ["b", "aː"])).toBe("said_wrong_vowel");
    // Another letter, right vowel: the letter is named.
    expect(evaluateSound({ target: "دَ", iqraPhonemes: ["b", "aa"], modelPhones: ["b", "aː"], track: "pronunciation" })).toMatchObject({
      rule: "said_wrong_letter",
      message: "حاول مرة أخرى، انتبه لصوت د في دَ",
    });
  });

  it("no vowel from the model: IQRA's – Beginner also accepts the letter alone, Advanced needs the vowel", () => {
    // أَ: the model heard nothing, IQRA «< aa n».
    expect(beginner("أَ", ["<", "aa", "n"], [])).toBe("excellent");
    expect(advanced("أَ", ["<", "aa", "n"], [])).toBe("excellent");
    expect(beginner("بَ", ["b"], [])).toBe("excellent");
    expect(advanced("بَ", ["b"], [])).toBe("said_wrong_vowel");
  });

  it("nothing heard by either: try again; the model did not answer: IQRA alone by the sound's rules; neither answered: a service problem", () => {
    expect(beginner("بَ", [], [])).toBe("needs_improvement");
    expect(beginner("بُ", ["b", "a"], null)).toBe("needs_improvement");
    expect(beginner("بُ", ["b", "uu"], null)).toBe("excellent");
    expect(beginner("بُ", [], null)).toBeUndefined();
  });

  it("the model's IPA reads as IQRA tokens", () => {
    expect(modelTokens(["b", "uː"])).toEqual(["b", "uu"]);
    expect(modelTokens(["dʒ", "a"])).toEqual(["j", "a"]);
    expect(modelTokens(["t", "ɔ"])).toEqual(["t", "a"]);
  });
});

describe("buildAssessment: Azure has no say for a single sound", () => {
  const silentAzure = { referenceText: "أُ", recognized: ".", accuracy: 0, pronunciation: 0, fluency: 0, completeness: 0, firstSoundScore: null, words: [] } as AzureAssessment & {
    accuracy: number;
    pronunciation: number;
  };

  it("Azure 0 / «.» (the learner's «أُ» on 26 December): accepted by the two models, in both levels", () => {
    for (const track of ["speaking", "pronunciation"] as const) {
      const result = buildAssessment({ target: "أُ", primary: silentAzure, iqra: { phonemes: ["<"] }, track, soundModel: { phones: ["uː"], heard: false } });
      expect(result, track).toMatchObject({ passed: true, failureReason: null, feedback: { rule: "excellent" }, details: { soundModel: { phones: ["uː"] } } });
      const feedback = toStudentFeedback(result);
      expect(feedback.soundModel).toEqual({ phones: ["uː"], heard: false });
      expect(feedback.diagnosis).toBeUndefined();
    }
  });

  it("refused by the models: never «low_accuracy»; the diagnosis says what each model heard", () => {
    const result = buildAssessment({ target: "أُ", primary: silentAzure, iqra: { phonemes: ["<", "a"] }, track: "pronunciation", soundModel: { phones: ["a"], heard: false } });
    expect(result).toMatchObject({ passed: false, failureReason: "rule_not_matched", feedback: { rule: "said_wrong_vowel" } });
    expect(toStudentFeedback(result).diagnosis).toBe("سمع إقرأ «أَ»، والنموذج الثاني سمع «ـَ»: الحركة المطلوبة الضمة، وسُمعت الفتحة. لو نطقته صحيحًا فأعد المحاولة.");
  });

  it("the Tanwin model did not answer: IQRA alone decides, still without Azure", () => {
    const result = buildAssessment({ target: "أُ", primary: silentAzure, iqra: { phonemes: ["<"] }, track: "speaking", soundModel: null });
    expect(result).toMatchObject({ passed: true, details: { soundModel: null } });
  });
});
