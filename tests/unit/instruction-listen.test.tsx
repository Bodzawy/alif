import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const tts = vi.hoisted(() => ({ speakLocal: vi.fn(async () => undefined), speakArabic: vi.fn(async () => undefined) }));
vi.mock("@/lib/tts/player", () => tts);

import { InstructionTranslation } from "@/components/a1/instruction-translation";
import { a1Entries } from "@/data/a1";
import { translate } from "@/i18n/translate";
import { isAllowedTtsText } from "@/lib/pronunciation/targets";

afterEach(cleanup);

describe("«استمع» next to the instruction of a grammar rule", () => {
  it("reads the instruction in the learner's language", () => {
    render(<InstructionTranslation german="Anhören" listen />);
    fireEvent.click(screen.getByTestId("step-instruction-listen"));
    expect(tts.speakLocal).toHaveBeenCalledWith("Anhören");
  });

  it("every grammar rule's instruction may be spoken, in German and in Arabic", () => {
    const rules = a1Entries().flatMap(({ lesson }) => lesson.steps.flatMap((s) => (s.kind === "table" && s.instruction ? [s.instruction.german] : [])));
    expect(rules.length).toBeGreaterThan(0);
    for (const german of rules) {
      expect(isAllowedTtsText(german), german).toBe(true);
      expect(isAllowedTtsText(translate(german, "ar")), german).toBe(true);
    }
  });
});
