"use client";

import { useEffect, useReducer, useRef } from "react";

import type { Utterance } from "@/lib/audio/guided-mic";
import { sleep } from "@/lib/audio/narrate";
import type { SpeechVoice } from "@/lib/tts/player";

import type { Verdict } from "./evaluate";

// Guided mode of A1 · Schritt 2: the blocks run one after another by
// themselves. One stage at a time; each stage's effect starts its work and
// cancels it in its cleanup (next stage, pause, unmount).
//
//   focus ─▶ play ─▶ listen ─▶ check ─▶ right ("Super!") ─▶ (next block) focus …
//                      │          └──▶ wrong / no answer ─▶ play again (no limit: until it is right)
//                      └── no speech in 5 s = no answer (no evaluation call)
//   after the last block: one extra round for the "needs practice" blocks, then finished.
//   the microphone stops while listening (a call, another app, the lock screen) ─▶ fallback (the
//   buttons and a note) – before, the page kept "listening" for ever and the sound simply stopped.
//
// The child's own controls (A1 "Wörter", see guided-sound-words.tsx):
//   skip     – after two wrong answers on the block: marked "needs practice", next block
//   previous – the block before the active one (in the page's order), asked again
//   forward  – the block after the active one (in the page's order), at any time; the active
//              block is marked "needs practice" unless it was passed
//   restart  – every block from the first one, without any marks
//   repeat   – one answered block again ("Wiederholen" on its card), only that block is asked and
//              evaluated. During a run the flow then goes on where it was; before the start or after
//              the end it goes back there (`solo`), the other blocks are not asked.
//
// Start on a step passed before (every block "done"): a review round over all blocks – they play
// again and are asked as usual, and the saved marks stay (nothing is reset, unlike restart). Before,
// such a start jumped straight to "finished": no sound, and the child thought the audio was broken.

/** `voice` / `line`: the speaker's voice and recording of the model audio (as in "Anhören"). */
export type GuidedBlock = { id: string; text: string; target: string; voice?: SpeechVoice; line?: string };
export type BlockMark = "done" | "practice";
export type Stage = "idle" | "focus" | "play" | "listen" | "check" | "right" | "paused" | "finished" | "fallback";

export const GUIDED_TIMING = {
  /** Blur fades, the block grows. */
  focusMs: 150,
  /** Pause between the end of the model audio and the start of recording (the speaker must not be recorded). */
  afterPlayMs: 0,
  /** The green tint is shown before the next block. */
  rightMs: 700,
  /** Wrong / no answer attempts per block and round. */
  //maxAttempts: 3,
  /** Evaluation errors in a row before falling back to the buttons. */
  maxErrors: 2,
  /** Wrong answers on one block before the child may skip it. */
  skipAfterFailures: 2,
} as const;

export type GuidedState = {
  stage: Stage;
  /** All blocks in the page's order (for "previous" and "restart"). */
  order: string[];
  /** Blocks still to do in this round; the active one is queue[0]. */
  queue: string[];
  round: 1 | 2;
  attempts: number;
  /** Wrong answers on the active block (silence and service errors do not count); reset on every block change. */
  failures: number;
  /** The next attempt replays after a wrong answer ("Noch einmal"). */
  retry: boolean;
  marks: Record<string, BlockMark>;
  /** Blocks marked "needs practice" in round 1 (for round 2). */
  practice: string[];
  errors: number;
  /** Bumped whenever a stage must run again. */
  run: number;
  /** Why the flow fell back to the buttons: the evaluation kept failing, or the microphone stopped. */
  fallbackReason: FallbackReason | null;
  /** One block is repeated outside a run: the stage to return to afterwards. */
  solo: "idle" | "finished" | null;
};

export type FallbackReason = "service" | "microphone";

type Action =
  | { type: "start"; order: string[]; marks: Record<string, BlockMark> }
  | { type: "advance" }
  | { type: "heard"; silence: boolean }
  | { type: "verdict"; verdict: Exclude<Verdict, "aborted"> }
  | { type: "next" }
  | { type: "pause" }
  | { type: "resume" }
  | { type: "replay" }
  | { type: "fallback" }
  | { type: "micLost" }
  | { type: "skip" }
  | { type: "previous" }
  | { type: "forward" }
  | { type: "restart" }
  | { type: "repeat"; id: string; order: string[]; marks: Record<string, BlockMark> };

export const initialGuidedState: GuidedState = { stage: "idle", order: [], queue: [], round: 1, attempts: 0, failures: 0, retry: false, marks: {}, practice: [], errors: 0, run: 0, fallbackReason: null, solo: null };

/** Stages in which a block is being worked on (the child's controls act only then). */
const WORKING: Stage[] = ["focus", "play", "listen", "check", "right", "paused"];

/** The skip button is offered: the active block was answered wrong often enough and is not finished yet. */
export function canSkip(s: GuidedState): boolean {
  return s.failures >= GUIDED_TIMING.skipAfterFailures && ["focus", "play", "listen", "check"].includes(s.stage);
}

/** The block before the active one, or null on the first block. */
export function previousBlock(s: GuidedState): string | null {
  const index = s.order.indexOf(s.queue[0] ?? "");
  return !s.solo && WORKING.includes(s.stage) && index > 0 ? s.order[index - 1]! : null;
}

/** The block after the active one, or null on the last block. */
export function nextBlock(s: GuidedState): string | null {
  const index = s.order.indexOf(s.queue[0] ?? "");
  return !s.solo && WORKING.includes(s.stage) && index >= 0 && index < s.order.length - 1 ? s.order[index + 1]! : null;
}

function fail(s: GuidedState): GuidedState {
  return {
    ...s,
    stage: "play",
    attempts: s.attempts + 1,
    retry: true,
    run: s.run + 1,
  };
}

function next(s: GuidedState): GuidedState {
  const queue = s.queue.slice(1);
  const base = { ...s, attempts: 0, failures: 0, retry: false, run: s.run + 1 };
  if (queue.length > 0) return { ...base, queue, stage: "focus" };
  if (s.solo) return { ...base, queue: [], stage: s.solo, solo: null };
  if (s.round === 1 && s.practice.length > 0) return { ...base, queue: s.practice, round: 2, stage: "focus" };
  return { ...base, queue: [], stage: "finished" };
}

export function guidedReducer(s: GuidedState, a: Action): GuidedState {
  switch (a.type) {
    case "start": {
      // The open blocks; when none is left (the step was passed before), all of them again as a review.
      const open = a.order.filter((id) => a.marks[id] !== "done");
      const queue = open.length > 0 ? open : a.order;
      return { ...initialGuidedState, order: a.order, marks: a.marks, queue, stage: queue.length ? "focus" : "finished", run: s.run + 1 };
    }
    case "advance":
      return s.stage === "focus" ? { ...s, stage: "play" } : s.stage === "play" ? { ...s, stage: "listen" } : s;
    case "heard":
      return a.silence ? fail(s) : { ...s, stage: "check" };
    case "verdict":
      if (a.verdict === "right") return { ...s, stage: "right", errors: 0, marks: { ...s.marks, [s.queue[0]!]: "done" } };
      if (a.verdict === "wrong") return fail({ ...s, errors: 0, failures: s.failures + 1 });
      // Service error: not the child's fault – listen again, unless it keeps failing.
      return s.errors + 1 >= GUIDED_TIMING.maxErrors ? { ...s, stage: "fallback", errors: s.errors + 1, fallbackReason: "service" } : { ...s, stage: "play", errors: s.errors + 1, run: s.run + 1 };
    case "next":
      return next(s);
    case "pause":
      return ["focus", "play", "listen", "check"].includes(s.stage) ? { ...s, stage: "paused" } : s;
    case "resume":
      return s.stage === "paused" ? { ...s, stage: "play", run: s.run + 1 } : s;
    case "replay":
      // "Nochmal anhören": stop listening (the model must not be recorded) and play the block again – no attempt is counted.
      return ["focus", "play", "listen"].includes(s.stage) ? { ...s, stage: "play", run: s.run + 1 } : s;
    case "fallback":
      return { ...s, stage: "fallback", fallbackReason: "service" };
    case "micLost":
      // The microphone stopped while listening: the buttons and a note, not a page that waits for ever.
      return s.stage === "listen" ? { ...s, stage: "fallback", fallbackReason: "microphone" } : s;
    case "skip": {
      // Never "right": the block is marked "needs practice" (a block passed earlier keeps "done").
      // It is not asked again in this run; it stays open for the next visit to the step.
      if (!canSkip(s)) return s;
      const id = s.queue[0]!;
      return next({ ...s, marks: s.marks[id] === "done" ? s.marks : { ...s.marks, [id]: "practice" } });
    }
    case "previous": {
      const id = previousBlock(s);
      if (!id) return s;
      // The previous block first, then on from the active one as before.
      return { ...s, queue: [id, ...s.queue.filter((q) => q !== id)], stage: "focus", attempts: 0, failures: 0, retry: false, errors: 0, run: s.run + 1 };
    }
    case "forward": {
      const id = nextBlock(s);
      if (!id) return s;
      // Like skip, but always allowed: the active block is never "right" by jumping on.
      const current = s.queue[0]!;
      const marks = s.marks[current] === "done" ? s.marks : { ...s.marks, [current]: "practice" as const };
      return { ...s, marks, queue: [id, ...s.queue.slice(1).filter((q) => q !== id)], stage: "focus", attempts: 0, failures: 0, retry: false, errors: 0, run: s.run + 1 };
    }
    case "restart":
      return { ...initialGuidedState, order: s.order, queue: s.order, stage: s.order.length ? "focus" : "finished", run: s.run + 1 };
    case "repeat": {
      if (s.stage === "idle" || s.stage === "finished") return { ...initialGuidedState, order: a.order, marks: a.marks, queue: [a.id], solo: s.stage, stage: "focus", run: s.run + 1 };
      if (!WORKING.includes(s.stage)) return s;
      // Outside a run only the latest choice is asked; during a run it comes first, then on as before
      // (a block just answered right is not asked a second time).
      const rest = s.solo ? [] : s.stage === "right" ? s.queue.slice(1) : s.queue;
      return { ...s, queue: [a.id, ...rest.filter((q) => q !== a.id)], stage: "focus", attempts: 0, failures: 0, retry: false, errors: 0, run: s.run + 1 };
    }
  }
}

export type GuidedDeps = {
  /** Plays the block's model audio; resolves when it ended (or could not play). */
  play: (block: GuidedBlock, signal: AbortSignal) => Promise<void>;
  record: (signal: AbortSignal) => Promise<Utterance | null>;
  evaluate: (utterance: Extract<Utterance, { kind: "speech" }>, block: GuidedBlock, signal: AbortSignal) => Promise<Verdict>;
  /** After a right answer: the encouragement; the next block starts when it has finished. */
  praise?: (signal: AbortSignal) => Promise<void>;
};

export function useGuidedFlow(
  blocks: GuidedBlock[],
  deps: GuidedDeps,
  callbacks: { onMark: (id: string, mark: BlockMark) => void; onFinished: () => void; onFallback: (reason: FallbackReason) => void }
) {
  const [state, dispatch] = useReducer(guidedReducer, initialGuidedState);
  const depsRef = useRef(deps);
  depsRef.current = deps;
  const callbacksRef = useRef(callbacks);
  callbacksRef.current = callbacks;
  const utterance = useRef<Extract<Utterance, { kind: "speech" }> | null>(null);
  const block = blocks.find((b) => b.id === state.queue[0]);

  useEffect(() => {
    if (!block) return;
    const controller = new AbortController();
    const { signal } = controller;
    const d = depsRef.current;
    const live = () => !signal.aborted;
    switch (state.stage) {
      case "focus":
        void sleep(GUIDED_TIMING.focusMs, signal).then(() => live() && dispatch({ type: "advance" }));
        break;
      case "play":
        void (async () => {
          await d.play(block, signal);
          await sleep(GUIDED_TIMING.afterPlayMs, signal);
          if (live()) dispatch({ type: "advance" });
        })();
        break;
      case "listen":
        void d
          .record(signal)
          .catch(() => ({ kind: "unavailable" }) as const)
          .then((result) => {
            if (!live()) return;
            // No utterance although nothing cancelled the recording: the microphone is gone (released, its track ended, the recorder failed).
            if (!result || result.kind === "unavailable") return dispatch({ type: "micLost" });
            if (result.kind === "speech") utterance.current = result;
            dispatch({ type: "heard", silence: result.kind === "silence" });
          });
        break;
      case "check":
        if (!utterance.current) break;
        void d.evaluate(utterance.current, block, signal).then((verdict) => live() && verdict !== "aborted" && dispatch({ type: "verdict", verdict }));
        break;
      case "right":
        void Promise.all([sleep(GUIDED_TIMING.rightMs, signal), d.praise?.(signal)]).then(() => live() && dispatch({ type: "next" }));
        break;
    }
    return () => controller.abort();
  }, [state.stage, state.run, block]);

  // Save marks (done / needs practice) as they appear.
  const saved = useRef(new Set<string>());
  useEffect(() => {
    for (const [id, mark] of Object.entries(state.marks)) {
      const key = `${id}:${mark}`;
      if (saved.current.has(key)) continue;
      saved.current.add(key);
      callbacksRef.current.onMark(id, mark);
    }
  }, [state.marks]);

  useEffect(() => {
    if (state.stage === "finished") callbacksRef.current.onFinished();
  }, [state.stage]);
  useEffect(() => {
    if (state.stage === "fallback") callbacksRef.current.onFallback(state.fallbackReason ?? "service");
  }, [state.stage, state.fallbackReason]);

  // Background tab / app: stop sound and recording; on return, restart the active block from "play".
  useEffect(() => {
    const onVisibility = () => dispatch({ type: document.hidden ? "pause" : "resume" });
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return {
    state,
    active: state.stage === "idle" || state.stage === "finished" || state.stage === "fallback" ? null : (state.queue[0] ?? null),
    start: (marks: Record<string, BlockMark>) => {
      // Marks loaded from storage count as already saved.
      for (const [id, mark] of Object.entries(marks)) saved.current.add(`${id}:${mark}`);
      dispatch({ type: "start", order: blocks.map((b) => b.id), marks });
    },
    fallback: () => dispatch({ type: "fallback" }),
    replay: () => dispatch({ type: "replay" }),
    canSkip: canSkip(state),
    previousBlock: previousBlock(state),
    nextBlock: nextBlock(state),
    skip: () => dispatch({ type: "skip" }),
    previous: () => dispatch({ type: "previous" }),
    forward: () => dispatch({ type: "forward" }),
    /** From the first block, without marks; the caller resets the saved progress. */
    restart: () => {
      saved.current.clear();
      dispatch({ type: "restart" });
    },
    /** One answered block again; `marks` are the saved ones (needed before the start). */
    repeat: (id: string, marks: Record<string, BlockMark>) => {
      for (const [key, mark] of Object.entries(marks)) saved.current.add(`${key}:${mark}`);
      dispatch({ type: "repeat", id, order: blocks.map((b) => b.id), marks });
    },
    /** Stops sound and recording (e.g. while a question is asked); resume() starts the block again from "play". */
    pause: () => dispatch({ type: "pause" }),
    resume: () => dispatch({ type: "resume" }),
  };
}
