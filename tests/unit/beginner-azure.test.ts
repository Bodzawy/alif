import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/pronunciation/beginner-azure", async (original) => ({
  ...(await original<typeof import("@/lib/pronunciation/beginner-azure")>()),
  BEGINNER_WORD_BY_AZURE: true,
}));

import { buildAssessment } from "@/lib/pronunciation/assessment";
import { ACCEPTED_BY_AZURE } from "@/lib/pronunciation/beginner-azure";

// IQRA's phonemes of a refused attempt on the server (2026-12-29): no ز and no ر.
const attempt = (accuracy: number, recognized = "زهور؟", track: "speaking" | "pronunciation" = "speaking") =>
  buildAssessment({
    target: "زهور",
    primary: { referenceText: "زهور", recognized, accuracy, pronunciation: accuracy, fluency: 100, completeness: 100, firstSoundScore: 100, words: [] },
    iqra: { phonemes: ["w", "uu", "f", "h"] },
    track,
  });

describe("a Beginner word Azure is sure of (beginner-azure.ts, under test)", () => {
  it("passes above 80 whatever IQRA heard, and says why", () => {
    const result = attempt(92);
    expect(result.passed).toBe(true);
    expect(result.conditionEvaluation.conditions).toEqual([ACCEPTED_BY_AZURE]);
  });

  it("stays with IQRA at 80 or below, for another word, and on the Advanced level", () => {
    expect(attempt(80).passed).toBe(false);
    expect(attempt(99, "زهرة").passed).toBe(false);
    expect(attempt(99, "زهور", "pronunciation").passed).toBe(false);
  });
});
