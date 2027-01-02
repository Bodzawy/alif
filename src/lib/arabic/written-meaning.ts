const HARAKAT = /[ً-ْ]/g;

/**
 * The Arabic meaning under a dictation word: where the word to write ends in Sukun (حَارْ) and the
 * meaning is the same word with its Shadda (حارّ), the meaning shows the Sukun too – otherwise it
 * reads as if a Shadda had to be written. Every other text is unchanged (the weather words keep حارّ).
 */
export function asWritten(meaning: string, word: string): string {
  if (!word.endsWith("ْ") || !meaning.endsWith("ّ")) return meaning;
  return meaning.replace(HARAKAT, "") === word.replace(HARAKAT, "") ? meaning.slice(0, -1) + "ْ" : meaning;
}
