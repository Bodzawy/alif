import Link from "next/link";
import { Lock } from "lucide-react";

import { buttonClasses } from "@/components/ui/button";
import { PLANS, formatPrice, type PaidLevel } from "@/lib/billing";
import { T } from "@/i18n/use-locale";

/** Shown instead of a lesson the learner has not unlocked. */
export function Locked({ level, letter = false }: { level: PaidLevel; letter?: boolean }) {
  const plan = PLANS[level];
  return (
    <div className="container flex justify-center py-12 sm:py-20" data-testid="locked">
      <div className="w-full max-w-xl rounded-[2rem] border bg-card p-8 text-center shadow-sm">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft text-primary">
          <Lock className="h-8 w-8" aria-hidden />
        </span>
        <h1 className="mt-5 text-2xl font-bold">
          <T>Dieser Inhalt ist noch nicht freigeschaltet.</T>
        </h1>
        <p className="mt-2 text-muted-foreground">
          <T params={{ level: plan.name, price: formatPrice(plan.cents) }}>{"Schalte die Stufe {level} frei – {price} für zwei Monate Zugang."}</T>
        </p>
        {letter && (
          <p className="mt-2 text-sm text-muted-foreground">
            <T>Die Buchstaben Alif und Ba sind kostenlos.</T>
          </p>
        )}
        <Link href="/preise" className={`${buttonClasses({ size: "lg" })} mt-6`} data-testid="to-prices">
          <T>Zu den Preisen</T>
        </Link>
      </div>
    </div>
  );
}
