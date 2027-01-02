import type { A1Unit, A1Word, PictureTestItem } from "@/data/types";

// The test after "Wörter" of every letter: one picture, three words, one of
// them right. It is built from the words of that step, so it never has to be
// kept up to date by hand. The two wrong words are the ones of the same letter
// that look most like the right one (بَيْت · بَاب · بِنْت).

export const PICTURE_TEST_SLUG = "test";

const bare = (arabic: string) => arabic.replace(/[ً-ْٰـ]/g, "");

/** Edit distance of two short words. */
function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1]! + 1, row[j]! + 1, row[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length]!;
}

/** Lower = more confusing: few different letters, then the same first vowel. */
const likeness = (a: string, b: string) => distance(bare(a), bare(b)) * 2 - (a.slice(0, 2) === b.slice(0, 2) ? 1 : 0);

export function pictureTestItems(words: A1Word[]): PictureTestItem[] {
  return words.flatMap((word) => {
    if (!word.image) return [];
    const wrong = words
      // Never a second word that would be right for this picture too.
      .filter((other) => other.id !== word.id && bare(other.arabic) !== bare(word.arabic) && other.german !== word.german && other.image?.src !== word.image!.src)
      .sort((a, b) => likeness(word.arabic, a.arabic) - likeness(word.arabic, b.arabic))
      .slice(0, 2);
    return [{ id: word.id, arabic: word.arabic, spoken: word.exercise.modelText, image: word.image.src, options: [word.arabic, ...wrong.map((w) => w.arabic)] }];
  });
}

/** Adds the test right after the words of every letter (the entries with a "sound-words" step). */
export function withPictureTests(unit: A1Unit): A1Unit {
  return {
    ...unit,
    lessons: unit.lessons.map((lesson) => {
      const at = lesson.steps.findIndex((step) => step.kind === "sound-words");
      const words = lesson.steps[at];
      if (words?.kind !== "sound-words") return lesson;
      const test = {
        kind: "picture-test" as const,
        slug: PICTURE_TEST_SLUG,
        title: "Test: Was ist auf dem Bild?",
        navLabel: "Test",
        instruction: { arabic: "مَاذَا فِي الصُّورَةِ؟ اِضْغَطْ عَلَى الْكَلِمَةِ الصَّحِيحَةِ.", german: "Was ist auf dem Bild? Tippe auf das richtige Wort." },
        items: pictureTestItems(words.groups.flatMap((group) => group.words)),
      };
      return { ...lesson, steps: [...lesson.steps.slice(0, at + 1), test, ...lesson.steps.slice(at + 1)] };
    }),
  };
}
