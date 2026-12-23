import type { Row } from "./table";

// Helpers for the A2 lesson tables: lines of the form «Im Text: <Arabic>» or «Der Mann: <Arabic>» differ only in
// their German label, so the label is translated here and the Arabic line is added to every language.

/** «Im Text: <Arabic>». */
export const IMT = (a: string): Row => [`Im Text: ${a}`, `In the text: ${a}`, `Metinde: ${a}`, `Në tekst: ${a}`, `Dans le texte : ${a}`, `Nel testo: ${a}`, `En el texto: ${a}`, `في النص: ${a}`];

/** «<Speaker>: <Arabic>» – the name of the speaker in each language. */
export const SAY = (de: string, en: string, tr: string, sq: string, fr: string, it: string, es: string, ar: string, a: string): Row => [
  `${de}: ${a}`,
  `${en}: ${a}`,
  `${tr}: ${a}`,
  `${sq}: ${a}`,
  `${fr} : ${a}`,
  `${it}: ${a}`,
  `${es}: ${a}`,
  `${ar}: ${a}`,
];
