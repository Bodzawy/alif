import { describe, expect, it } from "vitest";

import { guidedReducer, initialGuidedState, previousBlock, type BlockMark, type GuidedState } from "@/components/a1/guided/guided-flow";

const order = ["x", "y", "z"];
const right = (s: GuidedState) => guidedReducer(guidedReducer(guidedReducer(s, { type: "heard", silence: false }), { type: "verdict", verdict: "right" }), { type: "next" });
const repeat = (s: GuidedState, id: string, marks: Record<string, BlockMark> = s.marks) => guidedReducer(s, { type: "repeat", id, order, marks });

describe("repeating one answered block", () => {
  it("before the start: asks only that block, then goes back to the start", () => {
    let s = repeat(initialGuidedState, "y", { x: "done", y: "done" });
    expect(s.queue).toEqual(["y"]);
    expect(previousBlock(s)).toBeNull();
    s = right(s);
    expect(s.stage).toBe("idle");
    expect(s.queue).toEqual([]);
    expect(s.marks).toEqual({ x: "done", y: "done" });
  });

  it("after the end: asks only that block, then is finished again", () => {
    let s = guidedReducer(initialGuidedState, { type: "start", order, marks: {} });
    s = right(right(right(s)));
    expect(right(repeat(s, "x")).stage).toBe("finished");
  });

  it("during a run: that block first, then on where the run was", () => {
    let s = guidedReducer(initialGuidedState, { type: "start", order, marks: {} });
    s = repeat(right(s), "x");
    expect(s.queue).toEqual(["x", "y", "z"]);
    expect(right(s).queue).toEqual(["y", "z"]);
  });

  it("another choice while repeating replaces it", () => {
    const s = repeat(repeat(initialGuidedState, "x", { x: "done", y: "done" }), "y");
    expect(s.queue).toEqual(["y"]);
    expect(right(s).stage).toBe("idle");
  });
});
