// Sounds accepted in place of a letter, in both programmes (the owner's rule, January 2027): ر said as غ,
// ج said as ش. Azure does not know this rule and refused such a word before IQRA's letters were looked at,
// so here it has no say: the word passes when IQRA heard the substitute and EVERY other consonant of the
// word (word_forms.json). Vowel, Hamza and Tanwin are still checked by assessment.ts.

import { skeleton } from "./nearest-letters";
import WORD_FORMS from "./word_forms.json";

/** Letter → what may be heard instead, as IQRA writes it (r ر, g غ, j ج, $ ش). */
export const ACCEPTED_SOUNDS: Readonly<Record<string, string>> = { r: "g", j: "$" };

/** In conditionEvaluation.conditions of an attempt that passed only because of this. */
export const ACCEPTED_SOUND = "accepted sound (accepted-sounds.ts): ر as غ, ج as ش";

const FORMS = WORD_FORMS as Record<string, { forms: string[][] }>;

/** The word has a ر or a ج – IQRA is then worth asking even when Azure refused. */
export function mayUseAcceptedSound(target: string): boolean {
  return (FORMS[target]?.forms ?? []).some((form) => form.some((sound) => sound in ACCEPTED_SOUNDS));
}

/** IQRA heard the word with at least one accepted substitute and no other difference in its consonants. */
export function saidWithAcceptedSound(target: string, iqraPhonemes: string[]): boolean {
  const heard = skeleton(iqraPhonemes);
  return (FORMS[target]?.forms ?? []).some(
    (form) =>
      form.length === heard.length &&
      heard.some((sound, i) => sound !== form[i]) &&
      heard.every((sound, i) => sound === form[i] || sound === ACCEPTED_SOUNDS[form[i]!])
  );
}
