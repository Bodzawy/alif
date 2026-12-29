"use client";

import { TMixed, useT } from "@/i18n/use-locale";
import { repeatsBookLine } from "@/lib/arabic/instruction-duplicate";

/** The instruction in the learner's language; left out when it only repeats the Arabic line above it. */
export function InstructionTranslation({ german, arabic }: { german: string; arabic?: string }) {
  const t = useT();
  if (arabic && t(german) === arabic) return null;
  return (
    <p className="mt-3 font-semibold" data-testid="step-instruction-german">
      <TMixed text={german} />
    </p>
  );
}

/** The book's Arabic line; left out when the translation below it says the same exercise in Arabic. */
export function BookLine({ german, arabic, children }: { german: string; arabic: string; children: React.ReactNode }) {
  const t = useT();
  return repeatsBookLine(arabic, t(german)) ? null : <>{children}</>;
}
