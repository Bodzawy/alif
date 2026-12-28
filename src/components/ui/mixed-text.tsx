import { Fragment } from "react";

const ARABIC_RUN = /([؀-ۿ][؀-ۿً-ٰٟ\s،؟]*[؀-ۿً-ٰٟ؟]|[؀-ۿ])/g;

/** German text with Arabic words in it: the Arabic runs in the Arabic font, large enough to read. */
export function MixedText({ text, arabicClassName = "font-arabic text-[1.35em] leading-none" }: { text: string; arabicClassName?: string }) {
  // In a text that is all Arabic (the Arabic interface) the runs stay ordinary text: as separate boxes
  // they would hide the line's direction, and it would run left to right ("ملحوظة:" at the end).
  const german = /[A-Za-z]/.test(text);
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
