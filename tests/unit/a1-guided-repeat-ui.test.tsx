import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { GuidedSteps } from "@/components/a1/guided/guided-sound-words";
import { markExercisePassed } from "@/lib/progress";

// The microphone answers with speech, the evaluation says "right".
const recorded = vi.fn();
vi.mock("@/lib/audio/guided-mic", () => ({
  openGuidedMic: async () => ({ record: async () => (recorded(), { kind: "speech" }), release: () => undefined }),
}));
vi.mock("@/components/a1/guided/evaluate", () => ({ evaluateUtterance: async () => "right", silenceFeedback: () => null }));
vi.mock("@/lib/tts/player", () => ({ speechUrl: async () => "a", localSpeechUrl: async () => "b" }));
vi.mock("@/lib/audio/narration", () => ({
  readMuted: () => false,
  createNarrator: () => ({ unlock() {}, stop() {}, setMuted() {}, playUrl: async () => "ended" }),
}));

const blocks = ["x", "y", "z"].map((id) => ({ id, text: id, target: id }));

afterEach(cleanup);

describe('"Wiederholen" on an answered block', () => {
  it("asks only that block and returns to the start card", async () => {
    markExercisePassed("repeat-test", "x");
    markExercisePassed("repeat-test", "y");
    render(
      <GuidedSteps blocks={blocks} progressKey="repeat-test" intro="Los">
        {(guided) => <div>{blocks.map((b) => <div key={b.id}>{guided?.frame(b.id, <p>{b.id}</p>)}</div>)}</div>}
      </GuidedSteps>
    );
    expect(screen.queryByTestId("repeat-z")).toBeNull(); // not answered yet
    fireEvent.click(screen.getByTestId("repeat-y"));
    await waitFor(() => expect(screen.getByTestId("guided-step").dataset.active).toBe("y"));
    await waitFor(() => expect(screen.getByTestId("guided-step").dataset.mode).toBe("start"), { timeout: 4000 });
    expect(recorded).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId("repeat-y")).toBeTruthy();
  });
});
