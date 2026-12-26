"use client";

import { AlertCircle, CheckCircle2, RotateCcw, Sparkles } from "lucide-react";

import type { StudentFeedback } from "@/lib/pronunciation/client";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n/use-locale";

import { IqraHeard } from "./iqra-heard";
import { useDebug } from "./use-debug";

const toneStyles = {
  success: { box: "border-success/30 bg-success-soft", text: "text-success", bar: "bg-success" },
  retry: { box: "border-warning/30 bg-warning-soft", text: "text-warning", bar: "bg-warning" },
  neutral: { box: "border-border bg-muted", text: "text-foreground", bar: "bg-muted-foreground" },
} as const;

export function FeedbackPanel({
  feedback,
  onRetry,
  retryDisabled,
  testId,
  simple,
}: {
  feedback: StudentFeedback;
  onRetry: () => void;
  retryDisabled?: boolean;
  testId?: string;
  /** Learner view (A1): only a short headline and tip – no accuracy, no rule or service message. */
  simple?: boolean;
}) {
  const debug = useDebug();
  const t = useT();
  const style = toneStyles[feedback.tone];
  const headline = simple && feedback.passed ? `${t("Ausgezeichnet!")} 👏` : t(feedback.headline);
  const tip = simple
    ? feedback.passed
      ? null
      : feedback.analysisUnavailable
        ? t("Deine Aussprache konnte gerade nicht bewertet werden. Versuch es gleich noch einmal.")
        : t(feedback.tip)
    : t(feedback.tip);
  const Icon = feedback.tone === "success" ? CheckCircle2 : feedback.tone === "retry" ? Sparkles : AlertCircle;

  return (
    <div
      data-testid={testId}
      data-tone={feedback.tone}
      data-passed={feedback.passed}
      className={cn("animate-fade-in rounded-2xl border p-4 text-left", style.box)}
    >
      <div className="flex items-start gap-3">
        <Icon className={cn("mt-0.5 h-6 w-6 shrink-0", style.text)} aria-hidden />
        <div className="min-w-0 flex-1">
          <p
            lang={simple && feedback.passed ? "ar" : undefined}
            className={cn("text-base font-bold", simple && feedback.passed && "font-arabic text-xl", style.text)}
            data-testid={testId ? `${testId}-headline` : undefined}
          >
            {headline}
          </p>
          {tip && <p className="mt-1 text-sm text-foreground/80">{tip}</p>}
        </div>
      </div>

      {/* TEMPORARY (diagnosis.ts): why it was not accepted, in Arabic, also in the learner view. */}
      {!feedback.passed && feedback.diagnosis && (
        <p lang="ar" dir="rtl" className="mt-3 rounded-xl bg-card/70 px-3 py-2 text-right text-base leading-relaxed" data-testid={testId ? `${testId}-diagnosis` : undefined}>
          {feedback.diagnosis}
        </p>
      )}

      {!simple && feedback.ruleMessage && (
        <p lang="ar" dir="rtl" className="mt-3 rounded-xl bg-card/70 px-3 py-2 text-right text-lg leading-relaxed" data-testid={testId ? `${testId}-message` : undefined}>
          {feedback.ruleMessage}
        </p>
      )}

      {/* A single sound is not judged by Azure's score (sound-models.ts): no score bar. */}
      {!simple && feedback.accuracy !== null && feedback.soundModel === undefined && (
        <div className="mt-3">
          <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
            <span>{t("Genauigkeit")}</span>
            <span className={cn("text-sm font-bold", style.text)}>{feedback.accuracy} %</span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-card" role="presentation">
            <div className={cn("h-full rounded-full transition-all", style.bar)} style={{ width: `${Math.max(4, Math.min(100, feedback.accuracy))}%` }} />
          </div>
        </div>
      )}

      {debug && <IqraHeard feedback={feedback} className="mt-3" testId={testId ? `${testId}-iqra` : undefined} />}

      {!feedback.passed && (
        <button
          type="button"
          onClick={onRetry}
          disabled={retryDisabled}
          data-testid={testId ? `${testId}-retry` : undefined}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-card px-3 py-2 text-sm font-semibold shadow-sm transition hover:bg-muted focus-ring disabled:opacity-50"
        >
          <RotateCcw className="h-4 w-4" aria-hidden />
          {t("Nochmal versuchen")}
        </button>
      )}
    </div>
  );
}
