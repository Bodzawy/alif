import { MAX_UPLOAD_BYTES, MIN_AUDIO_MS, readWavHeader } from "@/lib/audio/wav-header";
import { mayUseAcceptedSound } from "@/lib/pronunciation/accepted-sounds";
import { buildAssessment, hasUsableAzureScores, speakingAzurePassed, speakingNeedsIqra } from "@/lib/pronunciation/assessment";
import { ACCEPTED_BY_AZURE } from "@/lib/pronunciation/beginner-azure";
import { ruleDecidedWithoutIqra } from "@/lib/pronunciation/condition-engine";
import { azureConfig, iqraUrl } from "@/lib/pronunciation/config";
import { apiError } from "@/lib/pronunciation/errors";
import { AzureSpeechError, assessWithAzure } from "@/lib/pronunciation/services/azure";
import { assessIqra, assessTanwin } from "@/lib/pronunciation/services/models";
import { judgesSound } from "@/lib/pronunciation/sound-models";
import { checksTanwin } from "@/lib/pronunciation/tanwin-model";
import { isAllowedTarget } from "@/lib/pronunciation/targets";
import { clientKey, createRateLimiter } from "@/lib/rate-limit";
import { meterUserId, recordAzureUse } from "@/lib/server/azure-usage";
import { guardUsage } from "@/lib/server/usage-guard";
import { DEFAULT_TRACK, isTrack } from "@/lib/track";
import type { AzureAssessment } from "@/lib/pronunciation/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const rateLimit = createRateLimiter({ limit: 30, windowMs: 60_000 });

/** How long each service took, in ms, for the server log (null: not called / not configured). */
type Timings = { azureMs: number | null; iqraMs: number | null; tanwinMs?: number | null };

/** Resolves like `promise` and writes its duration (also on failure) through `done`. */
async function timed<T>(promise: Promise<T>, done: (ms: number) => void): Promise<T> {
  const start = Date.now();
  try {
    return await promise;
  } finally {
    done(Date.now() - start);
  }
}

/** Length of the recording before the browser cut the silence (sent by submitRecording); log only. */
function recordedMs(value: FormDataEntryValue | null): number | null {
  const ms = typeof value === "string" ? Number(value) : NaN;
  return Number.isFinite(ms) && ms >= 0 && ms <= 600_000 ? Math.round(ms) : null;
}

// Browser → Alif → (Azure ‖ IQRA ‖ Tanwin model) → condition engine → feedback.
// The Tanwin model only for an ALIF Pronunciation word with a Tanwin (tanwin-model.ts).
// IQRA is not waited for when Azure alone already decides the rule.
// ALIF Speaking (form field track=speaking): Azure decides; IQRA only for the
// gentle beginner rule of a target that has one, and only when Azure passed.
// A single sound (أَ, بُ …; sound-models.ts), both tracks: IQRA and the Tanwin model decide; Azure still
// runs, for the log only – it never refuses (also not with "no speech" or an error).
export async function POST(request: Request) {
  const startedAt = Date.now();
  /** Cancels the IQRA request once its answer is no longer needed. */
  const iqraCancel = new AbortController();

  try {
    const limited = rateLimit(clientKey(request));
    if (!limited.allowed) {
      return Response.json(
        { error: "Zu viele Versuche in kurzer Zeit. Bitte warte einen Moment.", code: "service_unavailable" },
        { status: 429, headers: { "Retry-After": String(limited.retryAfterSeconds) } }
      );
    }

    const azure = azureConfig();
    if (!azure) {
      console.error("PRONUNCIATION: AZURE_SPEECH_KEY / AZURE_SPEECH_REGION are not configured.");
      return apiError("service_not_configured", 503);
    }

    const declaredLength = Number(request.headers.get("content-length") ?? 0);
    if (declaredLength > MAX_UPLOAD_BYTES + 64 * 1024) {
      return apiError("audio_too_large", 413);
    }

    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      return apiError("invalid_request", 400);
    }

    const audio = formData.get("audio");
    const target = formData.get("target");
    const trackField = formData.get("track");
    const track = isTrack(trackField) ? trackField : DEFAULT_TRACK;

    if (!audio || typeof audio === "string") {
      return apiError("invalid_audio", 400);
    }
    if (!isAllowedTarget(target)) {
      return apiError("invalid_target", 400);
    }
    if (audio.size > MAX_UPLOAD_BYTES) {
      return apiError("audio_too_large", 413);
    }

    const audioBuffer = Buffer.from(await audio.arrayBuffer());
    const wav = readWavHeader(audioBuffer);
    if (!wav) {
      console.warn("PRONUNCIATION: rejected upload that is not a RIFF/WAVE file.", { size: audio.size });
      return apiError("invalid_audio", 400);
    }
    if (wav.durationMs < MIN_AUDIO_MS) {
      return apiError("audio_too_short", 400);
    }

    // Free accounts have a limit on evaluations (the payment wall, src/lib/server/billing.ts).
    const usageRefused = await guardUsage("speech");
    if (usageRefused) return usageRefused;

    const audioLog = { durationMs: wav.durationMs, recordedMs: recordedMs(formData.get("recordedMs")) };

    // Both evaluations start in parallel. IQRA is best effort (null on
    // failure); Azure is required. Each one is timed for the log.
    const timings: Timings = { azureMs: null, iqraMs: null };
    const singleSound = judgesSound(target);
    const acceptedSound = mayUseAcceptedSound(target);
    const askIqra = singleSound || track !== "speaking" || speakingNeedsIqra(target) || acceptedSound;
    const askTanwin = !singleSound && track !== "speaking" && checksTanwin(target);
    if (askTanwin || singleSound) timings.tanwinMs = null;
    const tanwinPending = askTanwin || singleSound ? timed(assessTanwin(audioBuffer, target, iqraCancel.signal), (ms) => (timings.tanwinMs = ms)) : Promise.resolve(undefined);
    const iqraPending = !askIqra
      ? Promise.resolve(null)
      : iqraUrl()
          ? timed(assessIqra(audioBuffer, iqraCancel.signal), (ms) => (timings.iqraMs = ms))
          : assessIqra(audioBuffer, iqraCancel.signal);
    // The Azure meter (/admin/azure): Azure bills the length of the audio it was sent.
    const userId = meterUserId();
    let azureResult: AzureAssessment | null = null;
    try {
      azureResult = await timed(assessWithAzure(audioBuffer, target, azure), (ms) => (timings.azureMs = ms));
      recordAzureUse({ service: "stt", userId: await userId, ok: true, audioMs: wav.durationMs });
    } catch (error) {
      recordAzureUse({ service: "stt", userId: await userId, ok: false });
      if (!(error instanceof AzureSpeechError)) throw error;
      console.error("AZURE SPEECH ERROR:", { kind: error.kind, message: error.message, details: error.details, audio: audioLog, timings });
      if (!singleSound) return apiError("service_unavailable", error.kind === "timeout" ? 504 : 502);
    }

    if (!azureResult || !hasUsableAzureScores(azureResult)) {
      if (!singleSound) {
        console.info("PRONUNCIATION: Azure recognised no speech.", { target, ...audioLog, timings, tookMs: Date.now() - startedAt });
        return apiError("unclear_audio", 422);
      }
    }
    // A single sound goes on without Azure's scores (0: Azure heard nothing or did not answer; not used).
    const primary =
      azureResult && hasUsableAzureScores(azureResult)
        ? azureResult
        : { ...noAzure(target), ...azureResult, accuracy: azureResult?.accuracy ?? 0, pronunciation: azureResult?.pronunciation ?? 0 };

    // When Azure alone already decides the rule (e.g. accuracy below the 70 that
    // every passing rule needs), IQRA cannot change the answer: answer now
    // instead of waiting for it. The result is the same; only details.iqra is
    // null and conditionEvaluation.iqraPhonemes empty.
    const decidedWithoutIqra = singleSound || acceptedSound
      ? false
      : track === "speaking"
        ? !askIqra || !speakingAzurePassed(primary, target)
        : ruleDecidedWithoutIqra({ target, azureAccuracy: primary.accuracy, azureRecognized: primary.recognized }) !== null;
    const iqra = decidedWithoutIqra ? null : await iqraPending;
    // Not asked (undefined) when Azure alone decides: the Tanwin cannot change that answer either.
    const modelAnswer = decidedWithoutIqra ? undefined : await tanwinPending;
    const tanwin = singleSound ? undefined : modelAnswer;
    const soundModel = singleSound ? modelAnswer : undefined;
    const assessment = buildAssessment({ target, primary, iqra, track, tanwin, soundModel });

    console.log("ARABIC PRONUNCIATION ASSESSMENT:", {
      target,
      track,
      audio: { ...audioLog, sampleRate: wav.sampleRate, channels: wav.channels },
      services: {
        azure: true,
        iqra: !askIqra ? "not used" : !iqraUrl() ? "not configured" : decidedWithoutIqra ? "not needed" : iqra !== null,
        ...(askTanwin ? { tanwin: decidedWithoutIqra ? "not needed" : tanwin !== null } : {}),
        ...(singleSound ? { soundModel: soundModel !== null, azureDecides: false } : {}),
      },
      azureAccuracy: primary.accuracy,
      azureRecognized: primary.recognized,
      firstSound: primary.firstSoundScore,
      targetScore: assessment.discrimination.targetScore,
      iqraPhonemes: assessment.conditionEvaluation.iqraPhonemes,
      ...(tanwin ? { tanwinPhones: tanwin.phones.join(" "), tanwinHeard: tanwin.heard } : {}),
      ...(soundModel ? { soundModelPhones: soundModel.phones.join(" ") } : {}),
      matchedRule: assessment.conditionEvaluation.matchedRule,
      passed: assessment.passed,
      ...(assessment.conditionEvaluation.conditions.includes(ACCEPTED_BY_AZURE) ? { acceptedByAzure: true } : {}),
      failureReason: assessment.failureReason,
      timings,
      tookMs: Date.now() - startedAt,
    });

    return Response.json(assessment, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("PRONUNCIATION API ERROR:", error);
    return apiError("internal_error", 500);
  } finally {
    iqraCancel.abort();
  }
}

/** A single sound whose Azure part failed or heard nothing: empty scores, never used to decide. */
function noAzure(target: string): AzureAssessment {
  return { referenceText: target, recognized: "", accuracy: 0, pronunciation: 0, fluency: 0, completeness: 0, firstSoundScore: null, words: [] };
}
