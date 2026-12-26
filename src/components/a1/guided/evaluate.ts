import { recordingInfo } from "@/lib/audio/recording-info";
import { blobTo16KhzMonoWav } from "@/lib/audio/wav";
import type { Utterance } from "@/lib/audio/guided-mic";
import { PronunciationRequestError, REQUEST_TIMEOUT_MS, submitRecording, toStudentFeedback, type StudentFeedback } from "@/lib/pronunciation/client";
import { errorDiagnosis, silenceDiagnosis, type DiagnosisContext } from "@/lib/pronunciation/diagnosis";
import { API_ERROR_MESSAGES } from "@/lib/pronunciation/errors";

/** Azure heard no clear speech (422): a wrong answer, but the learner should know why it was repeated. */
export const UNCLEAR_FEEDBACK: StudentFeedback = {
  passed: false,
  tone: "neutral",
  headline: "Nicht eindeutig",
  tip: API_ERROR_MESSAGES.unclear_audio,
  ruleMessage: "",
  rule: "unclear_audio",
  accuracy: null,
  analysisUnavailable: false,
};

/**
 * TEMPORARY (diagnosis.ts): no speech within 5 s – the guided mode replayed the word without a word of
 * explanation. With SHOW_DIAGNOSIS this answer explains why (nothing heard, a quiet voice, noise).
 */
export function silenceFeedback(silence: Extract<Utterance, { kind: "silence" }>): StudentFeedback {
  return { ...UNCLEAR_FEEDBACK, rule: "no_speech", diagnosis: silenceDiagnosis(silence) };
}

/** right: passed (the rule that shows "مُمْتَاز" today); wrong: not passed or not understood; error: network / server. */
export type Verdict = "right" | "wrong" | "error" | "aborted";

// The same evaluation as the "Aufnehmen" button: 16 kHz mono WAV →
// POST /api/pronunciation → `passed`. Nothing about the rules changes here.
export async function evaluateUtterance(
  utterance: Extract<Utterance, { kind: "speech" }>,
  target: string,
  signal: AbortSignal,
  /** The learner feedback of an answered request (right or wrong), e.g. to show the hint. */
  onFeedback?: (feedback: StudentFeedback) => void
): Promise<Verdict> {
  const controller = new AbortController();
  const onAbort = () => controller.abort();
  signal.addEventListener("abort", onAbort);
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const context: DiagnosisContext = { capped: utterance.capped };
  try {
    const wav = await blobTo16KhzMonoWav(utterance.blob);
    context.level = recordingInfo(wav);
    const response = await submitRecording(wav, target, { signal: controller.signal });
    const feedback = toStudentFeedback(response, context);
    onFeedback?.(feedback);
    return feedback.passed ? "right" : "wrong";
  } catch (error) {
    if (signal.aborted) return "aborted";
    if (error instanceof PronunciationRequestError) {
      // TEMPORARY: why it was not evaluated (diagnosis.ts); undefined when SHOW_DIAGNOSIS is off.
      const diagnosis = errorDiagnosis({ status: error.status, code: error.code }, context);
      // Not understood / too short: counts like a wrong answer. Network, timeout, 5xx, rate limit: a service error.
      if (error.status === null || error.status >= 500 || error.status === 429) {
        if (diagnosis) onFeedback?.({ ...UNCLEAR_FEEDBACK, analysisUnavailable: true, diagnosis });
        return "error";
      }
      if (error.status === 422) onFeedback?.(diagnosis ? { ...UNCLEAR_FEEDBACK, diagnosis } : UNCLEAR_FEEDBACK);
      // 400 (too short), 401 (logged out), 402 (usage limit): not the learner's pronunciation either.
      else if (diagnosis) onFeedback?.({ ...UNCLEAR_FEEDBACK, analysisUnavailable: true, diagnosis });
      return "wrong";
    }
    return "error";
  } finally {
    clearTimeout(timeout);
    signal.removeEventListener("abort", onAbort);
  }
}
