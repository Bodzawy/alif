import type { LearningLevel } from "@/components/home/learning-path";
import { A1_LEVEL } from "@/data/a1";
import { A2_LEVEL } from "@/data/a2";
import { A2_VISIBLE } from "@/lib/features";
import { A0_LEVEL, WORDS_LEVEL } from "@/data/curriculum";

export const LEARNING_LEVELS: LearningLevel[] = [
  {
    code: "A0",
    title: "Buchstaben",
    description: "Lerne alle 28 arabischen Buchstaben sicher auszusprechen.",
    footer: `${WORDS_LEVEL.lessons.length} Lektionen`,
    href: `/${A0_LEVEL.slug}`,
    tone: { card: "bg-brand-emerald/10", badge: "bg-brand-emerald", footer: "text-brand-navy" },
  },
  {
    code: "A1",
    title: "Erste Wörter",
    description: "Lerne wichtige Wörter und einfache Ausdrücke aus dem Alltag.",
    footer: "100 Stunden",
    href: `/${A1_LEVEL.slug}`,
    tone: { card: "bg-[hsl(var(--lv-a1-card))]", badge: "bg-[hsl(var(--lv-a1))]", footer: "text-[hsl(var(--lv-a1-text))]" },
  },
  { code: "A2", title: "Einfache Sätze", description: "Bilde erste Sätze und führe einfache Gespräche.", footer: "100 Stunden", href: A2_VISIBLE ? `/${A2_LEVEL.slug}` : undefined, tone: { card: "bg-[#fdf4dd]", badge: "bg-[#f2b02c] text-brand-navy", footer: "text-brand-navy/70" } },
  { code: "B1", title: "Alltag & Gespräche", description: "Verstehe und nutze Arabisch in alltäglichen Situationen.", footer: "100 Stunden", tone: { card: "bg-[#fde9df]", badge: "bg-[#e8622a]", footer: "text-brand-navy/70" } },
  { code: "B2", title: "Vertiefung", description: "Erweitere deinen Wortschatz und drücke dich klarer aus.", footer: "100 Stunden", tone: { card: "bg-[#fce6ea]", badge: "bg-[#dc4457]", footer: "text-brand-navy/70" } },
  { code: "C1", title: "Fortgeschritten", description: "Verstehe komplexe Texte und diskutiere verschiedene Themen.", footer: "100 Stunden", tone: { card: "bg-[#f0eafb]", badge: "bg-[#8b55d6]", footer: "text-brand-navy/70" } },
  { code: "C2", title: "Meisterschaft", description: "Erreiche ein sehr hohes Sprachniveau und kommuniziere frei.", footer: "100 Stunden", tone: { card: "bg-[#ebe8fb]", badge: "bg-[#6248cf]", footer: "text-brand-navy/70" } },
];
