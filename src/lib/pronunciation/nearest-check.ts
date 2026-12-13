/**
 * How ALIF Pronunciation (Advanced) judges the LETTERS of a vocabulary word.
 *
 * true (since 13 December 2026, «الحرف الأقرب»): the word is refused for its letters only when what IQRA
 * heard is nearer to a mistake German-speaking learners make (ق→ك, ع→أ, ح→ه, خ→ح, ص→س, ض→د, ط→ت, ظ→ز,
 * ث→س, ذ→ز) than to the word itself; the message names the letter. A sound IQRA mishears that no learner
 * says (صقر heard «صهر») is IQRA's ear, not the learner. Measured: right words accepted 97 % instead of
 * 73 %, 87 % of the learner mistakes still found (docs/evaluation-exam.md §4.2). The Hamza at the start,
 * the first vowel and the Tanwin are checked as before (nearest-letters.ts).
 *
 * false: back to the rules in vocabulary_conditions.json exactly as before (every listed consonant must be
 * in IQRA's output). Nothing else needs to change; see docs/pronunciation-changes.md.
 */
export const NEAREST_LETTERS = true;
