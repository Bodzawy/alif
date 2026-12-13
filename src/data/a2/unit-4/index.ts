import type { A1Unit } from "@/data/types";

import { A2_GROUPS } from "../groups";
import { a2Mashy } from "./mashy";

// Unit 2 of the book "لغتنا الفصحى 2" «كَيْفَ أَصِلُ إِلَى هُنَاكَ؟», second lesson (book pages 86–106): تقديم (٢)
// "رِيَاضَةُ الْمَشْيِ".
//   The lesson follows the book in its order (see mashy.ts): Farid's text, the prepositions and place adverbs
//   (rules and تدريب ١–٣), the way to the station (listening), the Tahrir square (reading), writing (تدريب ٧),
//   the two conversations and the unit's summary (تذكّر).

export const a2Unit4: A1Unit = {
  slug: "lesson-4",
  group: A2_GROUPS.unit2,
  number: 4,
  bookLabel: "الْوَحْدَةُ الثَّانِيَةُ – تَقْدِيمٌ (٢)",
  title: "رِيَاضَةُ الْمَشْيِ",
  titleGerman: "Gehen als Sport",
  lessons: [a2Mashy],
};
