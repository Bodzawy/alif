"use client";

import Link from "next/link";
import { ArrowRight, Clock, Lock } from "lucide-react";

import type { Lesson } from "@/data/types";
import { cn } from "@/lib/utils";
import { tone } from "@/lib/tones";

import { LessonStatus } from "./lesson-status";
import { useLessonProgress } from "./use-lesson-progress";
import { useLessonUnlocked } from "./use-lesson-unlocked";
import { T } from "@/i18n/use-locale";

/** One lesson in a level's list: opens the lesson (or its intro), or shows it locked. */
export function LessonCard({
  levelSlug,
  lesson,
  href,
  total,
  previousLessonSlug,
}: {
  levelSlug: string;
  lesson: Pick<Lesson, "slug" | "number" | "title" | "subtitle" | "minutes" | "letter">;
  href: string;
  total: number;
  previousLessonSlug?: string;
}) {
  const { unlocked } = useLessonUnlocked(levelSlug, previousLessonSlug);
  const completed = Boolean(useLessonProgress(levelSlug, lesson.slug).progress.completedAt);

  const content = (
    <>
      <span
        lang="ar"
        aria-hidden
        className={cn(
          // The lesson's letter in an arch (a door, a window), each lesson in its own colour.
          "flex h-24 w-20 shrink-0 items-center justify-center rounded-b-2xl rounded-t-[2.5rem] pt-5 font-arabic text-[2.6rem] font-bold leading-none sm:h-28 sm:w-24 sm:rounded-t-[3rem] sm:pt-6 sm:text-5xl",
          unlocked ? cn("text-white shadow-[0_10px_22px_-12px_rgb(0_0_0/0.45)]", tone(lesson.number - 1).solid) : "bg-muted text-muted-foreground/60"
        )}
      >
        {lesson.letter.glyph}
      </span>
      <span className="min-w-0 flex-1">
        <span className={cn("text-sm font-semibold", unlocked ? "text-primary" : "text-muted-foreground")}><T params={{ n: lesson.number }}>{"Lektion {n}"}</T></span>
        <span className="block text-lg font-bold sm:text-xl"><T>{lesson.title}</T></span>
        <span className="mt-1 hidden text-sm text-muted-foreground sm:block"><T>{lesson.subtitle}</T></span>
        <span className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          {unlocked ? (
            <LessonStatus levelSlug={levelSlug} lessonSlug={lesson.slug} total={total} />
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
              <Lock className="h-3.5 w-3.5" aria-hidden /> <T>Gesperrt</T>
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden /> <T params={{ n: lesson.minutes }}>{"ca. {n} Min."}</T>
          </span>
        </span>
      </span>
      {unlocked ? (
        <ArrowRight className="h-6 w-6 shrink-0 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" aria-hidden />
      ) : (
        <Lock className="h-5 w-5 shrink-0 text-muted-foreground/60" aria-hidden />
      )}
    </>
  );

  const className = "group flex items-center gap-4 rounded-3xl border bg-card p-4 shadow-card transition sm:gap-6 sm:p-5";

  if (!unlocked) {
    return (
      <div
        aria-disabled
        data-testid={`lesson-link-${lesson.slug}`}
        data-locked="true"
        className={cn(className, "cursor-not-allowed opacity-70 shadow-none")}
      >
        {content}
      </div>
    );
  }

  return (
    <Link href={href} data-testid={`lesson-link-${lesson.slug}`} data-progress={completed ? "done" : undefined} className={cn(className, "hover:-translate-y-0.5 hover:shadow-lift focus-ring", completed && "border-success/40 bg-success-soft/50")}>
      {content}
    </Link>
  );
}
