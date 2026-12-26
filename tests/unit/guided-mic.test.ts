import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { GUIDED_VAD, openGuidedMic } from "@/lib/audio/guided-mic";

// The guided mode's microphone (src/lib/audio/guided-mic.ts) with a fake browser: when the phone's
// microphone stops (its track ended, the recorder fails, the audio context stays stopped), record()
// answers "unavailable" instead of never answering – the page used to wait for ever ("the sound stopped").

class FakeTrack extends EventTarget {
  readyState: "live" | "ended" = "live";
  stop() {
    this.readyState = "ended";
  }
  end() {
    this.readyState = "ended";
    this.dispatchEvent(new Event("ended"));
  }
}

const browser = {
  track: new FakeTrack(),
  contextState: "running" as AudioContextState | "interrupted",
  resumeWorks: true,
  recorderThrows: false,
  startThrows: false,
};

class FakeAudioContext {
  get state() {
    return browser.contextState;
  }
  resume() {
    if (browser.resumeWorks) browser.contextState = "running";
    return Promise.resolve();
  }
  close() {
    return Promise.resolve();
  }
  createMediaStreamSource() {
    return { connect: () => undefined, disconnect: () => undefined };
  }
  createAnalyser() {
    // Always quiet: the tests that need speech are not about the microphone failing.
    return { fftSize: 1024, getFloatTimeDomainData: (samples: Float32Array) => samples.fill(0) };
  }
}

class FakeMediaRecorder {
  state: "inactive" | "recording" = "inactive";
  mimeType = "audio/webm";
  ondataavailable: ((event: { data: Blob }) => void) | null = null;
  onstop: (() => void) | null = null;
  onerror: (() => void) | null = null;
  constructor() {
    if (browser.recorderThrows) throw new Error("NotSupportedError");
  }
  start() {
    if (browser.startThrows) throw new Error("InvalidStateError: the stream is inactive");
    this.state = "recording";
  }
  stop() {
    this.state = "inactive";
    setTimeout(() => this.onstop?.(), 0);
  }
}

beforeEach(() => {
  vi.useFakeTimers();
  Object.assign(browser, { track: new FakeTrack(), contextState: "running", resumeWorks: true, recorderThrows: false, startThrows: false });
  vi.stubGlobal("AudioContext", FakeAudioContext);
  vi.stubGlobal("MediaRecorder", FakeMediaRecorder);
  Object.defineProperty(navigator, "mediaDevices", {
    configurable: true,
    value: { getUserMedia: async () => ({ getAudioTracks: () => [browser.track], getTracks: () => [browser.track] }) },
  });
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

async function recordOnce(during?: () => void) {
  const mic = await openGuidedMic();
  const result = mic.record(new AbortController().signal);
  during?.();
  await vi.advanceTimersByTimeAsync(GUIDED_VAD.noSpeechMs + 100);
  return result;
}

describe("guided microphone", () => {
  it("quiet room, working microphone: silence (as before)", async () => {
    expect(await recordOnce()).toMatchObject({ kind: "silence" });
  });

  it("the track ended before (a call, another app, the lock screen): unavailable at once", async () => {
    const mic = await openGuidedMic();
    browser.track.end();
    expect(await mic.record(new AbortController().signal)).toEqual({ kind: "unavailable" });
  });

  it("the track ends while listening: unavailable", async () => {
    expect(await recordOnce(() => browser.track.end())).toEqual({ kind: "unavailable" });
  });

  it("the recorder cannot be created or started: unavailable (record() never throws)", async () => {
    browser.recorderThrows = true;
    expect(await recordOnce()).toEqual({ kind: "unavailable" });
    browser.recorderThrows = false;
    browser.startThrows = true;
    expect(await recordOnce()).toEqual({ kind: "unavailable" });
  });

  it("a stopped audio context is started again; when it stays stopped nothing could be heard: unavailable", async () => {
    browser.contextState = "suspended";
    expect(await recordOnce()).toMatchObject({ kind: "silence" }); // resume() worked
    browser.contextState = "interrupted";
    browser.resumeWorks = false;
    expect(await recordOnce()).toEqual({ kind: "unavailable" });
  });

  it("cancelled: null (the flow stopped it itself)", async () => {
    const mic = await openGuidedMic();
    const controller = new AbortController();
    const result = mic.record(controller.signal);
    controller.abort();
    await vi.advanceTimersByTimeAsync(10);
    expect(await result).toBeNull();
  });
});
