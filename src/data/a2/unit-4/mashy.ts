import type { A1Lesson, A1Word, ClozeItem, ClozePart, Dialogue, DialogueSpeaker, FreeGapItem, MatchContent, PhraseItem, QuizItem, TableBlock, TableCell, TableQuiz, WordGroup } from "@/data/types";
import { transliterate } from "@/lib/arabic/transliterate";

import { unvocalised } from "../../a1/letter-lesson";
import { ANIM_PAST, ANIM_PAST_NEG } from "../unit-3/rule-animations";
import { Q_PAST, Q_PAST_NEG, RULE_PAST, RULE_PAST_NEG } from "../unit-3/amakin";
import { ANIM_JARR, ANIM_SHIBH, ANIM_ZARF, ANIM_ZARF_PRONOUNS } from "./rule-animations";

// A2 · Lektion 4 – الوحدة الثانية «كَيْفَ أَصِلُ إِلَى هُنَاكَ؟» · تقديم (٢) "رِيَاضَةُ الْمَشْيِ"
// (book "لغتنا الفصحى 2", pages 86–106; PDF page = book page + 28).
//
// The lesson follows the book page by page, in the book's order – nothing is added that the book does not have:
//   p. 86     كلمات مفيدة               the useful words of the presentation                         [words]
//   p. 86–87  النص (CD 14)              Farid's text, the five questions, "read again and complete"  [phrases + reading parts]
//   p. 88     لاحظ القواعد أولًا ثانيًا   the prepositions and what they are for; preposition + genitive [table]
//   p. 89     ثالثًا – خامسًا            لَيْسَ + preposition, شبه الجملة, التركيب الإضافي, pronoun suffixes  [table]
//   p. 89–90  ظرف المكان · سادسًا        place adverbs (+ pronoun), the negation                       [table]
//   p. 90     مثال (CD 15, 16)          place adverb + every pronoun                                  [table]
//   p. 91–93  تدريب ١ ٢ ٣               prepositions; the two dialogues; open sentences               [cloze · cloze · worksheet]
//   p. 93–95  تدريب ٤ (CD 17)           where is the station? (listening; the text is on p. 94–95)  [dialogue (audio) · worksheet]
//   p. 95     تدريب ٥ (قراءة ١)          the new words of the reading text                             [cloze with the book's list]
//   p. 96–98  ميدان التحرير (CD 18)      the text, true / false, شبه الجملة, describing the way      [phrases + reading parts]
//   p. 99–100 تدريب ٧                   transport and services; sentence halves; three lines         [worksheet]
//   p. 101    تدريب ٨ (محادثة ١)         the airport of your country; the way to a place             [worksheet]
//   p. 102    تدريب ٩ (محادثة ٢)         the family tree of Abeer                                     [worksheet]
//   p. 103–106 تذكّر                    the unit's summary: Idafa, past tense, prepositions, place adverbs [table ×3]
// Not in the app: قراءة (٢) "إلى الموقع" (p. 98) and تدريب ٦ "مطار دبي الدولي" (p. 99) – the book sends the learner to a
// website and prints no text, only the useful words and three photos. The map of downtown Cairo (p. 96, from Google)
// is not copied; the tasks that use it say so. Pronunciation rules of the evaluated items: scripts/a1-rules.ts.

const IMG = "/images/a2/unit-4";

const strip = (arabic: string) => unvocalised(arabic).replace(/[.؟?!،,:()–-]/g, " ").replace(/\s+/g, " ").trim();
const sp = (id: string, name: string, voice: DialogueSpeaker["voice"], alt: string): DialogueSpeaker => ({ id, name, voice, avatar: { src: `${IMG}/${id}.svg`, alt } });
const ph = (id: string, arabic: string, german: string): PhraseItem => ({ id, arabic, transliteration: transliterate(arabic), german, exercise: { id, target: strip(arabic), modelText: arabic } });
const dl = (id: string, speaker: string, arabic: string, german: string): Dialogue["lines"][number] => ({
  id,
  speaker,
  arabic,
  transliteration: transliterate(arabic),
  german,
  exercise: { id, target: strip(arabic), modelText: arabic },
});
const word = (id: string, arabic: string, german: string): A1Word => ({ id, arabic, german, transliteration: transliterate(arabic), exercise: { id, target: strip(arabic), modelText: arabic } });
const cell = (arabic: string, german?: string, listen = true): TableCell => ({ arabic, ...(german ? { german } : {}), ...(listen ? {} : { listen: false }) });
const label = (arabic: string, german?: string) => cell(arabic, german, false);
const sorted = (items: string[]) => [...items].sort((x, y) => x.localeCompare(y, "ar"));

/** A gap of a cloze line: the right word(s) plus wrong forms, in Arabic alphabetical order so the position gives nothing away. */
const g = (accept: string[], wrong: string[] = []): ClozePart => ({ accept, options: sorted([...accept, ...wrong]) });
/** A quiz question with one right option among wrong ones (alphabetical, so the position gives nothing away). */
const mc = (prompt: string, right: string, wrong: string[]) => {
  const options = sorted([right, ...wrong]);
  return { prompt, options, answer: options.indexOf(right) };
};
/** A one-line cloze item. */
const one = (id: string, number: string, parts: ClozePart[], hint?: string): ClozeItem => ({ id, ...(hint ? { hint } : {}), lines: [{ label: number, parts }] });
const rules = (arabic: string, german: string, note?: string) => ({ arabic, german, ...(note ? { note } : {}) });
const bankOf = (items: ClozeItem[]): string[] =>
  [...new Set(items.flatMap((item) => item.lines.flatMap((line) => line.parts.flatMap((part) => (typeof part === "string" ? [] : part.options)))))].sort((x, y) => unvocalised(x).localeCompare(unvocalised(y), "ar") || x.localeCompare(y, "ar"));

// ------------------------------------------------------------------ p. 86 · كلمات مفيدة
const USEFUL: WordGroup = {
  id: "useful",
  title: "Nützliche Wörter",
  titleArabic: "كَلِمَاتٌ مُفِيدَةٌ",
  words: [
    word("a2-4-u1", "رِيَاضَةُ الْمَشْيِ", "das Gehen als Sport (Walking)"),
    word("a2-4-u2", "مِنْ", "von, aus"),
    word("a2-4-u3", "إِلَى", "zu, nach"),
    word("a2-4-u4", "حَتَّى", "bis"),
    word("a2-4-u5", "الْمَيْدَانُ الرَّئِيسِيُّ", "der Hauptplatz"),
    word("a2-4-u6", "خَلْفَنَا", "hinter uns"),
    word("a2-4-u7", "حَوْلَ", "um … herum"),
    word("a2-4-u8", "اِسْأَلْ عَنْ", "frag nach"),
    word("a2-4-u9", "النَّادِي", "der Klub (Sportverein)"),
    word("a2-4-u10", "أُحِبُّ", "ich mag, ich liebe"),
    word("a2-4-u11", "مَعَنَا", "mit uns"),
    word("a2-4-u12", "أَمْشِي مَعَهُ", "ich gehe mit ihm"),
    word("a2-4-u13", "بَعِيدٌ عَنَّا", "weit weg von uns"),
    word("a2-4-u14", "الْحَشِيشُ الْأَخْضَرُ", "der grüne Rasen"),
  ],
};

// ------------------------------------------------------------------ p. 87 · النص (CD 14)
// (the book prints "إثنين" – with Hamzat al-Wasl it is اثْنَيْنِ)
const FARID_TEXT: PhraseItem[] = [
  ph("a2-4-t-1", "أَنَا اسْمِي فَرِيد. أَنَا أُحِبُّ رِيَاضَةَ الْمَشْيِ كَثِيرًا.", "Ich heiße Farid. Ich mag das Gehen als Sport sehr."),
  ph("a2-4-t-2", "أَنَا أَمْشِي مِنَ الْمَنْزِلِ إِلَى الْحَدِيقَةِ كُلَّ يَوْمٍ السَّاعَةَ السَّادِسَةَ صَبَاحًا.", "Ich gehe jeden Tag um sechs Uhr morgens von zu Hause zum Park."),
  ph("a2-4-t-3", "الْحَدِيقَةُ أَمَامَنَا قَرِيبَةٌ مِنَّا فِي آخِرِ الشَّارِعِ.", "Der Park ist vor uns, nah bei uns, am Ende der Straße."),
  ph("a2-4-t-4", "شَارِعُنَا لَيْسَ طَوِيلًا، حَوَالَيِ اثْنَيْنِ كِيلُومِتْر.", "Unsere Straße ist nicht lang, ungefähr zwei Kilometer."),
  ph("a2-4-t-5", "إِجَازَتِي الْأُسْبُوعِيَّةُ يَوْمَا الْجُمُعَةِ وَالسَّبْتِ.", "Mein Wochenende sind Freitag und Samstag."),
  ph(
    "a2-4-t-6",
    "فِي يَوْمِ الْجُمُعَةِ مَشَيْتُ حَتَّى الْمَيْدَانِ الرَّئِيسِيِّ خَلْفَنَا، الْمَيْدَانُ بَعِيدٌ عَنَّا حَوَالَيْ أَرْبَعَةِ كِيلُومِتْرَاتٍ بَعْدَ نَاصِيَةِ سَاحَةِ الِانْتِظَارِ.",
    "Am Freitag bin ich bis zum Hauptplatz hinter uns gegangen; der Platz ist etwa vier Kilometer von uns entfernt, hinter der Ecke des Parkplatzes."
  ),
  ph("a2-4-t-7", "أُحِبُّ الْمَشْيَ مَعَ كَلْبِي قَبْلَ السَّاعَةِ السَّابِعَةِ، وَهُوَ أَيْضًا يُحِبُّ الْمَشْيَ مَعِي فِي الصَّبَاحِ.", "Ich gehe gern vor sieben Uhr mit meinem Hund, und er geht auch gern morgens mit mir."),
  ph(
    "a2-4-t-8",
    "يَوْمَ السَّبْتِ ذَهَبْتُ إِلَى النَّادِي بِالسَّيَّارَةِ لِأَنَّ النَّادِيَ لَيْسَ قَرِيبًا مِنَّا، الطَّرِيقُ إِلَيْهِ طَوِيلٌ وَفِيهِ إِشَارَاتُ مُرُورٍ كَثِيرَةٌ.",
    "Am Samstag bin ich mit dem Auto zum Klub gefahren, weil der Klub nicht nah bei uns ist; der Weg dorthin ist lang und hat viele Ampeln."
  ),
  ph(
    "a2-4-t-9",
    "سَأَلْتُ عَنْ صَدِيقِي فِي النَّادِي، جَلَسْتُ مَعَهُ وَشَرِبْنَا الْقَهْوَةَ وَقَرَأْنَا الْجَرِيدَةَ ثُمَّ مَشَيْتُ مَعَهُ حَوْلَ الْمَلْعَبِ.",
    "Ich habe im Klub nach meinem Freund gefragt, mich zu ihm gesetzt, wir haben Kaffee getrunken und Zeitung gelesen, dann bin ich mit ihm um das Spielfeld gegangen."
  ),
  ph(
    "a2-4-t-10",
    "وَمَشَى حَوْلَنَا وَبِجَانِبِنَا الْأَعْضَاءُ عَلَى الْحَشِيشِ الْأَخْضَرِ وَحَوْلَ مَلْعَبِ الْكُرَةِ بِنَشَاطٍ كَبِيرٍ.",
    "Und um uns herum und neben uns gingen die Mitglieder sehr eifrig auf dem grünen Rasen und um das Fußballfeld."
  ),
];
// p. 86 · "اقرأ النص وأجب على الأسئلة" (the book gives no key: the text decides)
const FARID_QUESTIONS: QuizItem[] = [
  { id: "fq1", arabic: "مَاذَا يُحِبُّ فَرِيد؟", german: "Was mag Farid?", note: "Im Text: أَنَا أُحِبُّ رِيَاضَةَ الْمَشْيِ كَثِيرًا.", questions: [mc("Antwort", "يُحِبُّ رِيَاضَةَ الْمَشْيِ", ["يُحِبُّ كُرَةَ الْقَدَمِ", "يُحِبُّ السَّفَرَ بِالسَّيَّارَةِ"])] },
  { id: "fq2", arabic: "أَيْنَ الْحَدِيقَةُ؟", german: "Wo ist der Park?", note: "Im Text: الْحَدِيقَةُ أَمَامَنَا قَرِيبَةٌ مِنَّا فِي آخِرِ الشَّارِعِ.", questions: [mc("Antwort", "أَمَامَهُمْ فِي آخِرِ الشَّارِعِ", ["خَلْفَ الْمَيْدَانِ الرَّئِيسِيِّ", "بِجَانِبِ النَّادِي"])] },
  {
    id: "fq3",
    arabic: "كَيْفَ يَمْشِي فَرِيد يَوْمَ الْجُمُعَةِ؟",
    german: "Wie geht Farid am Freitag?",
    note: "Im Text: فِي يَوْمِ الْجُمُعَةِ مَشَيْتُ حَتَّى الْمَيْدَانِ الرَّئِيسِيِّ خَلْفَنَا. (Mit dem Auto fährt er am Samstag – zum Klub.)",
    questions: [mc("Antwort", "يَمْشِي حَتَّى الْمَيْدَانِ الرَّئِيسِيِّ", ["يَذْهَبُ بِالسَّيَّارَةِ إِلَى النَّادِي", "يَمْشِي حَوْلَ مَلْعَبِ الْكُرَةِ"])],
  },
  {
    id: "fq4",
    arabic: "كَمْ كِيلُومِتْرًا يَمْشِي فَرِيد فِي وَسَطِ الْأُسْبُوعِ؟",
    german: "Wie viele Kilometer geht Farid unter der Woche?",
    note: "Unter der Woche geht er von zu Hause zum Park am Ende seiner Straße – und die Straße ist etwa zwei Kilometer lang. (Vier Kilometer ist der Weg zum Hauptplatz am Freitag.)",
    questions: [mc("Antwort", "حَوَالَيِ اثْنَيْنِ كِيلُومِتْر", ["حَوَالَيْ أَرْبَعَةِ كِيلُومِتْرَاتٍ", "حَوَالَيْ عَشَرَةِ كِيلُومِتْرَاتٍ"])],
  },
  {
    id: "fq5",
    arabic: "أَيْنَ الْمَيْدَانُ الرَّئِيسِيُّ؟",
    german: "Wo ist der Hauptplatz?",
    note: "Im Text: الْمَيْدَانُ الرَّئِيسِيُّ خَلْفَنَا … بَعْدَ نَاصِيَةِ سَاحَةِ الِانْتِظَارِ.",
    questions: [mc("Antwort", "خَلْفَهُمْ، بَعْدَ نَاصِيَةِ سَاحَةِ الِانْتِظَارِ", ["أَمَامَهُمْ فِي آخِرِ الشَّارِعِ", "بِجَانِبِ النَّادِي"])],
  },
];
// p. 86 · "اقرأ النص مرة ثانية وأكمل" (the text decides)
const FARID_GAPS: ClozeItem[] = [
  one("fg1", "١", ["فَرِيد يَمْشِي ", g(["مِنَ"], ["عَنِ", "فِي"]), " الْمَنْزِلِ ", g(["إِلَى", "حَتَّى"], ["مَعَ"]), " الْحَدِيقَةِ."]),
  one("fg2", "٢", ["الْمَيْدَانُ ", g(["بَعِيدٌ عَنَّا"], ["قَرِيبٌ مِنَّا", "أَمَامَنَا"]), " حَوَالَيْ أَرْبَعَةِ كِيلُومِتْرَاتٍ ", g(["بَعْدَ نَاصِيَةِ"], ["قَبْلَ نَاصِيَةِ", "أَمَامَ"]), " سَاحَةِ الِانْتِظَارِ."]),
  one("fg3", "٣", ["أُحِبُّ الْمَشْيَ ", g(["مَعَ"], ["عَنْ", "إِلَى"]), " كَلْبِي ", g(["قَبْلَ"], ["بَعْدَ", "حَوْلَ"]), " السَّاعَةِ السَّابِعَةِ."]),
  one("fg4", "٤", ["يَوْمَ السَّبْتِ ذَهَبْتُ ", g(["إِلَى"], ["مِنْ", "عَنْ"]), " النَّادِي ", g(["بِالسَّيَّارَةِ"], ["عَنِ السَّيَّارَةِ", "مَعَ السَّيَّارَةِ"]), "."]),
  one("fg5", "٥", ["النَّادِي لَيْسَ ", g(["قَرِيبًا مِنَّا"], ["قَرِيبٌ مِنَّا", "قَرِيبًا عَنَّا"]), "."], "Nach لَيْسَ steht das Adjektiv im Akkusativ (ـًا)."),
  one(
    "fg6",
    "٦",
    [
      "سَأَلْتُ ",
      g(["عَنْ"], ["مِنْ", "إِلَى"]),
      " صَدِيقِي ",
      g(["فِي"], ["عَلَى", "حَتَّى"]),
      " النَّادِي، ",
      g(["جَلَسْتُ"], ["جَلَسَ", "جَلَسُوا"]),
      " مَعَهُ وَ",
      g(["شَرِبْنَا"], ["شَرِبُوا", "شَرِبَتْ"]),
      " الْقَهْوَةَ وَ",
      g(["قَرَأْنَا"], ["قَرَأُوا", "قَرَأَتْ"]),
      " الْجَرِيدَةَ ثُمَّ ",
      g(["مَشَيْتُ"], ["مَشَى", "مَشَوْا"]),
      " مَعَهُ حَوْلَ الْمَلْعَبِ.",
    ],
    "Farid erzählt: ich – und „mein Freund und ich“ = wir."
  ),
];

// ------------------------------------------------------------------ p. 88 · لاحظ القواعد: أولًا – ثانيًا
const PREP_COLUMNS = [
  { arabic: "حَرْفُ الْجَرِّ", german: "Präposition" },
  { arabic: "الْمِثَالُ", german: "Beispiel" },
];
const RULE_JARR: TableBlock[] = [
  {
    id: "jarr-1",
    titleArabic: "أَوَّلًا: حُرُوفُ الْجَرِّ – ١ – لِوَصْفِ الطَّرِيقِ وَالِاتِّجَاهَاتِ وَالْمَسَافَةِ",
    title: "Die Präpositionen – 1 – für den Weg, die Richtung und die Entfernung",
    columns: PREP_COLUMNS,
    rows: [
      [cell("مِنْ", "von"), cell("أَمْشِي مِنْ بَيْتِي إِلَى النَّادِي.", "Ich gehe von meinem Haus zum Klub.")],
      [cell("إِلَى", "zu, nach"), cell("أَمْشِي مِنْ بَيْتِي إِلَى النَّادِي.", "Ich gehe von meinem Haus zum Klub.")],
      [cell("حَتَّى", "bis"), cell("أَمْشِي مِنْ بَيْتِي حَتَّى النَّادِي.", "Ich gehe von meinem Haus bis zum Klub.")],
      [label("لِـ (اللَّامُ)", "zu"), cell("أَمْشِي مِنْ بَيْتِي لِلنَّادِي.", "Ich gehe von meinem Haus zum Klub.")],
    ],
    note: "الْمَعْنَى: إِلَى = حَتَّى = لِـ – die drei Sätze bedeuten dasselbe. لِـ wird an das Wort gehängt: لِـ + النَّادِي = لِلنَّادِي.",
  },
  {
    id: "jarr-2",
    titleArabic: "٢ – لِلتَّعْبِيرِ عَنِ الْمَعِيَّةِ",
    title: "2 – „mit“: wer oder was dabei ist",
    columns: PREP_COLUMNS,
    rows: [[cell("مَعَ", "mit"), cell("مَعِي نُقُودٌ كَثِيرَةٌ.", "Ich habe viel Geld dabei.")]],
  },
  {
    id: "jarr-3",
    titleArabic: "٣ – حُرُوفٌ أُخْرَى",
    title: "3 – Weitere Präpositionen",
    columns: PREP_COLUMNS,
    rows: [
      [label("بِـ (الْبَاءُ)", "mit, per"), cell("أَذْهَبُ إِلَى الْعَمَلِ بِالسَّيَّارَةِ.", "Ich fahre mit dem Auto zur Arbeit.")],
      [label("لَاحِظْ: كَيْفَ؟", "Beachte: wie?"), cell("كَيْفَ أَذْهَبُ إِلَى الْعَمَلِ؟", "Wie komme ich zur Arbeit?")],
      [label("بِـ", "mit"), cell("أَذْهَبُ بِالسَّيَّارَةِ.", "Ich fahre mit dem Auto.")],
      [label("بِـ", "mit"), cell("أَذْهَبُ بِتَاكْسِي.", "Ich fahre mit einem Taxi.")],
      [cell("فِي", "in"), cell("أَمْشِي فِي النَّادِي.", "Ich gehe im Klub spazieren.")],
      [cell("عَنْ", "von … (weg)"), cell("الشَّارِعُ بَعِيدٌ عَنِ الْحَدِيقَةِ.", "Die Straße ist weit vom Park entfernt.")],
    ],
    note: "الْبَاءُ لِإِجَابَةِ السُّؤَالِ كَيْفَ؟ – بِـ beantwortet die Frage „wie?“. Das Buch druckt als Beispiel für عَنْ «الشَّارِعُ مُزْدَحِمٌ عَنِ الْحَدِيقَةِ»; mit مُزْدَحِمٌ (voll) passt عَنْ nicht – gemeint ist بَعِيدٌ عَنْ (weit weg von), wie im Text: بَعِيدٌ عَنَّا.",
  },
  {
    id: "jarr-4",
    titleArabic: "ثَانِيًا: حَرْفُ الْجَرِّ + اسْمٌ مَجْرُورٌ بِالْكَسْرَةِ (أَوْ ضَمِيرٌ)",
    title: "Präposition + Nomen im Genitiv (oder ein Pronomen)",
    columns: [
      { arabic: "الْجَارُّ وَالْمَجْرُورُ", german: "Präposition mit Nomen" },
      { arabic: "حَرْفُ الْجَرِّ", german: "Präposition" },
      { arabic: "الْمَجْرُورُ", german: "das Nomen danach" },
    ],
    rows: [
      [cell("فِي الْحَقِيبَةِ", "in der Tasche"), label("فِي (جَارٌّ)", "Präposition"), label("الْحَقِيبَةِ (مَجْرُورٌ وَعَلَامَةُ الْجَرِّ الْكَسْرَةُ)", "Genitiv, Zeichen: Kasra")],
      [cell("مَعِي نُقُودٌ.", "Ich habe Geld dabei."), label("مَعَ", "Präposition"), label("ـِي (ضَمِيرٌ)", "ein Pronomen statt des Nomens")],
    ],
  },
];
const Q_JARR: TableQuiz[] = [
  { id: "qa1", prompt: "„Ich gehe von meinem Haus bis zum Klub.“", options: ["أَمْشِي مِنْ بَيْتِي حَتَّى النَّادِي.", "أَمْشِي فِي بَيْتِي حَتَّى النَّادِي.", "أَمْشِي مَعَ بَيْتِي إِلَى النَّادِي."], answer: 0 },
  { id: "qa2", prompt: "Welche Endung hat das Nomen nach فِي? فِي …", options: ["الْحَقِيبَةُ", "الْحَقِيبَةِ", "الْحَقِيبَةَ"], answer: 1 },
  { id: "qa3", prompt: "„Wie fährst du zur Arbeit?“ – „Mit dem Auto.“", options: ["فِي السَّيَّارَةِ", "بِالسَّيَّارَةِ", "عَنِ السَّيَّارَةِ"], answer: 1 },
  { id: "qa4", prompt: "„Ich habe viel Geld dabei.“", options: ["مَعِي نُقُودٌ كَثِيرَةٌ.", "مِنِّي نُقُودٌ كَثِيرَةٌ.", "إِلَيَّ نُقُودٌ كَثِيرَةٌ."], answer: 0 },
  { id: "qa5", prompt: "Was bedeutet dasselbe wie أَمْشِي مِنْ بَيْتِي إِلَى النَّادِي?", options: ["أَمْشِي فِي بَيْتِي.", "أَمْشِي مِنْ بَيْتِي لِلنَّادِي.", "أَمْشِي مَعَ النَّادِي."], answer: 1 },
];

// ------------------------------------------------------------------ p. 89 · ثالثًا – خامسًا, اتصال الضمير بحروف الجر
const RULE_SHIBH: TableBlock[] = [
  {
    id: "shibh-1",
    titleArabic: "ثَالِثًا: النَّفْيُ – لَيْسَ + جَارٌّ وَمَجْرُورٌ + بَاقِي الْجُمْلَةِ",
    title: "Die Verneinung: لَيْسَ + Präposition mit Nomen + Rest des Satzes",
    columns: [
      { arabic: "الْمِثَالُ", german: "Beispiel" },
      { arabic: "الْقَاعِدَةُ", german: "Regel" },
    ],
    rows: [[cell("لَيْسَ فِي الْحَقِيبَةِ قَلَمٌ.", "In der Tasche ist kein Stift."), label("لَيْسَ + جَارٌّ وَمَجْرُورٌ + بَاقِي الْجُمْلَةِ", "لَيْسَ + Präposition mit Nomen + der Rest")]],
  },
  {
    id: "shibh-2",
    titleArabic: "رَابِعًا: الْجَارُّ وَالْمَجْرُورُ لَيْسَ جُمْلَةً كَامِلَةً وَلَكِنْ ← شِبْهُ جُمْلَةٍ",
    title: "Präposition mit Nomen ist kein ganzer Satz, sondern eine شِبْهُ جُمْلَةٍ („Halbsatz“)",
    columns: [
      { arabic: "شِبْهُ الْجُمْلَةِ", german: "Halbsatz" },
      { arabic: "نَوْعُهُ", german: "Art" },
    ],
    rows: [
      [cell("فِي الْحَقِيبَةِ", "in der Tasche"), label("جَارٌّ وَمَجْرُورٌ", "Präposition + Nomen")],
      [cell("أَمَامَ الْمَنْزِلِ", "vor dem Haus"), label("ظَرْفٌ + اسْمٌ", "Ortsadverb + Nomen")],
    ],
  },
  {
    id: "shibh-3",
    titleArabic: "خَامِسًا: التَّرْكِيبُ الْإِضَافِيُّ: مُضَافٌ (نَكِرَةٌ) + مُضَافٌ إِلَيْهِ (نَكِرَةٌ أَوْ مَعْرِفَةٌ)",
    title: "Die Idafa als Wortgruppe: Mudaf (ohne الـ) + Mudaf ilaihi (mit oder ohne الـ)",
    columns: [
      { arabic: "التَّرْكِيبُ الْإِضَافِيُّ", german: "Idafa" },
      { arabic: "الْمُضَافُ", german: "Mudaf" },
      { arabic: "الْمُضَافُ إِلَيْهِ", german: "Mudaf ilaihi" },
    ],
    rows: [
      [cell("رِيَاضَةُ الْمَشْيِ", "das Gehen als Sport"), label("رِيَاضَةُ (نَكِرَةٌ)", "ohne الـ"), label("الْمَشْيِ (مَعْرِفَةٌ)", "mit الـ")],
      [cell("إِشَارَاتُ مُرُورٍ", "Verkehrsampeln"), label("إِشَارَاتُ (نَكِرَةٌ)", "ohne الـ"), label("مُرُورٍ (نَكِرَةٌ)", "ohne الـ")],
    ],
    note: "Die Beispiele stammen aus dem Text von Farid – das Buch nennt hier nur die Regel.",
  },
  {
    id: "shibh-4",
    titleArabic: "اتِّصَالُ الضَّمِيرِ بِحُرُوفِ الْجَرِّ",
    title: "Präposition + Pronomen",
    columns: [
      { arabic: "الْمِثَالُ", german: "Beispiel" },
      { arabic: "الضَّمِيرُ", german: "Pronomen" },
    ],
    rows: [
      [cell("النَّادِي لَيْسَ قَرِيبًا مِنَّا.", "Der Klub ist nicht nah bei uns."), label("مِنْ + نَحْنُ = مِنَّا", "von + wir = von uns")],
      [cell("صَدِيقِي يَمْشِي مَعِي.", "Mein Freund geht mit mir."), label("مَعَ + أَنَا = مَعِي", "mit + ich = mit mir")],
    ],
  },
  {
    id: "shibh-5",
    titleArabic: "مِثَالٌ لِلتَّصْرِيفِ: إِلَى + الضَّمِيرُ",
    title: "Beispiel: إِلَى mit den Pronomen",
    columns: [
      { arabic: "الضَّمِيرُ", german: "Pronomen" },
      { arabic: "إِلَى + الضَّمِيرِ", german: "zu …" },
    ],
    rows: [
      [cell("أَنْتَ", "du (m)"), cell("إِلَيْكَ", "zu dir")],
      [cell("هُوَ", "er"), cell("إِلَيْهِ", "zu ihm")],
      [cell("هِيَ", "sie"), cell("إِلَيْهَا", "zu ihr")],
      [cell("هُمَا", "sie beide"), cell("إِلَيْهِمَا", "zu ihnen beiden")],
      [cell("هُمْ", "sie (m)"), cell("إِلَيْهِمْ", "zu ihnen (Männer)")],
      [cell("هُنَّ", "sie (f)"), cell("إِلَيْهِنَّ", "zu ihnen (Frauen)")],
    ],
    note: "„… إلخ“ – genauso mit den anderen Pronomen. إِلَى wird vor einem Pronomen zu إِلَيْـ.",
  },
];
const Q_SHIBH: TableQuiz[] = [
  { id: "qb1", prompt: "„In der Tasche ist kein Stift.“", options: ["لَا فِي الْحَقِيبَةِ قَلَمٌ.", "لَيْسَ فِي الْحَقِيبَةِ قَلَمٌ.", "لَيْسَ فِي الْحَقِيبَةُ قَلَمٌ."], answer: 1 },
  { id: "qb2", prompt: "Welche Wortgruppe ist eine شِبْهُ جُمْلَةٍ?", options: ["الْحَقِيبَةُ كَبِيرَةٌ.", "أَمَامَ الْمَنْزِلِ", "أَمْشِي كُلَّ يَوْمٍ."], answer: 1 },
  { id: "qb3", prompt: "„Der Klub ist nicht nah bei uns.“", options: ["النَّادِي لَيْسَ قَرِيبًا مِنَّا.", "النَّادِي لَيْسَ قَرِيبٌ مِنَّا.", "النَّادِي لَيْسَتْ قَرِيبًا مِنَّا."], answer: 0 },
  { id: "qb4", prompt: "إِلَى + هِيَ =", options: ["إِلَيْكِ", "إِلَيْهَا", "إِلَيْهِ"], answer: 1 },
  { id: "qb5", prompt: "„Mein Freund geht mit mir.“", options: ["صَدِيقِي يَمْشِي مَعَكَ.", "صَدِيقِي يَمْشِي مَعَهُ.", "صَدِيقِي يَمْشِي مَعِي."], answer: 2 },
];

// ------------------------------------------------------------------ p. 89–90 · ظرف المكان والاتجاهات, سادسًا: النفي
const RULE_ZARF: TableBlock[] = [
  {
    id: "zarf-1",
    titleArabic: "ظَرْفُ الْمَكَانِ وَالِاتِّجَاهَاتُ – ظَرْفُ الْمَكَانِ + إِضَافَةُ ضَمِيرٍ",
    title: "Ortsadverbien und Richtungen – mit einem Pronomen",
    columns: [
      { arabic: "ظَرْفُ الْمَكَانِ", german: "Ortsadverb" },
      { arabic: "ظَرْفُ الْمَكَانِ + إِضَافَةُ ضَمِيرٍ", german: "mit Pronomen" },
    ],
    rows: [
      [cell("أَمَامَ", "vor"), cell("أَمَامَهُ", "vor ihm")],
      [cell("خَلْفَ", "hinter"), cell("خَلْفَهُ", "hinter ihm")],
      [cell("فَوْقَ", "über, auf"), cell("فَوْقَهُ", "über ihm")],
      [cell("تَحْتَ", "unter"), cell("تَحْتَهُ", "unter ihm")],
      [cell("جَانِبَ", "neben"), cell("جَانِبَهُ", "neben ihm")],
      [cell("يَسَار", "links"), cell("يَسَارَكَ", "links von dir")],
      [cell("يَمِين", "rechts"), cell("يَمِينَكَ", "rechts von dir")],
    ],
    note: "Das Buch schreibt جَانِبِ – so heißt es nach بِـ (بِجَانِبِ, wie in der Tabelle unten); allein: جَانِبَ.",
  },
  {
    id: "zarf-2",
    titleArabic: "ظُرُوفٌ وَاتِّجَاهَاتٌ أُخْرَى",
    title: "Weitere Ortsadverbien und Richtungen",
    columns: [
      { arabic: "الْكَلِمَةُ", german: "Wort" },
      { arabic: "الْمَعْنَى", german: "Bedeutung" },
    ],
    rows: [
      [cell("بَيْنَ"), label("zwischen")],
      [cell("حَوْلَ"), label("um … herum")],
      [cell("وَسَطٌ"), label("die Mitte")],
      [cell("نَاصِيَةٌ"), label("die Ecke")],
      [cell("شَمَالٌ"), label("der Norden")],
      [cell("شَرْقٌ"), label("der Osten")],
      [cell("غَرْبٌ"), label("der Westen")],
      [cell("جَنُوبٌ"), label("der Süden")],
    ],
    note: "شِمَال (mit i) heißt „links“: عَلَى شِمَالِكَ = links von dir.",
  },
  {
    id: "zarf-3",
    titleArabic: "سَادِسًا: النَّفْيُ",
    title: "Die Verneinung",
    columns: [
      { arabic: "الْمِثَالُ", german: "Beispiel" },
      { arabic: "الْقَاعِدَةُ", german: "Regel" },
    ],
    rows: [
      [cell("هَلِ الْحَقِيبَةُ أَمَامَ الْقَلَمِ؟", "Ist die Tasche vor dem Stift?"), label("ظَرْفُ الْمَكَانِ (مَنْصُوبٌ) + اسْمٌ مَجْرُورٌ (مُضَافٌ إِلَيْهِ)", "Ortsadverb (-a) + Nomen im Genitiv")],
      [cell("هَلِ الْحَقِيبَةُ أَمَامَهُ؟", "Ist die Tasche vor ihm?"), label("ظَرْفُ الْمَكَانِ + ضَمِيرٌ (مُضَافٌ إِلَيْهِ)", "Ortsadverb + Pronomen")],
      [cell("لَا. الْحَقِيبَةُ لَيْسَتْ أَمَامَهُ.", "Nein. Die Tasche ist nicht vor ihm."), label("لَيْسَ + ظَرْفُ الْمَكَانِ (مَنْصُوبٌ) + اسْمٌ مَجْرُورٌ / ضَمِيرٌ", "لَيْسَ / لَيْسَتْ + Ortsadverb + Nomen oder Pronomen")],
    ],
  },
];
const Q_ZARF: TableQuiz[] = [
  { id: "qc1", prompt: "„hinter“", options: ["أَمَامَ", "خَلْفَ", "فَوْقَ"], answer: 1 },
  { id: "qc2", prompt: "„unter ihm“", options: ["تَحْتَهُ", "فَوْقَهُ", "خَلْفَهُ"], answer: 0 },
  { id: "qc3", prompt: "„rechts von dir“ (zu einem Mann)", options: ["يَسَارَكَ", "يَمِينَكِ", "يَمِينَكَ"], answer: 2 },
  { id: "qc4", prompt: "Das Nomen nach أَمَامَ: أَمَامَ …", options: ["الْقَلَمُ", "الْقَلَمِ", "الْقَلَمَ"], answer: 1 },
  { id: "qc5", prompt: "„Nein. Die Tasche ist nicht vor ihm.“", options: ["لَا. الْحَقِيبَةُ لَيْسَتْ أَمَامَهُ.", "لَا. الْحَقِيبَةُ لَيْسَ أَمَامَهُ.", "لَا. الْحَقِيبَةُ لَيْسَتْ أَمَامُهُ."], answer: 0 },
  { id: "qc6", prompt: "„zwischen“", options: ["بَيْنَ", "حَوْلَ", "وَسَط"], answer: 0 },
];

// ------------------------------------------------------------------ p. 90 · مثال (CD 15, 16) – the book's table turned (one row per pronoun)
const ZARF_COLUMNS = [
  { arabic: "الضَّمِيرُ", german: "Pronomen" },
  { arabic: "أَمَامَ", german: "vor" },
  { arabic: "خَلْفَ", german: "hinter" },
  { arabic: "عَلَى", german: "auf" },
  { arabic: "فَوْقَ", german: "über" },
  { arabic: "بِجَانِبِ", german: "neben" },
];
const zp = (pronoun: string, german: string, suffix: string, ala: string, bi: string): TableCell[] => [cell(pronoun, german), cell(`أَمَامَ${suffix}`), cell(`خَلْفَ${suffix}`), cell(ala), cell(`فَوْقَ${suffix}`), cell(bi)];
const RULE_ZARF_PRONOUNS: TableBlock[] = [
  {
    id: "zp-1",
    titleArabic: "مِثَالٌ: ظَرْفُ الْمَكَانِ + الضَّمِيرُ (أَنَا، نَحْنُ، أَنْتَ …)",
    title: "Ortsadverb + Pronomen: ich, wir, du, ihr",
    columns: ZARF_COLUMNS,
    rows: [
      [cell("أَنَا", "ich"), cell("أَمَامِي"), cell("خَلْفِي"), cell("عَلَيَّ"), cell("فَوْقِي"), cell("بِجَانِبِي")],
      zp("نَحْنُ", "wir", "نَا", "عَلَيْنَا", "بِجَانِبِنَا"),
      zp("أَنْتَ", "du (m)", "كَ", "عَلَيْكَ", "بِجَانِبِكَ"),
      zp("أَنْتِ", "du (f)", "كِ", "عَلَيْكِ", "بِجَانِبِكِ"),
      zp("أَنْتُمَا", "ihr beide (m/f)", "كُمَا", "عَلَيْكُمَا", "بِجَانِبِكُمَا"),
      zp("أَنْتُمْ", "ihr (m)", "كُمْ", "عَلَيْكُمْ", "بِجَانِبِكُمْ"),
      zp("أَنْتُنَّ", "ihr (f)", "كُنَّ", "عَلَيْكُنَّ", "بِجَانِبِكُنَّ"),
    ],
    note: "Das Buch hat أَنْتُمَا zweimal (Männer und Frauen) – die Formen sind gleich.",
  },
  {
    id: "zp-2",
    titleArabic: "ظَرْفُ الْمَكَانِ + الضَّمِيرُ (هُوَ، هِيَ، هُمَا …)",
    title: "Ortsadverb + Pronomen: er, sie",
    columns: ZARF_COLUMNS,
    rows: [
      zp("هُوَ", "er", "هُ", "عَلَيْهِ", "بِجَانِبِهِ"),
      zp("هِيَ", "sie", "هَا", "عَلَيْهَا", "بِجَانِبِهَا"),
      zp("هُمَا", "sie beide (m/f)", "هُمَا", "عَلَيْهِمَا", "بِجَانِبِهِمَا"),
      zp("هُمْ", "sie (m)", "هُمْ", "عَلَيْهِمْ", "بِجَانِبِهِمْ"),
      zp("هُنَّ", "sie (f)", "هُنَّ", "عَلَيْهِنَّ", "بِجَانِبِهِنَّ"),
    ],
    note: "Nach عَلَيْـ und بِجَانِبِـ wird ـهُ zu ـهِ (عَلَيْهِ، بِجَانِبِهِ), ـهُمْ zu ـهِمْ. Das Buch hat هُمَا zweimal – die Formen sind gleich.",
  },
];
const Q_ZARF_PRONOUNS: TableQuiz[] = [
  { id: "qd1", prompt: "„vor mir“", options: ["أَمَامَكَ", "أَمَامَنَا", "أَمَامِي"], answer: 2 },
  { id: "qd2", prompt: "„auf dir“ (zu einer Frau)", options: ["عَلَيْكَ", "عَلَيْكِ", "عَلَيْهَا"], answer: 1 },
  { id: "qd3", prompt: "„neben uns“", options: ["بِجَانِبِي", "بِجَانِبِنَا", "بِجَانِبِهِمْ"], answer: 1 },
  { id: "qd4", prompt: "„hinter ihnen“ (Männer)", options: ["خَلْفَهُمْ", "خَلْفَهُنَّ", "خَلْفَكُمْ"], answer: 0 },
  { id: "qd5", prompt: "„über ihr“", options: ["فَوْقَهُ", "فَوْقَهَا", "فَوْقَكِ"], answer: 1 },
];

// ------------------------------------------------------------------ p. 91 · تدريب ١: "أكمل الجمل الآتية بحروف الجر"
// (the book prints "حوالي عشرون" – after حَوَالَيْ the number is in the genitive: عِشْرِينَ)
const PREPOSITIONS: ClozeItem[] = [
  one("pr1", "١", ["الْمَسَافَةُ ", g(["مِنَ"], ["عَنِ", "فِي"]), " الْقَاهِرَةِ الْجَدِيدَةِ ", g(["إِلَى", "حَتَّى"], ["عَلَى"]), " وَسَطِ الْمَدِينَةِ حَوَالَيْ عِشْرِينَ كِيلُومِتْرًا."]),
  one("pr2", "٢", ["سِعْرُ تَذْكَرَةِ الْقِطَارِ ", g(["مِنَ"], ["مَعَ", "عَلَى"]), " الْقَاهِرَةِ ", g(["إِلَى", "حَتَّى"], ["عَنِ"]), " الْإِسْكَنْدَرِيَّةِ حَوَالَيْ ٤٠ جُنَيْهًا."]),
  one("pr3", "٣", ["يَسْأَلُ أَبِي بَائِعَ الْجَرَائِدِ ", g(["عَنْ"], ["إِلَى", "مَعَ"]), " جَرِيدَةِ الْمِصْرِي الْيَوْم كُلَّ صَبَاحٍ."]),
  one("pr4", "٤", ["أُسَافِرُ أَحْيَانًا إِلَى مَدِينَةِ شَرْمِ الشَّيْخِ ", g(["بِالطَّائِرَةِ"], ["مِنَ الطَّائِرَةِ", "عَنِ الطَّائِرَةِ"]), "."], "Wie reise ich? – mit بِـ."),
  one("pr5", "٥", ["أَرْكَبُ ", g(["مَعَ"], ["عَنْ", "فِي"]), " زَمِيلِي سَيَّارَتَهُ ", g(["إِلَى", "حَتَّى"], ["عَنِ", "عَلَى"]), " الْعَمَلِ."]),
  one("pr6", "٦", ["الدَّبَّاسَةُ ", g(["عَلَى", "فِي"], ["إِلَى", "مَعَ"]), " الْمَكْتَبِ يَا أَحْمَد."]),
  one("pr7", "٧", ["مَحْفَظَةُ النُّقُودِ ", g(["فِي", "عَلَى"], ["إِلَى", "مَعَ"]), " الدُّولَابِ يَا زَيْنَب."]),
];

// ------------------------------------------------------------------ p. 91–92 · تدريب ٢: "اقرأ وأكمل الحوارات بظرف المكان المناسب كالمثال"
const PLACES_DIALOGUES: ClozeItem[] = [
  {
    id: "pd1",
    image: { src: `${IMG}/club-cafe.svg`, alt: "Im Klub: Ein Ehepaar sitzt im Café und sucht seine Töchter; hinter dem Tennisplatz spielen zwei Mädchen auf der Schaukel.", wide: true },
    hint: "حِوَارٌ ١: فِي النَّادِي – die ersten vier Zeilen sind das Beispiel des Buches.",
    lines: [
      { label: "الزَّوْجُ", parts: ["يَا سُعَاد، أَيْنَ ابْنَتُنَا؟"] },
      { label: "سُعَاد", parts: ["خَلْفَ الشَّجَرَةِ."] },
      { label: "الزَّوْجُ", parts: ["لَا. هِيَ لَيْسَتْ خَلْفَهَا، أَيْنَ هِيَ؟"] },
      { label: "سُعَاد", parts: ["رُبَّمَا مَعَ أَوْلَادِ عَمِّهَا."] },
      { label: "الزَّوْجُ", parts: ["لَا. هِيَ ", g(["لَيْسَتْ مَعَهُمْ"], ["لَيْسَتْ مَعَهَا", "لَيْسَ مَعَهُمْ"]), "، أَيْنَ هِيَ؟"] },
    ],
  },
  {
    id: "pd2",
    lines: [
      { label: "سُعَاد", parts: ["إِمْ .. أَمَامَ مَلْعَبِ التِّنِسِ."] },
      { label: "الزَّوْجُ", parts: ["لَا. هِيَ ", g(["لَيْسَتْ أَمَامَهُ"], ["لَيْسَتْ أَمَامَهَا", "لَيْسَتْ خَلْفَهُ"]), "، أَيْنَ هِيَ؟"] },
    ],
  },
  {
    id: "pd3",
    hint: "Das Buch gibt keine Lösung: das Ortsadverb mit Pronomen (فَوْقَهَا) und das mit dem Nomen (فَوْقَ الْأُرْجُوحَةِ) zählen beide.",
    lines: [
      { label: "سُعَاد", parts: ["إِمْ .. رُبَّمَا فَوْقَ الْأُرْجُوحَةِ وَرَاءَ أُخْتِهَا."] },
      { label: "الزَّوْجُ", parts: ["آهٍ .. الْحَمْدُ لِلَّهِ، هِيَ هُنَاكَ ", g(["فَوْقَهَا", "فَوْقَ الْأُرْجُوحَةِ"], ["تَحْتَهَا"]), " وَ", g(["وَرَاءَهَا", "وَرَاءَ أُخْتِهَا"], ["أَمَامَهَا"]), "."] },
    ],
  },
  {
    id: "pd4",
    image: { src: `${IMG}/director-office.svg`, alt: "Im Büro: Der Direktor sitzt am Schreibtisch und fragt nach einem Ordner; die Sekretärin steht neben dem Aktenschrank und zeigt auf einen Aktenstapel.", wide: true },
    hint: "حِوَارٌ ٢: فِي الْمَكْتَبِ – der Direktor fragt seine Sekretärin Ihsan.",
    lines: [
      { label: "الْمُدِيرُ", parts: ["أَيْنَ مَلَفُّ شَرِكَةِ الْجُمْهُورِيَّةِ يَا إِحْسَان؟"] },
      { label: "السِّكْرِتِيرَةُ", parts: ["عَلَى الْمَكْتَبِ يَا سَيِّدِي أَوْ بِجَانِبِ الْكُمْبْيُوتَرِ!"] },
      { label: "الْمُدِيرُ", parts: ["لَا. الْمَلَفُّ لَيْسَ ", g(["عَلَيْهِ"], ["عَلَيْهَا", "إِلَيْهِ"]), " أَوْ ", g(["بِجَانِبِ"], ["بَيْنَ", "تَحْتَ"]), " الْكُمْبْيُوتَرِ!"] },
    ],
  },
  {
    id: "pd5",
    hint: "الْمَلَفَّاتُ (Dinge im Plural) – das Pronomen ist ـهَا.",
    lines: [
      { label: "السِّكْرِتِيرَةُ", parts: ["رُبَّمَا بَيْنَ هَذِهِ الْمَلَفَّاتِ؟"] },
      { label: "الْمُدِيرُ", parts: ["آه. هَذَا صَحِيحٌ! هُوَ ", g(["بَيْنَهَا"], ["بَيْنَهُ", "بَيْنَهُمْ"]), ". وَأَيْنَ تَقْرِيرُ مُهَنْدِسِ هَيْئَةِ الطَّاقَةِ النَّوَوِيَّةِ؟"] },
    ],
  },
  {
    id: "pd6",
    lines: [
      { label: "السِّكْرِتِيرَةُ", parts: [g(["فِي"], ["عَنِ", "مَعَ"]), " الدُّرْجِ وَ", g(["عَلَى", "فِي"], ["مَعَ"]), " الْكُمْبْيُوتَرِ فِي مَوْقِعِ مَلَفَّاتِ هَيْئَةِ الطَّاقَةِ النَّوَوِيَّةِ."] },
      {
        label: "الْمُدِيرُ",
        parts: ["آه. نَعَمْ. التَّقْرِيرُ ", g(["فِي"], ["عَنِ", "مَعَ"]), " الدُّرْجِ وَ", g(["فِي"], ["عَنْ", "إِلَى"]), " مَوْقِعِ مَلَفَّاتِ هَيْئَةِ الطَّاقَةِ النَّوَوِيَّةِ ", g(["عَلَى", "فِي"], ["مَعَ"]), " الْكُمْبْيُوتَرِ، التَّقْرِيرُ كُلُّهُ ", g(["هُنَا", "هُنَاكَ"], ["عَلَيْهِمْ"]), "."],
      },
    ],
  },
];

// ------------------------------------------------------------------ p. 92–93 · تدريب ٣: "أكمل بحرف جر أو ظرف مكان مناسب" (no key: the model is one good answer)
const PREP_OR_ADVERB: FreeGapItem[] = [
  { id: "pa1", number: "١", parts: ["ابْنَةُ خَالِي مُسَافِرَةٌ", null, "بُون – طَائِرَةُ لُوفْتْهَانْزَا – لِلْحُصُولِ", null, "شَهَادَةِ الدُّكْتُورَاه."], gaps: [{ model: "إِلَى" }, { model: "عَلَى" }] },
  { id: "pa2", number: "٢", parts: ["مَبْنَى هَيْئَةِ الطَّاقَةِ النَّوَوِيَّةِ", null, "ضُبَّاطُ أَمْنٍ."], gaps: [{ model: "أَمَامَهُ" }] },
  { id: "pa3", number: "٣", parts: ["قِسْمُ الشُّرْطَةِ", null, "سَيَّارَاتُ شُرْطَةٍ كَثِيرَةٌ."], gaps: [{ model: "أَمَامَهُ" }] },
  { id: "pa4", number: "٤", parts: ["بَابُ السِّينِمَا", null, "إِشَارَةُ مُرُورٍ إِلِكْتْرُونِيَّةٌ."], gaps: [{ model: "أَمَامَهُ" }] },
  { id: "pa5", number: "٥", parts: ["الْمَكْتَبُ", null, "مَلَفَّاتٌ ضَخْمَةٌ وَلَكِنْ لِلْأَسَفِ لَيْسَ", null, "كُمْبْيُوتَرَاتٌ كَافِيَةٌ."], gaps: [{ model: "فِيهِ" }, { model: "فِيهِ" }] },
  { id: "pa6", number: "٦", parts: ["الْحَمْدُ لِلَّهِ، بَائِعُ الْجَرَائِدِ", null, "جَرِيدَتِي الْمُفَضَّلَةُ الْمِصْرِي الْيَوْم."], gaps: [{ model: "مَعَهُ" }] },
  { id: "pa7", number: "٧", parts: ["ابْنِي يَجْلِسُ", null, "الْأُرْجُوحَةِ كَثِيرًا، هُوَ يُحِبُّ الْجُلُوسَ", null, "طُوَالَ الْيَوْمِ."], gaps: [{ model: "عَلَى" }, { model: "عَلَيْهَا" }] },
  { id: "pa8", number: "٨", parts: ["يَا إِلَهِي! يَجْلِسُ", null, "فِي الْمَسْرَحِ رَجُلٌ مُزْعِجٌ وَصَوْتُهُ عَالٍ جِدًّا."], gaps: [{ model: "خَلْفِي" }] },
  {
    id: "pa9",
    number: "٩",
    parts: ["الْمَسَافَةُ", null, "الْقَاهِرَةِ", null, "أَسْوَان حَوَالَيْ ١٠٠٠ كِيلُومِتْر وَمُدَّةُ السَّفَرِ إِلَيْهَا حَوَالَيِ اثْنَتَيْ عَشْرَةَ سَاعَةً", null, "الْقِطَارِ."],
    gaps: [{ model: "مِنَ" }, { model: "إِلَى" }, { model: "بِـ" }],
  },
  { id: "pa10", number: "١٠", parts: ["يَا لَيْلَى، التِّلِيفِزْيُون", null, "نَظَّارَتِي فَقَطْ! أَيْنَ تَقْرِيرُ الطَّبِيبِ؟ هُوَ لَيْسَ", null, "أَوْ", null, "."], gaps: [{ model: "عَلَيْهِ" }, { model: "عَلَيْهِ" }, { model: "بِجَانِبِهِ" }] },
  { id: "pa11", number: "١١", parts: ["مَبْنَى التِّلِيفِزْيُون الْمِصْرِيِّ", null, "سَاحَةُ انْتِظَارٍ كَبِيرَةٌ وَ", null, "فُنْدُقُ رَمْسِيس هِيلْتُون."], gaps: [{ model: "أَمَامَهُ" }, { model: "بِجَانِبِهِ" }] },
  { id: "pa12", number: "١٢", parts: ["اِحْتَرِسْ يَا مَجْدِي!!", null, "سَيَّارَةٌ مُسْرِعَةٌ."], gaps: [{ model: "خَلْفَكَ" }] },
  { id: "pa13", number: "١٣", parts: ["عَمَّتِي تَسْكُنُ", null, "جَدَّتِي", null, "بَيْتٍ كَبِيرٍ وَمُضِيءٍ", null, "حُجُرَاتٌ كَثِيرَةٌ", null, "الرِّيفِ."], gaps: [{ model: "مَعَ" }, { model: "فِي" }, { model: "فِيهِ" }, { model: "فِي" }] },
  { id: "pa14", number: "١٤", parts: ["غُرْفَةُ نَوْمِ عَمَّتِي", null, "نَافِذَةٌ وَاسِعَةٌ", null, "شَجَرَةُ تُفَّاحٍ ضَخْمَةٌ. الْبَيْتُ", null, "سُورٌ وَأَشْجَارٌ جَمِيلَةٌ."], gaps: [{ model: "فِيهَا" }, { model: "أَمَامَهَا" }, { model: "حَوْلَهُ" }] },
  { id: "pa15", number: "١٥", parts: ["حَدِيقَةُ الْبَيْتِ", null, "نَافُورَةٌ رَائِعَةٌ وَ", null, "زُهُورٌ مُلَوَّنَةٌ يَمِينًا وَشِمَالًا."], gaps: [{ model: "فِيهَا" }, { model: "حَوْلَهَا" }] },
];

// ------------------------------------------------------------------ p. 94–95 · نص الاستماع لتدريب (٤) (CD 17)
const station: Dialogue = {
  id: "a2-4-station",
  scene: { src: `${IMG}/tahrir-scene.svg`, alt: "Am Tahrir-Platz zeigt ein junger Mann einer Touristin mit Sonnenhut etwas auf einem Stadtplan; hinter ihnen das Verwaltungsgebäude Al-Mugamma und eine ägyptische Flagge." },
  intro: "Am Tahrir-Platz in der Innenstadt von Kairo fragt eine Touristin einen jungen Mann nach dem Bahnhof und nach Buchhandlungen.",
  speakers: [sp("saiha", "Die Touristin", "female-1", "Eine Touristin mit Sonnenhut"), sp("rajul", "Der Mann", "male-1", "Ein junger Mann")],
  lines: [
    dl("a2-4-d1-1", "saiha", "أَيْنَ مَحَطَّةُ الْقِطَارِ مِنْ فَضْلِكَ؟", "Wo ist bitte der Bahnhof?"),
    dl(
      "a2-4-d1-2",
      "rajul",
      "اِمْشِي فِي شَارِعِ رَمْسِيس إِلَى آخِرِ الشَّارِعِ حَتَّى مَيْدَانِ رَمْسِيس، هُنَاكَ مَحَطَّةُ الْقِطَارِ عَلَى يَسَارِكِ. أَمَامَهَا حَدِيقَةٌ كَبِيرَةٌ وَجَامِعٌ ضَخْمٌ عَبْرَ الشَّارِعِ.",
      "Gehen Sie die Ramses-Straße bis zum Ende, bis zum Ramses-Platz; dort ist der Bahnhof links von Ihnen. Vor ihm ist ein großer Park und auf der anderen Straßenseite eine riesige Moschee."
    ),
    dl("a2-4-d1-3", "saiha", "وَكَيْفَ أَصِلُ هُنَاكَ؟", "Und wie komme ich dorthin?"),
    dl("a2-4-d1-4", "rajul", "اِرْكَبِي تَاكْسِي أَوْ أُوتُوبِيس.", "Nehmen Sie ein Taxi oder einen Bus."),
    dl("a2-4-d1-5", "saiha", "وَهَلْ فِيهِ تُوك تُوك؟", "Und gibt es ein Tuk-Tuk?"),
    dl(
      "a2-4-d1-6",
      "rajul",
      "لَيْسَ فِي وَسَطِ الْمَدِينَةِ تُوك تُوك، وَلَكِنْ يُمْكِنُ بِمِتْرُو الْأَنْفَاقِ، مَحَطَّةُ السَّادَاتِ بِجَانِبِكِ عَلَى يَمِينِكِ.",
      "In der Innenstadt gibt es kein Tuk-Tuk, aber es geht mit der U-Bahn; die Station Sadat ist neben Ihnen, rechts von Ihnen."
    ),
    dl("a2-4-d1-7", "saiha", "وَأَيْنَ الْمَكْتَبَاتُ الْمَشْهُورَةُ بِكُتُبِ اللُّغَةِ الْعَرَبِيَّةِ؟", "Und wo sind die Buchhandlungen, die für Bücher über die arabische Sprache bekannt sind?"),
    dl(
      "a2-4-d1-8",
      "rajul",
      "أَمَامَكِ وَعَلَى يَسَارِكِ، اِمْشِي فِي شَارِعِ مُحَمَّد مَحْمُود ثُمَّ يَمِينَكِ شَارِعُ الشَّيْخِ رَيْحَان، هُنَاكَ مَكْتَبَةُ الْجَامِعَةِ الْأَمْرِيكِيَّةِ وَبَابُهَا الرَّئِيسِيُّ رَقْمُ ١١٣.",
      "Vor Ihnen und links: Gehen Sie die Mohammed-Mahmud-Straße entlang, dann rechts ist die Scheich-Rihan-Straße; dort ist die Buchhandlung der Amerikanischen Universität, ihr Haupteingang ist Nummer 113."
    ),
    dl("a2-4-d1-9", "saiha", "وَهَلْ هُنَاكَ مَكْتَبَاتٌ أُخْرَى؟", "Und gibt es noch andere Buchhandlungen?"),
    dl(
      "a2-4-d1-10",
      "rajul",
      "نَعَمْ. اِمْشِي فِي شَارِعِ عَبْدِ الْخَالِقِ ثَرْوَت يَسَارَكِ عِنْدَ التَّقَاطُعِ مَعَ شَارِعِ عَدْلِي، هُنَاكَ مَكْتَبَاتٌ كَثِيرَةٌ عَلَى يَمِينِكِ وَيَسَارِكِ وَعَلَى النَّاصِيَةِ أَيْضًا.",
      "Ja. Gehen Sie links in die Abdel-Khalek-Tharwat-Straße bis zur Kreuzung mit der Adli-Straße; dort sind viele Buchhandlungen rechts und links von Ihnen und auch an der Ecke."
    ),
    dl("a2-4-d1-11", "saiha", "وَكَيْفَ أَصِلُ هُنَاكَ؟", "Und wie komme ich dorthin?"),
    dl("a2-4-d1-12", "rajul", "بِالتَّاكْسِي أَوِ امْشِي، الْمَسَافَةُ قَصِيرَةٌ جِدًّا.", "Mit dem Taxi – oder gehen Sie zu Fuß, es ist sehr nah."),
  ],
};
// p. 93–94 · "اسمع الحوار ثم أجب" ١–٣ and "اسمع مرة أخرى وأجب" ٤–٦
const STATION_QUESTIONS: QuizItem[] = [
  {
    id: "sq1",
    section: { arabic: "اِسْمَعِ الْحِوَارَ ثُمَّ أَجِبْ عَلَى الْأَسْئِلَةِ:", german: "Hör den Dialog und beantworte die Fragen:" },
    arabic: "تَسْأَلُ السَّائِحَةُ أَوَّلًا عَنْ … أَيْنَ هَذَا الْمَكَانُ؟",
    german: "Wonach fragt die Touristin zuerst? Wo ist dieser Ort?",
    note: "Der Mann: … حَتَّى مَيْدَانِ رَمْسِيس، هُنَاكَ مَحَطَّةُ الْقِطَارِ عَلَى يَسَارِكِ.",
    questions: [mc("Wonach fragt sie zuerst?", "مَحَطَّةِ الْقِطَارِ", ["مِتْرُو الْأَنْفَاقِ", "الْمَكْتَبَاتِ"]), mc("Wo ist dieser Ort?", "فِي مَيْدَانِ رَمْسِيس، عَلَى يَسَارِهَا", ["فِي شَارِعِ مُحَمَّد مَحْمُود", "بِجَانِبِ مَحَطَّةِ السَّادَاتِ"])],
  },
  {
    id: "sq2",
    arabic: "تَسْأَلُ السَّائِحَةُ ثَانِيًا عَنْ … الْمَشْهُورَةِ بِكُتُبِ …",
    german: "Wonach fragt die Touristin dann?",
    note: "Die Touristin: وَأَيْنَ الْمَكْتَبَاتُ الْمَشْهُورَةُ بِكُتُبِ اللُّغَةِ الْعَرَبِيَّةِ؟",
    questions: [mc("Antwort", "الْمَكْتَبَاتِ … اللُّغَةِ الْعَرَبِيَّةِ", ["الْمَحَطَّاتِ … اللُّغَةِ الْإِنْجِلِيزِيَّةِ", "الْمَكْتَبَاتِ … اللُّغَةِ الْإِنْجِلِيزِيَّةِ"])],
  },
  {
    id: "sq3",
    arabic: "لَيْسَ فِي وَسَطِ مَدِينَةِ الْقَاهِرَةِ … وَلَكِنْ …",
    german: "In der Innenstadt von Kairo gibt es kein …, aber …",
    note: "Der Mann: لَيْسَ فِي وَسَطِ الْمَدِينَةِ تُوك تُوك، وَلَكِنْ يُمْكِنُ بِمِتْرُو الْأَنْفَاقِ.",
    questions: [mc("Antwort", "تُوك تُوك … مِتْرُو الْأَنْفَاقِ", ["تَاكْسِي … تُوك تُوك", "أُوتُوبِيس … تَاكْسِي"])],
  },
  {
    id: "sq4",
    section: { arabic: "اِسْمَعْ مَرَّةً أُخْرَى وَأَجِبْ:", german: "Hör noch einmal und antworte:" },
    arabic: "كَيْفَ تَصِلُ السَّائِحَةُ إِلَيْهِ (إِلَى مَحَطَّةِ الْقِطَارِ)؟",
    german: "Wie kommt die Touristin zum Bahnhof?",
    note: "Der Mann: اِمْشِي فِي شَارِعِ رَمْسِيس إِلَى آخِرِ الشَّارِعِ حَتَّى مَيْدَانِ رَمْسِيس … اِرْكَبِي تَاكْسِي أَوْ أُوتُوبِيس.",
    questions: [mc("Antwort", "تَمْشِي فِي شَارِعِ رَمْسِيس حَتَّى مَيْدَانِ رَمْسِيس، أَوْ تَرْكَبُ تَاكْسِي أَوْ أُوتُوبِيس", ["تَمْشِي فِي شَارِعِ عَدْلِي ثُمَّ يَمِينَهَا", "تَرْكَبُ تُوك تُوك فِي وَسَطِ الْمَدِينَةِ"])],
  },
  {
    id: "sq5",
    arabic: "أَيْنَ مَكْتَبَةُ الْجَامِعَةِ الْأَمْرِيكِيَّةِ؟",
    german: "Wo ist die Buchhandlung der Amerikanischen Universität?",
    note: "Der Mann: اِمْشِي فِي شَارِعِ مُحَمَّد مَحْمُود ثُمَّ يَمِينَكِ شَارِعُ الشَّيْخِ رَيْحَان، هُنَاكَ مَكْتَبَةُ الْجَامِعَةِ الْأَمْرِيكِيَّةِ.",
    questions: [mc("Antwort", "فِي شَارِعِ الشَّيْخِ رَيْحَان، وَبَابُهَا الرَّئِيسِيُّ رَقْمُ ١١٣", ["فِي مَيْدَانِ رَمْسِيس، أَمَامَ الْجَامِعِ", "فِي شَارِعِ عَدْلِي، عَلَى النَّاصِيَةِ"])],
  },
  {
    id: "sq6",
    arabic: "هَلْ هُنَاكَ مَكْتَبَاتٌ أُخْرَى قَرِيبَةٌ مِنَ الْمَيْدَانِ؟",
    german: "Gibt es andere Buchhandlungen nahe dem Platz?",
    note: "Der Mann: نَعَمْ. اِمْشِي فِي شَارِعِ عَبْدِ الْخَالِقِ ثَرْوَت … عِنْدَ التَّقَاطُعِ مَعَ شَارِعِ عَدْلِي، هُنَاكَ مَكْتَبَاتٌ كَثِيرَةٌ.",
    questions: [mc("Antwort", "نَعَمْ، فِي شَارِعِ عَبْدِ الْخَالِقِ ثَرْوَت عِنْدَ التَّقَاطُعِ مَعَ شَارِعِ عَدْلِي", ["لَا، لَيْسَ هُنَاكَ مَكْتَبَاتٌ أُخْرَى", "نَعَمْ، فِي مَيْدَانِ رَمْسِيس بِجَانِبِ الْمَحَطَّةِ"])],
  },
];
const WAY_WORDS = ["اِمْشِي", "إِلَى آخِرِ الشَّارِعِ", "حَتَّى", "ثُمَّ", "عَلَى يَسَارِكِ", "عَلَى يَمِينِكِ", "أَمَامَكِ", "بِجَانِبِكِ", "عَبْرَ الشَّارِعِ", "عَلَى النَّاصِيَةِ", "عِنْدَ التَّقَاطُعِ"];

// ------------------------------------------------------------------ p. 95 · تدريب ٥: "املأ الفراغ بكلمة من الكلمات الجديدة في النص"
// (sentence 1: after يُعْتَبَرُ the book prints "واحد" – the predicate is in the accusative: وَاحِدًا)
const NEW_WORDS: ClozeItem[] = [
  one("nw1", "١", [g(["يُعْتَبَرُ"]), " مَيْدَانُ رَمْسِيس وَاحِدًا مِنَ الْمَيَادِينِ الرَّئِيسِيَّةِ فِي مَدِينَةِ الْقَاهِرَةِ."]),
  one("nw2", "٢", ["مَبْنَى الْأُوبِرَا الْمِصْرِيَّةِ ", g(["عَبْرَ"]), " النِّيلِ وَبَعْدَ كُوبْرِي قَصْرِ النِّيلِ."]),
  one("nw3", "٣", ["اِسْتَخْدِمْ خَرِيطَةً لِوَسَطِ الْقَاهِرَةِ لِتَعْرِفَ ", g(["مَوَاقِعَ الْأَمَاكِنِ"]), " الْمُهِمَّةِ وَالرَّئِيسِيَّةِ بِالْمَدِينَةِ."]),
  one("nw4", "٤", [g(["مَقَرُّ"]), " الْبَيْتِ الْأَبْيَضِ فِي مَدِينَةِ وَاشِنْطُن، أَمَامَهُ حَدِيقَةٌ كَبِيرَةٌ."]),
  one("nw5", "٥", ["الْأُرْدُنُّ عُضْوٌ فِي ", g(["جَامِعَةِ الدُّوَلِ الْعَرَبِيَّةِ"]), "."]),
  one("nw6", "٦", ["إِذَا وَقَفْتَ أَمَامَ الْمَتْحَفِ الْمِصْرِيِّ يَكُونُ فُنْدُقُ النِّيلِ خَلْفَكَ ", g(["مُبَاشَرَةً"]), "."]),
  one("nw7", "٧", ["عِنْدِي أَنْفْلُوَنْزَا شَدِيدَةٌ ", g(["لِأَنَّ"]), " بَيْتِي بَارِدٌ جِدًّا وَلَيْسَ عِنْدِي مِدْفَأَةٌ."]),
  one("nw8", "٨", ["مَبْنَى مُجَمَّعِ التَّحْرِيرِ ", g(["أَحَدُ مَبَانِي"]), " الْحُكُومَةِ الْمِصْرِيَّةِ."]),
  one("nw9", "٩", ["مَبْنَى السِّفَارَةِ الْمِصْرِيَّةِ فِي سْتُوكْهُولْم عَاصِمَةِ السُّوَيْدِ هُوَ وَاحِدٌ مِنْ مَبَانِي ", g(["وَزَارَةِ الْخَارِجِيَّةِ"]), " فِي هَذِهِ الْعَاصِمَةِ."]),
  one("nw10", "١٠", ["مَيْدَانُ التَّحْرِيرِ ", g(["يَتَفَرَّعُ مِنْهُ"]), " شَوَارِعُ كَثِيرَةٌ مُهِمَّةٌ."]),
];

// ------------------------------------------------------------------ p. 98 · النص: ميدان التحرير (CD 18)
const TAHRIR: PhraseItem[] = [
  ph("a2-4-m-1", "مِنْ أَكْبَرِ مَيَادِينِ الْقَاهِرَةِ. بِهِ كَثِيرٌ مِنَ الْأَمَاكِنِ الشَّهِيرَةِ.", "(Der Tahrir-Platz ist) einer der größten Plätze Kairos. An ihm liegen viele bekannte Orte."),
  ph(
    "a2-4-m-2",
    "إِذَا وَقَفْتَ فِي وَسَطِ الْمَيْدَانِ يَكُونُ عَلَى شِمَالِكَ الْمَتْحَفُ الْمِصْرِيُّ وَخَلْفَكَ فُنْدُقٌ وَأَمَامَهُ الْجَامِعَةُ الْأَمْرِيكِيَّةُ بِالْقَاهِرَةِ عَبْرَ الْمَيْدَانِ.",
    "Wenn du in der Mitte des Platzes stehst, ist links von dir das Ägyptische Museum, hinter dir ein Hotel und ihm gegenüber, auf der anderen Seite des Platzes, die Amerikanische Universität in Kairo."
  ),
  ph(
    "a2-4-m-3",
    "عَلَى يَمِينِكَ مُجَمَّعُ التَّحْرِيرِ، وَمَقَرُّ جَامِعَةِ الدُّوَلِ الْعَرَبِيَّةِ خَلْفَهُ عَلَى النِّيلِ مُبَاشَرَةً، وَأَيْضًا أَحَدُ مَبَانِي وَزَارَةِ الْخَارِجِيَّةِ الْمِصْرِيَّةِ.",
    "Rechts von dir ist der Mugamma at-Tahrir; dahinter, direkt am Nil, der Sitz der Arabischen Liga und auch eines der Gebäude des ägyptischen Außenministeriums."
  ),
  ph("a2-4-m-4", "يُعْتَبَرُ مَيْدَانُ التَّحْرِيرِ مِنَ الْمَيَادِينِ الْمُهِمَّةِ فِي وَسَطِ الْقَاهِرَةِ", "Der Tahrir-Platz gilt als einer der wichtigen Plätze in der Innenstadt von Kairo,"),
  ph(
    "a2-4-m-5",
    "لِأَنَّهُ يَتَفَرَّعُ مِنْهُ وَإِلَيْهِ شَوَارِعُ وَمَيَادِينُ رَئِيسِيَّةٌ فِي الْعَاصِمَةِ الْمِصْرِيَّةِ الْقَاهِرَةِ.",
    "weil von ihm und zu ihm Hauptstraßen und Hauptplätze der ägyptischen Hauptstadt Kairo führen."
  ),
];
// "منها: (استخدم الخريطة)" – the book prints "شارع محمد محمود بسيوني"; on its map these are two streets
const STREETS = [
  "شَارِعُ الْبُسْتَانِ – شَارِعُ مُحَمَّد مَحْمُود – شَارِعُ مَحْمُود بَسْيُونِي – شَارِعُ الشَّيْخِ رَيْحَان",
  "شَارِعُ طَلْعَت حَرْب – شَارِعُ التَّحْرِيرِ – شَارِعُ قَصْرِ النِّيلِ",
  "شَارِعُ الْفَلَكِي – شَارِعُ قَصْرِ الْعَيْنِي – مَيْدَانُ طَلْعَت حَرْب",
  "شَارِعُ شَامْبِلْيُون – شَارِعُ عَبْدِ الْخَالِقِ ثَرْوَت – مَيْدَانُ الشَّهِيدِ عَبْدِ الْمُنْعِمِ رِيَاض",
];
const TAHRIR_FIRST: QuizItem[] = [
  { id: "tq1", arabic: "أَيْنَ مَيْدَانُ التَّحْرِيرِ؟", german: "Wo ist der Tahrir-Platz?", note: "Im Text: يُعْتَبَرُ مَيْدَانُ التَّحْرِيرِ مِنَ الْمَيَادِينِ الْمُهِمَّةِ فِي وَسَطِ الْقَاهِرَةِ.", questions: [mc("Antwort", "فِي وَسَطِ الْقَاهِرَةِ", ["فِي الْإِسْكَنْدَرِيَّةِ", "فِي مَدِينَةِ صَنْعَاءَ"])] },
];
const RIGHT = "صَحِيحٌ ✓";
const WRONG = "خَطَأٌ ✗";
const tf = (id: string, arabic: string, german: string, ok: boolean, note: string, section?: QuizItem["section"]): QuizItem => ({ id, ...(section ? { section } : {}), arabic, german, note, questions: [{ prompt: "Richtig oder falsch?", options: [RIGHT, WRONG], answer: ok ? 0 : 1 }] });
// (٥: the book prints «مقر جامعة الدول العربية خلفه مجمع التحرير» – read word for word it says the opposite of the text;
//  the app asks what the book means: the League is behind the Mugamma)
const TAHRIR_TF: QuizItem[] = [
  tf("tt1", "الْمَيْدَانُ فِي مَدِينَةِ صَنْعَاءَ.", "Der Platz ist in Sanaa.", false, "Der Platz ist in Kairo – صَنْعَاءُ ist die Hauptstadt des Jemen."),
  tf("tt2", "مَيْدَانُ التَّحْرِيرِ لَيْسَ كَبِيرًا.", "Der Tahrir-Platz ist nicht groß.", false, "Im Text: مِنْ أَكْبَرِ مَيَادِينِ الْقَاهِرَةِ."),
  tf("tt3", "الْمَيْدَانُ بِهِ كَثِيرٌ مِنَ الْأَمَاكِنِ الشَّهِيرَةِ.", "An dem Platz liegen viele bekannte Orte.", true, "Im Text: بِهِ كَثِيرٌ مِنَ الْأَمَاكِنِ الشَّهِيرَةِ."),
  tf("tt4", "عَلَى يَمِينِكَ الْمَتْحَفُ الْمِصْرِيُّ.", "Rechts von dir ist das Ägyptische Museum.", false, "Im Text: عَلَى شِمَالِكَ الْمَتْحَفُ الْمِصْرِيُّ – links, nicht rechts."),
  tf("tt5", "مَقَرُّ جَامِعَةِ الدُّوَلِ الْعَرَبِيَّةِ خَلْفَ مُجَمَّعِ التَّحْرِيرِ.", "Der Sitz der Arabischen Liga ist hinter dem Mugamma at-Tahrir.", true, "Im Text: عَلَى يَمِينِكَ مُجَمَّعُ التَّحْرِيرِ، وَمَقَرُّ جَامِعَةِ الدُّوَلِ الْعَرَبِيَّةِ خَلْفَهُ."),
  tf("tt6", "فُنْدُقُ النِّيلِ هِيلْتُون أَمَامَهُ الْجَامِعَةُ الْأَمْرِيكِيَّةُ بِالْقَاهِرَةِ عَبْرَ الْمَيْدَانِ.", "Dem Nile Hilton gegenüber, auf der anderen Seite des Platzes, ist die Amerikanische Universität.", true, "Im Text: وَخَلْفَكَ فُنْدُقٌ وَأَمَامَهُ الْجَامِعَةُ الْأَمْرِيكِيَّةُ … عَبْرَ الْمَيْدَانِ – das Hotel ist auf der Karte des Buches das Nile Hilton."),
  tf("tt7", "مَيْدَانُ التَّحْرِيرِ لَيْسَ مُهِمًّا.", "Der Tahrir-Platz ist nicht wichtig.", false, "Im Text: يُعْتَبَرُ مَيْدَانُ التَّحْرِيرِ مِنَ الْمَيَادِينِ الْمُهِمَّةِ."),
  tf("tt8", "أَحَدُ مَبَانِي وَزَارَةِ الْخَارِجِيَّةِ الْمِصْرِيَّةِ عَلَى النِّيلِ مُبَاشَرَةً.", "Eines der Gebäude des ägyptischen Außenministeriums liegt direkt am Nil.", true, "Im Text: … عَلَى النِّيلِ مُبَاشَرَةً، وَأَيْضًا أَحَدُ مَبَانِي وَزَارَةِ الْخَارِجِيَّةِ الْمِصْرِيَّةِ."),
];
// p. 97 · القراءة الثالثة ١: "ضع خطًّا تحت كل شبه جملة في النص" – asked word group by word group
const SHIBH = "شِبْهُ جُمْلَةٍ";
const NOT_SHIBH = "عِبَارَةٌ أُخْرَى";
const pickShibh = (id: string, arabic: string, german: string, yes: boolean, note: string, section?: QuizItem["section"]): QuizItem => ({
  id,
  ...(section ? { section } : {}),
  arabic,
  german,
  note,
  questions: [{ prompt: "Halbsatz oder andere Wortgruppe?", options: [SHIBH, NOT_SHIBH], answer: yes ? 0 : 1 }],
});
const TAHRIR_SHIBH: QuizItem[] = [
  pickShibh("ts1", "فِي وَسَطِ الْمَيْدَانِ", "in der Mitte des Platzes", true, "فِي (Präposition) + وَسَطِ الْمَيْدَانِ: جَارٌّ وَمَجْرُورٌ."),
  pickShibh("ts2", "الْمَتْحَفُ الْمِصْرِيُّ", "das Ägyptische Museum", false, "Nomen + Adjektiv – keine شِبْهُ جُمْلَةٍ."),
  pickShibh("ts3", "عَلَى شِمَالِكَ", "links von dir", true, "عَلَى (Präposition) + شِمَالِكَ: جَارٌّ وَمَجْرُورٌ."),
  pickShibh("ts4", "خَلْفَكَ", "hinter dir", true, "Ortsadverb + Pronomen (ظَرْفٌ) – eine شِبْهُ جُمْلَةٍ."),
  pickShibh("ts5", "مُجَمَّعُ التَّحْرِيرِ", "der Mugamma at-Tahrir", false, "Ein Name aus zwei Nomen: eine Idafa (تَرْكِيبٌ إِضَافِيٌّ)."),
  pickShibh("ts6", "عَلَى النِّيلِ", "am Nil", true, "عَلَى + النِّيلِ: جَارٌّ وَمَجْرُورٌ."),
  pickShibh("ts7", "عَبْرَ الْمَيْدَانِ", "auf der anderen Seite des Platzes", true, "Ortsadverb + Nomen (ظَرْفٌ) – eine شِبْهُ جُمْلَةٍ."),
  pickShibh("ts8", "الْجَامِعَةُ الْأَمْرِيكِيَّةُ", "die Amerikanische Universität", false, "Nomen + Adjektiv – keine شِبْهُ جُمْلَةٍ."),
  pickShibh("ts9", "بِالْقَاهِرَةِ", "in Kairo", true, "بِـ + الْقَاهِرَةِ: جَارٌّ وَمَجْرُورٌ."),
  pickShibh("ts10", "أَحَدُ مَبَانِي", "eines der Gebäude", false, "Zwei Nomen: eine Idafa (تَرْكِيبٌ إِضَافِيٌّ)."),
];
const TAHRIR_TALK = [
  "١ – اِسْتَخْدِمِ الْخَرِيطَةَ وَاسْأَلْ زَمِيلَكَ عَنْ مَكَانِ الصُّوَرِ الَّتِي أَمَامَكَ: مَحَطَّةُ مِتْرُو الْأَنْفَاقِ – مُجَمَّعُ التَّحْرِيرِ – كُوبْرِي قَصْرِ النِّيلِ – الْمَتْحَفُ الْمِصْرِيُّ.",
  "٢ – اِسْتَخْدِمِ الْخَرِيطَةَ وَاسْأَلْ زَمِيلَكَ عَنْ أَمَاكِنِ شَوَارِعَ وَأَمَاكِنَ أُخْرَى.",
];

// ------------------------------------------------------------------ p. 99–100 · تدريب ٧
const SERVICE: ClozeItem[] = [
  one("sv1", "أ", ["مَحَطَّةُ الْقِطَارِ فِي بَلَدِي ضَخْمَةٌ وَوَاسِعَةٌ وَالْخِدْمَةُ فِيهَا ", g(["مُمْتَازَةٌ", "جَيِّدَةٌ"]), "."]),
  one("sv2", "ب", ["سَاحَاتُ الِانْتِظَارِ أَمَامَ مَحَطَّاتِ مِتْرُو الْأَنْفَاقِ ضَيِّقَةٌ وَقَلِيلَةٌ وَ", g(["تَحْتَاجُ تَحْسِينًا", "سَيِّئَةٌ"]), "."]),
  one("sv3", "ج", ["خِدْمَةُ التَّاكْسِي ", g(["سَيِّئَةٌ"]), " وَبَطِيئَةٌ."]),
  one("sv4", "د", ["مَطَارُ الْقَاهِرَةِ الْجَدِيدُ رَائِعٌ وَصَالَاتُ الْمُغَادِرِينَ وَالْقَادِمِينَ فَخْمَةٌ وَ", g(["مُمْتَازَةٌ", "جَيِّدَةٌ"]), "."]),
  one("sv5", "هـ", ["فِي مَطَارِ بَلَدِي صَالَاتُ التِّرَانْزِيت وَالِانْتِظَارِ مُزْدَحِمَةٌ وَالْخِدْمَةُ ", g(["مُتَوَسِّطَةٌ", "مَقْبُولَةٌ", "تَحْتَاجُ تَحْسِينًا", "سَيِّئَةٌ"]), "."]),
  one("sv6", "و", ["هَذَا الْمَرْكَزُ التِّجَارِيُّ فِي وَسَطِهِ سِلْسِلَةُ مَطَاعِمَ كَثِيرَةٍ مِنْ بَيْنِهَا مَطَاعِمُ وَجَبَاتٍ سَرِيعَةٍ، وَلَكِنْ خَلْفَهُ مَطَاعِمُ ", g(["مُمْتَازَةٌ", "جَيِّدَةٌ"]), " جِدًّا لِرِجَالِ الْأَعْمَالِ."]),
];
const TRANSPORT_HALVES: MatchContent = {
  promptTitle: "(أ)",
  optionTitle: "(ب)",
  rtl: true,
  prompts: [
    { id: "th1", arabic: "الْمُوَاصَلَاتُ فِي بِلَادِي", answer: "tb2", result: { arabic: "الْمُوَاصَلَاتُ فِي بِلَادِي غَيْرُ مُنْتَظِمَةٍ وَالْخِدْمَةُ سَيِّئَةٌ.", german: "Die Verkehrsmittel in meinem Land fahren unregelmäßig, und der Service ist schlecht." } },
    { id: "th2", arabic: "يُعْتَبَرُ مَطَارُ كِينِيدِي بِنِيُويُورْك", answer: "tb3", result: { arabic: "يُعْتَبَرُ مَطَارُ كِينِيدِي بِنِيُويُورْك مَطَارًا ضَخْمًا وَبِهِ مَبَانٍ كَثِيرَةٌ لِلْمُسَافِرِينَ.", german: "Der Kennedy-Flughafen in New York gilt als riesiger Flughafen mit vielen Gebäuden für die Reisenden." } },
    { id: "th3", arabic: "سَاحَاتُ الِانْتِظَارِ قَلِيلَةٌ فِي", answer: "tb4", result: { arabic: "سَاحَاتُ الِانْتِظَارِ قَلِيلَةٌ فِي مَدِينَتِي وَسِعْرُ سَاعَةِ الِانْتِظَارِ غَالٍ.", german: "In meiner Stadt gibt es wenige Parkplätze, und eine Stunde Parken ist teuer." } },
    { id: "th4", arabic: "الْقِطَارَاتُ فِي بِلَادِي حَدِيثَةٌ", answer: "tb1", result: { arabic: "الْقِطَارَاتُ فِي بِلَادِي حَدِيثَةٌ وَسِعْرُ التَّذْكَرَةِ مَقْبُولٌ وَالْمَوَاعِيدُ مُنْتَظِمَةٌ.", german: "Die Züge in meinem Land sind modern, die Fahrkarte kostet einen annehmbaren Preis, und sie fahren pünktlich." } },
  ],
  options: [
    { id: "tb1", label: "أ", arabic: "وَسِعْرُ التَّذْكَرَةِ مَقْبُولٌ وَالْمَوَاعِيدُ مُنْتَظِمَةٌ" },
    { id: "tb2", label: "ب", arabic: "غَيْرُ مُنْتَظِمَةٍ وَالْخِدْمَةُ سَيِّئَةٌ" },
    { id: "tb3", label: "ج", arabic: "مَطَارًا ضَخْمًا وَبِهِ مَبَانٍ كَثِيرَةٌ لِلْمُسَافِرِينَ" },
    { id: "tb4", label: "د", arabic: "مَدِينَتِي وَسِعْرُ سَاعَةِ الِانْتِظَارِ غَالٍ" },
  ],
};
const TRANSPORT_EXAMPLE =
  "الْمُوَاصَلَاتُ … فِي مَدِينَتِي. مَوَاعِيدُ الْأُوتُوبِيسَاتِ … وَالْمَحَطَّاتُ … . سَاحَاتُ الِانْتِظَارِ … وَ … لَيْسَ عِنْدَنَا تْرَام أَوْ … وَلَكِنْ عِنْدَنَا مِتْرُو. مَحَطَّةُ الْمِتْرُو الرَّئِيسِيَّةُ أَمَامَ … وَبِجَانِبِهَا … سِعْرُ التَّذْكَرَةِ … وَ … .";

// ------------------------------------------------------------------ p. 101 · تدريب ٨ (محادثة ١)
const ASK_PLACE = [
  "طَالِبٌ أ: أَيْنَ مَحَطَّةُ الْقِطَارِ الرَّئِيسِيَّةُ فِي مَدِينَتِكَ؟",
  "طَالِبٌ ب: فِي شَرْقِ الْمَدِينَةِ أَمَامَ …",
  "طَالِبٌ أ: كَيْفَ أَصِلُ إِلَيْهَا؟",
  "طَالِبٌ ب: بِالتَّاكْسِي أَوْ بِالْأُوتُوبِيسِ أَوْ بِمِتْرُو الْأَنْفَاقِ.",
  "طَالِبٌ أ: مَا وَصْفُ الطَّرِيقِ؟",
  "طَالِبٌ ب: شَارِعُ … وَيَمِينَكَ فِي شَارِعِ … إِلَخْ.",
];

// ------------------------------------------------------------------ p. 102 · تدريب ٩ (محادثة ٢): شجرة العائلة
// The book's tree is drawn as lines only; the questions ask just what the book's own example makes sure:
// مُرْقُس is Abeer's father, his parents are إِبْرَاهِيم and نَبِيلَة, سَامِي is her cousin (son of her uncle وَهِيب).
const TREE_TEXT = [
  "إِبْرَاهِيم – نَبِيلَة",
  "مَادْلِين – وَهِيب – مُرْقُس ‖ أُمّ نَادِيَة – نَادِي – مَارْسِيل",
  "سَامِي · عَبِير · سُوزِي – رَائِف · تَهَانِي",
];
const TREE_QUESTIONS: QuizItem[] = [
  {
    id: "ft1",
    section: { arabic: "١ – اِسْأَلْ زَمِيلَكَ عَنْ عَائِلَةِ عَبِير كَالْمِثَالِ:", german: "Frag deinen Partner nach der Familie von Abeer, wie im Beispiel. Die ersten zwei Fragen sind das Beispiel des Buches." },
    arabic: "مَنْ وَالِدُ عَبِير؟",
    german: "Wer ist Abeers Vater?",
    note: "Das Beispiel des Buches: مُرْقُس وَالِدُ عَبِير.",
    questions: [mc("Antwort", "مُرْقُس وَالِدُ عَبِير", ["وَهِيب وَالِدُ عَبِير", "نَادِي وَالِدُ عَبِير"])],
  },
  {
    id: "ft2",
    arabic: "هَلْ سَامِي أَخُوهَا؟",
    german: "Ist Sami ihr Bruder?",
    note: "Das Beispiel des Buches: لَا. سَامِي لَيْسَ أَخَاهَا، هُوَ ابْنُ عَمِّهَا. Nach لَيْسَ steht أَخ im Akkusativ: أَخَاهَا.",
    questions: [mc("Antwort", "لَا. سَامِي لَيْسَ أَخَاهَا، هُوَ ابْنُ عَمِّهَا.", ["نَعَمْ. سَامِي أَخُوهَا.", "لَا. سَامِي لَيْسَ أَخُوهَا، هُوَ ابْنُ خَالِهَا."])],
  },
  { id: "ft3", arabic: "مَنْ جَدُّ عَبِير؟", german: "Wer ist Abeers Großvater?", note: "مُرْقُس ist der Sohn von إِبْرَاهِيم und نَبِيلَة.", questions: [mc("Antwort", "إِبْرَاهِيم جَدُّ عَبِير", ["وَهِيب جَدُّ عَبِير", "سَامِي جَدُّ عَبِير"])] },
  { id: "ft4", arabic: "مَنْ جَدَّةُ عَبِير؟", german: "Wer ist Abeers Großmutter?", note: "مُرْقُس ist der Sohn von إِبْرَاهِيم und نَبِيلَة.", questions: [mc("Antwort", "نَبِيلَة جَدَّةُ عَبِير", ["مَادْلِين جَدَّةُ عَبِير", "تَهَانِي جَدَّةُ عَبِير"])] },
  { id: "ft5", arabic: "مَنْ وَالِدُ سَامِي؟", german: "Wer ist Samis Vater?", note: "Im Stammbaum steht سَامِي unter وَهِيب.", questions: [mc("Antwort", "وَهِيب وَالِدُ سَامِي", ["مُرْقُس وَالِدُ سَامِي", "إِبْرَاهِيم وَالِدُ سَامِي"])] },
  { id: "ft6", arabic: "وَهِيب عَمُّ عَبِير أَمْ خَالُهَا؟", german: "Ist Wahib Abeers Onkel väterlicherseits (عَمّ) oder mütterlicherseits (خَال)?", note: "سَامِي ist ابْنُ عَمِّهَا (Beispiel des Buches) – sein Vater وَهِيب ist also ihr عَمّ, der Bruder ihres Vaters.", questions: [mc("Antwort", "وَهِيب عَمُّ عَبِير", ["وَهِيب خَالُ عَبِير", "وَهِيب جَدُّ عَبِير"])] },
];
const FAMILY_QUESTIONS = ["مَا اسْمُ وَالِدِكَ؟", "مَا اسْمُ أَخِيكَ / أُخْتِكَ / عَمِّكَ … إِلَخْ؟", "صَحِّحْ لِزَمِيلِكَ الْمَعْلُومَاتِ عَنْ شَجَرَةِ عَائِلَتِكَ!"];

// ------------------------------------------------------------------ p. 103 · تذكّر: أولًا – الإضافة
const REVIEW_IDAFA: TableBlock[] = [
  {
    id: "ri-1",
    titleArabic: "أَوَّلًا: الْإِضَافَةُ – ١ – مُضَافٌ نَكِرَةٌ + مُضَافٌ إِلَيْهِ نَكِرَةٌ / مَعْرِفَةٌ",
    title: "Die Idafa – 1 – woraus sie besteht",
    columns: [
      { arabic: "الْمُضَافُ", german: "Mudaf" },
      { arabic: "الْمُضَافُ إِلَيْهِ", german: "Mudaf ilaihi" },
    ],
    rows: [
      [cell("مُدَرِّسَةُ", "die Lehrerin"), cell("الْفَصْلِ", "der Klasse")],
      [label("الْإِعْرَابُ حَسَبَ مَوْقِعِهِ", "der Fall je nach Stellung im Satz"), label("مَجْرُورٌ دَائِمًا", "immer im Genitiv")],
    ],
  },
  {
    id: "ri-2",
    titleArabic: "٢ – الْمُضَافُ إِلَيْهِ مَعْرِفَةٌ، وَأَحْيَانًا نَكِرَةٌ لِلتَّخْصِيصِ",
    title: "2 – Das Mudaf ilaihi: bestimmt, manchmal unbestimmt",
    columns: [
      { arabic: "إِضَافَةٌ لِلتَّعْرِيفِ", german: "bestimmt" },
      { arabic: "نَكِرَةٌ", german: "unbestimmt" },
    ],
    rows: [[cell("كِتَابُ أَحْمَد", "Ahmads Buch"), cell("كِتَابُ وَلَدٍ", "das Buch eines Jungen")]],
  },
  {
    id: "ri-3",
    titleArabic: "يَجِبُ نُطْقُ تَاءِ الْمُضَافِ الْمُؤَنَّثِ",
    title: "Das ة des Mudaf wird gesprochen",
    columns: [
      { arabic: "الْإِضَافَةُ", german: "Idafa" },
      { arabic: "النُّطْقُ", german: "Aussprache" },
    ],
    rows: [
      [cell("عَائِلَةُ خَالِي", "die Familie meines Onkels"), label("ʿāʾila-tu ḫālī")],
      [cell("سَيَّارَةُ الْمُدَرِّسَةِ", "das Auto der Lehrerin"), label("sayyāra-tu l-mudarrisa")],
    ],
  },
  {
    id: "ri-4",
    titleArabic: "٣ – نَفْيُ الْإِضَافَةِ: لَيْسَ / لَيْسَتْ … + الْإِضَافَةُ",
    title: "3 – Die Idafa verneinen",
    columns: [
      { arabic: "السُّؤَالُ", german: "Frage" },
      { arabic: "الْإِجَابَةُ", german: "Antwort" },
    ],
    rows: [[cell("هَلْ هَذِهِ سَيَّارَةُ الْمُدَرِّسِ؟", "Ist das das Auto des Lehrers?"), cell("لَا. هَذِهِ لَيْسَتْ سَيَّارَةَ الْمُدَرِّسِ. هَذِهِ سَيَّارَةُ الْمُدِيرِ.", "Nein. Das ist nicht das Auto des Lehrers. Das ist das Auto des Direktors.")]],
  },
  {
    id: "ri-5",
    titleArabic: "٤ – يُمْكِنُ اسْتِخْدَامُ أَكْثَرَ مِنْ مُضَافٍ فِي الْإِضَافَةِ",
    title: "4 – Eine Idafa kann mehrere Glieder haben",
    columns: [
      { arabic: "الْمِثَالُ", german: "Beispiel" },
      { arabic: "الْمَعْنَى", german: "Bedeutung" },
    ],
    rows: [[cell("عَادِل ابْنُ خَالِ صَدِيقِي."), label("Adel ist der Sohn des Onkels meines Freundes.")]],
  },
];
const Q_REVIEW_IDAFA: TableQuiz[] = [
  { id: "qe1", prompt: "„die Lehrerin der Klasse“", options: ["الْمُدَرِّسَةُ الْفَصْلِ", "مُدَرِّسَةُ الْفَصْلِ", "مُدَرِّسَةٌ الْفَصْلُ"], answer: 1 },
  { id: "qe2", prompt: "„Das ist nicht das Auto des Lehrers.“", options: ["هَذِهِ لَيْسَتْ سَيَّارَةُ الْمُدَرِّسِ.", "هَذِهِ لَيْسَتْ سَيَّارَةَ الْمُدَرِّسِ.", "هَذِهِ لَيْسَ سَيَّارَةَ الْمُدَرِّسِ."], answer: 1 },
  { id: "qe3", prompt: "Wie spricht man عَائِلَةُ خَالِي?", options: ["ʿāʾila ḫālī", "ʿāʾila-tu ḫālī"], answer: 1 },
  { id: "qe4", prompt: "„das Buch eines Jungen“ (irgendeines)", options: ["كِتَابُ الْوَلَدِ", "كِتَابُ وَلَدٍ"], answer: 1 },
];

// ------------------------------------------------------------------ p. 106 · تذكّر: ثالثًا – سادسًا
const REVIEW_JARR: TableBlock[] = [
  {
    id: "rj-1",
    titleArabic: "ثَالِثًا: ١ – حُرُوفُ الْجَرِّ: فِي – حَتَّى – بِـ – عَنْ – عَلَى – مِنْ – إِلَى – مَعَ",
    title: "1 – Die Präpositionen",
    columns: [
      { arabic: "الْمِثَالُ", german: "Beispiel" },
      { arabic: "الْإِعْرَابُ", german: "Grammatik" },
    ],
    rows: [[cell("إِلَى الْبَيْتِ", "zum Haus"), label("إِلَى = حَرْفُ جَرٍّ · الْبَيْتِ = اسْمٌ مَجْرُورٌ وَعَلَامَةُ الْجَرِّ الْكَسْرَةُ", "Präposition · Nomen im Genitiv, Zeichen: Kasra")]],
  },
  {
    id: "rj-2",
    titleArabic: "٢ – إِضَافَةُ الضَّمِيرِ لِحَرْفِ الْجَرِّ",
    title: "2 – Präposition + Pronomen",
    columns: [
      { arabic: "الْمِثَالُ", german: "Beispiel" },
      { arabic: "الضَّمِيرُ", german: "Pronomen" },
    ],
    rows: [
      [cell("صَدِيقِي يَمْشِي مَعِي.", "Mein Freund geht mit mir."), label("أَنَا")],
      [cell("صَدِيقِي يَمْشِي مَعَهُ.", "Mein Freund geht mit ihm."), label("هُوَ")],
      [cell("صَدِيقِي يَمْشِي مَعَهَا.", "Mein Freund geht mit ihr."), label("هِيَ")],
    ],
  },
  {
    id: "rj-3",
    titleArabic: "٣ – النَّفْيُ: لَيْسَ + جَارٌّ وَمَجْرُورٌ + بَاقِي الْجُمْلَةِ",
    title: "3 – Die Verneinung",
    columns: [
      { arabic: "الْمِثَالُ", german: "Beispiel" },
      { arabic: "الْقَاعِدَةُ", german: "Regel" },
    ],
    rows: [[cell("لَيْسَ فِي الْحَقِيبَةِ قَلَمٌ.", "In der Tasche ist kein Stift."), label("لَيْسَ + جَارٌّ وَمَجْرُورٌ + بَاقِي الْجُمْلَةِ", "لَيْسَ + Präposition mit Nomen + der Rest")]],
  },
  {
    id: "rj-4",
    titleArabic: "رَابِعًا: إِضَافَةُ الضَّمِيرِ إِلَى ظَرْفِ الْمَكَانِ لِوَصْفِ الطَّرِيقِ وَالِاتِّجَاهَاتِ",
    title: "Ortsadverb + Pronomen: den Weg beschreiben",
    columns: [
      { arabic: "الْمِثَالُ", german: "Beispiel" },
      { arabic: "الْمَعْنَى", german: "Bedeutung" },
    ],
    rows: [
      [cell("أَمَامَهُ"), label("vor ihm")],
      [cell("خَلْفَهُ"), label("hinter ihm")],
      [cell("عَلَيْهِ"), label("auf ihm")],
      [cell("فَوْقَهُ"), label("über ihm")],
      [cell("تَحْتَهُ"), label("unter ihm")],
      [cell("بِجَانِبِهِ"), label("neben ihm")],
      [cell("فِيهِ"), label("in ihm")],
      [cell("عَلَى يَسَارِكَ"), label("links von dir")],
      [cell("عَلَى يَمِينِكَ"), label("rechts von dir")],
    ],
  },
  {
    id: "rj-5",
    titleArabic: "النَّفْيُ: لَيْسَ + ظَرْفُ الْمَكَانِ مَنْصُوبًا + اسْمٌ مَجْرُورٌ (مُضَافٌ إِلَيْهِ)",
    title: "Die Verneinung mit einem Ortsadverb",
    columns: [
      { arabic: "السُّؤَالُ", german: "Frage" },
      { arabic: "الْإِجَابَةُ", german: "Antwort" },
    ],
    rows: [[cell("هَلِ الْقَلَمُ فَوْقَ الْكِتَابِ؟", "Ist der Stift auf dem Buch?"), cell("لَا. الْقَلَمُ لَيْسَ فَوْقَ الْكِتَابِ. الْقَلَمُ تَحْتَهُ.", "Nein. Der Stift ist nicht auf dem Buch. Der Stift ist darunter.")]],
  },
  {
    id: "rj-6",
    titleArabic: "خَامِسًا: شِبْهُ الْجُمْلَةِ – سَادِسًا: التَّرْكِيبُ الْإِضَافِيُّ",
    title: "Halbsatz und Idafa – im Satz und allein",
    columns: [
      { arabic: "الْجُمْلَةُ", german: "Satz" },
      { arabic: "الْعِبَارَةُ", german: "Wortgruppe" },
      { arabic: "نَوْعُهَا", german: "Art" },
    ],
    rows: [
      [cell("الشَّجَرَةُ أَمَامَ الْمَنْزِلِ.", "Der Baum ist vor dem Haus."), cell("أَمَامَ الْمَنْزِلِ", "vor dem Haus"), label("شِبْهُ جُمْلَةٍ (ظَرْفٌ)", "Halbsatz: Ortsadverb")],
      [cell("الْكِتَابُ مَعِي.", "Das Buch ist bei mir."), cell("مَعِي", "bei mir"), label("شِبْهُ جُمْلَةٍ (جَارٌّ وَمَجْرُورٌ)", "Halbsatz: Präposition")],
      [cell("أَحْمَد وَالِدُ صَدِيقِي.", "Ahmad ist der Vater meines Freundes."), cell("وَالِدُ صَدِيقِي", "der Vater meines Freundes"), label("تَرْكِيبٌ إِضَافِيٌّ", "Idafa")],
    ],
  },
];
const Q_REVIEW_JARR: TableQuiz[] = [
  { id: "qf1", prompt: "„Mein Freund geht mit ihr.“", options: ["صَدِيقِي يَمْشِي مَعَهُ.", "صَدِيقِي يَمْشِي مَعَهَا.", "صَدِيقِي يَمْشِي مَعِي."], answer: 1 },
  { id: "qf2", prompt: "„Nein. Der Stift ist nicht auf dem Buch.“", options: ["لَا. الْقَلَمُ لَيْسَ فَوْقَ الْكِتَابِ.", "لَا. الْقَلَمُ لَيْسَتْ فَوْقَ الْكِتَابِ.", "لَا. الْقَلَمُ لَيْسَ فَوْقُ الْكِتَابِ."], answer: 0 },
  { id: "qf3", prompt: "Welche Wortgruppe ist eine شِبْهُ جُمْلَةٍ?", options: ["الشَّجَرَةُ أَمَامَ الْمَنْزِلِ.", "أَمَامَ الْمَنْزِلِ", "الشَّجَرَةُ كَبِيرَةٌ."], answer: 1 },
  { id: "qf4", prompt: "Welche Wortgruppe ist ein تَرْكِيبٌ إِضَافِيٌّ?", options: ["وَالِدُ صَدِيقِي", "أَحْمَد وَالِدُ صَدِيقِي.", "مَعِي"], answer: 0 },
  { id: "qf5", prompt: "„links von dir“", options: ["عَلَى يَمِينِكَ", "عَلَى يَسَارِكَ", "خَلْفَكَ"], answer: 1 },
];

// ------------------------------------------------------------------ the lesson
export const a2Mashy: A1Lesson = {
  slug: "mashy",
  kind: "topic",
  label: "رِيَاضَةُ الْمَشْيِ",
  labelGerman: "Gehen als Sport",
  adjectives: ["قَرِيبٌ", "بَعِيدٌ", "طَوِيلٌ", "قَصِيرٌ", "كَبِيرٌ", "صَغِيرٌ", "أَخْضَرُ", "رَئِيسِيٌّ", "ضَخْمٌ", "مَشْهُورٌ", "شَهِيرٌ", "مُهِمٌّ", "كَثِيرٌ", "قَلِيلٌ", "وَاسِعٌ", "ضَيِّقٌ", "مُزْدَحِمٌ", "سَيِّئٌ", "جَيِّدٌ", "مُمْتَازٌ", "مُتَوَسِّطٌ", "مَقْبُولٌ", "فَخْمٌ", "رَائِعٌ", "بَطِيءٌ", "سَرِيعٌ", "حَدِيثٌ", "مُنْتَظِمٌ", "غَالِي", "رَخِيصٌ", "مُضِيءٌ", "مُلَوَّنٌ", "جَمِيلٌ", "مُزْعِجٌ", "نَظِيفٌ", "جَدِيدٌ", "قَدِيمٌ"],
  steps: [
    {
      slug: "step-1",
      kind: "words",
      title: "Nützliche Wörter",
      navLabel: "Wörter",
      instruction: rules("تَقْدِيمٌ (٢): رِيَاضَةُ الْمَشْيِ – كَلِمَاتٌ مُفِيدَةٌ", "Die nützlichen Wörter des Textes über Farid: Hör jedes Wort und sprich es nach."),
      groups: [USEFUL],
    },
    {
      slug: "step-2",
      kind: "phrases",
      title: "Lesen: Gehen als Sport",
      navLabel: "Text",
      instruction: rules("اِقْرَأِ النَّصَّ وَأَجِبْ عَلَى الْأَسْئِلَةِ. ثُمَّ اقْرَأِ النَّصَّ مَرَّةً ثَانِيَةً وَأَكْمِلْ.", "Lies den Text, in dem Farid von seinen Wegen erzählt, und beantworte die fünf Fragen. Dann lies ihn noch einmal und ergänze die Sätze."),
      groups: [{ id: "farid-text", title: "Gehen als Sport", titleArabic: "النَّصُّ", image: { src: `${IMG}/park-gate.svg`, alt: "Früh am Morgen geht Farid im Trainingsanzug die Straße entlang; am Ende der Straße steht das Tor des Parks." }, flow: true, items: FARID_TEXT }],
      reading: [
        { heading: { arabic: "اِقْرَأِ النَّصَّ وَأَجِبْ عَلَى الْأَسْئِلَةِ:", german: "Lies den Text und beantworte die Fragen." }, kind: "quiz", items: FARID_QUESTIONS },
        { heading: { arabic: "اِقْرَأِ النَّصَّ مَرَّةً ثَانِيَةً وَأَكْمِلْ:", german: "Lies den Text noch einmal und ergänze – so, wie es im Text steht." }, kind: "cloze", items: FARID_GAPS },
      ],
    },
    {
      slug: "step-3",
      kind: "table",
      title: "Regel: die Präpositionen",
      navLabel: "Präpositionen",
      instruction: rules("لَاحِظِ الْقَوَاعِدَ: أَوَّلًا: حُرُوفُ الْجَرِّ – وَظِيفَتُهَا. ثَانِيًا: حَرْفُ الْجَرِّ + اسْمٌ مَجْرُورٌ بِالْكَسْرَةِ.", "Beachte die Regeln: wofür die Präpositionen stehen (Weg, Richtung, Entfernung; „mit“; wie?) – und dass das Nomen danach im Genitiv steht."),
      tables: RULE_JARR,
      quiz: Q_JARR,
      animation: ANIM_JARR,
    },
    {
      slug: "step-4",
      kind: "table",
      title: "Regel: لَيْسَ, Halbsatz, Idafa, Pronomen",
      navLabel: "Halbsatz",
      instruction: rules("ثَالِثًا: النَّفْيُ – رَابِعًا: شِبْهُ الْجُمْلَةِ – خَامِسًا: التَّرْكِيبُ الْإِضَافِيُّ – اتِّصَالُ الضَّمِيرِ بِحُرُوفِ الْجَرِّ", "Die Verneinung mit لَيْسَ, die شِبْهُ جُمْلَةٍ (Präposition oder Ortsadverb mit Nomen – kein ganzer Satz), die Idafa als Wortgruppe und die Präposition mit einem Pronomen."),
      tables: RULE_SHIBH,
      quiz: Q_SHIBH,
      animation: ANIM_SHIBH,
    },
    {
      slug: "step-5",
      kind: "table",
      title: "Regel: Ortsadverbien",
      navLabel: "Ortsadverbien",
      instruction: rules("ظَرْفُ الْمَكَانِ وَالِاتِّجَاهَاتُ – ظَرْفُ الْمَكَانِ + إِضَافَةُ ضَمِيرٍ – سَادِسًا: النَّفْيُ", "Die Ortsadverbien und Richtungen, ein Ortsadverb mit einem Pronomen – und wie man verneint: لَيْسَ / لَيْسَتْ vor das Ortsadverb."),
      tables: RULE_ZARF,
      quiz: Q_ZARF,
      animation: ANIM_ZARF,
    },
    {
      slug: "step-6",
      kind: "table",
      title: "Regel: Ortsadverb + Pronomen",
      navLabel: "Pronomen",
      instruction: rules("مِثَالٌ: ظَرْفُ الْمَكَانِ + الضَّمِيرُ", "Die Ortsadverbien أَمَامَ، خَلْفَ، فَوْقَ, بِجَانِبِ und die Präposition عَلَى mit jedem Pronomen. Im Buch stehen die Ortsadverbien in den Zeilen; hier steht jedes Pronomen in einer Zeile."),
      tables: RULE_ZARF_PRONOUNS,
      quiz: Q_ZARF_PRONOUNS,
      animation: ANIM_ZARF_PRONOUNS,
    },
    {
      slug: "step-7",
      kind: "cloze",
      title: "Übung ١: die passende Präposition",
      navLabel: "Übung ١",
      instruction: rules(
        "تَدْرِيبَاتٌ عَلَى الْقَوَاعِدِ وَالْمُفْرَدَاتِ – تَدْرِيبٌ (١): كَلِمَاتٌ مُفِيدَةٌ: أَحْيَانًا – الْمَسَافَةُ. أَكْمِلِ الْجُمَلَ الْآتِيَةَ بِحُرُوفِ الْجَرِّ: (لِـ – فِي – حَتَّى – بِـ – عَنْ – عَلَى – مِنْ – إِلَى – مَعَ)",
        "Übung 1: Ergänze die Sätze mit der passenden Präposition. Wo zwei passen (إِلَى / حَتَّى, عَلَى / فِي), zählen beide.",
        "Satz 1: Das Buch druckt „حَوَالَيْ عِشْرُونَ“ – nach حَوَالَيْ steht die Zahl im Genitiv: عِشْرِينَ."
      ),
      items: PREPOSITIONS,
    },
    {
      slug: "step-8",
      kind: "cloze",
      title: "Übung ٢: Wo ist sie? Wo ist er?",
      navLabel: "Übung ٢",
      instruction: rules(
        "تَدْرِيبٌ (٢): كَلِمَاتٌ مُفِيدَةٌ: رُبَّمَا – الْأُرْجُوحَةُ – هُنَاكَ – مَلَفٌّ – هَيْئَةُ الطَّاقَةِ النَّوَوِيَّةِ – تَقْرِيرٌ – هُنَا. اِقْرَأْ وَأَكْمِلِ الْحِوَارَاتِ بِظَرْفِ الْمَكَانِ الْمُنَاسِبِ كَالْمِثَالِ.",
        "Übung 2: Lies die zwei Dialoge – im Klub und im Büro – und ergänze das passende Ortsadverb (oft mit einem Pronomen: لَيْسَتْ خَلْفَهَا)."
      ),
      items: PLACES_DIALOGUES,
    },
    {
      slug: "step-9",
      kind: "worksheet",
      title: "Übung ٣: Präposition oder Ortsadverb",
      navLabel: "Übung ٣",
      instruction: rules("تَدْرِيبٌ (٣): أَكْمِلْ بِحَرْفِ جَرٍّ أَوْ ظَرْفِ مَكَانٍ مُنَاسِبٍ:", "Übung 3: Schreib in jede Lücke eine passende Präposition oder ein Ortsadverb (oft mit Pronomen: أَمَامَهُ، فِيهَا …). Das Buch gibt keine Lösung – jede passende Antwort zählt; nach dem Prüfen siehst du ein Beispiel."),
      parts: [{ kind: "free-gaps", items: PREP_OR_ADVERB }],
    },
    {
      slug: "step-10",
      kind: "dialogue",
      mode: "audio",
      title: "Hören: Wo ist der Bahnhof?",
      navLabel: "Hören",
      instruction: rules(
        "تَدْرِيبَاتُ الِاسْتِمَاعِ – تَدْرِيبٌ (٤): أَيْنَ مَحَطَّةُ الْقِطَارِ؟ كَلِمَاتٌ مُفِيدَةٌ: عَبْرَ الشَّارِعِ – كَيْفَ أَصِلُ إِلَى هُنَاكَ؟ – بَابٌ رَئِيسِيٌّ – عَلَى الْيَسَارِ – عَلَى يَسَارِكَ – عَلَى الْيَمِينِ – عَلَى يَمِينِكَ – عَلَى النَّاصِيَةِ. الْمَكَانُ: مَيْدَانُ التَّحْرِيرِ، وَسَطُ مَدِينَةِ الْقَاهِرَةِ.",
        "Übung 4: Am Tahrir-Platz in Kairo fragt eine Touristin nach dem Weg. Hör den Dialog (so oft du willst) und beantworte die Fragen."
      ),
      dialogue: station,
      quiz: STATION_QUESTIONS,
    },
    {
      slug: "step-11",
      kind: "worksheet",
      title: "Übung ٤: den Weg beschreiben",
      navLabel: "Weg",
      instruction: rules("نَصُّ الِاسْتِمَاعِ لِتَدْرِيبِ (٤) – ٤ – صِفِ الطَّرِيقَ لِزَمِيلِكَ. ٥ – ٦ – اُكْتُبْ وَصْفَ الطَّرِيقِ.", "Lies den Text des Dialogs. Dann beschreibe den Weg zum Bahnhof, zur Buchhandlung der Amerikanischen Universität und zu den anderen Buchhandlungen."),
      parts: [
        { kind: "text", blocks: [{ lines: station.lines.map((line) => `${line.speaker === "saiha" ? "سَائِحَةٌ" : "رَجُلٌ"}: ${line.arabic}`) }] },
        {
          heading: { arabic: "٤ – ٦ – اُكْتُبْ وَصْفَ الطَّرِيقِ: إِلَى مَحَطَّةِ الْقِطَارِ – إِلَى مَكْتَبَةِ الْجَامِعَةِ الْأَمْرِيكِيَّةِ – إِلَى الْمَكْتَبَاتِ الْأُخْرَى", german: "Schreib zu jedem der drei Ziele eine Wegbeschreibung, wie der Mann sie gibt." },
          kind: "write",
          count: 3,
          rows: 2,
          words: WAY_WORDS,
          noun: "Wegbeschreibungen",
          minWords: 6,
          model: "اِمْشِي فِي شَارِعِ رَمْسِيس إِلَى آخِرِ الشَّارِعِ حَتَّى مَيْدَانِ رَمْسِيس، هُنَاكَ الْمَحَطَّةُ عَلَى يَسَارِكِ.",
        },
      ],
    },
    {
      slug: "step-12",
      kind: "cloze",
      title: "Übung ٥: die neuen Wörter",
      navLabel: "Übung ٥",
      instruction: rules(
        "تَدْرِيبَاتُ الْقِرَاءَةِ: قِرَاءَةٌ ١ – تَدْرِيبٌ (٥): كَلِمَاتٌ مُفِيدَةٌ: يُعْتَبَرُ – عَبْرَ – مَوَاقِعُ الْأَمَاكِنِ – مَقَرٌّ – جَامِعَةُ الدُّوَلِ الْعَرَبِيَّةِ – مُبَاشَرَةً – يَتَفَرَّعُ مِنْهُ – لِأَنَّ – أَحَدُ مَبَانِي – وَزَارَةُ الْخَارِجِيَّةِ. اِمْلَأِ الْفَرَاغَ بِكَلِمَةٍ مِنَ الْكَلِمَاتِ الْجَدِيدَةِ فِي النَّصِّ:",
        "Übung 5: Jedes neue Wort des Lesetextes passt in genau einen Satz. Wähle es aus dem Kasten.",
        "Satz 1: Das Buch druckt „وَاحِد“ – nach يُعْتَبَرُ steht es im Akkusativ: وَاحِدًا."
      ),
      items: NEW_WORDS,
      bank: bankOf(NEW_WORDS),
    },
    {
      slug: "step-13",
      kind: "phrases",
      title: "Lesen: Der Tahrir-Platz",
      navLabel: "Tahrir",
      instruction: rules(
        "قِرَاءَةٌ ١: هَذِهِ خَرِيطَةٌ لِوَسَطِ الْقَاهِرَةِ وَبَعْضِ الْمَعَالِمِ الرَّئِيسِيَّةِ فِي وَسَطِ الْعَاصِمَةِ، اِقْرَأِ النَّصَّ وَتَابِعْ عَلَى الْخَرِيطَةِ.",
        "Lies den Text über den Tahrir-Platz und beantworte die Fragen: erste, zweite und dritte Lektüre.",
        "Die Karte des Buches (von Google) ist nicht in der App – die Skizze zeigt die wichtigsten Orte; für alle Straßen nimm dein Buch (S. 96) oder eine Karte der Kairoer Innenstadt."
      ),
      groups: [{ id: "tahrir", title: "Der Tahrir-Platz", titleArabic: "مَيْدَانُ التَّحْرِيرِ", image: { src: `${IMG}/tahrir-map.svg`, alt: "Eine Skizze der Kairoer Innenstadt mit Tahrir-Platz, Nil, Kasr-el-Nil-Brücke, Ägyptischem Museum, Al-Mugamma und Metrostation; rechts vier kleine Bilder dieser Orte." }, flow: true, items: TAHRIR }],
      reading: [
        { heading: { arabic: "أَهَمِّيَّةُ مَيْدَانِ التَّحْرِيرِ – مِنْهَا: (اِسْتَخْدِمِ الْخَرِيطَةَ)", german: "Die Straßen und Plätze, die vom Tahrir-Platz abgehen. (Das Buch druckt „شارع محمد محمود بسيوني“ – auf seiner Karte sind es zwei Straßen.)" }, kind: "text", blocks: [{ lines: STREETS }] },
        { heading: { arabic: "الْقِرَاءَةُ الْأُولَى: اِقْرَأِ النَّصَّ ثُمَّ أَجِبْ:", german: "Erste Lektüre" }, kind: "quiz", items: TAHRIR_FIRST },
        {
          heading: { arabic: "الْقِرَاءَةُ الثَّانِيَةُ: اِقْرَأِ النَّصَّ وَأَجِبْ عَلَى الْمَعْلُومَاتِ: صَحٌّ (✓) أَمْ خَطَأٌ (✗)؟", german: "Zweite Lektüre: Richtig oder falsch? (Satz 5 druckt das Buch „مقر جامعة الدول العربية خلفه مجمع التحرير“ – wörtlich sagt das das Gegenteil des Textes; gefragt ist, was gemeint ist.)" },
          kind: "quiz",
          items: TAHRIR_TF,
        },
        { heading: { arabic: "الْقِرَاءَةُ الثَّالِثَةُ: ١ – ضَعْ خَطًّا تَحْتَ كُلِّ شِبْهِ جُمْلَةٍ فِي النَّصِّ:", german: "Dritte Lektüre: Welche Wortgruppen aus dem Text sind eine شِبْهُ جُمْلَةٍ (Präposition oder Ortsadverb mit Nomen oder Pronomen)?" }, kind: "quiz", items: TAHRIR_SHIBH },
        {
          heading: { arabic: "٢ – اِسْأَلْ زَمِيلَكَ عَنْ وَصْفِ الشَّوَارِعِ الْمَذْكُورَةِ فِي النَّصِّ. اُكْتُبْ وَصْفَ الطَّرِيقِ لِوَاحِدٍ مِنْهَا.", german: "Frag deinen Partner nach den Straßen im Text und schreib den Weg zu einer von ihnen." },
          kind: "write",
          count: 1,
          rows: 3,
          words: ["إِذَا وَقَفْتَ فِي وَسَطِ الْمَيْدَانِ", "عَلَى يَمِينِكَ", "عَلَى شِمَالِكَ", "أَمَامَكَ", "خَلْفَكَ", "عَبْرَ الْمَيْدَانِ", "اِمْشِ", "ثُمَّ", "حَتَّى"],
          noun: "Wegbeschreibungen",
          minWords: 8,
          model: "إِذَا وَقَفْتَ فِي وَسَطِ الْمَيْدَانِ يَكُونُ شَارِعُ طَلْعَت حَرْب أَمَامَكَ، اِمْشِ فِيهِ حَتَّى مَيْدَانِ طَلْعَت حَرْب.",
        },
        { heading: { arabic: "تَكَلَّمْ مَعَ زَمِيلِكَ:", german: "Sprich mit deinem Partner – mit der Karte des Buches." }, kind: "text", blocks: [{ lines: TAHRIR_TALK }] },
      ],
    },
    {
      slug: "step-14",
      kind: "worksheet",
      title: "Übung ٧: Verkehr und Service",
      navLabel: "Übung ٧",
      instruction: rules("تَدْرِيبَاتُ الْكِتَابَةِ – تَدْرِيبٌ (٧)", "Übung 7: Ergänze die Sätze mit den Ausdrücken aus dem Kasten, verbinde die Satzhälften und schreib dann drei Zeilen über die Verkehrsmittel oder einen Weg in deinem Land."),
      parts: [
        { heading: { arabic: "١ – أَكْمِلِ الْجُمَلَ بِهَذِهِ التَّعْبِيرَاتِ:", german: "Ergänze mit einem Ausdruck aus dem Kasten. Wo mehrere passen, zählen sie alle." }, kind: "cloze", items: SERVICE, bank: bankOf(SERVICE) },
        { heading: { arabic: "٢ – صِلْ (أ) مَعَ (ب) لِتُكَوِّنَ جُمْلَةً مُفِيدَةً:", german: "Verbinde die Satzanfänge (أ) mit den passenden Fortsetzungen (ب)." }, kind: "match", match: TRANSPORT_HALVES },
        {
          heading: { arabic: "٣ – اِسْتَخْدِمِ الْجُمَلَ فِي تَدْرِيبِ (١، ٢) وَاكْتُبْ ثَلَاثَةَ أَسْطُرٍ عَنْ مَوْضُوعٍ مِنَ الْمَوْضُوعَاتِ الْآتِيَةِ: أ – الْمُوَاصَلَاتُ الْعَامَّةُ فِي بَلَدِكَ. ب – وَصْفُ الطَّرِيقِ لِمَكَانٍ مُهِمٍّ فِي بَلَدِكَ.", german: "Schreib drei Zeilen über die öffentlichen Verkehrsmittel in deinem Land oder den Weg zu einem wichtigen Ort – das Beispiel des Buches hilft." },
          kind: "write",
          count: 1,
          rows: 4,
          words: ["الْمُوَاصَلَاتُ", "مَوَاعِيدُ", "مُنْتَظِمَةٌ", "سَاحَاتُ الِانْتِظَارِ", "سِعْرُ التَّذْكَرَةِ", "مُمْتَازَةٌ", "جَيِّدَةٌ", "مَقْبُولَةٌ", "سَيِّئَةٌ", "تَحْتَاجُ تَحْسِينًا", "عِنْدَنَا", "لَيْسَ عِنْدَنَا"],
          example: TRANSPORT_EXAMPLE,
          noun: "Texte",
          minWords: 15,
          model: "الْمُوَاصَلَاتُ جَيِّدَةٌ فِي مَدِينَتِي. مَوَاعِيدُ الْأُوتُوبِيسَاتِ مُنْتَظِمَةٌ وَالْمَحَطَّاتُ نَظِيفَةٌ. سَاحَاتُ الِانْتِظَارِ قَلِيلَةٌ وَضَيِّقَةٌ. لَيْسَ عِنْدَنَا تْرَام وَلَكِنْ عِنْدَنَا مِتْرُو، وَسِعْرُ التَّذْكَرَةِ مَقْبُولٌ.",
        },
      ],
    },
    {
      slug: "step-15",
      kind: "worksheet",
      title: "Gespräch ١: Flughafen und Wege",
      navLabel: "Gespräch ١",
      instruction: rules("تَدْرِيبَاتُ الْمُحَادَثَةِ: مُحَادَثَةٌ ١ – تَدْرِيبٌ (٨)", "Übung 8: Frag deinen Partner nach dem Flughafen in seinem Land und nach dem Weg zu einem wichtigen Ort – und schreib seine Antworten auf."),
      parts: [
        {
          heading: { arabic: "١ – اِسْأَلْ زَمِيلَكَ عَنِ الْمَطَارِ فِي بَلَدِهِ وَاكْتُبِ الْمَعْلُومَاتِ فِي الْجَدْوَلِ:", german: "Frag drei Partner nach dem Flughafen in ihrem Land und trag ihre Antworten ein." },
          kind: "fill-table",
          first: "",
          columns: ["اسْمُ الطَّالِبِ", "اسْمُ الْمَطَارِ وَمَكَانُهُ", "وَصْفُ الطَّرِيقِ", "كَمْ مَبْنًى؟", "أَنْوَاعُ الْمَبَانِي", "أَنْوَاعُ الْخِدْمَاتِ"],
          rows: 3,
        },
        { heading: { arabic: "٢ – اِسْأَلْ زَمِيلَكَ عَنْ مَكَانٍ مُهِمٍّ أَوْ مَشْهُورٍ فِي بَلَدِكَ؟ وَكَيْفِيَّةِ الْوُصُولِ؟ مِثَالٌ:", german: "Frag deinen Partner nach einem wichtigen oder bekannten Ort in seinem Land und wie man hinkommt – wie im Beispiel." }, kind: "text", blocks: [{ lines: ASK_PLACE }] },
        {
          heading: { arabic: "٣ – تَبَادَلُوا الْمَعْلُومَاتِ عَنْ مَحَطَّةِ الْقِطَارِ فِي مَدِينَةِ كُلِّ طَالِبٍ وَاكْتُبُوا وَصْفَ الطَّرِيقِ. ٤ – تَبَادَلُوا الْمَعْلُومَاتِ عَنْ وَصْفِ مَكَانِ مَكْتَبَةٍ قَرِيبَةٍ مِنْ بَيْتِ كُلِّ طَالِبٍ أَوْ أَمَاكِنَ مُهِمَّةٍ كِتَابَةً.", german: "Schreib zwei Wegbeschreibungen: zum Bahnhof deiner Stadt und zu einer Buchhandlung nahe deinem Haus." },
          kind: "write",
          count: 2,
          rows: 3,
          words: ["فِي شَرْقِ الْمَدِينَةِ", "فِي وَسَطِ الْمَدِينَةِ", "أَمَامَ", "بِجَانِبِ", "عَلَى يَمِينِهَا", "عَلَى يَسَارِهَا", "بِالتَّاكْسِي", "بِالْأُوتُوبِيسِ", "بِمِتْرُو الْأَنْفَاقِ", "اِمْشِ", "ثُمَّ"],
          noun: "Wegbeschreibungen",
          minWords: 8,
          model: "مَحَطَّةُ الْقِطَارِ فِي وَسَطِ الْمَدِينَةِ أَمَامَ الْمَيْدَانِ الرَّئِيسِيِّ. أَصِلُ إِلَيْهَا بِالْأُوتُوبِيسِ أَوْ بِمِتْرُو الْأَنْفَاقِ.",
        },
        { heading: { arabic: "٥ – اِقْرَأْ أَمَامَ الْفَصْلِ وَصْفَ طَرِيقٍ وَاحِدٍ مِنْ هَذِهِ الْمَعْلُومَاتِ كَالْمِثَالِ:", german: "Lies eine deiner Wegbeschreibungen in der Klasse vor – wie im Beispiel." }, kind: "text", blocks: [{ lines: ["مَحَطَّةُ الْقِطَارِ فِي مَدِينَةِ لَنْدَن أَمَامَ … فِي مَيْدَانِ … وَعَلَى يَمِينِهَا … إِلَخْ."] }] },
      ],
    },
    {
      slug: "step-16",
      kind: "worksheet",
      title: "Gespräch ٢: der Stammbaum",
      navLabel: "Gespräch ٢",
      instruction: rules("مُحَادَثَةٌ ٢ – تَدْرِيبٌ (٩): شَجَرَةُ الْعَائِلَةِ", "Übung 9: Sieh dir den Stammbaum an und beantworte die Fragen zur Familie von Abeer. Dann zeichne deinen eigenen Stammbaum und frag deinen Partner nach seiner Familie."),
      parts: [
        { kind: "text", blocks: [{ lines: TREE_TEXT, image: { src: `${IMG}/family-tree.svg`, alt: "Der Stammbaum des Buches: oben Ibrahim und Nabila; darunter Madeleine, Wahib, Murqus, Umm Nadia, Nadi und Marcel; unten Sami, Abeer, Susi, Ra'if und Tahani." } }] },
        { kind: "quiz", items: TREE_QUESTIONS },
        {
          heading: { arabic: "٢ – اُرْسُمْ شَجَرَةَ الْعَائِلَةِ السَّابِقَةَ بِدُونِ أَسْمَاءٍ. اِسْأَلْ زَمِيلَكَ عَنْ عَائِلَتِهِ وَامْلَأِ الْفَرَاغَ بِالْأَسْئِلَةِ:", german: "Zeichne den Stammbaum ohne Namen, frag deinen Partner nach seiner Familie und schreib seine Antworten auf." },
          kind: "text",
          blocks: [{ lines: FAMILY_QUESTIONS }],
        },
        { kind: "write", count: 3, rows: 2, words: ["وَالِدُهُ", "وَالِدَتُهُ", "أَخُوهُ", "أُخْتُهُ", "عَمُّهُ", "خَالُهُ", "جَدُّهُ", "جَدَّتُهُ", "ابْنُ عَمِّهِ", "اسْمُ"], noun: "Antworten", minWords: 3, model: "اسْمُ وَالِدِهِ مُحَمَّد. لَهُ أَخٌ وَاحِدٌ اسْمُهُ عَلِيّ." },
      ],
    },
    {
      slug: "step-17",
      kind: "table",
      title: "Wiederholung: die Idafa",
      navLabel: "Idafa",
      instruction: rules("تَذَكَّرْ – أَوَّلًا: الْإِضَافَةُ", "Wiederholung der Einheit: was eine Idafa ist, bestimmt oder unbestimmt, das gesprochene ة, die Verneinung und eine Idafa mit mehreren Gliedern."),
      tables: REVIEW_IDAFA,
      quiz: Q_REVIEW_IDAFA,
    },
    {
      slug: "step-18",
      kind: "table",
      title: "Wiederholung: die Vergangenheit",
      navLabel: "Vergangenheit",
      instruction: rules(
        "ثَانِيًا: الْفِعْلُ الْمَاضِي الصَّحِيحُ – كَلِمَاتٌ تُعَبِّرُ عَنِ الزَّمَنِ الْمَاضِي – ١ – تَصْرِيفُ الْفِعْلِ الْمَاضِي الصَّحِيحِ – ٢ – نَفْيُ الْفِعْلِ الْمَاضِي الصَّحِيحِ",
        "Wiederholung: die Wörter für die Vergangenheit, die Formen von لَبِسَ und die Verneinung mit لَمْ und مَا – dieselben Tabellen wie in Lektion 3.",
        "Das Buch druckt hier für هُمَا (Frauen) „لبسا“ – richtig ist لَبِسَتَا, wie in der Tabelle."
      ),
      tables: [...RULE_PAST, ...RULE_PAST_NEG],
      quiz: [...Q_PAST, ...Q_PAST_NEG],
      animation: { scenes: [...ANIM_PAST.scenes, ...ANIM_PAST_NEG.scenes] },
    },
    {
      slug: "step-19",
      kind: "table",
      title: "Wiederholung: Präpositionen und Ortsadverbien",
      navLabel: "Wiederholung",
      instruction: rules("ثَالِثًا: حُرُوفُ الْجَرِّ – رَابِعًا: ظَرْفُ الْمَكَانِ – خَامِسًا: شِبْهُ الْجُمْلَةِ – سَادِسًا: التَّرْكِيبُ الْإِضَافِيُّ", "Wiederholung: die Präpositionen, mit Pronomen und verneint; die Ortsadverbien für den Weg; Halbsatz und Idafa – im Satz und allein."),
      tables: REVIEW_JARR,
      quiz: Q_REVIEW_JARR,
    },
  ],
};
