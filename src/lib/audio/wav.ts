// Browser-side conversion of a MediaRecorder recording (webm/ogg/mp4…) into
// the format the pronunciation services expect: 16 kHz, mono, 16-bit PCM WAV.
// Ported from masaar: src/lib/audio/wav.ts. Alif addition: the silence before
// and after the speech is cut (trimSilence) – shorter audio, faster evaluation.

import { setRecordingInfo } from "./recording-info";
import { trimSilence } from "./trim-silence";

export const TARGET_SAMPLE_RATE = 16000;

/**
 * TEMPORARY switch for the before/after measurement: localStorage
 * "alif:trim-silence" = "off" sends the recording untrimmed. Remove after the
 * measurement.
 */
export const TRIM_SILENCE_SWITCH = "alif:trim-silence";

function trimSilenceEnabled(): boolean {
  try {
    return window.localStorage.getItem(TRIM_SILENCE_SWITCH) !== "off";
  } catch {
    return true;
  }
}

/**
 * Decoding in a 16 kHz context makes the browser convert the sample rate with its low-pass filter.
 * Until January 2027 the recording was decoded at the device's rate (48 kHz) and then PLAYED into a
 * 16 kHz context, which does not filter: everything above 8 kHz (the hiss of a noisy microphone, half
 * of a ز or س) came back inside the speech at full strength (measured in Chrome: a 10 kHz tone at
 * 0.5 arrived as a 6 kHz tone at 0.5; now 0.009).
 */
export async function blobTo16KhzMonoWav(blob: Blob): Promise<Blob> {
  const input = await blob.arrayBuffer();

  if (typeof OfflineAudioContext === "undefined") {
    throw new Error("AudioContext is not supported.");
  }

  const sampleRate = TARGET_SAMPLE_RATE;
  const decoded = await new OfflineAudioContext(1, 1, sampleRate).decodeAudioData(input);
  const channel = mixToMono(decoded);
  const trimmed = trimSilenceEnabled()
    ? trimSilence(channel, sampleRate)
    : { samples: channel, startMs: 0, endMs: (channel.length / sampleRate) * 1000, originalMs: (channel.length / sampleRate) * 1000 };
  const wav = encodeWav(trimmed.samples, sampleRate);
  setRecordingInfo(wav, {
    recordedMs: trimmed.originalMs,
    sentMs: trimmed.endMs - trimmed.startMs,
    ...("trimmed" in trimmed ? { trimmed: trimmed.trimmed, floor: trimmed.floor, peak: trimmed.peak } : {}),
  });
  return wav;
}

/** One channel: the average of all (the recording is mono; some devices deliver stereo anyway). */
function mixToMono(buffer: AudioBuffer): Float32Array {
  const first = buffer.getChannelData(0);
  if (buffer.numberOfChannels === 1) return first;
  const mono = new Float32Array(first.length);
  for (let c = 0; c < buffer.numberOfChannels; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < mono.length; i++) mono[i]! += data[i]! / buffer.numberOfChannels;
  }
  return mono;
}

export function encodeWav(samples: Float32Array, sampleRate: number): Blob {
  const bytesPerSample = 2;
  const buffer = new ArrayBuffer(44 + samples.length * bytesPerSample);
  const view = new DataView(buffer);

  writeString(view, 0, "RIFF");
  view.setUint32(4, 36 + samples.length * bytesPerSample, true);
  writeString(view, 8, "WAVE");
  writeString(view, 12, "fmt ");
  view.setUint32(16, 16, true); // fmt chunk size
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * bytesPerSample, true); // byte rate
  view.setUint16(32, bytesPerSample, true); // block align
  view.setUint16(34, 16, true); // bits per sample
  writeString(view, 36, "data");
  view.setUint32(40, samples.length * bytesPerSample, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const sample = Math.max(-1, Math.min(1, samples[i] ?? 0));
    view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
    offset += 2;
  }

  return new Blob([buffer], { type: "audio/wav" });
}

function writeString(view: DataView, offset: number, text: string) {
  for (let i = 0; i < text.length; i++) {
    view.setUint8(offset + i, text.charCodeAt(i));
  }
}
