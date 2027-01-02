"use client";

import type { StudentFeedback } from "@/lib/pronunciation/client";
import { iqraToArabic } from "@/lib/pronunciation/iqra-letters";
import { modelTokens } from "@/lib/pronunciation/sound-phones";
import { cn } from "@/lib/utils";

/**
 * Under every result, for everyone while Alif is being built: what IQRA heard (Arabic letters with
 * harakat, and its raw tokens) and Azure's score – so the team sees where a rejection comes from.
 * For an Advanced word with a Tanwin also whether the second (Tanwin) model heard its n; for a single
 * sound (أَ, بُ …) what the second model heard – with IQRA it decides, Azure's score does not count.
 * Nothing when the answer has no service data (e.g. Azure heard no speech).
 */
export function IqraHeard({
  feedback,
  word,
  className,
  testId = "iqra-heard",
}: {
  feedback: StudentFeedback;
  /** Where the box is not next to its word (guided mode): the word said, and whether it passed. */
  word?: string;
  className?: string;
  testId?: string;
}) {
  if (feedback.iqraHeard === undefined) return null;
  const tokens = feedback.iqraHeard;
  return (
    <div lang="ar" dir="rtl" data-testid={testId} className={cn("rounded-xl border border-dashed border-border bg-card/70 px-3 py-2 text-right text-sm", className)}>
      {word && (
        <p className="text-muted-foreground" data-testid={`${testId}-word`}>
          آخر محاولة: <span className="font-arabic font-semibold text-foreground">{word}</span> {feedback.passed ? "✅" : "❌"}
        </p>
      )}
      {tokens && tokens.length > 0 ? (
        <p>
          <span className="text-muted-foreground">إقرأ سمع: </span>
          <span className="font-arabic text-lg font-semibold" data-testid={`${testId}-letters`}>
            {iqraToArabic(tokens)}
          </span>
        </p>
      ) : (
        <p className="text-muted-foreground">
          {tokens ? "إقرأ لم يسمع أي حرف." : feedback.analysisUnavailable ? "إقرأ لم يردّ هذه المرة." : "لم يُسأل إقرأ: Azure رفض التسجيل أولاً."}
        </p>
      )}
      {feedback.tanwinModel !== undefined && (
        <p data-testid={`${testId}-tanwin`}>
          <span className="text-muted-foreground">التنوين (النموذج الثاني): </span>
          {feedback.tanwinModel === null ? (
            <span className="text-muted-foreground">لم يردّ هذه المرة، فلم يُحكم على التنوين.</span>
          ) : feedback.tanwinModel.heard ? (
            <span className="font-semibold">سمع النون ✅</span>
          ) : (
            <span className="font-semibold">لم يسمع النون ❌</span>
          )}
        </p>
      )}
      {feedback.soundModel !== undefined && (
        <p data-testid={`${testId}-sound-model`}>
          <span className="text-muted-foreground">النموذج الثاني سمع: </span>
          {feedback.soundModel === null ? (
            <span className="text-muted-foreground">لم يردّ هذه المرة، فحكم إقرأ وحده.</span>
          ) : feedback.soundModel.phones.length > 0 ? (
            <span className="font-arabic text-lg font-semibold">{iqraToArabic(modelTokens(feedback.soundModel.phones))}</span>
          ) : (
            <span className="text-muted-foreground">لا شيء.</span>
          )}
        </p>
      )}
      {feedback.accuracy !== null && (
        <p className="text-muted-foreground">
          درجة Azure: {feedback.accuracy}
          {feedback.soundModel !== undefined && " (لا تُحسب في الأصوات المفردة)"}
        </p>
      )}
      {tokens && tokens.length > 0 && (
        <p dir="ltr" className="text-left font-mono text-xs text-muted-foreground" data-testid={`${testId}-tokens`}>
          {tokens.join(" ")}
        </p>
      )}
      {feedback.soundModel && feedback.soundModel.phones.length > 0 && (
        <p dir="ltr" className="text-left font-mono text-xs text-muted-foreground" data-testid={`${testId}-sound-model-phones`}>
          model: {feedback.soundModel.phones.join(" ")}
        </p>
      )}
      {feedback.tanwinModel && feedback.tanwinModel.phones.length > 0 && (
        <p dir="ltr" className="text-left font-mono text-xs text-muted-foreground" data-testid={`${testId}-tanwin-phones`}>
          tanwin: {feedback.tanwinModel.phones.join(" ")}
        </p>
      )}
    </div>
  );
}
