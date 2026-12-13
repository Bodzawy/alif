import type { RuleAnimation, RuleFrame, RuleRole, RuleRow, RuleSegment } from "@/data/types";

// "Zuschauen" for the grammar rules of A2 · Lektion 4 (book pp. 88–90).
// Every example comes from the book's own rules and from Farid's text; the animation only shows how the
// phrase is built: the preposition, the noun in the genitive, the pronoun, the place adverb, لَيْسَ. A piece
// written without a space in front of it is joined to the one before it (مَعِ + ي → مَعِي).

const s = (t: string, role: RuleRole): RuleSegment => ({ t, role });
const row = (german: string | undefined, ...segs: RuleSegment[]): RuleRow => ({ ...(german ? { german } : {}), segs });
const frame = (caption: string, ...rows: RuleRow[]): RuleFrame => ({ caption, rows });

const JARR_LEGEND = { preposition: "Präposition · حَرْفُ الْجَرِّ", predicate: "Nomen im Genitiv · اسْمٌ مَجْرُورٌ" };

// ------------------------------------------------------------------ p. 88 · أولًا: حروف الجر – ثانيًا: الجار والمجرور
export const ANIM_JARR: RuleAnimation = {
  scenes: [
    {
      id: "way",
      title: "von … bis",
      legend: JARR_LEGEND,
      frames: [
        frame("مِنْ sagt, wo der Weg beginnt.", row("von meinem Haus", s("مِنْ", "preposition"), s(" بَيْتِي", "predicate"))),
        frame(
          "إِلَى sagt, wohin er geht.",
          row("Ich gehe von meinem Haus zum Klub.", s("أَمْشِي", "plain"), s(" مِنْ", "preposition"), s(" بَيْتِي", "predicate"), s(" إِلَى", "preposition"), s(" النَّادِي", "predicate"))
        ),
        frame(
          "حَتَّى (bis) und لِـ (zu) bedeuten hier dasselbe wie إِلَى. لِـ wird an das Wort gehängt: لِلنَّادِي.",
          row("Ich gehe von meinem Haus zum Klub.", s("أَمْشِي", "plain"), s(" مِنْ", "preposition"), s(" بَيْتِي", "predicate"), s(" إِلَى", "preposition"), s(" النَّادِي", "predicate")),
          row("… bis zum Klub", s("حَتَّى", "preposition"), s(" النَّادِي", "predicate")),
          row("… zum Klub", s("لِ", "preposition"), s("لنَّادِي", "predicate"))
        ),
      ],
    },
    {
      id: "kasra",
      title: "Danach: der Genitiv",
      legend: { ...JARR_LEGEND, ending: "Kasra · ـِ", pronoun: "Pronomen · ضَمِيرٌ" },
      frames: [
        frame("Allein steht الْحَقِيبَةُ im Nominativ (ـُ).", row("die Tasche", s("الْحَقِيبَةُ", "predicate"))),
        frame(
          "Nach einer Präposition steht das Nomen im Genitiv – mit Kasra (ـِ).",
          row("die Tasche", s("الْحَقِيبَةُ", "predicate")),
          row("in der Tasche", s("فِي", "preposition"), s(" الْحَقِيبَ", "predicate"), s("ةِ", "ending"))
        ),
        frame(
          "Statt des Nomens kann ein Pronomen stehen: مَعَ + أَنَا = مَعِي.",
          row("in der Tasche", s("فِي", "preposition"), s(" الْحَقِيبَ", "predicate"), s("ةِ", "ending")),
          row("Ich habe viel Geld dabei.", s("مَعِ", "preposition"), s("ي", "pronoun"), s(" نُقُودٌ كَثِيرَةٌ", "plain"))
        ),
      ],
    },
    {
      id: "how",
      title: "Wie? – mit بِـ",
      legend: JARR_LEGEND,
      frames: [
        frame("كَيْفَ؟ fragt: wie – mit welchem Verkehrsmittel?", row("Wie fahre ich zur Arbeit?", s("كَيْفَ أَذْهَبُ إِلَى الْعَمَلِ؟", "plain"))),
        frame(
          "Die Antwort mit بِـ, an das Wort gehängt: بِالسَّيَّارَةِ, بِتَاكْسِي.",
          row("Wie fahre ich zur Arbeit?", s("كَيْفَ أَذْهَبُ إِلَى الْعَمَلِ؟", "plain")),
          row("mit dem Auto", s("بِ", "preposition"), s("السَّيَّارَةِ", "predicate")),
          row("mit dem Taxi", s("بِ", "preposition"), s("تَاكْسِي", "predicate"))
        ),
      ],
    },
  ],
};

// ------------------------------------------------------------------ p. 89 · ثالثًا – خامسًا, اتصال الضمير بحروف الجر
export const ANIM_SHIBH: RuleAnimation = {
  scenes: [
    {
      id: "laysa",
      title: "Verneinen mit لَيْسَ",
      legend: { ...JARR_LEGEND, negation: "Verneinung · النَّفْيُ", subject: "der Rest des Satzes" },
      frames: [
        frame("Der Satz: Präposition + Nomen, dann der Rest – „In der Tasche ist ein Stift.“", row("In der Tasche ist ein Stift.", s("فِي", "preposition"), s(" الْحَقِيبَةِ", "predicate"), s(" قَلَمٌ", "subject"))),
        frame(
          "Verneint: لَيْسَ kommt an den Anfang, alles andere bleibt.",
          row("In der Tasche ist ein Stift.", s("فِي", "preposition"), s(" الْحَقِيبَةِ", "predicate"), s(" قَلَمٌ", "subject")),
          row("In der Tasche ist kein Stift.", s("لَيْسَ", "negation"), s(" فِي", "preposition"), s(" الْحَقِيبَةِ", "predicate"), s(" قَلَمٌ", "subject"))
        ),
      ],
    },
    {
      id: "shibh",
      title: "Kein ganzer Satz",
      legend: { ...JARR_LEGEND, preposition: "Präposition oder Ortsadverb" },
      frames: [
        frame("فِي الْحَقِيبَةِ allein ist kein ganzer Satz – es ist eine شِبْهُ جُمْلَةٍ („Halbsatz“).", row("in der Tasche", s("فِي", "preposition"), s(" الْحَقِيبَةِ", "predicate"))),
        frame(
          "Auch ein Ortsadverb mit seinem Nomen ist eine شِبْهُ جُمْلَةٍ: أَمَامَ الْمَنْزِلِ.",
          row("in der Tasche", s("فِي", "preposition"), s(" الْحَقِيبَةِ", "predicate")),
          row("vor dem Haus", s("أَمَامَ", "preposition"), s(" الْمَنْزِلِ", "predicate"))
        ),
      ],
    },
    {
      id: "pronoun",
      title: "Präposition + Pronomen",
      legend: { preposition: "Präposition · حَرْفُ الْجَرِّ", pronoun: "Pronomen · ضَمِيرٌ" },
      frames: [
        frame("مِنْ + نَحْنُ: die zwei ن verschmelzen – مِنَّا (von uns).", row("Der Klub ist nicht nah bei uns.", s("النَّادِي لَيْسَ قَرِيبًا", "plain"), s(" مِ", "preposition"), s("نَّا", "pronoun"))),
        frame(
          "مَعَ + أَنَا = مَعِي (mit mir).",
          row("Der Klub ist nicht nah bei uns.", s("النَّادِي لَيْسَ قَرِيبًا", "plain"), s(" مِ", "preposition"), s("نَّا", "pronoun")),
          row("Mein Freund geht mit mir.", s("صَدِيقِي يَمْشِي", "plain"), s(" مَعِ", "preposition"), s("ي", "pronoun"))
        ),
        frame(
          "إِلَى wird vor einem Pronomen zu إِلَيْـ: إِلَيْكَ، إِلَيْهِ، إِلَيْهَا …",
          row("zu dir", s("إِلَيْ", "preposition"), s("كَ", "pronoun")),
          row("zu ihm", s("إِلَيْ", "preposition"), s("هِ", "pronoun")),
          row("zu ihr", s("إِلَيْ", "preposition"), s("هَا", "pronoun"))
        ),
      ],
    },
  ],
};

// ------------------------------------------------------------------ p. 89–90 · ظرف المكان, سادسًا: النفي
const ZARF_LEGEND = { preposition: "Ortsadverb · ظَرْفُ الْمَكَانِ", predicate: "Nomen im Genitiv · مُضَافٌ إِلَيْهِ", pronoun: "Pronomen · ضَمِيرٌ" };
export const ANIM_ZARF: RuleAnimation = {
  scenes: [
    {
      id: "noun",
      title: "Ortsadverb + Nomen",
      legend: ZARF_LEGEND,
      frames: [
        frame("Das Ortsadverb endet auf -a (مَنْصُوبٌ): أَمَامَ = vor.", row("vor", s("أَمَامَ", "preposition"))),
        frame("Das Nomen danach steht im Genitiv – wie das zweite Wort einer Idafa.", row("vor dem Stift", s("أَمَامَ", "preposition"), s(" الْقَلَمِ", "predicate"))),
      ],
    },
    {
      id: "pronoun",
      title: "Ortsadverb + Pronomen",
      legend: ZARF_LEGEND,
      frames: [
        frame("Statt des Nomens hängt ein Pronomen an: أَمَامَهُ = vor ihm.", row("vor dem Stift", s("أَمَامَ", "preposition"), s(" الْقَلَمِ", "predicate")), row("vor ihm", s("أَمَامَ", "preposition"), s("هُ", "pronoun"))),
        frame(
          "Genauso: خَلْفَهُ، فَوْقَهُ، تَحْتَهُ – und für „dich“: يَسَارَكَ، يَمِينَكَ.",
          row("hinter ihm", s("خَلْفَ", "preposition"), s("هُ", "pronoun")),
          row("unter ihm", s("تَحْتَ", "preposition"), s("هُ", "pronoun")),
          row("links von dir", s("يَسَارَ", "preposition"), s("كَ", "pronoun")),
          row("rechts von dir", s("يَمِينَ", "preposition"), s("كَ", "pronoun"))
        ),
      ],
    },
    {
      id: "negation",
      title: "Verneinen",
      legend: { ...ZARF_LEGEND, negation: "Verneinung · النَّفْيُ", subject: "Subjekt" },
      frames: [
        frame("Die Frage: Ist die Tasche vor ihm (vor dem Stift)?", row("Ist die Tasche vor ihm?", s("هَلِ", "plain"), s(" الْحَقِيبَةُ", "subject"), s(" أَمَامَ", "preposition"), s("هُ", "pronoun"))),
        frame(
          "Die Antwort: لَيْسَتْ (die Tasche ist feminin) vor das Ortsadverb – das Ortsadverb bleibt, wie es ist.",
          row("Ist die Tasche vor ihm?", s("هَلِ", "plain"), s(" الْحَقِيبَةُ", "subject"), s(" أَمَامَ", "preposition"), s("هُ", "pronoun")),
          row("Nein. Die Tasche ist nicht vor ihm.", s("لَا.", "plain"), s(" الْحَقِيبَةُ", "subject"), s(" لَيْسَتْ", "negation"), s(" أَمَامَ", "preposition"), s("هُ", "pronoun"))
        ),
      ],
    },
  ],
};

// ------------------------------------------------------------------ p. 90 · مثال (CD 15, 16): ظرف المكان + الضمير
export const ANIM_ZARF_PRONOUNS: RuleAnimation = {
  scenes: [
    {
      id: "me-you",
      title: "ich · wir · du",
      legend: ZARF_LEGEND,
      frames: [
        frame("Für ich hängt man ـِي an: أَمَامِي = vor mir.", row("vor mir", s("أَمَامِ", "preposition"), s("ي", "pronoun"))),
        frame(
          "Für wir: ـنَا. Für du: ـكَ (Mann) und ـكِ (Frau).",
          row("vor mir", s("أَمَامِ", "preposition"), s("ي", "pronoun")),
          row("vor uns", s("أَمَامَ", "preposition"), s("نَا", "pronoun")),
          row("vor dir (Mann)", s("أَمَامَ", "preposition"), s("كَ", "pronoun")),
          row("vor dir (Frau)", s("أَمَامَ", "preposition"), s("كِ", "pronoun"))
        ),
      ],
    },
    {
      id: "him-her",
      title: "er · sie",
      legend: ZARF_LEGEND,
      frames: [
        frame(
          "Für er: ـهُ, für sie: ـهَا, für sie (Männer): ـهُمْ, für sie (Frauen): ـهُنَّ.",
          row("vor ihm", s("أَمَامَ", "preposition"), s("هُ", "pronoun")),
          row("vor ihr", s("أَمَامَ", "preposition"), s("هَا", "pronoun")),
          row("vor ihnen (Männer)", s("أَمَامَ", "preposition"), s("هُمْ", "pronoun")),
          row("vor ihnen (Frauen)", s("أَمَامَ", "preposition"), s("هُنَّ", "pronoun"))
        ),
        frame(
          "Achtung: عَلَى wird vor einem Pronomen zu عَلَيْـ – und mit ـي zu عَلَيَّ. Nach بِجَانِبِ wird ـهُ zu ـهِ.",
          row("auf mir", s("عَلَيَّ", "preposition")),
          row("auf ihm", s("عَلَيْ", "preposition"), s("هِ", "pronoun")),
          row("neben ihm", s("بِجَانِبِ", "preposition"), s("هِ", "pronoun"))
        ),
      ],
    },
  ],
};
