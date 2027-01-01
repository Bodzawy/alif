import { describe, expect, it, vi } from "vitest";

// The Beginner "Azure is enough above 80" test (beginner-azure.ts) is off here: IQRA's own judging is tested.
vi.mock("@/lib/pronunciation/beginner-azure", async (original) => ({
  ...(await original<typeof import("@/lib/pronunciation/beginner-azure")>()),
  BEGINNER_WORD_BY_AZURE: false,
}));

import { buildAssessment } from "@/lib/pronunciation/assessment";
import { mimNunReadings } from "@/lib/pronunciation/mim-nun";

const judge = (phonemes: string[], { recognized = "وئام", accuracy = 92, track = "pronunciation" as "pronunciation" | "speaking" } = {}) =>
  buildAssessment({
    target: "وئام",
    track,
    primary: { referenceText: "وئام", recognized, accuracy, pronunciation: accuracy, firstSoundScore: 90, fluency: 90, completeness: 100, words: [] },
    iqra: { phonemes } as never,
  });

const AS_NUN = ["w", "i", "<", "aa", "n"];

describe("م heard as ن: Azure as a second judge", () => {
  it.each(["pronunciation", "speaking"] as const)("accepts when Azure is sure of the word (%s)", (track) => {
    expect(judge(AS_NUN, { track }).passed).toBe(true);
    expect(judge(AS_NUN, { track }).conditionEvaluation?.iqraPhonemes).toEqual(AS_NUN);
  });

  // The Advanced track already accepts this through «الحرف الأقرب»; the Beginner rule is the strict one.
  it("Speaking: refuses as before when Azure is not sure", () => {
    expect(judge(AS_NUN, { track: "speaking", accuracy: 84 }).passed).toBe(false);
    expect(judge(AS_NUN, { track: "speaking", recognized: "وئان" }).passed).toBe(false);
  });

  it("Speaking: does not forgive any other sound", () => {
    expect(judge(["w", "i", "<", "aa", "b"], { track: "speaking" }).passed).toBe(false);
  });

  it("swaps one token, only towards a letter the word has", () => {
    expect(mimNunReadings("وئام", ["n", "m"])).toEqual([["m", "m"]]);
  });
});
