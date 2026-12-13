// The evaluation exam (Dec 2026, docs/evaluation-exam.md): how often does the
// app accept a CORRECT pronunciation, and how often a WRONG one, in both
// programmes (ALIF Speaking = Beginner, ALIF Pronunciation = Advanced)?
// No app behaviour changes – this only measures.
//
// Clips:
//   recorded – every exercise target with a recorded clip (recorded-manifest.json,
//              public/audio/ar/): how a correct speaker sounds.
//   probe    – ~60 single words in two Azure voices: the correct word and the
//              errors German-speaking learners really make (ق→ك, ح→ه, ظ→ز …,
//              the tanwin left out).
// Each clip goes as 16 kHz mono WAV with 0.35 s of silence on each side (what
// the browser sends after trimSilence) to IQRA /predict and to Azure
// (reference = the target, as the app does). With --vocalised, single words with
// tanwin also go to Azure with the VOCALISED text as reference: can Azure hear
// the tanwin? (Dec 2026: no – Azure scores one sound per LETTER of the word and
// ignores the harakat; قَدِيمٌ and قَدِيم both got 4 × 100.)
//
// The raw answers are appended to results/eval-measure.jsonl (an interrupted run
// continues where it stopped). --report judges them with the app's own
// buildAssessment for both programmes and writes results/eval-report.json.
//
// usage (repo root; ffmpeg on the PATH; AZURE_SPEECH_KEY, AZURE_SPEECH_REGION, IQRA_URL [+ INTERNAL_API_KEY]):
//   node --env-file=.env.local node_modules/vite-node/vite-node.mjs -c vitest.config.mts scripts/measure-evaluation.ts --
//     [--plan] [--report] [--analyse [--letter-min=80]] [--only=recorded|probe] [--limit=N] [--concurrency=2] [--vocalised]
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import { allExercises } from "@/data/curriculum";
import { MIN_ACCURACY, MIN_FIRST_SOUND_SCORE, buildAssessment, isSentence, sentenceSoundsHeard, speakingAzurePassed } from "@/lib/pronunciation/assessment";
import { evaluateLetterConditions } from "@/lib/pronunciation/condition-engine";
import { BEGINNER_RULES, CONDITION_RULES, LETTER_RULES, SOUND_RULES, VOCABULARY_RULES, type RuleSet } from "@/lib/pronunciation/rules";
import { assessWithAzure } from "@/lib/pronunciation/services/azure";
import { isAllowedTarget } from "@/lib/pronunciation/targets";
import type { AzureAssessment } from "@/lib/pronunciation/types";
import type { Track } from "@/lib/track";
import { synthesizeTanwinWord } from "@/lib/tts/azure-tanwin";
import manifest from "@/lib/tts/recorded-manifest.json";
import { TTS_OUTPUT_FORMAT, buildSsml, type TtsVoiceKey } from "@/lib/tts/ssml";
import { TANWIN_CUT_MARK } from "@/lib/tts/tanwin-cut";

import { CONSONANT, expectedPhonemes, join, units } from "./iqra-phonemes";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "results");
const CLIPS = path.join(OUT, "clips");
const JSONL = path.join(OUT, "eval-measure.jsonl");
const AUDIO = path.join(ROOT, "public", "audio", "ar");

const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const env = (name: string) => process.env[name]?.trim() || undefined;

// ---------------------------------------------------------------------------
// The clips to measure.

export type Job = {
  source: "recorded" | "probe";
  kind: "correct" | "wrong";
  /** correct · tanwin left out · error ق→ك … */
  variant: string;
  target: string;
  /** The vocalised text that is spoken. */
  text: string;
  /** "recorded" or the Azure voice. */
  voice: string;
  /** recorded: the file name in public/audio/ar/. */
  file?: string;
  /** Also ask Azure with `text` as reference (single words with tanwin). */
  vocalised: boolean;
};

const TANWIN_END = /[ًٌٍ]ّ?[اى]?$/;
export const hasTanwinEnd = (text: string) => !isSentence(text) && TANWIN_END.test(text.trim());
const VOCALISED = process.argv.includes("--vocalised");

/** The pausal word without its tanwin: قَدِيمٌ → قَدِيم, كِتَابًا → كِتَاب. */
export function withoutTanwin(text: string): string {
  return text.trim().replace(/([ًٌٍ])(ّ?)([اى]?)$/, (_m, _t, shadda: string, letter: string) => shadda + (letter === "ى" ? "ى" : ""));
}

/**
 * Errors German-speaking learners make (the sound they say instead). Not غ → ر: the German r is
 * already close to غ, and Azure's rolled ر is not what a learner says.
 */
export const LEARNER_ERRORS: Record<string, string> = { ق: "ك", ع: "أ", ح: "ه", خ: "ح", ص: "س", ض: "د", ط: "ت", ظ: "ز", ث: "س", ذ: "ز" };

export function errorVariants(text: string, max = 2): Array<{ variant: string; text: string }> {
  const us = units(text);
  const out: Array<{ variant: string; text: string }> = [];
  const seen = new Set<string>();
  us.forEach((u, i) => {
    const to = LEARNER_ERRORS[u.base];
    if (!to || seen.has(u.base) || out.length >= max) return;
    seen.add(u.base);
    const changed = us.map((x) => ({ ...x }));
    changed[i]!.base = to;
    // A hamza on its own needs no further seat; ع → أ keeps the vowel marks.
    out.push({ variant: `error ${u.base}→${to}`, text: join(changed) });
  });
  return out;
}

function recordedJobs(): Job[] {
  const clips = (manifest as { clips: Record<string, string> }).clips;
  const seen = new Set<string>();
  const jobs: Job[] = [];
  for (const e of allExercises()) {
    const file = clips[e.modelText];
    const key = `${e.target}|${e.modelText}`;
    if (!file || seen.has(key) || !isAllowedTarget(e.target) || !existsSync(path.join(AUDIO, `${file}.mp3`))) continue;
    seen.add(key);
    jobs.push({ source: "recorded", kind: "correct", variant: "correct", target: e.target, text: e.modelText, voice: "recorded", file, vocalised: VOCALISED && hasTanwinEnd(e.modelText) });
  }
  return jobs;
}

/** ~60 single words: the three of the Dec 2026 tests, then words with each hard sound, then words with tanwin. */
export function probeWords(): Array<{ target: string; text: string }> {
  const words: Array<{ target: string; text: string }> = [];
  const seen = new Set<string>();
  const pool = allExercises().filter((e) => !isSentence(e.target) && isAllowedTarget(e.target) && VOCABULARY_RULES[e.target]);
  const add = (e: { target: string; modelText: string }) => {
    if (seen.has(e.target)) return false;
    seen.add(e.target);
    words.push({ target: e.target, text: e.modelText });
    return true;
  };
  for (const target of ["قديم", "جديد", "مظلم"]) {
    const e = pool.find((x) => x.target === target);
    if (e) add(e);
  }
  for (const letter of Object.keys(LEARNER_ERRORS)) {
    let n = 0;
    for (const e of pool) if (n < 4 && e.target.includes(letter) && add(e)) n++;
  }
  let n = 0;
  for (const e of pool) if (n < 14 && hasTanwinEnd(e.modelText) && add(e)) n++;
  return words;
}

const PROBE_VOICES: TtsVoiceKey[] = ["female-1", "male-1"];

function probeJobs(): Job[] {
  return probeWords().flatMap(({ target, text }) => {
    const variants = [
      { kind: "correct" as const, variant: "correct", text },
      ...(hasTanwinEnd(text) ? [{ kind: "wrong" as const, variant: "tanwin left out", text: withoutTanwin(text) }] : []),
      ...errorVariants(text).map((v) => ({ kind: "wrong" as const, ...v })),
    ];
    return variants.flatMap((v) =>
      PROBE_VOICES.map((voice) => ({ source: "probe" as const, kind: v.kind, variant: v.variant, target, text: v.text, voice, vocalised: VOCALISED && hasTanwinEnd(text) && (v.variant === "correct" || v.variant === "tanwin left out") }))
    );
  });
}

export function allJobs(): Job[] {
  const only = arg("only");
  return [...(only === "probe" ? [] : recordedJobs()), ...(only === "recorded" ? [] : probeJobs())];
}

// ---------------------------------------------------------------------------
// Audio and services.

const azureKey = env("AZURE_SPEECH_KEY");
const azureRegion = env("AZURE_SPEECH_REGION");
const iqraBase = env("IQRA_URL")?.replace(/\/+$/, "");
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Any MP3/WAV → 16 kHz mono 16-bit PCM WAV with 0.35 s of silence before and after (what trimSilence keeps). */
export function toWav(audio: Buffer): Buffer {
  const out = spawnSync(
    "ffmpeg",
    ["-loglevel", "error", "-i", "pipe:0", "-af", "adelay=350:all=1,apad=pad_dur=0.35", "-ar", "16000", "-ac", "1", "-sample_fmt", "s16", "-f", "wav", "pipe:1"],
    { input: audio, maxBuffer: 64 * 1024 * 1024 }
  );
  if (out.status !== 0) throw new Error(`ffmpeg: ${out.stderr.toString()}`);
  return out.stdout;
}

export async function synthesize(text: string, voice: TtsVoiceKey): Promise<Buffer> {
  const ssml = buildSsml(text, voice);
  if (ssml.includes(`mark="${TANWIN_CUT_MARK}"`)) return synthesizeTanwinWord(ssml, { key: azureKey!, region: azureRegion! });
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(`https://${azureRegion}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: "POST",
      headers: { "Ocp-Apim-Subscription-Key": azureKey!, "Content-Type": "application/ssml+xml", "X-Microsoft-OutputFormat": TTS_OUTPUT_FORMAT, "User-Agent": "Alif" },
      body: ssml,
    });
    if (response.ok) return Buffer.from(await response.arrayBuffer());
    if (attempt >= 4 || (response.status !== 429 && response.status < 500)) throw new Error(`Azure TTS ${response.status} for ${text}`);
    await sleep(1000 * 2 ** attempt);
  }
}

export async function clipFor(job: Job): Promise<Buffer> {
  if (job.file) return toWav(readFileSync(path.join(AUDIO, `${job.file}.mp3`)));
  const key = createHash("sha1").update(`eval|${job.voice}|${job.text}`).digest("hex").slice(0, 16);
  const file = path.join(CLIPS, `${key}.wav`);
  if (existsSync(file)) return readFileSync(file);
  const wav = toWav(await synthesize(job.text, job.voice as TtsVoiceKey));
  writeFileSync(file, wav);
  return wav;
}

export async function iqra(wav: Buffer): Promise<string[] | null> {
  const key = env("INTERNAL_API_KEY");
  // Gentle on IQRA (it may be the production instance): back off 2, 4, 8, 16 s.
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const form = new FormData();
      form.append("audio", new Blob([new Uint8Array(wav)]), "voice.wav");
      const response = await fetch(`${iqraBase}/predict`, { method: "POST", body: form, headers: key ? { "X-Internal-Api-Key": key } : undefined, signal: AbortSignal.timeout(30_000) });
      if (!response.ok) throw new Error(`IQRA ${response.status}`);
      const data = (await response.json()) as { ok?: boolean; phonemes?: unknown };
      if (data.ok === false) return null;
      return Array.isArray(data.phonemes) ? data.phonemes.filter((p): p is string => typeof p === "string") : [];
    } catch (error) {
      if (attempt === 4) throw error;
      await sleep(2000 * 2 ** attempt);
    }
  }
  return null;
}

export type AzureLite = Pick<AzureAssessment, "accuracy" | "pronunciation" | "fluency" | "completeness" | "firstSoundScore" | "recognized" | "words">;

export async function azure(wav: Buffer, reference: string): Promise<AzureLite> {
  for (let attempt = 0; ; attempt++) {
    try {
      const { accuracy, pronunciation, fluency, completeness, firstSoundScore, recognized, words } = await assessWithAzure(wav, reference, { key: azureKey!, region: azureRegion! });
      return { accuracy, pronunciation, fluency, completeness, firstSoundScore, recognized, words };
    } catch (error) {
      if (attempt >= 3) throw error;
      await sleep(2000 * 2 ** attempt);
    }
  }
}

export type Row = Job & { iqra: string[] | null; azure: AzureLite | null; azureVocalised?: AzureLite | null; error?: string };

const rowKey = (r: Pick<Job, "source" | "target" | "text" | "voice">) => `${r.source}|${r.target}|${r.text}|${r.voice}`;

async function measure(job: Job): Promise<Row> {
  try {
    const wav = await clipFor(job);
    const [phonemes, primary, vocalised] = await Promise.all([iqra(wav), azure(wav, job.target), job.vocalised ? azure(wav, job.source === "probe" ? probeModel(job) : job.text) : Promise.resolve(undefined)]);
    return { ...job, iqra: phonemes, azure: primary, ...(vocalised ? { azureVocalised: vocalised } : {}) };
  } catch (error) {
    return { ...job, iqra: null, azure: null, error: error instanceof Error ? error.message : String(error) };
  }
}

/** The vocalised reference of a probe clip is always the CORRECT text (the left-out tanwin must be missed). */
const probeModels = new Map(probeWords().map((w) => [w.target, w.text]));
const probeModel = (job: Job) => probeModels.get(job.target) ?? job.text;

export function readRows(): Row[] {
  if (!existsSync(JSONL)) return [];
  const rows = new Map<string, Row>();
  for (const line of readFileSync(JSONL, "utf8").split("\n")) if (line.trim()) {
    const r = JSON.parse(line) as Row;
    rows.set(rowKey(r), r);
  }
  return [...rows.values()];
}

export async function pool<T>(items: T[], size: number, work: (item: T) => Promise<void>) {
  let next = 0;
  await Promise.all(Array.from({ length: size }, async () => {
    while (next < items.length) await work(items[next++]!);
  }));
}

// ---------------------------------------------------------------------------
// Report: the app's own decision for both programmes.

export function judge(row: Row, track: Track): { passed: boolean; rule: string } {
  const a = row.azure;
  if (!a || a.accuracy === null || a.pronunciation === null) return { passed: false, rule: "unclear_audio" };
  const result = buildAssessment({
    target: row.target,
    primary: { ...a, referenceText: row.target, accuracy: a.accuracy, pronunciation: a.pronunciation },
    iqra: row.iqra ? { phonemes: row.iqra } : null,
    track,
  });
  return { passed: result.passed, rule: result.conditionEvaluation?.matchedRule ?? result.feedback?.rule ?? "?" };
}

const pct = (n: number, of: number) => (of ? `${Math.round((100 * n) / of)} %` : "–");

function report(rows: Row[]) {
  const ok = rows.filter((r) => !r.error);
  const lines: string[] = [];
  const out: Record<string, unknown> = { generated: new Date().toISOString(), rows: ok.length, errors: rows.length - ok.length };
  const tracks: Track[] = ["speaking", "pronunciation"];
  const label = { speaking: "Beginner", pronunciation: "Advanced" } as const;

  // 1. Correct recordings: accepted?
  const recorded = ok.filter((r) => r.source === "recorded");
  for (const [name, group] of [["words", recorded.filter((r) => !isSentence(r.target))], ["sentences", recorded.filter((r) => isSentence(r.target))]] as const) {
    for (const track of tracks) {
      const judged = group.map((r) => ({ r, j: judge(r, track) }));
      const rejected = judged.filter((x) => !x.j.passed);
      const byRule: Record<string, number> = {};
      for (const x of rejected) byRule[x.j.rule] = (byRule[x.j.rule] ?? 0) + 1;
      lines.push(`recorded ${name}, ${label[track]}: ${pct(judged.length - rejected.length, judged.length)} of ${judged.length} correct clips accepted · rejected by ${JSON.stringify(byRule)}`);
      out[`recorded-${name}-${track}`] = {
        clips: judged.length,
        accepted: judged.length - rejected.length,
        rejectedBy: byRule,
        rejected: rejected.map((x) => ({ target: x.r.target, text: x.r.text, rule: x.j.rule, azure: x.r.azure?.accuracy, recognized: x.r.azure?.recognized, iqra: x.r.iqra?.join(" ") })),
      };
    }
  }

  // 2. Probe words: correct accepted, errors rejected?
  const probe = ok.filter((r) => r.source === "probe");
  const types = [...new Set(probe.map((r) => r.variant))].sort();
  const probeOut: Record<string, unknown> = {};
  for (const type of types) {
    const group = probe.filter((r) => r.variant === type);
    const cells = tracks.map((track) => {
      const accepted = group.filter((r) => judge(r, track).passed).length;
      return `${label[track]} accepts ${pct(accepted, group.length)}`;
    });
    lines.push(`probe ${type} (${group.length} clips): ${cells.join(" · ")}`);
    probeOut[type] = Object.fromEntries(tracks.map((track) => [track, { clips: group.length, accepted: group.filter((r) => judge(r, track).passed).length }]));
  }
  out.probe = probeOut;
  out.probeRows = probe.map((r) => ({ target: r.target, variant: r.variant, voice: r.voice, text: r.text, azure: r.azure?.accuracy, recognized: r.azure?.recognized, iqra: r.iqra?.join(" "), beginner: judge(r, "speaking"), advanced: judge(r, "pronunciation") }));

  // 3. Azure with the vocalised reference: does the score tell a left-out tanwin?
  const vocal = ok.filter((r) => r.azureVocalised);
  const lastPhonemes = (a: AzureLite | null | undefined) => {
    const p = a?.words.at(-1)?.phonemes ?? [];
    return p.slice(-3).map((x) => `${x.phoneme ?? "?"}:${x.accuracy ?? "?"}`).join(" ");
  };
  const vocalOut = vocal.map((r) => ({ source: r.source, target: r.target, variant: r.variant, voice: r.voice, accuracy: r.azureVocalised?.accuracy, recognized: r.azureVocalised?.recognized, end: lastPhonemes(r.azureVocalised) }));
  for (const variant of ["correct", "tanwin left out"]) {
    const group = vocal.filter((r) => r.variant === variant);
    const mean = group.length ? Math.round(group.reduce((s, r) => s + (r.azureVocalised?.accuracy ?? 0), 0) / group.length) : 0;
    lines.push(`Azure with the vocalised text, ${variant}: ${group.length} clips, mean accuracy ${mean}`);
  }
  out.vocalised = vocalOut;

  writeFileSync(path.join(OUT, "eval-report.json"), JSON.stringify(out, null, 1));
  console.log(lines.join("\n"));
  console.log(`Wrote results/eval-report.json (${ok.length} rows, ${rows.length - ok.length} errors).`);
}

// ---------------------------------------------------------------------------
// --analyse: other ways to judge the same answers (docs/evaluation-exam.md).

export type Verdict = { passed: boolean; rule: string };
export type Usable = AzureLite & { accuracy: number; pronunciation: number };
export const usable = (a: AzureLite | null): a is Usable => !!a && a.accuracy !== null && a.pronunciation !== null;

/** The vocalised CORRECT text of a row's target (a probe error clip speaks another text). */
export const modelOf = (row: Row) => (row.source === "probe" ? probeModels.get(row.target) ?? row.text : row.text);

const VOWEL = /^(a|i|u|aa|ii|uu|A|I|U|AA|II|UU)$/;
/** IQRA tokens → consonants only, a doubled token single; و ي (often a long vowel) and unknown tokens left out. */
export function skeleton(tokens: string[]): string[] {
  return tokens
    .filter((t) => !VOWEL.test(t) && t !== "<unk>")
    .map((t) => (t.length === 2 && t[0] === t[1] ? t[0]! : t))
    .filter((t) => t !== "w" && t !== "y");
}

/** The skeletons a speaker of `text` may produce: with or without the tanwin n, a final ة as t, h or nothing. */
export function forms(text: string): string[][] {
  let base = skeleton(expectedPhonemes(text));
  const out = [base];
  if (hasTanwinEnd(text) && base.at(-1) === "n") out.push((base = base.slice(0, -1)));
  if (/ة[ًٌٍَُِّ]*$/.test(text.trim()) && (base.at(-1) === "t" || base.at(-1) === "h")) out.push(base.slice(0, -1), [...base.slice(0, -1), "h"], [...base.slice(0, -1), "t"]);
  return out;
}

export function distance(a: string[], b: string[]): number {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j]! + 1, row[j - 1]! + 1, prev[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = row;
  }
  return prev[b.length]!;
}
const nearest = (heard: string[], text: string) => Math.min(...forms(text).map((f) => distance(heard, f)));

/**
 * Idea 3: is what IQRA heard closer to the correct word or to an error German-speaking learners make?
 * "far": nothing like the word (more than half of its consonants differ).
 */
export function nearestVerdict(iqraTokens: string[] | null, model: string): "correct" | "error" | "tie" | "far" {
  if (!iqraTokens?.length) return "tie";
  const heard = skeleton(iqraTokens);
  const dCorrect = nearest(heard, model);
  const length = skeleton(expectedPhonemes(model)).length;
  if (dCorrect > Math.max(1, Math.floor(length / 2))) return "far";
  const errors = errorVariants(model, 99);
  const dError = errors.length ? Math.min(...errors.map((e) => nearest(heard, e.text))) : Infinity;
  return dCorrect < dError ? "correct" : dCorrect > dError ? "error" : "tie";
}

const ARABIC_LETTER = /[ء-ي]/;
/**
 * Idea 4: Azure's lowest score for the letters a learner may say wrong (Azure scores one sound per
 * letter of the unvocalised word, in order). null: no such letter, or Azure's sounds do not line up.
 */
export function azureHardLetterScore(a: AzureLite, target: string): number | null {
  if (isSentence(target)) return null;
  const letters = Array.from(target).filter((ch) => ARABIC_LETTER.test(ch));
  const scores = a.words[0]?.phonemes ?? [];
  if (scores.length !== letters.length) return null;
  const hard = letters.map((ch, i) => (LEARNER_ERRORS[ch] ? scores[i]?.accuracy ?? null : null)).filter((s): s is number => s !== null);
  return hard.length ? Math.min(...hard) : null;
}

/** Rule sets changed for one target. */
export type Tables = Record<string, RuleSet>;
export const listOf = (condition: string) => condition.match(/^iqra_phonemes\s*(?:does not contain|contains)\s*\[(.*)\]$/)?.[1]?.replace(/['\s]/g, "").split(",").filter(Boolean) ?? null;
export const withList = (condition: string, list: string[]) => condition.replace(/\[.*\]$/, `[${list.map((t) => `'${t}'`).join(",")}]`);

export function changed(base: Tables, target: string, change: (rules: RuleSet) => RuleSet): Tables {
  return base[target] ? { [target]: change(base[target]!) } : {};
}
export const noTanwinCheck = (rules: RuleSet): RuleSet =>
  Object.fromEntries(Object.entries(rules).filter(([name]) => name !== "said_without_tanwin").map(([name, r]) => [name, { ...r, conditions: r.conditions.filter((c) => !/ends? with/.test(c)) }]));
/** A word spoken with tanwin: its last letter (heard together with the tanwin) is not required. */
const finalLetterFree = (target: string, model: string) => (rules: RuleSet): RuleSet => {
  if (!hasTanwinEnd(model)) return rules;
  const last = Array.from(target).filter((ch) => ARABIC_LETTER.test(ch)).at(-1);
  const token = last ? CONSONANT[last] : undefined;
  if (!token) return rules;
  return Object.fromEntries(Object.entries(rules).map(([name, r]) => [name, { ...r, conditions: r.conditions.map((c) => {
    const list = listOf(c);
    if (!list || !list.at(-1)!.split("|").includes(token) || list.filter((t) => t.split("|").includes(token)).length !== 1) return c;
    return withList(c, list.slice(0, -1));
  }) }]));
};
const DHA_GROUP = "Z|ZZ|z|zz|*|**|D|DD";
const dhaAlsoSad = (rules: RuleSet): RuleSet =>
  Object.fromEntries(Object.entries(rules).map(([name, r]) => [name, { ...r, conditions: r.conditions.map((c) => c.replace(DHA_GROUP, `${DHA_GROUP}|S|SS|s|ss`)) }]));

export function advancedWith(rules: Tables, row: Row, a: Usable): Verdict {
  const azureOk = a.accuracy >= MIN_ACCURACY && (a.firstSoundScore === null || a.firstSoundScore >= MIN_FIRST_SOUND_SCORE);
  const ev = evaluateLetterConditions({ target: row.target, azureAccuracy: a.accuracy, azureRecognized: a.recognized, iqraPhonemes: row.iqra ?? [] }, { ...CONDITION_RULES, ...rules });
  return { passed: ev?.rule === "excellent" && azureOk, rule: ev?.rule ?? "no_matching_rule" };
}
export function beginnerWith(rules: Tables, row: Row, a: Usable): Verdict {
  if (!speakingAzurePassed(a, row.target)) return { passed: false, rule: "azure" };
  const phonemes = row.iqra ?? [];
  if (!phonemes.length || !BEGINNER_RULES[row.target]) return { passed: true, rule: "azure only" };
  const ev = evaluateLetterConditions({ target: row.target, azureAccuracy: a.accuracy, azureRecognized: a.recognized, iqraPhonemes: phonemes }, { ...BEGINNER_RULES, ...rules });
  if (ev && ev.rule !== "excellent" && sentenceSoundsHeard(row.target, phonemes)) return { passed: true, rule: "excellent (2/3)" };
  return { passed: !ev || ev.rule === "excellent", rule: ev?.rule ?? "no rule" };
}

type Policy = { name: string; judge: (row: Row, a: Usable) => Verdict };
/** A word of a vocabulary list (not a letter name or a sound such as حَ, whose vowel is the point). */
export const isVocabularyWord = (target: string) => !isSentence(target) && !!VOCABULARY_RULES[target] && !SOUND_RULES[target] && !LETTER_RULES[target];
const AZURE_LETTER_MIN = Number(arg("letter-min") ?? 80);

const POLICIES: Policy[] = [
  { name: "Advanced today", judge: (r) => judge(r, "pronunciation") },
  { name: "A1 Advanced, no tanwin check", judge: (r, a) => advancedWith(changed(CONDITION_RULES, r.target, noTanwinCheck), r, a) },
  { name: "A2 A1 + last letter free (tanwin words)", judge: (r, a) => advancedWith(changed(CONDITION_RULES, r.target, (x) => finalLetterFree(r.target, modelOf(r))(noTanwinCheck(x))), r, a) },
  {
    name: "A3 Advanced: nearer to the word than to a learner error",
    judge: (r, a) => {
      if (!isVocabularyWord(r.target)) return isSentence(r.target) ? advancedWith(changed(CONDITION_RULES, r.target, noTanwinCheck), r, a) : judge(r, "pronunciation");
      const v = nearestVerdict(r.iqra, modelOf(r));
      const azureOk = a.accuracy >= 70 && (a.firstSoundScore === null || a.firstSoundScore >= MIN_FIRST_SOUND_SCORE);
      return { passed: azureOk && v === "correct", rule: azureOk ? v : "azure" };
    },
  },
  {
    name: `A4 A3, a tie: Azure's score of the hard letters ≥ ${AZURE_LETTER_MIN} decides`,
    judge: (r, a) => {
      if (!isVocabularyWord(r.target)) return isSentence(r.target) ? advancedWith(changed(CONDITION_RULES, r.target, noTanwinCheck), r, a) : judge(r, "pronunciation");
      const v = nearestVerdict(r.iqra, modelOf(r));
      const azureOk = a.accuracy >= 70 && (a.firstSoundScore === null || a.firstSoundScore >= MIN_FIRST_SOUND_SCORE);
      const letter = azureHardLetterScore(a, r.target);
      const passed = azureOk && (v === "correct" || (v === "tie" && (letter ?? 0) >= AZURE_LETTER_MIN));
      return { passed, rule: azureOk ? v : "azure" };
    },
  },
  {
    name: "A5 A3, a tie (IQRA heard neither clearly) accepted",
    judge: (r, a) => {
      if (!isVocabularyWord(r.target)) return isSentence(r.target) ? advancedWith(changed(CONDITION_RULES, r.target, noTanwinCheck), r, a) : judge(r, "pronunciation");
      const v = nearestVerdict(r.iqra, modelOf(r));
      const azureOk = a.accuracy >= 70 && (a.firstSoundScore === null || a.firstSoundScore >= MIN_FIRST_SOUND_SCORE);
      return { passed: azureOk && (v === "correct" || v === "tie"), rule: azureOk ? v : "azure" };
    },
  },
  { name: "Beginner today", judge: (r) => judge(r, "speaking") },
  { name: "B1 Beginner, last letter free (tanwin words)", judge: (r, a) => beginnerWith(changed(BEGINNER_RULES, r.target, finalLetterFree(r.target, modelOf(r))), r, a) },
  { name: "B2 B1 + ظ may be heard as ص/س", judge: (r, a) => beginnerWith(changed(BEGINNER_RULES, r.target, (x) => dhaAlsoSad(finalLetterFree(r.target, modelOf(r))(x))), r, a) },
  {
    name: "B3 Beginner: Azure, then not nearer to a learner error",
    judge: (r, a) => {
      if (!isVocabularyWord(r.target)) return judge(r, "speaking");
      if (!speakingAzurePassed(a, r.target)) return { passed: false, rule: "azure" };
      const v = nearestVerdict(r.iqra, modelOf(r));
      return { passed: v !== "error" && v !== "far", rule: v };
    },
  },
  {
    name: "B4 Beginner: Azure, then IQRA heard something like the word",
    judge: (r, a) => {
      if (!isVocabularyWord(r.target)) return judge(r, "speaking");
      if (!speakingAzurePassed(a, r.target)) return { passed: false, rule: "azure" };
      const v = nearestVerdict(r.iqra, modelOf(r));
      return { passed: v !== "far", rule: v };
    },
  },
];

function analyse(rows: Row[]) {
  const ok = rows.filter((r) => !r.error);
  const groups: Array<[string, Row[], "accept" | "reject"]> = [
    ["recorded words (correct)", ok.filter((r) => r.source === "recorded" && isVocabularyWord(r.target)), "accept"],
    ["recorded letters, sounds (correct)", ok.filter((r) => r.source === "recorded" && !isSentence(r.target) && !isVocabularyWord(r.target)), "accept"],
    ["recorded sentences (correct)", ok.filter((r) => r.source === "recorded" && isSentence(r.target)), "accept"],
    ["probe correct", ok.filter((r) => r.source === "probe" && r.kind === "correct"), "accept"],
    ["probe tanwin left out", ok.filter((r) => r.variant === "tanwin left out"), "reject"],
    ["probe learner errors (all)", ok.filter((r) => r.variant.startsWith("error")), "reject"],
    ...[...new Set(ok.filter((r) => r.variant.startsWith("error")).map((r) => r.variant))].sort().map((v) => [`  ${v}`, ok.filter((r) => r.variant === v), "reject"] as [string, Row[], "reject"]),
  ];
  const table: Record<string, Record<string, string>> = {};
  for (const policy of POLICIES) {
    const cells: Record<string, string> = {};
    for (const [name, group, want] of groups) {
      const verdicts = group.map((r) => (usable(r.azure) ? policy.judge(r, r.azure) : { passed: false, rule: "unclear_audio" }));
      const good = verdicts.filter((v) => (want === "accept" ? v.passed : !v.passed)).length;
      cells[name] = `${pct(good, group.length)} ${want === "accept" ? "accepted" : "caught"} (${group.length})`;
    }
    table[policy.name] = cells;
  }
  for (const [policy, cells] of Object.entries(table)) {
    console.log(`\n${policy}`);
    for (const [group, cell] of Object.entries(cells)) console.log(`  ${group.padEnd(32)} ${cell}`);
  }
  // IQRA and the tanwin: how often does it hear the n at the end?
  const endsN = (t: string[] | null) => !!t && /^nn?$/.test(t.at(-1) ?? "");
  for (const [name, group] of [
    ["recorded words spoken with tanwin", ok.filter((r) => r.source === "recorded" && isVocabularyWord(r.target) && hasTanwinEnd(r.text))],
    ["probe correct, with tanwin", ok.filter((r) => r.source === "probe" && r.variant === "correct" && hasTanwinEnd(r.text))],
    ["probe tanwin left out", ok.filter((r) => r.variant === "tanwin left out")],
  ] as const) console.log(`IQRA ends with n: ${pct(group.filter((r) => endsN(r.iqra)).length, group.length)} of ${group.length} (${name})`);
  // Each learner error: how often IQRA hears a CORRECT clip nearer to it than to the word, and catches the error itself.
  for (const pair of [...new Set(ok.filter((r) => r.variant.startsWith("error")).map((r) => r.variant))].sort()) {
    let correct = 0, misheard = 0, errors = 0, caught = 0;
    for (const r of ok) {
      if (!isVocabularyWord(r.target) || !r.iqra?.length) continue;
      const v = errorVariants(modelOf(r), 99).find((e) => e.variant === pair);
      if (!v) continue;
      const closer = nearest(skeleton(r.iqra), v.text) < nearest(skeleton(r.iqra), modelOf(r));
      if (r.kind === "correct") { correct++; if (closer) misheard++; }
      else if (r.variant === pair) { errors++; if (closer) caught++; }
    }
    console.log(`${pair}: correct clips heard nearer to the error ${pct(misheard, correct)} of ${correct} · error clips caught ${pct(caught, errors)} of ${errors}`);
  }
  // Azure's score of the hard letters: does it tell a learner error from the correct sound?
  const hist = (group: Row[]) => {
    const scores = group.map((r) => (usable(r.azure) ? azureHardLetterScore(r.azure, r.target) : null)).filter((s): s is number => s !== null).sort((x, y) => x - y);
    const q = (p: number) => scores[Math.floor(p * (scores.length - 1))] ?? "–";
    return `${scores.length} clips · min ${q(0)} · 10 % ${q(0.1)} · median ${q(0.5)} · ≥ 80: ${pct(scores.filter((s) => s >= 80).length, scores.length)}`;
  };
  console.log(`\nAzure's score of the hard letters, correct clips: ${hist(ok.filter((r) => r.kind === "correct"))}`);
  console.log(`Azure's score of the hard letters, learner errors: ${hist(ok.filter((r) => r.variant.startsWith("error")))}`);
  writeFileSync(path.join(OUT, "eval-analysis.json"), JSON.stringify({ generated: new Date().toISOString(), letterMin: AZURE_LETTER_MIN, table }, null, 1));
  console.log("\nWrote results/eval-analysis.json.");
}

// ---------------------------------------------------------------------------

async function main() {
  const jobs = allJobs();
  if (process.argv.includes("--plan")) {
    const rec = jobs.filter((j) => j.source === "recorded");
    const probe = jobs.filter((j) => j.source === "probe");
    console.log(`recorded: ${rec.length} clips (${rec.filter((j) => !isSentence(j.target)).length} words, ${rec.filter((j) => isSentence(j.target)).length} sentences), ${rec.filter((j) => j.vocalised).length} also with the vocalised reference`);
    console.log(`probe: ${probeWords().length} words → ${probe.length} clips (${probe.filter((j) => j.vocalised).length} also vocalised)`);
    for (const w of probeWords()) console.log(`  ${w.target}\t${w.text}\t${[...(hasTanwinEnd(w.text) ? [withoutTanwin(w.text)] : []), ...errorVariants(w.text).map((v) => `${v.variant}: ${v.text}`)].join(" | ")}`);
    return;
  }
  if (process.argv.includes("--report")) return report(readRows());
  if (process.argv.includes("--analyse")) return analyse(readRows());

  const missing = [!azureKey && "AZURE_SPEECH_KEY", !azureRegion && "AZURE_SPEECH_REGION", !iqraBase && "IQRA_URL"].filter(Boolean);
  if (missing.length) {
    console.error(`Not measured: ${missing.join(", ")} not set (node --env-file=.env.local …).`);
    process.exit(2);
  }
  mkdirSync(CLIPS, { recursive: true });
  const done = new Set(readRows().filter((r) => !r.error).map(rowKey));
  const open = jobs.filter((j) => !done.has(rowKey(j)));
  const todo = open.slice(0, Number(arg("limit") ?? Infinity));
  console.log(`${jobs.length} clips in total, ${jobs.length - open.length} already measured, ${todo.length} to go now.`);
  let finished = 0;
  let errors = 0;
  const started = Date.now();
  await pool(todo, Number(arg("concurrency") ?? 2), async (job) => {
    const row = await measure(job);
    if (row.error) errors++;
    appendFileSync(JSONL, JSON.stringify(row) + "\n");
    if (++finished % 50 === 0 || finished === todo.length) {
      const rate = finished / ((Date.now() - started) / 1000);
      console.log(`${finished}/${todo.length} (${errors} errors) · ${rate.toFixed(2)} clips/s · ~${Math.round((todo.length - finished) / rate / 60)} min left`);
    }
  });
  report(readRows());
}

// Run directly (vite-node), not when a test or another script (scripts/measure-as-library.ts) imports the helpers.
if (!process.env.VITEST && !process.env.MEASURE_AS_LIBRARY) {
  main().catch((error: unknown) => {
    console.error(error);
    process.exit(2);
  });
}
