"use client";

import { ListenButton } from "@/components/a1/listen-button";
import { TMixed, useLocale, useT } from "@/i18n/use-locale";
import { repeatsBookLine } from "@/lib/arabic/instruction-duplicate";

/**
 * The instruction in the learner's language; left out when it only repeats the Arabic line above it.
 * `listen`: a button that reads it aloud, for a child who cannot read it yet (the grammar rules).
 */
export function InstructionTranslation({ german, arabic, listen = false }: { german: string; arabic?: string; listen?: boolean }) {
  const t = useT();
  const locale = useLocale();
  const text = t(german);
  if (arabic && text === arabic) return null;
  // One voice reads one language: a German (English …) sentence with Arabic words in it gets no button.
  const speakable = locale === "ar" || !/[\u0600-\u06FF]/.test(text);
  return (
    <div className="mt-3 flex items-center justify-center gap-3">
      <p className="font-semibold" data-testid="step-instruction-german">
        <TMixed text={german} />
      </p>
      {listen && speakable && <ListenButton text={german} local compact label={t("Anhören")} testId="step-instruction-listen" className="shrink-0" />}
    </div>
  );
}

/** The book's Arabic line; left out when the translation below it says the same exercise in Arabic. */
export function BookLine({ german, arabic, children }: { german: string; arabic: string; children: React.ReactNode }) {
  const t = useT();
  return repeatsBookLine(arabic, t(german)) ? null : <>{children}</>;
}
