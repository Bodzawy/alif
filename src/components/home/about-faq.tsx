import { BrandName } from "@/components/ui/logo";
import { ChevronDown } from "lucide-react";
import { T } from "@/i18n/use-locale";

import { OrnamentBand, StarMark } from "./ornament";

// "Über Arabisan" and "Häufige Fragen" – what the header links to. Only facts
// about the app as it is today.

export function AboutAlif({ letters, wordLessons }: { letters: number; wordLessons: number }) {
  return (
    <section id="ueber-alif" aria-labelledby="ueber-heading" className="scroll-mt-6 bg-brand-ivory">
      <div className="mx-auto grid max-w-[92rem] items-center gap-10 px-4 py-16 sm:px-8 lg:grid-cols-[auto_1fr] lg:gap-16 lg:px-12">
        {/* An arch (a door, a window) with a star lattice, the letter Alif and "learn Arabic". */}
        <div className="reveal relative mx-auto h-72 w-56 overflow-hidden rounded-b-3xl rounded-t-[7rem] bg-gradient-to-b from-brand-emerald to-brand-emerald-dark text-white shadow-lift lg:h-[22rem] lg:w-[17rem] lg:rounded-t-[8.5rem]">
          <div aria-hidden className="pattern-stars absolute inset-0 opacity-[0.16]" />
          <div aria-hidden className="absolute inset-2.5 rounded-b-[1.2rem] rounded-t-[calc(7rem_-_10px)] border-2 border-brand-gold/70 lg:rounded-t-[calc(8.5rem_-_10px)]" />
          <div className="relative flex h-full flex-col items-center justify-center pt-6">
            <span aria-hidden lang="ar" className="font-arabic text-[8.5rem] leading-none drop-shadow-[0_6px_14px_rgb(0_0_0/0.25)] lg:text-[10rem]">أ</span>
            <BrandName className="mt-1 text-2xl lg:text-3xl" />
            <p lang="ar" dir="rtl" className="mt-2 font-arabic text-2xl text-brand-gold-soft lg:text-[1.7rem]">تَعَلَّمِ العَرَبِيَّة</p>
          </div>
        </div>
        <div className="reveal">
          <p className="flex items-center gap-2 text-sm font-medium uppercase tracking-[0.28em] text-brand-gold">
            <StarMark className="h-3.5 w-3.5" />
            <T>Über Arabisan</T>
          </p>
          <h2 id="ueber-heading" className="mt-3 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl"><T>Arabisch – Buchstabe für Buchstabe</T></h2>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-brand-navy/80">
            <p>
              <T params={{ letters, lessons: wordLessons }}>{"Arabisan bringt Deutschsprachigen Arabisch bei. Du beginnst mit den {letters} Buchstaben und den ersten Wörtern ({lessons} Lektionen in A0) und gehst dann mit A1 weiter – mit Lauten, Formen, Schreiben und ersten Gesprächen."}</T>
            </p>
            <p><T>Du hörst jedes Wort, sprichst es nach und bekommst sofort eine Rückmeldung zu deiner Aussprache – direkt im Browser, ohne App.</T></p>
          </div>
        </div>
      </div>
    </section>
  );
}

const FAQ = [
  { q: "Brauche ich ein Konto?", a: "Ja, ein kostenloses Konto. Damit speichert Arabisan deinen Fortschritt und deine Ergebnisse. Die ersten beiden Buchstaben sind kostenlos, weitere Stufen schaltest du gegen eine einmalige Zahlung frei." },
  { q: "Wie bekomme ich Feedback zu meiner Aussprache?", a: "Du sprichst ins Mikrofon. Arabisan prüft die Aufnahme und sagt dir sofort, ob es richtig klang und worauf du achten solltest." },
  { q: "Für wen ist Arabisan?", a: "Für alle, die Deutsch sprechen und Arabisch von Anfang an lernen möchten – Kinder, Jugendliche und Erwachsene." },
  { q: "Welche Stufen gibt es schon?", a: "A0 (Buchstaben und erste Wörter) und A1 (Lektionen). Die weiteren Stufen sind in Arbeit." },
  { q: "Brauche ich eine App?", a: "Nein. Arabisan läuft im Browser auf Handy, Tablet und Computer. Für das Nachsprechen braucht dein Gerät ein Mikrofon." },
] as const;

export function Faq() {
  return (
    <section id="fragen" aria-labelledby="fragen-heading" className="scroll-mt-6 bg-brand-cream">
      <OrnamentBand className="-translate-y-1/2" />
      <div className="mx-auto max-w-4xl px-4 pb-16 pt-10 sm:px-8">
        <h2 id="fragen-heading" className="flex items-center justify-center gap-3 text-center text-3xl font-bold tracking-tight text-brand-navy">
          <StarMark className="h-5 w-5 text-brand-gold" />
          <T>Häufige Fragen</T>
          <StarMark className="h-5 w-5 text-brand-gold" />
        </h2>
        <div className="mt-8 space-y-3" data-testid="faq">
          {FAQ.map(({ q, a }) => (
            <details key={q} className="reveal group rounded-2xl border border-brand-navy/10 bg-white px-5 py-4 transition hover:border-brand-emerald/30 hover:shadow-[0_10px_24px_-16px_rgb(20_33_61/0.3)] open:border-brand-emerald/30 open:bg-brand-emerald/[0.04]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg font-semibold text-brand-navy focus-ring [&::-webkit-details-marker]:hidden">
                <T>{q}</T>
                <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-emerald/10 text-brand-emerald transition group-open:rotate-180 group-open:bg-brand-emerald group-open:text-white">
                  <ChevronDown className="h-5 w-5" />
                </span>
              </summary>
              <p className="mt-2 text-brand-navy/75"><T>{a}</T></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
