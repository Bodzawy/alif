import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { GuidedSteps } from "@/components/a1/guided/guided-sound-words";
import { getLessonProgress, markExercisePassed, resetLessonProgress } from "@/lib/progress";

// The tick in the side list: a step with every block passed is done, even when no guided run reached its end.
const KEY = "a1/test/dad/step-1";
const blocks = ["a", "b"].map((id) => ({ id, text: id, target: id }));
const page = () => render(<GuidedSteps blocks={blocks} progressKey={KEY} intro="x">{() => null}</GuidedSteps>);

describe("guided step completion", () => {
  afterEach(() => {
    cleanup();
    resetLessonProgress(KEY);
  });

  it("is done once the last open block is passed, without a run to the end", async () => {
    markExercisePassed(KEY, "a");
    page();
    expect(getLessonProgress(KEY).completedAt).toBeUndefined();
    markExercisePassed(KEY, "b");
    await waitFor(() => expect(getLessonProgress(KEY).completedAt).toBeDefined());
  });

  it("ticks a step whose blocks were all passed on an earlier visit", async () => {
    markExercisePassed(KEY, "a");
    markExercisePassed(KEY, "b");
    page();
    await waitFor(() => expect(getLessonProgress(KEY).completedAt).toBeDefined());
  });
});
