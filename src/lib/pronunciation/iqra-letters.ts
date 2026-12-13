// IQRA's answer as Arabic letters with harakat, to show under every result what IQRA heard (Alif is
// still being built: the team checks where a rejection comes from). IQRA writes one token per
// consonant ("$" ش, "<" hamza, "^" ث …), a doubled token for a Shadda ("bb"), short vowels a / i / u
// and long aa / ii / uu – capitals (A, II …) next to the emphatic letters. Inventory: sws_arabic.txt
// of the IqraEval model (tests/unit/vocabulary-iqra-gates.test.ts, IQRA_TOKENS).

const LETTER: Record<string, string> = {
  "<": "ء", b: "ب", t: "ت", "^": "ث", j: "ج", H: "ح", x: "خ", d: "د", "*": "ذ", r: "ر", z: "ز", s: "س", $: "ش",
  S: "ص", D: "ض", T: "ط", Z: "ظ", E: "ع", g: "غ", f: "ف", q: "ق", k: "ك", l: "ل", m: "م", n: "ن", h: "ه", w: "و", y: "ي",
};
const SHORT: Record<string, string> = { a: "َ", i: "ِ", u: "ُ" };
const LONG: Record<string, string> = { a: "َا", i: "ِي", u: "ُو" };
const SHADDA = "ّ";
const SUKUN = "ْ";
/** A vowel with no letter before it (e.g. a hamza IQRA did not hear) sits on a tatweel: «ـُسْرَة». */
const TATWEEL = "ـ";

type Token = { kind: "letter"; letter: string; doubled: boolean } | { kind: "vowel"; vowel: string; long: boolean } | { kind: "other"; text: string };

function read(token: string): Token {
  const vowel = /^(a|i|u|A|I|U)\1?$/i.exec(token);
  if (vowel && token.length <= 2 && token[0]!.toLowerCase() === token.at(-1)!.toLowerCase()) {
    return { kind: "vowel", vowel: token[0]!.toLowerCase(), long: token.length === 2 };
  }
  const base = token[0] ?? "";
  if (LETTER[base] && (token.length === 1 || (token.length === 2 && token[1] === base))) {
    return { kind: "letter", letter: LETTER[base]!, doubled: token.length === 2 };
  }
  return { kind: "other", text: token };
}

/**
 * IQRA's tokens → Arabic with harakat: «q A d ii m» → «قَدِيمْ», «q A d ii m u n» → «قَدِيمُنْ».
 * A letter without a vowel after it gets a sukun (so a missing tanwin shows as «…مْ»); a word-initial
 * hamza sits on its alif (أَ أُ إِ). An unknown token is kept as it is.
 */
export function iqraToArabic(tokens: readonly string[]): string {
  const parts = tokens.map(read);
  let out = "";
  parts.forEach((part, index) => {
    const next = parts[index + 1];
    if (part.kind === "letter") {
      let letter = part.letter;
      if (letter === "ء" && index === 0 && next?.kind === "vowel") letter = next.vowel === "i" ? "إ" : "أ";
      out += letter + (part.doubled ? SHADDA : next?.kind === "vowel" ? "" : SUKUN);
      return;
    }
    if (part.kind === "vowel") {
      const previous = parts[index - 1];
      if (previous?.kind !== "letter") out += TATWEEL;
      out += part.long ? LONG[part.vowel] : SHORT[part.vowel];
      return;
    }
    out += ` ${part.text} `;
  });
  // NFC puts a vowel before the shadda (their standard order), as typed text has it.
  return out.replace(/\s+/g, " ").trim().normalize("NFC");
}
