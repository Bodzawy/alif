import { describe, expect, it } from "vitest";

import { newSegmentKeys, segmentKeys } from "@/components/a1/table/rule-animation";
import { a2Samir } from "@/data/a2/unit-2/usrat-sameer";
import type { RuleFrame, RuleRole } from "@/data/types";

const f = (...rows: string[][]): RuleFrame => ({ caption: "x", rows: rows.map((segs) => ({ segs: segs.map((t) => ({ t, role: "plain" as RuleRole })) })) });

describe("rule animation – which pieces appear", () => {
  it("everything is new in the first step", () => {
    expect(newSegmentKeys(f(["أ", "ب"]), undefined)).toHaveLength(2);
  });

  it("pieces that were there stay still; only the added piece appears", () => {
    expect(newSegmentKeys(f(["أ", "ب"], ["ج"]), f(["أ", "ب"]))).toEqual(["1|ج|0"]);
  });

  it("a piece put in front of the others does not appear again", () => {
    expect(newSegmentKeys(f(["لَيْسَ", "أ", "ب"]), f(["أ", "ب"]))).toEqual(["0|لَيْسَ|0"]);
  });

  it("the same text twice in a row gets two different keys", () => {
    const keys = segmentKeys({ segs: [{ t: "أ", role: "plain" }, { t: "أ", role: "plain" }] }, 0);
    expect(new Set(keys).size).toBe(2);
  });
});

describe("A2 lesson 2 – the grammar animations", () => {
  const steps = a2Samir.steps.filter((step) => step.kind === "table" && step.animation);

  it("has an animation on every rule step", () => {
    expect(steps.map((s) => s.navLabel)).toEqual(["Regel ١ ٢", "Regel ٣", "Regel ٤", "Besitz", "لَيْسَ"]);
  });

  it("every scene has steps with a caption and at least one piece, and every colour used is explained", () => {
    for (const step of steps) {
      if (step.kind !== "table" || !step.animation) continue;
      for (const scene of step.animation.scenes) {
        expect(scene.frames.length).toBeGreaterThan(0);
        for (const frame of scene.frames) {
          expect(frame.caption.trim()).not.toBe("");
          expect(frame.rows.length).toBeGreaterThan(0);
          for (const row of frame.rows) {
            expect(row.segs.length).toBeGreaterThan(0);
            for (const seg of row.segs) {
              expect(seg.t.trim()).not.toBe("");
              if (seg.role !== "plain") expect(scene.legend[seg.role], `${scene.id}: ${seg.role}`).toBeTruthy();
            }
          }
        }
      }
    }
  });

  it("each step shows something new (no two steps in a row are the same)", () => {
    for (const step of steps) {
      if (step.kind !== "table" || !step.animation) continue;
      for (const scene of step.animation.scenes) {
        scene.frames.forEach((frame, n) => {
          if (n > 0) expect(newSegmentKeys(frame, scene.frames[n - 1])).not.toHaveLength(0);
        });
      }
    }
  });
});
