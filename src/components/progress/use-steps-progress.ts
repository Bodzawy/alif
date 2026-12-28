"use client";

import { useSyncExternalStore } from "react";

import { getLessonProgress, subscribeProgress } from "@/lib/progress";

// How far a learner got in a group of exercises, read from the browser's progress (src/lib/progress.ts,
// per programme, synced with the account). A "part" is a list of progress keys: the steps of an A1/A2
// entry (alif, ba, …), or a single A0 word lesson. A part is done when every key has `completedAt` –
// the same ticks the learner sees in the list of exercises.

export type ProgressStatus = "new" | "started" | "done";

export type PartsProgress = {
  /** False on the server and during hydration: everything counts as new. */
  hydrated: boolean;
  parts: Array<{ done: number; total: number; status: ProgressStatus }>;
  partsDone: number;
  stepsDone: number;
  stepsTotal: number;
  status: ProgressStatus;
};

// One character per key: 2 completed, 1 begun (something passed or skipped), 0 untouched; parts split by "|".
function snapshot(parts: string[][]): string {
  return parts
    .map((keys) =>
      keys
        .map((key) => {
          const p = getLessonProgress(key);
          if (p.completedAt) return "2";
          return p.passed.length > 0 || (p.skipped?.length ?? 0) > 0 ? "1" : "0";
        })
        .join("")
    )
    .join("|");
}

function statusOf(chars: string): ProgressStatus {
  if (chars.length > 0 && !/[01]/.test(chars)) return "done";
  return /[12]/.test(chars) ? "started" : "new";
}

export function useStepsProgress(parts: string[][]): PartsProgress {
  const snap = useSyncExternalStore(subscribeProgress, () => snapshot(parts), () => "");
  const hydrated = snap !== "" || parts.every((keys) => keys.length === 0);
  const chunks = hydrated ? snap.split("|") : parts.map((keys) => "0".repeat(keys.length));
  const partList = chunks.map((chars) => ({ done: chars.split("").filter((c) => c === "2").length, total: chars.length, status: statusOf(chars) }));
  const all = chunks.join("");
  return {
    hydrated,
    parts: partList,
    partsDone: partList.filter((p) => p.status === "done").length,
    stepsDone: partList.reduce((sum, p) => sum + p.done, 0),
    stepsTotal: all.length,
    status: statusOf(all),
  };
}
