import { longVowelSound } from "@/lib/tts/long-vowel";
import { endsInTanwin, withCutTail } from "@/lib/tts/tanwin-cut";
import { GERMAN_CUES } from "@/lib/pronunciation/cues";

// Same voice, prosody and output format as the original /api/tts.
export const TTS_VOICE = "ar-SA-ZariyahNeural";
/** Only for German texts (the cues, e.g. "Super!", and unrecorded Formen narration): an Arabic voice would mispronounce them. */
export const TTS_VOICE_GERMAN = "de-DE-KatjaNeural";
/** The learner's language (src/lib/locale.ts): instructions and cues in a voice of that language. */
export const TTS_LOCALE_VOICES = {
  de: { lang: "de-DE", voice: TTS_VOICE_GERMAN },
  en: { lang: "en-US", voice: "en-US-JennyNeural" },
  tr: { lang: "tr-TR", voice: "tr-TR-EmelNeural" },
  sq: { lang: "sq-AL", voice: "sq-AL-AnilaNeural" },
  fr: { lang: "fr-FR", voice: "fr-FR-DeniseNeural" },
  it: { lang: "it-IT", voice: "it-IT-ElsaNeural" },
  es: { lang: "es-ES", voice: "es-ES-ElviraNeural" },
  // Arabic translations are in Arabic script: the Arabic voice speaks them (see buildSsml).
  ar: { lang: "ar-SA", voice: TTS_VOICE },
} as const;
export type TtsLocale = keyof typeof TTS_LOCALE_VOICES;

export function isTtsLocale(value: unknown): value is TtsLocale {
  return typeof value === "string" && Object.hasOwn(TTS_LOCALE_VOICES, value);
}
const GERMAN_TEXTS: ReadonlySet<string> = new Set(Object.values(GERMAN_CUES));
const ARABIC_SCRIPT = /[\u0600-\u06FF]/;

/** German: a cue, or any (allowed) text without Arabic script. */
export function isGermanText(text: string) {
  return GERMAN_TEXTS.has(text) || !ARABIC_SCRIPT.test(text);
}

/**
 * The voices a request may ask for (dialogue speakers; DialogueVoice in
 * src/data/types.ts). Only these keys are accepted by /api/tts – never a free
 * Azure voice name. Two different male and two different female Azure neural
 * voices that read Modern Standard Arabic.
 */
export const TTS_DIALOGUE_VOICES = {
  "male-1": "ar-SA-HamedNeural",
  "male-2": "ar-AE-HamdanNeural",
  // female-1 is the lesson voice (TTS_VOICE), the one Alif has always used.
  "female-1": "ar-SA-ZariyahNeural",
  "female-2": "ar-AE-FatimaNeural",
} as const;
export type TtsVoiceKey = keyof typeof TTS_DIALOGUE_VOICES;

export function isTtsVoiceKey(value: unknown): value is TtsVoiceKey {
  return typeof value === "string" && Object.hasOwn(TTS_DIALOGUE_VOICES, value);
}
export const TTS_OUTPUT_FORMAT = "audio-24khz-96kbitrate-mono-mp3";

// Change this whenever the lesson pronunciation/SSML changes so an already
// open page does not keep reusing an older generated clip for the same text.
export const TTS_CACHE_REVISION = "tanwin-cut-v2-letter-names";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

// Full-word IPA overrides make the tanwin audible on standalone tāʾ marbūṭa
// words; Azure otherwise applies pausal pronunciation and drops the ending.
const TANWEEN_IPA: Readonly<Record<string, string>> = {
  // The Alif step-1 word the user reported: force the final -un to be spoken.
  "أَبٌ": "ʔa.bun",
  "إِبْرَةٌ": "ʔib.ra.tun",
  "أُسْرَةٌ": "ʔus.ra.tun",
  "بِطَاقَةٌ": "bi.tˤaː.qa.tun",
  "بُنْدُقِيَّةٌ": "bun.du.qij.ja.tun",
  "تُفَّاحَةٌ": "tuf.faː.ħa.tun",
  "تُونَةٌ": "tuː.na.tun",
  "ثَلَاثَةٌ": "θa.laː.θa.tun",
  "جَرِيدَةٌ": "dʒa.riː.da.tun",
  "حَقِيبَةٌ": "ħa.qiː.ba.tun",
  "حَدِيقَةٌ": "ħa.diː.qa.tun",
  "حَفْلَةٌ": "ħaf.la.tun",
  "حِجَارَةٌ": "ħi.jaː.ra.tun",
  "حُجْرَةٌ": "ħu.jra.tun",
  "خَمْسَةٌ": "xam.sa.tun",
  "خُوذَةٌ": "xuː.ða.tun",
  "نَخْلَةٌ": "nax.la.tun",
};

/** Force audible tanwin on the A1 standalone letter-lesson words. */
function speechText(text: string) {
  // A lone letter with a short vowel is read with the long vowel (بَ → بَا).
  const longVowel = longVowelSound(text);
  if (longVowel) return escapeXml(longVowel);
  if (endsInTanwin(text)) return withCutTail(escapeXml(text));
  const ipa = TANWEEN_IPA[text];
  if (ipa) return `<phoneme alphabet="ipa" ph="${ipa}">${escapeXml(text)}</phoneme>`;
  return text
    .split("ةٌ")
    .map(escapeXml)
    .join('<phoneme alphabet="ipa" ph="tun">ةٌ</phoneme>');
}

// The German (Latin) name of a letter in a German sentence ("Das Ba hat …") → its Arabic name. The German
// voice would read "Ba" with a German sound, so the Arabic voice speaks the name (see textWithLetterNames).
// Spoken as IPA with a long, slow vowel (the doctor's choice, 2026-12-23: "با", not "باء"): written as «بَاء» the
// voice said "bada". Open syllables (Ba, Ta …) get the longest vowel.
const L: Readonly<Record<string, readonly [glyph: string, ipa: string]>> = {
  Alif: ["أ", "ʔaːlif"], Ba: ["ب", "baːːː"], Ta: ["ت", "taːːː"], Tha: ["ث", "θaːːː"], Dschim: ["ج", "dʒiːːm"],
  Ha: ["ح", "ħaːːː"], Cha: ["خ", "xaːːː"], Dal: ["د", "daːːl"], Dhal: ["ذ", "ðaːːl"], Ra: ["ر", "raːːː"],
  Zay: ["ز", "zaːːj"], Sin: ["س", "siːːn"], Schin: ["ش", "ʃiːːn"], Sad: ["ص", "sˤaːːd"], Dad: ["ض", "dˤaːːd"],
  Ṭa: ["ط", "tˤaːːː"], Ẓa: ["ظ", "ðˤaːːː"], ʿAin: ["ع", "ʕajn"], Ghain: ["غ", "ɣajn"], Fa: ["ف", "faːːː"],
  Qaf: ["ق", "qaːːf"], Kaf: ["ك", "kaːːf"], Lam: ["ل", "laːːm"], Mim: ["م", "miːːm"], Nun: ["ن", "nuːːn"],
  Hā: ["ه", "haːːː"], Waw: ["و", "waːːw"], Ya: ["ي", "jaːːː"],
};
const LETTER_NAMES_AR: Readonly<Record<string, string>> = Object.fromEntries(
  Object.entries(L).map(([name, [glyph, ipa]]) => [name, `<phoneme alphabet="ipa" ph="${ipa}">${glyph}</phoneme><break time="250ms"/>`]),
);
const NAMES_PATTERN = Object.keys(LETTER_NAMES_AR).join("|");
// German: only after an article / "Buchstabe", so a German word like "Nun" is never taken for a letter.
const LETTER_NAME_DE = new RegExp(
  `(?<=(?:^|[^\\p{L}])(?:das|dem|vom|der|den|des|dieses|beim|zum|im|am|Buchstabe|Buchstaben)\\s)(${NAMES_PATTERN})(?![\\p{L}])`,
  "giu",
);
// The other languages write the name without an article ("{name} harfinin"): the capitalised name as a word.
const LETTER_NAME_ANY = new RegExp(`(?<![\\p{L}])(${NAMES_PATTERN})(?![\\p{L}])`, "gu");
// Names that are also ordinary words in a language of Alif (en Sad/Dad/Sin, es Sin/Ya, fr Ta, it Ha/Fa, tr Ya/Dal …):
// at the start of a sentence they stay with the learner's voice rather than risk a real word.
const AMBIGUOUS_NAMES: ReadonlySet<string> = new Set(["Ta", "Ha", "Dal", "Ra", "Fa", "Sin", "Nun", "Ya", "Sad", "Dad"]);

/** A text (in the learner's language) → SSML: that voice, and the Arabic voice for the letter names inside it. */
function textWithLetterNames(text: string, localVoice: string, german: boolean): string {
  const prosody = (voiceName: string, inner: string) => `<voice name="${voiceName}"><prosody rate="${voiceName === TTS_VOICE ? "-45%" : "-8%"}">${inner}</prosody></voice>`;
  const whole = LETTER_NAMES_AR[text.trim()];
  if (whole) return prosody(TTS_VOICE, whole);
  const parts: string[] = [];
  let last = 0;
  for (const match of text.matchAll(german ? LETTER_NAME_DE : LETTER_NAME_ANY)) {
    const name = match[1]!.charAt(0).toUpperCase() + match[1]!.slice(1);
    const arabic = LETTER_NAMES_AR[match[1]!] ?? LETTER_NAMES_AR[name];
    if (!arabic) continue;
    if (!german && AMBIGUOUS_NAMES.has(match[1]!) && /(^|[.!?¿¡"«„]\s*)$/.test(text.slice(0, match.index))) continue;
    if (match.index > last) parts.push(prosody(localVoice, escapeXml(text.slice(last, match.index))));
    parts.push(prosody(TTS_VOICE, arabic));
    last = match.index + match[0].length;
  }
  if (!parts.length) return prosody(localVoice, escapeXml(text));
  if (last < text.length) parts.push(prosody(localVoice, escapeXml(text.slice(last))));
  return parts.join("");
}

/** `lang`: the learner's language for a text without Arabic script (default German). */
export function buildSsml(text: string, voice?: TtsVoiceKey, lang: TtsLocale = "de"): string {
  // A text without Arabic script in Arabic is one without translation: German speaks it.
  const local = isGermanText(text) ? TTS_LOCALE_VOICES[lang === "ar" ? "de" : lang] : null;
  if (local && Object.keys(LETTER_NAMES_AR).some((name) => text.includes(name))) {
    return `
      <speak version="1.0"
             xmlns="http://www.w3.org/2001/10/synthesis"
             xml:lang="${local.lang}">
        ${textWithLetterNames(text, local.voice, local.lang === "de-DE")}
      </speak>
    `.trim();
  }
  return `
      <speak version="1.0"
             xmlns="http://www.w3.org/2001/10/synthesis"
             xml:lang="${local ? local.lang : "ar-SA"}">
        <voice name="${local ? local.voice : voice ? TTS_DIALOGUE_VOICES[voice] : TTS_VOICE}">
          <prosody rate="-8%">
            ${speechText(text)}
          </prosody>
        </voice>
      </speak>
    `.trim();
}
