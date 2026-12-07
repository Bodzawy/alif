import type { A1Unit } from "@/data/types";

import { A2_GROUPS } from "../groups";
import { a2Amakin } from "./amakin";

// Unit 2 of the book "لغتنا الفصحى 2" «كَيْفَ أَصِلُ إِلَى هُنَاكَ؟», first lesson (book pages 56–85): تقديم (١أ)
// "أَمَاكِنُ وَمُوَاصَلَاتٌ" and تقديم (١ب) "مَاذَا فَعَلَتْ وَفَاء أَمْسِ؟".
//   The lesson follows the book in its order (see amakin.ts): compound place names and the dialogue at the bus stop,
//   the Idafa (rules ١–٦, تدريب ١–٧), Wafaa's day and the past tense with its negation (تدريب ١–٧), the family of
//   Am Hassan (listening), the Arab family and Halim Barakat (reading), writing (تدريب ١١) and the two conversations.

export const a2Unit3: A1Unit = {
  slug: "lesson-3",
  group: A2_GROUPS.unit2,
  number: 3,
  bookLabel: "الْوَحْدَةُ الثَّانِيَةُ – تَقْدِيمٌ (١)",
  title: "أَمَاكِنُ وَمُوَاصَلَاتٌ",
  titleGerman: "Orte und Verkehrsmittel",
  lessons: [a2Amakin],
};
