import type { Metadata } from "next";

import { ACCESS_MONTHS, PLANS, formatPrice } from "@/lib/billing";

export const metadata: Metadata = { title: "Bedingungen · Arabisan" };

const h2 = "mt-8 text-xl font-bold";

// Draft of the terms of sale (German is the binding language). Must be checked by a lawyer before the paid levels start.
export default function TermsPage() {
  return (
    <div className="container max-w-3xl py-10 sm:py-16" data-testid="terms">
      <h1 className="text-3xl font-bold">Bedingungen für den Zugang zu Arabisan</h1>
      <p className="mt-2 rounded-2xl bg-warning-soft px-4 py-3 text-sm text-warning">
        Entwurf: Bitte vor dem Start der kostenpflichtigen Stufen von einer Rechtsanwältin oder einem Rechtsanwalt prüfen lassen und die Angaben zum Anbieter ergänzen.
      </p>

      <h2 className={h2}>Anbieter</h2>
      <p className="mt-2">[Name des Betreibers, Anschrift, E-Mail-Adresse, ggf. Umsatzsteuer-ID – bitte ergänzen]</p>

      <h2 className={h2}>Leistung</h2>
      <p className="mt-2">
        Arabisan bietet Online-Kurse für Arabisch an. Ein Konto ist kostenlos. Kostenlos nutzbar sind die Buchstaben Alif und Ba mit einer begrenzten Zahl von Sprachbewertungen. Weitere Inhalte schaltest du stufenweise frei.
      </p>

      <h2 className={h2}>Preise und Laufzeit</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        {Object.values(PLANS).map((plan) => (
          <li key={plan.name}>
            Stufe {plan.name} ({plan.title}): {formatPrice(plan.cents)} einschließlich Mehrwertsteuer, einmalige Zahlung, Zugang für {ACCESS_MONTHS} Monate ab Zahlung.
          </li>
        ))}
      </ul>
      <p className="mt-2">Der Zugang endet nach Ablauf der Laufzeit automatisch, ohne dass du kündigen musst. Du kannst die Stufe erneut freischalten; die Laufzeit verlängert sich dann um weitere {ACCESS_MONTHS} Monate. Dein Lernfortschritt bleibt gespeichert.</p>

      <h2 className={h2}>Zahlung</h2>
      <p className="mt-2">Die Zahlung erfolgt über den Zahlungsdienstleister Stripe (u. a. Karte, SEPA-Lastschrift, PayPal). Deine Zahlungsdaten erhalten wir nicht. Der Zugang wird nach erfolgreicher Zahlung automatisch freigeschaltet.</p>

      <h2 className={h2}>Widerrufsrecht</h2>
      <p className="mt-2">Du hast bei digitalen Inhalten ein Widerrufsrecht von 14 Tagen. Es erlischt, wenn wir mit der Ausführung begonnen haben, nachdem du ausdrücklich zugestimmt und bestätigt hast, dass du dadurch dein Widerrufsrecht verlierst – das bestätigst du vor der Zahlung.</p>

      <h2 className={h2}>Urheberrecht und Nutzungsrechte</h2>
      <p className="mt-2">
        Alle Inhalte von Arabisan – Texte, Aufnahmen und Tonaufnahmen, Videos, Bilder, Übungen und die Gestaltung – sind urheberrechtlich geschützt. Du erhältst ein einfaches, nicht übertragbares Recht, sie für dein eigenes Lernen im Rahmen deines Zugangs zu nutzen.
      </p>
      <p className="mt-2">
        Nicht erlaubt sind: Inhalte herunterzuladen, mitzuschneiden, automatisiert abzurufen („Scraping“), zu kopieren, weiterzugeben, zu verkaufen oder in anderen Angeboten, Apps oder KI-Trainingsdaten zu verwenden. Bei einem Verstoß behalten wir uns vor, das Konto zu sperren und rechtliche Schritte einzuleiten.
      </p>

      <h2 className={h2}>Fairer Gebrauch</h2>
      <p className="mt-2">Die Sprachbewertung ist pro Tag begrenzt, um Missbrauch zu verhindern. Das Konto ist nur für dich bestimmt und darf nicht weitergegeben werden.</p>
    </div>
  );
}
