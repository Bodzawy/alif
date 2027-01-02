import { describe, expect, it } from "vitest";

import { translate } from "@/i18n/translate";
import { asWritten } from "@/lib/arabic/written-meaning";

describe("meaning under a dictation word", () => {
  it("shows the Sukun the learner writes instead of the Shadda", () => {
    expect(asWritten(translate("heiß", "ar"), "حَارْ")).toBe("حارْ");
    expect(asWritten(translate("heiß", "de"), "حَارْ")).toBe("heiß");
  });

  it("leaves other words alone", () => {
    expect(asWritten("حارّ", "حَارّ")).toBe("حارّ");
    expect(asWritten("خسّ", "حَارْ")).toBe("خسّ");
  });
});
