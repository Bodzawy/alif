// @vitest-environment node
import { createServer, type IncomingMessage, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import { encodeWav } from "@/lib/audio/wav";
import { SOUNDS_BY_MODELS } from "@/lib/pronunciation/sound-check";
import type { AzureAssessment } from "@/lib/pronunciation/types";

// Azure Speech is the only part replaced: it needs real credentials and
// Microsoft's network. IQRA is a real HTTP server below; so is an old MASAAR
// service, which Alif must no longer call.
const azureMock = vi.hoisted(() => ({ assess: vi.fn() }));
vi.mock("@/lib/pronunciation/services/azure", async (importOriginal) => {
  const original = await importOriginal<typeof import("@/lib/pronunciation/services/azure")>();
  return { ...original, assessWithAzure: azureMock.assess };
});

const { POST } = await import("@/app/api/pronunciation/route");
const { AzureSpeechError } = await import("@/lib/pronunciation/services/azure");

type Captured = { path: string; apiKey: string | undefined; contentType: string | undefined; body: Buffer };

function modelServer(reply: () => { status: number; body: unknown; delayMs?: number }) {
  const requests: Captured[] = [];
  const server = createServer(async (req: IncomingMessage, res) => {
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(chunk as Buffer);
    requests.push({
      path: req.url ?? "",
      apiKey: req.headers["x-internal-api-key"] as string | undefined,
      contentType: req.headers["content-type"],
      body: Buffer.concat(chunks),
    });
    const { status, body, delayMs } = reply();
    setTimeout(() => {
      res.writeHead(status, { "content-type": "application/json" });
      res.end(JSON.stringify(body));
    }, delayMs ?? 0);
  });
  return { server, requests };
}

let iqraReply: { status: number; body: unknown; delayMs?: number } = { status: 200, body: { sequence: "b aa", phonemes: ["b", "aa"], duration: 0.8 } };

// The Tanwin model (services/tanwin): by default it hears no Tanwin, so IQRA alone decides as before.
const NO_TANWIN = { status: 200, body: { ok: true, phones: ["ɛ", "s", "ɛ", "d"] } };
let tanwinReply: { status: number; body: unknown; delayMs?: number } = NO_TANWIN;

const masaar = modelServer(() => ({ status: 200, body: { letter: "أ", confidence: 0.93 } }));
const iqra = modelServer(() => iqraReply);
const tanwinModel = modelServer(() => tanwinReply);

function listen(server: Server) {
  return new Promise<string>((resolve) => server.listen(0, "127.0.0.1", () => resolve(`http://127.0.0.1:${(server.address() as AddressInfo).port}`)));
}

async function wavFile(ms = 600) {
  const samples = new Float32Array((16000 * ms) / 1000).map((_, i) => 0.3 * Math.sin(i / 8));
  return new File([await encodeWav(samples, 16000).arrayBuffer()], "voice.wav", { type: "audio/wav" });
}

async function post(fields: Record<string, string | File>, ip = `10.0.0.${Math.floor(Math.random() * 250)}`) {
  const form = new FormData();
  for (const [key, value] of Object.entries(fields)) form.append(key, value);
  return POST(new Request("http://alif.test/api/pronunciation", { method: "POST", body: form, headers: { "x-forwarded-for": ip } }));
}

function azureResult(overrides: Partial<AzureAssessment> = {}): AzureAssessment {
  return { referenceText: "باء", recognized: "باء.", accuracy: 86, pronunciation: 84, fluency: 90, completeness: 100, firstSoundScore: 80, words: [], ...overrides };
}

beforeAll(async () => {
  process.env.MASAAR_URL = `${await listen(masaar.server)}/`; // trailing slash is tolerated
  process.env.IQRA_URL = await listen(iqra.server);
  process.env.TANWIN_URL = await listen(tanwinModel.server);
});

afterAll(() => {
  masaar.server.close();
  iqra.server.close();
  tanwinModel.server.close();
});

beforeEach(() => {
  process.env.AZURE_SPEECH_KEY = "test-key";
  process.env.AZURE_SPEECH_REGION = "germanywestcentral";
  process.env.INTERNAL_API_KEY = "internal-secret";
  masaar.requests.length = 0;
  iqra.requests.length = 0;
  tanwinModel.requests.length = 0;
  tanwinReply = NO_TANWIN;
  iqraReply = { status: 200, body: { sequence: "b aa", phonemes: ["b", "aa"], duration: 0.8 } };
  azureMock.assess.mockReset().mockResolvedValue(azureResult());
  vi.spyOn(console, "log").mockImplementation(() => undefined);
  vi.spyOn(console, "info").mockImplementation(() => undefined);
  vi.spyOn(console, "warn").mockImplementation(() => undefined);
  vi.spyOn(console, "error").mockImplementation(() => undefined);
});

afterEach(() => vi.restoreAllMocks());

describe("POST /api/pronunciation", () => {
  it("runs Azure and IQRA, applies the condition engine and returns feedback", async () => {
    const audio = await wavFile();
    const response = await post({ audio, target: "باء" });
    expect(response.status).toBe(200);
    const body = await response.json();

    expect(body).toMatchObject({
      target: "باء",
      passed: true,
      failureReason: null,
      feedback: { rule: "excellent", message: "ممتاز 👏 نطقت حرف الباء بشكل صحيح" },
      details: { iqra: { phonemes: ["b", "aa"] }, azure: { accuracy: 86 } },
      conditionEvaluation: { matchedRule: "excellent", iqraPhonemes: ["b", "aa"], conditions: ["azure_accuracy >= 70", "iqra_phonemes contains b"] },
    });

    // Azure received the exact uploaded bytes and the target as reference text.
    const [azureAudio, reference, config] = azureMock.assess.mock.calls[0]!;
    expect(reference).toBe("باء");
    expect(config).toEqual({ key: "test-key", region: "germanywestcentral" });
    expect(Buffer.compare(azureAudio as Buffer, Buffer.from(await audio.arrayBuffer()))).toBe(0);

    // IQRA: POST <base>/predict, multipart "audio" = voice.wav, internal key header.
    expect(iqra.requests).toHaveLength(1);
    const request = iqra.requests[0]!;
    expect(request.path).toBe("/predict");
    expect(request.apiKey).toBe("internal-secret");
    expect(request.contentType).toMatch(/^multipart\/form-data/);
    expect(request.body.toString("latin1")).toContain('name="audio"; filename="voice.wav"');
    expect(request.body.includes(Buffer.from(await audio.arrayBuffer()))).toBe(true);

    // MASAAR is not called, even while an old MASAAR_URL is still set, and not in the answer.
    expect(masaar.requests).toHaveLength(0);
    expect(body.details).not.toHaveProperty("masaar");
  });

  it("returns retry feedback from the matched rule (ثاء said as س)", async () => {
    iqraReply = { status: 200, body: { phonemes: ["s", "aa"] } };
    azureMock.assess.mockResolvedValue(azureResult({ referenceText: "ثاء", recognized: "ساء" }));
    const body = await (await post({ audio: await wavFile(), target: "ثاء" })).json();
    expect(body.passed).toBe(false);
    expect(body.failureReason).toBe("rule_not_matched");
    expect(body.feedback.rule).toBe("said_sin");
  });

  it("evaluates Lesson 1 vocabulary words with Azure and the word's IQRA gate", async () => {
    azureMock.assess.mockResolvedValue(azureResult({ referenceText: "أسد", recognized: "أسد", accuracy: 74 }));
    // أَسَدٌ – with the Tanwin -un at the end (ALIF Pronunciation).
    iqraReply = { status: 200, body: { sequence: "< a s a d u n", phonemes: ["<", "a", "s", "a", "d", "u", "n"], duration: 0.7 } };
    let body = await (await post({ audio: await wavFile(), target: "أسد" })).json();
    expect(body).toMatchObject({ passed: true, feedback: { rule: "excellent" } });

    // Another word (كَلْبٌ): wrong letters («الحرف الأقرب»: too far from أسد).
    iqraReply = { status: 200, body: { sequence: "k a l b u n", phonemes: ["k", "a", "l", "b", "u", "n"], duration: 0.7 } };
    body = await (await post({ audio: await wavFile(), target: "أسد" })).json();
    expect(body).toMatchObject({ passed: false, feedback: { rule: "said_wrong_sound" } });

    iqraReply = { status: 200, body: { sequence: "< a s a d", phonemes: ["<", "a", "s", "a", "d"], duration: 0.7 } };
    body = await (await post({ audio: await wavFile(), target: "أسد" })).json();
    expect(body).toMatchObject({ passed: false, feedback: { rule: "said_without_tanwin" } });

    iqraReply = { status: 500, body: { error: "boom" } };
    body = await (await post({ audio: await wavFile(), target: "أسد" })).json();
    expect(body).toMatchObject({ passed: false, feedback: { rule: "no_matching_rule" } });
  });

  it("asks the Tanwin model about an Advanced word with a Tanwin: its n counts when IQRA missed it, and without its answer the Tanwin is not judged", async () => {
    azureMock.assess.mockResolvedValue(azureResult({ referenceText: "أسد", recognized: "أسد", accuracy: 92 }));
    iqraReply = { status: 200, body: { sequence: "< a s a d", phonemes: ["<", "a", "s", "a", "d"], duration: 0.7 } };

    // IQRA did not write the Tanwin, the Tanwin model heard it: a right answer.
    tanwinReply = { status: 200, body: { ok: true, phones: ["ɛ", "s", "ɛ", "d", "o", "n"] } };
    const audio = await wavFile();
    let body = await (await post({ audio, target: "أسد" })).json();
    expect(body).toMatchObject({
      passed: true,
      feedback: { rule: "excellent" },
      details: { tanwin: { phones: ["ɛ", "s", "ɛ", "d", "o", "n"], heard: true } },
      // What IQRA heard stays as it was (the box under the result shows it).
      conditionEvaluation: { iqraPhonemes: ["<", "a", "s", "a", "d"] },
    });
    // POST <base>/predict with the learner's WAV as the body and the internal key.
    expect(tanwinModel.requests).toHaveLength(1);
    const request = tanwinModel.requests[0]!;
    expect(request.path).toBe("/predict");
    expect(request.contentType).toBe("audio/wav");
    expect(request.apiKey).toBe("internal-secret");
    expect(Buffer.compare(request.body, Buffer.from(await audio.arrayBuffer()))).toBe(0);

    // Neither heard it: «لا تنسَ التنوين».
    tanwinReply = NO_TANWIN;
    body = await (await post({ audio: await wavFile(), target: "أسد" })).json();
    expect(body).toMatchObject({ passed: false, feedback: { rule: "said_without_tanwin" }, details: { tanwin: { heard: false } } });

    // The Tanwin model is down: the Tanwin is not judged, the letters still are.
    tanwinReply = { status: 500, body: { error: "boom" } };
    body = await (await post({ audio: await wavFile(), target: "أسد" })).json();
    expect(body).toMatchObject({ passed: true, feedback: { rule: "excellent" }, details: { tanwin: null } });
    iqraReply = { status: 200, body: { phonemes: ["k", "a", "l", "b"] } };
    body = await (await post({ audio: await wavFile(), target: "أسد" })).json();
    expect(body).toMatchObject({ passed: false, feedback: { rule: "said_wrong_sound" } });
  });

  it("does not ask the Tanwin model about a word without a Tanwin, nor in ALIF Speaking", async () => {
    let body = await (await post({ audio: await wavFile(), target: "باء" })).json();
    expect(body.details).not.toHaveProperty("tanwin");

    azureMock.assess.mockResolvedValue(azureResult({ referenceText: "أسد", recognized: "أسد", accuracy: 92 }));
    iqraReply = { status: 200, body: { phonemes: ["<", "a", "s", "a", "d"] } };
    body = await (await post({ audio: await wavFile(), target: "أسد", track: "speaking" })).json();
    expect(body.details).not.toHaveProperty("tanwin");
    expect(tanwinModel.requests).toHaveLength(0);
  });

  it("continues without IQRA when it fails, but never reports a pass that needs its phonemes", async () => {
    iqraReply = { status: 500, body: { error: "boom" } };
    const body = await (await post({ audio: await wavFile(), target: "باء" })).json();
    expect(body.details.iqra).toBeNull();
    expect(body.passed).toBe(false);
    expect(body.feedback.rule).toBe("no_matching_rule");
  });

  it("logs IQRA's reason when it refuses the recording", async () => {
    iqraReply = { status: 200, body: { ok: false, error: "The recording is silent or too quiet" } };
    const body = await (await post({ audio: await wavFile(), target: "باء" })).json();
    expect(body.details.iqra).toBeNull();
    expect(console.warn).toHaveBeenCalledWith("IQRA could not analyse the recording:", "The recording is silent or too quiet");
  });

  it("treats { ok: false } from a model service as unavailable", async () => {
    iqraReply = { status: 200, body: { ok: false } };
    const body = await (await post({ audio: await wavFile(), target: "ألف" })).json();
    expect(body.details.iqra).toBeNull();
    expect(body.passed).toBe(true); // ألف needs Azure only
  });

  it("does not send the internal key header when none is configured", async () => {
    delete process.env.INTERNAL_API_KEY;
    await post({ audio: await wavFile(), target: "باء" });
    expect(iqra.requests[0]!.apiKey).toBeUndefined();
  });

  it.runIf(SOUNDS_BY_MODELS)("a single sound (أُ): IQRA and the Tanwin model decide – Azure's «no speech» or error never refuses it", async () => {
    // The learner's «أُ» of 26 December: Azure heard no speech, every time.
    azureMock.assess.mockResolvedValue(azureResult({ referenceText: "أُ", accuracy: null, pronunciation: null, recognized: "" }));
    iqraReply = { status: 200, body: { phonemes: ["<"] } };
    tanwinReply = { status: 200, body: { ok: true, phones: ["uː"] } };
    for (const track of ["speaking", "pronunciation"]) {
      const response = await post({ audio: await wavFile(), target: "أُ", track });
      expect(response.status, track).toBe(200);
      expect(await response.json(), track).toMatchObject({ passed: true, failureReason: null, feedback: { rule: "excellent" }, details: { soundModel: { phones: ["uː"] } } });
    }
    expect(iqra.requests).toHaveLength(2);
    expect(tanwinModel.requests).toHaveLength(2);
    expect(console.log).toHaveBeenCalledWith(
      "ARABIC PRONUNCIATION ASSESSMENT:",
      expect.objectContaining({ target: "أُ", soundModelPhones: "uː", services: expect.objectContaining({ soundModel: true, azureDecides: false }) })
    );

    // Azure down (e.g. its quota): still judged.
    azureMock.assess.mockRejectedValue(new AzureSpeechError("Quota exceeded", "canceled"));
    const down = await post({ audio: await wavFile(), target: "أُ" });
    expect(down.status).toBe(200);
    expect(await down.json()).toMatchObject({ passed: true });

    // A wrong vowel is refused; no Tanwin line for a sound.
    tanwinReply = { status: 200, body: { ok: true, phones: ["a"] } };
    iqraReply = { status: 200, body: { phonemes: ["<", "a"] } };
    const wrong = await (await post({ audio: await wavFile(), target: "أُ" })).json();
    expect(wrong).toMatchObject({ passed: false, feedback: { rule: "said_wrong_vowel" } });
    expect(wrong.details).not.toHaveProperty("tanwin");
  });

  it("answers 422 unclear_audio when Azure recognises no speech", async () => {
    azureMock.assess.mockResolvedValue(azureResult({ accuracy: null, pronunciation: null, recognized: "" }));
    const response = await post({ audio: await wavFile(), target: "ألف" });
    expect(response.status).toBe(422);
    expect(await response.json()).toMatchObject({ code: "unclear_audio" });
  });

  it("answers 502/504 service_unavailable when Azure fails or times out", async () => {
    azureMock.assess.mockRejectedValue(new AzureSpeechError("canceled", "canceled"));
    expect((await post({ audio: await wavFile(), target: "ألف" })).status).toBe(502);
    azureMock.assess.mockRejectedValue(new AzureSpeechError("slow", "timeout"));
    const timeout = await post({ audio: await wavFile(), target: "ألف" });
    expect(timeout.status).toBe(504);
    expect(await timeout.json()).toMatchObject({ code: "service_unavailable" });
  });

  it("counts every Azure request for /admin/azure: the audio length when it answered, only a failure when not", async () => {
    const { getDb } = await import("@/lib/server/db");
    getDb().exec("DELETE FROM azure_usage;");
    expect((await post({ audio: await wavFile(1200), target: "باء" })).status).toBe(200);
    azureMock.assess.mockRejectedValue(new AzureSpeechError("Quota exceeded", "canceled"));
    expect((await post({ audio: await wavFile(), target: "باء" })).status).toBe(502);
    expect(getDb().prepare("SELECT service, user_id, calls, failed, audio_ms FROM azure_usage").all()).toEqual([
      { service: "stt", user_id: 0, calls: 1, failed: 1, audio_ms: 1200 },
    ]);
  });

  it("answers 503 when Azure is not configured, before calling any service", async () => {
    delete process.env.AZURE_SPEECH_KEY;
    const response = await post({ audio: await wavFile(), target: "ألف" });
    expect(response.status).toBe(503);
    expect(await response.json()).toMatchObject({ code: "service_not_configured" });
    expect(iqra.requests).toHaveLength(0);
    expect(azureMock.assess).not.toHaveBeenCalled();
  });

  it("validates input: target, audio presence, WAV format, duration", async () => {
    expect(await (await post({ audio: await wavFile(), target: "hack" })).json()).toMatchObject({ code: "invalid_target" });
    expect(await (await post({ target: "ألف" })).json()).toMatchObject({ code: "invalid_audio" });
    const notWav = new File(["this is definitely not a RIFF/WAVE audio file....."], "voice.wav");
    const invalid = await post({ audio: notWav, target: "ألف" });
    expect(invalid.status).toBe(400);
    expect(await invalid.json()).toMatchObject({ code: "invalid_audio" });
    expect(await (await post({ audio: await wavFile(20), target: "ألف" })).json()).toMatchObject({ code: "audio_too_short" });
    expect(azureMock.assess).not.toHaveBeenCalled();
  });

  it("rejects oversized uploads with 413", async () => {
    const big = new File([new Uint8Array(2 * 1024 * 1024 + 1)], "voice.wav");
    const response = await post({ audio: big, target: "ألف" });
    expect(response.status).toBe(413);
  });

  it("rate-limits a single client", async () => {
    const audio = await wavFile();
    let last: Response | undefined;
    for (let i = 0; i < 31; i++) last = await post({ audio, target: "ألف" }, "192.0.2.77");
    expect(last!.status).toBe(429);
    expect(last!.headers.get("retry-after")).toBeTruthy();
  });
});

describe("POST /api/pronunciation – ALIF Speaking (track=speaking)", () => {
  it("a target whose beginner rule checks no sounds (ألف): Azure alone, IQRA is not called", async () => {
    azureMock.assess.mockResolvedValue(azureResult({ referenceText: "ألف", recognized: "ألف", accuracy: 70, firstSoundScore: 60 }));
    const body = await (await post({ audio: await wavFile(), target: "ألف", track: "speaking" })).json();
    expect(body).toMatchObject({ passed: true, failureReason: null, feedback: { rule: "excellent", message: "ممتاز 👏" }, details: { iqra: null } });
    expect(body.conditionEvaluation).toMatchObject({ matchedRule: "excellent", iqraPhonemes: [], conditions: [] });
    expect(iqra.requests).toHaveLength(0);
    expect(console.log).toHaveBeenCalledWith("ARABIC PRONUNCIATION ASSESSMENT:", expect.objectContaining({ track: "speaking", services: { azure: true, iqra: "not used" } }));
  });

  it("after Azure passed: the gentle beginner rule with IQRA's phonemes (ثاء: ث, or f / s / t)", async () => {
    azureMock.assess.mockResolvedValue(azureResult({ referenceText: "ثاء", recognized: "ساء", accuracy: 70, firstSoundScore: 60 }));
    iqraReply = { status: 200, body: { phonemes: ["s", "aa"] } }; // "said_sin" in ALIF Pronunciation
    let body = await (await post({ audio: await wavFile(), target: "ثاء", track: "speaking" })).json();
    expect(body).toMatchObject({ passed: true, details: { iqra: { phonemes: ["s", "aa"] } } });
    iqraReply = { status: 200, body: { phonemes: ["k", "aa"] } };
    body = await (await post({ audio: await wavFile(), target: "ثاء", track: "speaking" })).json();
    expect(body).toMatchObject({ passed: false, failureReason: "rule_not_matched", feedback: { rule: "needs_improvement" } });
    expect(iqra.requests).toHaveLength(2);
  });

  it("fails below the minimum scores (accuracy 65, first sound 30) unless Azure recognised the target", async () => {
    azureMock.assess.mockResolvedValue(azureResult({ accuracy: 64, recognized: "تاء" }));
    let body = await (await post({ audio: await wavFile(), target: "باء", track: "speaking" })).json();
    expect(body).toMatchObject({ passed: false, failureReason: "low_accuracy", feedback: { rule: "needs_improvement", message: "حاول مرة أخرى" } });
    azureMock.assess.mockResolvedValue(azureResult({ accuracy: 90, firstSoundScore: 29, recognized: "تاء" }));
    body = await (await post({ audio: await wavFile(), target: "باء", track: "speaking" })).json();
    expect(body).toMatchObject({ passed: false, failureReason: "weak_first_sound" });
    azureMock.assess.mockResolvedValue(azureResult({ accuracy: 40, firstSoundScore: 20, recognized: "باء." }));
    body = await (await post({ audio: await wavFile(), target: "باء", track: "speaking" })).json();
    expect(body).toMatchObject({ passed: true, failureReason: null, feedback: { rule: "excellent" } }); // IQRA heard b
  });

  it("an unknown or missing track is ALIF Pronunciation (IQRA and the condition files)", async () => {
    iqraReply = { status: 200, body: { phonemes: ["s", "aa"] } };
    azureMock.assess.mockResolvedValue(azureResult({ referenceText: "ثاء", recognized: "ساء" }));
    const body = await (await post({ audio: await wavFile(), target: "ثاء", track: "expert" })).json();
    expect(body).toMatchObject({ passed: false, feedback: { rule: "said_sin" } });
    expect(iqra.requests).toHaveLength(1);
  });
});

describe("POST /api/pronunciation – timing log", () => {
  const assessmentLog = () => {
    const call = vi.mocked(console.log).mock.calls.find(([label]) => label === "ARABIC PRONUNCIATION ASSESSMENT:");
    expect(call, "assessment log line").toBeDefined();
    return call![1] as { audio: { durationMs: number; recordedMs: number | null }; timings: { azureMs: number; iqraMs: number }; services: Record<string, unknown>; tookMs: number };
  };

  it("logs how long Azure and IQRA each took", async () => {
    iqraReply = { ...iqraReply, delayMs: 150 };
    azureMock.assess.mockImplementation(() => new Promise((resolve) => setTimeout(() => resolve(azureResult()), 60)));
    const response = await post({ audio: await wavFile(), target: "باء" });
    expect(response.status).toBe(200);

    const { timings, tookMs } = assessmentLog();
    expect(timings.iqraMs).toBeGreaterThanOrEqual(140);
    expect(timings.azureMs).toBeGreaterThanOrEqual(50);
    expect(timings.azureMs).toBeLessThan(timings.iqraMs);
    expect(timings).not.toHaveProperty("masaarMs");
    // Parallel: the request takes about as long as the slowest service, not the sum.
    expect(tookMs).toBeGreaterThanOrEqual(timings.iqraMs);
    expect(tookMs).toBeLessThan(timings.iqraMs + timings.azureMs);
  });

  it("answers a weak Azure score at once, without waiting for IQRA (no rule could pass)", async () => {
    iqraReply = { ...iqraReply, delayMs: 2000 };
    azureMock.assess.mockResolvedValue(azureResult({ accuracy: 52 }));
    const started = Date.now();
    const response = await post({ audio: await wavFile(), target: "باء" });
    expect(Date.now() - started).toBeLessThan(1000);
    const body = await response.json();
    expect(body).toMatchObject({ passed: false, failureReason: "low_accuracy", feedback: { rule: "wrong" }, details: { iqra: null }, conditionEvaluation: { matchedRule: "wrong", iqraPhonemes: [] } });
    expect(assessmentLog().services).toMatchObject({ iqra: "not needed" });
  });

  it("waits for IQRA when its phonemes decide (a good Azure score)", async () => {
    iqraReply = { ...iqraReply, delayMs: 300 };
    const started = Date.now();
    const body = await (await post({ audio: await wavFile(), target: "باء" })).json();
    expect(Date.now() - started).toBeGreaterThanOrEqual(290);
    expect(body).toMatchObject({ passed: true, details: { iqra: { phonemes: ["b", "aa"] } } });
  });

  it("logs IQRA's time also when it fails; the evaluation goes on as before", async () => {
    iqraReply = { status: 500, body: { error: "boom" }, delayMs: 30 };
    const body = await (await post({ audio: await wavFile(), target: "باء" })).json();
    expect(body.feedback.rule).toBe("no_matching_rule");
    expect(assessmentLog().timings.iqraMs).toBeGreaterThanOrEqual(25);
  });

  it("logs null for a service that is not configured", async () => {
    const url = process.env.IQRA_URL;
    delete process.env.IQRA_URL;
    try {
      await post({ audio: await wavFile(), target: "باء" });
      expect(assessmentLog().timings.iqraMs).toBeNull();
      expect(iqra.requests).toHaveLength(0);
    } finally {
      process.env.IQRA_URL = url;
    }
  });

  it("logs the length before the browser cut the silence (recordedMs) next to the sent length", async () => {
    await post({ audio: await wavFile(600), target: "باء", recordedMs: "2480" });
    expect(assessmentLog().audio).toMatchObject({ durationMs: 600, recordedMs: 2480 });

    vi.mocked(console.log).mockClear();
    await post({ audio: await wavFile(600), target: "باء" });
    expect(assessmentLog().audio.recordedMs).toBeNull();

    vi.mocked(console.log).mockClear();
    await post({ audio: await wavFile(600), target: "باء", recordedMs: "nonsense" });
    expect(assessmentLog().audio.recordedMs).toBeNull();
  });

  it("logs the timings when Azure fails or hears nothing", async () => {
    azureMock.assess.mockRejectedValueOnce(new AzureSpeechError("Azure timed out", "timeout"));
    expect((await post({ audio: await wavFile(), target: "باء" })).status).toBe(504);
    const errorLog = vi.mocked(console.error).mock.calls.find(([label]) => label === "AZURE SPEECH ERROR:")![1] as { timings: { azureMs: number; iqraMs: number | null } };
    expect(errorLog.timings.azureMs).toBeGreaterThanOrEqual(0);
    // The request ends with Azure's error; IQRA may still be running (then null).
    expect(errorLog.timings).toHaveProperty("iqraMs");

    azureMock.assess.mockResolvedValueOnce(azureResult({ accuracy: null, pronunciation: null }));
    expect((await post({ audio: await wavFile(), target: "باء" })).status).toBe(422);
    const infoLog = vi.mocked(console.info).mock.calls.find(([label]) => label === "PRONUNCIATION: Azure recognised no speech.")![1] as { timings: { azureMs: number } };
    expect(infoLog.timings.azureMs).toBeGreaterThanOrEqual(0);
  });

  it("never writes a key into the log", async () => {
    await post({ audio: await wavFile(), target: "باء", recordedMs: "1000" });
    const logged = JSON.stringify([...vi.mocked(console.log).mock.calls, ...vi.mocked(console.info).mock.calls, ...vi.mocked(console.warn).mock.calls, ...vi.mocked(console.error).mock.calls]);
    expect(logged).not.toContain("internal-secret");
    expect(logged).not.toContain("test-key");
  });
});
