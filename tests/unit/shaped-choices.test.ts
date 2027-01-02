import { describe, expect, it } from "vitest";

import { a1Entries } from "@/data/a1";
import { gapTask } from "@/lib/arabic/gap";
import { letterForm } from "@/lib/arabic/letter-form";
import { isVowelTiles, mixedChoices, mixedKey } from "@/lib/arabic/shaped-choices";

describe("shaped tiles of the gap exercises", () => {
  it("every mixed gap of every A1 lesson has six different tiles, exactly one of them right", () => {
    let checked = 0;
    for (const { lesson } of a1Entries()) {
      for (const step of lesson.steps) {
        if (step.kind !== "gaps" || !step.gaps.repeat) continue;
        for (const item of step.gaps.items) {
          if (item.gapChoices) continue;
          const task = gapTask(item);
          task.gaps.forEach((gap) => {
            const choices = item.choices ?? step.gaps.choices;
            if (!isVowelTiles(choices, gap.answer)) return;
            const form = letterForm(task.tiles, gap.index);
            const offered = mixedChoices(choices, gap.answer, form, item.id);
            expect(new Set(offered.map((c) => c.label)).size, item.id).toBe(6);
            expect(offered.filter((c) => c.key === mixedKey(gap.answer, form)), item.id).toHaveLength(1);
            checked++;
          });
        }
      }
    }
    expect(checked).toBeGreaterThan(100);
  });

  it("does not shape tiles of different letters", () => {
    expect(isVowelTiles(["ا", "و", "ي"], "ا")).toBe(false);
    expect(isVowelTiles(["بَ", "تَ", "ثَ"], "بَ")).toBe(false);
    expect(isVowelTiles(["أَ", "إِ", "أُ", "أْ"], "إِ")).toBe(true);
  });
});
