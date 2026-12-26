/**
 * How a SINGLE SOUND is judged: one letter with its vowel (أَ إِ أُ, بَ بِ بُ … – the 84 targets of
 * sound_conditions.json), in both levels.
 *
 * true (since 26 December 2026, Reham: «لو الحرف اقرا اللي يتعامل معاه مش ازار»): two models decide,
 * Azure has no say – it cannot hear a short sound said alone (a learner's «أُ»: Azure 0 or "no speech"
 * in all of 25 attempts, so IQRA was never even asked). IQRA or the Tanwin model must hear the letter;
 * the Tanwin model, which hears short vowels far better than IQRA, decides the vowel (sound-models.ts).
 * Measured on the app's own 84 sound recordings: Beginner accepts 81 instead of 48, Advanced 73
 * instead of 32; a wrong vowel is still found 99 %, a wrong letter 87–88 % (docs/pronunciation-changes.md).
 *
 * false: exactly as before – Azure first (its score, "no speech" → 422), then the sound rules with IQRA.
 * Nothing else needs to change.
 */
export const SOUNDS_BY_MODELS = true;
