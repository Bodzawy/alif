// IQRA sometimes writes م as ن and the other way round (وئام heard «وئان», 29 December 2026): both are
// nasals. For that one confusion only, Azure is a second judge. A refused vocabulary word passes when
// Azure wrote exactly the word with a high score AND one م/ن that IQRA heard, taken as the other one,
// satisfies the word's own rule – so nothing else may be wrong. Switch off: MIM_NUN_SECOND_JUDGE = false.

export const MIM_NUN_SECOND_JUDGE = true;
/** Azure's accuracy needed (the normal minimum is 65): it has to be sure, as it tends to write the real word. */
export const MIM_NUN_MIN_ACCURACY = 85;

const SWAPS: Array<{ letter: string; heard: Record<string, string> }> = [
  { letter: "م", heard: { n: "m", nn: "mm" } },
  { letter: "ن", heard: { m: "n", mm: "nn" } },
];

/** IQRA's tokens with ONE م/ن taken as the other, only towards a letter the word has. */
export function mimNunReadings(target: string, phonemes: string[]): string[][] {
  return SWAPS.filter(({ letter }) => target.includes(letter)).flatMap(({ heard }) =>
    phonemes.flatMap((token, i) => (token in heard ? [phonemes.map((t, j) => (j === i ? heard[token]! : t))] : []))
  );
}
