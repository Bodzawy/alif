// Hands-free recording for A0: detects when the student starts and stops
// speaking, so an attempt ends on its own instead of with a "Stopp" tap.
// The decision logic (createSpeechGate) is pure and unit-tested; the browser
// part only feeds it microphone levels.

export const VOICE_ACTIVITY = {
  /** Silence after speech that ends the attempt. */
  endSilenceMs: 700,
  /** Sound must stay above the threshold this long to count as speech (ignores clicks). */
  minSpeechMs: 120,
  /** Listening windows without speech are discarded and restarted after this long. */
  idleWindowMs: 3000,
  /** Lowest RMS level that can count as speech. */
  minLevel: 0.015,
  /**
   * Speech must be this many times louder than the background. Simulated on 24 recorded words in white,
   * pink and hum noise (January 2027): 1.8 kept every word whole from 4.4 times the noise upwards and never
   * took noise alone for speech; 2 and more missed words on a noisy microphone, less waited longer.
   */
  noiseFactor: 1.8,
} as const;

const POLL_MS = 30;

export type SpeechEvent = "speech-start" | "speech-end" | null;

export type SpeechGateOptions = { endSilenceMs: number; minSpeechMs: number; minLevel: number; noiseFactor: number };

/** How far back the gate looks for the background level. */
const FLOOR_WINDOW_MS = 5000;
/** The background is the lowest level that held for this many readings (one low reading proves nothing). */
const FLOOR_FRAMES = 3;
/** Louder than this is never taken for background: a voice that starts at once and does not pause. */
const MAX_FLOOR = 0.05;
/** Speech is found this far back, once the first pause after it shows how loud the background is. */
const LOOK_BACK_MS = 1500;

/**
 * Speech = clearly louder than the background. The background is measured all the time, also while it is
 * loud: until January 2027 it was only learned from readings that were NOT loud, so a microphone whose
 * hiss lay above minLevel from the start counted as speech at once and for ever. Every recording then
 * ran to its maximum length from the first moment, and a word said late was cut off in the middle.
 */
export function createSpeechGate(options: SpeechGateOptions = VOICE_ACTIVITY) {
  /** 0: not known yet – then minLevel alone decides. */
  let noise = 0;
  let readings: Array<{ level: number; at: number }> = [];
  let lastVoiceAt = 0;
  let endedAt = -Infinity;
  let speaking = false;

  const background = () => {
    let floor = Infinity;
    for (let i = FLOOR_FRAMES - 1; i < readings.length; i++) {
      let loudest = 0;
      let silent = false;
      for (let j = i - FLOOR_FRAMES + 1; j <= i; j++) {
        const { level } = readings[j]!;
        // Exactly 0: the microphone is not delivering yet, not a quiet room.
        if (level === 0) silent = true;
        if (level > loudest) loudest = level;
      }
      if (!silent && loudest < floor) floor = loudest;
    }
    return floor === Infinity ? 0 : Math.min(floor, MAX_FLOOR);
  };

  /** The last loud reading of a sound that lasted minSpeechMs, or null. */
  const recentSpeech = (threshold: number, now: number): number | null => {
    let since: number | null = null;
    let last: number | null = null;
    for (const { level, at } of readings) {
      if (at <= endedAt || at < now - LOOK_BACK_MS) continue;
      if (level < threshold) {
        since = null;
        continue;
      }
      since ??= at;
      if (at - since >= options.minSpeechMs) last = at;
    }
    return last;
  };

  return {
    get speaking() {
      return speaking;
    },
    /** The background level (RMS); speech must be noiseFactor times louder. */
    get noise() {
      return noise;
    },
    update(level: number, now: number): SpeechEvent {
      readings.push({ level, at: now });
      if (readings[0]!.at < now - FLOOR_WINDOW_MS) readings = readings.filter(({ at }) => at >= now - FLOOR_WINDOW_MS);
      noise = background();
      const threshold = Math.max(options.minLevel, noise * options.noiseFactor);

      if (!speaking) {
        const last = recentSpeech(threshold, now);
        if (last === null) return null;
        speaking = true;
        lastVoiceAt = last;
        return "speech-start";
      }

      if (level >= threshold) {
        lastVoiceAt = now;
        return null;
      }
      if (now - lastVoiceAt < options.endSilenceMs) return null;
      speaking = false;
      endedAt = now;
      return "speech-end";
    },
  };
}

export type VoiceActivityWatcher = {
  stop: () => void;
  /** TEMPORARY (diagnosis.ts): the loudest level since the last call, and the noise floor; resets the loudest. */
  levels?: () => { maxLevel: number; noise: number };
};

/**
 * Watches the microphone level of `stream`. Resolves to null when the browser
 * cannot analyse audio right now (no Web Audio, or an AudioContext that stays
 * suspended because the page has not had a user gesture yet) – the caller then
 * falls back to a fixed-length recording.
 */
export async function watchVoiceActivity(
  stream: MediaStream,
  onEvent: (event: Exclude<SpeechEvent, null>) => void
): Promise<VoiceActivityWatcher | null> {
  const AudioContextConstructor =
    typeof window === "undefined"
      ? undefined
      : window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextConstructor) return null;

  let context: AudioContext;
  try {
    context = new AudioContextConstructor();
  } catch {
    return null;
  }

  if (context.state !== "running") {
    // Without a user gesture resume() never settles in some browsers.
    await Promise.race([context.resume().catch(() => undefined), new Promise((resolve) => setTimeout(resolve, 300))]);
  }
  if (context.state !== "running") {
    await context.close().catch(() => undefined);
    return null;
  }

  const source = context.createMediaStreamSource(stream);
  const analyser = context.createAnalyser();
  analyser.fftSize = 1024;
  source.connect(analyser);
  const samples = new Float32Array(analyser.fftSize);
  const gate = createSpeechGate();
  let maxLevel = 0;

  const interval = setInterval(() => {
    analyser.getFloatTimeDomainData(samples);
    let sum = 0;
    for (const sample of samples) sum += sample * sample;
    const level = Math.sqrt(sum / samples.length);
    if (level > maxLevel) maxLevel = level;
    const event = gate.update(level, Date.now());
    if (event) onEvent(event);
  }, POLL_MS);

  return {
    levels() {
      const loudest = maxLevel;
      maxLevel = 0;
      return { maxLevel: loudest, noise: gate.noise };
    },
    stop() {
      clearInterval(interval);
      source.disconnect();
      void context.close().catch(() => undefined);
    },
  };
}
