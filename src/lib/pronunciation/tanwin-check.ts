/**
 * Does ALIF Pronunciation (Advanced) check the Tanwin at the end of a word with the microphone?
 *
 * Yes again since December 2026, with two models: IQRA, trained on Quran reciters, almost never writes the
 * Tanwin n of a word said alone with a real voice (0 of 16), so the Tanwin counts as said when IQRA wrote
 * it OR a second model that was not trained on the Quran heard it (services/tanwin, tanwin-model.ts;
 * docs/evaluation-exam.md). When that model does not answer, the Tanwin is not judged.
 *
 * Off (false): vocabulary_conditions.json must then have no Tanwin conditions (no "ends with" n, no
 * said_without_tanwin / said_wrong_sound_n), scripts/a1-rules.ts adds none to new rules, and
 * tests/unit/vocabulary-iqra-gates.test.ts expects none (as in commit a7ae4b7).
 */
export const CHECK_TANWIN = true;
