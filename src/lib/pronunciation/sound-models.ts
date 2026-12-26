import type { Track } from "@/lib/track";

import { evaluateLetterConditions, type ConditionEvaluation } from "./condition-engine";
import { BEGINNER_RULES, SOUND_RULES, type RuleSet } from "./rules";
import { SOUNDS_BY_MODELS } from "./sound-check";
import { IQRA_VOWELS, VOWEL_NAMES, decidingVowel, modelTokens, soundVowel, vowelIn, type Vowel } from "./sound-phones";

// A single sound (one letter with its vowel: أَ إِ أُ, بَ بِ بُ …), judged by two models – Azure has no
// say (switch SOUNDS_BY_MODELS, sound-check.ts; 26 December 2026).
//
//   - the LETTER: IQRA or the Tanwin model must hear it. Beginner: the letter families of
//     beginner_conditions.json (ح or ه …); Advanced: the exact letter of sound_conditions.json. The
//     Tanwin model does not tell the emphatic letters apart (ص → s, ط → t), so for ص ض ط ظ ح in
//     Advanced only IQRA counts – the model's s/t/d/ð/h never match their tokens S T D Z H.
//   - the VOWEL: the Tanwin model's last vowel (it heard the right one in 81 of the app's 84 sound
//     recordings; IQRA often drops it: وَ → «w», سُ → «s»). When the model heard no vowel, IQRA's:
//     Beginner – the right vowel among them, or no vowel at all (the letter alone is enough);
//     Advanced – only the right vowel.
//   - the Tanwin model did not answer: IQRA alone, by the sound's rules (as before, without Azure).
//
// Measured on those 84 recordings (results/eval-measure.jsonl, results/phoneme-model-…-int8.jsonl):
// Beginner accepts 81 (before: 48), Advanced 73 (before: 32); a recording of another vowel of the same
// letter is refused 99 % of the time, of another letter with the same vowel 87–88 %.

/** This target is judged here: a single sound, with the switch on. */
export function judgesSound(target: string): boolean {
  return SOUNDS_BY_MODELS && Object.prototype.hasOwnProperty.call(SOUND_RULES, target);
}

const isVowelToken = (token: string) => vowelIn(token, IQRA_VOWELS) !== undefined;

/** The letters the rule asks for: each group is one letter, any of its tokens counts (أَ إِ أُ: none). */
function letterGroups(rules: Record<string, RuleSet>, target: string): string[][] {
  const conditions = rules[target]?.excellent?.conditions ?? [];
  return conditions
    .filter((condition) => /^iqra_phonemes\s+contains\s/.test(condition))
    .flatMap((condition) => [...condition.matchAll(/'([^']+)'/g)].map((match) => match[1]!.split("|")))
    .filter((group) => !group.some(isVowelToken));
}

export type SoundJudgement = {
  vowel: Vowel;
  /** The letter of the sound, without its vowel («ب»; «أ» for أَ إِ أُ, whose hamza is not checked). */
  letter: string;
  letterHeard: boolean;
  /** The vowel that decided: the model's last, else IQRA's (null: neither heard a vowel). */
  heardVowel: Vowel | null;
  vowelBy: "model" | "iqra" | null;
  vowelOk: boolean;
};

export function judgeSound({
  target,
  iqraPhonemes,
  modelPhones,
  track,
}: {
  target: string;
  iqraPhonemes: readonly string[];
  modelPhones: readonly string[];
  track: Track;
}): SoundJudgement {
  const beginner = track === "speaking";
  const vowel = soundVowel(target);
  const groups = letterGroups(beginner ? BEGINNER_RULES : SOUND_RULES, target);
  const heard = (tokens: readonly string[]) => groups.every((group) => tokens.some((token) => group.includes(token)));
  const letterHeard = heard(iqraPhonemes) || heard(modelTokens(modelPhones));

  const { vowel: heardVowel, by: vowelBy } = decidingVowel(target, iqraPhonemes, modelPhones);
  const iqraVowels = iqraPhonemes.map((token) => vowelIn(token, IQRA_VOWELS)).filter((v): v is Vowel => v !== undefined);
  const vowelOk =
    vowelBy === "model"
      ? heardVowel === vowel
      : vowelBy === "iqra"
        ? // Beginner: the right vowel among IQRA's; Advanced: IQRA heard only the right vowel.
          beginner
          ? heardVowel === vowel
          : iqraVowels.every((v) => v === vowel)
        : // Neither heard a vowel: the Beginner's letter alone is enough (when something was heard at all).
          beginner && (iqraPhonemes.length > 0 || modelPhones.length > 0);

  const letter = target.replace(/[\u064B-\u065F\u0670]/g, "").replace(/[إ]/, "أ");
  return { vowel, letter, letterHeard, heardVowel, vowelBy, vowelOk };
}

/**
 * The rule a single sound matches (as evaluateLetterConditions answers): excellent, said_wrong_letter,
 * said_wrong_vowel or needs_improvement. null: no model heard anything usable because none answered –
 * a service problem, not the learner (NO_MATCHING_RULE).
 */
export function evaluateSound({
  target,
  iqraPhonemes,
  modelPhones,
  track,
}: {
  target: string;
  iqraPhonemes: string[];
  /** The Tanwin model's phones; null: it did not answer (or was not asked) – IQRA alone. */
  modelPhones: string[] | null;
  track: Track;
}): ConditionEvaluation | null {
  const rules = track === "speaking" ? BEGINNER_RULES : SOUND_RULES;
  const ruleSet = rules[target];
  if (!ruleSet) return null;
  if (modelPhones === null) {
    return iqraPhonemes.length > 0 ? evaluateLetterConditions({ target, azureAccuracy: 0, azureRecognized: "", iqraPhonemes }, rules) : null;
  }

  const judgement = judgeSound({ target, iqraPhonemes, modelPhones, track });
  const conditions = ["sound letter: IQRA or the Tanwin model", `sound vowel ${judgement.vowel}: the Tanwin model, else IQRA`];
  const retry = { rule: "needs_improvement", message: ruleSet.needs_improvement?.message ?? `حاول مرة أخرى، نريد ${target}`, conditions };
  // Both models answered and heard nothing at all.
  if (iqraPhonemes.length === 0 && modelPhones.length === 0) return retry;
  if (judgement.letterHeard && judgement.vowelOk) {
    return { rule: "excellent", message: ruleSet.excellent?.message ?? "ممتاز 👏", conditions };
  }
  if (!judgement.letterHeard && judgement.vowelOk) {
    return { rule: "said_wrong_letter", message: `حاول مرة أخرى، انتبه لصوت ${judgement.letter} في ${target}`, conditions };
  }
  if (judgement.letterHeard) {
    return { rule: "said_wrong_vowel", message: `حاول مرة أخرى، نريد ${target} ب${VOWEL_NAMES[judgement.vowel]}`, conditions };
  }
  return retry;
}
