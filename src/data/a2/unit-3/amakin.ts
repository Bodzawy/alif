import type { A1Lesson, A1Word, ClozeItem, ClozePart, Dialogue, DialogueSpeaker, FreeGapItem, MatchContent, PhraseItem, QuizItem, SentenceItem, TableBlock, TableCell, TableQuiz, WordGroup } from "@/data/types";
import { transliterate } from "@/lib/arabic/transliterate";

import { unvocalised } from "../../a1/letter-lesson";
import { ANIM_IDAFA, ANIM_IDAFA_2, ANIM_PAST, ANIM_PAST_NEG } from "./rule-animations";

// A2 · Lektion 3 – الوحدة الثانية «كَيْفَ أَصِلُ إِلَى هُنَاكَ؟» · تقديم (١أ) "أَمَاكِنُ وَمُوَاصَلَاتٌ" and تقديم (١ب)
// "مَاذَا فَعَلَتْ وَفَاء أَمْسِ؟" (book "لغتنا الفصحى 2", pages 56–85; PDF page = book page + 28).
//
// The lesson follows the book page by page, in the book's order – nothing is added that the book does not have:
//   p. 56     تقديم (١أ)        compound place names from lists ١ and ٢                    [match]
//   p. 56–57  الحوار            the lady asks for the taxi stand; "listen, then complete"   [dialogue (audio) · quiz]
//   p. 58     لاحظ القواعد ١–٣  the Idafa, what it is for, the spoken ة                      [table]
//   p. 59     القاعدة ٤–٦       definite / indefinite Mudaf ilaihi, لَيْسَتْ + Idafa, sentence or phrase  [table]
//   p. 60     تدريب ١ ٢         Idafa or not; choose the Mudaf ilaihi                       [quiz · cloze]
//   p. 61–62  تدريب ٣ ٤ ٥       the function of the Idafa; connect and complete; answer in the negative  [quiz · worksheet · quiz]
//   p. 63     تدريب ٦ ٧         a sentence about a picture; ask your partner                 [worksheet]
//   p. 64–66  تقديم (١ب)        the verbs of Wafaa's day, the text, the table                [words · phrases + reading parts]
//   p. 67–68  لاحظ القواعد      words for the past, the past tense of لَبِسَ, لَمْ and مَا     [table]
//   p. 69–72  تدريب ١–٧         sentence halves, past forms, verbs in gaps, negative answers, dates, Wahid's letter, word order
//   p. 73–75  تدريب ٨           the family of Am Hassan (listening; the text is on p. 75)   [dialogue (audio) · quiz · worksheet]
//   p. 76–79  تدريب ٩ · قراءة ١  the Arab family; the novelist Halim Barakat                  [cloze · phrases + reading parts]
//   p. 80–82  تدريب ١١          word order, sentence halves, describing, asking your partner [sentences · worksheet]
//   p. 83–85  تدريب ١٢ ١٣       transport in the city; at the airport information desk      [words · worksheet · dialogue]
// Not in the app (the book has no text to work with): قراءة (٢) / تدريب ١٠ (website) and the geographical text of
// CD 12 (only its useful words are printed). The pictures of تدريب ٦ (p. 63), the verb pictures (p. 64), the two
// women of تدريب ١١-٣ (p. 81) and the transport pictures (p. 83) are described in words until they are drawn.
// Pronunciation rules of the evaluated items: scripts/a1-rules.ts.

const IMG = "/images/a2/unit-3";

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
const pic = (file: string, alt: string) => ({ src: `${IMG}/${file}.svg`, alt });
const word = (id: string, arabic: string, german: string, image?: { src: string; alt: string }): A1Word => ({ id, arabic, german, transliteration: transliterate(arabic), exercise: { id, target: strip(arabic), modelText: arabic }, ...(image ? { image } : {}) });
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
const rules = (arabic: string, german: string) => ({ arabic, german });

// ------------------------------------------------------------------ p. 56 · كَوِّنْ تَرْكِيبَاتٍ مِنْ ١، ٢ كَالْمِثَالِ
// (no key in the book: one pair per word is the one the dialogue and the unit use; where another fits, it counts too)
const COMPOUNDS: MatchContent = {
  image: pic("kiosk-bus-stop", "Eine Haltestelle: Neben dem Zeitungskiosk steht das Haltestellenschild, zwei Leute warten auf den Bus."),
  promptTitle: "(١)",
  optionTitle: "(٢)",
  rtl: true,
  prompts: [
    { id: "c1", arabic: "مِتْرُو", answer: "o7", result: { arabic: "مِتْرُو الْأَنْفَاقِ", german: "die U-Bahn" } },
    { id: "c2", arabic: "إِشَارَةُ", answer: "o8", result: { arabic: "إِشَارَةُ الْمُرُورِ", german: "die Verkehrsampel" } },
    { id: "c3", arabic: "بَابُ", answer: "o3", accept: ["o6"], result: { arabic: "بَابُ الْبَنْكِ", german: "der Eingang der Bank" } },
    { id: "c4", arabic: "سَيَّارَةُ", answer: "o5", accept: ["o2", "o1"], result: { arabic: "سَيَّارَةُ ابْنِ عَمِّي", german: "das Auto meines Cousins" } },
    { id: "c5", arabic: "دَرَّاجَةُ", answer: "o2", accept: ["o5", "o1"], result: { arabic: "دَرَّاجَةُ مَاجِد", german: "Magids Fahrrad" } },
    { id: "c6", arabic: "سَاحَةُ", answer: "o4", result: { arabic: "سَاحَةُ الِانْتِظَارِ", german: "der Warteplatz, der Parkplatz" } },
    { id: "c7", arabic: "رَصِيفُ", answer: "o6", result: { arabic: "رَصِيفُ الْقِطَارِ", german: "der Bahnsteig" } },
    { id: "c8", arabic: "مَوْقِفُ", answer: "o9", result: { arabic: "مَوْقِفُ السَّيَّارَاتِ", german: "der Parkplatz" } },
    { id: "c9", arabic: "حَقِيبَةُ", answer: "o1", accept: ["o2", "o5"], result: { arabic: "حَقِيبَتِي", german: "meine Tasche (حَقِيبَةُ + أَنَا)" } },
  ],
  options: [
    { id: "o1", label: "أ", arabic: "أَنَا" },
    { id: "o2", label: "ب", arabic: "مَاجِد" },
    { id: "o3", label: "ت", arabic: "الْبَنْكِ" },
    { id: "o4", label: "ث", arabic: "الِانْتِظَارِ" },
    { id: "o5", label: "ج", arabic: "ابْنِ عَمِّي" },
    { id: "o6", label: "ح", arabic: "الْقِطَارِ" },
    { id: "o7", label: "خ", arabic: "الْأَنْفَاقِ" },
    { id: "o8", label: "د", arabic: "الْمُرُورِ" },
    { id: "o9", label: "ذ", arabic: "السَّيَّارَاتِ" },
  ],
};

// ------------------------------------------------------------------ p. 57 · الحوار (CD 1)
const taxiStand: Dialogue = {
  id: "a2-3-taxi",
  scene: pic("rain-scene", "Regen in der Stadt: Ein Mann mit Fahrrad hält sich die Zeitung über den Kopf, eine Frau geht unter einem Regenschirm, dahinter eine Haltestelle, ein Metro-Schild, eine Ampel und ein Taxi."),
  intro: "Es regnet. Eine Dame mit einer schweren Tasche fragt einen Mann mit Fahrrad nach dem Taxistand, dem Bahnhof und der U-Bahn.",
  speakers: [sp("sayyida", "Die Dame", "female-1", "Eine Dame mit Regenschirm"), sp("rajul", "Der Mann", "male-1", "Ein Mann mit Fahrrad")],
  lines: [
    dl("a2-3-d1-1", "sayyida", "مِنْ فَضْلِكَ، هَلْ هُنَا مَوْقِفُ التَّاكْسِي؟", "Entschuldigung, ist hier der Taxistand?"),
    dl("a2-3-d1-2", "rajul", "لَا، هُنَا لَيْسَ مَوْقِفَ التَّاكْسِي. هَذِهِ مَحَطَّةُ أُوتُوبِيسٍ، مَوْقِفُ التَّاكْسِي بِجَانِبِ بَابِ الْبَنْكِ.", "Nein, hier ist nicht der Taxistand. Das ist eine Bushaltestelle; der Taxistand ist neben dem Eingang der Bank."),
    dl("a2-3-d1-3", "sayyida", "وَأَيْنَ بَابُ الْبَنْكِ؟", "Und wo ist der Eingang der Bank?"),
    dl("a2-3-d1-4", "rajul", "بَابُ الْبَنْكِ خَلْفَ سَاحَةِ الِانْتِظَارِ.", "Der Eingang der Bank ist hinter dem Parkplatz."),
    dl("a2-3-d1-5", "sayyida", "خَلْفَ سَاحَةِ الِانْتِظَارِ. إِمْ .. وَهَلْ مَحَطَّةُ الْقِطَارِ قَرِيبَةٌ مِنْ هُنَا؟", "Hinter dem Parkplatz. Hm … und ist der Bahnhof nah von hier?"),
    dl("a2-3-d1-6", "rajul", "لَا، لَا، مَحَطَّةُ الْقِطَارِ بَعِيدَةٌ مِنْ هُنَا. مَحَطَّةُ الْقِطَارِ فِي شَارِعِ رَمْسِيس.", "Nein, nein, der Bahnhof ist weit von hier. Der Bahnhof ist in der Ramses-Straße."),
    dl("a2-3-d1-7", "sayyida", "آه .. الْجَوُّ مُمْطِرٌ وَبَارِدٌ .. وَحَقِيبَتِي ثَقِيلَةٌ .. أَيْنَ مِتْرُو الْأَنْفَاقِ؟", "Ach … es regnet und ist kalt … und meine Tasche ist schwer … Wo ist die U-Bahn?"),
    dl("a2-3-d1-8", "rajul", "مِتْرُو الْأَنْفَاقِ أَمَامَ إِشَارَةِ الْمُرُورِ.", "Die U-Bahn ist vor der Verkehrsampel."),
    dl("a2-3-d1-9", "sayyida", "أَمَامَ إِشَارَةِ الْمُرُورِ .. شُكْرًا جَزِيلًا.", "Vor der Ampel … vielen Dank."),
    dl("a2-3-d1-10", "rajul", "عَفْوًا.", "Gern geschehen."),
  ],
};

// p. 56 · "اسمع الحوار ثم أكمل" ١–٧ (the dialogue decides)
const TAXI_GAPS: QuizItem[] = [
  {
    id: "tg1",
    section: { arabic: "اِسْمَعِ الْحِوَارَ ثُمَّ أَكْمِلْ:", german: "Hör den Dialog und ergänze die Sätze:" },
    arabic: "السَّيِّدَةُ تَسْأَلُ عَنْ مَوْقِفِ …",
    german: "Die Dame fragt nach dem … -Stand.",
    note: "Die Dame: مِنْ فَضْلِكَ، هَلْ هُنَا مَوْقِفُ التَّاكْسِي؟",
    questions: [mc("Antwort", "التَّاكْسِي", ["الْأُوتُوبِيسِ", "السَّيَّارَاتِ"])],
  },
  { id: "tg2", arabic: "هَذِهِ مَحَطَّةُ …", german: "Das ist eine …-Haltestelle.", note: "Der Mann: هَذِهِ مَحَطَّةُ أُوتُوبِيسٍ.", questions: [mc("Antwort", "أُوتُوبِيسٍ", ["قِطَارٍ", "مِتْرُو"])] },
  { id: "tg3", arabic: "بَابُ الْبَنْكِ خَلْفَ …", german: "Der Eingang der Bank ist hinter …", note: "Der Mann: بَابُ الْبَنْكِ خَلْفَ سَاحَةِ الِانْتِظَارِ.", questions: [mc("Antwort", "سَاحَةِ الِانْتِظَارِ", ["إِشَارَةِ الْمُرُورِ", "مَحَطَّةِ الْقِطَارِ"])] },
  { id: "tg4", arabic: "… بَعِيدَةٌ عَنْ هُنَا.", german: "… ist weit von hier.", note: "Der Mann: مَحَطَّةُ الْقِطَارِ بَعِيدَةٌ مِنْ هُنَا.", questions: [mc("Antwort", "مَحَطَّةُ الْقِطَارِ", ["مَحَطَّةُ الْأُوتُوبِيسِ", "سَاحَةُ الِانْتِظَارِ"])] },
  { id: "tg5", arabic: "… ثَقِيلَةٌ.", german: "… ist schwer.", note: "Die Dame: وَحَقِيبَتِي ثَقِيلَةٌ.", questions: [mc("Antwort", "حَقِيبَةُ السَّيِّدَةِ", ["سَيَّارَةُ الرَّجُلِ", "دَرَّاجَةُ الرَّجُلِ"])] },
  { id: "tg6", arabic: "مِتْرُو … أَمَامَ …", german: "Die … -Bahn ist vor der …", note: "Der Mann: مِتْرُو الْأَنْفَاقِ أَمَامَ إِشَارَةِ الْمُرُورِ.", questions: [mc("Antwort", "الْأَنْفَاقِ … إِشَارَةِ الْمُرُورِ", ["الْأَنْفَاقِ … بَابِ الْبَنْكِ", "الْقِطَارِ … إِشَارَةِ الْمُرُورِ"])] },
  { id: "tg7", arabic: "مَوْقِفُ التَّاكْسِي بِجَانِبِ …", german: "Der Taxistand ist neben …", note: "Der Mann: مَوْقِفُ التَّاكْسِي بِجَانِبِ بَابِ الْبَنْكِ.", questions: [mc("Antwort", "بَابِ الْبَنْكِ", ["مَحَطَّةِ الْأُوتُوبِيسِ", "شَارِعِ رَمْسِيس"])] },
];

// ------------------------------------------------------------------ p. 58 · لاحظ القواعد ١ ٢ ٣
const RULE_IDAFA: TableBlock[] = [
  {
    id: "idafa-1",
    titleArabic: "١ – الْإِضَافَةُ تَتَكَوَّنُ مِنْ:",
    title: "1 – Woraus die Idafa besteht",
    columns: [
      { arabic: "الْمُضَافُ", german: "das erste Nomen (Mudaf)" },
      { arabic: "الْمُضَافُ إِلَيْهِ", german: "das zweite Nomen (Mudaf ilaihi)" },
    ],
    rows: [
      [cell("بَابُ", "Tür, Eingang"), cell("بَنْكٍ / الْبَنْكِ", "einer Bank / der Bank")],
      [label("نَكِرَةٌ", "ohne الـ und ohne Tanwin"), label("نَكِرَةٌ / مَعْرِفَةٌ", "mit oder ohne الـ")],
      [label("الْإِعْرَابُ حَسَبَ مَوْقِعِهِ", "der Fall je nach Stellung im Satz"), label("مَجْرُورٌ بِالْكَسْرَةِ دَائِمًا", "immer im Genitiv (Kasra)")],
    ],
  },
  {
    id: "idafa-2",
    titleArabic: "٢ – لَاحِظْ تَرْكِيبَ الْإِضَافَةِ فِي الْعِبَارَاتِ ١، ٢، ٣",
    title: "2 – Wofür die Idafa steht",
    columns: [
      { arabic: "الْمُضَافُ", german: "Mudaf" },
      { arabic: "الْمُضَافُ إِلَيْهِ", german: "Mudaf ilaihi" },
      { arabic: "وَظِيفَةُ الْإِضَافَةِ", german: "Aufgabe der Idafa" },
    ],
    rows: [
      [cell("حَقِيبَةُ أَحْمَد", "Ahmads Tasche"), label("أَحْمَد (عَاقِلٌ)", "eine Person"), label("لِلْمِلْكِيَّةِ", "Besitz")],
      [cell("سَاعَةُ حَائِطٍ", "eine Wanduhr"), label("حَائِطٍ (غَيْرُ عَاقِلٍ)", "eine Sache"), label("لِلتَّحْدِيدِ", "nähere Bestimmung")],
      [cell("شَارِعُ رَمْسِيس", "die Ramses-Straße"), label("رَمْسِيس (اسْمٌ)", "ein Name"), label("لِلْأَسْمَاءِ الْمُرَكَّبَةِ (الْعَلَمُ)", "zusammengesetzte Namen")],
    ],
  },
  {
    id: "idafa-3",
    titleArabic: "٣ – نُطْقُ التَّاءِ لِلْإِضَافَةِ",
    title: "3 – Das ة des Mudaf wird gesprochen",
    columns: [
      { arabic: "الْإِضَافَةُ", german: "Idafa" },
      { arabic: "النُّطْقُ", german: "Aussprache" },
    ],
    rows: [
      [cell("عَائِلَةُ أَبِي", "die Familie meines Vaters"), label("ʿāʾila-tu abī")],
      [cell("سَيَّارَةُ لَيْلَى", "Lailas Auto"), label("sayyāra-tu Lailā")],
      [cell("حَقِيبَةُ الْمَدْرَسَةِ", "die Schultasche"), label("ḥaqība-tu l-madrasa")],
    ],
    note: "يَجِبُ نُطْقُ تَاءِ الْمُضَافِ الْمُؤَنَّثِ: das ة am Ende des Mudaf wird als -t- gesprochen.",
  },
];
const Q_IDAFA: TableQuiz[] = [
  { id: "qi1", prompt: "„der Eingang der Bank“", options: ["الْبَابُ الْبَنْكِ", "بَابُ الْبَنْكِ", "بَابٌ الْبَنْكُ"], answer: 1 },
  { id: "qi2", prompt: "Welche Endung hat das Mudaf ilaihi? بَابُ …", options: ["الْبَنْكُ", "الْبَنْكِ", "الْبَنْكَ"], answer: 1 },
  { id: "qi3", prompt: "سَاعَةُ حَائِطٍ (eine Wanduhr) – wofür steht die Idafa?", options: ["لِلْمِلْكِيَّةِ", "لِلتَّحْدِيدِ", "لِلْأَسْمَاءِ الْمُرَكَّبَةِ"], answer: 1 },
  { id: "qi4", prompt: "„Ahmads Tasche“", options: ["حَقِيبَةُ أَحْمَد", "الْحَقِيبَةُ أَحْمَد", "حَقِيبَةٌ أَحْمَد"], answer: 0 },
  { id: "qi5", prompt: "شَارِعُ رَمْسِيس – wofür steht die Idafa?", options: ["لِلْمِلْكِيَّةِ", "لِلتَّحْدِيدِ", "لِلْأَسْمَاءِ الْمُرَكَّبَةِ"], answer: 2 },
];

// ------------------------------------------------------------------ p. 59 · القاعدة ٤ ٥ ٦
const RULE_IDAFA_2: TableBlock[] = [
  {
    id: "idafa-4",
    titleArabic: "٤ – الْمُضَافُ إِلَيْهِ مَعْرِفَةٌ وَأَحْيَانًا نَكِرَةٌ لِلتَّخْصِيصِ",
    title: "4 – Das Mudaf ilaihi: bestimmt, manchmal unbestimmt",
    columns: [
      { arabic: "إِضَافَةٌ لِلتَّعْرِيفِ", german: "bestimmt" },
      { arabic: "إِضَافَةٌ لِلتَّخْصِيصِ", german: "welche Art" },
    ],
    rows: [
      [cell("سَيَّارَةُ الطَّبِيبِ", "das Auto des Arztes"), cell("سَيَّارَةُ طَبِيبٍ", "das Auto eines Arztes")],
      [cell("كِتَابُ أَحْمَد", "Ahmads Buch"), cell("كِتَابُ وَلَدٍ", "das Buch eines Jungen")],
    ],
  },
  {
    id: "idafa-5",
    titleArabic: "٥ – النَّفْيُ: لَيْسَ / لَيْسَتْ … + الْإِضَافَةُ",
    title: "5 – Verneinung mit لَيْسَ / لَيْسَتْ",
    columns: [
      { arabic: "السُّؤَالُ", german: "Frage" },
      { arabic: "الْإِجَابَةُ", german: "Antwort" },
    ],
    rows: [[cell("هَلْ هَذِهِ حَقِيبَةُ الْمُدَرِّسَةِ؟", "Ist das die Tasche der Lehrerin?"), cell("لَا. هَذِهِ لَيْسَتْ حَقِيبَةَ الْمُدَرِّسَةِ. هَذِهِ حَقِيبَةُ الطَّالِبِ.", "Nein. Das ist nicht die Tasche der Lehrerin. Das ist die Tasche des Schülers.")]],
    note: "Nach لَيْسَ / لَيْسَتْ steht das Mudaf im Akkusativ (حَقِيبَةَ); das Mudaf ilaihi bleibt im Genitiv (الْمُدَرِّسَةِ).",
  },
  {
    id: "idafa-6",
    titleArabic: "٦ – جُمْلَةٌ أَمْ تَرْكِيبٌ إِضَافِيٌّ؟",
    title: "6 – Satz oder Idafa?",
    columns: [
      { arabic: "جُمْلَةٌ", german: "Satz" },
      { arabic: "تَرْكِيبٌ إِضَافِيٌّ (إِضَافَةٌ)", german: "Idafa" },
    ],
    rows: [
      [cell("هَذِهِ حَقِيبَةُ الْمُدَرِّسَةِ", "Das ist die Tasche der Lehrerin."), cell("حَقِيبَةُ الْمُدَرِّسَةِ", "die Tasche der Lehrerin")],
      [label("مُبْتَدَأٌ + خَبَرٌ (تَرْكِيبٌ إِضَافِيٌّ)", "Subjekt + Prädikat (eine Idafa)"), label("الْإِضَافَةُ لَيْسَتْ جُمْلَةً وَلَكِنَّهَا عِبَارَةٌ فَقَطْ", "kein Satz, nur eine Wortgruppe")],
    ],
  },
];
const Q_IDAFA_2: TableQuiz[] = [
  { id: "qj1", prompt: "„das Auto eines Arztes“ (irgendeines Arztes)", options: ["سَيَّارَةُ الطَّبِيبِ", "سَيَّارَةُ طَبِيبٍ", "السَّيَّارَةُ طَبِيبٌ"], answer: 1 },
  { id: "qj2", prompt: "„Das ist nicht die Tasche der Lehrerin.“", options: ["هَذِهِ لَيْسَتْ حَقِيبَةُ الْمُدَرِّسَةِ", "هَذِهِ لَيْسَتْ حَقِيبَةَ الْمُدَرِّسَةِ", "هَذِهِ لَيْسَ حَقِيبَةَ الْمُدَرِّسَةِ"], answer: 1 },
  { id: "qj3", prompt: "Welche Zeile ist ein ganzer Satz?", options: ["حَقِيبَةُ الْمُدَرِّسَةِ", "هَذِهِ حَقِيبَةُ الْمُدَرِّسَةِ"], answer: 1 },
  { id: "qj4", prompt: "„das Buch des Jungen“ (eines bestimmten)", options: ["كِتَابُ الْوَلَدِ", "كِتَابُ وَلَدٍ", "الْكِتَابُ الْوَلَدُ"], answer: 0 },
];

// ------------------------------------------------------------------ p. 60 · تدريب ١: "اقرأ وعيّن الإضافة واكتبها في الجدول كالمثال"
const IDAFA = "إِضَافَةٌ";
const OTHER = "عِبَارَةٌ أُخْرَى";
const pickIdafa = (id: string, arabic: string, german: string, idafa: boolean, note: string, section?: QuizItem["section"]): QuizItem => ({
  id,
  ...(section ? { section } : {}),
  arabic,
  german,
  note,
  questions: [{ prompt: "Idafa oder andere Wortgruppe?", options: [IDAFA, OTHER], answer: idafa ? 0 : 1 }],
});
const PICK_IDAFA: QuizItem[] = [
  pickIdafa("pi1", "بِنْتٌ جَمِيلَةٌ", "ein schönes Mädchen", false, "Nomen + Adjektiv – das Adjektiv richtet sich nach dem Nomen (beide mit Tanwin): keine Idafa.", { arabic: "اِقْرَأْ وَعَيِّنِ الْإِضَافَةَ:", german: "Lies und bestimme: Ist es eine Idafa? Das Buch nennt als Beispiel كُشْكُ الْجَرَائِدِ." }),
  pickIdafa("pi2", "الرَّجُلُ الطَّوِيلُ", "der große Mann", false, "Nomen + Adjektiv, beide mit الـ: keine Idafa."),
  pickIdafa("pi3", "حِذَائِي جَدِيدٌ", "Mein Schuh ist neu.", false, "Ein ganzer Satz: حِذَائِي (Subjekt) + جَدِيدٌ (Prädikat)."),
  pickIdafa("pi4", "كُشْكُ الْجَرَائِدِ", "der Zeitungskiosk", true, "Das Beispiel des Buches: كُشْكُ (Mudaf) + الْجَرَائِدِ (Mudaf ilaihi, Genitiv)."),
  pickIdafa("pi5", "حَقِيبَةُ طَبِيبٍ", "eine Arzttasche", true, "حَقِيبَةُ + طَبِيبٍ: Idafa mit unbestimmtem Mudaf ilaihi (لِلتَّخْصِيصِ)."),
  pickIdafa("pi6", "مَكْتَبُ الْمُدِيرِ", "das Büro des Direktors", true, "مَكْتَبُ + الْمُدِيرِ (Genitiv): Idafa."),
  pickIdafa("pi7", "بَيْتُ جَدَّتِي", "das Haus meiner Großmutter", true, "بَيْتُ + جَدَّتِي: Idafa."),
  pickIdafa("pi8", "بَابُ الْمُسْتَشْفَى", "der Eingang des Krankenhauses", true, "بَابُ + الْمُسْتَشْفَى: Idafa."),
  pickIdafa("pi9", "إِشَارَةُ الْمُرُورِ", "die Verkehrsampel", true, "إِشَارَةُ + الْمُرُورِ: Idafa."),
  pickIdafa("pi10", "حُجْرَةٌ وَاسِعَةٌ", "ein geräumiges Zimmer", false, "Nomen + Adjektiv (beide mit Tanwin): keine Idafa."),
  pickIdafa("pi11", "سَيَّارَةُ رَجُلٍ", "das Auto eines Mannes", true, "سَيَّارَةُ + رَجُلٍ: Idafa (لِلتَّخْصِيصِ)."),
  pickIdafa("pi12", "فَصْلُ مُحَمَّدٍ", "Muhammads Klasse", true, "فَصْلُ + مُحَمَّدٍ: Idafa (Besitz)."),
];

// ------------------------------------------------------------------ p. 60 · تدريب ٢: "اختر المضاف إليه المناسب لتكوّن جملة مفيدة" (the book's three options each)
const MUDAF_ILAIHI: ClozeItem[] = [
  one("mi1", "١", ["مَحَطَّةُ ", g(["الْقِطَارِ", "قِطَارٍ"], ["الْوَلَدُ"]), " بَعِيدَةٌ عَنْ هُنَا."], "Das Mudaf ilaihi steht im Genitiv (ـِ)."),
  one("mi2", "٢", ["أَزْهَارُ ", g(["الْحَدِيقَةِ"], ["حَدِيقَةٌ", "الْحِذَاءُ"]), " مُلَوَّنَةٌ."], "Das Mudaf ilaihi steht im Genitiv (ـِ) – und es muss passen."),
  one("mi3", "٣", ["هَذِهِ نَوَافِذُ ", g(["الْبَيْتِ"], ["بَيْتٌ", "الْحَقِيبَةِ"]), "."], "Fenster – von welchem Ding? Und: Genitiv (ـِ)."),
  one("mi4", "٤", ["مَكْتَبُ ", g(["الْمُدِيرِ"], ["مُدِيرٌ", "الْكِتَابُ"]), " مُضِيءٌ."], "Das Mudaf ilaihi steht im Genitiv (ـِ)."),
  one("mi5", "٥", ["مَدِينَةُ ", g(["وَاشِنْطُن"], ["ضَخْمَةٌ", "كَبِيرَةٌ"]), " عَاصِمَةُ أَمْرِيكَا."], "Eine Stadt mit Namen: مَدِينَةُ + der Name."),
  one("mi6", "٦", ["هُوَ ابْنُ ", g(["الْمُدِيرِ"], ["السَّبُّورَةِ", "بِنْتُ"]), "."], "Wessen Sohn? Eine Person – im Genitiv."),
  one("mi7", "٧", ["هَذِهِ ", g(["كُرَّاسَتِي"], ["كُرَّاسَةُ الْمِتْرُو", "كُرَّاسَةُ الْقِطَّةُ"]), "."], "Das Buch bietet ـي an: كُرَّاسَةُ + أَنَا = كُرَّاسَتِي."),
];

// ------------------------------------------------------------------ p. 61 · تدريب ٣: "أكتب الإضافة تحت وظيفتها في الجدول كالمثال"
const OWN = "مِلْكِيَّةٌ";
const DEF = "تَحْدِيدٌ";
const NAME = "اسْمُ عَلَمٍ";
const kindOf = (id: string, arabic: string, german: string, right: string, note: string, section?: QuizItem["section"]): QuizItem => ({
  id,
  ...(section ? { section } : {}),
  arabic,
  german,
  note,
  questions: [{ prompt: "Wofür steht die Idafa?", options: [OWN, DEF, NAME], answer: [OWN, DEF, NAME].indexOf(right) }],
});
const IDAFA_KINDS: QuizItem[] = [
  kindOf("ik1", "حُجْرَةُ السُّفْرَةِ", "das Esszimmer", DEF, "Welches Zimmer? Das Zimmer zum Essen – nähere Bestimmung.", { arabic: "اُكْتُبِ الْإِضَافَةَ تَحْتَ وَظِيفَتِهَا:", german: "Ordne jede Idafa ihrer Aufgabe zu: Besitz, nähere Bestimmung oder Name. Die Beispiele des Buches: مَحْفَظَتُهُ – مَدْخَلُ الْمُسْتَشْفَى – عَبْدُ اللَّهِ." }),
  kindOf("ik2", "مَدْخَلُ الْمُسْتَشْفَى", "der Eingang des Krankenhauses", DEF, "Das Beispiel des Buches für تَحْدِيدٌ."),
  kindOf("ik3", "بَابُ زُوَيْلَة", "Bab Zuwaila (ein altes Stadttor in Kairo)", NAME, "Der Name eines Tores in Kairo."),
  kindOf("ik4", "سُوقُ الْحَمِيدِيَّةِ", "der Suq al-Hamidiyya (in Damaskus)", NAME, "Der Name eines Marktes in Damaskus."),
  kindOf("ik5", "شَارِعُ عَدْلِي", "die Adli-Straße", NAME, "Der Name einer Straße."),
  kindOf("ik6", "نَوَافِذُ الْعِمَارَةِ", "die Fenster des Wohnhauses", DEF, "Welche Fenster? Die des Hauses – nähere Bestimmung."),
  kindOf("ik7", "مَعْهَدُ اللُّغَاتِ", "das Sprachinstitut", DEF, "Welches Institut? Eines für Sprachen – nähere Bestimmung."),
  kindOf("ik8", "عَبْدُ اللَّهِ", "Abdallah (ein Name)", NAME, "Das Beispiel des Buches für اسْمُ عَلَمٍ."),
  kindOf("ik9", "قَلْعَةُ صَلَاحِ الدِّينِ", "die Zitadelle Saladins (in Kairo)", NAME, "Der Name der Zitadelle in Kairo."),
  kindOf("ik10", "مَحْفَظَتُهُ", "seine Geldbörse", OWN, "Das Beispiel des Buches für مِلْكِيَّةٌ: مَحْفَظَةُ + هُوَ."),
  kindOf("ik11", "مَيْدَانُ الْعَتَبَةِ", "der Ataba-Platz (in Kairo)", NAME, "Der Name eines Platzes in Kairo."),
  kindOf("ik12", "كُتُبُهُمْ", "ihre Bücher", OWN, "كُتُبُ + هُمْ: wem die Bücher gehören."),
  kindOf("ik13", "كَوْكَبُ الزُّهَرَةِ", "der Planet Venus", NAME, "Der Name eines Planeten."),
];

// ------------------------------------------------------------------ p. 61–62 · تدريب ٤: "صل كل كلمة بالمضاف إليه المناسب واكتب جملة"
const CONNECT: MatchContent = {
  promptTitle: "Das Wort (الْمُضَافُ)",
  optionTitle: "Das Mudaf ilaihi",
  rtl: true,
  prompts: [
    { id: "k1", arabic: "إِشَارَةُ", answer: "x6", result: { arabic: "إِشَارَةُ الْمُرُورِ", german: "die Verkehrsampel" } },
    { id: "k2", arabic: "مَدْخَلُ", answer: "x1", accept: ["x9", "x5", "x3"], result: { arabic: "مَدْخَلُ الْعِمَارَةِ", german: "der Eingang des Wohnhauses" } },
    { id: "k3", arabic: "كُشْكُ", answer: "x2", result: { arabic: "كُشْكُ السَّجَائِرِ", german: "der Zigarettenkiosk" } },
    { id: "k4", arabic: "مَكْتَبُ", answer: "x9", accept: ["x1"], result: { arabic: "مَكْتَبُ السِّفَارَةِ", german: "das Büro der Botschaft" } },
    { id: "k5", arabic: "حُجْرَةُ", answer: "x10", accept: ["x8"], result: { arabic: "حُجْرَةُ السُّفْرَةِ", german: "das Esszimmer" } },
    { id: "k6", arabic: "نَوَافِيرُ", answer: "x3", result: { arabic: "نَوَافِيرُ الْحَدِيقَةِ", german: "die Springbrunnen des Gartens" } },
    { id: "k7", arabic: "شَارِعُ", answer: "x4", result: { arabic: "شَارِعُ الْبَرَازِيلِ", german: "die Brasilien-Straße" } },
    { id: "k8", arabic: "تَذْكَرَةُ", answer: "x5", result: { arabic: "تَذْكَرَةُ السِّينِمَا", german: "die Kinokarte" } },
    { id: "k9", arabic: "سَجَّادَةُ", answer: "x8", accept: ["x10"], result: { arabic: "سَجَّادَةُ الصَّالُونِ", german: "der Teppich des Salons" } },
    { id: "k10", arabic: "زُجَاجَةُ", answer: "x7", result: { arabic: "زُجَاجَةُ الْمَاءِ", german: "die Wasserflasche" } },
  ],
  options: [
    { id: "x1", label: "أ", arabic: "الْعِمَارَةِ" },
    { id: "x2", label: "ب", arabic: "السَّجَائِرِ" },
    { id: "x3", label: "ت", arabic: "الْحَدِيقَةِ" },
    { id: "x4", label: "ث", arabic: "الْبَرَازِيلِ" },
    { id: "x5", label: "ج", arabic: "السِّينِمَا" },
    { id: "x6", label: "ح", arabic: "الْمُرُورِ" },
    { id: "x7", label: "خ", arabic: "الْمَاءِ" },
    { id: "x8", label: "د", arabic: "الصَّالُونِ" },
    { id: "x9", label: "ذ", arabic: "السِّفَارَةِ" },
    { id: "x10", label: "ر", arabic: "السُّفْرَةِ" },
  ],
};
// "أكمل الجمل" (free: the book gives no key; the model answers use the pairs above)
const COMPLETE_SENTENCES: FreeGapItem[] = [
  { id: "cs1", number: "١", parts: ["السَّيَّارَةُ تَقِفُ أَمَامَ", null, "."], gaps: [{ model: "مَدْخَلِ الْعِمَارَةِ", wide: true }] },
  { id: "cs2", number: "٢", parts: [null, "بِجَانِبِ", null, "."], gaps: [{ model: "كُشْكُ السَّجَائِرِ", wide: true }, { model: "إِشَارَةِ الْمُرُورِ", wide: true }] },
  { id: "cs3", number: "٣", parts: [null, "يَوْمَ السَّبْتِ السَّاعَةَ الرَّابِعَةَ."], gaps: [{ model: "تَذْكَرَةُ السِّينِمَا", wide: true }] },
  { id: "cs4", number: "٤", parts: ["هَذِهِ", null, "."], gaps: [{ model: "زُجَاجَةُ الْمَاءِ", wide: true }] },
  { id: "cs5", number: "٥", parts: [null, "فَوْقَ التِّلِيفِزْيُون."], gaps: [{ model: "زُجَاجَةُ الْمَاءِ", wide: true }] },
  { id: "cs6", number: "٦", parts: [null, "فِي آخِرِ", null, "."], gaps: [{ model: "مَكْتَبُ السِّفَارَةِ", wide: true }, { model: "شَارِعِ الْبَرَازِيلِ", wide: true }] },
  { id: "cs7", number: "٧", parts: [null, "الْحَدِيقَةِ جَمِيلَةٌ وَمُلَوَّنَةٌ."], gaps: [{ model: "نَوَافِيرُ" }] },
  { id: "cs8", number: "٨", parts: [null, "كَبِيرَةٌ وَنَظِيفَةٌ."], gaps: [{ model: "حُجْرَةُ السُّفْرَةِ", wide: true }] },
];

// ------------------------------------------------------------------ p. 62 · تدريب ٥: "أجب في النفي كالمثال" (the first answer is the book's example)
const neg = (id: string, arabic: string, german: string, right: string, wrong: [string, string], note: string): QuizItem => {
  const options = sorted([right, ...wrong]);
  return { id, arabic, german, note, questions: [{ prompt: "Die Antwort", options, answer: options.indexOf(right) }] };
};
const NEGATIVE: QuizItem[] = [
  neg("ng2", "هَلْ هَذِهِ سَاعَةُ يَدٍ؟ (سَاعَةُ حَائِطٍ)", "Ist das eine Armbanduhr? – Nein, eine Wanduhr.", "لَا، هَذِهِ لَيْسَتْ سَاعَةَ يَدٍ. هَذِهِ سَاعَةُ حَائِطٍ.", ["لَا، هَذِهِ لَيْسَتْ سَاعَةُ يَدٍ. هَذِهِ سَاعَةُ حَائِطٍ.", "لَا، هَذِهِ لَيْسَ سَاعَةَ يَدٍ. هَذِهِ سَاعَةُ حَائِطٍ."], "Für هَذِهِ: لَيْسَتْ – und danach das Mudaf im Akkusativ: سَاعَةَ يَدٍ."),
  neg("ng3", "هَلْ هَؤُلَاءِ أَوْلَادُكُمْ؟ (خَالِد)", "Sind das eure Kinder? – Nein, Khalids.", "لَا، هَؤُلَاءِ لَيْسُوا أَوْلَادَنَا. هَؤُلَاءِ أَوْلَادُ خَالِد.", ["لَا، هَؤُلَاءِ لَيْسُوا أَوْلَادُنَا. هَؤُلَاءِ أَوْلَادُ خَالِد.", "لَا، هَؤُلَاءِ لَيْسَ أَوْلَادَكُمْ. هَؤُلَاءِ أَوْلَادُ خَالِد."], "Für هَؤُلَاءِ (Menschen, m): لَيْسُوا + Akkusativ – und aus „eure“ wird in der Antwort „unsere“: أَوْلَادَنَا."),
  neg("ng4", "هَلْ هَذَا شَارِعُ جَامِعَةِ الدُّوَلِ الْعَرَبِيَّةِ؟ (سُورِيَا)", "Ist das die Straße der Arabischen Liga? – Nein, die Syrien-Straße.", "لَا، هَذَا لَيْسَ شَارِعَ جَامِعَةِ الدُّوَلِ الْعَرَبِيَّةِ. هَذَا شَارِعُ سُورِيَا.", ["لَا، هَذَا لَيْسَ شَارِعُ جَامِعَةِ الدُّوَلِ الْعَرَبِيَّةِ. هَذَا شَارِعُ سُورِيَا.", "لَا، هَذَا لَيْسَتْ شَارِعَ جَامِعَةِ الدُّوَلِ الْعَرَبِيَّةِ. هَذَا شَارِعُ سُورِيَا."], "Für هَذَا: لَيْسَ + Akkusativ: شَارِعَ."),
  neg("ng5", "هَلْ هَذِهِ جَامِعَةُ عَيْنِ شَمْسٍ؟ (الْقَاهِرَة)", "Ist das die Ain-Schams-Universität? – Nein, die Universität Kairo.", "لَا، هَذِهِ لَيْسَتْ جَامِعَةَ عَيْنِ شَمْسٍ. هَذِهِ جَامِعَةُ الْقَاهِرَةِ.", ["لَا، هَذِهِ لَيْسَتْ جَامِعَةُ عَيْنِ شَمْسٍ. هَذِهِ جَامِعَةُ الْقَاهِرَةِ.", "لَا، هَذِهِ لَيْسَ جَامِعَةَ عَيْنِ شَمْسٍ. هَذِهِ جَامِعَةُ الْقَاهِرَةِ."], "Für هَذِهِ: لَيْسَتْ + Akkusativ: جَامِعَةَ."),
  neg("ng6", "هَلْ عِنْدَهُمَا بَوَّابُ عِمَارَةٍ؟ (ضَابِطُ أَمْنٍ)", "Haben die beiden einen Hausmeister? – Nein, einen Sicherheitsbeamten.", "لَا، لَيْسَ عِنْدَهُمَا بَوَّابُ عِمَارَةٍ. عِنْدَهُمَا ضَابِطُ أَمْنٍ.", ["لَا، لَيْسَ عِنْدَهُمَا بَوَّابَ عِمَارَةٍ. عِنْدَهُمَا ضَابِطُ أَمْنٍ.", "لَا، لَيْسُوا عِنْدَهُمَا بَوَّابُ عِمَارَةٍ. عِنْدَهُمَا ضَابِطُ أَمْنٍ."], "Besitz verneint man mit لَيْسَ عِنْدَ – das, was man (nicht) hat, bleibt im Nominativ: بَوَّابُ."),
];

// ------------------------------------------------------------------ p. 63 · تدريب ٦ ٧
const PICTURES = "Die acht Bilder des Buches: ein Hund, ein Haus, ein Kleid, ein Anzug, Socken, eine Teekanne, ein bekannter Mann, eine Tür.";
const PICTURE_GAPS: FreeGapItem[] = [
  { id: "pg2", number: "٢", parts: [null, "الْعَائِلَةِ مَشْهُورٌ."], gaps: [{ model: "بَيْتُ" }] },
  { id: "pg4", number: "٤", parts: [null, "سُعَاد ضَيِّقٌ."], gaps: [{ model: "فُسْتَانُ" }] },
  { id: "pg6", number: "٦", parts: [null, "الشَّايِ سَاخِنٌ."], gaps: [{ model: "إِبْرِيقُ" }] },
];
const PICTURE_WORDS = ["الْكَلْبُ", "الْبَيْتُ", "الْفُسْتَانُ", "الْبَدْلَةُ", "الْجَوْرَبُ", "إِبْرِيقُ الشَّايِ", "الرَّجُلُ", "الْبَابُ", "سِعْرُ", "لَوْنُ", "مَشْهُورٌ", "سَاخِنٌ", "جُنَيْهًا"];

// ------------------------------------------------------------------ p. 64 · تقديم (١ب): the verbs of the pictures (in the order of the text)
const VERBS: WordGroup = {
  id: "verbs",
  title: "Was hat Wafaa gestern gemacht?",
  titleArabic: "اُدْرُسْ هَذِهِ الْأَفْعَالَ",
  words: [
    word("a2-3-v1", "اسْتَيْقَظَتْ", "sie ist aufgewacht", pic("v1-wake", "Wafaa wacht auf und streckt sich")),
    word("a2-3-v2", "أَخَذَتْ دُشًّا", "sie hat geduscht", pic("v2-shower", "Wafaa duscht")),
    word("a2-3-v3", "حَضَّرَتِ الْإِفْطَارَ", "sie hat das Frühstück gemacht", pic("v3-breakfast", "Wafaa macht das Frühstück")),
    word("a2-3-v4", "اشْتَرَتْ", "sie hat eingekauft", pic("v4-shop", "Wafaa kauft ein")),
    word("a2-3-v5", "طَبَخَتْ", "sie hat gekocht", pic("v5-cook", "Wafaa kocht")),
    word("a2-3-v6", "نَظَّفَتْ", "sie hat geputzt", pic("v6-clean", "Wafaa putzt mit dem Staubsauger")),
    word("a2-3-v7", "أَكَلَتِ الْغَدَاءَ", "sie hat zu Mittag gegessen", pic("v7-lunch", "Wafaa isst zu Mittag")),
    word("a2-3-v8", "شَاهَدُوا فِيلْمًا", "sie haben einen Film gesehen", pic("v8-film", "Die Familie sieht einen Film")),
    word("a2-3-v9", "غَسَلَتِ الْأَطْبَاقَ", "sie hat das Geschirr gespült", pic("v9-dishes", "Wafaa spült das Geschirr")),
    word("a2-3-v10", "ذَاكَرَتْ", "sie hat gelernt", pic("v10-study", "Wafaa lernt")),
    word("a2-3-v11", "رَقَصَ", "er hat getanzt", pic("v11-dance", "Ein junger Mann tanzt")),
    word("a2-3-v12", "نَامَتْ", "sie hat geschlafen", pic("v12-sleep", "Wafaa schläft")),
  ],
};
// p. 65 · كَلِمَاتٌ تَدُلُّ عَلَى الزَّمَنِ الْمَاضِي
const PAST_WORDS: WordGroup = {
  id: "past-words",
  title: "Wörter für die Vergangenheit",
  titleArabic: "كَلِمَاتٌ تَدُلُّ عَلَى الزَّمَنِ الْمَاضِي",
  words: [
    word("a2-3-t1", "أَمْسِ", "gestern"),
    word("a2-3-t2", "أَوَّلَ أَمْسِ", "vorgestern"),
    word("a2-3-t3", "مُنْذُ أُسْبُوعٍ", "vor einer Woche"),
    word("a2-3-t4", "الْأُسْبُوعَ الْمَاضِيَ", "letzte Woche"),
  ],
};

// ------------------------------------------------------------------ p. 65 · النص: ماذا فعلت وفاء أمس؟ (CD 5)
const WAFAA_TEXT: PhraseItem[] = [
  ph("a2-3-w-1", "فِي الصَّبَاحِ اسْتَيْقَظَتْ وَفَاء مُبَكِّرًا، ثُمَّ أَخَذَتْ دُشًّا وَلَبِسَتْ مَلَابِسَهَا.", "Am Morgen ist Wafaa früh aufgewacht, dann hat sie geduscht und sich angezogen."),
  ph("a2-3-w-2", "حَضَّرَتْ وَفَاء طَعَامَ الْإِفْطَارِ لِأُسْرَتِهَا.", "Wafaa hat das Frühstück für ihre Familie gemacht."),
  ph("a2-3-w-3", "لَبِسَ الْأَوْلَادُ مَلَابِسَ الْمَدْرَسَةِ ثُمَّ جَلَسُوا فِي الْمَطْبَخِ وَتَنَاوَلُوا إِفْطَارَهُمْ بِسُرْعَةٍ.", "Die Kinder haben ihre Schulkleidung angezogen, dann haben sie sich in die Küche gesetzt und schnell gefrühstückt."),
  ph("a2-3-w-4", "ذَهَبَتْ وَفَاء إِلَى السُّوبَرْ مَارْكِت وَاشْتَرَتْ طَلَبَاتِ الْمَنْزِلِ وَالطَّعَامَ مِثْلَ الْخُضَارِ وَالْفَاكِهَةِ وَالْخُبْزِ.", "Wafaa ist in den Supermarkt gegangen und hat eingekauft, was das Haus braucht, und Essen wie Gemüse, Obst und Brot."),
  ph("a2-3-w-5", "رَجَعَتْ إِلَى الْبَيْتِ بِسُرْعَةٍ وَطَبَخَتْ طَعَامَ الْغَدَاءِ وَنَظَّفَتِ الْمَنْزِلَ.", "Sie ist schnell nach Hause zurückgekehrt, hat das Mittagessen gekocht und die Wohnung geputzt."),
  ph("a2-3-w-6", "بَعْدَ الظُّهْرِ فِي السَّاعَةِ السَّادِسَةِ رَجَعَ سَمِير زَوْجُهَا مِنَ الْعَمَلِ.", "Am Nachmittag um sechs Uhr ist Samir, ihr Mann, von der Arbeit zurückgekommen."),
  ph("a2-3-w-7", "أَكَلَتْ وَفَاء وَزَوْجُهَا طَعَامَ الْغَدَاءِ ثُمَّ جَلَسَ سَمِير أَمَامَ التِّلِيفِزْيُون مَعَ أَوْلَادِهِ وَشَاهَدُوا فِيلْمًا لِمُدَّةِ نِصْفِ سَاعَةٍ، وَغَسَلَتْ وَفَاء الْأَطْبَاقَ.", "Wafaa und ihr Mann haben zu Mittag gegessen; dann hat sich Samir mit seinen Kindern vor den Fernseher gesetzt, sie haben eine halbe Stunde lang einen Film gesehen, und Wafaa hat das Geschirr gespült."),
  ph("a2-3-w-8", "فِي الْمَسَاءِ فِي السَّاعَةِ السَّابِعَةِ بَدَأَتْ نَادِيَة ابْنَةُ وَفَاء الْمُذَاكَرَةَ وَذَاكَرَتِ اللُّغَةَ الْعَرَبِيَّةَ وَدَرَسَتْ وَفَاء مَعَهَا اللُّغَةَ الْإِنْجِلِيزِيَّةَ.", "Am Abend um sieben Uhr hat Nadia, Wafaas Tochter, mit dem Lernen angefangen; sie hat Arabisch gelernt, und Wafaa hat mit ihr Englisch gelernt."),
  ph("a2-3-w-9", "وَلَكِنَّ مَحْمُود ابْنَ وَفَاء الْكَبِيرَ ذَهَبَ إِلَى حَفْلَةِ عِيدِ مِيلَادٍ وَلَعِبَ وَرَقَصَ كَثِيرًا.", "Aber Mahmud, Wafaas älterer Sohn, ist zu einer Geburtstagsfeier gegangen und hat viel gespielt und getanzt."),
  ph("a2-3-w-10", "السَّاعَةَ الْعَاشِرَةَ تَعِبَتْ وَفَاء وَلَمْ تَفْعَلْ شَيْئًا آخَرَ وَدَخَلَتْ سَرِيرَهَا وَنَامَتْ.", "Um zehn Uhr war Wafaa müde, hat nichts mehr gemacht, ist ins Bett gegangen und eingeschlafen."),
];
const WAFAA_QUESTIONS: QuizItem[] = [
  { id: "wq1", arabic: "مَاذَا فَعَلَتْ وَفَاء أَوَّلًا؟", german: "Was hat Wafaa zuerst gemacht?", note: "Im Text: فِي الصَّبَاحِ اسْتَيْقَظَتْ وَفَاء مُبَكِّرًا.", questions: [mc("Antwort", "اسْتَيْقَظَتْ مُبَكِّرًا", ["طَبَخَتْ طَعَامَ الْغَدَاءِ", "غَسَلَتِ الْأَطْبَاقَ"])] },
  { id: "wq2", arabic: "مَاذَا فَعَلَتْ بَعْدَ السُّوبَرْ مَارْكِت؟", german: "Was hat sie nach dem Supermarkt gemacht?", note: "Im Text: رَجَعَتْ إِلَى الْبَيْتِ بِسُرْعَةٍ وَطَبَخَتْ طَعَامَ الْغَدَاءِ.", questions: [mc("Antwort", "رَجَعَتْ إِلَى الْبَيْتِ وَطَبَخَتْ طَعَامَ الْغَدَاءِ", ["أَخَذَتْ دُشًّا وَلَبِسَتْ مَلَابِسَهَا", "ذَهَبَتْ إِلَى حَفْلَةِ عِيدِ مِيلَادٍ"])] },
  { id: "wq3", arabic: "مَاذَا فَعَلَ سَمِير بَعْدَ الْغَدَاءِ؟", german: "Was hat Samir nach dem Mittagessen gemacht?", note: "Im Text: جَلَسَ سَمِير أَمَامَ التِّلِيفِزْيُون مَعَ أَوْلَادِهِ وَشَاهَدُوا فِيلْمًا.", questions: [mc("Antwort", "جَلَسَ أَمَامَ التِّلِيفِزْيُون مَعَ أَوْلَادِهِ", ["غَسَلَ الْأَطْبَاقَ", "ذَاكَرَ اللُّغَةَ الْعَرَبِيَّةَ"])] },
  { id: "wq4", arabic: "مَاذَا فَعَلَ مَحْمُود فِي الْمَسَاءِ؟", german: "Was hat Mahmud am Abend gemacht?", note: "Im Text: مَحْمُود … ذَهَبَ إِلَى حَفْلَةِ عِيدِ مِيلَادٍ وَلَعِبَ وَرَقَصَ كَثِيرًا.", questions: [mc("Antwort", "ذَهَبَ إِلَى حَفْلَةِ عِيدِ مِيلَادٍ", ["ذَاكَرَ اللُّغَةَ الْإِنْجِلِيزِيَّةَ", "نَامَ مُبَكِّرًا"])] },
  {
    id: "wq5",
    section: { arabic: "٣ – هَلْ عَمِلَتْ وَفَاء شَيْئًا آخَرَ فِي الْمَسَاءِ بَعْدَ السَّاعَةِ الْعَاشِرَةِ؟", german: "Hat Wafaa am Abend nach zehn Uhr noch etwas gemacht?" },
    arabic: "هَلْ عَمِلَتْ وَفَاء شَيْئًا آخَرَ بَعْدَ السَّاعَةِ الْعَاشِرَةِ؟",
    german: "Hat Wafaa nach zehn Uhr noch etwas gemacht?",
    note: "Im Text: السَّاعَةَ الْعَاشِرَةَ تَعِبَتْ وَفَاء وَلَمْ تَفْعَلْ شَيْئًا آخَرَ.",
    questions: [mc("Antwort", "لَا، تَعِبَتْ وَلَمْ تَفْعَلْ شَيْئًا آخَرَ وَنَامَتْ", ["نَعَمْ، ذَاكَرَتِ اللُّغَةَ الْإِنْجِلِيزِيَّةَ", "نَعَمْ، ذَهَبَتْ إِلَى حَفْلَةٍ"])],
  },
];

// ------------------------------------------------------------------ p. 67 · لاحظ القواعد: الزمن الماضي
const PRONOUN_COLUMNS = [
  { arabic: "الضَّمِيرُ", german: "Pronomen" },
  { arabic: "الْفِعْلُ (لَبِسَ)", german: "Verb (anziehen)" },
  { arabic: "النِّهَايَةُ", german: "Endung" },
];
export const RULE_PAST: TableBlock[] = [
  {
    id: "past-words",
    titleArabic: "كَلِمَاتٌ تُعَبِّرُ عَنِ الزَّمَنِ الْمَاضِي",
    title: "Wörter für die Vergangenheit",
    columns: [
      { arabic: "الْكَلِمَةُ", german: "Wort" },
      { arabic: "الْمَعْنَى", german: "Bedeutung" },
    ],
    rows: [
      [cell("أَمْسِ"), label("gestern")],
      [cell("أَوَّلَ أَمْسِ"), label("vorgestern")],
      [cell("مُنْذُ يَوْمَيْنِ"), label("vor zwei Tagen")],
      [cell("مِنْ أُسْبُوعٍ"), label("vor einer Woche")],
      [cell("الْأُسْبُوعَ الْمَاضِيَ"), label("letzte Woche")],
      [cell("السَّنَةَ الْمَاضِيَةَ"), label("letztes Jahr")],
      [cell("الْأُسْبُوعَ السَّابِقَ"), label("die Woche davor")],
    ],
  },
  {
    id: "past-1",
    titleArabic: "١ – تَصْرِيفُ الْفِعْلِ الْمَاضِي الصَّحِيحِ",
    title: "1 – Die Vergangenheit: ich, wir, du, ihr",
    columns: PRONOUN_COLUMNS,
    rows: [
      [cell("أَنَا", "ich"), cell("لَبِسْتُ"), label("ـتُ")],
      [cell("نَحْنُ", "wir"), cell("لَبِسْنَا"), label("ـنَا")],
      [cell("أَنْتَ", "du (m)"), cell("لَبِسْتَ"), label("ـتَ")],
      [cell("أَنْتِ", "du (f)"), cell("لَبِسْتِ"), label("ـتِ")],
      [cell("أَنْتُمَا", "ihr beide"), cell("لَبِسْتُمَا"), label("ـتُمَا")],
      [cell("أَنْتُمْ", "ihr (m)"), cell("لَبِسْتُمْ"), label("ـتُمْ")],
      [cell("أَنْتُنَّ", "ihr (f)"), cell("لَبِسْتُنَّ"), label("ـتُنَّ")],
    ],
  },
  {
    id: "past-2",
    titleArabic: "تَصْرِيفُ الْفِعْلِ الْمَاضِي (٢)",
    title: "Die Vergangenheit: er, sie",
    columns: PRONOUN_COLUMNS,
    rows: [
      [cell("هُوَ", "er"), cell("لَبِسَ"), label("ـَ")],
      [cell("هِيَ", "sie"), cell("لَبِسَتْ"), label("ـَتْ")],
      [cell("هُمَا", "sie beide (m)"), cell("لَبِسَا"), label("ـَا")],
      [cell("هُمَا", "sie beide (f)"), cell("لَبِسَتَا"), label("ـَتَا")],
      [cell("هُمْ", "sie (m)"), cell("لَبِسُوا"), label("ـُوا")],
      [cell("هُنَّ", "sie (f)"), cell("لَبِسْنَ"), label("ـْنَ")],
    ],
    note: "Den Dual (هُمَا، أَنْتُمَا) musst du jetzt noch nicht lernen – das Buch nennt ihn freiwillig. Alle Formen der Vergangenheit kommen ausführlich in Einheit 5 und 6.",
  },
];
export const Q_PAST: TableQuiz[] = [
  { id: "qp1", prompt: "„ich habe angezogen“", options: ["لَبِسْتُ", "لَبِسْتَ", "لَبِسَتْ"], answer: 0 },
  { id: "qp2", prompt: "„sie (eine Frau) hat angezogen“", options: ["لَبِسْتِ", "لَبِسَتْ", "لَبِسْنَ"], answer: 1 },
  { id: "qp3", prompt: "„wir haben angezogen“", options: ["لَبِسْنَ", "لَبِسْنَا", "لَبِسُوا"], answer: 1 },
  { id: "qp4", prompt: "„ihr (Männer) habt angezogen“", options: ["لَبِسْتُمْ", "لَبِسُوا", "لَبِسْتُنَّ"], answer: 0 },
  { id: "qp5", prompt: "„gestern“", options: ["أَوَّلَ أَمْسِ", "أَمْسِ", "الْأُسْبُوعَ الْمَاضِيَ"], answer: 1 },
];

// ------------------------------------------------------------------ p. 68 · نفي الفعل الماضي: لَمْ + يَلْبَسْ / مَا + كَتَبَ
const NEG_COLUMNS = [
  { arabic: "الضَّمِيرُ", german: "Pronomen" },
  { arabic: "لَمْ + يَلْبَسْ", german: "لَمْ + Präsens (Jussiv)" },
  { arabic: "مَا + كَتَبَ", german: "مَا + Vergangenheit" },
];
export const RULE_PAST_NEG: TableBlock[] = [
  {
    id: "neg-1",
    titleArabic: "٢ – نَفْيُ الْفِعْلِ الْمَاضِي: لَمْ + فِعْلٌ مُضَارِعٌ مَجْزُومٌ · مَا + الْمَاضِي",
    title: "2 – Die Vergangenheit verneinen: ich, wir, du, ihr",
    columns: NEG_COLUMNS,
    rows: [
      [cell("أَنَا", "ich"), cell("لَمْ أَلْبَسْ"), cell("مَا كَتَبْتُ")],
      [cell("نَحْنُ", "wir"), cell("لَمْ نَلْبَسْ"), cell("مَا كَتَبْنَا")],
      [cell("أَنْتَ", "du (m)"), cell("لَمْ تَلْبَسْ"), cell("مَا كَتَبْتَ")],
      [cell("أَنْتِ", "du (f)"), cell("لَمْ تَلْبَسِي"), cell("مَا كَتَبْتِ")],
      [cell("أَنْتُمَا", "ihr beide"), cell("لَمْ تَلْبَسَا"), cell("مَا كَتَبْتُمَا")],
      [cell("أَنْتُمْ", "ihr (m)"), cell("لَمْ تَلْبَسُوا"), cell("مَا كَتَبْتُمْ")],
      [cell("أَنْتُنَّ", "ihr (f)"), cell("لَمْ تَلْبَسْنَ"), cell("مَا كَتَبْتُنَّ")],
    ],
  },
  {
    id: "neg-2",
    titleArabic: "نَفْيُ الْفِعْلِ الْمَاضِي (٢)",
    title: "Die Vergangenheit verneinen: er, sie",
    columns: NEG_COLUMNS,
    rows: [
      [cell("هُوَ", "er"), cell("لَمْ يَلْبَسْ"), cell("مَا كَتَبَ")],
      [cell("هِيَ", "sie"), cell("لَمْ تَلْبَسْ"), cell("مَا كَتَبَتْ")],
      [cell("هُمَا", "sie beide (m)"), cell("لَمْ يَلْبَسَا"), cell("مَا كَتَبَا")],
      [cell("هُمَا", "sie beide (f)"), cell("لَمْ تَلْبَسَا"), cell("مَا كَتَبَتَا")],
      [cell("هُمْ", "sie (m)"), cell("لَمْ يَلْبَسُوا"), cell("مَا كَتَبُوا")],
      [cell("هُنَّ", "sie (f)"), cell("لَمْ يَلْبَسْنَ"), cell("مَا كَتَبْنَ")],
    ],
    note: "Nach لَمْ steht das Präsens ohne Endung (مَجْزُومٌ), nach مَا bleibt die Vergangenheit, wie sie ist.",
  },
];
export const Q_PAST_NEG: TableQuiz[] = [
  { id: "qn1", prompt: "„Ich habe nicht angezogen.“ (mit لَمْ)", options: ["لَمْ أَلْبَسْ", "لَمْ لَبِسْتُ", "لَا أَلْبَسُ"], answer: 0 },
  { id: "qn2", prompt: "„Sie (eine Frau) hat nicht angezogen.“ (mit لَمْ)", options: ["لَمْ تَلْبَسْ", "لَمْ تَلْبَسِي", "لَمْ يَلْبَسْ"], answer: 0 },
  { id: "qn3", prompt: "„Du (Frau) hast nicht angezogen.“ (mit لَمْ)", options: ["لَمْ تَلْبَسْ", "لَمْ تَلْبَسِي", "لَمْ تَلْبَسَا"], answer: 1 },
  { id: "qn4", prompt: "„Sie (Männer) haben nicht geschrieben.“ (mit مَا)", options: ["مَا كَتَبُوا", "مَا كَتَبْنَ", "مَا كَتَبْتُمْ"], answer: 0 },
];

// ------------------------------------------------------------------ p. 69 · تدريب ١: "صل الجملة أ مع الجملة ب" (no key in the book: the pairs that make sense)
const HALVES: MatchContent = {
  promptTitle: "الْجُمْلَةُ أ",
  optionTitle: "الْجُمْلَةُ ب",
  rtl: true,
  prompts: [
    { id: "h1", arabic: "أَمْسِ اسْتَيْقَظَتْ سُعَاد مُتَأَخِّرَةً", answer: "y4", result: { arabic: "أَمْسِ اسْتَيْقَظَتْ سُعَاد مُتَأَخِّرَةً فَرَكِبَتِ التَّاكْسِي بِسُرْعَةٍ إِلَى الْعَمَلِ.", german: "Gestern ist Suad spät aufgewacht, also hat sie schnell ein Taxi zur Arbeit genommen." } },
    { id: "h2", arabic: "أَخَذَ مُصْطَفَى دُشًّا مُنْذُ سَاعَةٍ", answer: "y6", result: { arabic: "أَخَذَ مُصْطَفَى دُشًّا مُنْذُ سَاعَةٍ وَلَكِنْ لَمْ يَأْكُلْ طَعَامَ الْإِفْطَارِ أَوْ يَذْهَبْ إِلَى الْعَمَلِ بَعْدُ.", german: "Mustafa hat vor einer Stunde geduscht, aber noch nicht gefrühstückt und ist noch nicht zur Arbeit gegangen." } },
    { id: "h3", arabic: "دَرَسَتْ إِلْهَام كَثِيرًا الْيَوْمَ", answer: "y2", result: { arabic: "دَرَسَتْ إِلْهَام كَثِيرًا الْيَوْمَ وَلَكِنْ لَمْ تَعْمَلِ الْوَاجِبَ الْمَطْلُوبَ مِنَ الْمَدْرَسَةِ.", german: "Ilham hat heute viel gelernt, aber die Hausaufgabe der Schule nicht gemacht." } },
    { id: "h4", arabic: "نَظَّفَتْ سَلْوَى الْبَيْتَ وَطَبَخَتْ طَعَامَ الْعَشَاءِ", answer: "y1", result: { arabic: "نَظَّفَتْ سَلْوَى الْبَيْتَ وَطَبَخَتْ طَعَامَ الْعَشَاءِ وَلَمْ يَحْضُرِ الضُّيُوفُ حَفْلَ الْعَشَاءِ.", german: "Salwa hat das Haus geputzt und das Abendessen gekocht – und die Gäste sind nicht zum Abendessen gekommen." } },
    { id: "h5", arabic: "سَمِيرَة وَبَنَاتُهَا ذَهَبْنَ إِلَى السُّوقِ وَاشْتَرَيْنَ كُلَّ الطَّلَبَاتِ", answer: "y3", result: { arabic: "سَمِيرَة وَبَنَاتُهَا ذَهَبْنَ إِلَى السُّوقِ وَاشْتَرَيْنَ كُلَّ الطَّلَبَاتِ وَقَابَلْنَ أَصْدِقَاءَهُنَّ فِي السُّوبَرْ مَارْكِت.", german: "Samira und ihre Töchter sind auf den Markt gegangen, haben alles eingekauft und ihre Freundinnen im Supermarkt getroffen." } },
    { id: "h6", arabic: "شَاهَدُوا أَخْبَارَ السَّاعَةِ التَّاسِعَةِ", answer: "y5", result: { arabic: "شَاهَدُوا أَخْبَارَ السَّاعَةِ التَّاسِعَةِ اللَّيْلَةَ الْمَاضِيَةَ ثُمَّ دَخَلُوا سَرِيرَهُمْ وَنَامُوا بِسُرْعَةٍ.", german: "Sie haben gestern Abend die Neun-Uhr-Nachrichten gesehen, dann sind sie ins Bett gegangen und schnell eingeschlafen." } },
  ],
  options: [
    { id: "y1", label: "أ", arabic: "وَلَمْ يَحْضُرِ الضُّيُوفُ حَفْلَ الْعَشَاءِ" },
    { id: "y2", label: "ب", arabic: "وَلَكِنْ لَمْ تَعْمَلِ الْوَاجِبَ الْمَطْلُوبَ مِنَ الْمَدْرَسَةِ" },
    { id: "y3", label: "ج", arabic: "وَقَابَلْنَ أَصْدِقَاءَهُنَّ فِي السُّوبَرْ مَارْكِت" },
    { id: "y4", label: "د", arabic: "فَرَكِبَتِ التَّاكْسِي بِسُرْعَةٍ إِلَى الْعَمَلِ" },
    { id: "y5", label: "هـ", arabic: "اللَّيْلَةَ الْمَاضِيَةَ ثُمَّ دَخَلُوا سَرِيرَهُمْ وَنَامُوا بِسُرْعَةٍ" },
    { id: "y6", label: "و", arabic: "وَلَكِنْ لَمْ يَأْكُلْ طَعَامَ الْإِفْطَارِ أَوْ يَذْهَبْ إِلَى الْعَمَلِ بَعْدُ" },
  ],
};

// ------------------------------------------------------------------ p. 69–70 · تدريب ٢: "أكتب التصريف الصحيح في الزمن الماضي" (typed; the vowel signs do not count)
const past = (id: string, number: string, before: string, verb: string, after: string, accept: string[], hint: string): FreeGapItem => ({
  id,
  number,
  parts: [before, null, `(${verb}) ${after}`],
  gaps: [{ model: accept[0]!, accept, hint }],
});
const PAST_FORMS: FreeGapItem[] = [
  past("pf1", "١", "مَتَى", "تَذْهَبُ", "إِلَى النَّادِي أَمْسِ؟", ["ذَهَبْتَ"], "تَذْهَبُ = du gehst – in der Vergangenheit: ذَهَبْ + ـتَ."),
  past("pf2", "٢", "هَلْ", "تَسْمَعِينَ", "الْأَخْبَارَ هَذَا الصَّبَاحَ قَبْلَ مَوْعِدِ الْعَمَلِ؟", ["سَمِعْتِ"], "تَسْمَعِينَ = du (Frau) hörst – in der Vergangenheit: سَمِعْ + ـتِ."),
  past("pf3", "٣", "مَنْ", "يَكْتُبُ", "مَقَالَةَ الْجَرِيدَةِ الْأُسْبُوعَ الْمَاضِيَ؟", ["كَتَبَ"], "يَكْتُبُ = er schreibt – in der Vergangenheit die Grundform: كَتَبَ."),
  past("pf4", "٤", "هَلْ", "تَأْكُلُونَ", "طَعَامَ الْغَدَاءِ فِي الرِّحْلَةِ السَّابِقَةِ؟", ["أَكَلْتُمْ"], "تَأْكُلُونَ = ihr esst – in der Vergangenheit: أَكَلْ + ـتُمْ."),
  past("pf5", "٥", "الْعَامِلَاتُ", "يُنَظِّفْنَ", "الْمَكْتَبَ مُنْذُ السَّاعَةِ السَّادِسَةِ صَبَاحًا.", ["نَظَّفْنَ"], "يُنَظِّفْنَ = sie (Frauen) putzen – in der Vergangenheit: نَظَّفْ + ـنَ."),
  past("pf6", "٦", "أَنَا", "أُشَاهِدُ", "فِيلْمًا جَمِيلًا الْأُسْبُوعَ الْمَاضِيَ.", ["شَاهَدْتُ"], "أُشَاهِدُ = ich sehe – in der Vergangenheit: شَاهَدْ + ـتُ."),
  past("pf7", "٧", "هِيَ", "تُسَافِرُ", "إِلَى رُومَا السَّنَةَ الْمَاضِيَةَ.", ["سَافَرَتْ"], "تُسَافِرُ = sie reist – in der Vergangenheit: سَافَرَ + ـتْ."),
  past("pf8", "٨", "هَلْ", "تَدْرُسْنَ", "فِي جَامِعَةِ كَمْبْرِيدْج اللُّغَةَ الْإِنْجِلِيزِيَّةَ؟", ["دَرَسْتُنَّ"], "تَدْرُسْنَ = ihr (Frauen) lernt – in der Vergangenheit: دَرَسْ + ـتُنَّ."),
];

// ------------------------------------------------------------------ p. 70 · تدريب ٣: "املأ الفراغ بالفعل المناسب مع التصريف في الزمن الماضي"
const VERB_BANK = ["يَأْكُلُ – يَسْمَعُ – يَذْهَبُ – يُشَاهِدُ – يَحْمِلُ – يَجْلِسُ – يَعْمَلُ – يَشْرَبُ – يَرْسُمُ – يَرْجِعُ – يَدْخُلُ – يَأْخُذُ – يَعْرِفُ"];
const VERB_GAPS: FreeGapItem[] = [
  {
    id: "vg1",
    number: "١",
    parts: ["الْأُسْبُوعَ الْمَاضِيَ، الْأَصْدِقَاءُ", null, "مَطْعَمًا قَرِيبًا وَ", null, "قَهْوَةً وَ", null, "طَعَامَ الْغَدَاءِ مَعًا."],
    gaps: [
      { model: "دَخَلُوا", accept: ["دَخَلُوا"], hint: "Die Freunde (sie, m): يَدْخُلُ → دَخَلُوا." },
      { model: "شَرِبُوا", accept: ["شَرِبُوا"], hint: "Kaffee: يَشْرَبُ → شَرِبُوا." },
      { model: "أَكَلُوا", accept: ["أَكَلُوا"], hint: "Das Mittagessen: يَأْكُلُ → أَكَلُوا." },
    ],
  },
  {
    id: "vg2",
    number: "٢",
    parts: ["صَبَاحَ أَمْسِ", null, "الْأُمُّ طِفْلَهَا الْمَرِيضَ وَ", null, "إِلَى الْمُسْتَشْفَى."],
    gaps: [
      { model: "حَمَلَتْ", accept: ["حَمَلَتْ"], hint: "Die Mutter (sie) trägt ihr Kind: يَحْمِلُ → حَمَلَتْ." },
      { model: "ذَهَبَتْ", accept: ["ذَهَبَتْ", "رَجَعَتْ"], hint: "Sie (die Mutter): يَذْهَبُ → ذَهَبَتْ." },
    ],
  },
  {
    id: "vg3",
    number: "٣",
    parts: ["نَحْنُ لَمْ", null, "عَنْ مُغَنِّيَةِ الْأُوبِرَا هَذِهِ مِنْ قَبْلُ وَلَمْ", null, "لَهَا أَيَّ فِيلْمٍ."],
    gaps: [
      { model: "نَسْمَعْ", accept: ["نَسْمَعْ"], hint: "Nach لَمْ steht das Präsens ohne Endung: wir → نَسْمَعْ." },
      { model: "نُشَاهِدْ", accept: ["نُشَاهِدْ"], hint: "Nach لَمْ steht das Präsens ohne Endung: wir → نُشَاهِدْ." },
    ],
  },
  { id: "vg4", number: "٤", parts: ["مُنْذُ مَتَى", null, "إِلَى الْبَيْتِ؟ وَأَيْنَ أَوْلَادُكُمْ؟"], gaps: [{ model: "رَجَعْتُمْ", accept: ["رَجَعْتُمْ", "دَخَلْتُمْ"], hint: "Ihr (m): يَرْجِعُ → رَجَعْتُمْ." }] },
  {
    id: "vg5",
    number: "٥",
    parts: ["طَالِبَاتُ كُلِّيَّةِ الْفُنُونِ الْجَمِيلَةِ", null, "فِي الْحَدِيقَةِ وَ", null, "صُوَرًا طَبِيعِيَّةً جَيِّدَةً جِدًّا."],
    gaps: [
      { model: "جَلَسْنَ", accept: ["جَلَسْنَ"], hint: "Die Studentinnen (sie, f): يَجْلِسُ → جَلَسْنَ." },
      { model: "رَسَمْنَ", accept: ["رَسَمْنَ"], hint: "Bilder malen: يَرْسُمُ → رَسَمْنَ." },
    ],
  },
  { id: "vg6", number: "٦", parts: ["هَلْ", null, "طُوَالَ الْأُسْبُوعِ يَا دُعَاء، هَلْ عِنْدَكِ إِجَازَةٌ أَمْ لَا؟"], gaps: [{ model: "عَمِلْتِ", accept: ["عَمِلْتِ"], hint: "Du (Duaa, eine Frau): يَعْمَلُ → عَمِلْتِ." }] },
  {
    id: "vg7",
    number: "٧",
    parts: ["يَا ابْنِي لِمَاذَا", null, "كُلَّ هَذِهِ النُّقُودِ مِنْ حَقِيبَتِي وَأَنَا لَمْ", null, "؟"],
    gaps: [
      { model: "أَخَذْتَ", accept: ["أَخَذْتَ"], hint: "Du (mein Sohn): يَأْخُذُ → أَخَذْتَ." },
      { model: "أَعْرِفْ", accept: ["أَعْرِفْ"], hint: "Nach لَمْ steht das Präsens ohne Endung: ich → أَعْرِفْ." },
    ],
  },
];

// ------------------------------------------------------------------ p. 70–71 · تدريب ٤: "أجب في النفي" (free: the answer starts with لَمْ – or مَا)
const no = (id: string, number: string, question: string, model: string): FreeGapItem => ({
  id,
  number,
  parts: [`${question} – لَا،`, null, "."],
  gaps: [{ model, begins: ["لَمْ", "مَا"], wide: true }],
});
const NO_ANSWERS: FreeGapItem[] = [
  no("na1", "١", "هَلْ قَابَلْتِ ابْنَتَكِ الْيَوْمَ؟ هَلْ نَظَرْتِ إِلَى مَلَابِسِهَا الْغَرِيبَةِ؟", "لَمْ أُقَابِلِ ابْنَتِي الْيَوْمَ وَلَمْ أَنْظُرْ إِلَى مَلَابِسِهَا الْغَرِيبَةِ"),
  no("na2", "٢", "هَلْ سَافَرْتُمْ إِلَى الْبُرْتُغَالِ مِنْ قَبْلُ؟", "لَمْ نُسَافِرْ إِلَى الْبُرْتُغَالِ مِنْ قَبْلُ"),
  no("na3", "٣", "هَلْ كَتَبْتُنَّ دَرْسَ الْيَوْمِ؟", "لَمْ نَكْتُبْ دَرْسَ الْيَوْمِ"),
  no("na4", "٤", "هَلْ خَرَجَتْ نَبِيلَة مِنْ حُجْرَتِهَا؟", "لَمْ تَخْرُجْ نَبِيلَة مِنْ حُجْرَتِهَا"),
  no("na5", "٥", "هَلْ حَضَرَ يُوسُف الْيَوْمَ إِلَى الْعَمَلِ؟", "لَمْ يَحْضُرْ يُوسُف الْيَوْمَ إِلَى الْعَمَلِ"),
  no("na6", "٦", "هَلْ هَؤُلَاءِ السَّيِّدَاتُ شَرِبْنَ كُلَّ الْعَصِيرِ؟", "لَمْ يَشْرَبْنَ كُلَّ الْعَصِيرِ"),
  no("na7", "٧", "هَلِ الْمُوَظَّفُونَ اسْتَخْدَمُوا هَذَا الْكُمْبْيُوتَرَ أَمْسِ؟", "لَمْ يَسْتَخْدِمُوا هَذَا الْكُمْبْيُوتَرَ أَمْسِ"),
  no("na8", "٨", "هَلْ دَخَلْتَ إِلَى الْمُدِيرِ الْيَوْمَ؟", "لَمْ أَدْخُلْ إِلَى الْمُدِيرِ الْيَوْمَ"),
];

// ------------------------------------------------------------------ p. 71 · تدريب ٥: "ماذا حدث في هذا اليوم؟ صل الجملة أ مع الجملة ب"
// (the book prints the moon landing as ٢٠ يوليو ١٦٩٠ – it was 1969; the app shows the right year)
const DATES: MatchContent = {
  promptTitle: "الْجُمْلَةُ أ",
  optionTitle: "الْجُمْلَةُ ب",
  rtl: true,
  prompts: [
    { id: "dt1", arabic: "فِي ١٢ مَايُو سَنَةَ ١٨٥٤", answer: "ev3", result: { arabic: "فِي ١٢ مَايُو سَنَةَ ١٨٥٤ عَمِلَتْ فْلُورَانْس نَايْتِنْجِل الْمُمَرِّضَةُ الْمَشْهُورَةُ فِي مُسْتَشْفَيَاتٍ كَثِيرَةٍ.", german: "Florence Nightingale, die bekannte Krankenschwester, arbeitete in vielen Krankenhäusern." } },
    { id: "dt2", arabic: "فِي ٢٠ يُولْيُو سَنَةَ ١٩٦٩", answer: "ev1", result: { arabic: "فِي ٢٠ يُولْيُو سَنَةَ ١٩٦٩ سَافَرَ أَوَّلُ شَخْصٍ لِلْقَمَرِ.", german: "Am 20. Juli 1969 reiste der erste Mensch zum Mond." } },
    { id: "dt3", arabic: "١٥ سِبْتَمْبِر ٢٠٠٠", answer: "ev2", result: { arabic: "فِي ١٥ سِبْتَمْبِر ٢٠٠٠ بَدَأَتِ الْمُبَارَيَاتُ الْأُولِمْبِيَّةُ فِي سِيدْنِي.", german: "Am 15. September 2000 begannen die Olympischen Spiele in Sydney." } },
    { id: "dt4", arabic: "٢٢ نُوفَمْبِر ١٩٦٣", answer: "ev4", result: { arabic: "فِي ٢٢ نُوفَمْبِر ١٩٦٣ مَاتَ جُون كِينِيدِي.", german: "Am 22. November 1963 starb John F. Kennedy." } },
    { id: "dt5", arabic: "١ أُكْتُوبَر ٢٠٠٠", answer: "ev5", result: { arabic: "فِي ١ أُكْتُوبَر ٢٠٠٠ خَتَمَ اللَّاعِبُونَ الْمُبَارَيَاتِ الْأُولِمْبِيَّةَ بِحَفْلَةِ خِتَامٍ جَمِيلَةٍ.", german: "Am 1. Oktober 2000 beendeten die Sportler die Olympischen Spiele mit einer schönen Abschlussfeier." } },
  ],
  options: [
    { id: "ev1", label: "أ", arabic: "سَافَرَ أَوَّلُ شَخْصٍ لِلْقَمَرِ" },
    { id: "ev2", label: "ب", arabic: "بَدَأَتِ الْمُبَارَيَاتُ الْأُولِمْبِيَّةُ فِي سِيدْنِي" },
    { id: "ev3", label: "ج", arabic: "عَمِلَتْ فْلُورَانْس نَايْتِنْجِل الْمُمَرِّضَةُ الْمَشْهُورَةُ فِي كُلِّ إِنْجِلْتِرَا فِي مُسْتَشْفَيَاتٍ كَثِيرَةٍ وَمَاتَتْ فِي سِنِّ ٩٠ سَنَةً" },
    { id: "ev4", label: "د", arabic: "مَاتَ جُون كِينِيدِي" },
    { id: "ev5", label: "هـ", arabic: "خَتَمَ اللَّاعِبُونَ الْمُبَارَيَاتِ الْأُولِمْبِيَّةَ النِّهَائِيَّةَ بِحَفْلَةِ خِتَامٍ جَمِيلَةٍ" },
  ],
};

// ------------------------------------------------------------------ p. 72 · تدريب ٦: Wahid's letter, choose the right verb (where both forms fit, both count)
const LETTER: ClozeItem[] = [
  one("lt1", "", ["عَزِيزِي وَجْدِي: آسِفٌ لَمْ ",g(["أَكْتُبْ"], ["تَكْتُبْ"]), " لَكَ مِنْ قَبْلُ وَلَكِنْ أَنَا وَزُمَلَائِي ", g(["رَجَعْنَا"], ["رَجَعُوا"]), " مِنْ رِحْلَةِ الْوَاحَاتِ لَيْلَةَ أَمْسِ."], "Wahid spricht von sich: ich – und „ich und meine Kollegen“ = wir."),
  one("lt2", "", ["الْمَكَانُ هُنَاكَ جَمِيلٌ جِدًّا، ", g(["أَخَذْنَا"], ["أَخَذْتُنَّ"]), " مَعَنَا خَيْمَةً كَبِيرَةً."], "مَعَنَا = mit uns: also wir."),
  one("lt3", "", [g(["رَكِبْنَا", "رَكِبْتُ"], []), " سَيَّارَةً كَبِيرَةً وَ", g(["أَحْضَرْنَا", "أَحْضَرْتُ"], []), " مُشْتَرَيَاتٍ كَثِيرَةً مِثْلَ الْأَطْعِمَةِ وَالْمَاءِ وَالْخُبْزِ وَالْفَاكِهَةِ."], "Hier passen beide Formen: ich oder wir."),
  one("lt4", "", ["إِيهَاب صَدِيقِي ", g(["طَبَخَ"], ["طَبَخُوا"]), " لَنَا طَعَامًا لَذِيذًا. وَ", g(["شَرِبْنَا", "شَرِبْتُ"], []), " مَاءً كَثِيرًا مِنَ الْحَرِّ."], "Ihab ist eine Person: er."),
  one("lt5", "", [g(["جَلَسْتُ"], ["جَلَسْتُنَّ"]), " فِي الصَّحْرَاءِ وَ", g(["شَاهَدْتُ"], ["شَاهَدُوا"]), " الْقَمَرَ فِي اللَّيْلِ."], "Wahid erzählt: ich."),
  one("lt6", "", [g(["سَبَحْتُ"], ["سَبَحْنَ"]), " كَثِيرًا فِي الصَّبَاحِ وَ", g(["قَرَأْتُ"], ["قَرَأْتُمْ"]), " كُتُبًا كَثِيرَةً."], "Wahid erzählt: ich."),
  one("lt7", "", ["فِي الْمَسَاءِ كُلُّنَا ", g(["غَنَّيْنَا"], ["غَنَّيْتُ"]), " وَ", g(["رَقَصْنَا"], ["رَقَصْنَ"]), " وَ", g(["لَعِبْنَا"], ["لَعِبْتُ"]), " أَلْعَابًا مُخْتَلِفَةً. الرِّحْلَةُ كَانَتْ جَمِيلَةً جِدًّا."], "كُلُّنَا = wir alle."),
];

// ------------------------------------------------------------------ p. 72 · تدريب ٧: "رتّب لتكوّن جملة"
const ORDER_7: SentenceItem[] = [
  { id: "o1", number: "١", words: ["فِيلْمًا جَمِيلًا", "أَمْسِ", "شَاهَدَتْ"], solutions: [[2, 0, 1], [1, 2, 0]] },
  { id: "o2", number: "٢", words: ["سِنٍّ صَغِيرَةٍ", "لَمْ نَعْرِفْ", "وَنَحْنُ فِي", "الْكُمْبْيُوتَرَ"], solutions: [[1, 3, 2, 0]] },
  { id: "o3", number: "٣", words: ["فِي غُرْفَةٍ وَاحِدَةٍ", "سَكَنْتُ", "أَيَّامَ الدِّرَاسَةِ", "مَعَ زَمِيلَتِي وَصَدِيقَتِي"], solutions: [[1, 3, 0, 2], [1, 0, 3, 2], [1, 3, 2, 0], [1, 2, 3, 0], [2, 1, 3, 0], [2, 1, 0, 3]] },
  { id: "o4", number: "٤", words: ["لَعِبُوا كُرَةَ الْقَدَمِ", "مُنْذُ أَيَّامِ الْجَامِعَةِ", "كُلُّ زُمَلَائِي"], solutions: [[2, 0, 1]] },
  { id: "o5", number: "٥", words: ["هَذِهِ الْحَادِثَةِ", "لَمْ أَقْرَأْ عَنْ", "فِي جَرِيدَةِ الْيَوْمِ"], solutions: [[1, 0, 2]] },
  { id: "o6", number: "٦", words: ["كْلُود مُونِيه الرَّسَّامُ الْفَرَنْسِيُّ", "فِي مَتْحَفِ اللُّوفْر", "رَسَمَ صُوَرًا جَمِيلَةً"], solutions: [[0, 2, 1]] },
  { id: "o7", number: "٧", words: ["وَذَهَبْتُ إِلَيْهِ يَوْمَ الِاثْنَيْنِ", "الْحَادِثَةُ حَصَلَتْ يَوْمَ الْأَحَدِ", "فِي الْمُسْتَشْفَى"], solutions: [[1, 0, 2]] },
];

// ------------------------------------------------------------------ p. 73–75 · تدريب ٨: عائلة عم حسن (CD 9; the text is on p. 75)
const amHassan: Dialogue = {
  id: "a2-3-am-hassan",
  scene: pic("am-hassan-scene", "Vor dem Haus sitzen Am Hassan und seine Frau auf einer Bank; der Sohn isst ein Stück Brot, die Tochter im geblümten Kleid steht daneben."),
  intro: "Basil aus Syrien besucht seinen ägyptischen Freund Fuad. Sie sehen die Familie von Am Hassan, dem Hausmeister.",
  speakers: [sp("basil", "Basil", "male-1", "Basil, ein junger Mann aus Syrien"), sp("fuad", "Fuad", "male-2", "Fuad, ein junger Mann aus Ägypten")],
  lines: [
    dl("a2-3-d2-1", "basil", "مَنْ هَؤُلَاءِ يَا فُؤَاد؟", "Wer sind diese Leute, Fuad?"),
    dl("a2-3-d2-2", "fuad", "هَؤُلَاءِ هُمْ عَائِلَةُ عَمِّ حَسَن الْبَوَّابِ.", "Das ist die Familie von Am Hassan, dem Hausmeister."),
    dl("a2-3-d2-3", "basil", "وَمَنْ هُمَا الطِّفْلَانِ؟", "Und wer sind die beiden Kinder?"),
    dl("a2-3-d2-4", "fuad", "الطِّفْلَانِ هُمَا دُعَاء وَهَيْثَم وَلَدَاهُمَا.", "Die beiden Kinder sind Duaa und Haitham, ihre Kinder."),
    dl("a2-3-d2-5", "basil", "شَكْلُهُمْ لَيْسُوا أَغْنِيَاءَ .. شَكْلُهُمْ فُقَرَاءُ جِدًّا.", "Sie sehen nicht reich aus … sie sehen sehr arm aus."),
    dl("a2-3-d2-6", "fuad", "نَعَمْ. هُمْ فُقَرَاءُ، حَسَن هُوَ بَوَّابُ الْمَبْنَى وَزَوْجَتُهُ حَارِسَةُ الْجَرَاجِ. هُمْ لَيْسَ عِنْدَهُمْ بَيْتٌ وَاسِعٌ، وَلَكِنْ عِنْدَهُمْ حُجْرَةٌ صَغِيرَةٌ ضَيِّقَةٌ تَحْتَ السُّلَّمِ.", "Ja. Sie sind arm. Hassan ist der Hausmeister des Gebäudes und seine Frau die Wächterin der Garage. Sie haben kein geräumiges Haus, sondern ein kleines, enges Zimmer unter der Treppe."),
    dl("a2-3-d2-7", "basil", "إِمْ .. حِذَاءُ الْوَلَدِ قَدِيمٌ جِدًّا وَيَأْكُلُ قِطْعَةَ خُبْزٍ صَغِيرَةً، وَأُخْتُهُ لَيْسَ عِنْدَهَا خُبْزٌ. وَهَلْ وَالِدَتُكَ تُسَاعِدُ الْأُسْرَةَ؟", "Hm … der Schuh des Jungen ist sehr alt, er isst ein kleines Stück Brot, und seine Schwester hat kein Brot. Hilft deine Mutter der Familie?"),
    dl("a2-3-d2-8", "fuad", "نَعَمْ، وَالِدَتِي تُسَاعِدُ أُمَّ الْأَوْلَادِ كَثِيرًا.", "Ja, meine Mutter hilft der Mutter der Kinder viel."),
    dl("a2-3-d2-9", "basil", "هَذَا عَظِيمٌ. تَفَضَّلْ يَا فُؤَاد، هَذِهِ نُقُودٌ لِأُسْرَةِ عَمِّ حَسَن.", "Das ist großartig. Bitte, Fuad, das ist Geld für die Familie von Am Hassan."),
    dl("a2-3-d2-10", "fuad", "شُكْرًا يَا بَاسِل. هَذِهِ نُقُودٌ كَثِيرَةٌ .. وَكَافِيَةٌ لِمُسَاعَدَةِ عَمِّ حَسَن شَهْرَ أُكْتُوبَر وَنُوفَمْبِر.", "Danke, Basil. Das ist viel Geld … und es reicht, um Am Hassan im Oktober und November zu helfen."),
  ],
};
// p. 73–74 · ١ "اسمع الحوار وأجب" and ٢ "اسمع مرة أخرى وأكمل مستخدما الإضافة" (ج is not in the dialogue and is left out)
const HASSAN_QUESTIONS: QuizItem[] = [
  { id: "hq1", section: { arabic: "١ – اِسْمَعِ الْحِوَارَ وَأَجِبْ:", german: "Hör den Dialog und antworte:" }, arabic: "مَنْ هَذِهِ الْعَائِلَةُ؟", german: "Wer ist diese Familie?", note: "Fuad: هَؤُلَاءِ هُمْ عَائِلَةُ عَمِّ حَسَن الْبَوَّابِ.", questions: [mc("Antwort", "عَائِلَةُ عَمِّ حَسَن الْبَوَّابِ", ["عَائِلَةُ فُؤَاد", "عَائِلَةُ بَاسِل"])] },
  { id: "hq2", arabic: "مَنْ هُمَا الطِّفْلَانِ؟ هُمَا وَلَدَا … وَاسْمَاهُمَا …", german: "Wer sind die beiden Kinder?", note: "Fuad: الطِّفْلَانِ هُمَا دُعَاء وَهَيْثَم وَلَدَاهُمَا.", questions: [mc("Antwort", "وَلَدَا عَمِّ حَسَن، وَاسْمَاهُمَا دُعَاء وَهَيْثَم", ["وَلَدَا فُؤَاد، وَاسْمَاهُمَا دُعَاء وَهَيْثَم", "وَلَدَا عَمِّ حَسَن، وَاسْمَاهُمَا بَاسِل وَفُؤَاد"])] },
  { id: "hq3", section: { arabic: "٢ – اِسْمَعْ مَرَّةً أُخْرَى وَأَكْمِلْ مُسْتَخْدِمًا الْإِضَافَةَ:", german: "Hör noch einmal und ergänze – mit einer Idafa:" }, arabic: "عَائِلَةُ عَمِّ حَسَن … وَلَيْسُوا …", german: "Die Familie von Am Hassan ist … und nicht …", note: "Basil: شَكْلُهُمْ لَيْسُوا أَغْنِيَاءَ .. شَكْلُهُمْ فُقَرَاءُ جِدًّا.", questions: [mc("Antwort", "فُقَرَاءُ … أَغْنِيَاءَ", ["أَغْنِيَاءُ … فُقَرَاءَ", "سُعَدَاءُ … فُقَرَاءَ"])] },
  { id: "hq4", arabic: "عَمُّ حَسَن هُوَ …", german: "Am Hassan ist …", note: "Fuad: حَسَن هُوَ بَوَّابُ الْمَبْنَى.", questions: [mc("Antwort", "بَوَّابُ الْمَبْنَى", ["حَارِسُ الْجَرَاجِ", "صَاحِبُ الْمَبْنَى"])] },
  { id: "hq5", arabic: "زَوْجَةُ عَمِّ حَسَن … الْجَرَاجِ.", german: "Die Frau von Am Hassan ist die … der Garage.", note: "Fuad: وَزَوْجَتُهُ حَارِسَةُ الْجَرَاجِ.", questions: [mc("Antwort", "حَارِسَةُ", ["بَوَّابَةُ", "صَاحِبَةُ"])] },
  { id: "hq6", arabic: "… قَدِيمٌ جِدًّا.", german: "… ist sehr alt.", note: "Basil: حِذَاءُ الْوَلَدِ قَدِيمٌ جِدًّا.", questions: [mc("Antwort", "حِذَاءُ الْوَلَدِ", ["بَيْتُ الْعَائِلَةِ", "خُبْزُ الْبِنْتِ"])] },
  { id: "hq7", arabic: "هَذِهِ نُقُودٌ كَافِيَةٌ لِمُسَاعَدَةِ عَمِّ حَسَن …", german: "Das Geld reicht, um Am Hassan … zu helfen.", note: "Fuad: … وَكَافِيَةٌ لِمُسَاعَدَةِ عَمِّ حَسَن شَهْرَ أُكْتُوبَر وَنُوفَمْبِر.", questions: [mc("Antwort", "شَهْرَ أُكْتُوبَر وَنُوفَمْبِر", ["شَهْرَ يَنَايِر وَفِبْرَايِر", "سَنَةً كَامِلَةً"])] },
];

// ------------------------------------------------------------------ p. 76 · تدريب ٩: "أكمل بالكلمة الصحيحة من الكلمات الجديدة"
const FAMILY_WORDS: ClozeItem[] = [
  one("fw1", "١", [g(["رَجَعَتْ"], ["وُلِدَ", "تَتَكَوَّنُ"]), " نَانْسِي مِنَ السُّوقِ."]),
  one("fw2", "٢", [g(["يَسْكُنُ", "وُلِدَ"], ["رَجَعَتْ", "تُعَلِّمُ"]), " أَحْمَد فِي الْقَاهِرَةِ."]),
  one("fw3", "٣", [g(["عَمِلَتْ"], ["وُلِدَ", "تُوُفِّيَ"]), " خَالَتِي ", g(["لِتُسَاعِدَ"], ["يَسْكُنُ", "رَجَعَتْ"]), " أُسْرَتَهَا."]),
  one("fw4", "٤", ["نَجِيب مَحْفُوظ ", g(["رِوَائِيٌّ", "كَاتِبٌ"], ["عَمٌّ", "خَالٌ"]), " مَشْهُورٌ."]),
  one("fw5", "٥", [g(["الْخَالَةُ"], ["الْعَمَّةُ", "الْخَالُ"]), " هِيَ أُخْتُ أُمِّي."]),
  one("fw6", "٦", [g(["الْخَالُ"], ["الْعَمُّ", "الْخَالَةُ"]), " هُوَ أَخُو أُمِّي."]),
  one("fw7", "٧", [g(["الْعَمُّ"], ["الْخَالُ", "الْعَمَّةُ"]), " هُوَ أَخُو أَبِي."]),
  one("fw8", "٨", [g(["الْعَمَّةُ"], ["الْخَالَةُ", "الْعَمُّ"]), " هِيَ أُخْتُ أَبِي."]),
  one("fw9", "٩", ["أَنَا أَدْرُسُ ", g(["عِلْمَ النَّفْسِ الِاجْتِمَاعِيَّ"], ["الْبَيْتَ الْكَبِيرَ", "الْأُسْرَةَ الرَّئِيسِيَّةَ"]), " فِي جَامِعَةِ إِدِنْبُرَة."]),
  one("fw10", "١٠", ["الْعَائِلَةُ الْعَرَبِيَّةُ ", g(["تَتَكَوَّنُ"], ["يَسْكُنُ", "تُعَلِّمُ"]), " مِنَ الْعَائِلَةِ الْكَبِيرَةِ وَالْأُسْرَةِ الْأَسَاسِيَّةِ."]),
  one("fw11", "١١", ["فِي رَمَضَانَ يَزُورُ ابْنُ عَمِّي وَكُلُّ ", g(["الْعَائِلَةِ"], ["الْخَالُ", "عَالِمُ"]), " جَدِّي وَجَدَّتِي فِي الْبَيْتِ الْكَبِيرِ كَثِيرًا."]),
  one("fw12", "١٢", [g(["حَصَلَ"], ["وُلِدَ", "يَسْكُنُ"]), " مَاجِد عَلَى شَهَادَةِ الْمَاجِسْتِير فِي عِلْمِ الِاجْتِمَاعِ مِنْ جَامِعَةِ أُكْسْفُورْد."]),
  one("fw13", "١٣", [g(["وُلِدَ"], ["تُوُفِّيَ", "حَصَلَ"]), " خَالِي عَامَ ١٩١٧ وَ", g(["تُوُفِّيَ"], ["وُلِدَ", "يَسْكُنُ"]), " مِنْ سَنَتَيْنِ."]),
];
const bankOf = (items: ClozeItem[]): string[] =>
  [...new Set(items.flatMap((item) => item.lines.flatMap((line) => line.parts.flatMap((part) => (typeof part === "string" ? [] : part.options)))))].sort((x, y) => unvocalised(x).localeCompare(unvocalised(y), "ar") || x.localeCompare(y, "ar"));

// p. 77 · نص الاستماع لتدريب (٩) (CD 10)
const ARAB_FAMILY: PhraseItem[] = [
  ph("a2-3-f-1", "تَتَكَوَّنُ الْعَائِلَةُ الْعَرَبِيَّةُ مِنَ الْبَيْتِ الْكَبِيرِ وَالْأُسْرَةِ الرَّئِيسِيَّةِ.", "Die arabische Familie besteht aus dem großen Haus und der Kernfamilie."),
  ph("a2-3-f-2", "تَسْكُنُ الْعَائِلَةُ الْكَبِيرَةُ فِي بَيْتٍ وَاسِعٍ.", "Die Großfamilie wohnt in einem geräumigen Haus."),
  ph("a2-3-f-3", "يَسْكُنُ الْجَدُّ وَالْجَدَّةُ مَعَ الْأَبِ وَالْأُمِّ وَالْأَوْلَادِ.", "Großvater und Großmutter wohnen mit dem Vater, der Mutter und den Kindern."),
  ph("a2-3-f-4", "الْأُسْرَةُ الرَّئِيسِيَّةُ تَتَكَوَّنُ مِنَ الْأَبِ وَالْأُمِّ وَالْأَوْلَادِ.", "Die Kernfamilie besteht aus Vater, Mutter und Kindern."),
  ph("a2-3-f-5", "الْعَائِلَةُ الْكَبِيرَةُ تَتَكَوَّنُ مِنْ أَخٍ وَأُخْتِ الْأَبِ (الْعَمِّ وَالْعَمَّةِ) وَأَخٍ وَأُخْتِ الْأُمِّ (الْخَالِ وَالْخَالَةِ).", "Zur Großfamilie gehören Bruder und Schwester des Vaters (Onkel und Tante väterlicherseits) und Bruder und Schwester der Mutter (Onkel und Tante mütterlicherseits)."),
];
const ARAB_FAMILY_QUESTIONS: QuizItem[] = [
  { id: "af1", arabic: "مِمَّا تَتَكَوَّنُ الْعَائِلَةُ الرَّئِيسِيَّةُ؟", german: "Woraus besteht die Kernfamilie?", note: "Im Text: الْأُسْرَةُ الرَّئِيسِيَّةُ تَتَكَوَّنُ مِنَ الْأَبِ وَالْأُمِّ وَالْأَوْلَادِ.", questions: [mc("Antwort", "مِنَ الْأَبِ وَالْأُمِّ وَالْأَوْلَادِ", ["مِنَ الْعَمِّ وَالْعَمَّةِ", "مِنَ الْجَدِّ وَالْجَدَّةِ فَقَطْ"])] },
  { id: "af2", arabic: "مِمَّا تَتَكَوَّنُ الْعَائِلَةُ الْكَبِيرَةُ؟", german: "Woraus besteht die Großfamilie?", note: "Im Text: الْعَائِلَةُ الْكَبِيرَةُ تَتَكَوَّنُ مِنَ الْعَمِّ وَالْعَمَّةِ وَالْخَالِ وَالْخَالَةِ.", questions: [mc("Antwort", "مِنَ الْعَمِّ وَالْعَمَّةِ وَالْخَالِ وَالْخَالَةِ", ["مِنَ الْأَبِ وَالْأُمِّ فَقَطْ", "مِنَ الْأَصْدِقَاءِ وَالْجِيرَانِ"])] },
];
// p. 78 · the book's family tree, as lines
const FAMILY_TREE = ["الْبَيْتُ الْكَبِيرُ: الْجَدُّ – الْجَدَّةُ", "الْعَمَّةُ – الْعَمُّ – الْأَبُ ‖ الْأُمُّ – الْخَالُ – الْخَالَةُ", "الْأَوْلَادُ", "الْأَبُ + الْأُمُّ + الْأَوْلَادُ = الْأُسْرَةُ الرَّئِيسِيَّةُ", "الْكُلُّ = الْعَائِلَةُ الْكَبِيرَةُ"];
// p. 77 · مهمة ١ / ٢: ask your partner
const FAMILY_TALK = ["هَلْ لَهُ / لَهَا جَدٌّ – جَدَّةٌ؟", "أَيْنَ يَسْكُنُ جَدُّهُ / هَا وَجَدَّتُهُ / تُهَا؟", "هَلْ لَهُ / لَهَا أَخٌ / أُخْتٌ؟", "هَلْ تَسْكُنُ عَائِلَتُهُ الرَّئِيسِيَّةُ مَعَ الْجَدِّ وَالْجَدَّةِ؟", "هَلْ لَهُ / لَهَا عَمٌّ / عَمَّةٌ؟ هَلْ لَهُ / لَهَا خَالٌ أَوْ خَالَةٌ؟", "أَيْنَ مَكَانُ السَّكَنِ؟ مَا هِيَ وَظِيفَةُ كُلٍّ مِنْهُمْ؟"];

// ------------------------------------------------------------------ p. 78–79 · قراءة ١: حليم بركات (CD 11)
const BARAKAT: PhraseItem[] = [
  ph("a2-3-b-1", "حَلِيم بَرَكَات عَالِمُ اجْتِمَاعٍ، أُسْتَاذٌ جَامِعِيٌّ وَرِوَائِيٌّ سُورِيٌّ.", "Halim Barakat ist Soziologe, Universitätsprofessor und ein syrischer Romanautor."),
  ph("a2-3-b-2", "وُلِدَ فِي الْكَفْرُون فِي سُورِيَا عَامَ ١٩٣٣.", "Er wurde 1933 in al-Kafrun in Syrien geboren."),
  ph("a2-3-b-3", "تُوُفِّيَ وَالِدُهُ وَحَلِيم بِسِنِّ الْعَاشِرَةِ.", "Sein Vater starb, als Halim zehn Jahre alt war."),
  ph("a2-3-b-4", "رَجَعَتْ عَائِلَتُهُ إِلَى بَيْرُوت إِلَى الْبَيْتِ الْكَبِيرِ.", "Seine Familie kehrte nach Beirut zurück, in das große Haus (zur Großfamilie)."),
  ph("a2-3-b-5", "عَمِلَتْ أُمُّهُ لِتُسَاعِدَ الْعَائِلَةَ وَتُعَلِّمَ أَبْنَاءَهَا.", "Seine Mutter arbeitete, um der Familie zu helfen und ihre Kinder zur Schule zu schicken."),
  ph("a2-3-b-6", "حَصَلَ عَلَى شَهَادَتَيِ الْبَكَالُورْيُوس وَالْمَاجِسْتِير فِي عِلْمِ الِاجْتِمَاعِ مِنَ الْجَامِعَةِ الْأَمْرِيكِيَّةِ فِي بَيْرُوت.", "Er erwarb den Bachelor (BA) und den Master (MA) in Soziologie an der Amerikanischen Universität Beirut."),
  ph("a2-3-b-7", "ثُمَّ دُكْتُورَاه فِي عِلْمِ النَّفْسِ الِاجْتِمَاعِيِّ مِنْ جَامِعَةِ مِتْشِجَن فِي الْوِلَايَاتِ الْمُتَّحِدَةِ.", "Dann den Doktor (PhD) in Sozialpsychologie an der University of Michigan in den USA (Ann Arbor)."),
  ph("a2-3-b-8", "لَهُ كُتُبٌ وَمَقَالَاتٌ كَثِيرَةٌ.", "Er hat viele Bücher und Artikel geschrieben."),
];
const BARAKAT_FIRST: QuizItem[] = [
  { id: "bq1", arabic: "مَا اسْمُ الرِّوَائِيِّ؟", german: "Wie heißt der Romanautor?", note: "Im Text: حَلِيم بَرَكَات.", questions: [mc("Antwort", "حَلِيم بَرَكَات", ["نَجِيب مَحْفُوظ", "حَسَن الْبَوَّاب"])] },
  { id: "bq2", arabic: "مَنْ هُوَ؟ مَا عَمَلُهُ؟", german: "Wer ist er? Was ist sein Beruf?", note: "Im Text: عَالِمُ اجْتِمَاعٍ، أُسْتَاذٌ جَامِعِيٌّ وَرِوَائِيٌّ سُورِيٌّ.", questions: [mc("Antwort", "عَالِمُ اجْتِمَاعٍ وَأُسْتَاذٌ جَامِعِيٌّ وَرِوَائِيٌّ", ["طَبِيبٌ فِي مُسْتَشْفَى", "مُهَنْدِسٌ فِي شَرِكَةٍ"])] },
];
const BARAKAT_SECOND: ClozeItem[] = [
  one("bc1", "١", ["وُلِدَ حَلِيم بَرَكَات عَامَ ", g(["١٩٣٣"], ["١٩١٧", "١٩٩٩"]), "."]),
  one("bc2", "٢", ["وُلِدَ فِي ", g(["الْكَفْرُون فِي سُورِيَا"], ["بَيْرُوت فِي لُبْنَان", "آن آربُور فِي أَمْرِيكَا"]), "."]),
  one("bc3", "٣", ["حَصَلَ عَلَى ", g(["الْبَكَالُورْيُوس وَالْمَاجِسْتِير وَالدُّكْتُورَاه"], ["شَهَادَةِ الْمَدْرَسَةِ فَقَطْ", "جَائِزَةِ نُوبِل"]), "."]),
];
const RIGHT = "صَحِيحٌ ✓";
const WRONG = "خَطَأٌ ✗";
const tf = (id: string, arabic: string, german: string, ok: boolean, note: string, section?: QuizItem["section"]): QuizItem => ({ id, ...(section ? { section } : {}), arabic, german, note, questions: [{ prompt: "Richtig oder falsch?", options: [RIGHT, WRONG], answer: ok ? 0 : 1 }] });
const BARAKAT_TF: QuizItem[] = [
  tf("bt1", "رَجَعَتْ عَائِلَتُهُ إِلَى بَيْرُوت إِلَى الْبَيْتِ الْكَبِيرِ.", "Seine Familie kehrte nach Beirut ins große Haus zurück.", true, "Im Text: رَجَعَتْ عَائِلَتُهُ إِلَى بَيْرُوت إِلَى الْبَيْتِ الْكَبِيرِ.", { arabic: "٤ – اُكْتُبْ صَحِيحٌ أَوْ خَطَأٌ:", german: "Richtig oder falsch?" }),
  tf("bt2", "لَهُ كُتُبٌ وَمَقَالَاتٌ كَثِيرَةٌ.", "Er hat viele Bücher und Artikel.", true, "Im Text: لَهُ كُتُبٌ وَمَقَالَاتٌ كَثِيرَةٌ."),
  tf("bt3", "حَصَلَ عَلَى دَرَجَةِ الدُّكْتُورَاه فِي عِلْمِ النَّفْسِ الِاجْتِمَاعِيِّ مِنْ جَامِعَةِ مِتْشِجَن سَنَةَ ١٩٩٩.", "Er erwarb den Doktor in Sozialpsychologie an der University of Michigan im Jahr 1999.", false, "Der Text nennt kein Jahr für den Doktor – 1999 steht nicht im Text."),
];

// ------------------------------------------------------------------ p. 80 · تدريب ١١-١: "رتب الكلمات لتكون جملا"
const ORDER_11: SentenceItem[] = [
  { id: "r1", number: "أ", words: ["جَامِعَةِ الدُّوَلِ الْعَرَبِيَّةِ", "عُضْوٌ مُؤَسِّسٌ", "جُمْهُورِيَّةُ مِصْرَ", "فِي"], solutions: [[2, 1, 3, 0]] },
  { id: "r2", number: "ب", words: ["شَمَالًا", "يَحُدُّ دَوْلَةَ السُّودَانِ", "دَوْلَةُ مِصْرَ"], solutions: [[1, 0, 2], [1, 2, 0]] },
  { id: "r3", number: "ج", words: ["بَدْلَةُ أَحْمَد", "الْحَفَلَاتِ الرَّسْمِيَّةِ", "فِي", "لَوْنُهَا أَسْوَدُ"], solutions: [[0, 2, 1, 3]] },
  { id: "r4", number: "د", words: ["عِلْمِ النَّفْسِ الِاجْتِمَاعِيِّ", "فِي جَامِعَةِ عَيْنِ شَمْسٍ", "خَالِي أُسْتَاذٌ فِي"], solutions: [[2, 0, 1]] },
  { id: "r5", number: "هـ", words: ["عُضْوٌ", "الرِّوَائِيَّاتِ الْعَرَبِيَّاتِ", "عَمَّتِي", "فِي اتِّحَادِ"], solutions: [[2, 0, 3, 1]] },
  { id: "r6", number: "و", words: ["وَزَوْجَتُهُ تُسَاعِدُهُ", "لَيْسَ كَافِيًا", "رَاتِبُ مُصْطَفَى"], solutions: [[2, 1, 0]] },
];

// ------------------------------------------------------------------ p. 81 · تدريب ١١-٢: "صل العبارة أ مع ب لتكون جملة"
const PLACES: MatchContent = {
  promptTitle: "أ",
  optionTitle: "ب",
  rtl: true,
  prompts: [
    { id: "pl1", arabic: "مَحَطَّةُ الْأُوتُوبِيسِ", answer: "pb6", result: { arabic: "مَحَطَّةُ الْأُوتُوبِيسِ بِجَانِبِ كُشْكِ الْجَرَائِدِ.", german: "Die Bushaltestelle ist neben dem Zeitungskiosk." } },
    { id: "pl2", arabic: "ابْنَةُ بَائِعَةِ الْفَاكِهَةِ", answer: "pb5", result: { arabic: "ابْنَةُ بَائِعَةِ الْفَاكِهَةِ فَقِيرَةٌ وَجِلْبَابُهَا مُقَطَّعٌ.", german: "Die Tochter der Obstverkäuferin ist arm, und ihr Kleid ist zerrissen." } },
    { id: "pl3", arabic: "سِعْرُ السَّاعَةِ فِي سَاحَةِ الِانْتِظَارِ", answer: "pb4", result: { arabic: "سِعْرُ السَّاعَةِ فِي سَاحَةِ الِانْتِظَارِ ثَلَاثَةُ جُنَيْهَاتٍ.", german: "Eine Stunde auf dem Parkplatz kostet drei Pfund." } },
    { id: "pl4", arabic: "مَوْعِدُ الْبَنْكِ الْأَهْلِيِّ الْمِصْرِيِّ", answer: "pb3", result: { arabic: "مَوْعِدُ الْبَنْكِ الْأَهْلِيِّ الْمِصْرِيِّ مِنَ السَّاعَةِ التَّاسِعَةِ صَبَاحًا إِلَى الثَّانِيَةِ ظُهْرًا.", german: "Die National Bank of Egypt hat von neun Uhr morgens bis zwei Uhr mittags geöffnet." } },
    { id: "pl5", arabic: "مَوْقِفُ التَّاكْسِي خَلْفَ مَحَطَّةِ مِتْرُو الْأَنْفَاقِ", answer: "pb2", result: { arabic: "مَوْقِفُ التَّاكْسِي خَلْفَ مَحَطَّةِ مِتْرُو الْأَنْفَاقِ وَبَعْدَ إِشَارَةِ الْمُرُورِ.", german: "Der Taxistand ist hinter der U-Bahn-Station und nach der Ampel." } },
    { id: "pl6", arabic: "جُمْهُورِيَّةُ سُورِيَا عُضْوٌ", answer: "pb1", result: { arabic: "جُمْهُورِيَّةُ سُورِيَا عُضْوٌ فِي الْأُمَمِ الْمُتَّحِدَةِ مُنْذُ اسْتِقْلَالِهَا.", german: "Die Republik Syrien ist seit ihrer Unabhängigkeit Mitglied der Vereinten Nationen." } },
  ],
  options: [
    { id: "pb1", label: "أ", arabic: "فِي الْأُمَمِ الْمُتَّحِدَةِ مُنْذُ اسْتِقْلَالِهَا" },
    { id: "pb2", label: "ب", arabic: "وَبَعْدَ إِشَارَةِ الْمُرُورِ" },
    { id: "pb3", label: "ج", arabic: "مِنَ السَّاعَةِ التَّاسِعَةِ صَبَاحًا إِلَى الثَّانِيَةِ ظُهْرًا" },
    { id: "pb4", label: "د", arabic: "ثَلَاثَةُ جُنَيْهَاتٍ" },
    { id: "pb5", label: "هـ", arabic: "فَقِيرَةٌ وَجِلْبَابُهَا مُقَطَّعٌ" },
    { id: "pb6", label: "و", arabic: "بِجَانِبِ كُشْكِ الْجَرَائِدِ" },
  ],
};
// p. 82 · ٤ "اسأل زميلك هذه الأسئلة وضع (×) عند نفي الفعل"
const PARTNER = [
  "فِي هَذَا الصَّبَاحِ هَلْ: أَخَذْتَ دُشًّا؟ شَرِبْتَ قَهْوَةً؟ ذَهَبْتَ لِلْمَدْرَسَةِ بِتَاكْسِي؟",
  "اللَّيْلَةَ الْمَاضِيَةَ هَلْ: شَاهَدْتَ التِّلِيفِزْيُون؟ دَخَلْتَ السَّرِيرَ قَبْلَ السَّاعَةِ ١١ مَسَاءً؟ ذَاكَرْتَ؟",
  "الْأُسْبُوعَ الْمَاضِيَ هَلْ: سَاعَدْتَ وَالِدَتَكَ فِي الْبَيْتِ؟ ذَهَبْتَ لِلسِّينِمَا؟ لَعِبْتَ رِيَاضَةً؟",
  "أَمْسِ هَلْ: أَكَلْتَ آيِس كْرِيم؟ سَمِعْتَ مُوسِيقَى كْلَاسِيك؟ كَتَبْتَ وَاجِبَ اللُّغَةِ الْعَرَبِيَّةِ؟",
];

// ------------------------------------------------------------------ p. 83 · تدريب ١٢: مواصلات المدينة
const TRANSPORT: WordGroup = {
  id: "transport",
  title: "Verkehrsmittel",
  titleArabic: "أَنْوَاعُ الْمُوَاصَلَاتِ",
  words: [
    word("a2-3-m1", "الْقِطَارُ", "der Zug"),
    word("a2-3-m2", "الطَّائِرَةُ", "das Flugzeug"),
    word("a2-3-m3", "الْأُوتُوبِيسُ", "der Bus"),
    word("a2-3-m4", "التَّاكْسِي", "das Taxi"),
    word("a2-3-m5", "الْمُوتُوسِيكْل", "das Motorrad"),
    word("a2-3-m6", "مِتْرُو الْأَنْفَاقِ", "die U-Bahn"),
    word("a2-3-m7", "الْبَاخِرَةُ", "das Schiff"),
    word("a2-3-m8", "السَّيَّارَاتُ الْخَاصَّةُ", "die Privatautos"),
    word("a2-3-m9", "الْمِيكْرُوبَاص", "der Kleinbus"),
  ],
};
const TRANSPORT_MORE: WordGroup = {
  id: "transport-more",
  title: "Die Bilder des Buches",
  titleArabic: "كَلِمَاتٌ مُفِيدَةٌ",
  words: [
    word("a2-3-m10", "تْرَامٌ", "die Straßenbahn", pic("tram", "Eine Straßenbahn")),
    word("a2-3-m11", "تُوك تُوك", "das Tuk-Tuk", pic("tuk-tuk", "Ein Tuk-Tuk")),
    word("a2-3-m12", "جُنْدُولٌ", "die Gondel", pic("gondola", "Eine Gondel")),
    word("a2-3-m13", "قِطَارٌ مِغْنَاطِيسِيٌّ", "die Magnetschwebebahn", pic("maglev", "Eine Magnetschwebebahn")),
    word("a2-3-m14", "فِيرِي", "die Fähre", pic("ferry", "Eine Fähre")),
  ],
};
// p. 84 · تعبيرات مفيدة and the partner questions
const TRANSPORT_TALK = [
  "مُوَاصَلَةٌ رَائِعَةٌ – مُمْتَازَةٌ ١٠٠٪ · مُوَاصَلَةٌ جَيِّدَةٌ ٧٥٪ · مُتَوَسِّطَةٌ – مَقْبُولَةٌ ٥٠٪",
  "أَيُّ نَوْعِ مُوَاصَلَاتٍ عِنْدَكُمْ؟ – عِنْدَنَا تْرَامُ الْمَدِينَةِ / مِتْرُو الْأَنْفَاقِ / قِطَارٌ بَيْنَ الْمُدُنِ.",
  "هَلْ عِنْدَكُمْ تُوك تُوك / فِيرِي؟ – نَعَمْ عِنْدَنَا / لَا. لَيْسَ عِنْدَنَا.",
  "أَيْنَ؟ فِي الْمَدِينَةِ؟ – فِي وَسَطِ الْمَدِينَةِ.",
  "هَلْ تَرْكَبُ التُّوك تُوك؟ – لَا. أَنَا أَرْكَبُ مِتْرُو الْأَنْفَاقِ، أَوْ عِنْدِي سَيَّارَةٌ خَاصَّةٌ.",
  "مَا رَأْيُكَ فِي التُّوك تُوك / مِتْرُو الْأَنْفَاقِ؟ – مُوَاصَلَةٌ مُمْتَازَةٌ وَسَرِيعَةٌ. / سَرِيعٌ وَرَخِيصٌ فِي مَدِينَةٍ مُزْدَحِمَةٍ – مُوَاصَلَةٌ مَقْبُولَةٌ.",
];

// ------------------------------------------------------------------ p. 85 · تدريب ١٣: استعلامات المطار (CD 13)
const airport: Dialogue = {
  id: "a2-3-airport",
  scene: pic("airport-info", "Am Informationsschalter des Flughafens antwortet eine Angestellte in Uniform einem Reisenden mit Koffer."),
  intro: "Frau Ihsan ist am Flughafen Heathrow in London und fragt am Informationsschalter nach der Bank, dem Bus und der Toilette.",
  speakers: [sp("ihsan", "Ihsan", "female-2", "Frau Ihsan"), sp("muwazzaf", "Der Angestellte", "male-2", "Ein Angestellter am Informationsschalter")],
  lines: [
    dl("a2-3-d3-1", "ihsan", "أَيْنَ بَنْكُ الْمَطَارِ مِنْ فَضْلِكَ؟", "Wo ist bitte die Bank des Flughafens?"),
    dl("a2-3-d3-2", "muwazzaf", "بَنْكُ الْمَطَارِ فِي الطَّابِقِ الْأَوَّلِ أَمَامَ السُّوقِ الْحُرَّةِ.", "Die Bank des Flughafens ist im ersten Stock, vor dem Duty-free-Shop."),
    dl("a2-3-d3-3", "ihsan", "آه .. شُكْرًا. وَأَيْنَ مَحَطَّةُ أُوتُوبِيسِ وَسَطِ الْمَدِينَةِ؟", "Ah … danke. Und wo ist die Haltestelle des Busses in die Innenstadt?"),
    dl("a2-3-d3-4", "muwazzaf", "فِي الطَّابِقِ الْأَرْضِيِّ كُلُّ أَنْوَاعِ الْمُوَاصَلَاتِ.", "Im Erdgeschoss sind alle Verkehrsmittel."),
    dl("a2-3-d3-5", "ihsan", "شُكْرًا. وَأَيْنَ حَمَّامُ السَّيِّدَاتِ مِنْ فَضْلِكَ؟", "Danke. Und wo ist bitte die Damentoilette?"),
    dl("a2-3-d3-6", "muwazzaf", "خَلْفَ هَذَا الْمَطْعَمِ يَا سَيِّدَتِي.", "Hinter diesem Restaurant, meine Dame."),
    dl("a2-3-d3-7", "ihsan", "شُكْرًا يَا سَيِّدِي.", "Danke, mein Herr."),
  ],
};

// ------------------------------------------------------------------ the lesson
export const a2Amakin: A1Lesson = {
  slug: "amakin",
  kind: "topic",
  label: "أَمَاكِنُ وَمُوَاصَلَاتٌ",
  labelGerman: "Orte und Verkehrsmittel",
  adjectives: ["بَعِيدٌ", "قَرِيبٌ", "ثَقِيلٌ", "مُمْطِرٌ", "بَارِدٌ", "جَمِيلٌ", "طَوِيلٌ", "جَدِيدٌ", "وَاسِعٌ", "مُضِيءٌ", "مُلَوَّنٌ", "كَبِيرٌ", "نَظِيفٌ", "ضَيِّقٌ", "مَشْهُورٌ", "سَاخِنٌ", "فَقِيرٌ", "غَنِيٌّ", "قَدِيمٌ", "صَغِيرٌ", "كَافِي", "مُقَطَّعٌ", "أَسْوَدُ", "سَرِيعٌ", "بَطِيءٌ", "رَخِيصٌ", "غَالِي", "مُمْتَازٌ", "مُتَوَسِّطٌ", "جَيِّدٌ", "رَائِعٌ", "مَقْبُولٌ", "مُزْدَحِمٌ", "لَذِيذٌ", "غَرِيبٌ", "مَرِيضٌ", "خَاصٌّ", "رَسْمِيّ", "طَبِيعِيّ", "أَنِيقٌ", "عَظِيمٌ", "سَعِيدٌ"],
  steps: [
    {
      slug: "step-1",
      kind: "match",
      title: "Orte aus zwei Wörtern",
      navLabel: "Wörter",
      instruction: rules("تَقْدِيمٌ (١أ): أَمَاكِنُ وَمُوَاصَلَاتٌ. كَوِّنْ تَرْكِيبَاتٍ مِنْ ١، ٢ كَالْمِثَالِ وَادْرُسِ الْمُفْرَدَاتِ. مِثَالٌ: مَحَطَّةُ الْأُوتُوبِيسِ – كُشْكُ الْجَرَائِدِ", "Bilde aus Liste (١) und Liste (٢) Ortsnamen aus zwei Wörtern, wie im Beispiel „die Bushaltestelle – der Zeitungskiosk“. Das Buch gibt keine Lösung – wo ein anderes Wort auch passt, zählt es."),
      match: COMPOUNDS,
    },
    {
      slug: "step-2",
      kind: "dialogue",
      mode: "audio",
      title: "Dialog: Wo ist der Taxistand?",
      navLabel: "Dialog",
      instruction: rules("الْحِوَارُ – اِسْمَعِ الْحِوَارَ ثُمَّ أَكْمِلْ.", "Hör den Dialog (so oft du willst) und ergänze dann die Sätze."),
      dialogue: taxiStand,
      quiz: TAXI_GAPS,
    },
    {
      slug: "step-3",
      kind: "table",
      title: "Regel ١–٣: die Idafa",
      navLabel: "Regel ١–٣",
      instruction: rules("لَاحِظِ الْقَوَاعِدَ: ١ – الْإِضَافَةُ تَتَكَوَّنُ مِنْ … ٢ – تَرْكِيبُ الْإِضَافَةِ ٣ – نُطْقُ التَّاءِ لِلْإِضَافَةِ", "Beachte die Regeln: 1 – woraus die Idafa besteht, 2 – wofür sie steht, 3 – das ة des ersten Wortes wird gesprochen."),
      tables: RULE_IDAFA,
      quiz: Q_IDAFA,
      animation: ANIM_IDAFA,
    },
    {
      slug: "step-4",
      kind: "table",
      title: "Regel ٤–٦: bestimmt, verneint, Satz oder nicht",
      navLabel: "Regel ٤–٦",
      instruction: rules("٤ – الْمُضَافُ إِلَيْهِ مَعْرِفَةٌ وَأَحْيَانًا نَكِرَةٌ لِلتَّخْصِيصِ ٥ – النَّفْيُ ٦ – جُمْلَةٌ أَمْ تَرْكِيبٌ إِضَافِيٌّ", "4 – Das zweite Wort ist meist bestimmt, manchmal unbestimmt. 5 – Die Verneinung mit لَيْسَ / لَيْسَتْ. 6 – Eine Idafa allein ist noch kein Satz."),
      tables: RULE_IDAFA_2,
      quiz: Q_IDAFA_2,
      animation: ANIM_IDAFA_2,
    },
    {
      slug: "step-5",
      kind: "quiz",
      title: "Übung ١: Idafa oder nicht?",
      navLabel: "Übung ١",
      instruction: rules("تَدْرِيبَاتٌ عَلَى الْقَوَاعِدِ وَالْمُفْرَدَاتِ – تَدْرِيبٌ (١): اِقْرَأْ وَعَيِّنِ الْإِضَافَةَ وَاكْتُبْهَا فِي الْجَدْوَلِ كَالْمِثَالِ.", "Übung 1: Welche Wortgruppen sind eine Idafa? Ein Nomen mit seinem Adjektiv ist keine."),
      items: PICK_IDAFA,
    },
    {
      slug: "step-6",
      kind: "cloze",
      title: "Übung ٢: das passende zweite Wort",
      navLabel: "Übung ٢",
      instruction: rules("تَدْرِيبٌ (٢): اِخْتَرِ الْمُضَافَ إِلَيْهِ الْمُنَاسِبَ لِتُكَوِّنَ جُمْلَةً مُفِيدَةً:", "Übung 2: Wähle das passende Mudaf ilaihi – es steht im Genitiv und muss zum Sinn passen."),
      items: MUDAF_ILAIHI,
    },
    {
      slug: "step-7",
      kind: "quiz",
      title: "Übung ٣: Besitz, Bestimmung oder Name?",
      navLabel: "Übung ٣",
      instruction: rules("تَدْرِيبٌ (٣): كَلِمَاتٌ مُفِيدَةٌ: مَدْخَلٌ – كَوْكَبٌ – قَلْعَةٌ – مَعْهَدٌ. اُكْتُبِ الْإِضَافَةَ تَحْتَ وَظِيفَتِهَا فِي الْجَدْوَلِ كَالْمِثَالِ.", "Übung 3: Wofür steht jede Idafa – Besitz (مِلْكِيَّةٌ), nähere Bestimmung (تَحْدِيدٌ) oder Name (اسْمُ عَلَمٍ)?"),
      items: IDAFA_KINDS,
    },
    {
      slug: "step-8",
      kind: "worksheet",
      title: "Übung ٤: verbinden und Sätze schreiben",
      navLabel: "Übung ٤",
      instruction: rules("تَدْرِيبٌ (٤): صِلْ كُلَّ كَلِمَةٍ بِالْمُضَافِ إِلَيْهِ الْمُنَاسِبِ وَاكْتُبْ جُمْلَةً.", "Übung 4: Verbinde jedes Wort mit seinem Mudaf ilaihi. Dann ergänze die Sätze mit deinen Wortgruppen – das Buch gibt keine Lösung, jede passende Antwort zählt."),
      parts: [
        { kind: "match", match: CONNECT },
        { heading: { arabic: "أَكْمِلِ الْجُمَلَ:", german: "Ergänze die Sätze mit einer Idafa." }, kind: "free-gaps", items: COMPLETE_SENTENCES },
      ],
    },
    {
      slug: "step-9",
      kind: "quiz",
      title: "Übung ٥: verneinen",
      navLabel: "Übung ٥",
      instruction: rules("تَدْرِيبٌ (٥): كَلِمَاتٌ مُفِيدَةٌ: بَوَّابُ عِمَارَةٍ – ضَابِطُ أَمْنٍ. أَجِبْ فِي النَّفْيِ كَالْمِثَالِ: هَلْ هَذِهِ مَدِينَةُ بَرْشَلُونَة؟ (مَدْرِيد) لَا، هَذِهِ لَيْسَتْ مَدِينَةَ بَرْشَلُونَة. هَذِهِ مَدِينَةُ مَدْرِيد.", "Übung 5: Antworte verneint wie im Beispiel und nenne das Wort in Klammern. Nach لَيْسَ / لَيْسَتْ steht das Mudaf im Akkusativ."),
      items: NEGATIVE,
    },
    {
      slug: "step-10",
      kind: "worksheet",
      title: "Übung ٦ ٧: Sätze zu den Bildern",
      navLabel: "Übung ٦ ٧",
      instruction: rules("تَدْرِيبٌ (٦): كَلِمَاتٌ مُفِيدَةٌ: مَشْهُورٌ – سَاخِنٌ. اِخْتَرْ صُورَةً وَاكْتُبْ جُمْلَةً كَالْمِثَالِ: سِعْرُ الْجَوْرَبِ سِتَّةَ عَشَرَ جُنَيْهًا.", `Übung 6: Schreib zu jedem Bild einen Satz mit einer Idafa, wie im Beispiel „Die Socken kosten sechzehn Pfund“. ${PICTURES}`),
      parts: [
        { heading: { arabic: "الصُّوَرُ", german: PICTURES }, kind: "text", blocks: [
          { lines: ["١"], image: pic("p63-dog", "Ein Hund") },
          { lines: ["٢"], image: pic("p63-villa", "Eine Villa") },
          { lines: ["٣"], image: pic("p63-dress", "Ein Kleid") },
          { lines: ["٤"], image: pic("p63-suit", "Ein Anzug") },
          { lines: ["٥"], image: pic("p63-socks", "Socken") },
          { lines: ["٦"], image: pic("p63-teapot", "Eine Teekanne") },
          { lines: ["٧"], image: pic("p63-man", "Ein bekannter Mann im Talar") },
          { lines: ["٨"], image: pic("p63-door", "Eine Tür") },
        ] },
        { kind: "free-gaps", items: PICTURE_GAPS },
        { heading: { arabic: "٣، ٥، ٧، ٨ – اُكْتُبْ جُمْلَةً عَنْ صُورَةٍ:", german: "Schreib zu vier weiteren Bildern je einen Satz mit einer Idafa." }, kind: "write", count: 4, rows: 1, words: PICTURE_WORDS, noun: "Sätze", minWords: 3, example: "سِعْرُ الْجَوْرَبِ سِتَّةَ عَشَرَ جُنَيْهًا.", model: "لَوْنُ الْكَلْبِ أَسْوَدُ." },
        { heading: { arabic: "تَدْرِيبٌ (٧): كَوِّنْ أَسْئِلَةً عَنِ الصُّوَرِ السَّابِقَةِ مُسْتَخْدِمًا الْإِضَافَةَ وَاسْأَلْ زَمِيلَكَ كَالْمِثَالِ:", german: "Übung 7: Stell deinem Partner Fragen zu den Bildern – mit einer Idafa. Hier schreibst du Frage und Antwort." }, kind: "text", blocks: [{ lines: ["طَالِبٌ أ: مَا لَوْنُ هَذَا الْكَلْبِ؟", "طَالِبٌ ب: لَوْنُ الْكَلْبِ أَسْوَدُ."] }] },
        { kind: "write", count: 3, rows: 2, words: PICTURE_WORDS, noun: "Fragen und Antworten", minWords: 4, model: "مَا سِعْرُ هَذَا الْفُسْتَانِ؟ سِعْرُ الْفُسْتَانِ مِائَةُ جُنَيْهٍ." },
      ],
    },
    {
      slug: "step-11",
      kind: "words",
      title: "Was hat Wafaa gestern gemacht? Die Verben",
      navLabel: "Verben",
      instruction: rules("تَقْدِيمٌ (١ب): مَاذَا فَعَلَتْ وَفَاء أَمْسِ؟ اُدْرُسْ هَذِهِ الْأَفْعَالَ – اِسْمَعْ وَاكْتُبِ الْفِعْلَ تَحْتَ الصُّورَةِ الْمُنَاسِبَةِ.", "Lerne die Verben von Wafaas Tag (im Buch zu zwölf Bildern) und die Wörter für die Vergangenheit. Hör jedes Verb und sprich es nach."),
      groups: [VERBS, PAST_WORDS],
    },
    {
      slug: "step-12",
      kind: "phrases",
      title: "Lesen: Was hat Wafaa gestern gemacht?",
      navLabel: "Text",
      instruction: rules("١ – اِقْرَأِ النَّصَّ. ٢ – اُكْتُبِ الرَّقْمَ أَمَامَ الصُّورَةِ حَسَبَ تَسَلْسُلِ الْأَحْدَاثِ مِنَ النَّصِّ. ٣ – هَلْ عَمِلَتْ وَفَاء شَيْئًا آخَرَ فِي الْمَسَاءِ بَعْدَ السَّاعَةِ الْعَاشِرَةِ؟", "Lies den Text über Wafaas Tag. Dann: Was geschah wann? Beantworte die Fragen und fülle die Tabelle."),
      groups: [{ id: "wafaa-text", title: "Was hat Wafaa gestern gemacht?", titleArabic: "النَّصُّ", flow: true, items: WAFAA_TEXT }],
      reading: [
        { heading: { arabic: "٢ – تَسَلْسُلُ الْأَحْدَاثِ", german: "Was geschah nacheinander?" }, kind: "quiz", items: WAFAA_QUESTIONS },
        {
          heading: { arabic: "٤ – اِمْلَأِ الْجَدْوَلَ:", german: "Was haben Wafaa und ihre Familie wann gemacht? Die erste Zeile ist das Beispiel des Buches; schreib zu jeder Tageszeit mehr aus dem Text." },
          kind: "fill-table",
          first: "مَتَى حَدَثَ الْفِعْلُ؟",
          columns: ["مَاذَا فَعَلَتْ وَفَاء أَوْ عَائِلَتُهَا؟"],
          rows: 4,
          rowLabels: ["فِي الصَّبَاحِ", "فِي الصَّبَاحِ", "بَعْدَ الظُّهْرِ", "فِي الْمَسَاءِ"],
          example: ["وَفَاء اسْتَيْقَظَتْ / أَخَذَتْ دُشًّا"],
        },
      ],
    },
    {
      slug: "step-13",
      kind: "table",
      title: "Regel: die Vergangenheit",
      navLabel: "Vergangenheit",
      instruction: rules("لَاحِظِ الْقَوَاعِدَ: كَلِمَاتٌ تُعَبِّرُ عَنِ الزَّمَنِ الْمَاضِي – ١ – تَصْرِيفُ الْفِعْلِ الْمَاضِي الصَّحِيحِ", "Beachte die Regeln: Wörter für die Vergangenheit und die Formen der Vergangenheit am Beispiel لَبِسَ (anziehen)."),
      tables: RULE_PAST,
      quiz: Q_PAST,
      animation: ANIM_PAST,
    },
    {
      slug: "step-14",
      kind: "table",
      title: "Regel: die Vergangenheit verneinen",
      navLabel: "Verneinung",
      instruction: rules("٢ – نَفْيُ الْفِعْلِ الْمَاضِي الصَّحِيحِ: لَمْ + يَلْبَسْ – نَفْيُ الْمَاضِي بِطَرِيقَةٍ أُخْرَى: مَا + كَتَبَ", "2 – Die Vergangenheit verneint man mit لَمْ + Präsens ohne Endung – oder mit مَا + Vergangenheit."),
      tables: RULE_PAST_NEG,
      quiz: Q_PAST_NEG,
      animation: ANIM_PAST_NEG,
    },
    {
      slug: "step-15",
      kind: "match",
      title: "Übung ١ (ب): Satzhälften verbinden",
      navLabel: "Übung ١ ب",
      instruction: rules("تَدْرِيبَاتٌ عَلَى الْقَوَاعِدِ وَالْمُفْرَدَاتِ – تَدْرِيبٌ (١): صِلِ الْجُمْلَةَ أ مَعَ الْجُمْلَةِ ب.", "Übung 1: Verbinde die Satzanfänge (أ) mit den passenden Fortsetzungen (ب). Das Buch gibt keine Lösung – es zählt, was Sinn ergibt."),
      match: HALVES,
    },
    {
      slug: "step-16",
      kind: "worksheet",
      title: "Übung ٢ (ب): die Vergangenheit schreiben",
      navLabel: "Übung ٢ ب",
      instruction: rules("تَدْرِيبٌ (٢): اُكْتُبِ التَّصْرِيفَ الصَّحِيحَ فِي الزَّمَنِ الْمَاضِي:", "Übung 2: Schreib das Verb in Klammern in der richtigen Form der Vergangenheit. Die Vokalzeichen müssen nicht dabei sein."),
      parts: [{ kind: "free-gaps", items: PAST_FORMS }],
    },
    {
      slug: "step-17",
      kind: "worksheet",
      title: "Übung ٣ (ب): das passende Verb",
      navLabel: "Übung ٣ ب",
      instruction: rules("تَدْرِيبٌ (٣): اِمْلَأِ الْفَرَاغَ بِالْفِعْلِ الْمُنَاسِبِ مَعَ التَّصْرِيفِ فِي الزَّمَنِ الْمَاضِي:", "Übung 3: Wähle aus der Liste das passende Verb und schreib es in der Vergangenheit. Nach لَمْ steht das Präsens ohne Endung."),
      parts: [
        { kind: "text", blocks: [{ lines: VERB_BANK }] },
        { kind: "free-gaps", items: VERB_GAPS },
      ],
    },
    {
      slug: "step-18",
      kind: "worksheet",
      title: "Übung ٤ (ب): verneint antworten",
      navLabel: "Übung ٤ ب",
      instruction: rules("تَدْرِيبٌ (٤): أَجِبْ فِي النَّفْيِ:", "Übung 4: Antworte verneint – mit لَمْ (oder مَا). Achte darauf, wer antwortet: aus „du“ wird „ich“, aus „ihr“ wird „wir“."),
      parts: [{ kind: "free-gaps", items: NO_ANSWERS }],
    },
    {
      slug: "step-19",
      kind: "worksheet",
      title: "Übung ٥ (ب): Was geschah an diesem Tag?",
      navLabel: "Übung ٥ ب",
      instruction: rules("تَدْرِيبٌ (٥): ١ – مَاذَا حَدَثَ فِي هَذَا الْيَوْمِ؟ صِلِ الْجُمْلَةَ أ مَعَ الْجُمْلَةِ ب لِتَعْرِفَ مَعْلُومَاتٍ جَدِيدَةً.", "Übung 5: Was geschah an welchem Tag? Verbinde Datum und Ereignis. (Das Buch druckt die Mondlandung als 1690 – gemeint ist 1969.) Dann stell Fragen zu den Sätzen."),
      parts: [
        { kind: "match", match: DATES },
        { heading: { arabic: "٢ – كَوِّنْ أَسْئِلَةً عَنْ كُلِّ جُمْلَةٍ مِنَ الْجُمَلِ السَّابِقَةِ: مَنْ / مَتَى / أَيْنَ / مَاذَا / هَلْ …؟", german: "Schreib zu jedem Satz eine Frage mit مَنْ / مَتَى / أَيْنَ / مَاذَا / هَلْ." }, kind: "write", count: 5, rows: 1, words: ["مَنْ", "مَتَى", "أَيْنَ", "مَاذَا", "هَلْ", "سَافَرَ", "بَدَأَتْ", "عَمِلَتْ", "مَاتَ", "خَتَمَ"], noun: "Fragen", minWords: 3, model: "مَتَى مَاتَ جُون كِينِيدِي؟" },
      ],
    },
    {
      slug: "step-20",
      kind: "cloze",
      title: "Übung ٦ (ب): Wahids Brief",
      navLabel: "Übung ٦ ب",
      instruction: rules("تَدْرِيبٌ (٦): اِقْرَأْ هَذَا الْخِطَابَ مِنْ وَحِيد إِلَى صَدِيقِهِ وَجْدِي عَنْ رِحْلَتِهِ فِي الْإِجَازَةِ الْمَاضِيَةِ وَاخْتَرِ الْفِعْلَ الصَّحِيحَ.", "Übung 6: Lies Wahids Brief an seinen Freund Wagdi über seinen Ausflug und wähle das richtige Verb. Wo „ich“ und „wir“ beide passen, zählen beide."),
      items: LETTER,
    },
    {
      slug: "step-21",
      kind: "sentences",
      title: "Übung ٧ (ب): Wörter ordnen",
      navLabel: "Übung ٧ ب",
      instruction: rules("تَدْرِيبٌ (٧): رَتِّبْ لِتُكَوِّنَ جُمْلَةً:", "Übung 7: Bring die Teile in die richtige Reihenfolge, sodass Sätze entstehen."),
      items: ORDER_7,
    },
    {
      slug: "step-22",
      kind: "dialogue",
      mode: "audio",
      title: "Hören: Die Familie von Am Hassan",
      navLabel: "Hören",
      instruction: rules("تَدْرِيبَاتُ الِاسْتِمَاعِ – تَدْرِيبٌ (٨): عَائِلَةُ عَمِّ حَسَن. كَلِمَاتٌ مُفِيدَةٌ: حَارِسَةٌ – رَاتِبٌ – يُسَاعِدُ – كَافِيَةٌ – مُقَطَّعٌ. بَاسِل مِنْ سُورِيَا يَزُورُ صَدِيقَهُ الْمِصْرِيَّ فُؤَاد.", "Übung 8: Basil aus Syrien besucht seinen ägyptischen Freund Fuad. Hör den Dialog (so oft du willst) und beantworte die Fragen."),
      dialogue: amHassan,
      quiz: HASSAN_QUESTIONS,
    },
    {
      slug: "step-23",
      kind: "worksheet",
      title: "Übung ٨: der Text des Dialogs",
      navLabel: "Tabelle",
      instruction: rules("٣ – اِقْرَأْ نَصَّ الْحِوَارِ وَأَجِبْ كَالْمِثَالِ فِي الْجَدْوَلِ:", "Lies den Text des Dialogs und suche je ein Beispiel: einen verneinten Satz, eine Idafa, einen Satz aus Subjekt und Prädikat, ein Nomen mit Adjektiv. Die erste Zeile ist das Beispiel des Buches."),
      parts: [
        { kind: "text", blocks: [{ lines: amHassan.lines.map((line) => `${line.speaker === "basil" ? "بَاسِل" : "فُؤَاد"}: ${line.arabic}`) }] },
        { kind: "fill-table", first: "", columns: ["جُمْلَةٌ فِي النَّفْيِ", "إِضَافَةٌ", "جُمْلَةُ مُبْتَدَأٍ وَخَبَرٍ", "اسْمٌ وَصِفَةٌ"], rows: 5, example: ["شَكْلُهُمْ لَيْسُوا أَغْنِيَاءَ", "أَوْلَادُهُمَا", "هَؤُلَاءِ عَائِلَةُ عَمِّ حَسَن", "فُسْتَانٌ مُقَطَّعٌ"] },
      ],
    },
    {
      slug: "step-24",
      kind: "cloze",
      title: "Übung ٩: Wörter der Familie",
      navLabel: "Übung ٩",
      instruction: rules("تَدْرِيبَاتُ الْقِرَاءَةِ: قِرَاءَةٌ ١ – تَدْرِيبٌ (٩): الْعَائِلَةُ الْعَرَبِيَّةُ. أَكْمِلْ بِالْكَلِمَةِ الصَّحِيحَةِ مِنَ الْكَلِمَاتِ الْجَدِيدَةِ:", "Übung 9: Ergänze jeden Satz mit dem richtigen neuen Wort aus dem Kasten."),
      items: FAMILY_WORDS,
      bank: bankOf(FAMILY_WORDS),
    },
    {
      slug: "step-25",
      kind: "phrases",
      title: "Lesen: Die arabische Familie",
      navLabel: "Familie",
      instruction: rules("اِقْرَأْ هَذِهِ الْمُقَدِّمَةَ وَأَجِبْ: ١ – مِمَّا تَتَكَوَّنُ الْعَائِلَةُ الرَّئِيسِيَّةُ؟ ٢ – مِمَّا تَتَكَوَّنُ الْعَائِلَةُ الْكَبِيرَةُ؟", "Lies den kurzen Text über die arabische Familie und beantworte die zwei Fragen. Dann frag deinen Partner nach seiner Familie."),
      groups: [{ id: "arab-family", title: "Die arabische Familie", titleArabic: "الْعَائِلَةُ الْعَرَبِيَّةُ", flow: true, items: ARAB_FAMILY }],
      reading: [
        { kind: "quiz", items: ARAB_FAMILY_QUESTIONS },
        { heading: { arabic: "(اُنْظُرِ الشَّكْلَ التَّالِيَ)", german: "Der Stammbaum des Buches" }, kind: "text", blocks: [{ lines: FAMILY_TREE }] },
        { heading: { arabic: "مُهِمَّةٌ ١ وَ ٢: اِسْأَلْ زَمِيلَكَ عَنْ عَائِلَتِهِ:", german: "Frag deinen Partner nach seiner Familie und schreib seine Antworten auf." }, kind: "text", blocks: [{ lines: FAMILY_TALK }] },
        { kind: "write", count: 3, rows: 2, words: ["لَهُ", "لَهَا", "جَدٌّ", "جَدَّةٌ", "أَخٌ", "أُخْتٌ", "عَمٌّ", "عَمَّةٌ", "خَالٌ", "خَالَةٌ", "يَسْكُنُ", "تَسْكُنُ"], noun: "Antworten", minWords: 3, model: "لَهُ جَدٌّ وَجَدَّةٌ. يَسْكُنُ جَدُّهُ فِي الْقَاهِرَةِ." },
      ],
    },
    {
      slug: "step-26",
      kind: "phrases",
      title: "Lesen: Halim Barakat",
      navLabel: "Barakat",
      instruction: rules("هَذَا كَاتِبٌ رِوَائِيٌّ مِنْ سُورِيَا. اِقْرَأِ النَّصَّ ثُمَّ أَجِبْ.", "Das ist ein Romanautor aus Syrien. Lies den Text und beantworte die Fragen: erst die erste Lektüre, dann die zweite."),
      groups: [{ id: "barakat", title: "Halim Barakat", titleArabic: "حَلِيم بَرَكَات", image: pic("halim-barakat", "Ein älterer Mann mit weißem Haar und Brille: der Schriftsteller Halim Barakat (gezeichnet)."), flow: true, items: BARAKAT }],
      reading: [
        { heading: { arabic: "الْقِرَاءَةُ الْأُولَى:", german: "Erste Lektüre" }, kind: "quiz", items: BARAKAT_FIRST },
        { heading: { arabic: "الْقِرَاءَةُ الثَّانِيَةُ: أَكْمِلْ:", german: "Zweite Lektüre: Ergänze." }, kind: "cloze", items: BARAKAT_SECOND },
        { kind: "quiz", items: BARAKAT_TF },
        { heading: { arabic: "٥ – أَكْمِلِ الْجَدْوَلَ مِنَ النَّصِّ:", german: "Suche im Text Beispiele: eine Idafa (Mudaf und Mudaf ilaihi) und ein Nomen mit Adjektiv." }, kind: "fill-table", first: "", columns: ["مُضَافٌ", "مُضَافٌ إِلَيْهِ", "الِاسْمُ", "الصِّفَةُ"], rows: 3 },
      ],
    },
    {
      slug: "step-27",
      kind: "sentences",
      title: "Übung ١١: Wörter ordnen",
      navLabel: "Übung ١١",
      instruction: rules("تَدْرِيبَاتُ الْكِتَابَةِ – تَدْرِيبٌ (١١): ١ – رَتِّبِ الْكَلِمَاتِ لِتُكَوِّنَ جُمَلًا:", "Übung 11: Bring die Teile in die richtige Reihenfolge. Neue Wörter: جُمْهُورِيَّةٌ (Republik), عُضْوٌ مُؤَسِّسٌ (Gründungsmitglied), يَحُدُّ (grenzt an), اتِّحَادٌ (Verband), رَاتِبٌ (Gehalt)."),
      items: ORDER_11,
    },
    {
      slug: "step-28",
      kind: "worksheet",
      title: "Übung ١١: verbinden, beschreiben, fragen",
      navLabel: "Schreiben",
      instruction: rules("٢ – صِلِ الْعِبَارَةَ أ مَعَ ب لِتُكَوِّنَ جُمْلَةً. ٣ – اُكْتُبْ عَنْ كُلِّ صُورَةٍ ٣ سُطُورٍ مُسْتَخْدِمًا الْإِضَافَةَ فِي الْوَصْفِ. ٤ – اِسْأَلْ زَمِيلَكَ.", "Verbinde die Satzteile, beschreibe die zwei Frauen der Bilder mit Idafa-Wortgruppen und frag deinen Partner, was er gemacht hat."),
      parts: [
        { kind: "match", match: PLACES },
        { kind: "text", blocks: [
          { lines: ["صُورَةٌ ١"], image: pic("rich-woman", "Eine reiche, elegante Frau im Pelzmantel mit Sonnenbrille, neben ihr ein Auto und ein kleiner weißer Hund.") },
          { lines: ["صُورَةٌ ٢"], image: pic("poor-girl", "Ein armes Mädchen in einem zerrissenen Rock mit einer alten, geflickten Tasche.") },
        ] },
        {
          heading: { arabic: "٣ – اُكْتُبْ عَنْ كُلِّ صُورَةٍ ٣ سُطُورٍ مُسْتَخْدِمًا الْإِضَافَةَ:", german: "Die zwei Bilder des Buches: eine reiche, elegante Dame mit Pelz, Perlenkette, einem Cabrio und einem kleinen Hund – und ein armes Mädchen mit langem Haar, zerrissenem Rock und einer alten Tasche. Schreib über jede drei Zeilen." },
          kind: "write",
          count: 2,
          rows: 3,
          words: ["سَيَّارَةُ السَّيِّدَةِ", "كَلْبُ السَّيِّدَةِ", "فُسْتَانُ السَّيِّدَةِ", "شَعْرُ الْبِنْتِ", "حَقِيبَةُ الْبِنْتِ", "جِلْبَابُهَا", "غَنِيَّةٌ", "فَقِيرَةٌ", "أَنِيقَةٌ", "مُقَطَّعٌ", "قَدِيمَةٌ", "جَمِيلَةٌ"],
          noun: "Texte",
          minWords: 12,
          describing: true,
          model: "هَذِهِ سَيِّدَةٌ غَنِيَّةٌ وَأَنِيقَةٌ. سَيَّارَةُ السَّيِّدَةِ جَدِيدَةٌ وَجَمِيلَةٌ. كَلْبُ السَّيِّدَةِ صَغِيرٌ وَأَبْيَضُ.",
        },
        { heading: { arabic: "٤ – اِسْأَلْ زَمِيلَكَ هَذِهِ الْأَسْئِلَةَ وَضَعْ (×) عِنْدَ نَفْيِ الْفِعْلِ:", german: "Frag deinen Partner. Dann schreib: Was hast du gemacht, was hat er gemacht?" }, kind: "text", blocks: [{ lines: PARTNER }] },
        { heading: { arabic: "الْآنَ اكْتُبْ عَنْ مَاذَا فَعَلْتَ؟ وَمَاذَا فَعَلَ زَمِيلُكَ فِي الْأَوْقَاتِ السَّابِقَةِ.", german: "Schreib, was du und dein Partner gemacht habt – und was nicht (mit لَمْ)." }, kind: "write", count: 1, rows: 5, words: ["أَخَذْتُ", "شَرِبْتُ", "ذَهَبْتُ", "شَاهَدْتُ", "ذَاكَرْتُ", "لَمْ", "زَمِيلِي"], noun: "Texte", minWords: 15, model: "فِي هَذَا الصَّبَاحِ أَخَذْتُ دُشًّا وَشَرِبْتُ قَهْوَةً. زَمِيلِي لَمْ يَأْخُذْ دُشًّا وَلَمْ يَشْرَبْ قَهْوَةً." },
      ],
    },
    {
      slug: "step-29",
      kind: "words",
      title: "Gespräch ١: Verkehrsmittel",
      navLabel: "Verkehr",
      instruction: rules("تَدْرِيبَاتُ الْمُحَادَثَةِ: مُحَادَثَةٌ ١ – تَدْرِيبٌ (١٢): مُوَاصَلَاتُ الْمَدِينَةِ. أَنْوَاعُ الْمُوَاصَلَاتِ كَثِيرَةٌ مِنْهَا …", "Übung 12: Die Verkehrsmittel der Stadt. Hör jedes Wort und sprich es nach (im Buch: Tuk-Tuk, Straßenbahn, Magnetschwebebahn, Gondel und Fähre als Bilder)."),
      groups: [TRANSPORT, TRANSPORT_MORE],
    },
    {
      slug: "step-30",
      kind: "worksheet",
      title: "Gespräch ١: Wie fährst du?",
      navLabel: "Gespräch ١",
      instruction: rules("١ – اِسْأَلْ زَمِيلَكَ كَالْحِوَارِ. ٢ – كَرِّرَا الْحِوَارَ وَغَيِّرَا الزُّمَلَاءَ.", "Frag deinen Partner wie im Beispiel nach den Verkehrsmitteln in seiner Stadt – und schreib seine Antworten auf. Dann wechselt die Partner."),
      parts: [
        { heading: { arabic: "تَعْبِيرَاتٌ مُفِيدَةٌ وَمِثَالُ الْحِوَارِ:", german: "Nützliche Ausdrücke und das Beispiel des Buches (Fragen von Schüler 1 – Antworten von Schüler 2)" }, kind: "text", blocks: [{ lines: TRANSPORT_TALK }] },
        { kind: "write", count: 4, rows: 2, words: ["عِنْدَنَا", "لَيْسَ عِنْدَنَا", "أَرْكَبُ", "مُوَاصَلَةٌ", "سَرِيعٌ", "رَخِيصٌ", "غَالٍ", "مُمْتَازَةٌ", "مَقْبُولَةٌ", "مِتْرُو الْأَنْفَاقِ", "التَّاكْسِي"], noun: "Antworten", minWords: 3, model: "عِنْدَنَا مِتْرُو الْأَنْفَاقِ. هُوَ سَرِيعٌ وَرَخِيصٌ – مُوَاصَلَةٌ مُمْتَازَةٌ." },
      ],
    },
    {
      slug: "step-31",
      kind: "dialogue",
      mode: "roleplay",
      title: "Gespräch ٢: Am Informationsschalter",
      navLabel: "Gespräch ٢",
      instruction: rules("مُحَادَثَةٌ ٢ – تَدْرِيبٌ (١٣): اسْتِعْلَامَاتُ الْمَطَارِ. السَّيِّدَةُ إِحْسَان فِي مَطَارِ هِيثْرُو لَنْدَن. اِقْرَأِ الْحِوَارَ ثُمَّ كَرِّرْهُ مَعَ زَمِيلِكَ.", "Übung 13: Lies den Dialog am Flughafen und sprich ihn dann – erst eine Rolle, dann die andere. Danach: Frag nach anderen Orten am Flughafen (مَوْقِفُ التَّاكْسِي – الْكَافِيتِرْيَا – مَكْتَبُ الْبَرِيدِ – فُنْدُقٌ – شَرِكَةُ السِّيَاحَةِ)."),
      dialogue: airport,
    },
  ],
};
