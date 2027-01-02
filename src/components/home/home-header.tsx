import Link from "next/link";
import { Globe, Menu, X } from "lucide-react";

import { AccountMenu } from "@/components/auth/account-menu";
import { LanguageSwitch } from "@/components/locale/language-switch";
import { TrackSwitch } from "@/components/track/track-switch";
import { cn } from "@/lib/utils";
import { BrandName } from "@/components/ui/logo";
import { T } from "@/i18n/use-locale";

// The homepage header, over the hero: logo and tagline, the page's sections,
// the programme, the language and "Anmelden". The menus are <details>
// (no JavaScript); the programme and language switches are client components.

export const HOME_NAV = [
  { href: "/", label: "Startseite", active: true },
  { href: "/#ueber-alif", label: "Über Arabisan" },
  { href: "/#lernweg", label: "Lernweg" },
  { href: "/#fragen", label: "Häufige Fragen" },
] as const;

export function HomeLogo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-3 rounded-2xl focus-ring", className)} aria-label="Arabisan – Startseite" data-testid="home-logo">
      <span className="flex shrink-0 flex-col items-center gap-0.5">
        <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-emerald pt-1.5 font-arabic text-2xl font-bold leading-none text-white shadow-[0_6px_16px_-6px_hsl(var(--brand-emerald-dark)/0.6)] sm:h-12 sm:w-12 sm:text-[1.75rem]">
          أ
        </span>
        <BrandName className="text-sm text-brand-navy sm:text-base" />
      </span>
      <span className="text-xs leading-tight text-brand-navy/70 sm:text-[0.82rem]"><T>Arabisch lernen. Für jedes Alter.</T></span>
    </Link>
  );
}

export function HomeHeader() {
  return (
    <header className="relative z-30" data-testid="home-header">
      <div className="mx-auto flex max-w-[92rem] items-center justify-between gap-4 px-4 py-4 sm:px-8 lg:px-12">
        <HomeLogo />

        <nav aria-label="Hauptnavigation" className="hidden items-center gap-8 lg:flex">
          {HOME_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={"active" in item ? "page" : undefined}
              className={cn(
                "relative rounded-md py-2 text-[0.98rem] font-medium text-brand-navy transition hover:text-brand-emerald focus-ring",
                "active" in item && "text-brand-emerald after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand-emerald"
              )}
            >
              <T>{item.label}</T>
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <TrackSwitch className="h-11" />
          <LanguageSwitch className="h-11" />
          <AccountMenu home />
        </div>

        {/* Phones and tablets: one menu with the same links and options. */}
        <details className="group relative lg:hidden" data-testid="mobile-menu">
          <summary className="flex h-12 w-12 cursor-pointer list-none items-center justify-center rounded-full border border-brand-navy/10 bg-white text-brand-navy shadow-sm focus-ring [&::-webkit-details-marker]:hidden" aria-label="Menü öffnen">
            <Menu className="h-5 w-5 group-open:hidden" aria-hidden />
            <X className="hidden h-5 w-5 group-open:block" aria-hidden />
          </summary>
          <div className="absolute right-0 top-[calc(100%+0.5rem)] z-40 w-[min(20rem,calc(100vw-2rem))] rounded-3xl border border-brand-gold/25 bg-brand-ivory p-3 shadow-[0_24px_48px_-16px_rgb(20_33_61/0.35)]">
            <nav aria-label="Hauptnavigation (mobil)" className="flex flex-col">
              {HOME_NAV.map((item) => (
                <Link key={item.href} href={item.href} className={cn("rounded-2xl px-4 py-3 font-medium text-brand-navy hover:bg-brand-emerald/10 focus-ring", "active" in item && "text-brand-emerald")}>
                  <T>{item.label}</T>
                </Link>
              ))}
            </nav>
            <div className="mt-2 border-t border-brand-gold/20 px-4 pt-3 text-sm text-brand-navy/70">
              <p className="mb-3 flex items-center justify-between gap-2 font-medium text-brand-navy">
                <T>Programm</T> <TrackSwitch />
              </p>
              <p className="flex items-center justify-between gap-2 font-medium text-brand-navy">
                <Globe className="h-4 w-4" aria-hidden /> <LanguageSwitch />
              </p>
              <div className="mt-3"><AccountMenu home className="w-full [&>a]:w-full [&>a]:justify-center" /></div>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
