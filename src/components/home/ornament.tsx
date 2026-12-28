import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

// Small oriental ornaments for the homepage: the eight-pointed star (two squares,
// one turned 45°) and the gold tile band between the sections (.ornament-band in
// globals.css). Decoration only: hidden from screen readers.

export function StarMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("inline-block shrink-0", className)} fill="currentColor">
      <rect x="6" y="6" width="12" height="12" />
      <rect x="6" y="6" width="12" height="12" transform="rotate(45 12 12)" />
    </svg>
  );
}

export function OrnamentBand({ className }: { className?: string }) {
  return <div aria-hidden className={cn("ornament-band mx-auto max-w-[92rem]", className)} />;
}

// The big letters drifting behind the hero text: letter, place, size, tilt, speed.
// Placed in the hero's content box, measured from the text column (start / end, not left / right:
// in Arabic everything mirrors), in the free spots beside the heading and the buttons, never under
// a button: a button's own background would hide the letter.
const HERO_LETTERS = [
  { ch: "ع", cls: "end-2 top-[2.5rem] text-[8rem] sm:end-6 sm:text-[10rem] lg:end-auto lg:start-[38.5rem] lg:top-[7.5rem] lg:text-[11rem]", tilt: -10, dur: 13, delay: 0 },
  { ch: "ب", cls: "start-[42%] top-[-0.75rem] text-[5.5rem] sm:start-[46%] sm:text-[7rem] lg:start-[27rem] lg:top-[-2.25rem] lg:text-[7.5rem]", tilt: 12, dur: 11, delay: -3 },
  { ch: "م", cls: "hidden text-[7rem] sm:block sm:start-[30rem] sm:top-[14rem] lg:top-[15.5rem]", tilt: 8, dur: 15, delay: -6 },
  { ch: "ن", cls: "hidden text-[5.5rem] lg:block lg:start-[23rem] lg:top-[8.25rem]", tilt: -14, dur: 12, delay: -2 },
] as const;

export function HeroLetters() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" data-testid="hero-letters">
      {HERO_LETTERS.map(({ ch, cls, tilt, dur, delay }) => (
        <span
          key={ch}
          className={cn("hero-letter", cls)}
          style={{ "--tilt": `${tilt}deg`, "--dur": `${dur}s`, "--delay": `${delay}s` } as CSSProperties}
        >
          {ch}
        </span>
      ))}
    </div>
  );
}
