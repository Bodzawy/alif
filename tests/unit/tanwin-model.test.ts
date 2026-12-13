import { describe, expect, it } from "vitest";

import { buildAssessment } from "@/lib/pronunciation/assessment";
import { CHECK_TANWIN } from "@/lib/pronunciation/tanwin-check";
import { checksTanwin, phonemesForRules, tanwinInPhones } from "@/lib/pronunciation/tanwin-model";
import type { AzureAssessment } from "@/lib/pronunciation/types";

// What the Tanwin model (services/tanwin) wrote for Reham's voice, December 2026.
const QADIMUN = ["q", "ɑ", "d", "i", "m", "u", "n"];
const QADIM = ["k", "ɑ", "dʒ", "iː", "i", "m"];

describe("the Tanwin model's answer", () => {
  it("hears the Tanwin when an n ends the word", () => {
    expect(tanwinInPhones(QADIMUN, "قديم")).toBe(true);
    expect(tanwinInPhones(["m", "o", "z", "l", "e", "m", "o", "n"], "مظلم")).toBe(true);
    expect(tanwinInPhones(["d", "aː", "iː", "f", "o", "ŋ"], "ضيف")).toBe(true);
    expect(tanwinInPhones(QADIM, "قديم")).toBe(false);
    expect(tanwinInPhones(["s", "a", "k", "r", "u"], "صقر")).toBe(false);
    expect(tanwinInPhones([], "قديم")).toBe(false);
  });

  it("needs one more n for a word ending in ن (its own n is not the Tanwin)", () => {
    expect(tanwinInPhones(["h", "i", "s", "aː", "n"], "حصان")).toBe(false);
    expect(tanwinInPhones(["h", "i", "s", "aː", "n", "u", "n"], "حصان")).toBe(true);
    expect(tanwinInPhones(["h", "i", "s", "aː", "n", "n"], "حصان")).toBe(true);
    expect(tanwinInPhones(["h", "eː", "s", "aː", "n", "u"], "حصان")).toBe(false);
  });

  it("is asked only about a word whose Advanced rule checks the Tanwin", () => {
    expect(CHECK_TANWIN).toBe(true);
    expect(checksTanwin("قديم")).toBe(true);
    expect(checksTanwin("حصان")).toBe(true);
    expect(checksTanwin("باء")).toBe(false);
    expect(checksTanwin("no such word")).toBe(false);
  });
});

describe("IQRA's tokens as the rules see them", () => {
  const iqra = ["q", "A", "d", "ii", "m"];

  it("adds the n IQRA did not write when the Tanwin model heard it, or did not answer", () => {
    expect(phonemesForRules("قديم", iqra, { phones: QADIMUN, heard: true })).toEqual([...iqra, "n"]);
    expect(phonemesForRules("قديم", iqra, null)).toEqual([...iqra, "n"]);
  });

  it("changes nothing when the model did not hear it, was not asked, or IQRA wrote the Tanwin itself", () => {
    expect(phonemesForRules("قديم", iqra, { phones: QADIM, heard: false })).toEqual(iqra);
    expect(phonemesForRules("قديم", iqra, undefined)).toEqual(iqra);
    expect(phonemesForRules("قديم", [...iqra, "u", "n"], { phones: QADIMUN, heard: true })).toEqual([...iqra, "u", "n"]);
    expect(phonemesForRules("قديم", [], { phones: QADIMUN, heard: true })).toEqual([]);
    expect(phonemesForRules("باء", ["b", "aa"], { phones: ["b", "a", "n"], heard: true })).toEqual(["b", "aa"]);
  });

  it("adds it to a word ending in ن only when that completes the Tanwin (its own ن must be heard by IQRA)", () => {
    expect(phonemesForRules("حصان", ["H", "I", "S", "AA", "n"], { phones: [], heard: true })).toEqual(["H", "I", "S", "AA", "n", "n"]);
    expect(phonemesForRules("حصان", ["H", "a", "S", "AA", "l"], { phones: [], heard: true })).toEqual(["H", "a", "S", "AA", "l"]);
  });
});

describe("Advanced with the Tanwin model", () => {
  const primary = { referenceText: "قديم", recognized: "قديم", accuracy: 95, pronunciation: 95, fluency: 100, completeness: 100, firstSoundScore: 90, words: [] } satisfies AzureAssessment;
  const iqra = { phonemes: ["q", "A", "d", "ii", "m"] };

  it("accepts قَدِيمٌ when only the Tanwin model heard the n, and keeps IQRA's own tokens in the answer", () => {
    const result = buildAssessment({ target: "قديم", primary, iqra, tanwin: { phones: QADIMUN, heard: true } });
    expect(result.passed).toBe(true);
    expect(result.conditionEvaluation.matchedRule).toBe("excellent");
    expect(result.conditionEvaluation.iqraPhonemes).toEqual(["q", "A", "d", "ii", "m"]);
    expect(result.details.tanwin).toEqual({ phones: QADIMUN, heard: true });
  });

  it("asks for the Tanwin when neither model heard it, and does not judge it when the model did not answer", () => {
    const missed = buildAssessment({ target: "قديم", primary, iqra, tanwin: { phones: QADIM, heard: false } });
    expect(missed.passed).toBe(false);
    expect(missed.conditionEvaluation.matchedRule).toBe("said_without_tanwin");
    const down = buildAssessment({ target: "قديم", primary, iqra, tanwin: null });
    expect(down.passed).toBe(true);
    expect(down.details.tanwin).toBeNull();
  });

  it("still judges the letters with IQRA (كديم stays wrong)", () => {
    const result = buildAssessment({ target: "قديم", primary, iqra: { phonemes: ["k", "a", "d", "ii", "m"] }, tanwin: { phones: QADIMUN, heard: true } });
    expect(result.passed).toBe(false);
    expect(result.conditionEvaluation.matchedRule).not.toBe("excellent");
  });

  it("without the model's answer (not asked) IQRA alone decides, and the answer has no tanwin field", () => {
    const result = buildAssessment({ target: "قديم", primary, iqra });
    expect(result.conditionEvaluation.matchedRule).toBe("said_without_tanwin");
    expect(result.details).not.toHaveProperty("tanwin");
  });
});
