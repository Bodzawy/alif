// Colours that cards take in turn (lesson 1 blue, lesson 2 green, …) so a list does not look like
// a form. All from the theme variables: the blue (boys) and the rose (girls) theme both work.
// `solid` carries white text; `bar` is a thin coloured line; `soft` a light background.

export type Tone = { solid: string; bar: string; soft: string; text: string };

export const TONES: Tone[] = [
  { solid: "bg-primary", bar: "bg-primary", soft: "bg-primary-soft", text: "text-primary" },
  { solid: "bg-success", bar: "bg-success", soft: "bg-success-soft", text: "text-success" },
  { solid: "bg-brand-gold", bar: "bg-brand-gold", soft: "bg-accent-soft", text: "text-warning" },
  { solid: "bg-[hsl(var(--lv-a1))]", bar: "bg-[hsl(var(--lv-a1))]", soft: "bg-[hsl(var(--lv-a1-card))]", text: "text-[hsl(var(--lv-a1-text))]" },
];

export const tone = (i: number): Tone => TONES[((i % TONES.length) + TONES.length) % TONES.length]!;
