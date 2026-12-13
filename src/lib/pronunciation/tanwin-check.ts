/**
 * Does ALIF Pronunciation (Advanced) check the Tanwin at the end of a word with the microphone?
 *
 * Not for now (December 2026, until another way is found): with a real voice on a normal microphone
 * IQRA wrote the Tanwin n 0 times in 16 – it learned from Quran reciters, who stop on a word without
 * its Tanwin (docs/evaluation-exam.md). So vocabulary_conditions.json has no Tanwin conditions
 * (no "ends with" n, no said_without_tanwin / said_wrong_sound_n), scripts/a1-rules.ts adds none to
 * new rules, and tests/unit/vocabulary-iqra-gates.test.ts expects none. The Tanwin is still shown,
 * spoken and taught; it is just not judged from the recording.
 *
 * To check it again: set this to true, give the words their Tanwin conditions back (the policy is
 * TANWIN_END in the test: a single word the app speaks only with -un / -an) and run the gates test.
 */
export const CHECK_TANWIN = false;
