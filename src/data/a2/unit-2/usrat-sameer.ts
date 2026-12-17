import type { A1Lesson, ClozeItem, ClozePart, Dialogue, DialogueSpeaker, FreeGapItem, MatchContent, PhraseItem, QuizItem, TableBlock, TableCell, TableQuiz } from "@/data/types";
import { transliterate } from "@/lib/arabic/transliterate";

import { unvocalised } from "../../a1/letter-lesson";
import { ANIM_RULE_1_2, ANIM_RULE_3, ANIM_RULE_4, ANIM_RULE_OWN, ANIM_RULE_OWN_NEG } from "./rule-animations";

// A2 · Lektion 2 – الوحدة الأولى · تقديم (٢) "عَائِلَةُ الدُّكْتُورِ سَمِير" (book "لغتنا الفصحى 2", pages 35–54).
//
// The lesson follows the book page by page, in the book's order – nothing is added that the book does not have:
//   p. 35  تقديم (٢)        the family picture, "read the text, then answer"            [phrases · quiz]
//   p. 36  أكمل · النص       complete; the text of Dr. Samir's family                    [cloze · phrases]
//   p. 37  لاحظ القواعد ١ ٢  the nominal sentence, kinds of subject and predicate         [table]
//   p. 38  القاعدة ٣         negation of the nominal sentence + the conjugation of لَيْسَ  [table]
//   p. 39  القاعدة ٤         demonstratives (هَذَا / هَذِهِ / هَذَانِ / هَاتَانِ / هَؤُلَاءِ)  [table]
//   p. 40  تدريب ١           tick the sentences made of subject + predicate               [quiz]
//   p. 41  تدريب ٢ ٣         connect subject and predicate; a suitable pronoun or noun     [match · cloze]
//   p. 42  تدريب ٤ ٥ ٦       answer with the opposite; a predicate; a subject              [quiz · cloze]
//   p. 43  القواعد (ملكية)   عِنْدَ / لِـ with the pronouns                                [table]
//   p. 44  نفي الملكية       لَيْسَ + عِنْدَ / لِـ                                          [table]
//   p. 45  تدريب ٧ ٨         the possessive pronoun; pronoun + own words                  [cloze · worksheet]
//   p. 46  تدريب ٩           Zainab and Madhat (listening), order Zainab's answers        [sentences · dialogue]
//   p. 47  تدريب ١٠          Uncle Sami: the pictures, the questions (p. 47–48), the text (p. 49)  [phrases · reading parts]
//   p. 49  تدريب ١٢          write a paragraph about your favourite city                  [worksheet]
//   p. 50  تدريب ١٣ ١٤       describe a friend; conversation about your family and home    [worksheet]
//   p. 51–54 تذكّر           the summary tables                                           [table]
// Not in the app (the book has no text to work with): قراءة (٢) and تدريب ١١ (website "الدار البيضاء").
// The dialogue of تدريب ٩ is only on the CD (the book prints it jumbled): the lines are written here in their right order.
// Pronunciation rules of the evaluated lines: scripts/a1-rules.ts.

const IMG = "/images/a2/unit-2";

const strip = (arabic: string) => unvocalised(arabic).replace(/[.؟?!،,:()–-]/g, " ").replace(/\s+/g, " ").trim();
const sp = (id: string, name: string, voice: DialogueSpeaker["voice"], alt: string): DialogueSpeaker => ({ id, name, voice, avatar: { src: `${IMG}/${id}.svg`, alt } });
const ph = (id: string, arabic: string, german: string, tag?: string): PhraseItem => ({
  id,
  arabic,
  transliteration: transliterate(arabic),
  german,
  ...(tag ? { tag } : {}),
  exercise: { id, target: strip(arabic), modelText: arabic },
});
const dl = (id: string, speaker: string, arabic: string, german: string): Dialogue["lines"][number] => ({
  id,
  speaker,
  arabic,
  transliteration: transliterate(arabic),
  german,
  exercise: { id, target: strip(arabic), modelText: arabic },
});
const cell = (arabic: string, german?: string, listen = true): TableCell => ({ arabic, ...(german ? { german } : {}), ...(listen ? {} : { listen: false }) });
const label = (arabic: string, german?: string) => cell(arabic, german, false);
const sorted = (items: string[]) => [...items].sort((x, y) => x.localeCompare(y, "ar"));

/** A gap of a cloze line: the right word(s) plus wrong forms, in Arabic alphabetical order so the position gives nothing away. */
const g = (accept: string[], wrong: string[]): ClozePart => ({ accept, options: sorted([...accept, ...wrong]) });
/** A quiz question with one right option among wrong ones (alphabetical, so the position gives nothing away). */
const mc = (prompt: string, right: string, wrong: string[]) => {
  const options = sorted([right, ...wrong]);
  return { prompt, options, answer: options.indexOf(right) };
};
/** A one-line cloze item. */
const one = (id: string, number: string, parts: ClozePart[], hint?: string): ClozeItem => ({ id, ...(hint ? { hint } : {}), lines: [{ label: number, parts }] });

// ------------------------------------------------------------------ p. 36 · النص
const FAMILY_TEXT: PhraseItem[] = [
  ph("a2-2-t-1", "هَذَا مَنْزِلُ الدُّكْتُورِ سَمِير وَهَؤُلَاءِ عَائِلَةُ الدُّكْتُورِ سَمِير، هُوَ طَبِيبٌ فِي مُسْتَشْفَى الشِّفَاءِ.", "Das ist das Haus von Doktor Samir, und das ist seine Familie. Er ist Arzt im Krankenhaus asch-Schifa."),
  ph("a2-2-t-2", "عِنْدَهُ سَيَّارَةٌ مِرْسِيدِس حَمْرَاءُ.", "Er hat einen roten Mercedes."),
  ph("a2-2-t-3", "سَمِير عِنْدَهُ بَيْتٌ جَمِيلٌ فِي السَّاحِلِ الشَّمَالِيِّ، هُوَ رَجُلٌ غَنِيٌّ.", "Samir hat ein schönes Haus an der Nordküste; er ist ein reicher Mann."),
  ph("a2-2-t-4", "هَذِهِ السَّيِّدَةُ نَبِيلَة زَوْجَتُهُ، هِيَ مُدِيرَةٌ فِي مَدْرَسَةِ السَّلَامِ.", "Das ist Frau Nabila, seine Frau; sie ist Direktorin an der Schule as-Salam."),
  ph("a2-2-t-5", "السَّيِّدَةُ نَبِيلَة عِنْدَهَا سَيَّارَةٌ زَرْقَاءُ، هِيَ لَا تُحِبُّ الْكُمْبْيُوتَرَ.", "Frau Nabila hat ein blaues Auto; sie mag den Computer nicht."),
  ph("a2-2-t-6", "السَّيِّدَةُ نَبِيلَة لَيْسَ عِنْدَهَا كُمْبْيُوتَرٌ.", "Frau Nabila hat keinen Computer."),
  ph("a2-2-t-7", "الدُّكْتُور سَمِير لَهُ ابْنَانِ. هَذَانِ هُمَا الِابْنَانِ فِي الصُّورَةِ.", "Doktor Samir hat zwei Söhne. Das sind die beiden Söhne auf dem Bild."),
  ph("a2-2-t-8", "حُسَام الِابْنُ الْكَبِيرُ يَعْمَلُ مُوَظَّفًا فِي بَنْكٍ، وَلَيْسَ عِنْدَهُ سَيَّارَةٌ.", "Hussam, der ältere Sohn, arbeitet als Angestellter in einer Bank und hat kein Auto."),
  ph("a2-2-t-9", "مَاجِد الِابْنُ الثَّانِي طَالِبٌ فِي مَدْرَسَةِ أَحْمَد عَرَبِي لِلُّغَاتِ، حُسَام وَمَاجِد عِنْدَهُمَا كُمْبْيُوتَرٌ لَوْنُهُ أَسْوَدُ وَحَدِيثٌ.", "Magid, der zweite Sohn, ist Schüler an der Sprachenschule Ahmad Arabi. Hussam und Magid haben einen Computer; er ist schwarz und modern."),
  ph("a2-2-t-10", "الدُّكْتُور سَمِير وَالسَّيِّدَةُ نَبِيلَة لَهُمَا بِنْتٌ وَاحِدَةٌ أَيْضًا، هَذِهِ ابْنَتُهُمُ الصَّغِيرَةُ اسْمُهَا فَاتِن.", "Doktor Samir und Frau Nabila haben auch eine Tochter; das ist ihre kleine Tochter, sie heißt Fatin."),
  ph("a2-2-t-11", "فَاتِن طَالِبَةٌ فِي مَدْرَسَةِ آمُون لِلُّغَاتِ، هِيَ عِنْدَهَا كَلْبٌ أَبْيَضُ صَغِيرٌ.", "Fatin ist Schülerin an der Sprachenschule Amun; sie hat einen kleinen weißen Hund."),
];

// p. 35: "اقرأ النص في الجزء الأول: هذا بيت … هو …" and "اقرأ مرة أخرى وأجب: ١ … ٢ …"
const FAMILY_QUESTIONS: QuizItem[] = [
  {
    id: "f0",
    section: { arabic: "اِقْرَأِ النَّصَّ فِي الْجُزْءِ الْأَوَّلِ:", german: "Lies den Text im ersten Teil:" },
    arabic: "هَذَا بَيْتُ … هُوَ …",
    german: "Das ist das Haus von … Er ist …",
    note: "Im Text: هَذَا مَنْزِلُ الدُّكْتُورِ سَمِير … هُوَ طَبِيبٌ فِي مُسْتَشْفَى الشِّفَاءِ.",
    questions: [
      mc("هَذَا بَيْتُ …", "الدُّكْتُور سَمِير", ["الدُّكْتُور حُسَام", "السَّيِّدَة نَبِيلَة"]),
      mc("هُوَ …", "طَبِيبٌ", ["مُهَنْدِسٌ", "مُدَرِّسٌ"]),
    ],
  },
  {
    id: "f1",
    section: { arabic: "اِقْرَأْ مَرَّةً أُخْرَى وَأَجِبْ:", german: "Lies noch einmal und antworte:" },
    arabic: "مَا اسْمُ زَوْجَةِ الدُّكْتُور سَمِير؟",
    german: "Wie heißt die Frau von Doktor Samir?",
    note: "Im Text: هَذِهِ السَّيِّدَةُ نَبِيلَة زَوْجَتُهُ.",
    questions: [mc("Antwort", "نَبِيلَة", ["فَاتِن", "نَادِيَة"])],
  },
  {
    id: "f2",
    arabic: "مَاذَا تَعْمَلُ السَّيِّدَةُ نَبِيلَة؟",
    german: "Was arbeitet Frau Nabila?",
    note: "Im Text: هِيَ مُدِيرَةٌ فِي مَدْرَسَةِ السَّلَامِ.",
    questions: [mc("Antwort", "هِيَ مُدِيرَةٌ فِي مَدْرَسَةِ السَّلَامِ", ["هِيَ طَبِيبَةٌ فِي مُسْتَشْفَى الشِّفَاءِ", "هِيَ طَالِبَةٌ فِي مَدْرَسَةِ آمُون"])],
  },
];

// p. 36 · أكمل ١–٥
const FAMILY_GAPS: ClozeItem[] = [
  one("ag1", "١", ["الدُّكْتُور سَمِير ", g(["عِنْدَهُ", "لَهُ"], ["عِنْدَهَا", "عِنْدَهُمَا", "لَهَا"]), " سَيَّارَةٌ حَمْرَاءُ."]),
  one("ag2", "٢", ["السَّيِّدَةُ نَبِيلَة ", g(["لَا تُحِبُّ"], ["لَا يُحِبُّ", "لَا أُحِبُّ"]), " الْكُمْبْيُوتَرَ."]),
  one("ag3", "٣", ["اسْمُ الِابْنِ الْكَبِيرِ ", g(["حُسَام"], ["مَاجِد", "فَاتِن"]), " وَيَعْمَلُ ", g(["مُوَظَّفًا فِي بَنْكٍ"], ["طَالِبًا فِي مَدْرَسَةٍ", "طَبِيبًا فِي مُسْتَشْفَى"]), "."]),
  one("ag4", "٤", ["حُسَام وَمَاجِد ", g(["عِنْدَهُمَا"], ["عِنْدَهُ", "عِنْدَهَا", "عِنْدَهُنَّ"]), " كُمْبْيُوتَرٌ."]),
  one("ag5", "٥", ["الدُّكْتُور سَمِير وَالسَّيِّدَةُ نَبِيلَة ", g(["لَهُمَا"], ["لَهُ", "لَهَا", "لَهُنَّ"]), " بِنْتٌ صَغِيرَةٌ. اسْمُهَا ", g(["فَاتِن"], ["مَاجِد", "حُسَام"]), "."]),
];

// ------------------------------------------------------------------ p. 37 · لاحظ القواعد ١ ٢
const RULE_1_2: TableBlock[] = [
  {
    id: "g1-nominal",
    titleArabic: "١ – الْجُمْلَةُ الِاسْمِيَّةُ",
    title: "1 – Der Nominalsatz",
    columns: [
      { arabic: "الْمُبْتَدَأُ (اسْمٌ / مَرْفُوعٌ)", german: "Subjekt (Nomen, Nominativ)" },
      { arabic: "الْخَبَرُ (اسْمٌ / مَرْفُوعٌ / يُتَمِّمُ الْمَعْنَى)", german: "Prädikat (Nomen, Nominativ, ergänzt den Sinn)" },
    ],
    rows: [
      [cell("هَذَا", "dies"), cell("مَنْزِلٌ", "ein Haus")],
      [cell("السَّيَّارَةُ", "das Auto"), cell("حَمْرَاءُ", "rot")],
    ],
  },
  {
    id: "g2-kinds",
    titleArabic: "٢ – بَعْضُ أَنْوَاعِ الْمُبْتَدَأِ وَالْخَبَرِ",
    title: "2 – Einige Arten von Subjekt und Prädikat",
    columns: [
      { arabic: "الْمُبْتَدَأُ", german: "Subjekt" },
      { arabic: "النَّوْعُ", german: "Art" },
      { arabic: "الْخَبَرُ", german: "Prädikat" },
      { arabic: "النَّوْعُ", german: "Art" },
    ],
    rows: [
      [cell("الدُّكْتُور سَمِير", "Doktor Samir"), label("اسْمٌ (عَلَمٌ)", "Eigenname"), cell("طَبِيبٌ", "Arzt"), label("مُفْرَدٌ", "Einzelwort")],
      [cell("هُوَ", "er"), label("ضَمِيرٌ", "Pronomen"), cell("سَيَّارَتُهُ جَدِيدَةٌ", "sein Auto ist neu"), label("جُمْلَةٌ اسْمِيَّةٌ", "Nominalsatz")],
      [cell("هِيَ", "sie"), label("ضَمِيرٌ", "Pronomen"), cell("لَا تُحِبُّ الْكُمْبْيُوتَرَ", "sie mag den Computer nicht"), label("جُمْلَةٌ فِعْلِيَّةٌ", "Verbalsatz")],
      [cell("سَمِيرٌ", "Samir"), label("اسْمُ عَلَمٍ", "Eigenname"), cell("رَجُلٌ غَنِيٌّ", "ein reicher Mann"), label("مُفْرَدٌ + (صِفَةٌ)", "Einzelwort + Adjektiv")],
      [cell("هَذِهِ", "diese"), label("اسْمُ إِشَارَةٍ", "Demonstrativ"), cell("ابْنَتُهُمُ الصَّغِيرَةُ", "ihre kleine Tochter"), label("مُفْرَدٌ + (صِفَةٌ)", "Einzelwort + Adjektiv")],
      [cell("كَلْبُهَا", "ihr Hund"), label("اسْمٌ نَكِرَةٌ + ضَمِيرٌ", "Nomen (unbestimmt) + Pronomen"), cell("أَبْيَضُ", "weiß"), label("مُفْرَدٌ", "Einzelwort")],
    ],
    note: "اسْمٌ نَكِرَةٌ + ضَمِيرٌ = مَعْرِفَةٌ: صَدِيقٌ + أَنَا = صَدِيقِي.",
  },
];

// ------------------------------------------------------------------ p. 38 · القاعدة ٣ and التصريف
const RULE_3: TableBlock[] = [
  {
    id: "g3-negation",
    titleArabic: "٣ – نَفْيُ الْجُمْلَةِ الِاسْمِيَّةِ",
    title: "3 – Die Verneinung des Nominalsatzes",
    columns: [
      { arabic: "السُّؤَالُ", german: "Frage" },
      { arabic: "الْإِجَابَةُ", german: "Antwort" },
    ],
    rows: [
      [cell("هَلْ هَذَا بَيْتٌ؟", "Ist das ein Haus?"), cell("لَا، هَذَا لَيْسَ بَيْتًا. هَذَا مَطْعَمٌ.", "Nein, das ist kein Haus. Das ist ein Restaurant.")],
      [cell("هَلْ هَذِهِ سَيَّارَةٌ؟", "Ist das ein Auto?"), cell("لَا، هَذِهِ لَيْسَتْ سَيَّارَةً. هَذِهِ دَرَّاجَةٌ.", "Nein, das ist kein Auto. Das ist ein Fahrrad.")],
    ],
  },
  {
    id: "g3-conj-1",
    titleArabic: "التَّصْرِيفُ (١٦)",
    title: "Die Konjugation von لَيْسَ (1)",
    columns: [
      { arabic: "الضَّمِيرُ", german: "Pronomen" },
      { arabic: "لَيْسَ", german: "nicht sein" },
      { arabic: "الْخَبَرُ", german: "Prädikat" },
    ],
    rows: [
      [cell("أَنَا", "ich"), cell("لَسْتُ"), cell("مِصْرِيًّا")],
      [cell("نَحْنُ", "wir"), cell("لَسْنَا"), cell("مِصْرِيِّينَ")],
      [cell("أَنْتَ", "du (m)"), cell("لَسْتَ"), cell("مِصْرِيًّا")],
      [cell("أَنْتِ", "du (f)"), cell("لَسْتِ"), cell("مِصْرِيَّةً")],
      [cell("أَنْتُمَا", "ihr beide"), cell("لَسْتُمَا"), cell("مِصْرِيَّيْنِ")],
      [cell("أَنْتُمْ", "ihr (m)"), cell("لَسْتُمْ"), cell("مِصْرِيِّينَ")],
    ],
  },
  {
    id: "g3-conj-2",
    titleArabic: "التَّصْرِيفُ (١٧)",
    title: "Die Konjugation von لَيْسَ (2)",
    columns: [
      { arabic: "الضَّمِيرُ", german: "Pronomen" },
      { arabic: "لَيْسَ", german: "nicht sein" },
      { arabic: "الْخَبَرُ", german: "Prädikat" },
    ],
    rows: [
      [cell("أَنْتُنَّ", "ihr (f)"), cell("لَسْتُنَّ"), cell("مِصْرِيَّاتٍ")],
      [cell("هُوَ", "er"), cell("لَيْسَ"), cell("مِصْرِيًّا")],
      [cell("هِيَ", "sie"), cell("لَيْسَتْ"), cell("مِصْرِيَّةً")],
      [cell("هُمَا", "sie beide (m)"), cell("لَيْسَا"), cell("مِصْرِيَّيْنِ")],
      [cell("هُمَا", "sie beide (f)"), cell("لَيْسَتَا"), cell("مِصْرِيَّتَيْنِ")],
      [cell("هُمْ", "sie (m)"), cell("لَيْسُوا"), cell("مِصْرِيِّينَ")],
      [cell("هُنَّ", "sie (f)"), cell("لَسْنَ"), cell("مِصْرِيَّاتٍ")],
    ],
  },
];

// ------------------------------------------------------------------ p. 39 · القاعدة ٤
const RULE_4: TableBlock[] = [
  {
    id: "g4-people",
    titleArabic: "٤ – أَسْمَاءُ الْإِشَارَةِ: لِلْعَاقِلِ (١٨)",
    title: "4 – Demonstrativpronomen: für Menschen",
    columns: [
      { arabic: "النَّوْعُ", german: "Art" },
      { arabic: "الْجُمْلَةُ", german: "Satz" },
    ],
    rows: [
      [label("الْمُفْرَدُ الْمُذَكَّرُ", "Singular maskulin"), cell("هَذَا مِصْرِيٌّ", "Das ist ein Ägypter.")],
      [label("الْمُفْرَدُ الْمُؤَنَّثُ", "Singular feminin"), cell("هَذِهِ مِصْرِيَّةٌ", "Das ist eine Ägypterin.")],
      [label("الْمُثَنَّى الْمُذَكَّرُ", "Dual maskulin"), cell("هَذَانِ مِصْرِيَّانِ", "Das sind zwei Ägypter.")],
      [label("الْمُثَنَّى الْمُؤَنَّثُ", "Dual feminin"), cell("هَاتَانِ مِصْرِيَّتَانِ", "Das sind zwei Ägypterinnen.")],
      [label("الْجَمْعُ (مُذَكَّرٌ)", "Plural maskulin"), cell("هَؤُلَاءِ مِصْرِيُّونَ", "Das sind Ägypter.")],
      [label("الْجَمْعُ (مُؤَنَّثٌ)", "Plural feminin"), cell("هَؤُلَاءِ مِصْرِيَّاتٌ", "Das sind Ägypterinnen.")],
    ],
    note: "أَسْمَاءُ الْإِشَارَةِ = مَعْرِفَةٌ، وَيُمْكِنُ أَنْ نَبْدَأَ بِهَا الْجُمَلَ الِاسْمِيَّةَ وَتُعْرَبُ مُبْتَدَأً.",
  },
  {
    id: "g4-things",
    titleArabic: "لِغَيْرِ الْعَاقِلِ (١٩)",
    title: "für Dinge",
    columns: [
      { arabic: "النَّوْعُ", german: "Art" },
      { arabic: "الْجُمْلَةُ", german: "Satz" },
    ],
    rows: [
      [label("الْمُفْرَدُ الْمُذَكَّرُ", "Singular maskulin"), cell("هَذَا قَلَمٌ", "Das ist ein Stift.")],
      [label("الْمُفْرَدُ الْمُؤَنَّثُ", "Singular feminin"), cell("هَذِهِ حَقِيبَةٌ", "Das ist eine Tasche.")],
      [label("الْمُثَنَّى الْمُذَكَّرُ", "Dual maskulin"), cell("هَذَانِ قَلَمَانِ", "Das sind zwei Stifte.")],
      [label("الْمُثَنَّى الْمُؤَنَّثُ", "Dual feminin"), cell("هَاتَانِ حَقِيبَتَانِ", "Das sind zwei Taschen.")],
      [label("الْجَمْعُ", "Plural"), cell("هَذِهِ أَقْلَامٌ", "Das sind Stifte.")],
      [label("الْجَمْعُ", "Plural"), cell("هَذِهِ حَقَائِبُ", "Das sind Taschen.")],
    ],
  },
];

// ------------------------------------------------------------------ p. 40 · تدريب ١: "ضع علامة (✓) أمام الجملة الصحيحة من مبتدأ وخبر"
// (the book gives no key: a sentence is a subject + predicate, a noun with its adjective is only a phrase)
const RIGHT = "صَحِيحٌ ✓";
const WRONG = "خَطَأٌ ✗";
const tick = (id: string, arabic: string, german: string, ok: boolean, section?: QuizItem["section"]): QuizItem => ({
  id,
  note: TICK_NOTES[id],
  ...(section ? { section } : {}),
  arabic,
  german,
  questions: [{ prompt: "Subjekt + Prädikat – ein ganzer Satz?", options: [RIGHT, WRONG], answer: ok ? 0 : 1 }],
});
const TICK_NOTES: Record<string, string> = {
  tk1: "هَذَانِ ist das Subjekt, بَيْتَانِ كَبِيرَانِ das Prädikat – ein ganzer Satz.",
  tk2: "Subjekt mit Artikel (السَّيَّارَةُ) + Prädikat ohne Artikel (سَرِيعَةٌ): ein Satz.",
  tk3: "Nomen + Adjektiv, beide unbestimmt: nur eine Wortgruppe („ein großer Mann“), noch kein Satz.",
  tk4: "Nomen und Adjektiv haben beide den Artikel: eine Wortgruppe („die alte Kirche“), kein Satz.",
  tk5: "هَاتَانِ ist das Subjekt, سَيِّدَتَانِ سَمِينَتَانِ das Prädikat – ein Satz.",
  tk6: "Subjekt mit Artikel + Prädikat ohne Artikel: ein Satz.",
  tk7: "نَافِذَتِي („mein Fenster“) ist das Subjekt, وَاسِعَةٌ das Prädikat.",
  tk8: "كِتَابُهَا الْجَدِيدُ: Nomen + Adjektiv, beide bestimmt – eine Wortgruppe („ihr neues Buch“).",
  tk9: "مِئْذَنَةٌ عَالِيَةٌ: beide unbestimmt – nur eine Wortgruppe.",
  tk10: "زَوْجُهَا ist das Subjekt, رَفِيعٌ جِدًّا das Prädikat – ein Satz.",
};
const TICKS: QuizItem[] = [
  tick("tk1", "هَذَانِ بَيْتَانِ كَبِيرَانِ.", "Das sind zwei große Häuser.", true, { arabic: "ضَعْ عَلَامَةَ (✓) أَمَامَ الْجُمْلَةِ الصَّحِيحَةِ مِنْ مُبْتَدَأٍ وَخَبَرٍ:", german: "Setze ✓ vor den richtigen Satz aus Subjekt und Prädikat:" }),
  tick("tk2", "السَّيَّارَةُ سَرِيعَةٌ.", "Das Auto ist schnell.", true),
  tick("tk3", "رَجُلٌ طَوِيلٌ.", "ein großer Mann", false),
  tick("tk4", "الْكَنِيسَةُ الْقَدِيمَةُ.", "die alte Kirche", false),
  tick("tk5", "هَاتَانِ سَيِّدَتَانِ سَمِينَتَانِ.", "Das sind zwei dicke Damen.", true),
  tick("tk6", "الْكُمْبْيُوتَرُ بَطِيءٌ.", "Der Computer ist langsam.", true),
  tick("tk7", "نَافِذَتِي وَاسِعَةٌ.", "Mein Fenster ist breit.", true),
  tick("tk8", "كِتَابُهَا الْجَدِيدُ.", "ihr neues Buch", false),
  tick("tk9", "مِئْذَنَةٌ عَالِيَةٌ.", "ein hohes Minarett", false),
  tick("tk10", "زَوْجُهَا رَفِيعٌ جِدًّا.", "Ihr Mann ist sehr dünn.", true),
];

// ------------------------------------------------------------------ p. 41 · تدريب ٢: "صل لتكون جملة اسمية من مبتدأ وخبر"
// (no key in the book: the pairs are the ones that agree in gender and number; where two fit, both are accepted)
const CONNECT: MatchContent = {
  promptTitle: "Das Subjekt (الْمُبْتَدَأُ)",
  optionTitle: "Das Prädikat (الْخَبَرُ)",
  rtl: true,
  prompts: [
    { id: "m0", arabic: "هَذَانِ الشَّارِعَانِ", answer: "x7", example: true, result: { arabic: "هَذَانِ الشَّارِعَانِ عَرِيضَانِ.", german: "Diese beiden Straßen sind breit." } },
    { id: "m1", arabic: "الْقَلَمُ", answer: "x4", accept: ["x5"] },
    { id: "m2", arabic: "الْآثَارُ", answer: "x2", accept: ["x9"] },
    { id: "m3", arabic: "سَيَّارَتُهُ", answer: "x9", accept: ["x2"] },
    { id: "m4", arabic: "هَذَا الْمَتْحَفُ", answer: "x3", result: { arabic: "هَذَا الْمَتْحَفُ ضَخْمٌ.", german: "Dieses Museum ist riesig." } },
    { id: "m5", arabic: "هَاتَانِ الْحُجْرَتَانِ", answer: "x8", result: { arabic: "هَاتَانِ الْحُجْرَتَانِ نَظِيفَتَانِ.", german: "Diese beiden Zimmer sind sauber." } },
    { id: "m6", arabic: "اللُّغَةُ الْعَرَبِيَّةُ", answer: "x1", result: { arabic: "اللُّغَةُ الْعَرَبِيَّةُ صَعْبَةٌ.", german: "Die arabische Sprache ist schwer." } },
    { id: "m7", arabic: "الْقِطَارُ", answer: "x6", result: { arabic: "الْقِطَارُ سَرِيعٌ.", german: "Der Zug ist schnell." } },
    { id: "m8", arabic: "مُصْطَفَى", answer: "x5", accept: ["x4"] },
    { id: "m9", arabic: "أُمِّي", answer: "x0", result: { arabic: "أُمِّي شَقْرَاءُ.", german: "Meine Mutter ist blond." } },
  ],
  options: [
    { id: "x0", label: "أ", arabic: "شَقْرَاءُ" },
    { id: "x1", label: "ب", arabic: "صَعْبَةٌ" },
    { id: "x2", label: "ت", arabic: "بَعِيدَةٌ" },
    { id: "x3", label: "ث", arabic: "ضَخْمٌ" },
    { id: "x4", label: "ج", arabic: "أَحْمَرُ" },
    { id: "x5", label: "ح", arabic: "أَسْمَرُ" },
    { id: "x6", label: "خ", arabic: "سَرِيعٌ" },
    { id: "x7", label: "د", arabic: "عَرِيضَانِ" },
    { id: "x8", label: "ذ", arabic: "نَظِيفَتَانِ" },
    { id: "x9", label: "ر", arabic: "قَدِيمَةٌ" },
  ],
};

// ------------------------------------------------------------------ p. 41 · تدريب ٣: "اكتب ضميرا أو اسما مناسبا" (typed; every right pronoun and noun is listed, the vowel signs do not count)
/** A sentence that starts with the gap: the right answers (the first one is shown as the model) and a German hint for a wrong one. */
const subj = (id: string, number: string, rest: string, accept: string[], hint: string): FreeGapItem => ({
  id,
  number,
  parts: [null, ` ${rest}`],
  gaps: [{ model: accept[0]!, accept, hint }],
});
const PRONOUN_ITEMS: FreeGapItem[] = [
  subj("pr1", "١", "مُجْتَهِدَانِ.", ["هُمَا", "هَذَانِ", "أَنْتُمَا", "الرَّجُلَانِ", "الطَّالِبَانِ", "الْوَلَدَانِ"], "Das Prädikat مُجْتَهِدَانِ steht im Dual (männlich) – das Subjekt muss dazu passen."),
  subj("pr2", "٢", "جَمِيلَاتٌ.", ["هُنَّ", "هَؤُلَاءِ", "هَذِهِ", "أَنْتُنَّ", "الْبَنَاتُ", "الطَّالِبَاتُ"], "جَمِيلَاتٌ ist ein weiblicher Plural – das Subjekt muss dazu passen."),
  subj("pr3", "٣", "نَظِيفَاتٌ.", ["هُنَّ", "هَؤُلَاءِ", "هَذِهِ", "أَنْتُنَّ", "الْبَنَاتُ", "الْحُجْرَاتُ"], "نَظِيفَاتٌ ist ein weiblicher Plural – das Subjekt muss dazu passen."),
  subj("pr4", "٤", "صَغِيرٌ.", ["هُوَ", "هَذَا", "أَنْتَ", "أَنَا", "الْوَلَدُ", "الْبَيْتُ", "الْكَلْبُ"], "صَغِيرٌ ist männlich, Einzahl – das Subjekt muss dazu passen."),
  subj("pr5", "٥", "كَبِيرَتَانِ.", ["هُمَا", "هَاتَانِ", "أَنْتُمَا", "الْبِنْتَانِ", "الْحُجْرَتَانِ", "السَّيَّارَتَانِ"], "كَبِيرَتَانِ steht im Dual (weiblich) – das Subjekt muss dazu passen."),
  subj("pr6", "٦", "مُجْتَهِدُونَ.", ["هُمْ", "هَؤُلَاءِ", "أَنْتُمْ", "نَحْنُ", "الرِّجَالُ", "الطُّلَّابُ", "الْمُهَنْدِسُونَ"], "مُجْتَهِدُونَ ist ein männlicher Plural – das Subjekt muss dazu passen."),
  subj("pr7", "٧", "مُضِيءٌ.", ["هُوَ", "هَذَا", "الْبَيْتُ", "الْمَكْتَبُ", "الْمَنْزِلُ"], "مُضِيءٌ ist männlich, Einzahl – das Subjekt muss dazu passen."),
  subj("pr8", "٨", "أُرْدُنِّيٌّ.", ["هُوَ", "هَذَا", "أَنَا", "أَنْتَ", "سَامِي", "مُحَمَّدٌ", "الرَّجُلُ", "الطَّالِبُ"], "أُرْدُنِّيٌّ ist männlich, Einzahl – das Subjekt muss dazu passen."),
  subj("pr9", "٩", "سُورِيَّاتٌ.", ["هُنَّ", "هَؤُلَاءِ", "أَنْتُنَّ", "نَحْنُ", "الْبَنَاتُ", "الطَّالِبَاتُ", "الْمُدَرِّسَاتُ"], "سُورِيَّاتٌ ist ein weiblicher Plural (Frauen) – das Subjekt muss dazu passen."),
  subj("pr10", "١٠", "فَقِيرَةٌ.", ["هِيَ", "هَذِهِ", "أَنْتِ", "أَنَا", "الْمَرْأَةُ", "الْبِنْتُ", "أُمِّي", "زَيْنَب"], "فَقِيرَةٌ ist weiblich, Einzahl – das Subjekt muss dazu passen."),
];

// ------------------------------------------------------------------ p. 42 · تدريب ٤: "أجب على الأسئلة" (the first answer is the book's example)
const neg = (id: string, arabic: string, german: string, right: string, wrong: [string, string], note: string): QuizItem => {
  const options = sorted([right, ...wrong]);
  return { id, arabic, german, note, questions: [{ prompt: "Die Antwort", options, answer: options.indexOf(right) }] };
};
const ANSWERS: QuizItem[] = [
  neg("an2", "هَلْ هَذَانِ كِتَابَانِ قَدِيمَانِ؟ (جَدِيدٌ)", "Sind das zwei alte Bücher? – Verneine und nimm das Gegenteil: neu.", "لَا، هَذَانِ لَيْسَا كِتَابَيْنِ قَدِيمَيْنِ. هَذَانِ كِتَابَانِ جَدِيدَانِ.", ["لَا، هَذَانِ لَيْسَ كِتَابَيْنِ قَدِيمَيْنِ. هَذَانِ كِتَابَانِ جَدِيدَانِ.", "لَا، هَذَانِ لَيْسَا كِتَابَانِ قَدِيمَانِ. هَذَانِ كِتَابَانِ جَدِيدَانِ."], "Dual: لَيْسَا und danach der Akkusativ des Duals (كِتَابَيْنِ قَدِيمَيْنِ, Endung ـَيْنِ). Dann kommt der Satz mit dem Gegenteil."),
  neg("an3", "هَلْ هَذَا دَرْسٌ صَعْبٌ؟ (سَهْلٌ)", "Ist das eine schwere Lektion? – Verneine und nimm das Gegenteil: leicht.", "لَا، هَذَا لَيْسَ دَرْسًا صَعْبًا. هَذَا دَرْسٌ سَهْلٌ.", ["لَا، هَذَا لَيْسَ دَرْسٌ صَعْبٌ. هَذَا دَرْسٌ سَهْلٌ.", "لَا، هَذَا لَيْسَتْ دَرْسًا صَعْبًا. هَذَا دَرْسٌ سَهْلٌ."], "Nach لَيْسَ steht der Akkusativ: دَرْسًا صَعْبًا (Endung ـًا). Dann der Satz mit dem Gegenteil."),
  neg("an4", "هَلْ هَذِهِ سَيِّدَةٌ شَقْرَاءُ؟ (سَمْرَاءُ)", "Ist das eine blonde Dame? – Verneine und nimm das Gegenteil: braunhaarig.", "لَا، هَذِهِ لَيْسَتْ سَيِّدَةً شَقْرَاءَ. هَذِهِ سَيِّدَةٌ سَمْرَاءُ.", ["لَا، هَذِهِ لَيْسَ سَيِّدَةً شَقْرَاءَ. هَذِهِ سَيِّدَةٌ سَمْرَاءُ.", "لَا، هَذِهِ لَيْسَتْ سَيِّدَةٌ شَقْرَاءُ. هَذِهِ سَيِّدَةٌ سَمْرَاءُ."], "Feminin: لَيْسَتْ + Akkusativ (سَيِّدَةً شَقْرَاءَ). Dann der Satz mit dem Gegenteil."),
];

// ------------------------------------------------------------------ p. 42 · تدريب ٥ ٦ (free: the book gives no key)
const PREDICATES: FreeGapItem[] = [
  { id: "pd1", number: "١", parts: ["غُرْفَتُهُمْ", null, "."], gaps: [{ model: "كَبِيرَةٌ", agrees: "f" }] },
  { id: "pd2", number: "٢", parts: ["الْبُلُوزَتَانِ", null, "."], gaps: [{ model: "جَمِيلَتَانِ" }] },
  { id: "pd3", number: "٣", parts: ["سَيَّارَةُ جَدِّي", null, "."], gaps: [{ model: "قَدِيمَةٌ", agrees: "f" }] },
  { id: "pd4", number: "٤", parts: ["زَوْجَتُهُ", null, "."], gaps: [{ model: "لَطِيفَةٌ", agrees: "f" }] },
  { id: "pd5", number: "٥", parts: ["الْمَلْعَبَانِ", null, "."], gaps: [{ model: "وَاسِعَانِ" }] },
  { id: "pd6", number: "٦", parts: ["فَصْلُنَا", null, "."], gaps: [{ model: "نَظِيفٌ", agrees: "m" }] },
  { id: "pd7", number: "٧", parts: ["أَبِي", null, "."], gaps: [{ model: "طَوِيلٌ" }] },
  { id: "pd8", number: "٨", parts: ["الطَّائِرَةُ", null, "."], gaps: [{ model: "سَرِيعَةٌ", agrees: "f" }] },
];
const SUBJECTS: FreeGapItem[] = [
  { id: "sb1", number: "١", parts: [null, "لَيْسَ عِنْدَهُمْ بَيْتٌ كَبِيرٌ."], gaps: [{ model: "هُمْ" }] },
  { id: "sb2", number: "٢", parts: [null, "لَهُ ابْنَانِ كَبِيرَانِ."], gaps: [{ model: "هُوَ" }] },
  { id: "sb3", number: "٣", parts: [null, "جَمِيلَتَانِ جِدًّا."], gaps: [{ model: "هَاتَانِ" }] },
  { id: "sb4", number: "٤", parts: [null, "ضَخْمٌ وَمُرْتَفِعٌ جِدًّا."], gaps: [{ model: "هَذَا الْمَتْحَفُ" }] },
  { id: "sb5", number: "٥", parts: [null, "كَبِيرَةٌ وَثَقِيلَةٌ."], gaps: [{ model: "هَذِهِ الْحَقِيبَةُ" }] },
  { id: "sb6", number: "٦", parts: [null, "أَسْمَرُ."], gaps: [{ model: "مُصْطَفَى" }] },
  { id: "sb7", number: "٧", parts: [null, "سَمِينٌ."], gaps: [{ model: "هُوَ" }] },
  { id: "sb8", number: "٨", parts: [null, "بَعِيدَةٌ."], gaps: [{ model: "الْمَدْرَسَةُ" }] },
  { id: "sb9", number: "٩", parts: [null, "ضَيِّقٌ."], gaps: [{ model: "هَذَا الشَّارِعُ" }] },
  { id: "sb10", number: "١٠", parts: [null, "لَيْسَ عِنْدَهَا حَدِيقَةٌ."], gaps: [{ model: "هِيَ" }] },
];

// ------------------------------------------------------------------ p. 43–44 · الملكية: عِنْدَ / لِـ
const OWN_NOTE = "بَاقِي الْجُمْلَةِ: سَيَّارَةٌ · بَيْتٌ · أَوْلَادٌ · أَصْدِقَاءُ";
const OWN_COLUMNS = [
  { arabic: "الضَّمِيرُ", german: "Pronomen" },
  { arabic: "عِنْدَ (لِلْأَشْيَاءِ)", german: "عِنْدَ – für Dinge" },
  { arabic: "لِـ (لِلْأَشْخَاصِ)", german: "لِـ – für Personen" },
];
const OWN_ROWS_1: Array<[string, string, string, string]> = [
  ["أَنَا", "ich", "عِنْدِي", "لِي"],
  ["نَحْنُ", "wir", "عِنْدَنَا", "لَنَا"],
  ["أَنْتَ", "du (m)", "عِنْدَكَ", "لَكَ"],
  ["أَنْتِ", "du (f)", "عِنْدَكِ", "لَكِ"],
  ["أَنْتُمَا", "ihr beide (m)", "عِنْدَكُمَا", "لَكُمَا"],
  ["أَنْتُمَا", "ihr beide (f)", "عِنْدَكُمَا", "لَكُمَا"],
  ["أَنْتُمْ", "ihr (m)", "عِنْدَكُمْ", "لَكُمْ"],
  ["أَنْتُنَّ", "ihr (f)", "عِنْدَكُنَّ", "لَكُنَّ"],
];
const OWN_ROWS_2: Array<[string, string, string, string]> = [
  ["هُوَ", "er", "عِنْدَهُ", "لَهُ"],
  ["هِيَ", "sie", "عِنْدَهَا", "لَهَا"],
  ["هُمَا", "sie beide (m)", "عِنْدَهُمَا", "لَهُمَا"],
  ["هُمَا", "sie beide (f)", "عِنْدَهُمَا", "لَهُمَا"],
  ["هُمْ", "sie (m)", "عِنْدَهُمْ", "لَهُمْ"],
  ["هُنَّ", "sie (f)", "عِنْدَهُنَّ", "لَهُنَّ"],
];
const RULE_OWN: TableBlock[] = [
  {
    id: "own-1",
    titleArabic: "أَوَّلًا: أ – لِلتَّعْبِيرِ عَنِ الْمِلْكِيَّةِ لِلْأَشْخَاصِ أَوْ لِلْأَشْيَاءِ فِي مُعْظَمِ الْحَالَاتِ (٢٠)",
    title: "Besitz ausdrücken (1)",
    columns: OWN_COLUMNS,
    rows: OWN_ROWS_1.map(([pronoun, german, at, to]) => [cell(pronoun, german), cell(at), cell(to)]),
    note: OWN_NOTE,
  },
  {
    id: "own-2",
    titleArabic: "الْمِلْكِيَّةُ (٢١)",
    title: "Besitz ausdrücken (2)",
    columns: OWN_COLUMNS,
    rows: OWN_ROWS_2.map(([pronoun, german, at, to]) => [cell(pronoun, german), cell(at), cell(to)]),
    note: OWN_NOTE,
  },
];
const OWN_NEG_COLUMNS = [OWN_COLUMNS[0]!, { arabic: "النَّفْيُ", german: "Verneinung" }, OWN_COLUMNS[1]!, OWN_COLUMNS[2]!];
const RULE_OWN_NEG: TableBlock[] = [
  {
    id: "own-neg-1",
    titleArabic: "ثَانِيًا: نَفْيُ الْمِلْكِيَّةِ",
    title: "Die Verneinung des Besitzes (1)",
    columns: OWN_NEG_COLUMNS,
    rows: OWN_ROWS_1.map(([pronoun, german, at, to], n) => [cell(pronoun, german), n === 0 ? cell("لَيْسَ") : label("لَيْسَ"), cell(at), cell(to)]),
    note: OWN_NOTE,
  },
  {
    id: "own-neg-2",
    titleArabic: "نَفْيُ الْمِلْكِيَّةِ (٢)",
    title: "Die Verneinung des Besitzes (2)",
    columns: OWN_NEG_COLUMNS,
    rows: OWN_ROWS_2.map(([pronoun, german, at, to]) => [cell(pronoun, german), label("لَيْسَ"), cell(at), cell(to)]),
    note: OWN_NOTE,
  },
];

// ------------------------------------------------------------------ p. 45 · تدريب ٧: "اكتب ضمير ملكية مناسب"
/** The wrong options of a possessive-pronoun gap: the book's pronouns that differ in person. */
const pick = (right: string, wrong: string[]) => g([right], wrong.filter((w) => w !== right));
const OWNER_ITEMS: ClozeItem[] = [
  one("ow1", "١", ["أَنْتَ لـ", pick("كَ", ["كِ", "هُ", "هَا", "ي"]), " صَدِيقٌ إِنْجِلِيزِيٌّ."], "Die Endung zu أَنْتَ (du, m) steht in der Tabelle."),
  one("ow2", "٢", ["هُمَا عِنْدَ", pick("هُمَا", ["هُمْ", "هُنَّ", "هُ", "كُمَا"]), " بَيْتٌ جَمِيلٌ عَلَى الشَّاطِئِ."], "Die Endung zu هُمَا (sie beide)."),
  one("ow3", "٣", ["نَحْنُ عِنْدَ", pick("نَا", ["ي", "كُمْ", "هُمْ", "هَا"]), " سَيَّارَةٌ جَدِيدَةٌ."], "Die Endung zu نَحْنُ (wir)."),
  one("ow4", "٤", ["هُمْ لـ", pick("هُمْ", ["هُمَا", "هُنَّ", "كُمْ", "هُ"]), " أَوْلَادٌ فِي الْجَامِعَةِ."], "Die Endung zu هُمْ (sie, m)."),
  one("ow5", "٥", ["هَلْ أَنْتُنَّ لـ", pick("كُنَّ", ["كُمْ", "كُمَا", "هُنَّ", "كَ"]), " فَصْلٌ وَاحِدٌ؟"], "Die Endung zu أَنْتُنَّ (ihr, f)."),
  one("ow6", "٦", ["هُمَا لَيْسَ عِنْدَ", pick("هُمَا", ["هُمْ", "هُنَّ", "هَا", "كُمَا"]), " كُمْبْيُوتَرٌ."], "Die Endung zu هُمَا (sie beide) – nach لَيْسَ ändert sie sich nicht."),
  one("ow7", "٧", ["هُنَّ لَيْسَ عِنْدَ", pick("هُنَّ", ["هُمْ", "هُمَا", "هَا", "كُنَّ"]), " سَخَّانٌ قَدِيمٌ."], "Die Endung zu هُنَّ (sie, f)."),
  one("ow8", "٨", ["هَلْ أَنْتُمْ لَيْسَ عِنْدَ", pick("كُمْ", ["كُنَّ", "كُمَا", "هُمْ", "نَا"]), " امْتِحَانٌ الْآنَ؟"], "Die Endung zu أَنْتُمْ (ihr, m)."),
];

// ------------------------------------------------------------------ p. 45 · تدريب ٨: "اكتب الضمير الصحيح ثم أكمل الجمل بكلمات مناسبة"
const OWNERS_FREE: FreeGapItem[] = [
  { id: "of1", number: "١", parts: ["نَبِيل (عِنْدَ)", null, "."], gaps: [{ model: "عِنْدَهُ سَيَّارَةٌ جَدِيدَةٌ", begins: ["عِنْدَهُ"], wide: true }] },
  { id: "of2", number: "٢", parts: ["أَنْتُمَا لَيْسَ (لِـ)", null, "."], gaps: [{ model: "لَكُمَا أَوْلَادٌ", begins: ["لَكُمَا"], wide: true }] },
  { id: "of3", number: "٣", parts: ["هِيَ لَيْسَ (عِنْدَ)", null, "."], gaps: [{ model: "عِنْدَهَا كُمْبْيُوتَرٌ", begins: ["عِنْدَهَا"], wide: true }] },
  { id: "of4", number: "٤", parts: ["هَلْ أَنْتَ (عِنْدَ)", null, "؟"], gaps: [{ model: "عِنْدَكَ بَيْتٌ كَبِيرٌ", begins: ["عِنْدَكَ"], wide: true }] },
  { id: "of5", number: "٥", parts: ["أَنَا لَيْسَ (لِـ)", null, "."], gaps: [{ model: "لِي أَخٌ", begins: ["لِي"], wide: true }] },
  { id: "of6", number: "٦", parts: ["نَحْنُ (عِنْدَ)", null, "."], gaps: [{ model: "عِنْدَنَا بَيْتٌ جَمِيلٌ", begins: ["عِنْدَنَا"], wide: true }] },
];

// ------------------------------------------------------------------ p. 46 · تدريب ٩: "رتّب حوار زينب" (the book prints Zainab's answers jumbled; no key – the right order is the CD's)
// All six answers of Zainab as the book prints them; the fourth is already complete there (it stays in place).
const ZAINAB_ORDER: Array<{ n: string; words: string[]; solutions: number[][]; given?: boolean }> = [
  { n: "١", words: ["مُعَلِّمَتِي الْمُفَضَّلَةِ", "هَذِهِ صُورَةُ"], solutions: [[1, 0]] },
  { n: "٢", words: ["لَوْنُ فُسْتَانِهَا", "نَعَمْ هَذَا", "فُسْتَانٌ طَوِيلٌ وَنَاعِمٌ", "هِيَ لَهَا"], solutions: [[1, 0, 3, 2]] },
  { n: "٣", words: ["وَأَحْيَانًا أَخْضَرُ", "الْعَيْنَانِ لَهُمَا لَوْنٌ أَزْرَقُ"], solutions: [[1, 0]] },
  { n: "٤", words: ["وَلَهَا صَوْتٌ جَمِيلٌ أَيْضًا يَا مَدْحَت"], solutions: [[0]], given: true },
  { n: "٥", words: ["وَلَكِنْ بَيْتُهَا لَيْسَ كَبِيرًا", "نَعَمْ", "هِيَ عِنْدَهَا بَيْتٌ جَمِيلٌ"], solutions: [[1, 2, 0]] },
  { n: "٦", words: ["هِيَ عِنْدَهَا", "نَعَمْ", "سَيَّارَتَانِ غَالِيَتَانِ وَكَبِيرَتَانِ"], solutions: [[1, 0, 2]] },
];

const madhatZainab: Dialogue = {
  id: "a2-2-madhat-zainab",
  intro: "Madhat fragt Zainab nach dem Bild ihrer Lieblingslehrerin: nach Kleid, Augen, Gesicht, Haus und Auto.",
  scene: { src: `${IMG}/scenes/zainab-madhat.webp`, alt: "Zainab und Madhat vor dem Foto einer Lehrerin" },
  speakers: [sp("madhat", "Madhat", "male-1", "Madhat, ein junger Mann"), sp("zainab", "Zainab", "female-1", "Zainab, eine junge Frau")],
  lines: [
    dl("a2-2-d1-1", "madhat", "صُورَةُ مَنْ هَذِهِ يَا زَيْنَب؟", "Wessen Bild ist das, Zainab?"),
    dl("a2-2-d1-2", "zainab", "هَذِهِ صُورَةُ مُعَلِّمَتِي الْمُفَضَّلَةِ.", "Das ist ein Bild meiner Lieblingslehrerin."),
    dl("a2-2-d1-3", "madhat", "هَلْ هَذَا لَوْنُ فُسْتَانِهَا؟ هَلْ فُسْتَانُهَا أَحْمَرُ؟", "Ist das die Farbe ihres Kleides? Ist ihr Kleid rot?"),
    dl("a2-2-d1-4", "zainab", "نَعَمْ، هَذَا لَوْنُ فُسْتَانِهَا، هِيَ لَهَا فُسْتَانٌ طَوِيلٌ وَنَاعِمٌ.", "Ja, das ist die Farbe ihres Kleides; sie hat ein langes, weiches Kleid."),
    dl("a2-2-d1-5", "madhat", "إِمْ، وَمَا لَوْنُ الْعَيْنَيْنِ؟", "Hm … und welche Farbe haben die Augen?"),
    dl("a2-2-d1-6", "zainab", "الْعَيْنَانِ لَهُمَا لَوْنٌ أَزْرَقُ، وَأَحْيَانًا أَخْضَرُ.", "Die Augen sind blau, manchmal grün."),
    dl("a2-2-d1-7", "madhat", "أَزْرَقُ أَوْ أَخْضَرُ! إِمْ، فِعْلًا يَا زَيْنَب، وَجْهُهَا جَمِيلٌ. أَنْفُهَا صَغِيرٌ وَفَمُهَا وَرْدِيٌّ.", "Blau oder grün! Hm … wirklich, Zainab, ihr Gesicht ist schön. Ihre Nase ist klein und ihr Mund rosa."),
    dl("a2-2-d1-8", "zainab", "وَلَهَا صَوْتٌ جَمِيلٌ أَيْضًا يَا مَدْحَت.", "Und sie hat auch eine schöne Stimme, Madhat."),
    dl("a2-2-d1-9", "madhat", "وَهَلْ عِنْدَهَا بَيْتٌ جَمِيلٌ أَوْ سَيَّارَةٌ غَالِيَةٌ؟", "Und hat sie ein schönes Haus oder ein teures Auto?"),
    dl("a2-2-d1-10", "zainab", "نَعَمْ، هِيَ عِنْدَهَا بَيْتٌ جَمِيلٌ، وَلَكِنَّ بَيْتَهَا لَيْسَ كَبِيرًا.", "Ja, sie hat ein schönes Haus, aber ihr Haus ist nicht groß."),
    dl("a2-2-d1-11", "madhat", "وَسَيَّارَتُهَا؟ هَلْ عِنْدَهَا سَيَّارَةٌ كَبِيرَةٌ وَغَالِيَةٌ؟", "Und ihr Auto? Hat sie ein großes, teures Auto?"),
    dl("a2-2-d1-12", "zainab", "نَعَمْ، هِيَ عِنْدَهَا سَيَّارَتَانِ غَالِيَتَانِ وَكَبِيرَتَانِ.", "Ja, sie hat zwei teure, große Autos."),
  ],
};

// p. 47 · "2 أجب على الأسئلة" – the questions of the book, about the dialogue as it is told here (the teacher, her dress)
const ZAINAB_QUESTIONS: QuizItem[] = [
  {
    id: "zq0",
    image: { src: `${IMG}/scenes/zainab-madhat.webp`, alt: "Zainab und Madhat vor dem Foto einer Lehrerin", wide: true },
    note: "Madhat fragt, ob ihr Kleid rot (أَحْمَرُ) ist – Zainab antwortet نَعَمْ und: لَهَا فُسْتَانٌ طَوِيلٌ وَنَاعِمٌ.",
    section: { arabic: "أَجِبْ عَلَى الْأَسْئِلَةِ:", german: "Beantworte die Fragen zum Dialog:" },
    arabic: "هَلِ الْمُعَلِّمَةُ لَهَا فُسْتَانٌ أَصْفَرُ؟",
    german: "Hat die Lehrerin ein gelbes Kleid?",
    questions: [mc("Antwort", "لَا، لَهَا فُسْتَانٌ أَحْمَرُ طَوِيلٌ وَنَاعِمٌ", ["نَعَمْ، لَهَا فُسْتَانٌ أَصْفَرُ", "لَا، لَهَا فُسْتَانٌ أَسْوَدُ قَصِيرٌ"])],
  },
  { id: "zq1", note: "Zainab: الْعَيْنَانِ لَهُمَا لَوْنٌ أَزْرَقُ، وَأَحْيَانًا أَخْضَرُ.", arabic: "مَا لَوْنُ عَيْنَيْهَا؟", german: "Welche Farbe haben ihre Augen?", questions: [mc("Antwort", "أَزْرَقُ وَأَحْيَانًا أَخْضَرُ", ["أَسْوَدُ", "أَحْمَرُ"])] },
  { id: "zq2", note: "Madhat: أَنْفُهَا صَغِيرٌ وَفَمُهَا وَرْدِيٌّ.", arabic: "مَا شَكْلُ أَنْفِهَا؟ وَمَا لَوْنُ فَمِهَا؟", german: "Wie ist ihre Nase? Welche Farbe hat ihr Mund?", questions: [mc("Antwort", "أَنْفُهَا صَغِيرٌ وَفَمُهَا وَرْدِيٌّ", ["أَنْفُهَا كَبِيرٌ وَفَمُهَا أَحْمَرُ", "أَنْفُهَا طَوِيلٌ وَفَمُهَا أَبْيَضُ"])] },
  { id: "zq3", note: "Zainab: هِيَ عِنْدَهَا سَيَّارَتَانِ غَالِيَتَانِ وَكَبِيرَتَانِ.", arabic: "هَلِ الْمُعَلِّمَةُ عِنْدَهَا سَيَّارَةٌ صَغِيرَةٌ؟", german: "Hat die Lehrerin ein kleines Auto?", questions: [mc("Antwort", "لَا، عِنْدَهَا سَيَّارَتَانِ غَالِيَتَانِ وَكَبِيرَتَانِ", ["نَعَمْ، سَيَّارَتُهَا صَغِيرَةٌ", "لَا، لَيْسَ عِنْدَهَا سَيَّارَةٌ"])] },
  { id: "zq4", note: "Zainab: هِيَ عِنْدَهَا بَيْتٌ جَمِيلٌ، وَلَكِنَّ بَيْتَهَا لَيْسَ كَبِيرًا.", arabic: "هَلْ بَيْتُ الْمُعَلِّمَةِ كَبِيرٌ؟", german: "Ist das Haus der Lehrerin groß?", questions: [mc("Antwort", "لَا، بَيْتُهَا جَمِيلٌ وَلَيْسَ كَبِيرًا", ["نَعَمْ، بَيْتُهَا كَبِيرٌ وَجَمِيلٌ", "لَا، لَيْسَ عِنْدَهَا بَيْتٌ"])] },
  { id: "zq5", note: "Zainab: وَلَهَا صَوْتٌ جَمِيلٌ أَيْضًا يَا مَدْحَت.", arabic: "هَلْ صَوْتُ الْمُعَلِّمَةِ جَمِيلٌ؟", german: "Ist die Stimme der Lehrerin schön?", questions: [mc("Antwort", "نَعَمْ، لَهَا صَوْتٌ جَمِيلٌ", ["لَا، صَوْتُهَا لَيْسَ جَمِيلًا", "لَا، لَيْسَ لَهَا صَوْتٌ"])] },
];

// ------------------------------------------------------------------ p. 49 · النص: عمي المهندس سامي
const SAMI_TEXT: PhraseItem[] = [
  ph("a2-2-s-1", "عَمِّي سَامِي مُهَنْدِسٌ.", "Mein Onkel Sami ist Ingenieur."),
  ph("a2-2-s-2", "بَيْتُ عَمِّي سَامِي كَبِيرٌ وَوَاسِعٌ.", "Das Haus meines Onkels Sami ist groß und geräumig."),
  ph("a2-2-s-3", "فِي الْبَيْتِ سِتُّ حُجُرَاتٍ.", "Im Haus gibt es sechs Zimmer."),
  ph("a2-2-s-4", "حُجْرَةُ النَّوْمِ الرَّئِيسِيَّةُ لَوْنُهَا أَبْيَضُ وَفِيهَا حَمَّامٌ خَاصٌّ.", "Das Hauptschlafzimmer ist weiß und hat ein eigenes Bad."),
  ph("a2-2-s-5", "نَادِر ابْنُهُ الْكَبِيرُ.", "Nader ist sein älterer Sohn."),
  ph("a2-2-s-6", "هَذِهِ حُجْرَةُ ابْنِ عَمِّي نَادِر، لَوْنُهَا أَخْضَرُ وَفِيهَا مَكْتَبَةٌ كَبِيرَةٌ وَلَكِنْ لَيْسَ بِهَا تِلِيفِزْيُون.", "Das ist das Zimmer meines Cousins Nader; es ist grün und hat ein großes Bücherregal, aber keinen Fernseher."),
  ph("a2-2-s-7", "إِيهَاب ابْنُ عَمِّي الثَّانِي حُجْرَتُهُ فِيهَا تِلِيفِزْيُون كَبِيرٌ وَأَلْعَابٌ إِلِكْتْرُونِيَّةٌ كَثِيرَةٌ وَلَوْنُهَا أَزْرَقُ.", "Ihab, der zweite Sohn meines Onkels: In seinem Zimmer steht ein großer Fernseher, es gibt viele elektronische Spiele und es ist blau."),
  ph("a2-2-s-8", "حُجْرَةُ سَلْوَى ابْنَةِ عَمِّي لَيْسَتْ كَبِيرَةً.", "Das Zimmer meiner Cousine Salwa ist nicht groß."),
  ph("a2-2-s-9", "لَوْنُهَا وَرْدِيٌّ وَلَيْسَ فِيهَا تِلِيفِزْيُون وَلَكِنْ بِهَا تَسْرِيحَةٌ وَمِرْآةٌ كَبِيرَةٌ.", "Es ist rosa, hat keinen Fernseher, aber eine Frisierkommode und einen großen Spiegel."),
  ph("a2-2-s-10", "وَفِيهَا أَيْضًا عَرَائِسُ كَثِيرَةٌ وَبَيْتٌ جَمِيلٌ لِلْعَرَائِسِ لَوْنُهُ أَصْفَرُ مَعَ سِتَارَةٍ سَوْدَاءَ.", "Darin gibt es auch viele Puppen und ein schönes Puppenhaus, gelb mit einem schwarzen Vorhang."),
  ph("a2-2-s-11", "حُجُرَاتُ الطَّعَامِ وَالْمَعِيشَةِ حُجُرَاتٌ وَاسِعَةٌ وَمُضِيئَةٌ وَلَطِيفَةٌ.", "Das Esszimmer und das Wohnzimmer sind geräumig, hell und freundlich."),
  ph("a2-2-s-12", "حَوْلَ الْمَنْزِلِ حَدِيقَةٌ جَمِيلَةٌ وَفِيهَا أَشْجَارٌ كَثِيرَةٌ وَزُهُورٌ مُلَوَّنَةٌ.", "Rund um das Haus liegt ein schöner Garten mit vielen Bäumen und bunten Blumen."),
];

// p. 47: "اقرأ النص ثم أجب عن الأسئلة: ١ من سامي؟ ٢ كم حجرة في بيت سامي؟"
const SAMI_QUESTIONS: QuizItem[] = [
  { id: "sq1", arabic: "مَنْ سَامِي؟", german: "Wer ist Sami?", note: "Im Text: عَمِّي سَامِي مُهَنْدِسٌ.", questions: [mc("Antwort", "عَمِّي، هُوَ مُهَنْدِسٌ", ["أَبِي، هُوَ طَبِيبٌ", "صَدِيقِي، هُوَ طَالِبٌ"])] },
  { id: "sq2", arabic: "كَمْ حُجْرَةً فِي بَيْتِ سَامِي؟", german: "Wie viele Zimmer hat Samis Haus?", note: "Im Text: فِي الْبَيْتِ سِتُّ حُجُرَاتٍ.", questions: [mc("Antwort", "سِتُّ حُجُرَاتٍ", ["أَرْبَعُ حُجُرَاتٍ", "ثَمَانِي حُجُرَاتٍ"])] },
];

// p. 47 · "اقرأ مرة ثانية ثم اكتب صاحب كل حجرة تحت الصورة" – the six pictures of the book, in its order
const ROOM_OPTIONS = ["حُجْرَةُ الطَّعَامِ", "حُجْرَةُ الْمَعِيشَةِ", "حُجْرَةُ نَادِر", "حُجْرَةُ النَّوْمِ الرَّئِيسِيَّةُ", "حُجْرَةُ سَلْوَى", "حُجْرَةُ إِيهَاب"];
const roomItem = (id: string, file: string, right: string, alt: string, note: string, section?: QuizItem["section"]): QuizItem => ({
  id,
  note,
  ...(section ? { section } : {}),
  arabic: "لِمَنْ هَذِهِ الْحُجْرَةُ؟",
  german: "Welches Zimmer ist das – und wem gehört es?",
  image: { src: `${IMG}/scenes/${file}.webp`, alt, wide: true },
  questions: [mc("Antwort", right, ROOM_OPTIONS.filter((option) => option !== right))],
});
const ROOM_ITEMS: QuizItem[] = [
  roomItem("rm1", "room-dining", "حُجْرَةُ الطَّعَامِ", "Ein Esszimmer mit Tisch, Stühlen und Anrichte", "Im Text: حُجُرَاتُ الطَّعَامِ وَالْمَعِيشَةِ حُجُرَاتٌ وَاسِعَةٌ وَمُضِيئَةٌ وَلَطِيفَةٌ.", { arabic: "اِقْرَأْ مَرَّةً ثَانِيَةً ثُمَّ اكْتُبْ صَاحِبَ كُلِّ حُجْرَةٍ تَحْتَ الصُّورَةِ:", german: "Lies noch einmal und sag, wem jedes Zimmer gehört:" }),
  roomItem("rm2", "room-living", "حُجْرَةُ الْمَعِيشَةِ", "Ein Wohnzimmer mit Sofa, Tischen und einer Obstschale", "Im Text: حُجُرَاتُ الطَّعَامِ وَالْمَعِيشَةِ حُجُرَاتٌ وَاسِعَةٌ وَمُضِيئَةٌ وَلَطِيفَةٌ."),
  roomItem("rm3", "room-nader", "حُجْرَةُ نَادِر", "Ein Zimmer mit Bücherregal und Schreibtisch", "Im Text: حُجْرَةُ ابْنِ عَمِّي نَادِر – فِيهَا مَكْتَبَةٌ كَبِيرَةٌ وَلَكِنْ لَيْسَ بِهَا تِلِيفِزْيُون."),
  roomItem("rm4", "room-main", "حُجْرَةُ النَّوْمِ الرَّئِيسِيَّةُ", "Ein Schlafzimmer mit Bett, Schrank und einer Tür zum Bad", "Im Text: حُجْرَةُ النَّوْمِ الرَّئِيسِيَّةُ – فِيهَا حَمَّامٌ خَاصٌّ."),
  roomItem("rm5", "room-salwa", "حُجْرَةُ سَلْوَى", "Ein Mädchenzimmer mit Frisierkommode, Spiegel und einem Spielzelt mit Kuscheltier", "Im Text: حُجْرَةُ سَلْوَى – بِهَا تَسْرِيحَةٌ وَمِرْآةٌ كَبِيرَةٌ وَعَرَائِسُ كَثِيرَةٌ."),
  roomItem("rm6", "room-ihab", "حُجْرَةُ إِيهَاب", "Ein Zimmer mit Fernseher, Sessel und Schreibtisch", "Im Text: حُجْرَةُ إِيهَاب – فِيهَا تِلِيفِزْيُون كَبِيرٌ وَأَلْعَابٌ إِلِكْتْرُونِيَّةٌ كَثِيرَةٌ."),
];

// p. 48 · ٤–٧ (the book's gaps; the text decides)
const stuff = g;
const ROOM_GAPS: ClozeItem[] = [
  one("rg4", "٤", ["الْحُجْرَةُ الرَّئِيسِيَّةُ بِهَا ", stuff(["حَمَّامٌ خَاصٌّ"], ["تِلِيفِزْيُون كَبِيرٌ", "مَكْتَبَةٌ كَبِيرَةٌ", "مِرْآةٌ كَبِيرَةٌ"]), "."]),
  one("rg5", "٥", ["حُجْرَةُ نَادِر ابْنِ عَمِّي الْكَبِيرِ بِهَا ", stuff(["مَكْتَبَةٌ كَبِيرَةٌ"], ["حَمَّامٌ خَاصٌّ", "مِرْآةٌ كَبِيرَةٌ", "عَرَائِسُ كَثِيرَةٌ"]), " وَلَوْنُهَا ", stuff(["أَخْضَرُ"], ["أَبْيَضُ", "أَزْرَقُ", "وَرْدِيٌّ"]), " وَلَيْسَ بِهَا ", stuff(["تِلِيفِزْيُون"], ["مَكْتَبَةٌ", "حَمَّامٌ", "مِرْآةٌ"]), "."]),
  one("rg6", "٦", ["حُجْرَةُ إِيهَاب ابْنِ عَمِّي الصَّغِيرِ بِهَا ", stuff(["تِلِيفِزْيُون كَبِيرٌ وَأَلْعَابٌ إِلِكْتْرُونِيَّةٌ كَثِيرَةٌ"], ["مَكْتَبَةٌ كَبِيرَةٌ وَحَمَّامٌ خَاصٌّ", "تَسْرِيحَةٌ وَمِرْآةٌ كَبِيرَةٌ"]), " وَلَوْنُهَا ", stuff(["أَزْرَقُ"], ["أَخْضَرُ", "أَبْيَضُ", "وَرْدِيٌّ"]), "."]),
  one("rg7", "٧", ["حُجْرَةُ سَلْوَى ابْنَةِ عَمِّي الصَّغِيرَةِ بِهَا ", stuff(["تَسْرِيحَةٌ", "مِرْآةٌ كَبِيرَةٌ", "عَرَائِسُ كَثِيرَةٌ", "بَيْتٌ جَمِيلٌ لِلْعَرَائِسِ"], ["مَكْتَبَةٌ كَبِيرَةٌ", "حَمَّامٌ خَاصٌّ"]), " وَ", stuff(["تَسْرِيحَةٌ", "مِرْآةٌ كَبِيرَةٌ", "عَرَائِسُ كَثِيرَةٌ", "بَيْتٌ جَمِيلٌ لِلْعَرَائِسِ"], ["مَكْتَبَةٌ كَبِيرَةٌ", "حَمَّامٌ خَاصٌّ"]), " وَلَوْنُهَا ", stuff(["وَرْدِيٌّ"], ["أَصْفَرُ", "أَزْرَقُ", "أَخْضَرُ"]), " وَلَيْسَتْ ", stuff(["كَبِيرَةً"], ["كَبِيرَةٌ", "كَبِيرًا"]), "."]),
];

// p. 48 · ٨: "املأ الجدول بالمطلوب كالمثال" – the kinds of subject, the first row is the book's example
const SUBJECT_KINDS = ["اسْمُ عَلَمٍ (مُفْرَدٌ مُذَكَّرٌ)", "اسْمُ عَلَمٍ (مَعْرِفَةٌ مُؤَنَّثٌ)", "ضَمِيرٌ (مَعْرِفَةٌ)", "اسْمٌ مُعَرَّفٌ بِالـ", "اسْمُ إِشَارَةٍ"];
const SUBJECT_EXAMPLE = ["سَامِي", "مُهَنْدِسٌ", "اسْمٌ مُفْرَدٌ نَكِرَةٌ"];

// ------------------------------------------------------------------ p. 50 · تدريب ١٣: "اختر كلمة من (أ) مع (ب) لتكون عبارات مناسبة"
const PHRASES: MatchContent = {
  promptTitle: "(أ)",
  optionTitle: "(ب)",
  prompts: [
    { id: "ph1", arabic: "شَكْلُهَا", answer: "pb1" },
    { id: "ph2", arabic: "شَعْرُهَا", answer: "pb2" },
    { id: "ph3", arabic: "عَيْنَاهَا", answer: "pb3" },
    { id: "ph4", arabic: "سَيَّارَتُهَا", answer: "pb4" },
    { id: "ph5", arabic: "صَدِيقَتِي", answer: "pb5", accept: ["pb6", "pb7"] },
    { id: "ph6", arabic: "وَالِدُهَا", answer: "pb8" },
    { id: "ph7", arabic: "هِيَ", answer: "pb6", accept: ["pb5", "pb7"] },
    { id: "ph8", arabic: "بَيْتُهَا", answer: "pb9" },
    { id: "ph9", arabic: "مَلَابِسُهَا", answer: "pb7", accept: ["pb3"] },
    { id: "ph10", arabic: "حُجْرَتُهَا", answer: "pb10" },
  ],
  options: [
    { id: "pb1", label: "أ", arabic: "جَمِيلٌ" },
    { id: "pb2", label: "ب", arabic: "أَشْقَرُ وَنَاعِمٌ" },
    { id: "pb3", label: "ت", arabic: "سَوْدَاءُ" },
    { id: "pb4", label: "ث", arabic: "حَمْرَاءُ وَسَرِيعَةٌ" },
    { id: "pb5", label: "ج", arabic: "مُدِيرَةٌ" },
    { id: "pb6", label: "ح", arabic: "طَوِيلَةٌ" },
    { id: "pb7", label: "خ", arabic: "رَاقِيَةٌ وَأَنِيقَةٌ" },
    { id: "pb8", label: "د", arabic: "طَبِيبٌ" },
    { id: "pb9", label: "ذ", arabic: "بَعِيدٌ بِجَانِبِ الْمِينَاءِ" },
    { id: "pb10", label: "ر", arabic: "مُرَتَّبَةٌ وَنَظِيفَةٌ" },
  ],
};
const FRIEND_WORDS = ["شَكْلُهَا", "شَعْرُهَا", "عَيْنَاهَا", "سَيَّارَتُهَا", "صَدِيقَتِي", "وَالِدُهَا", "هِيَ", "بَيْتُهَا", "مَلَابِسُهَا", "حُجْرَتُهَا", "طَبِيبٌ", "رَاقِيَةٌ وَأَنِيقَةٌ", "بَعِيدٌ بِجَانِبِ الْمِينَاءِ", "مُرَتَّبَةٌ وَنَظِيفَةٌ", "طَوِيلَةٌ", "أَشْقَرُ وَنَاعِمٌ", "حَمْرَاءُ وَسَرِيعَةٌ", "مُدِيرَةٌ", "سَوْدَاءُ", "جَمِيلٌ"];

// p. 50 · تدريب ١٤: the questions of the conversation
const TALK = ["مَا شَكْلُ وَالِدِكَ؟ مَا شَكْلُ وَالِدَتِكَ؟", "هَلْ عِنْدَكَ بَيْتٌ فِي الْمَدِينَةِ أَمْ فِي الرِّيفِ؟ مَا وَصْفُ الْبَيْتِ؟", "هَلْ عِنْدَكَ حُجْرَةٌ خَاصَّةٌ؟ مَا وَصْفُ هَذِهِ الْحُجْرَةِ؟", "هَلْ عِنْدَكَ أَخٌ / أُخْتٌ؟ مَا وَصْفُهُ / هَا؟", "هَلْ عِنْدَكَ جَارٌ / جَارَةٌ؟ مَا وَصْفُهُ / هَا؟"];

// ------------------------------------------------------------------ the short checks after the rule tables (only what the tables themselves show)
const Q12: TableQuiz[] = [
  { id: "q121", prompt: "Welches Wort ist in هَذَا مَنْزِلٌ das Prädikat (الْخَبَرُ)?", options: ["هَذَا", "مَنْزِلٌ"], answer: 1 },
  { id: "q122", prompt: "„Das Auto ist rot.“", options: ["السَّيَّارَةَ حَمْرَاءُ", "السَّيَّارَةُ حَمْرَاءُ", "السَّيَّارَةُ حَمْرَاءَ"], answer: 1 },
  { id: "q123", prompt: "„mein Freund“ (Nomen + Pronomen)", options: ["أَنَا صَدِيقٌ", "صَدِيقِي", "صَدِيقٌ أَنَا"], answer: 1 },
  { id: "q124", prompt: "سَيَّارَتُهُ جَدِيدَةٌ – als Prädikat ist das …", options: ["جُمْلَةٌ فِعْلِيَّةٌ", "مُفْرَدٌ", "جُمْلَةٌ اسْمِيَّةٌ"], answer: 2 },
  { id: "q125", prompt: "هِيَ لَا تُحِبُّ الْكُمْبْيُوتَرَ – das Prädikat ist …", options: ["جُمْلَةٌ فِعْلِيَّةٌ", "جُمْلَةٌ اسْمِيَّةٌ", "مُفْرَدٌ"], answer: 0 },
];
const Q3: TableQuiz[] = [
  { id: "q31", prompt: "„Ich bin kein Ägypter.“ (Mann)", options: ["أَنَا لَسْتُ مِصْرِيًّا", "أَنَا لَيْسَ مِصْرِيًّا", "أَنَا لَسْتَ مِصْرِيًّا"], answer: 0 },
  { id: "q32", prompt: "„Sie ist keine Ägypterin.“", options: ["هِيَ لَيْسَ مِصْرِيَّةً", "هِيَ لَيْسَتْ مِصْرِيَّةً", "هِيَ لَسْتِ مِصْرِيَّةً"], answer: 1 },
  { id: "q33", prompt: "„Ihr (Männer) seid keine Ägypter.“", options: ["أَنْتُمْ لَسْتُنَّ مِصْرِيِّينَ", "أَنْتُمْ لَيْسُوا مِصْرِيِّينَ", "أَنْتُمْ لَسْتُمْ مِصْرِيِّينَ"], answer: 2 },
  { id: "q34", prompt: "„Das ist kein Haus.“", options: ["هَذَا لَيْسَ بَيْتٌ", "هَذَا لَيْسَ بَيْتًا", "هَذَا لَيْسَتْ بَيْتًا"], answer: 1 },
  { id: "q35", prompt: "„Du (Frau) bist keine Ägypterin.“", options: ["أَنْتِ لَسْتِ مِصْرِيَّةً", "أَنْتِ لَسْتَ مِصْرِيَّةً", "أَنْتِ لَيْسَتْ مِصْرِيَّةً"], answer: 0 },
];
const Q4: TableQuiz[] = [
  { id: "q41", prompt: "„Das sind zwei Ägypter.“", options: ["هَاتَانِ مِصْرِيَّانِ", "هَؤُلَاءِ مِصْرِيَّانِ", "هَذَانِ مِصْرِيَّانِ"], answer: 2 },
  { id: "q42", prompt: "„Das ist eine Tasche.“", options: ["هَذَا حَقِيبَةٌ", "هَذِهِ حَقِيبَةٌ", "هَاتَانِ حَقِيبَةٌ"], answer: 1 },
  { id: "q43", prompt: "„Das sind zwei Taschen.“", options: ["هَذَانِ حَقِيبَتَانِ", "هَذِهِ حَقِيبَتَانِ", "هَاتَانِ حَقِيبَتَانِ"], answer: 2 },
  { id: "q44", prompt: "„Das sind Ägypterinnen.“", options: ["هَذَانِ مِصْرِيَّاتٌ", "هَؤُلَاءِ مِصْرِيَّاتٌ", "هَاتَانِ مِصْرِيَّاتٌ"], answer: 1 },
  { id: "q45", prompt: "„Das sind Stifte.“ (Dinge)", options: ["هَذِهِ أَقْلَامٌ", "هَؤُلَاءِ أَقْلَامٌ", "هَذَا أَقْلَامٌ"], answer: 0 },
];
const QOWN: TableQuiz[] = [
  { id: "qown1", prompt: "„Ich habe ein Auto.“", options: ["عِنْدِي سَيَّارَةٌ", "عِنْدَنَا سَيَّارَةٌ", "عِنْدَكَ سَيَّارَةٌ"], answer: 0 },
  { id: "qown2", prompt: "„Sie (Frau) hat ein Haus.“", options: ["عِنْدَهُ بَيْتٌ", "عِنْدَهَا بَيْتٌ", "عِنْدَهُمَا بَيْتٌ"], answer: 1 },
  { id: "qown3", prompt: "„Wir haben ein Haus.“", options: ["عِنْدَكُمْ بَيْتٌ", "عِنْدِي بَيْتٌ", "عِنْدَنَا بَيْتٌ"], answer: 2 },
  { id: "qown4", prompt: "„Er hat Kinder.“ (Personen: لِـ)", options: ["لَهُ أَوْلَادٌ", "لَهَا أَوْلَادٌ", "لَهُمْ أَوْلَادٌ"], answer: 0 },
  { id: "qown5", prompt: "„Ihr (Männer) habt Freunde.“ (Personen: لِـ)", options: ["لَكُنَّ أَصْدِقَاءُ", "لَكُمْ أَصْدِقَاءُ", "لَكُمَا أَصْدِقَاءُ"], answer: 1 },
];
const QOWNNEG: TableQuiz[] = [
  { id: "qownneg1", prompt: "„Wir haben kein Haus.“", options: ["لَيْسَ عِنْدَنَا بَيْتٌ", "لَيْسَتْ عِنْدَنَا بَيْتٌ", "لَسْنَا عِنْدَنَا بَيْتٌ"], answer: 0 },
  { id: "qownneg2", prompt: "„Er hat keine Kinder.“ (Personen)", options: ["لَيْسَ لَهُمْ أَوْلَادٌ", "لَيْسَ لَهُ أَوْلَادٌ", "لَيْسَ لَهَا أَوْلَادٌ"], answer: 1 },
  { id: "qownneg3", prompt: "„Du (Frau) hast kein Auto.“", options: ["لَيْسَ عِنْدَكَ سَيَّارَةٌ", "لَيْسَ عِنْدَكِ سَيَّارَةٌ", "لَيْسَ عِنْدَكُمَا سَيَّارَةٌ"], answer: 1 },
  { id: "qownneg4", prompt: "„Sie (Männer) haben keine Freunde.“ (Personen)", options: ["لَيْسَ لَهُنَّ أَصْدِقَاءُ", "لَيْسَ لَهُمَا أَصْدِقَاءُ", "لَيْسَ لَهُمْ أَصْدِقَاءُ"], answer: 2 },
];

// ------------------------------------------------------------------ the lesson
const rules = (arabic: string, german: string) => ({ arabic, german });

export const a2Samir: A1Lesson = {
  slug: "usrat-sameer",
  kind: "topic",
  label: "عَائِلَةُ الدُّكْتُورِ سَمِير",
  labelGerman: "Die Familie von Doktor Samir",
  adjectives: ["كَبِيرٌ", "صَغِيرٌ", "طَوِيلٌ", "جَمِيلٌ", "جَدِيدٌ", "قَدِيمٌ", "حَدِيثٌ", "نَظِيفٌ", "وَاسِعٌ", "ضَيِّقٌ", "مُضِيءٌ", "لَطِيفٌ", "غَنِيٌّ", "فَقِيرٌ", "غَالِي", "سَرِيعٌ", "بَطِيءٌ", "رَفِيعٌ", "سَمِينٌ", "ثَقِيلٌ", "ضَخْمٌ", "مُرْتَفِعٌ", "عَالِي", "صَعْبٌ", "سَهْلٌ", "بَعِيدٌ", "مُتْعِبٌ", "مُرِيحٌ", "مُرَتَّبٌ", "أَنِيقٌ", "رَاقِي", "نَاعِمٌ", "مُلَوَّنٌ", "خَاصٌّ", "مُجْتَهِدٌ", "مِصْرِيّ", "أُرْدُنِّيّ", "سُورِيّ", "إِنْجِلِيزِيّ", "وَرْدِيّ", "أَبْيَضُ", "أَسْوَدُ", "أَحْمَرُ", "أَزْرَقُ", "أَخْضَرُ", "أَصْفَرُ", "أَشْقَرُ", "أَسْمَرُ"],
  steps: [
    {
      slug: "step-1",
      kind: "phrases",
      title: "Lesen: Die Familie von Doktor Samir",
      navLabel: "Text",
      instruction: rules("تَقْدِيمٌ (٢): عَائِلَةُ الدُّكْتُورِ سَمِير. اِقْرَأِ النَّصَّ.", "Lies den Text selbst, in Ruhe. Er wird dir nicht vorgelesen und dein Lesen wird nicht bewertet. Danach beantwortest du die Fragen."),
      groups: [
        {
          id: "samir-text",
          image: { src: `${IMG}/scenes/family.webp`, alt: "Die Familie von Doktor Samir im Wohnzimmer: Hussam, Fatin mit der Katze auf dem Arm, Nabila, Magid am Computer und Doktor Samir" },
          title: "Das ist das Haus von Doktor Samir …",
          titleArabic: "النَّصُّ",
          flow: true,
          items: FAMILY_TEXT,
        },
      ],
      reading: [
        { kind: "quiz", items: FAMILY_QUESTIONS },
        { heading: { arabic: "أَكْمِلْ:", german: "Ergänze die Sätze mit Hilfe des Textes." }, kind: "cloze", items: FAMILY_GAPS },
      ],
    },
    {
      slug: "step-2",
      kind: "table",
      title: "Regel ١ ٢: der Nominalsatz",
      navLabel: "Regel ١ ٢",
      instruction: rules("لَاحِظِ الْقَوَاعِدَ: ١ – الْجُمْلَةُ الِاسْمِيَّةُ، ٢ – بَعْضُ أَنْوَاعِ الْمُبْتَدَأِ وَالْخَبَرِ", "Beachte die Regeln: 1 – der Nominalsatz, 2 – einige Arten von Subjekt und Prädikat."),
      tables: RULE_1_2,
      quiz: Q12,
      animation: ANIM_RULE_1_2,
    },
    {
      slug: "step-3",
      kind: "table",
      title: "Regel ٣: die Verneinung mit لَيْسَ",
      navLabel: "Regel ٣",
      instruction: rules("٣ – نَفْيُ الْجُمْلَةِ الِاسْمِيَّةِ", "3 – Die Verneinung des Nominalsatzes und die Konjugation von لَيْسَ."),
      tables: RULE_3,
      quiz: Q3,
      animation: ANIM_RULE_3,
    },
    {
      slug: "step-4",
      kind: "table",
      title: "Regel ٤: هَذَا · هَذِهِ · هَذَانِ · هَاتَانِ · هَؤُلَاءِ",
      navLabel: "Regel ٤",
      instruction: rules("٤ – أَسْمَاءُ الْإِشَارَةِ", "4 – Die Demonstrativpronomen: für Menschen und für Dinge."),
      tables: RULE_4,
      quiz: Q4,
      animation: ANIM_RULE_4,
    },
    {
      slug: "step-5",
      kind: "quiz",
      title: "Übung ١: Satz oder nicht?",
      navLabel: "Übung ١",
      instruction: rules("تَدْرِيبٌ (١): ضَعْ عَلَامَةَ (✓) أَمَامَ الْجُمْلَةِ الصَّحِيحَةِ مِنْ مُبْتَدَأٍ وَخَبَرٍ.", "Übung 1: Welche Zeilen sind ein ganzer Satz aus Subjekt und Prädikat? Das Buch gibt keine Lösung – ein Nomen mit seinem Adjektiv allein ist nur eine Wortgruppe."),
      items: TICKS,
    },
    {
      slug: "step-6",
      kind: "match",
      title: "Übung ٢: Subjekt und Prädikat verbinden",
      navLabel: "Übung ٢",
      instruction: rules("تَدْرِيبٌ (٢): صِلْ لِتُكَوِّنَ جُمْلَةً اسْمِيَّةً مِنْ مُبْتَدَأٍ وَخَبَرٍ.", "Übung 2: Verbinde Subjekt und Prädikat zu einem Satz – das Prädikat richtet sich nach dem Subjekt. Das Buch gibt keine Lösung; wo zwei Prädikate passen, zählen beide."),
      match: CONNECT,
    },
    {
      slug: "step-7",
      kind: "worksheet",
      title: "Übung ٣: ein passendes Pronomen",
      navLabel: "Übung ٣",
      instruction: rules("تَدْرِيبٌ (٣): اُكْتُبْ ضَمِيرًا أَوِ اسْمًا مُنَاسِبًا:", "Übung 3: Schreib ein passendes Pronomen (oder ein Nomen) an den Anfang. Die Vokalzeichen müssen nicht dabei sein. Das Subjekt muss zum Prädikat passen: Geschlecht und Zahl."),
      parts: [{ kind: "free-gaps", items: PRONOUN_ITEMS }],
    },
    {
      slug: "step-8",
      kind: "quiz",
      title: "Übung ٤: verneinen und das Gegenteil nennen",
      navLabel: "Übung ٤",
      instruction: rules("تَدْرِيبٌ (٤): أَجِبْ عَلَى الْأَسْئِلَةِ. مِثَالٌ: هَلْ هَذِهِ كَنَبَةٌ مُرِيحَةٌ؟ لَا. هَذِهِ لَيْسَتْ كَنَبَةً مُرِيحَةً. هَذِهِ كَنَبَةٌ مُتْعِبَةٌ.", "Übung 4: Verneine und antworte mit dem Gegenteil, wie im Beispiel. Nach لَيْسَ steht der Akkusativ."),
      items: ANSWERS,
    },
    {
      slug: "step-9",
      kind: "worksheet",
      title: "Übung ٥ ٦: Prädikat und Subjekt",
      navLabel: "Übung ٥ ٦",
      instruction: rules("تَدْرِيبَاتٌ (٥) وَ (٦)", "Übung 5 und 6: Schreib ein passendes Prädikat, dann ein passendes Subjekt. Das Buch gibt keine Lösung – jede passende Antwort zählt."),
      parts: [
        { heading: { arabic: "تَدْرِيبٌ (٥): اُكْتُبْ خَبَرًا مُنَاسِبًا لِلْمُبْتَدَأِ:", german: "Übung 5: Schreib ein passendes Prädikat zum Subjekt." }, kind: "free-gaps", items: PREDICATES },
        { heading: { arabic: "تَدْرِيبٌ (٦): اُكْتُبْ مُبْتَدَأً مُنَاسِبًا لِلْخَبَرِ:", german: "Übung 6: Schreib ein passendes Subjekt zum Prädikat." }, kind: "free-gaps", items: SUBJECTS },
      ],
    },
    {
      slug: "step-10",
      kind: "table",
      title: "Besitz: عِنْدَ und لِـ",
      navLabel: "Besitz",
      instruction: rules("لَاحِظِ الْقَوَاعِدَ: أَوَّلًا: أ. لِلتَّعْبِيرِ عَنِ الْمِلْكِيَّةِ لِلْأَشْخَاصِ أَوْ لِلْأَشْيَاءِ فِي مُعْظَمِ الْحَالَاتِ", "Beachte die Regeln: Besitz drückt man mit عِنْدَ (meist für Dinge) oder لِـ (für Personen) und dem Pronomen aus."),
      tables: RULE_OWN,
      quiz: QOWN,
      animation: ANIM_RULE_OWN,
    },
    {
      slug: "step-11",
      kind: "table",
      title: "Besitz verneinen: لَيْسَ عِنْدَ / لَيْسَ لِـ",
      navLabel: "لَيْسَ",
      instruction: rules("ثَانِيًا: نَفْيُ الْمِلْكِيَّةِ", "Zweitens: die Verneinung des Besitzes."),
      tables: RULE_OWN_NEG,
      quiz: QOWNNEG,
      animation: ANIM_RULE_OWN_NEG,
    },
    {
      slug: "step-12",
      kind: "cloze",
      title: "Übung ٧: das Pronomen des Besitzes",
      navLabel: "Übung ٧",
      instruction: rules("تَدْرِيبٌ (٧): اُكْتُبْ ضَمِيرَ مِلْكِيَّةٍ مُنَاسِبًا:", "Übung 7: Wähle die passende Endung zu عِنْدَ / لِـ."),
      items: OWNER_ITEMS,
    },
    {
      slug: "step-13",
      kind: "worksheet",
      title: "Übung ٨: Pronomen und Satz",
      navLabel: "Übung ٨",
      instruction: rules("تَدْرِيبٌ (٨): اُكْتُبِ الضَّمِيرَ الصَّحِيحَ ثُمَّ أَكْمِلِ الْجُمَلَ بِكَلِمَاتٍ مُنَاسِبَةٍ:", "Übung 8: Schreib عِنْدَ / لِـ mit dem richtigen Pronomen und vervollständige den Satz mit eigenen Wörtern."),
      parts: [{ kind: "free-gaps", items: OWNERS_FREE }],
    },
    {
      slug: "step-14",
      kind: "sentences",
      title: "Übung ٩: Zainabs Antworten ordnen",
      navLabel: "Ordnen",
      instruction: rules("تَدْرِيبَاتُ الِاسْتِمَاعِ – تَدْرِيبٌ (٩): رَتِّبْ حِوَارَ زَيْنَب.", "Übung 9: Hier steht der ganze Dialog. Madhats Fragen sind fertig – bring Zainabs Antworten in die richtige Reihenfolge. Das Buch druckt sie durcheinander und gibt keine Lösung; die Reihenfolge ist die des Dialogs."),
      image: madhatZainab.scene,
      // The whole dialogue: Madhat's line (as the book prints it), then Zainab's answer to put in order.
      items: ZAINAB_ORDER.map(({ n, words, solutions, given }, k) => {
        const question = madhatZainab.lines[k * 2]!;
        return { id: `z${n}`, number: n, words, solutions, ...(given ? { given } : {}), lead: { speaker: "مَدْحَت", arabic: question.arabic, german: question.german, replySpeaker: "زَيْنَب" } };
      }),
    },
    {
      slug: "step-15",
      kind: "quiz",
      title: "Fragen zum Dialog",
      navLabel: "Fragen",
      instruction: rules("تَدْرِيبٌ (٩): أَجِبْ عَلَى الْأَسْئِلَةِ.", "Übung 9: Beantworte die Fragen zum Dialog. Der Dialog steht auf der Seite davor – du kannst jederzeit zurückgehen."),
      items: ZAINAB_QUESTIONS,
    },
    {
      slug: "step-16",
      kind: "phrases",
      title: "Lesen: Mein Onkel Sami",
      navLabel: "Onkel Sami",
      instruction: rules("تَدْرِيبَاتُ الْقِرَاءَةِ – تَدْرِيبٌ (١٠): عَمِّي الْمُهَنْدِسُ سَامِي. اِقْرَأِ النَّصَّ ثُمَّ أَجِبْ عَنِ الْأَسْئِلَةِ.", "Lies den Text und beantworte die Fragen."),
      groups: [{ id: "sami-text", title: "Mein Onkel, der Ingenieur Sami", titleArabic: "النَّصُّ", flow: true, items: SAMI_TEXT }],
      reading: [
        { heading: { arabic: "اِقْرَأِ النَّصَّ ثُمَّ أَجِبْ عَنِ الْأَسْئِلَةِ:", german: "Lies den Text und antworte." }, kind: "quiz", items: SAMI_QUESTIONS },
        { heading: { arabic: "٣ – اِقْرَأْ مَرَّةً ثَانِيَةً ثُمَّ اكْتُبْ صَاحِبَ كُلِّ حُجْرَةٍ تَحْتَ الصُّورَةِ.", german: "Die sechs Bilder des Buches: Wem gehört jedes Zimmer?" }, kind: "quiz", items: ROOM_ITEMS },
        { heading: { arabic: "٤ – ٧: أَكْمِلْ.", german: "Ergänze, was in jedem Zimmer ist – der Text entscheidet." }, kind: "cloze", items: ROOM_GAPS },
        { heading: { arabic: "٨ – اِمْلَأِ الْجَدْوَلَ بِالْمَطْلُوبِ كَالْمِثَالِ.", german: "Suche im Text zu jeder Art von Subjekt ein Beispiel, das Prädikat und seine Art. Die erste Zeile ist das Beispiel." }, kind: "fill-table", first: "نَوْعُ الْمُبْتَدَأِ", columns: ["الْمُبْتَدَأُ", "الْخَبَرُ", "نَوْعُ الْخَبَرِ"], rows: SUBJECT_KINDS.length, rowLabels: SUBJECT_KINDS, example: SUBJECT_EXAMPLE },
      ],
    },
    {
      slug: "step-17",
      kind: "worksheet",
      title: "Übung ١٢: Meine Lieblingsstadt",
      navLabel: "Übung ١٢",
      instruction: rules("تَدْرِيبَاتُ الْكِتَابَةِ – تَدْرِيبٌ (١٢): اُكْتُبْ فِيمَا لَا يَقِلُّ عَنْ ٥ أَسْطُرٍ فِقْرَةً عَنْ مَدِينَتِكَ الْمُفَضَّلَةِ.", "Übung 12: Schreib einen Absatz von mindestens 5 Zeilen über deine Lieblingsstadt. (Die Wörter der Übung 11 stehen im Buch nur auf der Webseite – nimm deine eigenen.)"),
      parts: [{ kind: "write", count: 1, rows: 5, words: [], noun: "Texten", minWords: 20, model: "مَدِينَتِي الْمُفَضَّلَةُ كَبِيرَةٌ وَجَمِيلَةٌ. فِيهَا شَوَارِعُ عَرِيضَةٌ وَحَدَائِقُ كَثِيرَةٌ. الْمَدِينَةُ لَيْسَتْ صَغِيرَةً وَلَا هَادِئَةً." }],
    },
    {
      slug: "step-18",
      kind: "worksheet",
      title: "Übung ١٣: eine Freundin beschreiben",
      navLabel: "Übung ١٣",
      instruction: rules("تَدْرِيبٌ (١٣): اِخْتَرْ كَلِمَةً مِنْ (أ) مَعَ (ب) لِتَكُونَ عِبَارَاتٍ مُنَاسِبَةً:", "Übung 13: Verbinde ein Wort aus (أ) mit einem aus (ب) zu passenden Sätzen – das Buch gibt keine Lösung, es zählt, was passt. Danach schreibst du einen Absatz über eine Freundin."),
      parts: [
        { kind: "match", match: PHRASES },
        {
          heading: { arabic: "اِسْتَخْدِمِ الْعِبَارَاتِ الَّتِي كَوَّنْتَهَا وَاكْتُبْ فِقْرَةً عَنْ صَدِيقِكَ لِتَصِفَ هَذِهِ الصَّدِيقَةَ، وَاكْتُبْ أَيْضًا عَنْ عَائِلَتِهَا. الْفِقْرَةُ لَا تَقِلُّ عَنْ ٥ أَسْطُرٍ.", german: "Benutze deine Wortgruppen und beschreib eine Freundin und ihre Familie – mindestens 5 Zeilen." },
          kind: "write",
          count: 1,
          rows: 5,
          words: FRIEND_WORDS,
          noun: "Texten",
          minWords: 20,
          describing: true,
          model: "صَدِيقَتِي مُدِيرَةٌ. هِيَ طَوِيلَةٌ وَشَعْرُهَا أَشْقَرُ وَنَاعِمٌ. سَيَّارَتُهَا حَمْرَاءُ وَسَرِيعَةٌ وَبَيْتُهَا بَعِيدٌ بِجَانِبِ الْمِينَاءِ. وَالِدُهَا طَبِيبٌ.",
        },
      ],
    },
    {
      slug: "step-19",
      kind: "worksheet",
      title: "Gespräch: Übung ١٤",
      navLabel: "Gespräch",
      instruction: rules("تَدْرِيبَاتُ الْمُحَادَثَةِ – تَدْرِيبٌ (١٤): تَكَلَّمْ مَعَ زَمِيلِكَ وَاعْمَلْ حِوَارًا وَاتَّبِعِ الْأَسْئِلَةَ:", "Übung 14: Sprich mit deinem Partner und folge den Fragen – hier schreibst du deine Antworten auf. Dann: Wechsle den Partner und wiederhole."),
      parts: [
        { kind: "text", blocks: [{ lines: TALK }] },
        {
          kind: "write",
          count: 5,
          rows: 2,
          noun: "Antworten",
          minWords: 2,
          words: ["وَالِدِي", "وَالِدَتِي", "عِنْدِي", "لَيْسَ عِنْدِي", "بَيْتٌ", "حُجْرَةٌ", "أَخٌ", "أُخْتٌ", "جَارٌ", "جَارَةٌ", "هُوَ", "هِيَ"],
          model: "أَبِي طَوِيلٌ وَأُمِّي قَصِيرَةٌ.",
        },
      ],
    },
  ],
};
