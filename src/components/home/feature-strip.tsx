import { BookOpen, Headphones, Mic, Star } from "lucide-react";
import { T } from "@/i18n/use-locale";

import { OrnamentBand } from "./ornament";

// What Alif offers: four warm cards, each in its own colour (from the theme
// variables, so the blue and the rose theme both work).
const FEATURES = [
  { icon: Headphones, title: "Hören", text: "Authentische Aussprache", card: "border-brand-emerald", bubble: "bg-brand-emerald" },
  { icon: Mic, title: "Nachsprechen", text: "Direktes Feedback", card: "border-brand-gold", bubble: "bg-brand-gold" },
  { icon: BookOpen, title: "Schritt für Schritt", text: "Klarer und strukturierter Aufbau", card: "border-success", bubble: "bg-success" },
  { icon: Star, title: "Für jedes Alter", text: "Kinder, Jugendliche und Erwachsene", card: "border-[hsl(var(--lv-a1))]", bubble: "bg-[hsl(var(--lv-a1))]" },
] as const;

export function FeatureStrip() {
  return (
    <section aria-label="Was Arabisan bietet" className="mx-auto max-w-[92rem] px-4 pb-10 pt-10 sm:px-8 lg:px-12 home-feature-strip">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5" data-testid="feature-strip">
        {FEATURES.map(({ icon: Icon, title, text, card, bubble }) => (
          <li key={title} className={`reveal group flex items-center gap-4 rounded-3xl border-b-4 bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-[0_16px_30px_-18px_rgb(20_33_61/0.35)] motion-reduce:hover:translate-y-0 ${card}`}>
            <span aria-hidden className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm transition group-hover:rotate-[-6deg] group-hover:scale-105 ${bubble}`}>
              <Icon className="h-7 w-7 stroke-[1.8]" />
            </span>
            <div>
              <h3 className="font-semibold text-brand-navy"><T>{title}</T></h3>
              <p className="text-[0.95rem] text-brand-navy/65"><T>{text}</T></p>
            </div>
          </li>
        ))}
      </ul>
      <OrnamentBand className="mt-12" />
    </section>
  );
}
