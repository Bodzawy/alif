// The Tanwin, heard by two models (December 2026).
//
// IQRA learned from Quran reciters, who stop on a word without its Tanwin; with a real voice it
// wrote the Tanwin n of a word said alone 0 times in 9, so a right answer was refused with
// «لا تنسَ التنوين». A second model that was not trained on the Quran (services/tanwin) heard it
// 8 times in 9 there, 86 % in the app's recordings, and invented it in none of 226 words without
// one (docs/evaluation-exam.md). Its Arabic letters are poor, so it is asked about the Tanwin only:
//
//   - IQRA still judges every letter;
//   - the Tanwin counts as said when IQRA wrote it OR the Tanwin model heard it;
//   - when the Tanwin model does not answer, the Tanwin is not judged (it never blocks a learner).
//
// The rules themselves are unchanged: the Tanwin model's "yes" supplies the n IQRA did not write.

import { matchesCondition, normalizedText } from "./condition-engine";
import { CONDITION_RULES, type Rule } from "./rules";
import { CHECK_TANWIN } from "./tanwin-check";
import type { TanwinResult } from "./types";

/** The Tanwin condition of a word's Advanced rule (iqra_phonemes ends with …), if it has one. */
function tanwinCondition(target: string): string | undefined {
  const rules = (CONDITION_RULES as Record<string, Record<string, Rule>>)[target];
  return rules?.excellent?.conditions.find((condition) => /^iqra_phonemes\s+ends with\s/.test(condition));
}

/** ALIF Pronunciation checks the Tanwin of this word: ask the Tanwin model too. */
export function checksTanwin(target: string): boolean {
  return CHECK_TANWIN && tanwinCondition(target) !== undefined;
}

// The model writes IPA: n (also ŋ ɲ ɴ ɳ for an n coloured by its neighbours) and vowels such as a ɑ e ɛ i o u ʊ.
const N_LIKE = /^(n|ŋ|ɲ|ɴ|ɳ)/;
const VOWEL = /^[aeiouɑɐəɛɪʊɔæɒʌɨʉyøœɯɤ]/;

/** The word's last letter (a Tanwin alif / ى left out): ن needs one more n for its Tanwin. */
function lastLetter(target: string): string {
  return normalizedText(target).replace(/[اى]$/, "").at(-1) ?? "";
}

/**
 * The Tanwin n at the end of what the model heard: an n last; for a word ending in ن one more n
 * before it, right before or with a vowel between (حِصَانٌ «… aː n u n»).
 */
export function tanwinInPhones(phones: string[], target: string): boolean {
  const last = phones.at(-1);
  if (!last || !N_LIKE.test(last)) return false;
  if (lastLetter(target) !== "ن") return true;
  const before = phones.at(-2) ?? "";
  return N_LIKE.test(before) || (VOWEL.test(before) && N_LIKE.test(phones.at(-3) ?? ""));
}

/**
 * Was the Tanwin said? true for a word that does not check it; else when IQRA wrote it, the Tanwin model
 * heard it or did not answer (not judged). `tanwin` undefined (not asked): IQRA alone.
 */
export function tanwinSaid(target: string, iqraPhonemes: string[], tanwin: TanwinResult | null | undefined): boolean {
  const condition = CHECK_TANWIN ? tanwinCondition(target) : undefined;
  if (!condition) return true;
  if (matchesCondition(condition, { azureAccuracy: 0, azureRecognized: "", iqraPhonemes })) return true;
  if (tanwin === undefined) return false;
  return tanwin === null || tanwin.heard;
}

/**
 * IQRA's tokens as the rules see them: when the word checks the Tanwin, IQRA did not write it and the
 * Tanwin model heard it (or did not answer: then the Tanwin is not judged), its n is added at the end.
 * `tanwin` undefined: the model was not asked – IQRA alone, as before. Only an added n that completes
 * the Tanwin is kept (حِصَانٌ heard without its ن stays a wrong sound, not a missing Tanwin).
 */
export function phonemesForRules(target: string, iqraPhonemes: string[], tanwin: TanwinResult | null | undefined): string[] {
  if (tanwin === undefined || iqraPhonemes.length === 0) return iqraPhonemes;
  const condition = CHECK_TANWIN ? tanwinCondition(target) : undefined;
  if (!condition) return iqraPhonemes;
  const holds = (phonemes: string[]) => matchesCondition(condition, { azureAccuracy: 0, azureRecognized: "", iqraPhonemes: phonemes });
  if (holds(iqraPhonemes)) return iqraPhonemes;
  if (tanwin !== null && !tanwin.heard) return iqraPhonemes;
  const withTanwin = [...iqraPhonemes, "n"];
  return holds(withTanwin) ? withTanwin : iqraPhonemes;
}
