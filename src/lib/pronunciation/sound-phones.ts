// What a single sound's vowel is, and how the Tanwin model's IPA reads as IQRA tokens – the light part of
// sound-models.ts, also used in the browser (the result box and the temporary diagnosis): no rule files here.

export type Vowel = "a" | "i" | "u";

export function soundVowel(target: string): Vowel {
  return target.includes("\u064E") ? "a" : target.includes("\u0650") ? "i" : "u";
}

export const VOWEL_NAMES: Record<Vowel, string> = { a: "الفتحة", i: "الكسرة", u: "الضمة" };

export const IQRA_VOWELS: Record<Vowel, readonly string[]> = {
  a: ["a", "aa", "A", "AA", "aah", "Aah"],
  i: ["i", "ii", "I", "II", "iey", "Iey"],
  u: ["u", "uu", "U", "UU", "o", "oo", "oh"],
};

// The Tanwin model writes IPA. A fatha after an emphatic letter sounds dark (طَ «t ɔ»), a fatha after
// others often light (تَ «t ɛ»).
export const MODEL_VOWELS: Record<Vowel, readonly string[]> = {
  a: ["a", "aː", "ɑ", "ɑː", "ɛ", "ɛː", "ɔ", "ɔː", "æ", "æː", "ɐ", "e", "eː"],
  i: ["i", "iː", "ɪ", "ɪː", "aɪ"],
  u: ["u", "uː", "o", "oː", "ʊ", "ʊː"],
};

/** The Tanwin model's consonants as IQRA tokens (none for the emphatic letters, which it does not hear apart). */
const MODEL_LETTERS: Record<string, string> = {
  b: "b", t: "t", θ: "^", dʒ: "j", ʒ: "j", ħ: "H", h: "h", x: "x", χ: "x", d: "d", ð: "*", r: "r", ɾ: "r", z: "z",
  s: "s", ʃ: "$", f: "f", q: "q", k: "k", l: "l", m: "m", n: "n", w: "w", j: "y", ʕ: "E", ʁ: "g", ɣ: "g", ʔ: "<",
};

export function vowelIn(token: string, table: Record<Vowel, readonly string[]>): Vowel | undefined {
  return (Object.keys(table) as Vowel[]).find((vowel) => table[vowel].includes(token));
}

/** What the Tanwin model heard, as IQRA tokens (to compare letters and to show it in Arabic with iqraToArabic). */
export function modelTokens(phones: readonly string[]): string[] {
  return phones.map((phone) => {
    const vowel = vowelIn(phone, MODEL_VOWELS);
    if (vowel) return phone.endsWith("ː") ? vowel + vowel : vowel;
    return MODEL_LETTERS[phone] ?? phone;
  });
}

/** The vowel that decides a single sound: the Tanwin model's last, else IQRA's (the wanted one if IQRA heard it). */
export function decidingVowel(target: string, iqraPhonemes: readonly string[], modelPhones: readonly string[]): { vowel: Vowel | null; by: "model" | "iqra" | null } {
  const model = modelPhones.map((phone) => vowelIn(phone, MODEL_VOWELS)).filter((v): v is Vowel => v !== undefined);
  if (model.length > 0) return { vowel: model.at(-1)!, by: "model" };
  const iqra = iqraPhonemes.map((token) => vowelIn(token, IQRA_VOWELS)).filter((v): v is Vowel => v !== undefined);
  if (iqra.length > 0) return { vowel: iqra.includes(soundVowel(target)) ? soundVowel(target) : iqra.at(-1)!, by: "iqra" };
  return { vowel: null, by: null };
}
