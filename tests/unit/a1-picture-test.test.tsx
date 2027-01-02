import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/tts/player", () => ({ speakArabic: vi.fn(async () => undefined), speechUrl: vi.fn(), localSpeechUrl: vi.fn(), speakLocal: vi.fn(), stopSpeaking: vi.fn() }));

import { LOCK_AFTER_TEST, TestGate } from "@/components/a1/picture-test/test-gate";
import { PictureTestStep } from "@/components/a1/picture-test/picture-test-step";
import { a1Entries, getA1Lesson } from "@/data/a1";
import { getLessonProgress, markExercisePassed, markLessonCompleted } from "@/lib/progress";

const tests = a1Entries().flatMap(({ lesson }) => lesson.steps.flatMap((step) => (step.kind === "picture-test" ? [{ lesson, items: step.items }] : [])));
const items = getA1Lesson("lesson-1", "ba")!.steps.flatMap((step) => (step.kind === "picture-test" ? step.items : []));
const KEY = "a1/lesson-1/ba/test";
const WORDS = "a1/lesson-1/ba/step-1";

const page = () => render(<PictureTestStep items={items} progressKey={KEY} wordsKey={WORDS} wordsHref="/a1/lesson-1/ba/step-1" />);
const sayAll = () => items.forEach((item) => markExercisePassed(WORDS, item.id));

/** Takes the whole test; the first `wrong` questions are answered wrong. */
function take(wrong: number) {
  fireEvent.click(screen.getByTestId("picture-test-start"));
  for (let n = 0; n < items.length; n++) {
    const src = screen.getByTestId("picture-test-image").getAttribute("src");
    const item = items.find((i) => i.image === src)!;
    const options = screen.getAllByTestId("picture-option");
    fireEvent.click(options.find((o) => (o.textContent === item.arabic) === (n >= wrong))!);
    fireEvent.click(screen.getByTestId("picture-test-next"));
  }
}

describe("picture test after the words of a letter", () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(cleanup);

  it("one per letter, right after the words, with three different words per picture", () => {
    expect(tests).toHaveLength(28);
    for (const { lesson, items } of tests) {
      expect(lesson.steps[1]!.kind, lesson.slug).toBe("picture-test");
      expect(items.length, lesson.slug).toBe(lesson.slug === "ya" ? 7 : 9);
      for (const item of items) {
        expect(new Set(item.options).size, item.id).toBe(3);
        expect(item.options, item.id).toContain(item.arabic);
        // No picture may carry the word it asks for.
        expect(readFileSync(`public${item.image}`, "utf8"), item.id).not.toContain(`>${item.arabic.replace(/[ًٌٍ]$/, "")}<`);
      }
    }
  });

  it("is locked until the words were said", () => {
    page();
    expect(screen.getByTestId("picture-test-locked")).toBeTruthy();
    expect(screen.queryByTestId("picture-test-start")).toBeNull();
  });

  it("with a wrong answer: the score, back to the words, not done", () => {
    sayAll();
    page();
    take(2);
    expect(screen.getByTestId("picture-test-score").textContent).toBe("7 / 9");
    expect(screen.getByTestId("picture-test-repeat").getAttribute("href")).toBe("/a1/lesson-1/ba/step-1?repeat=1");
    expect(getLessonProgress(KEY).completedAt).toBeUndefined();
  });

  it("with every answer right: done", () => {
    sayAll();
    page();
    take(0);
    expect(screen.getByTestId("picture-test-score").textContent).toBe("9 / 9");
    expect(screen.queryByTestId("picture-test-repeat")).toBeNull();
    expect(getLessonProgress(KEY).completedAt).toBeDefined();
  });

  it.runIf(!LOCK_AFTER_TEST)("with the lock switched off the next exercises are open", () => {
    render(
      <TestGate testKey={KEY} testHref="/a1/lesson-1/ba/test">
        <p>exercise</p>
      </TestGate>
    );
    expect(screen.getByText("exercise")).toBeTruthy();
  });

  it.runIf(LOCK_AFTER_TEST)("keeps the next exercises closed until it is passed", () => {
    render(
      <TestGate testKey={KEY} testHref="/a1/lesson-1/ba/test">
        <p>exercise</p>
      </TestGate>
    );
    expect(screen.queryByText("exercise")).toBeNull();
    expect(screen.getByTestId("test-gate-link").getAttribute("href")).toBe("/a1/lesson-1/ba/test");
    act(() => markLessonCompleted(KEY));
    expect(screen.getByText("exercise")).toBeTruthy();
  });
});
