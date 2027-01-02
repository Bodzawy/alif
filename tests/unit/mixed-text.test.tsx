import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { MixedText } from "@/components/ui/mixed-text";

// A run with its own `dir` is skipped when the line's direction is read: an Arabic line must have none,
// or a transliteration in it turns the whole line left to right.
const directed = (text: string) => render(<MixedText text={text} />).container.querySelectorAll("[dir]").length;

describe("MixedText direction", () => {
  afterEach(cleanup);

  it("an Arabic sentence with transliterations stays an Arabic sentence", () => {
    expect(directed("تحوّل هَلْ الجملة إلى سؤال. أَنْتَ (anta) لمخاطبة الرجل، وأَنْتِ (anti) لمخاطبة المرأة.")).toBe(0);
  });

  it("a German sentence keeps its Arabic words right to left", () => {
    expect(directed("هَلْ macht aus einem Satz eine Ja-/Nein-Frage.")).toBe(1);
  });
});
