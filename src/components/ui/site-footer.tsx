import Link from "next/link";

import { T } from "@/i18n/use-locale";

export function SiteFooter() {
  return (
    <footer className="border-t py-8 text-sm text-muted-foreground">
      <div className="container flex flex-col items-center justify-between gap-2 sm:flex-row">
        <p>
          <span className="font-semibold text-foreground"><T>Arabisan</T></span> · <T>Arabisch lernen, Buchstabe für Buchstabe</T>
          {" · "}
          <Link href="/privacy" className="underline-offset-2 hover:underline">
            <T>Datenschutz</T>
          </Link>
          {" · "}
          <Link href="/agb" className="underline-offset-2 hover:underline">
            <T>Bedingungen</T>
          </Link>
        </p>
        <p lang="ar" dir="rtl" className="text-base">
          تَعَلَّمِ العَرَبِيَّة
        </p>
      </div>
    </footer>
  );
}
