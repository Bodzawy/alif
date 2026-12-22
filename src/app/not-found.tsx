import Link from "next/link";

import { buttonClasses } from "@/components/ui/button";
import { T } from "@/i18n/use-locale";

export default function NotFound() {
  return (
    <div className="container flex max-w-xl flex-col items-center py-20 text-center">
      <span lang="ar" className="font-arabic text-8xl font-bold text-primary/30">؟</span>
      <h1 className="mt-4 text-2xl font-bold"><T>Diese Seite gibt es nicht.</T></h1>
      <p className="mt-2 text-muted-foreground"><T>Vielleicht hat sich ein Buchstabe vertippt. Zurück zum Lernweg?</T></p>
      <Link href="/" className={buttonClasses({ size: "lg", className: "mt-6" })}>
        <T>Zur Startseite</T>
      </Link>
    </div>
  );
}
