// word_forms.json for «الحرف الأقرب» (src/lib/pronunciation/nearest-letters.ts): for every vocabulary word
// of ALIF Pronunciation (not a letter, a sound or a sentence), the consonants IQRA writes for the vocalised
// texts the app speaks – with and without the Tanwin n, a final ة as t, h or nothing – and the same for
// each learner mistake (ق→ك …). The same forms as policy A5 of scripts/measure-evaluation.ts.
// tests/unit/nearest-letters.test.ts checks that the file is up to date.
// usage (from the repo root): node node_modules/vite-node/vite-node.mjs -c vitest.config.mts scripts/word-forms.ts -- --write
import { writeFileSync } from "node:fs";
import path from "node:path";

import { allExercises } from "@/data/curriculum";
import { LEARNER_ERRORS, skeleton, type WordForms } from "@/lib/pronunciation/nearest-letters";
import { LETTER_RULES, SOUND_RULES, VOCABULARY_RULES } from "@/lib/pronunciation/rules";

import { expectedPhonemes, join, units } from "./iqra-phonemes";

const TANWIN_END = /[ًٌٍ]ّ?[اى]?$/;
const isSentence = (text: string) => /\s/.test(text.trim());

/** The consonant forms a speaker of `text` may produce: with or without the tanwin n, a final ة as t, h or nothing. */
export function forms(text: string): string[][] {
  let base = skeleton(expectedPhonemes(text));
  const out = [base];
  if (!isSentence(text) && TANWIN_END.test(text.trim()) && base.at(-1) === "n") out.push((base = base.slice(0, -1)));
  if (/ة[ًٌٍَُِّ]*$/.test(text.trim()) && (base.at(-1) === "t" || base.at(-1) === "h")) out.push(base.slice(0, -1), [...base.slice(0, -1), "h"], [...base.slice(0, -1), "t"]);
  return out;
}

/** The text with each learner mistake (the first such letter of each kind). */
export function errorVariants(text: string): Array<{ letter: string; text: string }> {
  const us = units(text);
  const out: Array<{ letter: string; text: string }> = [];
  const seen = new Set<string>();
  us.forEach((u, i) => {
    const to = LEARNER_ERRORS[u.base];
    if (!to || seen.has(u.base)) return;
    seen.add(u.base);
    const changed = us.map((x) => ({ ...x }));
    changed[i]!.base = to;
    out.push({ letter: u.base, text: join(changed) });
  });
  return out;
}

const key = (form: string[]) => form.join(" ");
const unique = (list: string[][]) => [...new Map(list.map((form) => [key(form), form])).values()];

export function buildWordForms(): Record<string, WordForms> {
  const texts = new Map<string, string[]>();
  for (const e of allExercises()) {
    if (isSentence(e.target) || !VOCABULARY_RULES[e.target] || SOUND_RULES[e.target] || LETTER_RULES[e.target]) continue;
    const list = texts.get(e.target) ?? texts.set(e.target, []).get(e.target)!;
    if (!list.includes(e.modelText)) list.push(e.modelText);
  }
  const out: Record<string, WordForms> = {};
  for (const target of Object.keys(VOCABULARY_RULES)) {
    const list = texts.get(target);
    if (!list) continue;
    const errors = new Map<string, string[][]>();
    for (const text of list) for (const e of errorVariants(text)) errors.set(e.letter, [...(errors.get(e.letter) ?? []), ...forms(e.text)]);
    out[target] = {
      length: Math.max(...list.map((text) => skeleton(expectedPhonemes(text)).length)),
      forms: unique(list.flatMap(forms)),
      errors: [...errors].map(([letter, f]) => ({ letter, forms: unique(f) })),
    };
  }
  return out;
}

if (process.argv.includes("--write")) {
  const file = path.join(process.cwd(), "src/lib/pronunciation/word_forms.json");
  const data = buildWordForms();
  // One word per line: a change shows as the lines of the words it touches.
  writeFileSync(file, `{\n${Object.entries(data).map(([word, value]) => `${JSON.stringify(word)}: ${JSON.stringify(value)}`).join(",\n")}\n}\n`);
  console.log(`${Object.keys(data).length} words → ${path.relative(process.cwd(), file)}`);
}
