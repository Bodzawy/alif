import { describe, expect, it } from "vitest";

import { saidWithAcceptedSound } from "@/lib/pronunciation/accepted-sounds";
import { buildAssessment } from "@/lib/pronunciation/assessment";

// Azure refused (weak first sound), IQRA heard the word.
const attempt = (phonemes: string[], track: "speaking" | "pronunciation") =>
  buildAssessment({
    target: "رجل",
    track,
    tanwin: null,
    primary: { recognized: "غجل", accuracy: 40, pronunciation: 40, firstSoundScore: 5, words: [] },
    iqra: { phonemes },
  } as unknown as Parameters<typeof buildAssessment>[0]);

describe("accepted sounds: ر as غ, ج as ش", () => {
  it.each(["speaking", "pronunciation"] as const)("passes although Azure refused (%s)", (track) => {
    expect(attempt(["g", "a", "j", "u", "l", "u", "n"], track).passed).toBe(true);
    expect(attempt(["r", "a", "$", "u", "l", "u", "n"], track).passed).toBe(true);
  });

  it("does not pass another word or another wrong letter", () => {
    expect(attempt(["g", "a", "j", "a", "b"], "speaking").passed).toBe(false);
    expect(saidWithAcceptedSound("رجل", ["g", "a", "l"])).toBe(false);
    // The word as it is stays with Azure and the ordinary rules.
    expect(saidWithAcceptedSound("رجل", ["r", "a", "j", "u", "l"])).toBe(false);
  });
});
