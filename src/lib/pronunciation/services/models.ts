import "server-only";

import { internalApiKey, iqraUrl, tanwinUrl } from "../config";
import { tanwinInPhones } from "../tanwin-model";
import type { IqraResult, TanwinResult } from "../types";

// Client for the self-hosted IQRA (phoneme recognition) model service. Ported
// from the original /api/pronunciation route: same /predict endpoint, same
// multipart field ("audio", filename voice.wav), same X-Internal-Api-Key header
// and the same 8-second timeout. Best effort: a failure returns null and the
// assessment continues without IQRA's data. (The original also called the
// MASAAR letter classifier; its result never decided `passed`, so Alif dropped it.)

// Kept at 8 s: in the production log (Oct 2026) 57 of 440 answered requests
// took over 4 s in total, so a 4 s limit could cut off IQRA answers that
// arrive in time today and turn them into "Nicht eindeutig". /api/pronunciation
// now logs IQRA's own time (timings.iqraMs); lower this only when those show
// IQRA answers well within the new limit.
export const MODEL_TIMEOUT_MS = 8_000;

type ModelService = "IQRA";

async function postAudioToModel(
  service: ModelService,
  baseUrl: string | undefined,
  audioBuffer: Buffer,
  /** Cancels the request when its answer is no longer needed (not logged as an error). */
  signal?: AbortSignal
): Promise<unknown | null> {
  if (!baseUrl) {
    console.warn(`${service} URL is not configured.`);
    return null;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), MODEL_TIMEOUT_MS);
  const cancel = () => controller.abort();
  signal?.addEventListener("abort", cancel);

  try {
    const formData = new FormData();
    formData.append("audio", new Blob([new Uint8Array(audioBuffer)]), "voice.wav");

    const apiKey = internalApiKey();
    const response = await fetch(`${baseUrl}/predict`, {
      method: "POST",
      body: formData,
      signal: controller.signal,
      // Only sent when INTERNAL_API_KEY is configured. The services ignore the
      // header when they have no key of their own, so local development works.
      headers: apiKey ? { "X-Internal-Api-Key": apiKey } : undefined,
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(`${service} returned ${response.status}.`);
      return null;
    }

    return await response.json();
  } catch (error) {
    if (signal?.aborted) return null;
    const reason =
      error instanceof Error && error.name === "AbortError"
        ? `timed out after ${MODEL_TIMEOUT_MS / 1000} seconds`
        : error;
    console.error(`${service} ERROR:`, reason);
    return null;
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener("abort", cancel);
  }
}

export async function assessIqra(audioBuffer: Buffer, signal?: AbortSignal): Promise<IqraResult | null> {
  const result = await postAudioToModel("IQRA", iqraUrl(), audioBuffer, signal);
  if (!result || typeof result !== "object") return null;
  const data = result as IqraResult & { ok?: boolean; error?: unknown };
  if (data.ok === false) {
    // E.g. "The recording is silent or too quiet": the log must say why IQRA has no phonemes.
    console.warn("IQRA could not analyse the recording:", data.error ?? "no reason given");
    return null;
  }

  return {
    sequence: data.sequence,
    phonemes: Array.isArray(data.phonemes)
      ? data.phonemes.filter((phoneme): phoneme is string => typeof phoneme === "string")
      : [],
    duration: data.duration,
  };
}

// The Tanwin model (services/tanwin) answers in about a second on the server's CPU; it waits in a queue
// when several learners speak at once. After this long the Tanwin is simply not judged.
export const TANWIN_TIMEOUT_MS = 6_000;

/**
 * Asks the Tanwin model what it heard (the learner's WAV as the body). Best effort like IQRA:
 * null when it is not running, too slow or cannot read the recording – the Tanwin is then not judged.
 */
export async function assessTanwin(audioBuffer: Buffer, target: string, signal?: AbortSignal): Promise<TanwinResult | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TANWIN_TIMEOUT_MS);
  const cancel = () => controller.abort();
  signal?.addEventListener("abort", cancel);
  try {
    const apiKey = internalApiKey();
    const response = await fetch(`${tanwinUrl()}/predict`, {
      method: "POST",
      body: new Uint8Array(audioBuffer),
      signal: controller.signal,
      headers: { "Content-Type": "audio/wav", ...(apiKey ? { "X-Internal-Api-Key": apiKey } : {}) },
      cache: "no-store",
    });
    if (!response.ok) {
      console.error(`TANWIN model returned ${response.status}.`);
      return null;
    }
    const data = (await response.json()) as { ok?: boolean; phones?: unknown; error?: unknown };
    if (data.ok === false || !Array.isArray(data.phones)) {
      console.warn("TANWIN model could not analyse the recording:", data.error ?? "no reason given");
      return null;
    }
    const phones = data.phones.filter((phone): phone is string => typeof phone === "string");
    return { phones, heard: tanwinInPhones(phones, target) };
  } catch (error) {
    if (signal?.aborted) return null;
    const reason = error instanceof Error && error.name === "AbortError" ? `timed out after ${TANWIN_TIMEOUT_MS / 1000} seconds` : error;
    console.error("TANWIN model ERROR:", reason);
    return null;
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener("abort", cancel);
  }
}
