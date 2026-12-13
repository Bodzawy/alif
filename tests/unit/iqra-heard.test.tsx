import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { IqraHeard } from "@/components/pronunciation/iqra-heard";
import { toStudentFeedback, type StudentFeedback } from "@/lib/pronunciation/client";
import { iqraToArabic } from "@/lib/pronunciation/iqra-letters";
import type { PronunciationResponse } from "@/lib/pronunciation/types";

describe("iqraToArabic", () => {
  it("writes letters with their harakat and a sukun where no vowel follows", () => {
    expect(iqraToArabic("q A d ii m".split(" "))).toBe("قَدِيمْ");
    expect(iqraToArabic("q A d ii m u n".split(" "))).toBe("قَدِيمُنْ");
    expect(iqraToArabic("H I S AA n".split(" "))).toBe("حِصَانْ");
  });

  it("puts a word-initial hamza on its alif and shows a vowel without a letter on a tatweel", () => {
    expect(iqraToArabic("< u s r a t u n".split(" "))).toBe("أُسْرَتُنْ");
    expect(iqraToArabic("< i b r a".split(" "))).toBe("إِبْرَ");
    expect(iqraToArabic("u s r a".split(" "))).toBe("ـُسْرَ");
  });

  it("writes a doubled token with a shadda and keeps the special letters", () => {
    expect(iqraToArabic("< a ll a y m uu n".split(" "))).toBe("أَلَّيْمُونْ");
    expect(iqraToArabic("m u * l i m".split(" "))).toBe("مُذْلِمْ");
    expect(iqraToArabic("^ a $ E".split(" "))).toBe("ثَشْعْ");
  });

  it("keeps an unknown token as it is", () => {
    expect(iqraToArabic(["b", "a", "?"])).toBe("بَ ?");
  });
});

function response(iqra: PronunciationResponse["details"]["iqra"], phonemes: string[], accuracy = 90, rule = "excellent"): PronunciationResponse {
  return {
    target: "قديم",
    recognized: "قديم",
    passed: rule === "excellent",
    failureReason: null,
    scores: { accuracy, pronunciation: accuracy, fluency: 100, completeness: 100 },
    feedback: { rule, message: "" },
    details: { azure: { recognized: "قديم", accuracy }, iqra },
    conditionEvaluation: { target: "قديم", azureAccuracy: accuracy, azureRecognized: "قديم", iqraPhonemes: phonemes, matchedRule: rule, message: "", conditions: [] },
    discrimination: { targetScore: null, firstSoundScore: null, closestAlternative: null, alternativeScore: null, margin: null },
    words: [],
  };
}

describe("what IQRA heard under the result", () => {
  it("carries IQRA's tokens, null when IQRA was not asked", () => {
    expect(toStudentFeedback(response({ phonemes: ["q", "A", "d", "ii", "m"] }, ["q", "A", "d", "ii", "m"])).iqraHeard).toEqual(["q", "A", "d", "ii", "m"]);
    expect(toStudentFeedback(response(null, [], 52, "needs_improvement")).iqraHeard).toBeNull();
    expect(toStudentFeedback(response({ phonemes: [] }, [], 90, "no_matching_rule")).iqraHeard).toEqual([]);
  });

  it("shows the letters, Azure's score and the raw tokens", () => {
    render(<IqraHeard feedback={toStudentFeedback(response({ phonemes: ["q", "A", "d", "ii", "m"] }, ["q", "A", "d", "ii", "m"], 100, "said_without_tanwin"))} />);
    expect(screen.getByTestId("iqra-heard-letters")).toHaveTextContent("قَدِيمْ");
    expect(screen.getByTestId("iqra-heard")).toHaveTextContent("درجة Azure: 100");
    expect(screen.getByTestId("iqra-heard-tokens")).toHaveTextContent("q A d ii m");
  });

  it("names the word and the verdict where the box is not next to its word (guided mode)", () => {
    const { rerender } = render(<IqraHeard feedback={toStudentFeedback(response({ phonemes: ["q", "A", "d", "ii", "m", "u", "n"] }, ["q", "A", "d", "ii", "m", "u", "n"]))} word="قَدِيمٌ" />);
    expect(screen.getByTestId("iqra-heard-word")).toHaveTextContent("آخر محاولة: قَدِيمٌ ✅");
    expect(screen.getByTestId("iqra-heard-letters")).toHaveTextContent("قَدِيمُنْ");
    rerender(<IqraHeard feedback={toStudentFeedback(response({ phonemes: ["q", "A", "d", "ii", "m"] }, ["q", "A", "d", "ii", "m"], 100, "said_without_tanwin"))} word="قَدِيمٌ" />);
    expect(screen.getByTestId("iqra-heard-word")).toHaveTextContent("❌");
  });

  it("says why there are no letters", () => {
    const { rerender } = render(<IqraHeard feedback={toStudentFeedback(response(null, [], 52, "needs_improvement"))} />);
    expect(screen.getByTestId("iqra-heard")).toHaveTextContent("لم يُسأل إقرأ");
    rerender(<IqraHeard feedback={toStudentFeedback(response(null, [], 90, "no_matching_rule"))} />);
    expect(screen.getByTestId("iqra-heard")).toHaveTextContent("إقرأ لم يردّ هذه المرة");
    rerender(<IqraHeard feedback={toStudentFeedback(response({ phonemes: [] }, [], 90, "said_wrong_sound"))} />);
    expect(screen.getByTestId("iqra-heard")).toHaveTextContent("إقرأ لم يسمع أي حرف");
  });

  it("says for an Advanced word with a Tanwin whether the Tanwin model heard its n", () => {
    const withTanwin = (tanwin: PronunciationResponse["details"]["tanwin"]) => {
      const r = response({ phonemes: ["q", "A", "d", "ii", "m"] }, ["q", "A", "d", "ii", "m"]);
      return toStudentFeedback({ ...r, details: { ...r.details, tanwin } });
    };
    expect(withTanwin({ phones: ["q", "a", "d", "i", "m", "u", "n"], heard: true }).tanwinModel).toEqual({ phones: ["q", "a", "d", "i", "m", "u", "n"], heard: true });
    expect(toStudentFeedback(response({ phonemes: ["b", "aa"] }, ["b", "aa"]))).not.toHaveProperty("tanwinModel");

    const { rerender } = render(<IqraHeard feedback={withTanwin({ phones: ["q", "a", "d", "i", "m", "u", "n"], heard: true })} />);
    expect(screen.getByTestId("iqra-heard-tanwin")).toHaveTextContent("التنوين (النموذج الثاني): سمع النون ✅");
    expect(screen.getByTestId("iqra-heard-tanwin-phones")).toHaveTextContent("tanwin: q a d i m u n");
    rerender(<IqraHeard feedback={withTanwin({ phones: ["q", "a", "d", "i", "m"], heard: false })} />);
    expect(screen.getByTestId("iqra-heard-tanwin")).toHaveTextContent("لم يسمع النون ❌");
    rerender(<IqraHeard feedback={withTanwin(null)} />);
    expect(screen.getByTestId("iqra-heard-tanwin")).toHaveTextContent("لم يردّ هذه المرة، فلم يُحكم على التنوين.");
    expect(screen.queryByTestId("iqra-heard-tanwin-phones")).toBeNull();
    rerender(<IqraHeard feedback={toStudentFeedback(response({ phonemes: ["b", "aa"] }, ["b", "aa"]))} />);
    expect(screen.queryByTestId("iqra-heard-tanwin")).toBeNull();
  });

  it("shows nothing for an answer without service data", () => {
    const feedback: StudentFeedback = { passed: false, tone: "neutral", headline: "", tip: "", ruleMessage: "", rule: "unclear_audio", accuracy: null, analysisUnavailable: false };
    render(<IqraHeard feedback={feedback} />);
    expect(screen.queryByTestId("iqra-heard")).toBeNull();
  });
});
