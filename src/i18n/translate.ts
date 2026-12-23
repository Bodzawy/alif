import type { Locale } from "@/lib/locale";

import { ACCOUNT } from "./account";
import { BILLING } from "./billing";
import { INTERFACE } from "./interface";
import { WORDS } from "./words";
import { LESSON_1 } from "./lesson-1";
import { LESSON_2 } from "./lesson-2";
import { LESSON_3 } from "./lesson-3";
import { LESSON_4 } from "./lesson-4";
import { LESSON_5 } from "./lesson-5";
import { LESSON_6 } from "./lesson-6";
import { LESSON_7 } from "./lesson-7";
import { LESSON_8 } from "./lesson-8";
import { LESSON_9 } from "./lesson-9";
import { LESSON_10 } from "./lesson-10";
import { LESSON_11 } from "./lesson-11";
import { LESSON_12 } from "./lesson-12";
import { LESSON_13 } from "./lesson-13";
import { LESSON_14 } from "./lesson-14";
import { LESSON_15 } from "./lesson-15";
import { LESSON_16 } from "./lesson-16";
import { LESSON_17 } from "./lesson-17";
import { LESSON_18 } from "./lesson-18";
import { LESSON_19 } from "./lesson-19";
import { LESSON_20 } from "./lesson-20";
import { A2_LESSON_1 } from "./a2-lesson-1";
import { A2_LESSON_2 } from "./a2-lesson-2";
import { A2_LESSON_3_A } from "./a2-lesson-3";
import { A2_LESSON_3_B } from "./a2-lesson-3-b";
import { A2_LESSON_3_C } from "./a2-lesson-3-c";
import { A2_LESSON_4_A } from "./a2-lesson-4";
import { A2_LESSON_4_B } from "./a2-lesson-4-b";
import { A2_LESSON_5_A } from "./a2-lesson-5";
import { A2_LESSON_5_B } from "./a2-lesson-5-b";
import type { Translations } from "./table";
import { UI } from "./ui";

// Every text of Alif is written in German; a translation is looked up by the
// German text itself (src/i18n/ui.ts for the interface, one file per lesson
// for its content). Without a translation the German text is used, so a lesson
// that is not translated yet still works.
//
// Placeholders: {name} in the German key and in the translation, filled from `params`.

export type { Translations } from "./table";

export const DICTIONARIES: Translations[] = [UI, LESSON_1, LESSON_2, LESSON_3, LESSON_4, LESSON_5, LESSON_6, LESSON_7, LESSON_8, LESSON_9, LESSON_10, LESSON_11, LESSON_12, LESSON_13, LESSON_14, LESSON_15, LESSON_16, LESSON_17, LESSON_18, LESSON_19, LESSON_20, A2_LESSON_1, A2_LESSON_2, A2_LESSON_3_A, A2_LESSON_3_B, A2_LESSON_3_C, A2_LESSON_4_A, A2_LESSON_4_B, A2_LESSON_5_A, A2_LESSON_5_B, WORDS, ACCOUNT, BILLING, INTERFACE];


/** Keys with placeholders ("Das {name} steht am Anfang."): the German text they match, compiled once. */
type Template = { pattern: RegExp; key: string; dictionary: Translations };
let templates: Template[] | null = null;

/** "Das {name} … das {name}" → a pattern whose later {name} must be the same text (a backreference). */
function templatePattern(key: string): RegExp {
  const seen = new Set<string>();
  const body = key.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\{(\w+)\}/g, (_, name: string) => {
    if (seen.has(name)) return `\\k<${name}>`;
    seen.add(name);
    return `(?<${name}>.+?)`;
  });
  return new RegExp(`^${body}$`);
}

function compiledTemplates(): Template[] {
  templates ??= DICTIONARIES.flatMap((dictionary) =>
    Object.keys(dictionary)
      .filter((key) => /\{\w+\}/.test(key))
      .map((key) => ({
        key,
        dictionary,
        pattern: templatePattern(key),
      }))
  );
  return templates;
}

export function lookup(text: string, locale: Locale): string | undefined {
  if (locale === "de") return text;
  for (const dictionary of DICTIONARIES) {
    const found = dictionary[text]?.[locale];
    if (found !== undefined) return found;
  }
  // A text made from a template, e.g. "Das Ba steht am Anfang." – its parts translated as well ("Haus").
  for (const { pattern, key, dictionary } of compiledTemplates()) {
    const match = pattern.exec(text);
    const translation = match ? dictionary[key]?.[locale] : undefined;
    if (match && translation !== undefined) {
      const params = match.groups ?? {};
      const filled = translation.replace(/\{(\w+)\}/g, (all, name: string) => (name in params ? (lookup(params[name]!, locale) ?? params[name]!) : all));
      // A sentence that starts with a part ("{name} çiz.") starts with a capital letter, like the German one.
      return /^\p{Lu}/u.test(text) && translation.startsWith("{") ? filled.charAt(0).toLocaleUpperCase(locale) + filled.slice(1) : filled;
    }
  }
  return undefined;
}

/** Fills {name} from `params`; a German value (e.g. a letter's name "Dschim") is translated as well. */
function fill(text: string, locale: Locale, params?: Record<string, string | number>) {
  if (!params) return text;
  return text.replace(/\{(\w+)\}/g, (all, key: string) => {
    if (!(key in params)) return all;
    const value = params[key]!;
    return typeof value === "string" ? (lookup(value, locale) ?? value) : String(value);
  });
}

/** The text in the learner's language (German when there is no translation). */
export function translate(text: string, locale: Locale, params?: Record<string, string | number>): string {
  return fill(lookup(text, locale) ?? text, locale, params);
}

/** Every translated text (the speakable ones are allowed for /api/tts). */
export function allTranslations(): string[] {
  return DICTIONARIES.flatMap((dictionary) => Object.values(dictionary).flatMap((entry) => Object.values(entry) as string[]));
}
