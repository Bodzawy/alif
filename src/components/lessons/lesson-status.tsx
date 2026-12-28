"use client";

import { Circle, PlayCircle } from "lucide-react";

import { DoneBadge } from "@/components/progress/progress-ui";

import { useLessonProgress } from "./use-lesson-progress";
import { T } from "@/i18n/use-locale";

export function LessonStatus({ levelSlug, lessonSlug, total }: { levelSlug: string; lessonSlug: string; total: number }) {
  const { progress } = useLessonProgress(levelSlug, lessonSlug);
  const passed = progress.passed.length;

  if (progress.completedAt) {
    // A finished lesson: the gold seal, as in every list of lessons.
    return <DoneBadge />;
  }
  if (passed > 0) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent-foreground">
        <PlayCircle className="h-3.5 w-3.5" aria-hidden /> {Math.min(passed, total)} / {total}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
      <Circle className="h-3.5 w-3.5" aria-hidden /> <T>Neu</T>
    </span>
  );
}
