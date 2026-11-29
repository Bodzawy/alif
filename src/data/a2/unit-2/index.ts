import type { A1Unit } from "@/data/types";

import { A2_GROUPS } from "../groups";
import { a2Samir } from "./usrat-sameer";

// Unit 1 of the book "لغتنا الفصحى 2", second lesson (book pages 35–54): تقديم (٢) "عَائِلَةُ الدُّكْتُورِ سَمِير".
//   The lesson follows the book in its order (see usrat-sameer.ts): the family text, the grammar notes ١–٤
//   (the nominal sentence, لَيْسَ, demonstratives), تدريب ١–٦, the notes on possession (عِنْدَ / لِـ), تدريب ٧–٩
//   (with the dialogue of Zainab and Madhat), تدريب ١٠ (عمّي المهندس سامي), ١٢–١٤.

export const a2Unit2: A1Unit = {
  slug: "lesson-2",
  group: A2_GROUPS.unit1,
  number: 2,
  bookLabel: "الْوَحْدَةُ الْأُولَى – تَقْدِيمٌ (٢)",
  title: "عَائِلَةُ الدُّكْتُورِ سَمِير",
  titleGerman: "Die Familie von Doktor Samir",
  lessons: [a2Samir],
};
