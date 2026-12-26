// TEMPORARY (December 2026): under a rejected or not evaluated attempt, the learner sees in Arabic WHY –
// no voice heard in time, a quiet or distant voice, noise around them, Azure did not understand the
// word, or a letter IQRA heard differently. So the team can see with real learners what goes wrong
// (Reham, 26 December 2026: «اظهار الرسائل باللغة العربية مؤقتا عشان نشوف اي اللي بيحصل»).
// Nothing here changes how an attempt is judged; it only explains the answer that came back.
// To remove: SHOW_DIAGNOSIS = false (the boxes disappear, the guided mode is as before).

import type { RecordingInfo } from "@/lib/audio/recording-info";

import { iqraToArabic } from "./iqra-letters";
import { VOWEL_NAMES, decidingVowel, modelTokens, soundVowel } from "./sound-phones";
import { NO_MATCHING_RULE, type PronunciationResponse } from "./types";

export const SHOW_DIAGNOSIS = true;

/** What the browser knows about the recording that was sent. */
export type DiagnosisContext = {
  /** Noise floor / loudest frame / whether the silence could be cut (wav.ts → trimSilence). */
  level?: RecordingInfo;
  /** Guided mode: the speech never ended within 4 s – the microphone never heard a quiet moment. */
  capped?: boolean;
  /** A0 letter drill: letter_conditions.json checks only the name's first letter and Azure's score (≥ 70). */
  letterName?: boolean;
};

/**
 * Levels are RMS of 10 ms frames (raw microphone, no gain control). First estimates, to be checked
 * against what learners report: a quiet room stays far below NOISE_FLOOR, speech close to a laptop
 * microphone peaks well above QUIET_PEAK.
 */
export const DIAGNOSIS_LEVELS = {
  /** Background this loud (≈ −40 dBFS) drowns a normal voice for the speech detection. */
  noiseFloor: 0.01,
  /** The loudest moment of the recording stayed below this: a quiet or distant voice. */
  quietPeak: 0.02,
  /** Guided mode, no speech found: nothing louder than this was heard at all. */
  nothingHeard: 0.005,
  /** Guided mode: the speech detection's noise floor above this kept a voice from counting as speech. */
  guidedNoise: 0.005,
} as const;

export const DIAGNOSIS = {
  nothingHeard: "لم نسمع أي صوت خلال 5 ثوانٍ بعد الكلمة. تكلّم بعد سماعها مباشرة، وتأكد أن الميكروفون يعمل وأنه الميكروفون الصحيح.",
  /** A0 letter drill: 3 s of listening without speech (the microphone keeps listening). */
  drillNothingHeard: "لم نسمع صوتك بعد، والميكروفون ما زال يستمع. قل اسم الحرف الآن بصوت واضح، وتأكد أن الميكروفون يعمل وأنه الميكروفون الصحيح.",
  quiet: "صوتك منخفض جدًا أو بعيد عن الميكروفون. اقترب من الميكروفون وتكلّم بصوت أعلى.",
  noise: "حولك ضوضاء عالية، فلم نستطع تمييز صوتك. جرّب في مكان أهدأ أو بسماعة.",
  notUnderstood: "لم نفهم الكلمة. قلها كاملة وبوضوح بعد سماعها مباشرة.",
  servicesDown: "لم نستطع فحص الحروف هذه المرة (خدمة الحروف لم تردّ)، والمشكلة ليست في نطقك. أعد المحاولة.",
  noLetters: "فهمنا الكلمة، لكن لم نسمع حروفها بوضوح. قلها مرة أخرى بصوت واضح.",
  tooShort: "التسجيل قصير جدًا. قل الكلمة كاملة.",
  freeLimit: "وصلت إلى الحد المجاني من التقييمات، فلم تُقيَّم هذه المحاولة.",
  dailyLimit: "وصلت إلى حد التقييمات اليومي، فلم تُقيَّم هذه المحاولة. حاول غدًا.",
  loginRequired: "انتهى تسجيل الدخول، فلم تُقيَّم هذه المحاولة. سجّل الدخول من جديد.",
  tooMany: "محاولات كثيرة في وقت قصير. انتظر دقيقة ثم أعد المحاولة.",
  notReached: "لم تصل المحاولة إلى التقييم (مشكلة في الاتصال أو الخدمة مشغولة)، والمشكلة ليست في نطقك. أعد المحاولة.",
} as const;

/** No speech within the listening time: was there nothing, a quiet voice, or noise louder than the voice? */
export function silenceDiagnosis({ maxLevel, noise }: { maxLevel?: number; noise?: number }, nothingHeard: string = DIAGNOSIS.nothingHeard): string {
  if (maxLevel === undefined || maxLevel < DIAGNOSIS_LEVELS.nothingHeard) return nothingHeard;
  if ((noise ?? 0) > DIAGNOSIS_LEVELS.guidedNoise) return DIAGNOSIS.noise;
  return DIAGNOSIS.quiet;
}

/** The recording itself: noise or a quiet voice, when its levels show it (undefined: nothing to say). */
export function soundProblem({ level, capped }: DiagnosisContext): string | undefined {
  if (capped) return DIAGNOSIS.noise;
  if (!level || level.peak === undefined || level.floor === undefined) return undefined;
  if (level.floor >= DIAGNOSIS_LEVELS.noiseFloor) return DIAGNOSIS.noise;
  if (level.peak < DIAGNOSIS_LEVELS.quietPeak) return DIAGNOSIS.quiet;
  // A voice was there, but the silence around it could not be cut: the background never got quiet.
  if (level.trimmed === false) return DIAGNOSIS.noise;
  return undefined;
}

const HARAKAT = /[\u064B-\u065F\u0670\u0640]/g;

/** Arabic letters only, without harakat and punctuation (Azure writes «أمير.» or «حقيبة؟»). */
function plain(text: string): string {
  return text.replace(HARAKAT, "").replace(/[^\u0621-\u064A\s]/g, "").replace(/\s+/g, " ").trim();
}

/** Consonants to compare: every hamza form as ء, ا ى and a final ة (said as a vowel at a stop) left out. */
function letters(text: string): string[] {
  return [...plain(text).replace(/\s/g, "").replace(/[أإآؤئٱ]/g, "ء").replace(/ة$/, "").replace(/[اى]/g, "")];
}

/** The word's letters that are missing from what IQRA heard, and the letters IQRA heard instead (by alignment). */
export function lettersNotHeard(target: string, tokens: readonly string[]): { missing: string[]; extra: string[] } {
  const want = letters(target);
  const got = letters(iqraToArabic(tokens));
  // Longest common subsequence, then walk it back.
  const table = Array.from({ length: want.length + 1 }, () => new Array<number>(got.length + 1).fill(0));
  for (let i = want.length - 1; i >= 0; i--)
    for (let j = got.length - 1; j >= 0; j--)
      table[i]![j] = want[i] === got[j] ? table[i + 1]![j + 1]! + 1 : Math.max(table[i + 1]![j]!, table[i]![j + 1]!);
  const missing: string[] = [];
  const extra: string[] = [];
  let i = 0;
  let j = 0;
  while (i < want.length || j < got.length) {
    if (i < want.length && j < got.length && want[i] === got[j]) {
      i++;
      j++;
    } else if (j < got.length && (i >= want.length || table[i]![j + 1]! >= table[i + 1]![j]!)) extra.push(got[j++]!);
    else missing.push(want[i++]!);
  }
  return { missing, extra };
}

function letterMessage(target: string, tokens: readonly string[]): string {
  const heard = iqraToArabic(tokens);
  const { missing, extra } = lettersNotHeard(target, tokens);
  const start = `سمعنا «${heard}» بدل «${target}»`;
  if (missing.length === 0) return `${start}. لو نطقتها صحيحة فأعد المحاولة.`;
  if (missing.length === 1 && extra.length === 1) return `${start}: حرف ${missing[0]} سُمع «${extra[0]}». لو نطقته صحيحًا فأعد المحاولة.`;
  if (missing.length === 1) return `${start}: حرف ${missing[0]} لم يُسمع. لو نطقته صحيحًا فأعد المحاولة.`;
  return `${start}: الحروف ${missing.join("، ")} لم تُسمع جيدًا. لو نطقتها صحيحة فأعد المحاولة.`;
}

/** A0 letter drill: only what letter_conditions.json checks – the name's first letter (not for ألف) and Azure's score. */
function letterNameMessage(target: string, tokens: readonly string[], accuracy: number | null): string {
  const heard = iqraToArabic(tokens);
  const letter = letters(target)[0];
  const got = letters(heard);
  const letterMissing = letter !== undefined && letter !== "ء" && !got.includes(letter);
  const parts: string[] = [];
  if (letterMissing) parts.push(`حرف ${letter} ${got[0] ? `سُمع «${got[0]}»` : "لم يُسمع"}`);
  if (accuracy !== null && accuracy < 70) parts.push(`درجة النطق ${accuracy} من 100، وهي منخفضة`);
  const why = parts.length > 0 ? `: ${parts.join("، و")}` : "";
  const next = letterMissing ? "لو نطقته صحيحًا فأعد المحاولة." : "قل اسم الحرف مرة أخرى بوضوح كما في المثال.";
  return `سمعنا «${heard}» بدل «${target}»${why}. ${next}`;
}

/** A single sound (sound-models.ts): what IQRA and the Tanwin model heard, and whether the letter or the vowel was missing. */
function soundMessage(target: string, tokens: readonly string[], phones: readonly string[] | null, rule: string, context: DiagnosisContext): string {
  if (rule === NO_MATCHING_RULE) return DIAGNOSIS.servicesDown;
  const hint = soundProblem(context);
  if (tokens.length === 0 && (phones?.length ?? 0) === 0) {
    return hint ?? "لم يسمع إقرأ ولا النموذج الثاني أي صوت. قل الصوت بوضوح بعد سماعه مباشرة.";
  }
  const iqra = tokens.length > 0 ? `«${iqraToArabic(tokens)}»` : "لا شيء";
  const model = phones === null ? "لم يردّ" : phones.length > 0 ? `سمع «${iqraToArabic(modelTokens(phones))}»` : "لم يسمع شيئًا";
  const heard = `سمع إقرأ ${iqra}، والنموذج الثاني ${model}`;
  const letter = plain(target);
  const want = VOWEL_NAMES[soundVowel(target)];
  const said = decidingVowel(target, tokens, phones ?? []).vowel;
  const vowelPart = `الحركة المطلوبة ${want}، ${said === null ? "ولم تُسمع حركة" : VOWEL_NAMES[said] === want ? "وسُمعت معها حركة أخرى" : `وسُمعت ${VOWEL_NAMES[said]}`}`;
  const why =
    rule === "said_wrong_letter"
      ? `: حرف ${letter} لم يُسمع`
      : rule === "said_wrong_vowel"
        ? `: ${vowelPart}`
        : rule === "needs_improvement" && phones !== null
          ? `: حرف ${letter} لم يُسمع، و${vowelPart}`
          : "";
  const message = `${heard}${why}. لو نطقته صحيحًا فأعد المحاولة.`;
  return hint ? `${message} ${hint}` : message;
}

/** Advanced rules that already say exactly what was missing (the vowel, the hamza, the tanwin, a letter). */
const PRECISE_RULES = new Set(["said_wrong_vowel", "said_without_hamza", "said_without_tanwin", "said_wrong_letter"]);

/**
 * Why an evaluated attempt was not accepted (undefined: it passed, or the switch is off). Never throws:
 * a hint that cannot be worked out is left out – it must not break the evaluation it explains.
 */
export function responseDiagnosis(response: PronunciationResponse, context: DiagnosisContext = {}): string | undefined {
  if (!SHOW_DIAGNOSIS || response.passed) return undefined;
  try {
    return explain(response, context);
  } catch {
    return undefined;
  }
}

function explain(response: PronunciationResponse, context: DiagnosisContext): string | undefined {
  const target = response.target ?? response.conditionEvaluation?.target ?? "";
  const recognized = plain(response.recognized ?? response.details?.azure?.recognized ?? "");
  const accuracy = response.scores?.accuracy ?? null;
  const evaluation = response.conditionEvaluation;
  const tokens = evaluation?.iqraPhonemes ?? [];
  const rule = evaluation?.matchedRule ?? response.feedback?.rule ?? NO_MATCHING_RULE;

  // A single sound: IQRA and the Tanwin model decided, Azure had no say.
  if (response.details?.soundModel !== undefined) return soundMessage(target, tokens, response.details.soundModel?.phones ?? null, rule, context);

  // Azure's part: it understood nothing, something else, or the word with a weak start or a low score.
  const azureMessage = (): string => {
    if (recognized === "") return soundProblem(context) ?? DIAGNOSIS.notUnderstood;
    const hint = soundProblem(context);
    const said =
      response.failureReason === "weak_first_sound"
        ? `بداية الكلمة لم تكن واضحة (درجة أول صوت ${response.discrimination?.firstSoundScore ?? "؟"} من 100). ابدأ الكلمة بوضوح.`
        : `فهمنا «${recognized}» (الدرجة ${accuracy ?? "؟"} من 100)، والمطلوب «${target}». قلها مرة أخرى بوضوح كما في المثال.`;
    return hint ? `${said} ${hint}` : said;
  };

  if (response.failureReason === "low_accuracy" || response.failureReason === "weak_first_sound") return azureMessage();

  if (tokens.length === 0) {
    // No rule could be applied: IQRA did not answer (a service problem, not the learner).
    if (rule === NO_MATCHING_RULE) return DIAGNOSIS.servicesDown;
    // IQRA was not asked: Azure's score alone decided (e.g. below the 70 an Advanced word needs).
    if (!response.details?.iqra) return azureMessage();
    return soundProblem(context) ?? DIAGNOSIS.noLetters;
  }
  if (PRECISE_RULES.has(rule) && evaluation?.message) return `سمعنا «${iqraToArabic(tokens)}». ${evaluation.message}`;
  if (!target) return undefined;
  return context.letterName ? letterNameMessage(target, tokens, evaluation?.azureAccuracy ?? accuracy) : letterMessage(target, tokens);
}

/** Why an attempt was not evaluated at all (the request failed); undefined: nothing to add. */
export function errorDiagnosis({ status, code }: { status: number | null; code: string | null }, context: DiagnosisContext = {}): string | undefined {
  if (!SHOW_DIAGNOSIS) return undefined;
  if (code === "free_limit") return DIAGNOSIS.freeLimit;
  if (code === "daily_limit") return DIAGNOSIS.dailyLimit;
  if (code === "login_required" || status === 401) return DIAGNOSIS.loginRequired;
  if (code === "audio_too_short") return DIAGNOSIS.tooShort;
  // Azure recognised no speech at all.
  if (code === "unclear_audio" || status === 422) return soundProblem(context) ?? DIAGNOSIS.notUnderstood;
  if (status === 429) return DIAGNOSIS.tooMany;
  if (status === null || status >= 500) return DIAGNOSIS.notReached;
  return undefined;
}
