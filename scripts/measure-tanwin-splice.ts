// The «أَيْضًا» trick for the tanwin (Dec 2026, after docs/evaluation-exam.md). IQRA learned from
// reciters, who stop on a word WITHOUT its tanwin, so it rarely writes the tanwin n at the END of a
// recording (76 % of our correct word clips, 0 of 6 of a real learner's «جديد»). In the middle of a
// phrase it writes it almost always (15 of 16 in our sentence clips, before a letter that is not
// و ر م ل ي ن). So: glue a recorded «أَيْضًا» right after the learner's word, send that to IQRA, and
// look for the n before أيضًا. Only measures; no app behaviour changes.
//
// Clips (the ones of measure-evaluation.ts, results/eval-measure.jsonl; nothing new is synthesised):
//   recorded – correct word clips spoken with tanwin (they have it: no left-out version exists);
//   probe    – the Azure-voice words with the tanwin and the SAME words with it left out.
// Each clip: its trailing silence cut at the end of the speech (+ --gap ms), then the carrier
// (its own leading silence cut, level matched to the word), then 0.35 s of silence (as the app).
//
// usage (repo root; ffmpeg on the PATH; .env.local as for measure-evaluation.ts):
//   node --env-file=.env.local node_modules/vite-node/vite-node.mjs -c vitest.config.mts scripts/measure-tanwin-splice.ts --
//     --carrier=<audio of أَيْضًا> [--name=reham] [--gap=0] [--concurrency=3] [--limit=N] [--only=probe|recorded] [--analyse]
//     --nun=<recording> --part=1|2|3   (a real voice: does IQRA hear a final ن / the tanwin? see NUN_PARTS)
import "./measure-as-library";

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { appendFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import { encodeWav } from "@/lib/audio/wav";
import { trimSilence } from "@/lib/audio/trim-silence";

import { CONDITION_RULES } from "@/lib/pronunciation/rules";

import { advancedWith, changed, clipFor, hasTanwinEnd, iqra, isVocabularyWord, judge, noTanwinCheck, pool, readRows, usable, type Row } from "./measure-evaluation";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "results");
const CLIPS = path.join(OUT, "clips");
const SR = 16000;
const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);

const carrierFile = arg("carrier");
const name = arg("name") ?? (carrierFile ? path.basename(carrierFile).replace(/\.[^.]+$/, "") : "carrier");
const gapMs = Number(arg("gap") ?? 0);
const JSONL = path.join(OUT, `tanwin-splice-${name}-g${gapMs}.jsonl`);

// ---------------------------------------------------------------------------
// Audio.

/**
 * A WAV buffer or an audio FILE (by its path: an m4a from a phone or Windows' Sound Recorder keeps its
 * index at the end, which ffmpeg cannot reach through a pipe) → 16 kHz mono float samples.
 */
function decode(input: Buffer | string): Float32Array {
  const source = typeof input === "string" ? { args: ["-i", input], options: {} } : { args: ["-i", "pipe:0"], options: { input } };
  const out = spawnSync("ffmpeg", ["-loglevel", "error", ...source.args, "-ar", String(SR), "-ac", "1", "-f", "f32le", "pipe:1"], { ...source.options, maxBuffer: 256 * 1024 * 1024 });
  if (out.status !== 0) throw new Error(`ffmpeg: ${out.stderr.toString()}`);
  const bytes = out.stdout;
  return new Float32Array(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
}

// TRIM_SILENCE is `as const`, so its option types are the literal defaults.
const NO_PAD = { padMs: 0 } as unknown as Parameters<typeof trimSilence>[2];

/** Where the speech is: trimSilence's own edges, without its padding. */
function speech(samples: Float32Array): { start: number; end: number } {
  const t = trimSilence(samples, SR, NO_PAD);
  if (!t.trimmed) return { start: 0, end: samples.length };
  return { start: Math.round((t.startMs * SR) / 1000), end: Math.round((t.endMs * SR) / 1000) };
}

const rms = (s: Float32Array) => Math.sqrt(s.reduce((sum, x) => sum + x * x, 0) / Math.max(1, s.length));

function fade(s: Float32Array, ms: number, out: boolean) {
  const n = Math.min(s.length, Math.round((SR * ms) / 1000));
  for (let i = 0; i < n; i++) {
    const k = out ? s.length - 1 - i : i;
    s[k]! *= i / n;
  }
}

const silence = (ms: number) => new Float32Array(Math.round((SR * ms) / 1000));

function concat(parts: Float32Array[]): Float32Array {
  const out = new Float32Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

const toWavBuffer = async (s: Float32Array) => Buffer.from(await encodeWav(s, SR).arrayBuffer());

/** The carrier: its speech from 20 ms before the start to the end, a short fade-in. */
function loadCarrier(file: string): { samples: Float32Array; level: number } {
  const all = decode(file);
  const { start, end } = speech(all);
  const samples = all.slice(Math.max(0, start - Math.round(SR * 0.02)), end);
  fade(samples, 5, false);
  return { samples, level: rms(all.subarray(start, end)) };
}

/** Word (0.35 s before its speech, cut gapMs after it) + carrier at the word's level + 0.35 s. */
function splice(word: Float32Array, carrier: { samples: Float32Array; level: number }): Float32Array {
  const { start, end } = speech(word);
  const head = word.slice(Math.max(0, start - Math.round(SR * 0.35)), Math.min(word.length, end + Math.round((SR * gapMs) / 1000)));
  fade(head, 5, true);
  const gain = carrier.level > 0 ? rms(word.subarray(start, end)) / carrier.level : 1;
  const tail = carrier.samples.map((x) => x * gain);
  return concat([head, tail, silence(350)]);
}

// ---------------------------------------------------------------------------
// What IQRA heard.

const VOWEL = /^(a|A|aa|AA|i|I|ii|II|u|U|uu|UU)$/;
const LONG = /^(aa|AA|ii|II|uu|UU)$/;
const SHORT = /^(a|A|i|I|u|U)$/;
const N = /^nn?$/;

/**
 * IQRA's tokens of word + أيضًا → the word's tokens alone: the carrier begins at the LAST y followed by
 * a D-like sound (أيضًا = < a y D A …). The a before that y and the sound before it (IQRA writes the
 * hamza of أيضًا as <, or hears it as b, g …) belong to the carrier too, unless that sound is an n:
 * an n there is the word's own (the tanwin). null: the carrier was not found.
 */
export function wordPart(tokens: string[]): string[] | null {
  for (let k = tokens.length - 2; k >= 0; k--) {
    if (!/^yy?$/.test(tokens[k]!) || !/^(DD?|dd?|ZZ?|zz?|TT?|tt?|\*\*?)$/.test(tokens[k + 1]!)) continue;
    let j = k - 1;
    // IQRA sometimes hears أيضًا as «< a r y D …».
    if (j >= 1 && /^(r|l)$/.test(tokens[j]!) && VOWEL.test(tokens[j - 1]!)) j--;
    if (j >= 0 && VOWEL.test(tokens[j]!)) j--;
    // The hamza of أيضًا: written < (or E), or heard as another sound right after the tanwin n («u n b a y»).
    // Another sound after anything else is the word's own last letter (أَرْنَب: «n aa b a y»).
    if (j >= 0 && (/^(<<?|EE?)$/.test(tokens[j]!) || (j >= 1 && !VOWEL.test(tokens[j]!) && !N.test(tokens[j]!) && N.test(tokens[j - 1]!)))) j--;
    return tokens.slice(0, j + 1);
  }
  return null;
}

const MARKS = /[ً-ْٰـ]/g;
/** The last letter of the word itself (a tanwin alif/ى left out): ن needs a SECOND n for its tanwin. */
const lastLetter = (text: string) => text.replace(MARKS, "").trim().replace(/[.,!?؟،]+$/, "").replace(/[اى]$/, "").at(-1) ?? "";

/**
 * The tanwin n at the end of `tokens`: n last, not right after a LONG vowel (قَدِيم heard «q A d ii n»:
 * the م itself was heard as n), and for a word ending in ن one more n before it (n V n or n n).
 */
export function tanwinHeard(tokens: string[] | null, text: string): boolean {
  if (!tokens || tokens.length < 2 || !N.test(tokens.at(-1)!) || LONG.test(tokens.at(-2)!)) return false;
  if (lastLetter(text) !== "ن") return true;
  return N.test(tokens.at(-2)!) || (SHORT.test(tokens.at(-2)!) && tokens.length >= 3 && N.test(tokens.at(-3)!));
}

// ---------------------------------------------------------------------------
// Clips.

type Item = { key: string; group: string; row: Row };

function items(): Item[] {
  const only = arg("only");
  const out: Item[] = [];
  for (const row of readRows()) {
    if (row.error || !row.iqra) continue;
    let group: string | null = null;
    if (row.source === "recorded" && isVocabularyWord(row.target) && hasTanwinEnd(row.text)) group = "recorded, with tanwin";
    else if (row.source === "probe" && row.variant === "correct" && hasTanwinEnd(row.text)) group = "Azure voice, with tanwin";
    else if (row.source === "probe" && row.variant === "tanwin left out") group = "Azure voice, tanwin LEFT OUT";
    if (!group || (only && row.source !== only)) continue;
    // A probe clip must already be in results/clips: nothing is synthesised again.
    if (row.source === "probe") {
      const cached = path.join(CLIPS, `${createHash("sha1").update(`eval|${row.voice}|${row.text}`).digest("hex").slice(0, 16)}.wav`);
      if (!existsSync(cached)) continue;
    }
    out.push({ key: `${row.source}|${row.target}|${row.text}|${row.voice}`, group, row });
  }
  return out;
}

type Result = { key: string; group: string; text: string; voice: string; baseline: string[]; spliced: string[] | null; error?: string };

function readResults(): Map<string, Result> {
  const map = new Map<string, Result>();
  if (existsSync(JSONL)) for (const line of readFileSync(JSONL, "utf8").split("\n")) if (line.trim()) {
    const r = JSON.parse(line) as Result;
    if (!r.error) map.set(r.key, r);
  }
  return map;
}

const pct = (n: number, of: number) => (of ? `${Math.round((100 * n) / of)} %` : "–");

function analyse() {
  const results = [...readResults().values()];
  console.log(`\n${path.basename(JSONL)}: ${results.length} clips\n`);
  const groups = [...new Set(results.map((r) => r.group))];
  console.log(`${"".padEnd(32)} ${"n heard, word alone".padEnd(22)} ${"n heard, + أيضًا".padEnd(20)} carrier not found`);
  for (const g of groups) {
    const rs = results.filter((r) => r.group === g);
    const before = rs.filter((r) => tanwinHeard(r.baseline, r.text)).length;
    const parts = rs.map((r) => (r.spliced ? wordPart(r.spliced) : null));
    const after = rs.filter((r, i) => tanwinHeard(parts[i]!, r.text)).length;
    const missing = parts.filter((p) => p === null).length;
    console.log(`${g.padEnd(32)} ${`${pct(before, rs.length)} (${before}/${rs.length})`.padEnd(22)} ${`${pct(after, rs.length)} (${after}/${rs.length})`.padEnd(20)} ${missing}`);
  }
  // The whole Advanced decision (the app's own rules and Azure answer), today vs. IQRA's tokens of
  // word + أيضًا (the carrier cut off): does the trick also keep the other letters right?
  const rows = new Map(readRows().map((r) => [`${r.source}|${r.target}|${r.text}|${r.voice}`, r]));
  // No tanwin check at all (the doc's proposal 1), on the word alone and on the word part of word + أيضًا
  // (the second shows whether gluing أيضًا changes how IQRA hears the OTHER letters).
  const noCheck = (row: Row) => (usable(row.azure) ? advancedWith(changed(CONDITION_RULES, row.target, noTanwinCheck), row, row.azure).passed : false);
  const spliced = (r: Result): Row => ({ ...rows.get(r.key)!, iqra: (r.spliced && wordPart(r.spliced)) ?? r.baseline });
  console.log(`\nAdvanced (ALIF Pronunciation) accepts:${"".padEnd(4)} today   no tanwin check   with أيضًا   letters only, with أيضًا`);
  for (const g of groups) {
    const rs = results.filter((r) => r.group === g && rows.has(r.key));
    const count = (f: (r: Result) => boolean) => pct(rs.filter(f).length, rs.length);
    console.log(
      `  ${g.padEnd(40)} ${count((r) => judge(rows.get(r.key)!, "pronunciation").passed).padEnd(8)}${count((r) => noCheck(rows.get(r.key)!)).padEnd(18)}${count((r) => judge(spliced(r), "pronunciation").passed).padEnd(13)}${count((r) => noCheck(spliced(r)))}   (of ${rs.length})`
    );
    const reasons = new Map<string, number>();
    for (const r of rs) {
      const v = judge({ ...rows.get(r.key)!, iqra: (r.spliced && wordPart(r.spliced)) ?? r.baseline }, "pronunciation");
      if (!v.passed) reasons.set(v.rule, (reasons.get(v.rule) ?? 0) + 1);
    }
    console.log(`    rejected with أيضًا because: ${[...reasons].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(", ") || "–"}`);
  }
  if (process.argv.includes("--misses")) for (const g of groups) {
    const wrong = results.filter((r) => r.group === g && tanwinHeard(r.spliced && wordPart(r.spliced), r.text) === g.includes("LEFT OUT"));
    console.log(`\n${g} – ${g.includes("LEFT OUT") ? "n invented" : "n missed"} with أيضًا (${wrong.length}):`);
    for (const r of wrong) console.log(`  ${r.text.padEnd(14)} ${r.voice.padEnd(9)} alone: ${r.baseline.join(" ").padEnd(26)} + أيضًا: ${r.spliced?.join(" ") ?? "–"}`);
  }
  for (const g of groups) {
    console.log(`\n${g} – examples:`);
    for (const r of results.filter((x) => x.group === g).slice(0, 12)) {
      const part = r.spliced ? wordPart(r.spliced) : null;
      console.log(`  ${r.text.padEnd(14)} ${r.voice.padEnd(9)} alone: ${r.baseline.join(" ").padEnd(26)} + أيضًا: ${r.spliced?.join(" ") ?? "–"}  → ${tanwinHeard(part, r.text) ? "n" : "no n"}`);
    }
  }
}

// ---------------------------------------------------------------------------
// A real speaker (--voice=<recording>): the ten words below with their tanwin, a long pause, then the
// same ten stopped without it (قَدِيمْ …), about two seconds apart. Each word is cut out, trimmed as the
// browser does (trimSilence), and sent alone (Azure + IQRA, as the app) and glued to the carrier (IQRA).

const VOICE_WORDS = ["قديم", "جديد", "مظلم", "صقر", "صندوق", "ساعة", "حصان", "ضيف", "أسد", "دجاجة"];

/** Speech parts of a recording, from ffmpeg's silencedetect (pauses of 0.6 s or more). */
function speechParts(file: string): Array<[number, number]> {
  const out = spawnSync("ffmpeg", ["-hide_banner", "-i", file, "-af", "silencedetect=noise=-38dB:d=0.6", "-f", "null", "-"], { maxBuffer: 64 * 1024 * 1024 });
  const log = out.stderr.toString();
  const starts = [...log.matchAll(/silence_start: ([\d.]+)/g)].map((m) => Number(m[1]));
  const ends = [...log.matchAll(/silence_end: ([\d.]+)/g)].map((m) => Number(m[1]));
  const parts: Array<[number, number]> = [];
  let from = starts[0] === 0 ? ends.shift()! : 0;
  if (starts[0] === 0) starts.shift();
  for (let i = 0; i < starts.length; i++) {
    parts.push([from, starts[i]!]);
    from = ends[i] ?? Infinity;
  }
  return parts.filter(([a, b]) => b - a > 0.15);
}

async function voice(file: string, carrier: { samples: Float32Array; level: number }) {
  const { azure, probeWords, withoutTanwin } = await import("./measure-evaluation");
  const model = new Map(probeWords().map((w) => [w.target, w.text]));
  const texts = VOICE_WORDS.map((t) => model.get(t) ?? t);
  const jobs = [...texts.map((text, i) => ({ target: VOICE_WORDS[i]!, text, variant: "correct" })), ...texts.map((text, i) => ({ target: VOICE_WORDS[i]!, text: withoutTanwin(text), variant: "tanwin left out" }))];
  const parts = speechParts(file);
  if (parts.length !== jobs.length) throw new Error(`${parts.length} words found in ${file}, expected ${jobs.length}: ${parts.map(([a, b]) => `${a.toFixed(2)}–${b.toFixed(2)}`).join(" ")}`);
  const all = decode(file);
  const out: Array<Record<string, unknown>> = [];
  for (const [i, job] of jobs.entries()) {
    const [a, b] = parts[i]!;
    const cut = all.slice(Math.max(0, Math.round((a - 0.5) * SR)), Math.min(all.length, Math.round((b + 0.5) * SR)));
    const sent = trimSilence(cut, SR).samples; // what the browser sends
    const wav = await toWavBuffer(sent);
    const alone = await iqra(wav);
    const primary = await azure(wav, job.target).catch((e: Error) => { console.log(`  azure failed for ${job.text}: ${e.message}`); return null; });
    const glued = await iqra(await toWavBuffer(splice(sent, carrier)));
    const row = { source: "recorded", kind: job.variant === "correct" ? "correct" : "wrong", variant: job.variant, target: job.target, text: job.text, voice: "speaker", vocalised: false, iqra: alone, azure: primary } as unknown as Row;
    const part = glued ? wordPart(glued) : null;
    const today = judge(row, "pronunciation");
    const trick = judge({ ...row, iqra: part ?? alone }, "pronunciation");
    out.push({ ...job, seconds: [a, b], alone, glued, part, azure: primary?.accuracy ?? null, nAlone: tanwinHeard(alone, job.text), nGlued: tanwinHeard(part, job.text), today, trick });
    console.log(
      `${job.text.padEnd(10)} azure ${String(primary?.accuracy ?? "–").padEnd(4)} alone: ${(alone ?? []).join(" ").padEnd(24)} ${tanwinHeard(alone, job.text) ? "n " : "– "} ${today.passed ? "PASS" : "fail"} ${today.passed ? "" : today.rule.padEnd(20)}` +
        ` | + أيضًا: ${(glued ?? []).join(" ").padEnd(34)} ${tanwinHeard(part, job.text) ? "n " : "– "} ${trick.passed ? "PASS" : "fail"} ${trick.passed ? "" : trick.rule}`
    );
  }
  const json = path.join(path.dirname(file), `${path.basename(file).replace(/\.[^.]+$/, "")}-results.json`);
  writeFileSync(json, JSON.stringify(out, null, 1));
  for (const variant of ["correct", "tanwin left out"]) {
    const rs = out.filter((r) => r.variant === variant);
    const count = (f: (r: Record<string, unknown>) => boolean) => rs.filter(f).length;
    console.log(
      `${variant.padEnd(16)} n heard alone ${count((r) => !!r.nAlone)}/${rs.length}, with أيضًا ${count((r) => !!r.nGlued)}/${rs.length} · Advanced accepts today ${count((r) => (r.today as { passed: boolean }).passed)}/${rs.length}, with أيضًا ${count((r) => (r.trick as { passed: boolean }).passed)}/${rs.length}`
    );
  }
  console.log(`→ ${path.relative(ROOT, json)}`);
}

/**
 * --phrases=<recording>: the speaker SAYS «قَدِيمٌ أَيْضًا» in one breath (real wasl), the ten words with
 * their tanwin, a long pause, then the same ten without it (قَدِيمْ أَيْضًا). Each phrase is cut out,
 * trimmed as the browser does, and sent to IQRA; the n is looked for before the spoken أيضًا.
 */
async function phrases(file: string) {
  const { probeWords, withoutTanwin } = await import("./measure-evaluation");
  const model = new Map(probeWords().map((w) => [w.target, w.text]));
  const texts = VOICE_WORDS.map((t) => model.get(t) ?? t);
  const jobs = [...texts.map((text) => ({ text, variant: "correct" })), ...texts.map((text) => ({ text: withoutTanwin(text), variant: "tanwin left out" }))];
  const parts = speechParts(file);
  if (parts.length !== jobs.length) throw new Error(`${parts.length} phrases found in ${file}, expected ${jobs.length}: ${parts.map(([a, b]) => `${a.toFixed(2)}–${b.toFixed(2)}`).join(" ")}`);
  const all = decode(file);
  const out: Array<{ text: string; variant: string; seconds: [number, number]; heard: string[] | null; part: string[] | null; n: boolean }> = [];
  for (const [i, job] of jobs.entries()) {
    const [a, b] = parts[i]!;
    const cut = all.slice(Math.max(0, Math.round((a - 0.5) * SR)), Math.min(all.length, Math.round((b + 0.5) * SR)));
    const heard = await iqra(await toWavBuffer(trimSilence(cut, SR).samples));
    const part = heard ? wordPart(heard) : null;
    const n = tanwinHeard(part, job.text);
    out.push({ ...job, seconds: [a, b], heard, part, n });
    console.log(`${`${job.text} أَيْضًا`.padEnd(18)} ${(heard ?? []).join(" ").padEnd(40)} ${part ? (n ? "n" : "–") : "أيضًا not found"}`);
  }
  const json = path.join(path.dirname(file), `${path.basename(file).replace(/\.[^.]+$/, "")}-phrases.json`);
  writeFileSync(json, JSON.stringify(out, null, 1));
  for (const variant of ["correct", "tanwin left out"]) {
    const rs = out.filter((r) => r.variant === variant);
    console.log(`${variant.padEnd(16)} n heard before أيضًا: ${rs.filter((r) => r.n).length}/${rs.length}`);
  }
  console.log(`→ ${path.relative(ROOT, json)}`);
}

// ---------------------------------------------------------------------------
// --nun=<recording> --part=1|2|3: does IQRA hear a final ن in a real voice? Part 1: words stopped on an
// ORIGINAL ن (sukun); part 2: words ending in ن with tanwin, said normally; part 3: part 2 again, said
// clearly like a teacher. One word every ~2 s; each is cut out, trimmed as the browser does, sent to IQRA.

const NUN_PARTS: Record<string, string[]> = {
  "1": ["نَفْتَالِينْ", "لَأَفْعَلَنْ", "مِنْ", "عَنْ", "لَكِنْ", "حَسَنْ", "الثَّامِنْ", "مُؤْمِنْ", "أُذُنْ", "مُدُنْ", "لَبَنْ", "حِصَانْ", "صَابُونْ", "لَيْمُونْ", "فِنْجَانْ", "تِلِيفُونْ", "الصِّينْ", "اثْنَانْ", "خَمْسُونْ", "الْيُونَانْ"],
  "2": ["حِصَانٌ", "صَابُونٌ", "أُذُنٌ", "لَبَنٌ", "حَسَنٌ", "مُؤْمِنٌ", "لَيْمُونٌ", "تِلِيفُونٌ", "لِسَانٌ", "لَوْنٌ", "عَيْنٌ", "فُسْتَانٌ", "بَنْطَلُونٌ", "جُبْنٌ", "تِينٌ", "رُمَّانٌ", "مَيْدَانٌ", "قُرْآنٌ", "غُصْنٌ", "يَمِينٌ"],
};
NUN_PARTS["3"] = NUN_PARTS["2"]!;

/** The word's own final ن and (for a tanwin word) the tanwin n after it, as IQRA wrote them. */
export function nunVerdict(text: string, tokens: string[] | null): { nun: boolean; tanwin: boolean | null; instead: string } {
  const t = tokens ?? [];
  const lastSound = [...t].reverse().find((x) => !VOWEL.test(x));
  const instead = lastSound && /^ll?$/.test(lastSound) ? "ل" : lastSound && /^mm?$/.test(lastSound) ? "م" : "–";
  if (!/[ًٌٍ]/.test(text)) return { nun: N.test(t.at(-1) ?? "") || (N.test(t.at(-2) ?? "") && VOWEL.test(t.at(-1) ?? "")), tanwin: null, instead };
  const tanwin = (N.test(t.at(-1) ?? "") && (N.test(t.at(-2) ?? "") || (SHORT.test(t.at(-2) ?? "") && N.test(t.at(-3) ?? "")))) || t.at(-1) === "nn";
  return { nun: tanwin || t.slice(-3).some((x) => N.test(x)), tanwin, instead };
}

async function nun(file: string, part: string) {
  const words = NUN_PARTS[part];
  if (!words) throw new Error("--part=1, 2 or 3");
  const parts = speechParts(file);
  if (parts.length !== words.length) throw new Error(`${parts.length} words found in ${file}, expected ${words.length}: ${parts.map(([a, b]) => `${a.toFixed(2)}–${b.toFixed(2)}`).join(" ")}`);
  const all = decode(file);
  const out: Array<{ text: string; seconds: [number, number]; heard: string[] | null } & ReturnType<typeof nunVerdict>> = [];
  for (const [i, text] of words.entries()) {
    const [a, b] = parts[i]!;
    const cut = all.slice(Math.max(0, Math.round((a - 0.5) * SR)), Math.min(all.length, Math.round((b + 0.5) * SR)));
    const heard = await iqra(await toWavBuffer(trimSilence(cut, SR).samples));
    const v = nunVerdict(text, heard);
    out.push({ text, seconds: [a, b], heard, ...v });
    const mark = (ok: boolean) => (ok ? "✅" : `❌${v.instead === "–" ? "" : ` (${v.instead})`}`);
    console.log(`${text.padEnd(14)} ${(heard ?? ["–"]).join(" ").padEnd(26)} ن ${mark(v.nun)}${v.tanwin === null ? "" : `  تنوين ${v.tanwin ? "✅" : "❌"}`}`);
  }
  const json = path.join(path.dirname(file), `${path.basename(file).replace(/\.[^.]+$/, "")}-nun${part}.json`);
  writeFileSync(json, JSON.stringify(out, null, 1));
  console.log(`ن heard ${out.filter((r) => r.nun).length}/${out.length}` + (part === "1" ? "" : `, tanwin heard ${out.filter((r) => r.tanwin).length}/${out.length}`) + ` → ${path.relative(ROOT, json)}`);
}

// ---------------------------------------------------------------------------
// --glue=<recording> (the --voice recording: ten words with tanwin, then the same ten without):
// Reham's idea (2026-12-13): instead of أَيْضًا, glue a meaningless syllable from another place in the
// mouth (خَا، عَ …, the app's own recordings) right after the word, no pause; IQRA only (no Azure).
// The word's part is everything before the LAST sound that stands for the syllable's first letter.

const GLUE_SOUNDS: Record<string, { file: string; first: RegExp }> = {
  "خَا": { file: "w0803.45c8a1fa.mp3", first: /^(xx?|HH?|gg?|kk?|qq?)$/ },
  "حَا": { file: "w0802.d5d44c2d.mp3", first: /^(HH?|hh?|xx?|EE?)$/ },
  "عَ": { file: "w0442.079520d7.mp3", first: /^(EE?|<<?|HH?)$/ },
  "هَ": { file: "w0387.97e6e6ba.mp3", first: /^(hh?|HH?|<<?)$/ },
  "غَ": { file: "w0454.27227a51.mp3", first: /^(gg?|xx?|qq?)$/ },
};

function gluedWordPart(tokens: string[] | null, first: RegExp): string[] | null {
  if (!tokens) return null;
  for (let k = tokens.length - 1; k >= 1; k--) if (first.test(tokens[k]!)) return tokens.slice(0, k);
  return null;
}

async function glue(file: string) {
  const { probeWords, withoutTanwin } = await import("./measure-evaluation");
  const model = new Map(probeWords().map((w) => [w.target, w.text]));
  const texts = VOICE_WORDS.map((t) => model.get(t) ?? t);
  const jobs = [...texts.map((text) => ({ text, variant: "correct" })), ...texts.map((text) => ({ text: withoutTanwin(text), variant: "tanwin left out" }))];
  const parts = speechParts(file);
  if (parts.length !== jobs.length) throw new Error(`${parts.length} words found in ${file}, expected ${jobs.length}`);
  const all = decode(file);
  const words = jobs.map((job, i) => {
    const [a, b] = parts[i]!;
    return { ...job, sent: trimSilence(all.slice(Math.max(0, Math.round((a - 0.5) * SR)), Math.min(all.length, Math.round((b + 0.5) * SR))), SR).samples };
  });
  const sounds = (arg("sounds") ?? Object.keys(GLUE_SOUNDS).join(",")).split(",");
  const out: Array<Record<string, unknown>> = [];
  const summary: string[] = [];
  for (const sound of sounds) {
    const g = GLUE_SOUNDS[sound];
    if (!g) throw new Error(`unknown sound ${sound}: ${Object.keys(GLUE_SOUNDS).join(" ")}`);
    const carrier = loadCarrier(path.join(ROOT, "public", "audio", "ar", g.file));
    const alone = await iqra(await toWavBuffer(concat([silence(350), carrier.samples, silence(350)])));
    console.log(`\n«${sound}» alone: ${alone?.join(" ") ?? "–"} · gap ${gapMs} ms`);
    const count = { correct: 0, "tanwin left out": 0 } as Record<string, number>;
    for (const w of words) {
      const heard = await iqra(await toWavBuffer(splice(w.sent, carrier)));
      const part = gluedWordPart(heard, g.first);
      const n = tanwinHeard(part, w.text);
      if (n) count[w.variant]!++;
      out.push({ sound, gap: gapMs, text: w.text, variant: w.variant, heard, part, n });
      console.log(`  ${`${w.text}+${sound}`.padEnd(16)} ${(heard ?? ["–"]).join(" ").padEnd(34)} ${part ? (n ? "n ✅" : "–") : `«${sound}» not found`}`);
    }
    summary.push(`«${sound}»: tanwin heard ${count.correct}/10 · n invented when left out ${count["tanwin left out"]}/10`);
  }
  const json = path.join(path.dirname(file), `${path.basename(file).replace(/\.[^.]+$/, "")}-glue-g${gapMs}.json`);
  writeFileSync(json, JSON.stringify(out, null, 1));
  console.log(`\n${summary.join("\n")}\n→ ${path.relative(ROOT, json)}`);
}

async function main() {
  if (process.argv.includes("--analyse")) return analyse();
  if (arg("glue")) return glue(arg("glue")!);
  if (arg("nun")) return nun(arg("nun")!, arg("part") ?? "1");
  if (arg("phrases")) return phrases(arg("phrases")!);
  if (arg("voice")) {
    if (!carrierFile || !existsSync(carrierFile)) throw new Error("--carrier=<audio file of أَيْضًا> is required");
    return voice(arg("voice")!, loadCarrier(carrierFile));
  }
  if (!carrierFile || !existsSync(carrierFile)) throw new Error("--carrier=<audio file of أَيْضًا> is required");
  const carrier = loadCarrier(carrierFile);
  const alone = await iqra(await toWavBuffer(concat([silence(350), carrier.samples, silence(350)])));
  console.log(`carrier ${path.basename(carrierFile)}: ${(carrier.samples.length / SR).toFixed(2)} s, IQRA alone: ${alone?.join(" ") ?? "–"}`);

  const done = readResults();
  const limit = Number(arg("limit") ?? Infinity);
  const todo = items().filter((i) => !done.has(i.key)).slice(0, limit);
  console.log(`${todo.length} clips to measure (${done.size} done) → ${path.relative(ROOT, JSONL)}`);
  let n = 0;
  await pool(todo, Number(arg("concurrency") ?? 3), async ({ key, group, row }) => {
    const base: Result = { key, group, text: row.text, voice: row.voice, baseline: row.iqra!, spliced: null };
    try {
      const word = decode(await clipFor(row));
      appendFileSync(JSONL, `${JSON.stringify({ ...base, spliced: await iqra(await toWavBuffer(splice(word, carrier))) })}\n`);
    } catch (error) {
      appendFileSync(JSONL, `${JSON.stringify({ ...base, error: error instanceof Error ? error.message : String(error) })}\n`);
    }
    if (++n % 50 === 0) console.log(`  ${n}/${todo.length}`);
  });
  analyse();
}

void main();
