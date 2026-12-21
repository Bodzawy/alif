import "server-only";

import { A1_LEVEL, a1Entries, a1StepHref, a1StepKey } from "@/data/a1";
import { A2_LEVEL, a2Entries, a2StepHref, a2StepKey } from "@/data/a2";
import { A2_VISIBLE } from "@/lib/features";
import type { A1Step } from "@/data/types";

// What the server knows about an exercise page ("step") from its progress key, e.g. "a1/lesson-1/ba/step-2":
// where it is, what it is called, and how many items it has (so a score can be a percentage).

export type StepInfo = { key: string; level: "a1" | "a2"; href: string; unitNumber: number; unitTitle: string; lessonLabel: string; stepTitle: string; total?: number };

type Counted = { items?: unknown[]; words?: unknown[]; groups?: Array<{ items?: unknown[]; words?: unknown[] }> };

/** The number of items of a step whose progress is one entry per item; undefined when that does not apply. */
export function itemCount(step: A1Step): number | undefined {
  const s = step as unknown as Counted;
  if (Array.isArray(s.items)) return s.items.length;
  if (Array.isArray(s.words)) return s.words.length;
  if (Array.isArray(s.groups) && step.kind !== "sound-words") {
    const n = s.groups.reduce((sum, g) => sum + (g.items?.length ?? g.words?.length ?? 0), 0);
    return n > 0 ? n : undefined;
  }
  return undefined;
}

let steps: StepInfo[] | undefined;

export function allSteps(): StepInfo[] {
  if (steps) return steps;
  steps = [
    ...a1Entries().flatMap(({ unit, lesson }) =>
      lesson.steps.map((step) => ({ key: a1StepKey(unit, lesson, step.slug), level: "a1" as const, href: a1StepHref(unit, lesson, step.slug), unitNumber: unit.number, unitTitle: unit.titleGerman, lessonLabel: lesson.labelGerman, stepTitle: step.title, total: itemCount(step) }))
    ),
    ...a2Entries().flatMap(({ unit, lesson }) =>
      lesson.steps.map((step) => ({ key: a2StepKey(unit, lesson, step.slug), level: "a2" as const, href: a2StepHref(unit, lesson, step.slug), unitNumber: unit.number, unitTitle: unit.titleGerman, lessonLabel: lesson.labelGerman, stepTitle: step.title, total: itemCount(step) }))
    ),
  ];
  return steps;
}

let byKey: Map<string, StepInfo> | undefined;

export function stepInfo(key: string): StepInfo | undefined {
  byKey ??= new Map(allSteps().map((step) => [step.key, step]));
  return byKey.get(key);
}

const ALL_LEVELS = [
  { id: "a0", name: "A0", title: "Buchstaben" },
  { id: "a1", name: A1_LEVEL.code, title: A1_LEVEL.title },
  { id: "a2", name: A2_LEVEL.code, title: A2_LEVEL.title },
] as const;

/** The levels shown in the profile and the administration (A2 only while it is visible). */
export const LEVELS = ALL_LEVELS.filter((level) => level.id !== "a2" || A2_VISIBLE);

export type LessonInfo = { key: string; level: "a1" | "a2"; unitNumber: number; unitTitle: string; lessonLabel: string; steps: StepInfo[] };

let lessons: Map<string, LessonInfo> | undefined;

/** The lessons (entries) of A1 / A2, each with its exercise pages; the lesson key is the step key without its last part. */
export function allLessons(): Map<string, LessonInfo> {
  if (lessons) return lessons;
  lessons = new Map();
  for (const step of allSteps()) {
    const key = step.key.slice(0, step.key.lastIndexOf("/"));
    const lesson = lessons.get(key) ?? { key, level: step.level, unitNumber: step.unitNumber, unitTitle: step.unitTitle, lessonLabel: step.lessonLabel, steps: [] };
    lesson.steps.push(step);
    lessons.set(key, lesson);
  }
  return lessons;
}

export const lessonKeyOf = (stepKey: string) => stepKey.slice(0, stepKey.lastIndexOf("/"));

export function lessonsInLevel(level: string): number {
  return [...allLessons().values()].filter((lesson) => lesson.level === level).length;
}

/** How many exercise pages each level has (A0's lessons have no steps: counted by what was started). */
export function stepsInLevel(level: string): number {
  return allSteps().filter((step) => step.level === level).length;
}
