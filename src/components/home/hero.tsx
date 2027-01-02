import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { HomeHeader } from "./home-header";
import { VideoDialog } from "./video-dialog";
import { HeroLetters, StarMark } from "./ornament";
import { T } from "@/i18n/use-locale";

// The hero: header, headline and the two actions on the left; the arch scene
// (public/images/home/hero-arch.svg) on the right. The text and buttons are
// real elements; the picture is decoration on wide screens and a framed
// picture under the text on phones.
export function Hero({ startHref, video }: { startHref: string; video: { src: string; poster: string; title: string } }) {
  return (
    <section className="relative overflow-hidden bg-brand-cream home-hero" aria-labelledby="hero-heading" data-testid="hero">
      {/* Photographic Cairo scene: the left side is intentionally light behind the copy.
          In Arabic (right to left) the text stands on the right: the scene moves to the left, mirrored,
          so its light wall and its fade (the mask turns with it) are again behind the text. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative local photo, sized to avoid layout shift */}
      <img
        src="/images/home/hero-cairo.png"
        alt=""
        aria-hidden
        width={960}
        height={640}
        fetchPriority="high"
        className="pointer-events-none absolute right-0 top-0 hidden h-full w-auto max-w-none select-none lg:block home-hero-art rtl:left-0 rtl:right-auto rtl:-scale-x-100"
        data-testid="hero-art"
      />
      <HomeHeader />

      <div className="relative z-10 mx-auto max-w-[92rem] px-4 pb-6 pt-6 sm:px-8 sm:pb-8 lg:px-12 lg:pb-24 lg:pt-10 home-hero-inner">
        <div className="max-w-2xl">
          <p className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.32em] text-brand-navy/60 sm:text-sm">
            <StarMark className="h-3.5 w-3.5 text-brand-gold sm:h-4 sm:w-4" />
            <T>Dein Weg zur arabischen Sprache</T>
          </p>
          <h1 id="hero-heading" className="mt-5 text-[2.75rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-brand-navy sm:text-6xl lg:text-[4.15rem]">
            <T>Arabisch lernen</T>
            {/* Its own line (a block, not <br> + inline-block): in Arabic a line that starts with a box and
                no letter was laid out left to right and «مع ألف.» stood at the wrong side. */}
            <span className="relative block w-fit text-brand-emerald">
              <T>mit Arabisan.</T>
              {/* A gold brush stroke under the name. */}
              <svg aria-hidden viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-brand-gold sm:-bottom-3 sm:h-4">
                <path d="M4 14 C 70 4, 150 2, 296 9" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-brand-navy/70 sm:text-[1.2rem] sm:leading-snug">
            <T>Ein klarer, strukturierter Lernweg – von den ersten Buchstaben bis zur sicheren Kommunikation.</T>
          </p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row">
            <Link
              href={startHref}
              data-testid="cta-start"
              className="inline-flex h-12 items-center justify-center gap-3 rounded-2xl bg-brand-emerald px-7 text-base font-semibold text-white shadow-[0_12px_24px_-10px_hsl(var(--brand-emerald-dark)/0.8)] transition hover:-translate-y-0.5 hover:bg-brand-emerald-dark hover:shadow-[0_18px_30px_-12px_hsl(var(--brand-emerald-dark)/0.85)] focus-ring motion-reduce:hover:translate-y-0"
            >
              <T>Jetzt starten</T> <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
            <VideoDialog {...video} />
          </div>
        </div>

      {/* Phones and tablets: the scene as a picture under the text. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative local photo */}
      <img src="/images/home/hero-cairo.png" alt="" aria-hidden width={1536} height={1024} className="mt-10 aspect-[5/4] w-full rounded-b-[2rem] rounded-t-[10rem] border-4 border-white object-cover object-[72%_50%] shadow-lift sm:aspect-[3/2] sm:rounded-t-[16rem] lg:hidden" loading="lazy" />
      {/* Last child: .home-hero-inner > div:first-child is the text column. */}
      <HeroLetters />
      </div>
    </section>
  );
}
