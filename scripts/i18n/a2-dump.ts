import { writeFileSync } from "node:fs";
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
const lines: string[] = [];
for (const [de, t] of Object.entries(all)) {
  if ((de.match(AR) ?? []).length > de.length * 0.4) continue; // mostly Arabic: nothing to review
  if (t.tr === t.sq && t.sq === t.en) continue;
  lines.push(`${de}\n  tr: ${t.tr}\n  sq: ${t.sq}`);
}
const dir = process.env.OUT!;
const per = Math.ceil(lines.length / 4);
for (let i = 0; i < 4; i++) writeFileSync(`${dir}/rev-${i + 1}.txt`, lines.slice(i * per, (i + 1) * per).join("\n"));
console.log(lines.length);
