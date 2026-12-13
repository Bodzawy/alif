// «الحرف الأقرب»: the letters of an Advanced vocabulary word (December 2026, switch: nearest-check.ts).
//
// IQRA learned from Quran reciters and mishears letters of everyday words (صقر heard «صهر», حصان
// «حصام»), so asking it to hear every consonant refused about a quarter of the right answers. Instead,
// what IQRA heard (its consonants) is compared with the word and with the word as a German-speaking
// learner typically gets it wrong (كديم for قديم):
//
//   - nearer to the word, or as near to both (IQRA heard neither clearly): the letters are right;
//   - nearer to a learner mistake: refused, and the message names the letter («انتبه لصوت ق»);
//   - far from the word (more than half of its consonants differ): refused, as before.
//
// Measured on 1016 recordings (docs/evaluation-exam.md §4.2, policy A5 of scripts/measure-evaluation.ts):
// right words accepted 97 % instead of 73 %, 87 % of the learner mistakes found. The Hamza at the start
// (said_without_hamza), the first vowel (said_wrong_vowel) and the Tanwin (said_without_tanwin, with the
// Tanwin model) are still judged by the word's own rules. The word's forms come from
// word_forms.json (scripts/word-forms.ts, generated from the vocalised texts the app speaks).

import { matchesCondition, type ConditionContext, type ConditionEvaluation } from "./condition-engine";
import { NEAREST_LETTERS } from "./nearest-check";
import { VOCABULARY_RULES, type Rule } from "./rules";
import { tanwinSaid } from "./tanwin-model";
import type { TanwinResult } from "./types";
import WORD_FORMS from "./word_forms.json";

/** The letters German-speaking learners typically replace, and what they say instead. */
export const LEARNER_ERRORS: Record<string, string> = { ق: "ك", ع: "أ", ح: "ه", خ: "ح", ص: "س", ض: "د", ط: "ت", ظ: "ز", ث: "س", ذ: "ز" };

/** A word's consonants as IQRA writes them: the ways to say it right, and with each learner mistake. */
export type WordForms = { length: number; forms: string[][]; errors: Array<{ letter: string; forms: string[][] }> };
const FORMS = WORD_FORMS as Record<string, WordForms>;

const VOWEL = /^(a|i|u|aa|ii|uu|A|I|U|AA|II|UU)$/;

/** IQRA tokens → consonants only, a doubled token single; و ي (often a long vowel) and unknown tokens left out. */
export function skeleton(tokens: string[]): string[] {
  return tokens
    .filter((t) => !VOWEL.test(t) && t !== "<unk>")
    .map((t) => (t.length === 2 && t[0] === t[1] ? t[0]! : t))
    .filter((t) => t !== "w" && t !== "y");
}

/** Edit distance between two token lists (a letter added, left out or replaced counts 1). */
export function distance(a: string[], b: string[]): number {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j]! + 1, row[j - 1]! + 1, prev[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = row;
  }
  return prev[b.length]!;
}

export type LettersVerdict = { verdict: "correct" | "tie" | "error" | "far"; letter?: string };

/** Is what IQRA heard nearer to the word or to a learner mistake? null: no forms for this word. */
export function lettersVerdict(target: string, iqraTokens: string[]): LettersVerdict | null {
  const word = FORMS[target];
  if (!word) return null;
  const heard = skeleton(iqraTokens);
  const nearest = (forms: string[][]) => Math.min(...forms.map((form) => distance(heard, form)));
  const toWord = nearest(word.forms);
  if (toWord > Math.max(1, Math.floor(word.length / 2))) return { verdict: "far" };
  let toError = Infinity;
  let letter: string | undefined;
  for (const error of word.errors) {
    const d = nearest(error.forms);
    if (d < toError) [toError, letter] = [d, error.letter];
  }
  if (toWord < toError) return { verdict: "correct" };
  if (toWord > toError) return { verdict: "error", letter };
  return { verdict: "tie" };
}

/**
 * ALIF Pronunciation, a vocabulary word: its rule by «الحرف الأقرب». null when it does not apply – the
 * switch is off, the word has no forms, IQRA heard nothing, or Azure's own minimum (accuracy >= 70) is not
 * met: then the word's rules answer exactly as before.
 */
export function evaluateNearest(
  context: ConditionContext & { target: string; tanwin?: TanwinResult | null }
): ConditionEvaluation | null {
  const { target, iqraPhonemes, tanwin } = context;
  if (!NEAREST_LETTERS || iqraPhonemes.length === 0) return null;
  const rules = (VOCABULARY_RULES as Record<string, Record<string, Rule>>)[target];
  const excellent = rules?.excellent;
  const verdict = excellent ? lettersVerdict(target, iqraPhonemes) : null;
  if (!rules || !excellent || !verdict) return null;
  const azure = excellent.conditions.filter((condition) => condition.startsWith("azure_"));
  if (!azure.every((condition) => matchesCondition(condition, context))) return null;

  const answer = (rule: string): ConditionEvaluation => ({ rule, message: rules[rule]!.message, conditions: rules[rule]!.conditions });
  const holds = (rule: string) => !!rules[rule] && rules[rule]!.conditions.every((condition) => matchesCondition(condition, context));

  if (verdict.verdict === "far") return answer("said_wrong_sound");
  if (verdict.verdict === "error") {
    const letter = verdict.letter!;
    return {
      rule: "said_wrong_letter",
      message: `حاول مرة أخرى، انتبه لصوت ${letter} في كلمة ${target}`,
      conditions: [...azure, `letters nearer to the learner mistake ${letter}→${LEARNER_ERRORS[letter]}`],
    };
  }
  if (holds("said_without_hamza")) return answer("said_without_hamza");
  if (holds("said_wrong_vowel")) return answer("said_wrong_vowel");
  if (rules.said_without_tanwin && !tanwinSaid(target, iqraPhonemes, tanwin)) return answer("said_without_tanwin");
  return { rule: "excellent", message: excellent.message, conditions: [...azure, `letters ${verdict.verdict === "tie" ? "as near to the word as to a learner mistake" : "nearest to the word"}`] };
}
