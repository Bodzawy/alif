import { describe, expect, it } from "vitest";

import { checkGap, type CheckContext } from "@/components/a1/reading/writing-check";
import { stem } from "@/components/a1/reading/stem";

// A gap that must begin with a given form (the book's "اكتب الضمير الصحيح ثم أكمل الجملة").

const ctx: CheckContext = { lexicon: new Set(["عنده", "سيارة", "جديدة", "عندها"].map(stem)), adjectives: new Set() };

describe("checkGap · begins", () => {
  it("accepts the right form followed by more words", () => {
    expect(checkGap("عِنْدَهُ سَيَّارَةٌ جَدِيدَةٌ", undefined, ctx, ["عِنْدَهُ"]).level).toBe("ok");
  });

  it("refuses another pronoun and names the expected form", () => {
    const verdict = checkGap("عِنْدَهَا سَيَّارَةٌ", undefined, ctx, ["عِنْدَهُ"]);
    expect(verdict.level).toBe("wrong");
    expect(verdict.messages[0]).toContain("عِنْدَهُ");
  });

  it("wants more than the pronoun alone", () => {
    expect(checkGap("عِنْدَهُ", undefined, ctx, ["عِنْدَهُ"]).level).toBe("wrong");
  });

  it("does not change gaps without `begins`", () => {
    expect(checkGap("سَيَّارَةٌ", undefined, ctx).level).toBe("ok");
  });
});
