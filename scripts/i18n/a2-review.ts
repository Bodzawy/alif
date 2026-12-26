// Automatic checks of the A2 translations. npx vite-node -c vitest.config.mts scripts/i18n/a2-review.ts
import { A2_LESSON_1 } from "@/i18n/a2-lesson-1";
import { A2_LESSON_2 } from "@/i18n/a2-lesson-2";
import { A2_LESSON_3_A } from "@/i18n/a2-lesson-3";
import { A2_LESSON_3_B } from "@/i18n/a2-lesson-3-b";
import { A2_LESSON_3_C } from "@/i18n/a2-lesson-3-c";
import { A2_LESSON_4_A } from "@/i18n/a2-lesson-4";
import { A2_LESSON_4_B } from "@/i18n/a2-lesson-4-b";
import { A2_LESSON_5_A } from "@/i18n/a2-lesson-5";
import { A2_LESSON_5_B } from "@/i18n/a2-lesson-5-b";

const all = { ...A2_LESSON_1, ...A2_LESSON_2, ...A2_LESSON_3_A, ...A2_LESSON_3_B, ...A2_LESSON_3_C, ...A2_LESSON_4_A, ...A2_LESSON_4_B, ...A2_LESSON_5_A, ...A2_LESSON_5_B };
const AR = /[\u0600-\u06FF]/g;
const strip = (s: string) => s.replace(AR, "").replace(/[\s\d.,;:!?()«»“”"'’‘·–—\-/…✓✗×+=→←|]/g, "");
let n = 0;
const out: string[] = [];
for (const [de, tr] of Object.entries(all)) {
  n++;
  for (const [loc, t] of Object.entries(tr)) {
    if (!t || !t.trim()) out.push(`EMPTY ${loc}: ${de}`);
    if (t === de && strip(de).length > 12) out.push(`SAME-AS-GERMAN ${loc}: ${de.slice(0, 70)}`);
    const dn = (de.match(AR) ?? []).length, tn = (t.match(AR) ?? []).length;
    if (loc !== "ar" && dn > 0 && tn < dn * 0.9) out.push(`ARABIC-LOST ${loc}: ${de.slice(0, 60)} ⇒ ${t.slice(0, 60)}`);
    if (loc === "ar" && strip(t).length > 25 && !/^\s*[A-Za-z]/.test(t)) {
      const latin = strip(t).replace(/[^A-Za-z]/g, "");
      if (latin.length > 12) out.push(`AR-HAS-LATIN ${de.slice(0, 40)} ⇒ ${t.slice(0, 80)}`);
    }
    if (loc !== "ar") {
      const ratio = t.length / Math.max(de.length, 1);
      if (de.length > 40 && (ratio < 0.5 || ratio > 2.2)) out.push(`LENGTH ${loc} (${ratio.toFixed(2)}): ${de.slice(0, 50)} ⇒ ${t.slice(0, 50)}`);
      if (/  |\s[,.;:!?]|[a-z]\.[A-Z]/.test(t) && loc !== "fr") out.push(`SPACING ${loc}: ${t.slice(0, 70)}`);
      if (/[\u0400-\u04FF]/.test(t)) out.push(`CYRILLIC ${loc}: ${t.slice(0, 50)}`);
    }
  }
  // quotes: German „ “ must be paired in every locale
  for (const [loc, t] of Object.entries(tr)) {
    if (loc === "ar") continue;
    const o = (t.match(/[“«„]/g) ?? []).length, c = (t.match(/[”»“]/g) ?? []).length;
    if (o === 0 && c !== 0 && !/’/.test(t)) out.push(`QUOTES ${loc}: ${t.slice(0, 60)}`);
  }
}
console.log(`${n} rows`);
console.log(out.length ? out.join("\n") : "no findings");
