/**
 * ALIF Speaking (Beginner), one WORD – tried on 1 January 2027 and turned OFF the same day: it accepted wrong words (زمرد said wrong passed).
 *
 * true: when Azure recognised exactly the word AND scored it above BEGINNER_AZURE_ACCEPTS, the word is
 * accepted whatever IQRA heard (IQRA refused right words: زهور at 99). IQRA is still asked, so the
 * server log shows what it heard; an attempt that passed only because of this has `acceptedByAzure: true`.
 * Known cost: Azure is lenient, a learner mistake in one letter may pass.
 *
 * false: IQRA's letters decide again, exactly as before. Not for sentences, single sounds, the A0 letter
 * names or the Advanced level. See docs/pronunciation-changes.md.
 */
export const BEGINNER_WORD_BY_AZURE = false;
/** Azure's accuracy must be MORE than this. */
export const BEGINNER_AZURE_ACCEPTS = 80;
/** In conditionEvaluation.conditions of an attempt that passed only because of this. */
export const ACCEPTED_BY_AZURE = "azure recognised the word, accuracy > 80 (beginner-azure.ts)";
