// Microphone for the guided mode of A1 · Schritt 2: opened ONCE on the start
// tap (browsers allow it only after a gesture), then one utterance at a time is
// recorded and cut by simple voice detection (RMS level from an AnalyserNode,
// the existing speech gate of voice-activity.ts).

import { MIC_CONSTRAINTS, recordingSupported } from "./recording";
import { createSpeechGate, VOICE_ACTIVITY } from "./voice-activity";

/**
 * Unprocessed audio, exactly as the button mode (MIC_CONSTRAINTS from recording.ts).
 * The browser filters distorted the short sounds: the same أُ that IQRA heard as
 * "< uu" from a raw recording came back as "h aa" from guided mode, because noise
 * suppression and gain control smear the glottal stop, and echo cancellation – still
 * adapting to the model sound that just played – swallowed the start of the child's answer.
 */
export const GUIDED_MIC_CONSTRAINTS: MediaTrackConstraints = MIC_CONSTRAINTS;

/** Voice detection – to be tuned on real children's voices. */
export const GUIDED_VAD = {
  /**
   * Stop this long after the child stopped speaking. Every ms here is waited
   * before the evaluation can even start; 700 ms is the value A0 uses
   * (VOICE_ACTIVITY), well above the quiet closure inside a word (≤ 120 ms).
   */
  endSilenceMs: 700,
  /** Stop at the latest this long after speech started. */
  maxSpeechMs: 4000,
  /** No speech within this time: "no answer" (the evaluation is not called). */
  noSpeechMs: 5000,
  /** Sound must stay above the threshold this long to count as speech (ignores clicks). */
  minSpeechMs: 120,
  /** Lowest RMS level that can count as speech … */
  minLevel: 0.015,
  /** … and it must be this many times louder than the background (why 1.8: voice-activity.ts). */
  noiseFactor: VOICE_ACTIVITY.noiseFactor,
  /** How often the level is read. */
  pollMs: 30,
} as const;

/**
 * `unavailable`: the microphone stopped working while the page was open – its track ended (a phone
 * call, another app took it, the lock screen), the recorder failed, or the audio context stayed
 * stopped so nothing could be heard. The flow must not wait for it (it waited for ever before).
 */
export type Utterance =
  /** capped: the speech never ended within maxSpeechMs – the microphone never heard a quiet moment (noise). */
  | { kind: "speech"; blob: Blob; mimeType: string; capped?: boolean }
  /** maxLevel / noise (RMS): the loudest sound of the waiting time and the noise floor – why no speech was found. */
  | { kind: "silence"; maxLevel?: number; noise?: number }
  | { kind: "unavailable" };

export type GuidedMic = {
  /** Records one utterance; resolves null when cancelled through `signal`. Never rejects. */
  record: (signal: AbortSignal) => Promise<Utterance | null>;
  /** Stops the tracks (the browser's microphone indicator turns off) and closes the audio context. */
  release: () => void;
};

export class MicUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MicUnavailableError";
  }
}

/** Call from the tap handler. Throws MicUnavailableError when the microphone is denied, missing or unsupported. */
export async function openGuidedMic(): Promise<GuidedMic> {
  const AudioContextCtor =
    typeof window === "undefined" ? undefined : window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!recordingSupported() || !AudioContextCtor) throw new MicUnavailableError("unsupported");
  // Created inside the gesture, so it may start running.
  const context = new AudioContextCtor();
  void context.resume().catch(() => undefined);
  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: GUIDED_MIC_CONSTRAINTS });
  } catch (error) {
    void context.close().catch(() => undefined);
    throw new MicUnavailableError(error instanceof Error ? error.name : "denied");
  }
  const source = context.createMediaStreamSource(stream);
  const analyser = context.createAnalyser();
  analyser.fftSize = 1024;
  source.connect(analyser);
  const samples = new Float32Array(analyser.fftSize);
  let released = false;

  const level = () => {
    analyser.getFloatTimeDomainData(samples);
    let sum = 0;
    for (const sample of samples) sum += sample * sample;
    return Math.sqrt(sum / samples.length);
  };

  const tracks = stream.getAudioTracks();

  return {
    record(signal) {
      return new Promise((resolve) => {
        if (released || signal.aborted) return resolve(null);
        if (!tracks.some((track) => track.readyState === "live")) return resolve({ kind: "unavailable" });
        // A phone suspends the context after a call or the lock screen ("interrupted"): run it again.
        if (context.state !== "running") void context.resume().catch(() => undefined);
        let recorder: MediaRecorder;
        try {
          recorder = new MediaRecorder(stream);
        } catch {
          return resolve({ kind: "unavailable" });
        }
        const chunks: Blob[] = [];
        const gate = createSpeechGate({ endSilenceMs: GUIDED_VAD.endSilenceMs, minSpeechMs: GUIDED_VAD.minSpeechMs, minLevel: GUIDED_VAD.minLevel, noiseFactor: GUIDED_VAD.noiseFactor });
        let outcome: "speech" | "silence" | "aborted" | "unavailable" | null = null;
        let maxTimer: ReturnType<typeof setTimeout> | null = null;
        // For the learner's hint (diagnosis.ts): the loudest sound heard, and whether the speech never ended.
        let maxLevel = 0;
        let capped = false;
        const noSpeechTimer = setTimeout(() => finish("silence"), GUIDED_VAD.noSpeechMs);
        const poll = setInterval(() => {
          const current = level();
          if (current > maxLevel) maxLevel = current;
          const event = gate.update(current, Date.now());
          if (event === "speech-start") {
            clearTimeout(noSpeechTimer);
            maxTimer = setTimeout(() => {
              capped = true;
              finish("speech");
            }, GUIDED_VAD.maxSpeechMs);
          } else if (event === "speech-end") finish("speech");
        }, GUIDED_VAD.pollMs);
        const onAbort = () => finish("aborted");
        const onEnded = () => finish("unavailable");
        signal.addEventListener("abort", onAbort);
        tracks.forEach((track) => track.addEventListener("ended", onEnded));

        function finish(kind: "speech" | "silence" | "aborted" | "unavailable") {
          if (outcome) return;
          // Silence from a context that never ran again is not the child's silence: nothing could be heard.
          outcome = kind === "silence" && context.state !== "running" ? "unavailable" : kind;
          clearTimeout(noSpeechTimer);
          if (maxTimer) clearTimeout(maxTimer);
          clearInterval(poll);
          signal.removeEventListener("abort", onAbort);
          tracks.forEach((track) => track.removeEventListener("ended", onEnded));
          if (recorder.state === "recording") {
            try {
              recorder.stop();
              return;
            } catch {
              // fall through: settle now
            }
          }
          settle();
        }
        function settle() {
          if (outcome === "speech" && chunks.length > 0)
            resolve({ kind: "speech", blob: new Blob(chunks, { type: recorder.mimeType || "audio/webm" }), mimeType: recorder.mimeType, capped });
          else if (outcome === "aborted") resolve(null);
          else if (outcome === "unavailable") resolve({ kind: "unavailable" });
          else resolve({ kind: "silence", maxLevel, noise: gate.noise });
        }
        recorder.ondataavailable = (event) => {
          if (event.data.size > 0) chunks.push(event.data);
        };
        recorder.onstop = settle;
        recorder.onerror = () => finish("unavailable");
        try {
          recorder.start();
        } catch {
          finish("unavailable");
        }
      });
    },
    release() {
      if (released) return;
      released = true;
      stream.getTracks().forEach((track) => track.stop());
      source.disconnect();
      void context.close().catch(() => undefined);
    },
  };
}
