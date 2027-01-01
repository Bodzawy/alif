import { afterEach, describe, expect, it, vi } from "vitest";

import { blobTo16KhzMonoWav } from "@/lib/audio/wav";

// The browser filters out what 16 kHz cannot carry only when it DECODES into a 16 kHz context. Playing a
// 48 kHz buffer into one folded the microphone's hiss back into the speech (January 2027).
describe("blobTo16KhzMonoWav", () => {
  afterEach(() => vi.unstubAllGlobals());

  function stubDecoder(channels: number[][]) {
    const contexts: number[][] = [];
    vi.stubGlobal(
      "OfflineAudioContext",
      class {
        constructor(...args: number[]) {
          contexts.push(args);
        }
        async decodeAudioData() {
          return { numberOfChannels: channels.length, getChannelData: (c: number) => Float32Array.from(channels[c]!) };
        }
      }
    );
    return contexts;
  }
  const blob = () => ({ arrayBuffer: async () => new ArrayBuffer(8) }) as unknown as Blob;
  const samplesOf = async (wav: Blob) => {
    const buffer = await new Promise<ArrayBuffer>((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as ArrayBuffer);
      reader.readAsArrayBuffer(wav);
    });
    const view = new DataView(buffer);
    return { rate: view.getUint32(24, true), samples: Array.from({ length: (buffer.byteLength - 44) / 2 }, (_, i) => view.getInt16(44 + i * 2, true) / 0x7fff) };
  };

  it("decodes straight into 16 kHz, in one context", async () => {
    const contexts = stubDecoder([[0.5, 0.25]]);
    const { rate, samples } = await samplesOf(await blobTo16KhzMonoWav(blob()));
    expect(contexts).toEqual([[1, 1, 16000]]);
    expect(rate).toBe(16000);
    expect(samples[0]).toBeCloseTo(0.5, 3);
    expect(samples[1]).toBeCloseTo(0.25, 3);
  });

  it("averages a stereo recording", async () => {
    stubDecoder([[0.5, 0], [0.1, 0.4]]);
    const { samples } = await samplesOf(await blobTo16KhzMonoWav(blob()));
    expect(samples[0]).toBeCloseTo(0.3, 3);
    expect(samples[1]).toBeCloseTo(0.2, 3);
  });
});
