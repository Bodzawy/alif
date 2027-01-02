import { Fragment } from "react";

const ARABIC_RUN = /([؀-ۿ][؀-ۿً-ٰٟ\s،؟]*[؀-ۿً-ٰٟ؟]|[؀-ۿ])/g;

/** German text with Arabic words in it: the Arabic runs in the Arabic font, large enough to read. */
export function MixedText({ text, arabicClassName = "font-arabic text-[1.35em] leading-none" }: { text: string; arabicClassName?: string }) {
  // In a text that is all Arabic (the Arabic interface) the runs stay ordinary text: as separate boxes
  // they would hide the line's direction, and it would run left to right ("ملحوظة:" at the end).
  // A few Latin letters in it ("أَنْتَ (anta) لمخاطبة الرجل") do not make it German: counted are the letters.
  const german = (text.match(/[A-Za-zÀ-ɏḀ-ỿ]/g)?.length ?? 0) > (text.match(/[ء-ي]/g)?.length ?? 0);
  return (
    <>
      {text.split(ARABIC_RUN).map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} lang="ar" dir={german ? "rtl" : undefined} className={arabicClassName}>
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}
