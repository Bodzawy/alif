import { describe, expect, it } from "vitest";

import { checkAccepted, letters } from "@/components/a1/reading/writing-check";

// A gap with a fixed list of right answers (A2 · تدريب ٣): the vowel signs do not count.

const accept = ["هُمَا", "هَذَانِ", "أَنْتُمَا"];

describe("checkAccepted", () => {
  it("accepts a right answer with its vowel signs", () => {
    expect(checkAccepted("هُمَا", accept).level).toBe("ok");
  });

  it("accepts it without any vowel signs", () => {
    expect(checkAccepted("هما", accept).level).toBe("ok");
    expect(checkAccepted("هذان", accept).level).toBe("ok");
  });

  it("does not mind the form of the alef or wrong vowel signs", () => {
    expect(checkAccepted("انتما", accept).level).toBe("ok");
    expect(checkAccepted("هَمُا", accept).level).toBe("ok");
  });

  it("refuses another pronoun and gives the hint", () => {
    const verdict = checkAccepted("هُوَ", accept, "Dual!");
    expect(verdict.level).toBe("wrong");
    expect(verdict.messages).toEqual(["Dual!"]);
  });

  it("refuses an empty answer and Latin letters", () => {
    expect(checkAccepted("  ", accept).level).toBe("wrong");
    expect(checkAccepted("huma", accept).level).toBe("wrong");
  });

  it("reduces an answer to its letters", () => {
    expect(letters("  أَنْتُمَا. ")).toBe("انتما");
  });
});
