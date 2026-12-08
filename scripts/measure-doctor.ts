// The doctor's questions after the evaluation exam (Dec 2026, docs/evaluation-exam.md). Only
// measures; no app behaviour changes.
//   1. Similar letters: does IQRA have a symbol for every letter, how often does it hear each one
//      right in a CORRECT recording, and as what when not? Beginner should accept letters of a
//      similar makhraj, Advanced only the right one: which pairs does Beginner accept today, and
//      what would groups by makhraj change?
//   2. The hamza: how often IQRA writes its "<" where a correct speaker says it (at the start, in
//      the middle, at the end), and whether it notices a middle or final hamza left out (رَأْس → رَاس).
//   3. The tanwin in words that are NOT in the Quran (IQRA learned from recitation): does IQRA hear
//      the n more often there?
//   4. Azure for the tanwin: the reference with the n written as a letter (جديدن). Does Azure's
//      score of that n tell a spoken tanwin from a left-out one?
//
// The clips of measure-evaluation.ts (results/eval-measure.jsonl) are reused; new Azure-voice probes
// (hamza words, tanwin words in and outside the Quran) and the Azure answers for question 4 are
// appended to results/doctor-measure.jsonl.
//
// usage (repo root; ffmpeg on the PATH; .env.local as for measure-evaluation.ts):
//   node --env-file=.env.local node_modules/vite-node/vite-node.mjs -c vitest.config.mts scripts/measure-doctor.ts
//     [--analyse] [--concurrency=3] [--quran=<quran-simple-clean.json from api.alquran.cloud>]
import "./measure-as-library";

import { appendFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import { isSentence, speakingAzurePassed } from "@/lib/pronunciation/assessment";
import { matchesCondition } from "@/lib/pronunciation/condition-engine";
import { BEGINNER_RULES, type RuleSet } from "@/lib/pronunciation/rules";

import { CONSONANT, expectedPhonemes } from "./iqra-phonemes";
import {
  azure, beginnerWith, changed, clipFor, hasTanwinEnd, iqra, isVocabularyWord, judge, listOf, modelOf, pool, readRows, usable, withList, withoutTanwin,
  type AzureLite, type Job, type Row,
} from "./measure-evaluation";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "results");
const JSONL = path.join(OUT, "doctor-measure.jsonl");
const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const MARKS = /[ً-ْٰ]/g;
const bare = (text: string) => text.replace(MARKS, "").trim();

// ---------------------------------------------------------------------------
// New probes.

/** Words with a hamza in the middle or at the end, and the same word as a learner says it without the hamza. */
const HAMZA_WORDS: Array<[string, string]> = [
  ["رَأْسٌ", "رَاسٌ"], ["فَأْرٌ", "فَارٌ"], ["كَأْسٌ", "كَاسٌ"], ["بِئْرٌ", "بِيرٌ"], ["ذِئْبٌ", "ذِيبٌ"],
  ["سُؤَالٌ", "سُوَالٌ"], ["مُؤْمِنٌ", "مُومِنٌ"], ["طَائِرَةٌ", "طَايِرَةٌ"], ["سَأَلَ", "سَالَ"], ["يَأْكُلُ", "يَاكُلُ"],
  ["سَمَاءٌ", "سَمَا"], ["مَاءٌ", "مَا"], ["دَوَاءٌ", "دَوَا"], ["هَوَاءٌ", "هَوَا"],
];
/** Words with a hamza at the start (spoken correctly only: a hamza at the start cannot be left out by a voice). */
const HAMZA_START = ["أُسْرَةٌ", "أَسَدٌ", "إِبْرَةٌ", "أُمٌّ", "أَرْنَبٌ", "أَبٌ", "إِصْبَعٌ", "أُذُنٌ"];
/** Words with tanwin; the analysis checks which of them are in the Quran. */
const TANWIN_WORDS = [
  // probably not in the Quran
  "اِخْتِرَاعٌ", "طِبٌّ", "هَاتِفٌ", "حَاسُوبٌ", "مَطَارٌ", "قِطَارٌ", "فُنْدُقٌ", "مَكْتَبٌ", "طَبِيبٌ", "شَارِعٌ",
  "مَطْعَمٌ", "تِلْفَازٌ", "مِفْتَاحٌ", "فُسْتَانٌ", "حَلِيبٌ", "جُبْنٌ", "ثَلَّاجَةٌ", "حَقِيبَةٌ", "مِنْشَفَةٌ", "دُكَّانٌ",
  // probably in the Quran
  "كِتَابٌ", "قَلَمٌ", "بَيْتٌ", "رَجُلٌ", "جَدِيدٌ", "قَدِيمٌ", "عَظِيمٌ", "كَرِيمٌ", "نُورٌ", "شَجَرَةٌ",
  "طَعَامٌ", "قَمِيصٌ", "كُرْسِيٌّ", "مِصْبَاحٌ", "سَيَّارَةٌ", "هَدِيَّةٌ",
];
const VOICES = ["female-1", "male-1"];

type Part = "hamza" | "hamza-start" | "tanwin" | "azure-n";
type DJob = Job & { part: Part; ref?: string };
type DRow = DJob & { iqra?: string[] | null; azure?: AzureLite | null; azureN?: AzureLite | null; error?: string };

/** The reference for question 4: the word with its tanwin written as ن (جديد → جديدن, أسرة → أسرتن, كتابا → كتابن). */
export function nForm(target: string, text: string): string {
  let word = bare(target);
  if (/ً[اى]$/.test(text.trim())) word = word.replace(/[اى]$/, "");
  if (word.endsWith("ة")) word = word.slice(0, -1) + "ت";
  return word + "ن";
}

function probe(part: Part, variant: string, kind: "correct" | "wrong", target: string, text: string): DJob[] {
  return VOICES.map((voice) => ({ part, source: "probe" as const, kind, variant, target, text, voice, vocalised: false }));
}

function newJobs(): DJob[] {
  return [
    ...HAMZA_WORDS.flatMap(([word, without]) => [...probe("hamza", "correct", "correct", bare(word), word), ...probe("hamza", "hamza left out", "wrong", bare(word), without)]),
    ...HAMZA_START.flatMap((word) => probe("hamza-start", "correct", "correct", bare(word), word)),
    ...TANWIN_WORDS.flatMap((word) => [...probe("tanwin", "correct", "correct", bare(word), word), ...probe("tanwin", "tanwin left out", "wrong", bare(word), withoutTanwin(word))]),
  ];
}

/** Question 4 for the clips already measured: every single word spoken with or without its tanwin. */
function azureNJobs(rows: Row[]): DJob[] {
  return rows
    .filter((r) => !r.error && !isSentence(r.target) && isVocabularyWord(r.target) && hasTanwinEnd(modelOf(r)) && (r.variant === "correct" || r.variant === "tanwin left out"))
    .map((r) => ({ source: r.source, kind: r.kind, variant: r.variant, target: r.target, text: r.text, voice: r.voice, file: r.file, vocalised: false, part: "azure-n" as const, ref: nForm(r.target, modelOf(r)) }));
}

const key = (j: Pick<DJob, "part" | "source" | "target" | "text" | "voice">) => `${j.part}|${j.source}|${j.target}|${j.text}|${j.voice}`;

function readDRows(): DRow[] {
  if (!existsSync(JSONL)) return [];
  const rows = new Map<string, DRow>();
  for (const line of readFileSync(JSONL, "utf8").split("\n")) if (line.trim()) {
    const r = JSON.parse(line) as DRow;
    rows.set(key(r), r);
  }
  return [...rows.values()];
}

async function measure(job: DJob): Promise<DRow> {
  try {
    const wav = await clipFor(job);
    if (job.part === "azure-n") return { ...job, azureN: await azure(wav, job.ref!) };
    // The correct word (not the spoken one) is the reference, as in the app; for question 4 also with its n.
    const word = job.part === "tanwin" ? TANWIN_WORDS.find((w) => bare(w) === job.target) : undefined;
    const [phonemes, primary, withN] = await Promise.all([iqra(wav), azure(wav, job.target), word ? azure(wav, nForm(job.target, word)) : Promise.resolve(undefined)]);
    return { ...job, iqra: phonemes, azure: primary, ...(withN ? { azureN: withN } : {}) };
  } catch (error) {
    return { ...job, error: error instanceof Error ? error.message : String(error) };
  }
}

// ---------------------------------------------------------------------------
// Analysis helpers.

const VOWEL = /^(a|i|u|aa|ii|uu|A|I|U|AA|II|UU|aah|Aah|iey|Iey|o|oo|oh)$/;
/** Consonants only, a doubled one single; و and ي left out (often a long vowel). */
const consonants = (tokens: string[]) =>
  tokens.filter((t) => !VOWEL.test(t) && t !== "<unk>").map((t) => (t.length === 2 && t[0] === t[1] ? t[0]! : t)).filter((t) => t !== "w" && t !== "y");

/** Align expected and heard consonants: for each expected one, what IQRA heard there (null: nothing). */
export function align(expected: string[], heard: string[]): Array<string | null> {
  const n = expected.length, m = heard.length;
  const d = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) d[i]![j] = Math.min(d[i - 1]![j]! + 1, d[i]![j - 1]! + 1, d[i - 1]![j - 1]! + (expected[i - 1] === heard[j - 1] ? 0 : 1));
  const out: Array<string | null> = new Array(n).fill(null);
  let i = n, j = m;
  while (i > 0) {
    if (j > 0 && d[i]![j] === d[i - 1]![j - 1]! + (expected[i - 1] === heard[j - 1] ? 0 : 1)) { out[i - 1] = heard[j - 1]!; i--; j--; }
    else if (d[i]![j] === d[i - 1]![j]! + 1) { out[i - 1] = null; i--; }
    else j--;
  }
  return out;
}

/** IQRA symbol → Arabic letter, for the report. */
const LETTER_OF: Record<string, string> = Object.fromEntries(Object.entries(CONSONANT).filter(([l]) => !"أإآؤئة".includes(l)).map(([l, s]) => [s, l]));
LETTER_OF["p"] = "p"; LETTER_OF["v"] = "v";
const asLetter = (symbol: string | null) => (symbol === null ? "—" : LETTER_OF[symbol] ?? symbol);
const pct = (n: number, of: number) => (of ? `${Math.round((100 * n) / of)}%` : "–");

/**
 * Proposed Beginner groups by makhraj (IQRA symbols): the letter itself first, then the letters of the
 * same or a neighbouring makhraj that a learner says instead – and the pairs the doctor named (ظ ذ ز, س ث).
 * German learners also devoice a final د / ز (جديد → جديت) and voice an initial س (سين → زين).
 */
export const MAKHRAJ_GROUPS: Record<string, string[]> = {
  "<": ["<", "E", "h"],             // ء — throat
  h: ["h", "H", "<"],               // ه
  E: ["E", "<", "H"],               // ع
  H: ["H", "h", "E", "x"],          // ح
  x: ["x", "H", "h", "g"],          // خ
  g: ["g", "x", "r", "j"],          // غ (and the German r)
  q: ["q", "k", "<"],               // ق — back of the tongue
  k: ["k", "q"],                    // ك
  j: ["j", "g"],                    // ج (Egyptian g)
  D: ["D", "d", "Z", "z"],          // ض
  T: ["T", "t", "d", "D"],          // ط — ط د ت
  d: ["d", "D", "t", "T", "*"],     // د
  t: ["t", "T", "d", "s"],          // ت
  S: ["S", "s", "z"],               // ص — ص س ز
  s: ["s", "S", "z", "^"],          // س (+ ث)
  z: ["z", "Z", "s", "*"],          // ز (+ ذ ظ)
  Z: ["Z", "z", "*", "D", "d"],     // ظ — ظ ذ ث
  "*": ["*", "z", "Z", "d", "D", "^"], // ذ
  "^": ["^", "s", "S", "t", "f", "*"], // ث
  r: ["r", "g", "x"],               // ر
  b: ["b", "p"], f: ["f", "v"],
};
const withDoubled = (symbols: string[]) => symbols.flatMap((s) => [s, s + s]);

/** A Beginner rule set with every letter token widened to its makhraj group. */
const byMakhraj = (rules: RuleSet): RuleSet =>
  Object.fromEntries(Object.entries(rules).map(([name, r]) => [name, { ...r, conditions: r.conditions.map((c) => {
    const list = listOf(c);
    if (!list) return c;
    return withList(c, list.map((token) => {
      const alts = token.split("|");
      const group = MAKHRAJ_GROUPS[alts[0]!];
      return group ? [...new Set([...alts, ...withDoubled(group)])].join("|") : token;
    }));
  }) }]));

/**
 * How many expected tokens can each get a heard token of their own, at best (a bipartite matching).
 * The app's condition engine takes the first token that fits, narrowest alternatives first: with ر heard
 * as r, g or x, خُضَار "x U d aa r" gives the x to ر, and خ finds nothing (rejected although all is there).
 */
export function bestMatch(expected: string[], heard: string[]): number {
  const owner: Array<number | null> = heard.map(() => null);
  const fits = expected.map((token) => token.split("|"));
  const tryAssign = (e: number, seen: Set<number>): boolean => {
    for (let h = 0; h < heard.length; h++) {
      if (seen.has(h) || !fits[e]!.includes(heard[h]!)) continue;
      seen.add(h);
      if (owner[h] === null || tryAssign(owner[h]!, seen)) { owner[h] = e; return true; }
    }
    return false;
  };
  return expected.filter((_, e) => tryAssign(e, new Set())).length;
}

/** Beginner as today, but every word's letters matched fairly (bestMatch), optionally with groups by makhraj. */
function beginnerFair(r: Row, widen: boolean): boolean {
  if (!usable(r.azure)) return false;
  if (isSentence(r.target)) return beginnerWith(widen ? changed(BEGINNER_RULES, r.target, byMakhraj) : {}, r, r.azure).passed;
  if (!speakingAzurePassed(r.azure, r.target)) return false;
  const rule = BEGINNER_RULES[r.target];
  const phonemes = r.iqra ?? [];
  if (!phonemes.length || !rule?.excellent) return true;
  const conditions = (widen ? byMakhraj(rule) : rule).excellent!.conditions;
  return conditions.every((c) => {
    const list = listOf(c);
    return list ? bestMatch(list, phonemes) === list.length : matchesCondition(c, { azureAccuracy: r.azure!.accuracy!, azureRecognized: r.azure!.recognized, iqraPhonemes: phonemes });
  });
}

/** Quran words (no marks), with their prefixes and suffixes taken off. */
function quranStems(file: string): Set<string> {
  const data = JSON.parse(readFileSync(file, "utf8")) as { data: { surahs: Array<{ ayahs: Array<{ text: string }> }> } };
  const stems = new Set<string>();
  const PREFIXES = ["وال", "فال", "بال", "كال", "لل", "ال", "و", "ف", "ب", "ك", "ل", "س"];
  const SUFFIXES = ["هما", "كما", "هم", "هن", "كم", "كن", "نا", "ها", "ه", "ك", "ي", "ات", "ون", "ين", "ان", "ا"];
  for (const surah of data.data.surahs) for (const ayah of surah.ayahs) for (const raw of ayah.text.split(/\s+/)) {
    const word = normal(raw);
    const fronts = [word, ...PREFIXES.filter((p) => word.startsWith(p) && word.length > p.length + 1).map((p) => word.slice(p.length))];
    for (const f of fronts) for (const front of [f, ...PREFIXES.filter((p) => f.startsWith(p) && f.length > p.length + 1).map((p) => f.slice(p.length))]) {
      stems.add(front);
      for (const s of SUFFIXES) if (front.endsWith(s) && front.length > s.length + 1) {
        const stem = front.slice(0, -s.length);
        stems.add(stem);
        if (stem.endsWith("ت")) stems.add(stem.slice(0, -1) + "ه");
      }
    }
  }
  return stems;
}
const normal = (word: string) => bare(word).replace(/[﻿ـ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي");
const inQuran = (target: string, stems: Set<string>) => stems.has(normal(target).replace(/^ال/, ""));

const endsN = (t: string[] | null | undefined) => !!t?.length && /^nn?$/.test(t.at(-1)!);

// ---------------------------------------------------------------------------

function analyse() {
  const old = readRows().filter((r) => !r.error);
  const fresh = readDRows().filter((r) => !r.error);
  const lines: string[] = [];
  const say = (s = "") => lines.push(s);

  // 1 + 2. Every letter in a CORRECT clip: what IQRA heard there.
  type Tally = { n: number; same: number; heard: Record<string, number> };
  const tally: Record<string, Tally> = {};
  const hamza: Record<string, Tally> = {};
  const count = (t: Record<string, Tally>, k: string, got: string | null, want: string) => {
    const x = (t[k] ??= { n: 0, same: 0, heard: {} });
    x.n++;
    if (got === want) x.same++;
    else x.heard[asLetter(got)] = (x.heard[asLetter(got)] ?? 0) + 1;
  };
  const correctClips: Array<{ text: string; iqra: string[]; source: string }> = [
    ...old.filter((r) => r.kind === "correct" && r.iqra?.length).map((r) => ({ text: r.text, iqra: r.iqra!, source: r.source })),
    ...fresh.filter((r) => r.part !== "azure-n" && r.variant === "correct" && r.iqra?.length).map((r) => ({ text: r.text, iqra: r.iqra!, source: "probe" })),
  ];
  for (const clip of correctClips) {
    const expected = consonants(expectedPhonemes(clip.text));
    const heard = align(expected, consonants(clip.iqra));
    const single = !/\s/.test(clip.text.trim());
    const tanwinN = hasTanwinEnd(clip.text) && expected.at(-1) === "n" ? expected.length - 1 : -1;
    expected.forEach((symbol, i) => {
      if (i === tanwinN) return count(tally, "ن (tanwin)", heard[i]!, symbol);
      count(tally, asLetter(symbol), heard[i]!, symbol);
      if (symbol === "<" && single) {
        const article = /^ا[َ]?ل/.test(clip.text.trim()) && i === 0;
        const last = tanwinN >= 0 ? tanwinN - 1 : expected.length - 1;
        const where = article ? "article ال" : i === 0 ? "start" : i === last ? "end" : "middle";
        count(hamza, `${where} · ${clip.source === "recorded" ? "human" : "Azure voice"}`, heard[i]!, symbol);
      }
    });
  }
  say("1. EVERY LETTER IN A CORRECT CLIP: how often IQRA heard it right, and what it heard instead");
  say(`   (${correctClips.length} correct clips: ${correctClips.filter((c) => c.source === "recorded").length} human recordings, the rest Azure voices)`);
  const order = [...Object.keys(LETTER_OF).map((s) => LETTER_OF[s]!), "ن (tanwin)"];
  const top = (t: Tally) => Object.entries(t.heard).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([l, n]) => `${l} ${pct(n, t.n)}`).join(", ");
  for (const letter of order) {
    const t = tally[letter];
    if (t) say(`   ${letter.padEnd(11)} ${String(t.n).padStart(4)}  right ${pct(t.same, t.n).padStart(4)}   instead: ${top(t)}`);
  }
  say("\n2. THE HAMZA in single words, by place (— = IQRA wrote nothing there)");
  for (const [where, t] of Object.entries(hamza).sort()) say(`   ${where.padEnd(26)} ${String(t.n).padStart(4)}  heard < ${pct(t.same, t.n).padStart(4)}   instead: ${top(t)}`);

  const hamzaRows = fresh.filter((r) => r.part === "hamza" && r.iqra);
  const hasHamza = (r: DRow) => r.iqra!.some((t) => t === "<" || t === "<<");
  for (const variant of ["correct", "hamza left out"]) {
    const g = hamzaRows.filter((r) => r.variant === variant);
    say(`   probe words with a middle/final hamza, ${variant.padEnd(15)}: IQRA wrote < in ${pct(g.filter(hasHamza).length, g.length)} of ${g.length}`);
  }
  for (const r of hamzaRows) say(`     ${r.variant.padEnd(15)} ${r.voice.padEnd(9)} ${r.text.padEnd(10)} → ${r.iqra!.join(" ")}`);
  const start = fresh.filter((r) => r.part === "hamza-start" && r.iqra);
  say(`   probe words with a hamza at the start (Azure voices): IQRA began with < in ${pct(start.filter((r) => r.iqra![0] === "<").length, start.length)} of ${start.length}`);
  for (const r of start) say(`     ${r.voice.padEnd(9)} ${r.text.padEnd(10)} → ${r.iqra!.join(" ")}`);

  // 1b. Beginner: the learner errors, today and with groups by makhraj.
  say("\n1b. BEGINNER and the similar letters: share ACCEPTED (Beginner should accept them all)");
  const policies: Array<[string, (r: Row) => boolean]> = [
    ["Beginner today", (r) => judge(r, "speaking").passed],
    ["Beginner today, letters matched fairly", (r) => beginnerFair(r, false)],
    ["Beginner, groups by makhraj, matched fairly", (r) => beginnerFair(r, true)],
  ];
  const groups: Array<[string, Row[]]> = [
    ["recorded words (correct)", old.filter((r) => r.source === "recorded" && isVocabularyWord(r.target))],
    ["recorded letters, sounds (correct)", old.filter((r) => r.source === "recorded" && !isSentence(r.target) && !isVocabularyWord(r.target))],
    ["recorded sentences (correct)", old.filter((r) => r.source === "recorded" && isSentence(r.target))],
    ["probe correct", old.filter((r) => r.source === "probe" && r.kind === "correct")],
    ["probe learner errors (all)", old.filter((r) => r.variant.startsWith("error"))],
    ...[...new Set(old.filter((r) => r.variant.startsWith("error")).map((r) => r.variant))].sort().map((v) => [`  ${v}`, old.filter((r) => r.variant === v)] as [string, Row[]]),
  ];
  for (const [name, test] of policies) {
    say(`   ${name}`);
    for (const [g, rows] of groups) say(`     ${g.padEnd(34)} ${pct(rows.filter(test).length, rows.length).padStart(4)} accepted (${rows.length})`);
  }
  const stillRejected = old.filter((r) => r.variant.startsWith("error") && !beginnerFair(r, true));
  say(`   still rejected with the groups (${stillRejected.length}):`);
  for (const r of stillRejected) say(`     ${r.variant.padEnd(10)} ${r.voice.padEnd(9)} ${r.text.padEnd(12)} azure ${r.azure?.accuracy} → ${r.iqra?.join(" ")}`);
  const mismatch = old.filter((r) => judge(r, "speaking").passed && !beginnerFair(r, false)).length;
  say(`   (check: clips today's Beginner accepts but the fair copy rejects – should be 0: ${mismatch})`);
  const fairOnly = old.filter((r) => r.kind === "correct" && beginnerFair(r, false) && !judge(r, "speaking").passed);
  say(`   correct clips rejected today only because of the first-fit matching (${fairOnly.length}): ${fairOnly.map((r) => `${r.text} → ${r.iqra?.join(" ")}`).join(" | ")}`);

  // 3. The tanwin: Quran words and other words.
  const quranFile = arg("quran");
  if (quranFile && existsSync(quranFile)) {
    const stems = quranStems(quranFile);
    say("\n3. THE TANWIN: IQRA's last symbol is n, words in the Quran and words not in it");
    const sets: Array<[string, Array<{ target: string; iqra: string[] | null | undefined }>]> = [
      ["human recordings, tanwin said", old.filter((r) => r.source === "recorded" && isVocabularyWord(r.target) && hasTanwinEnd(r.text))],
      ["Azure voices, tanwin said (all probes)", [...old.filter((r) => r.source === "probe" && r.variant === "correct" && hasTanwinEnd(r.text)), ...fresh.filter((r) => r.part === "tanwin" && r.variant === "correct")]],
      ["Azure voices, tanwin left out (all probes)", [...old.filter((r) => r.variant === "tanwin left out"), ...fresh.filter((r) => r.part === "tanwin" && r.variant === "tanwin left out")]],
      ["new probes only, tanwin said", fresh.filter((r) => r.part === "tanwin" && r.variant === "correct")],
    ];
    for (const [name, rows] of sets) {
      const q = rows.filter((r) => inQuran(r.target, stems)), o = rows.filter((r) => !inQuran(r.target, stems));
      say(`   ${name.padEnd(44)} in the Quran ${pct(q.filter((r) => endsN(r.iqra)).length, q.length).padStart(4)} of ${String(q.length).padStart(3)} · not in it ${pct(o.filter((r) => endsN(r.iqra)).length, o.length).padStart(4)} of ${o.length}`);
    }
    const words = [...new Set(TANWIN_WORDS.map(bare))];
    say(`   new probe words in the Quran: ${words.filter((w) => inQuran(w, stems)).join(" ")}`);
    say(`   new probe words NOT in the Quran: ${words.filter((w) => !inQuran(w, stems)).join(" ")}`);
    for (const r of fresh.filter((x) => x.part === "tanwin" && x.variant === "correct")) say(`     ${inQuran(r.target, stems) ? "Quran" : "new  "} ${r.voice.padEnd(9)} ${r.text.padEnd(12)} → ${r.iqra?.join(" ")}`);
    const recWords = [...new Set(old.filter((r) => r.source === "recorded" && isVocabularyWord(r.target) && hasTanwinEnd(r.text)).map((r) => r.target))];
    say(`   recorded words NOT in the Quran (${recWords.filter((w) => !inQuran(w, stems)).length}): ${recWords.filter((w) => !inQuran(w, stems)).join(" ")}`);
  } else say("\n3. (no --quran file: skipped)");

  // 4. Azure with the n written out.
  say("\n4. AZURE WITH THE N WRITTEN AS A LETTER (جديدن): Azure's score of that last letter");
  const nRows = [
    ...fresh.filter((r) => r.part === "azure-n" && r.azureN),
    ...fresh.filter((r) => r.part === "tanwin" && r.azureN),
  ];
  const lastScore = (r: DRow) => r.azureN?.words[0]?.phonemes.at(-1)?.accuracy ?? null;
  const sets4: Array<[string, DRow[]]> = [
    ["human recordings, tanwin said", nRows.filter((r) => r.source === "recorded")],
    ["Azure voices, tanwin said", nRows.filter((r) => r.source === "probe" && r.variant === "correct")],
    ["Azure voices, tanwin left out", nRows.filter((r) => r.source === "probe" && r.variant === "tanwin left out")],
  ];
  const quant = (xs: number[]) => {
    const s = [...xs].sort((a, b) => a - b);
    const q = (p: number) => s[Math.floor(p * (s.length - 1))] ?? "–";
    return `min ${q(0)} · 25% ${q(0.25)} · median ${q(0.5)} · 75% ${q(0.75)} · max ${q(1)}`;
  };
  for (const [name, rows] of sets4) say(`   ${name.padEnd(32)} ${String(rows.length).padStart(4)} clips: ${quant(rows.map(lastScore).filter((x): x is number => x !== null))}`);
  const said = [...sets4[0]![1], ...sets4[1]![1]].map(lastScore).filter((x): x is number => x !== null);
  const left = sets4[2]![1].map(lastScore).filter((x): x is number => x !== null);
  let best = { t: 0, acc: 0, caught: 0, score: -1 };
  for (let t = 0; t <= 100; t++) {
    const acc = said.filter((x) => x >= t).length / (said.length || 1), caught = left.filter((x) => x < t).length / (left.length || 1);
    if (acc + caught > best.score) best = { t, acc, caught, score: acc + caught };
  }
  say(`   best line: a score ≥ ${best.t} counts as "tanwin said" → ${Math.round(best.acc * 100)}% of the spoken tanwins accepted, ${Math.round(best.caught * 100)}% of the left-out ones caught`);
  const echoed = nRows.filter((r) => r.variant === "tanwin left out" && r.azureN?.recognized.replace(/[.؟?!،]/g, "").trim() === r.ref).length;
  say(`   Azure's recognised text = the reference with ن, although the tanwin was left out: ${pct(echoed, sets4[2]![1].length)}`);

  writeFileSync(path.join(OUT, "doctor-analysis.txt"), lines.join("\n") + "\n");
  console.log(lines.join("\n"));
  console.log("\nWrote results/doctor-analysis.txt.");
}

async function main() {
  if (process.argv.includes("--analyse")) return analyse();
  const jobs = [...newJobs(), ...azureNJobs(readRows())];
  const done = new Set(readDRows().filter((r) => !r.error).map(key));
  const todo = jobs.filter((j) => !done.has(key(j)));
  console.log(`${jobs.length} jobs, ${jobs.length - todo.length} done, ${todo.length} to go.`);
  let finished = 0, errors = 0;
  const started = Date.now();
  await pool(todo, Number(arg("concurrency") ?? 3), async (job) => {
    const row = await measure(job);
    if (row.error) errors++;
    appendFileSync(JSONL, JSON.stringify(row) + "\n");
    if (++finished % 50 === 0 || finished === todo.length) {
      const rate = finished / ((Date.now() - started) / 1000);
      console.log(`${finished}/${todo.length} (${errors} errors) · ~${Math.round((todo.length - finished) / rate / 60)} min left`);
    }
  });
  analyse();
}

if (!process.env.VITEST) main().catch((error: unknown) => { console.error(error); process.exit(2); });
