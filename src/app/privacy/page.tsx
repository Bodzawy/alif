import type { Metadata } from "next";

import { T } from "@/i18n/use-locale";

export const metadata: Metadata = { title: "Datenschutz · Arabisan" };

const h2 = "mt-8 text-xl font-bold";

export default function PrivacyPage() {
  return (
    <div className="container max-w-3xl py-10 sm:py-16" data-testid="privacy">
      <h1 className="text-3xl font-bold">
        <T>Datenschutzerklärung</T>
      </h1>
      <p className="mt-2 rounded-2xl bg-warning-soft px-4 py-3 text-sm text-warning">
        Hinweis für den Betreiber: Bitte ergänze unter „Verantwortlicher“ Name, Anschrift und E-Mail-Adresse und lass den Text vor dem Start rechtlich prüfen.
      </p>

      <h2 className={h2}>
        <T>Verantwortlicher</T>
      </h2>
      <p className="mt-2">[Name des Betreibers, Anschrift, E-Mail-Adresse – bitte ergänzen]</p>

      <h2 className={h2}>
        <T>Welche Daten wir speichern</T>
      </h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        <li><T>Bei der Registrierung: Name, E-Mail-Adresse, Passwort (nur verschlüsselt gespeichert), Telefonnummer, Alter, Geschlecht und Land.</T></li>
        <li><T>Beim Lernen: wo du stehst, welche Übungen du gemacht hast, deine Punktzahl, die Anzahl der Versuche und der Zeitpunkt.</T></li>
        <li><T>Technisch: Zeitpunkt deiner Anmeldungen und letzten Besuche sowie eine Sitzungskennung (Cookie), damit du angemeldet bleibst.</T></li>
      </ul>

      <h2 className={h2}>
        <T>Wofür wir sie verwenden</T>
      </h2>
      <p className="mt-2"><T>Um dein Konto zu führen, deinen Lernfortschritt zu speichern und dir deine Ergebnisse zu zeigen. Die Lehrenden von Arabisan sehen deine Angaben und deinen Lernfortschritt, um dich zu begleiten und das Angebot zu verbessern.</T></p>

      <h2 className={h2}>
        <T>Aufnahmen deiner Stimme</T>
      </h2>
      <p className="mt-2"><T>Wenn du eine Sprechübung machst, wird deine Aufnahme zur Bewertung an unseren Dienstleister für Spracherkennung (Microsoft Azure Speech) gesendet und nicht in deinem Konto gespeichert.</T></p>

      <h2 className={h2}>
        <T>Dienstleister</T>
      </h2>
      <p className="mt-2"><T>E-Mails (Bestätigung, Passwort zurücksetzen) versenden wir über Resend. Dabei wird deine E-Mail-Adresse verarbeitet. Die Daten deines Kontos liegen auf unserem eigenen Server.</T></p>

      <h2 className={h2}>
        <T>Deine Rechte</T>
      </h2>
      <p className="mt-2"><T>Du kannst jederzeit Auskunft über deine Daten, ihre Berichtigung oder Löschung verlangen und deine Einwilligung widerrufen. Schreibe dazu an die oben genannte Adresse. Du kannst dich außerdem bei einer Datenschutzbehörde beschweren.</T></p>

      <h2 className={h2}>
        <T>Speicherdauer</T>
      </h2>
      <p className="mt-2"><T>Wir speichern deine Daten, solange dein Konto besteht. Wenn du dein Konto löschen lässt, werden sie gelöscht.</T></p>
    </div>
  );
}
