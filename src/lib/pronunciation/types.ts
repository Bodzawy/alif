// Shapes shared by the pronunciation API and the Alif UI.

/** Rule name reported when no condition rule matched the attempt. */
export const NO_MATCHING_RULE = "no_matching_rule";

export type WordAssessment = {
  word: string;
  accuracy: number | null;
  errorType: string;
  phonemes: Array<{ phoneme: string | null; accuracy: number | null }>;
};

/** Result of Azure pronunciation assessment for one recording. */
export type AzureAssessment = {
  referenceText: string;
  recognized: string;
  accuracy: number | null;
  pronunciation: number | null;
  fluency: number | null;
  completeness: number | null;
  firstSoundScore: number | null;
  words: WordAssessment[];
};

/** Response of the IQRA phoneme-recognition service (/predict). */
export type IqraResult = {
  sequence?: string;
  phonemes?: string[];
  duration?: number;
};

/**
 * The Tanwin model's answer (services/tanwin): the sounds it heard (IPA, e.g. q a d i m u n) and
 * whether the Tanwin n is among them at the end of the word (tanwin-model.ts).
 */
export type TanwinResult = {
  phones: string[];
  heard: boolean;
};

export type FailureReason = "low_accuracy" | "weak_first_sound" | "wrong_letter" | "rule_not_matched";

export type ConditionEvaluationResult = {
  target: string;
  azureAccuracy: number;
  azureRecognized: string;
  iqraPhonemes: string[];
  matchedRule: string;
  message: string;
  conditions: string[];
};

/** Successful /api/pronunciation response (same shape as the original system, plus `feedback`). */
export type PronunciationResponse = {
  target: string;
  recognized: string;
  passed: boolean;
  failureReason: FailureReason | null;
  scores: {
    accuracy: number;
    pronunciation: number;
    fluency: number;
    completeness: number;
  };
  feedback: { rule: string; message: string };
  details: {
    azure: { recognized: string; accuracy: number };
    iqra: IqraResult | null;
    /** Only for an Advanced word with a Tanwin: the Tanwin model's answer, null when it did not answer. */
    tanwin?: TanwinResult | null;
    /** Only for a single sound (أَ, بُ …): the Tanwin model's answer, which decides the vowel; null when it did not answer. */
    soundModel?: TanwinResult | null;
  };
  conditionEvaluation: ConditionEvaluationResult;
  discrimination: {
    targetScore: number | null;
    firstSoundScore: number | null;
    closestAlternative: null;
    alternativeScore: null;
    margin: null;
  };
  words: WordAssessment[];
};
