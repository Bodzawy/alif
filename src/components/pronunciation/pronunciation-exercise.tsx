"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";

import { ListenButton } from "@/components/audio/listen-button";
import type { PronunciationExercise as Exercise } from "@/data/types";
import type { StudentFeedback } from "@/lib/pronunciation/client";
import { GERMAN_CUES } from "@/lib/pronunciation/cues";
import { speakLocal } from "@/lib/tts/player";
import { cn } from "@/lib/utils";

import { FeedbackPanel } from "./feedback-panel";
import { RecordButton } from "./record-button";
import { usePronunciationExercise } from "./use-pronunciation-exercise";
import { useT } from "@/i18n/use-locale";

const STATUS: Record<string, string> = {
  recording: "Ich höre zu … sprich jetzt und tippe dann auf Stopp.",
  processing: "Deine Aussprache wird bewertet …",
};

export function PronunciationExercise({
  exercise,
  locked,
  onBusyChange,
  onResult,
  className,
  simpleFeedback,
}: {
  exercise: Exercise;
  /** Another exercise is recording/processing – this one must wait. */
  locked?: boolean;
  onBusyChange?: (busy: boolean) => void;
  onResult?: (feedback: StudentFeedback) => void;
  className?: string;
  /** Learner view without accuracy and rule details (see FeedbackPanel). */
  simpleFeedback?: boolean;
}) {
  const { phase, feedback, error, diagnosis, start, stop } = usePronunciationExercise({
    target: exercise.target,
    onResult: (result) => {
      onResult?.(result);
      // Spoken cue after each evaluation, in the learner's language.
      speakLocal(result.passed ? GERMAN_CUES.super : GERMAN_CUES.retry).catch(() => undefined);
    },
  });

  const t = useT();
  const busy = phase === "recording" || phase === "processing";
  useEffect(() => {
    onBusyChange?.(busy);
  }, [busy, onBusyChange]);

  const testId = `exercise-${exercise.id}`;

  return (
    <div className={cn("flex flex-col gap-3", className)} data-testid={testId} data-phase={phase}>
      <div className="grid grid-cols-2 gap-2">
        <ListenButton text={exercise.modelText} voice={exercise.voice} line={exercise.line} disabled={busy} testId={`${testId}-listen`} />
        <RecordButton phase={phase} onStart={start} onStop={stop} disabled={locked} testId={`${testId}-record`} />
      </div>

      <p aria-live="polite" className="min-h-5 text-center text-sm text-muted-foreground" data-testid={`${testId}-status`}>
        {STATUS[phase] ? t(STATUS[phase]) : locked ? t("Warte, bis die andere Aufnahme fertig ist.") : ""}
      </p>

      {phase === "error" && error && (
        <div role="alert" data-testid={`${testId}-error`} className="flex animate-fade-in items-start gap-2 rounded-2xl border border-destructive/25 bg-destructive-soft p-3 text-left text-sm text-destructive">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <span>{t(error)}</span>
        </div>
      )}
      {/* TEMPORARY (diagnosis.ts): why it was not evaluated, in Arabic. */}
      {phase === "error" && diagnosis && (
        <p lang="ar" dir="rtl" data-testid={`${testId}-diagnosis`} className="animate-fade-in rounded-2xl border border-warning/30 bg-warning-soft px-3 py-2 text-right text-base leading-relaxed">
          {diagnosis}
        </p>
      )}

      {phase === "result" && feedback && (
        <FeedbackPanel feedback={feedback} onRetry={start} retryDisabled={locked} testId={`${testId}-feedback`} simple={simpleFeedback} />
      )}
    </div>
  );
}
