import type { RuleAnimation, RuleFrame, RuleRole, RuleRow, RuleSegment } from "@/data/types";

// "Zuschauen" for the grammar rules of A2 · Lektion 2 (book pp. 37–39 and 43–44).
// Every example comes from the book's own tables and sentences; the animation only shows how the
// sentence is built: subject, predicate, لَيْسَ, a pronoun ending. A piece written without a space
// in front of it is joined to the one before it (عِنْدَ + هُ → عِنْدَهُ).

const s = (t: string, role: RuleRole): RuleSegment => ({ t, role });
const row = (german: string | undefined, ...segs: RuleSegment[]): RuleRow => ({ ...(german ? { german } : {}), segs });
const frame = (caption: string, ...rows: RuleRow[]): RuleFrame => ({ caption, rows });

// ------------------------------------------------------------------ p. 37 · القاعدة ١ ٢
export const ANIM_RULE_1_2: RuleAnimation = {
  scenes: [
    {
      id: "nominal",
      title: "Der Nominalsatz",
      legend: { subject: "Subjekt · الْمُبْتَدَأُ", predicate: "Prädikat · الْخَبَرُ" },
      frames: [
        frame("Der Nominalsatz beginnt mit dem Subjekt (الْمُبْتَدَأُ): einem Nomen im Nominativ.", row(undefined, s("هَذَا", "subject"))),
        frame(
          "Dann folgt das Prädikat (الْخَبَرُ). Es ergänzt den Sinn. Ein Wort für „ist“ gibt es nicht.",
          row("Das ist ein Haus.", s("هَذَا", "subject"), s(" مَنْزِلٌ", "predicate"))
        ),
        frame(
          "Genauso: السَّيَّارَةُ حَمْرَاءُ – wieder Subjekt + Prädikat. Im Deutschen ergänzen wir „ist“.",
          row("Das ist ein Haus.", s("هَذَا", "subject"), s(" مَنْزِلٌ", "predicate")),
          row("Das Auto ist rot.", s("السَّيَّارَةُ", "subject"), s(" حَمْرَاءُ", "predicate"))
        ),
      ],
    },
    {
      id: "kinds",
      title: "Arten von Subjekt und Prädikat",
      legend: { subject: "Subjekt · الْمُبْتَدَأُ", predicate: "Prädikat · الْخَبَرُ", pronoun: "Pronomen" },
      frames: [
        frame(
          "Das Subjekt kann ein Eigenname sein, das Prädikat ein einzelnes Wort.",
          row("Doktor Samir ist Arzt.", s("الدُّكْتُور سَمِير", "subject"), s(" طَبِيبٌ", "predicate"))
        ),
        frame(
          "Das Subjekt kann ein Pronomen sein – und das Prädikat ein ganzer Nominalsatz.",
          row("Doktor Samir ist Arzt.", s("الدُّكْتُور سَمِير", "subject"), s(" طَبِيبٌ", "predicate")),
          row("Er – sein Auto ist neu.", s("هُوَ", "subject"), s(" سَيَّارَتُهُ جَدِيدَةٌ", "predicate"))
        ),
        frame(
          "Das Prädikat kann auch ein Verbalsatz sein.",
          row("Doktor Samir ist Arzt.", s("الدُّكْتُور سَمِير", "subject"), s(" طَبِيبٌ", "predicate")),
          row("Er – sein Auto ist neu.", s("هُوَ", "subject"), s(" سَيَّارَتُهُ جَدِيدَةٌ", "predicate")),
          row("Sie – sie mag den Computer nicht.", s("هِيَ", "subject"), s(" لَا تُحِبُّ الْكُمْبْيُوتَرَ", "predicate"))
        ),
        frame(
          "Das Subjekt kann auch ein Nomen mit Pronomen sein: كَلْبُهَا = ihr Hund.",
          row("Er – sein Auto ist neu.", s("هُوَ", "subject"), s(" سَيَّارَتُهُ جَدِيدَةٌ", "predicate")),
          row("Sie – sie mag den Computer nicht.", s("هِيَ", "subject"), s(" لَا تُحِبُّ الْكُمْبْيُوتَرَ", "predicate")),
          row("Ihr Hund ist weiß.", s("كَلْبُ", "subject"), s("هَا", "pronoun"), s(" أَبْيَضُ", "predicate"))
        ),
      ],
    },
    {
      id: "definite",
      title: "Nomen + Pronomen",
      legend: { subject: "Nomen", pronoun: "Pronomen" },
      frames: [
        frame(
          "Ein Nomen mit Tanwin (ـٌ) ist unbestimmt (نَكِرَةٌ): صَدِيقٌ = ein Freund.",
          row("ein Freund (unbestimmt)", s("صَدِيقٌ", "subject"))
        ),
        frame(
          "Kommt ein Pronomen dazu …",
          row("ein Freund + ich", s("صَدِيقٌ", "subject"), s(" + ", "plain"), s("أَنَا", "pronoun"))
        ),
        frame(
          "… werden beide ein Wort: صَدِيقِي = mein Freund. Das Nomen ist jetzt bestimmt (مَعْرِفَةٌ).",
          row("mein Freund (bestimmt)", s("صَدِيقِ", "subject"), s("ي", "pronoun"))
        ),
        frame(
          "Genauso: كَلْبٌ + هَا → كَلْبُهَا = ihr Hund.",
          row("mein Freund (bestimmt)", s("صَدِيقِ", "subject"), s("ي", "pronoun")),
          row("ihr Hund", s("كَلْبُ", "subject"), s("هَا", "pronoun"))
        ),
      ],
    },
  ],
};

// ------------------------------------------------------------------ p. 38 · القاعدة ٣
export const ANIM_RULE_3: RuleAnimation = {
  scenes: [
    {
      id: "negation",
      title: "Verneinung mit لَيْسَ",
      legend: { subject: "Subjekt", negation: "لَيْسَ = nicht", predicate: "Prädikat", ending: "Endung" },
      frames: [
        frame("Ausgangspunkt: ein Nominalsatz aus Subjekt + Prädikat.", row("Das ist ein Haus.", s("هَذَا", "subject"), s(" بَيْتٌ", "predicate"))),
        frame("Zum Verneinen setzt man لَيْسَ zwischen Subjekt und Prädikat.", row(undefined, s("هَذَا", "subject"), s(" لَيْسَ", "negation"), s(" بَيْتٌ", "predicate"))),
        frame(
          "Achte auf die Endung: Nach لَيْسَ wird aus بَيْتٌ das Wort بَيْتًا.",
          row("Das ist kein Haus.", s("هَذَا", "subject"), s(" لَيْسَ", "negation"), s(" بَيْتً", "predicate"), s("ا", "ending"))
        ),
        frame(
          "Danach sagt man, was es ist: لَا، هَذَا لَيْسَ بَيْتًا. هَذَا مَطْعَمٌ.",
          row("Das ist kein Haus.", s("هَذَا", "subject"), s(" لَيْسَ", "negation"), s(" بَيْتً", "predicate"), s("ا", "ending")),
          row("Das ist ein Restaurant.", s("هَذَا", "subject"), s(" مَطْعَمٌ", "predicate"))
        ),
      ],
    },
    {
      id: "conjugation",
      title: "لَيْسَ konjugieren",
      legend: { pronoun: "Pronomen", negation: "لَيْسَ / لَسْ", ending: "Endung", predicate: "Prädikat" },
      frames: [
        frame("Mit „er“ steht لَيْسَ in seiner Grundform.", row("Er ist kein Ägypter.", s("هُوَ", "pronoun"), s(" لَيْسَ", "negation"), s(" مِصْرِيًّا", "predicate"))),
        frame(
          "Mit „sie“ kommt die Endung ـتْ dazu, und das Prädikat wird weiblich.",
          row("Er ist kein Ägypter.", s("هُوَ", "pronoun"), s(" لَيْسَ", "negation"), s(" مِصْرِيًّا", "predicate")),
          row("Sie ist keine Ägypterin.", s("هِيَ", "pronoun"), s(" لَيْسَ", "negation"), s("تْ", "ending"), s(" مِصْرِيَّةً", "predicate"))
        ),
        frame(
          "Mit „ich“ wird aus لَيْسَ der Stamm لَسْ, dazu die Endung ـتُ: لَسْتُ.",
          row("Er ist kein Ägypter.", s("هُوَ", "pronoun"), s(" لَيْسَ", "negation"), s(" مِصْرِيًّا", "predicate")),
          row("Sie ist keine Ägypterin.", s("هِيَ", "pronoun"), s(" لَيْسَ", "negation"), s("تْ", "ending"), s(" مِصْرِيَّةً", "predicate")),
          row("Ich bin kein Ägypter.", s("أَنَا", "pronoun"), s(" لَسْ", "negation"), s("تُ", "ending"), s(" مِصْرِيًّا", "predicate"))
        ),
        frame(
          "Mit „wir“: لَسْ + ـنَا = لَسْنَا.",
          row("Sie ist keine Ägypterin.", s("هِيَ", "pronoun"), s(" لَيْسَ", "negation"), s("تْ", "ending"), s(" مِصْرِيَّةً", "predicate")),
          row("Ich bin kein Ägypter.", s("أَنَا", "pronoun"), s(" لَسْ", "negation"), s("تُ", "ending"), s(" مِصْرِيًّا", "predicate")),
          row("Wir sind keine Ägypter.", s("نَحْنُ", "pronoun"), s(" لَسْ", "negation"), s("نَا", "ending"), s(" مِصْرِيِّينَ", "predicate"))
        ),
        frame(
          "Mit „du“ (Mann): لَسْ + ـتَ = لَسْتَ.",
          row("Ich bin kein Ägypter.", s("أَنَا", "pronoun"), s(" لَسْ", "negation"), s("تُ", "ending"), s(" مِصْرِيًّا", "predicate")),
          row("Wir sind keine Ägypter.", s("نَحْنُ", "pronoun"), s(" لَسْ", "negation"), s("نَا", "ending"), s(" مِصْرِيِّينَ", "predicate")),
          row("Du bist kein Ägypter.", s("أَنْتَ", "pronoun"), s(" لَسْ", "negation"), s("تَ", "ending"), s(" مِصْرِيًّا", "predicate"))
        ),
        frame(
          "Mit „du“ (Frau): لَسْ + ـتِ = لَسْتِ – nur der letzte Vokal ist anders. Alle Formen stehen in den Tabellen unten.",
          row("Wir sind keine Ägypter.", s("نَحْنُ", "pronoun"), s(" لَسْ", "negation"), s("نَا", "ending"), s(" مِصْرِيِّينَ", "predicate")),
          row("Du bist kein Ägypter.", s("أَنْتَ", "pronoun"), s(" لَسْ", "negation"), s("تَ", "ending"), s(" مِصْرِيًّا", "predicate")),
          row("Du bist keine Ägypterin.", s("أَنْتِ", "pronoun"), s(" لَسْ", "negation"), s("تِ", "ending"), s(" مِصْرِيَّةً", "predicate"))
        ),
      ],
    },
  ],
};

// ------------------------------------------------------------------ p. 39 · القاعدة ٤
const DEM_1 = row("Das ist ein Ägypter.", s("هَذَا", "subject"), s(" مِصْرِيٌّ", "predicate"));
const DEM_2 = row("Das ist eine Ägypterin.", s("هَذِهِ", "subject"), s(" مِصْرِيَّ", "predicate"), s("ةٌ", "ending"));
const DEM_3 = row("Das sind zwei Ägypter.", s("هَذَانِ", "subject"), s(" مِصْرِيَّ", "predicate"), s("انِ", "ending"));
const DEM_4 = row("Das sind zwei Ägypterinnen.", s("هَاتَانِ", "subject"), s(" مِصْرِيَّتَ", "predicate"), s("انِ", "ending"));
const DEM_5 = row("Das sind Ägypter.", s("هَؤُلَاءِ", "subject"), s(" مِصْرِيُّ", "predicate"), s("ونَ", "ending"));
const DEM_6 = row("Das sind Ägypterinnen.", s("هَؤُلَاءِ", "subject"), s(" مِصْرِيَّ", "predicate"), s("اتٌ", "ending"));

export const ANIM_RULE_4: RuleAnimation = {
  scenes: [
    {
      id: "demonstratives",
      title: "Hinweiswörter für Menschen",
      legend: { subject: "Hinweiswort · اسْمُ الْإِشَارَةِ", predicate: "Prädikat", ending: "Endung" },
      frames: [
        frame("Für einen Mann (Singular): هَذَا.", DEM_1),
        frame("Für eine Frau: هَذِهِ – und das Prädikat bekommt die weibliche Endung ـةٌ.", DEM_1, DEM_2),
        frame("Für zwei Männer (Dual): هَذَانِ – das Prädikat endet auf ـانِ.", DEM_1, DEM_2, DEM_3),
        frame("Für zwei Frauen: هَاتَانِ – ebenfalls mit ـانِ.", DEM_2, DEM_3, DEM_4),
        frame("Für mehrere Männer (Plural): هَؤُلَاءِ, das Prädikat endet auf ـونَ.", DEM_3, DEM_4, DEM_5),
        frame("Für mehrere Frauen gilt dasselbe Wort هَؤُلَاءِ – nur die Endung ist ـاتٌ.", DEM_4, DEM_5, DEM_6),
      ],
    },
    {
      id: "things",
      title: "Für Dinge",
      legend: { subject: "Hinweiswort · اسْمُ الْإِشَارَةِ", predicate: "Prädikat", ending: "Endung" },
      frames: [
        frame("Für Dinge gilt dasselbe: maskulin هَذَا …", row("Das ist ein Stift.", s("هَذَا", "subject"), s(" قَلَمٌ", "predicate"))),
        frame(
          "… feminin هَذِهِ.",
          row("Das ist ein Stift.", s("هَذَا", "subject"), s(" قَلَمٌ", "predicate")),
          row("Das ist eine Tasche.", s("هَذِهِ", "subject"), s(" حَقِيبَةٌ", "predicate"))
        ),
        frame(
          "Zwei Dinge: هَذَانِ für maskulin, هَاتَانِ für feminin.",
          row("Das sind zwei Stifte.", s("هَذَانِ", "subject"), s(" قَلَمَ", "predicate"), s("انِ", "ending")),
          row("Das sind zwei Taschen.", s("هَاتَانِ", "subject"), s(" حَقِيبَتَ", "predicate"), s("انِ", "ending"))
        ),
      ],
    },
  ],
};

// ------------------------------------------------------------------ p. 43 · الملكية
export const ANIM_RULE_OWN: RuleAnimation = {
  scenes: [
    {
      id: "own",
      title: "Besitz mit عِنْدَ",
      legend: { preposition: "عِنْدَ / لِـ", pronoun: "Pronomen (Endung)", subject: "Besitzer", predicate: "Besitz" },
      frames: [
        frame("Um Besitz auszudrücken, nimmt man عِنْدَ (für Dinge). Dahinter kommt die Pronomen-Endung.", row("bei …", s("عِنْدَ", "preposition"))),
        frame("عِنْدَ + هُ → عِنْدَهُ: „er hat“.", row("er hat", s("عِنْدَ", "preposition"), s("هُ", "pronoun"))),
        frame(
          "عِنْدَ + هَا → عِنْدَهَا: „sie hat“.",
          row("er hat", s("عِنْدَ", "preposition"), s("هُ", "pronoun")),
          row("sie hat", s("عِنْدَ", "preposition"), s("هَا", "pronoun"))
        ),
        frame(
          "Bei „ich“ ändert sich auch der Vokal: عِنْدِي.",
          row("er hat", s("عِنْدَ", "preposition"), s("هُ", "pronoun")),
          row("sie hat", s("عِنْدَ", "preposition"), s("هَا", "pronoun")),
          row("ich habe", s("عِنْدِ", "preposition"), s("ي", "pronoun"))
        ),
        frame(
          "Und bei „wir“: عِنْدَنَا.",
          row("sie hat", s("عِنْدَ", "preposition"), s("هَا", "pronoun")),
          row("ich habe", s("عِنْدِ", "preposition"), s("ي", "pronoun")),
          row("wir haben", s("عِنْدَ", "preposition"), s("نَا", "pronoun"))
        ),
      ],
    },
    {
      id: "own-li",
      title: "Besitz mit لِـ",
      legend: { preposition: "عِنْدَ / لِـ", pronoun: "Pronomen (Endung)", subject: "Besitzer", predicate: "Besitz" },
      frames: [
        frame("Für Personen nimmt man لِـ: لَ + هُ → لَهُ.", row("er hat", s("لَ", "preposition"), s("هُ", "pronoun"))),
        frame(
          "Bei „ich“: لِي.",
          row("er hat", s("لَ", "preposition"), s("هُ", "pronoun")),
          row("ich habe", s("لِ", "preposition"), s("ي", "pronoun"))
        ),
        frame(
          "Bei „wir“: لَنَا.",
          row("er hat", s("لَ", "preposition"), s("هُ", "pronoun")),
          row("ich habe", s("لِ", "preposition"), s("ي", "pronoun")),
          row("wir haben", s("لَ", "preposition"), s("نَا", "pronoun"))
        ),
        frame(
          "Im ganzen Satz: der Besitzer, dann عِنْدَهُ (oder لَهُ), dann das, was er hat.",
          row("Doktor Samir hat ein Auto.", s("الدُّكْتُور سَمِير", "subject"), s(" عِنْدَ", "preposition"), s("هُ", "pronoun"), s(" سَيَّارَةٌ", "predicate"))
        ),
      ],
    },
  ],
};

// ------------------------------------------------------------------ p. 44 · نفي الملكية
export const ANIM_RULE_OWN_NEG: RuleAnimation = {
  scenes: [
    {
      id: "own-neg",
      title: "Besitz verneinen",
      legend: { negation: "لَيْسَ = nicht", preposition: "عِنْدَ / لِـ", pronoun: "Pronomen (Endung)", predicate: "Besitz" },
      frames: [
        frame("Ausgangspunkt: ein Satz mit عِنْدَ.", row("Ich habe ein Auto.", s("عِنْدِ", "preposition"), s("ي", "pronoun"), s(" سَيَّارَةٌ", "predicate"))),
        frame(
          "Zum Verneinen setzt man لَيْسَ davor. Der Rest bleibt, wie er ist.",
          row("Ich habe kein Auto.", s("لَيْسَ ", "negation"), s("عِنْدِ", "preposition"), s("ي", "pronoun"), s(" سَيَّارَةٌ", "predicate"))
        ),
        frame(
          "Mit لِـ geht es genauso. Erst der bejahte Satz …",
          row("Ich habe kein Auto.", s("لَيْسَ ", "negation"), s("عِنْدِ", "preposition"), s("ي", "pronoun"), s(" سَيَّارَةٌ", "predicate")),
          row("Ich habe Freunde.", s("لِ", "preposition"), s("ي", "pronoun"), s(" أَصْدِقَاءُ", "predicate"))
        ),
        frame(
          "… dann mit لَيْسَ davor: لَيْسَ لِي أَصْدِقَاءُ.",
          row("Ich habe kein Auto.", s("لَيْسَ ", "negation"), s("عِنْدِ", "preposition"), s("ي", "pronoun"), s(" سَيَّارَةٌ", "predicate")),
          row("Ich habe keine Freunde.", s("لَيْسَ ", "negation"), s("لِ", "preposition"), s("ي", "pronoun"), s(" أَصْدِقَاءُ", "predicate"))
        ),
      ],
    },
  ],
};
