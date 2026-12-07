import type { RuleAnimation, RuleFrame, RuleRole, RuleRow, RuleSegment } from "@/data/types";

// "Zuschauen" for the grammar rules of A2 · Lektion 3 (book pp. 58–59 and 67–68).
// Every example comes from the book's own rules and sentences; the animation only shows how the
// phrase or the verb is built: Mudaf, Mudaf ilaihi, the ending, لَيْسَ / لَمْ / مَا. A piece written
// without a space in front of it is joined to the one before it (لَبِسْ + تُ → لَبِسْتُ).

const s = (t: string, role: RuleRole): RuleSegment => ({ t, role });
const row = (german: string | undefined, ...segs: RuleSegment[]): RuleRow => ({ ...(german ? { german } : {}), segs });
const frame = (caption: string, ...rows: RuleRow[]): RuleFrame => ({ caption, rows });

const IDAFA_LEGEND = { subject: "Mudaf · الْمُضَافُ", predicate: "Mudaf ilaihi · الْمُضَافُ إِلَيْهِ" };

// ------------------------------------------------------------------ p. 58 · القاعدة ١ ٢ ٣
export const ANIM_IDAFA: RuleAnimation = {
  scenes: [
    {
      id: "idafa",
      title: "Die Idafa",
      legend: IDAFA_LEGEND,
      frames: [
        frame("Die Idafa verbindet zwei Nomen. Das erste heißt الْمُضَافُ – es hat nie den Artikel الـ und keinen Tanwin.", row("Tür", s("بَابُ", "subject"))),
        frame(
          "Das zweite Nomen heißt الْمُضَافُ إِلَيْهِ. Es steht immer im Genitiv (Kasra) – mit الـ oder ohne.",
          row("die Tür der Bank", s("بَابُ", "subject"), s(" الْبَنْكِ", "predicate"))
        ),
        frame(
          "So entstehen Ortsnamen aus zwei Wörtern, wie im Dialog: مَوْقِفُ التَّاكْسِي, مِتْرُو الْأَنْفَاقِ.",
          row("die Tür der Bank", s("بَابُ", "subject"), s(" الْبَنْكِ", "predicate")),
          row("der Taxistand", s("مَوْقِفُ", "subject"), s(" التَّاكْسِي", "predicate")),
          row("die U-Bahn", s("مِتْرُو", "subject"), s(" الْأَنْفَاقِ", "predicate"))
        ),
      ],
    },
    {
      id: "use",
      title: "Wofür die Idafa?",
      legend: IDAFA_LEGEND,
      frames: [
        frame("Besitz (لِلْمِلْكِيَّةِ): wem etwas gehört – hier einer Person.", row("Ahmads Tasche", s("حَقِيبَةُ", "subject"), s(" أَحْمَد", "predicate"))),
        frame(
          "Bestimmung (لِلتَّحْدِيدِ): welche Art von Ding – hier eine Uhr für die Wand.",
          row("Ahmads Tasche", s("حَقِيبَةُ", "subject"), s(" أَحْمَد", "predicate")),
          row("eine Wanduhr", s("سَاعَةُ", "subject"), s(" حَائِطٍ", "predicate"))
        ),
        frame(
          "Namen (لِلْأَسْمَاءِ الْمُرَكَّبَةِ): eine Straße, ein Platz, eine Stadt mit Namen.",
          row("Ahmads Tasche", s("حَقِيبَةُ", "subject"), s(" أَحْمَد", "predicate")),
          row("eine Wanduhr", s("سَاعَةُ", "subject"), s(" حَائِطٍ", "predicate")),
          row("die Ramses-Straße", s("شَارِعُ", "subject"), s(" رَمْسِيس", "predicate"))
        ),
      ],
    },
    {
      id: "ta",
      title: "Das ة wird gesprochen",
      legend: { ...IDAFA_LEGEND, ending: "gesprochenes ة · التَّاءُ" },
      frames: [
        frame("Allein endet سَيَّارَة beim Sprechen oft auf -a.", row("ein Auto", s("سَيَّارَة", "subject"))),
        frame(
          "Als Mudaf wird das ة immer gesprochen: sayyāratu Laila.",
          row("Lailas Auto", s("سَيَّارَ", "subject"), s("ةُ", "ending"), s(" لَيْلَى", "predicate"))
        ),
        frame(
          "Genauso: ʿāʾilatu abī, ḥaqībatu l-madrasa.",
          row("Lailas Auto", s("سَيَّارَ", "subject"), s("ةُ", "ending"), s(" لَيْلَى", "predicate")),
          row("die Familie meines Vaters", s("عَائِلَ", "subject"), s("ةُ", "ending"), s(" أَبِي", "predicate")),
          row("die Schultasche", s("حَقِيبَ", "subject"), s("ةُ", "ending"), s(" الْمَدْرَسَةِ", "predicate"))
        ),
      ],
    },
  ],
};

// ------------------------------------------------------------------ p. 59 · القاعدة ٤ ٥ ٦
export const ANIM_IDAFA_2: RuleAnimation = {
  scenes: [
    {
      id: "definite",
      title: "Bestimmt oder nicht?",
      legend: IDAFA_LEGEND,
      frames: [
        frame("Mit الـ im zweiten Wort ist die ganze Idafa bestimmt (لِلتَّعْرِيفِ): DAS Auto DES Arztes.", row("das Auto des Arztes", s("سَيَّارَةُ", "subject"), s(" الطَّبِيبِ", "predicate"))),
        frame(
          "Ohne الـ (mit Tanwin) sagt sie nur, welche Art (لِلتَّخْصِيصِ): ein Arztauto.",
          row("das Auto des Arztes", s("سَيَّارَةُ", "subject"), s(" الطَّبِيبِ", "predicate")),
          row("ein Auto eines Arztes", s("سَيَّارَةُ", "subject"), s(" طَبِيبٍ", "predicate"))
        ),
      ],
    },
    {
      id: "negation",
      title: "Verneinen mit لَيْسَتْ",
      legend: { ...IDAFA_LEGEND, negation: "Verneinung · النَّفْيُ", ending: "Akkusativ · ـَ" },
      frames: [
        frame("Der Satz: هَذِهِ (Subjekt) + eine Idafa als Prädikat.", row("Das ist die Tasche der Lehrerin.", s("هَذِهِ", "plain"), s(" حَقِيبَةُ", "subject"), s(" الْمُدَرِّسَةِ", "predicate"))),
        frame(
          "Verneint: لَيْسَتْ (für هَذِهِ) – dann steht das Mudaf im Akkusativ: حَقِيبَةَ. Das Mudaf ilaihi bleibt im Genitiv.",
          row("Das ist nicht die Tasche der Lehrerin.", s("هَذِهِ", "plain"), s(" لَيْسَتْ", "negation"), s(" حَقِيبَ", "subject"), s("ةَ", "ending"), s(" الْمُدَرِّسَةِ", "predicate"))
        ),
      ],
    },
    {
      id: "phrase",
      title: "Satz oder Wortgruppe?",
      legend: IDAFA_LEGEND,
      frames: [
        frame("حَقِيبَةُ الْمُدَرِّسَةِ allein ist kein Satz – nur eine Wortgruppe (عِبَارَةٌ).", row("die Tasche der Lehrerin", s("حَقِيبَةُ", "subject"), s(" الْمُدَرِّسَةِ", "predicate"))),
        frame(
          "Erst mit einem Subjekt davor wird ein Satz daraus: هَذِهِ + Prädikat (die Idafa).",
          row("die Tasche der Lehrerin", s("حَقِيبَةُ", "subject"), s(" الْمُدَرِّسَةِ", "predicate")),
          row("Das ist die Tasche der Lehrerin.", s("هَذِهِ", "plain"), s(" حَقِيبَةُ", "subject"), s(" الْمُدَرِّسَةِ", "predicate"))
        ),
      ],
    },
  ],
};

// ------------------------------------------------------------------ p. 67 · تصريف الفعل الماضي الصحيح
const PAST_LEGEND = { subject: "Stamm · لَبِسَ", ending: "Endung" };
export const ANIM_PAST: RuleAnimation = {
  scenes: [
    {
      id: "speaker",
      title: "ich · wir · du",
      legend: { ...PAST_LEGEND, pronoun: "Pronomen" },
      frames: [
        frame("Die Grundform ist هُوَ: لَبِسَ = er hat angezogen.", row("er hat angezogen", s("هُوَ", "pronoun"), s(" لَبِسَ", "subject"))),
        frame("Für ich hängt man ـتُ an den Stamm لَبِسْ.", row("er hat angezogen", s("هُوَ", "pronoun"), s(" لَبِسَ", "subject")), row("ich habe angezogen", s("أَنَا", "pronoun"), s(" لَبِسْ", "subject"), s("تُ", "ending"))),
        frame(
          "Für wir: ـنَا. Für du: ـتَ (Mann) und ـتِ (Frau).",
          row("ich habe angezogen", s("أَنَا", "pronoun"), s(" لَبِسْ", "subject"), s("تُ", "ending")),
          row("wir haben angezogen", s("نَحْنُ", "pronoun"), s(" لَبِسْ", "subject"), s("نَا", "ending")),
          row("du (Mann) hast angezogen", s("أَنْتَ", "pronoun"), s(" لَبِسْ", "subject"), s("تَ", "ending")),
          row("du (Frau) hast angezogen", s("أَنْتِ", "pronoun"), s(" لَبِسْ", "subject"), s("تِ", "ending"))
        ),
        frame(
          "Für ihr: ـتُمْ (Männer), ـتُنَّ (Frauen).",
          row("ihr (Männer) habt angezogen", s("أَنْتُمْ", "pronoun"), s(" لَبِسْ", "subject"), s("تُمْ", "ending")),
          row("ihr (Frauen) habt angezogen", s("أَنْتُنَّ", "pronoun"), s(" لَبِسْ", "subject"), s("تُنَّ", "ending"))
        ),
      ],
    },
    {
      id: "others",
      title: "er · sie",
      legend: { ...PAST_LEGEND, pronoun: "Pronomen" },
      frames: [
        frame("Für sie (eine Frau): ـَتْ.", row("er hat angezogen", s("هُوَ", "pronoun"), s(" لَبِسَ", "subject")), row("sie hat angezogen", s("هِيَ", "pronoun"), s(" لَبِسَ", "subject"), s("تْ", "ending"))),
        frame(
          "Für sie (Männer): ـُوا – für sie (Frauen): ـْنَ.",
          row("er hat angezogen", s("هُوَ", "pronoun"), s(" لَبِسَ", "subject")),
          row("sie hat angezogen", s("هِيَ", "pronoun"), s(" لَبِسَ", "subject"), s("تْ", "ending")),
          row("sie (Männer) haben angezogen", s("هُمْ", "pronoun"), s(" لَبِسُ", "subject"), s("وا", "ending")),
          row("sie (Frauen) haben angezogen", s("هُنَّ", "pronoun"), s(" لَبِسْ", "subject"), s("نَ", "ending"))
        ),
      ],
    },
  ],
};

// ------------------------------------------------------------------ p. 68 · نفي الفعل الماضي
export const ANIM_PAST_NEG: RuleAnimation = {
  scenes: [
    {
      id: "lam",
      title: "Verneinen mit لَمْ",
      legend: { negation: "Verneinung · النَّفْيُ", subject: "Verb · الْفِعْلُ", ending: "Vorsilbe des Präsens" },
      frames: [
        frame("Die Vergangenheit: لَبِسْتُ = ich habe angezogen.", row("ich habe angezogen", s("لَبِسْتُ", "subject"))),
        frame(
          "Verneint wird mit لَمْ – danach steht aber das PRÄSENS, ohne Endung (مَجْزُومٌ): لَمْ أَلْبَسْ.",
          row("ich habe angezogen", s("لَبِسْتُ", "subject")),
          row("ich habe nicht angezogen", s("لَمْ", "negation"), s(" أَ", "ending"), s("لْبَسْ", "subject"))
        ),
        frame(
          "Genauso: لَمْ يَلْبَسْ (er), لَمْ تَلْبَسْ (sie), لَمْ نَلْبَسْ (wir).",
          row("er hat nicht angezogen", s("لَمْ", "negation"), s(" يَ", "ending"), s("لْبَسْ", "subject")),
          row("sie hat nicht angezogen", s("لَمْ", "negation"), s(" تَ", "ending"), s("لْبَسْ", "subject")),
          row("wir haben nicht angezogen", s("لَمْ", "negation"), s(" نَ", "ending"), s("لْبَسْ", "subject"))
        ),
      ],
    },
    {
      id: "ma",
      title: "Verneinen mit مَا",
      legend: { negation: "Verneinung · النَّفْيُ", subject: "Verb · الْفِعْلُ" },
      frames: [
        frame("Es geht auch anders: مَا vor die Vergangenheit – das Verb bleibt, wie es ist.", row("ich habe nicht geschrieben", s("مَا", "negation"), s(" كَتَبْتُ", "subject"))),
        frame(
          "مَا كَتَبَ = er hat nicht geschrieben, مَا كَتَبُوا = sie haben nicht geschrieben.",
          row("ich habe nicht geschrieben", s("مَا", "negation"), s(" كَتَبْتُ", "subject")),
          row("er hat nicht geschrieben", s("مَا", "negation"), s(" كَتَبَ", "subject")),
          row("sie haben nicht geschrieben", s("مَا", "negation"), s(" كَتَبُوا", "subject"))
        ),
      ],
    },
  ],
};
