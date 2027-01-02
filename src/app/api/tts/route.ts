import { azureConfig } from "@/lib/pronunciation/config";
import { apiError } from "@/lib/pronunciation/errors";
import { isAllowedTtsText } from "@/lib/pronunciation/targets";
import { clientKey, createRateLimiter } from "@/lib/rate-limit";
import { billableChars, meterUserId, recordAzureUse } from "@/lib/server/azure-usage";
import { guardUsage } from "@/lib/server/usage-guard";
import { TTS_OUTPUT_FORMAT, buildSsml, isTtsLocale, isTtsVoiceKey } from "@/lib/tts/ssml";
import { synthesizeTanwinWord } from "@/lib/tts/azure-tanwin";
import { TANWIN_CUT_MARK, withoutCutTail } from "@/lib/tts/tanwin-cut";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TTS_TIMEOUT_MS = 15_000;

const rateLimit = createRateLimiter({ limit: 60, windowMs: 60_000 });

export async function POST(request: Request) {
  try {
    const limited = rateLimit(clientKey(request));
    if (!limited.allowed) {
      return apiError("service_unavailable", 429, { "Retry-After": String(limited.retryAfterSeconds) });
    }

    const azure = azureConfig();
    if (!azure) {
      console.error("TTS: AZURE_SPEECH_KEY / AZURE_SPEECH_REGION are not configured.");
      return apiError("service_not_configured", 503);
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return apiError("invalid_request", 400);
    }

    const rawText = (body as { text?: unknown } | null)?.text;
    const text = typeof rawText === "string" ? rawText.trim() : "";
    if (!text) {
      return apiError("invalid_request", 400);
    }
    if (!isAllowedTtsText(text)) {
      return apiError("invalid_target", 400);
    }
    // Optional: a dialogue speaker's voice ("male-1", "male-2"); anything else is refused.
    const rawVoice = (body as { voice?: unknown }).voice;
    if (rawVoice !== undefined && !isTtsVoiceKey(rawVoice)) {
      return apiError("invalid_request", 400);
    }
    const voice = isTtsVoiceKey(rawVoice) ? rawVoice : undefined;
    // Optional: the learner's language ("en", "tr" …) for a text that is not Arabic; anything else is refused.
    const rawLang = (body as { lang?: unknown }).lang;
    if (rawLang !== undefined && !isTtsLocale(rawLang)) {
      return apiError("invalid_request", 400);
    }

    // Free accounts have a limit on spoken texts (the payment wall, src/lib/server/billing.ts).
    const usageRefused = await guardUsage("tts");
    if (usageRefused) return usageRefused;

    const ssml = buildSsml(text, voice, isTtsLocale(rawLang) ? rawLang : undefined);
    // The Azure meter (/admin/azure): Azure bills the characters of every request it answers.
    const userId = await meterUserId();
    // A single word with Tanwin: cut at the bookmark so its -un is heard (src/lib/tts/tanwin-cut.ts).
    if (ssml.includes(`mark="${TANWIN_CUT_MARK}"`)) {
      try {
        const wav = await synthesizeTanwinWord(ssml, azure);
        recordAzureUse({ service: "tts", userId, ok: true, chars: billableChars(ssml) });
        return new Response(new Uint8Array(wav), { status: 200, headers: { "Content-Type": "audio/wav", "Cache-Control": "private, max-age=86400" } });
      } catch (error) {
        recordAzureUse({ service: "tts", userId, ok: false });
        console.error("TTS TANWIN ERROR:", error);
      }
    }

    const plainSsml = withoutCutTail(ssml);
    let response: Response;
    try {
      response = await fetch(`https://${azure.region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
        method: "POST",
        headers: {
          "Ocp-Apim-Subscription-Key": azure.key,
          "Content-Type": "application/ssml+xml",
          "X-Microsoft-OutputFormat": TTS_OUTPUT_FORMAT,
          "User-Agent": "Arabisan",
        },
        body: plainSsml,
        signal: AbortSignal.timeout(TTS_TIMEOUT_MS),
        cache: "no-store",
      });
    } catch (error) {
      recordAzureUse({ service: "tts", userId, ok: false });
      throw error;
    }

    if (!response.ok) {
      recordAzureUse({ service: "tts", userId, ok: false });
      console.error("AZURE TTS ERROR:", response.status, await response.text().catch(() => ""));
      return apiError("tts_failed", 502);
    }

    const audio = await response.arrayBuffer();
    recordAzureUse({ service: "tts", userId, ok: true, chars: billableChars(plainSsml) });
    return new Response(audio, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        // Lesson audio is deterministic – let the browser reuse it.
        "Cache-Control": "private, max-age=86400",
      },
    });
  } catch (error) {
    console.error("TTS ERROR:", error);
    const timedOut = error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError");
    return apiError(timedOut ? "service_unavailable" : "internal_error", timedOut ? 504 : 500);
  }
}
