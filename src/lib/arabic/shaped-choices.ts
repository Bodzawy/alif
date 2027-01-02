// The tiles of a "write the missing letter with its sign" gap, in the shape the letter has in the word
// (فَـ at the start, ـفَـ in the middle …). "Hören, nachsprechen, schreiben" mixes shape and sound: six
// tiles, and only one has both right.

import { baseLetter, formGlyph, NON_CONNECTING, type LetterForm } from "./letter-form";

export type ShapedChoice = { key: string; tile: string; form: LetterForm; label: string };

const letterOf = (tile: string) => baseLetter(tile).replace("إ", "أ");

/** Only for the signs of ONE letter (فَ فِ فُ فْ): tiles of different letters stay as they are. */
export function isVowelTiles(choices: string[], answer: string): boolean {
  return choices.length >= 3 && answer.length > 1 && choices.every((tile) => tile.length > 1 && letterOf(tile) === letterOf(answer));
}

export const shaped = (tile: string, form: LetterForm, key = tile): ShapedChoice => ({ key, tile, form, label: formGlyph(tile, form) });

/** A fixed order for the same seed: the tiles must not move while the learner answers. */
function shuffled<T>(items: T[], seed: string): T[] {
  let state = 0;
  for (const char of seed) state = (state * 31 + char.codePointAt(0)!) % 2147483647;
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    state = (state * 48271 + 11) % 2147483647;
    const j = state % (i + 1);
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

export const mixedKey = (tile: string, form: LetterForm) => `${tile}|${form}`;

/** Six tiles: the right one, its sign in other shapes, other signs in the right shape and one with both wrong. */
export function mixedChoices(choices: string[], answer: string, form: LetterForm, seed: string): ShapedChoice[] {
  const forms: LetterForm[] = NON_CONNECTING.has(baseLetter(answer)) ? ["separate", "end"] : ["start", "middle", "end", "separate"];
  const otherForms = shuffled(forms.filter((f) => f !== form), seed);
  const otherTiles = shuffled(choices.filter((tile) => tile !== answer), seed);
  const sameSound = otherForms.slice(0, 2).map((f) => [answer, f] as const);
  const sameShape = otherTiles.slice(0, 4 - sameSound.length).map((tile) => [tile, form] as const);
  const neither = otherTiles.map((tile, i) => [tile, otherForms[i % otherForms.length]!] as const);
  const all = [[answer, form] as const, ...sameSound, ...sameShape, ...neither].slice(0, 6);
  return shuffled(all, seed).map(([tile, f]) => shaped(tile, f, mixedKey(tile, f)));
}
