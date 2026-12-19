import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/tts/player", () => ({
  speechUrl: async () => "blob:line",
  localSpeechUrl: async () => "blob:line",
}));

import { MAX_LINE_MS, MAX_PLAYING_MS, speakLine } from "@/components/a1/dialogue/speak";
import type { Narrator } from "@/lib/audio/narration";

/** A narrator whose clip starts after `startAfter` ms and ends after `lasts` more ms (never starts when startAfter is null). */
function fake(startAfter: number | null, lasts: number) {
  let finish: ((r: "ended" | "interrupted") => void) | null = null;
  const stop = vi.fn(() => finish?.("interrupted"));
  const narrator = {
    playUrl: (_url: string, onStart?: () => void) =>
      new Promise<"ended" | "skipped" | "interrupted">((resolve) => {
        finish = resolve;
        if (startAfter === null) return;
        setTimeout(() => {
          onStart?.();
          setTimeout(() => resolve("ended"), lasts);
        }, startAfter);
      }),
    stop,
  } as unknown as Narrator;
  return { narrator, stop };
}

describe("speakLine time limits", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("lets a line longer than 10 s play to its end once it has started", async () => {
    const { narrator, stop } = fake(500, 14_000);
    const result = speakLine(narrator, "نص", "male-2", new AbortController().signal);
    await vi.advanceTimersByTimeAsync(500 + 14_000);
    expect(await result).toBe("ended");
    expect(stop).not.toHaveBeenCalled();
  });

  it("skips a line that never starts, after 10 s", async () => {
    const { narrator, stop } = fake(null, 0);
    const result = speakLine(narrator, "نص", "male-2", new AbortController().signal);
    await vi.advanceTimersByTimeAsync(MAX_LINE_MS + 10);
    expect(await result).toBe("skipped");
    expect(stop).toHaveBeenCalled();
  });

  it("stops a clip that starts but never ends, after the safety limit", async () => {
    const { narrator, stop } = fake(100, 10_000_000);
    const result = speakLine(narrator, "نص", "male-2", new AbortController().signal);
    await vi.advanceTimersByTimeAsync(100 + MAX_PLAYING_MS + 10);
    expect(await result).toBe("interrupted");
    expect(stop).toHaveBeenCalled();
  });
});
