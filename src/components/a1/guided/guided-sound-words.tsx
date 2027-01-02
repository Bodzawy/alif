"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { CheckCircle2, ChevronLeft, ChevronRight, Loader2, Mic, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";

import { SoundWordsStep, type GuidedView, type WordRow } from "@/components/a1/sound-words-step";
import { Button } from "@/components/ui/button";
import { openGuidedMic, type GuidedMic } from "@/lib/audio/guided-mic";
import { sleep } from "@/lib/audio/narrate";
import { createNarrator, readMuted, type Narrator } from "@/lib/audio/narration";
import { getLessonProgress, markExercisePassed, markExerciseSkipped, markLessonCompleted, resetLessonProgress, subscribeProgress } from "@/lib/progress";
import type { StudentFeedback } from "@/lib/pronunciation/client";
import { GERMAN_CUES } from "@/lib/pronunciation/cues";
import { T, useT } from "@/i18n/use-locale";
import { localSpeechUrl, speechUrl } from "@/lib/tts/player";
import { cn } from "@/lib/utils";

import { SHOW_DIAGNOSIS } from "@/lib/pronunciation/diagnosis";

import { evaluateUtterance, silenceFeedback } from "./evaluate";
import { useGuidedFlow, type BlockMark, type GuidedBlock, type GuidedDeps } from "./guided-flow";

// Guided mode (A1 · Schritt 2 "Wörter mit أَ · إِ · أُ", the expressions of
// "Begrüßen und sich vorstellen"): after one tap the page runs by itself, block
// by block: the block is played (the same audio as "Anhören", a recording in the
// speaker's voice where there is one), the child repeats, the recording is
// checked by the same evaluation as "Aufnehmen". Without a microphone, or when
// the evaluation keeps failing, the page falls back to the buttons.
// GuidedSteps is the flow; the page (`children`) draws the blocks.
//
// Quiet controls below the words (sticky, so they stay reachable on a phone):
// "Vorheriges Wort", "Von vorn" (after a small inline question) and, once a
// word was answered wrong twice, "Überspringen" – the child may also keep trying.
// A skipped word is saved as skipped, never as passed.
// After a wrong answer the reason (headline and tip, as in the dialogues) stays
// above these controls until the word is right or another word starts, so the
// learner knows why the word is played again.
// On the active block itself: arrows to the block before (right, RTL) and after
// (left) at any time; jumping on saves the word as skipped, like "Überspringen".
// On every answered block: "Wiederholen" asks only that block again (no need to go
// through the words before it, and only one evaluation).

type Groups = WordRow[];

/** The 12 blocks in the order the child sees them: per row the sound, then its words (RTL). */
export function guidedBlocks(groups: Groups): GuidedBlock[] {
  return groups.flatMap(({ sound, words }) => [
    ...(sound ? [{ id: sound.id, text: sound.exercise.modelText, target: sound.exercise.target }] : []),
    ...words.map((word) => ({ id: word.id, text: word.exercise.modelText, target: word.exercise.target })),
  ]);
}

/** When the model audio cannot play (muted, offline): give the child a moment before listening. */
const SILENT_PLAY_MS = 800;
/** Upper limit for fetching + playing one model word: a stalled request or player must not stop the flow. */
const MAX_PLAY_MS = 8000;

const CAPTION = {
  play: "Hör zu …",
  retry: "Noch einmal",
  listen: "Jetzt du!",
  check: "Einen Moment …",
  right: "Richtig!",
} as const;

const NOTE = {
  mic: "Das Mikrofon ist nicht verfügbar. Du kannst die Knöpfe benutzen.",
  service: "Die Auswertung ist gerade nicht erreichbar. Du kannst die Knöpfe benutzen.",
} as const;

const noop = () => () => undefined;

export function GuidedSoundWords({ groups, progressKey }: { groups: Groups; progressKey: string }) {
  const blocks = useMemo(() => guidedBlocks(groups), [groups]);
  // A paired group (opposites): the two words of a pair are open together.
  const partners = useMemo(() => {
    const map: Record<string, string> = {};
    for (const { paired, words } of groups) {
      if (!paired) continue;
      for (let i = 0; i + 1 < words.length; i += 2) {
        map[words[i]!.id] = words[i + 1]!.id;
        map[words[i + 1]!.id] = words[i]!.id;
      }
    }
    return map;
  }, [groups]);
  return (
    <GuidedSteps blocks={blocks} partners={partners} progressKey={progressKey} intro="Hör zu und sprich nach – Wort für Wort. Das Mikrofon hört dir zu.">
      {(guided) => <SoundWordsStep groups={groups} progressKey={progressKey} guided={guided} />}
    </GuidedSteps>
  );
}

type GuidedStepsProps = {
  blocks: GuidedBlock[];
  progressKey: string;
  /** The start card's text (German; shown translated). */
  intro: string;
  /** Where the arrows sit on the active block: centred on its picture (4:3), or along its bottom edge. */
  arrows?: "picture" | "bottom";
  /** Blocks that are open together with another one (id → the other block's id), e.g. a pair of opposites. */
  partners?: Record<string, string>;
  /** The blocks: framed while guided; without `guided` the button page. */
  children: (guided?: GuidedView) => ReactNode;
};

export function GuidedSteps({ blocks, progressKey, intro, partners, arrows = "picture", children: render }: GuidedStepsProps) {
  const t = useT();
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  const completed = useSyncExternalStore(subscribeProgress, () => Boolean(getLessonProgress(progressKey).completedAt), () => false);
  const [mode, setMode] = useState<"start" | "guided" | "fallback">("start");
  const [note, setNote] = useState<string | null>(null);
  const [muted, setMuted] = useState(false);
  const [confirmRestart, setConfirmRestart] = useState(false);
  /** Why the last answer of a block was wrong (shown while that block is active). */
  const [feedback, setFeedback] = useState<{ id: string; feedback: StudentFeedback } | null>(null);
  const narrator = useRef<Narrator | null>(null);
  const mic = useRef<GuidedMic | null>(null);
  /** The block being listened to – for the explanation of a silence (TEMPORARY, diagnosis.ts). */
  const activeRef = useRef<string | null>(null);
  const frames = useRef(new Map<string, HTMLDivElement>());
  /** The moving part of every block (falls in, jumps, shakes) – inside the frame, which keeps the active block's zoom. */
  const cards = useRef(new Map<string, HTMLDivElement>());

  if (!narrator.current && hydrated) narrator.current = createNarrator({ baseUrl: "", available: [] });

  const releaseMic = useCallback(() => {
    mic.current?.release();
    mic.current = null;
  }, []);

  useEffect(() => {
    setMuted(readMuted());
    return () => {
      narrator.current?.stop();
      releaseMic();
    };
  }, [releaseMic]);

  const deps: GuidedDeps = useMemo(() => {
    /** Speaks a text through /api/tts on the one audio element; resolves when it ended (or could not play). */
    async function speak(text: string, signal: AbortSignal, local = false, voice?: GuidedBlock["voice"], line?: string) {
      const n = narrator.current;
      let result: "ended" | "skipped" | "interrupted" = "skipped";
      if (n) {
        const onAbort = () => n.stop();
        signal.addEventListener("abort", onAbort);
        const cap = new AbortController();
        const playing = (async () => {
          const url = await (local ? localSpeechUrl(text) : speechUrl(text, voice, line));
          if (signal.aborted || cap.signal.aborted) return "interrupted" as const;
          return n.playUrl(url);
        })().catch(() => "skipped" as const); // text-to-speech not reachable: go on without the audio
        result = await Promise.race([playing, sleep(MAX_PLAY_MS, cap.signal).then(() => (cap.signal.aborted ? ("interrupted" as const) : ("skipped" as const)))]);
        cap.abort();
        if (result === "skipped" && !signal.aborted) n.stop();
        signal.removeEventListener("abort", onAbort);
      }
      return result;
    }
    return {
      async play(block, signal) {
        if ((await speak(block.text, signal, false, block.voice, block.line)) !== "ended") await sleep(SILENT_PLAY_MS, signal);
      },
      // A right answer: "Super!" – the next block follows when it has finished.
      async praise(signal) {
        await speak(GERMAN_CUES.super, signal, true);
      },
      record: async (signal) => {
        const result = await (mic.current?.record(signal) ?? Promise.resolve(null));
        // TEMPORARY (diagnosis.ts): no speech in 5 s – say why, instead of replaying the word without a word.
        const id = activeRef.current;
        if (SHOW_DIAGNOSIS && result?.kind === "silence" && id) setFeedback({ id, feedback: silenceFeedback(result) });
        return result;
      },
      evaluate: (utterance, block, signal) => {
        // While the server evaluates: load what plays after the verdict ("Super!", the next block), so it starts at once.
        const next = blocks[blocks.findIndex((b) => b.id === block.id) + 1];
        void localSpeechUrl(GERMAN_CUES.super).catch(() => undefined);
        if (next) void speechUrl(next.text, next.voice, next.line).catch(() => undefined);
        return evaluateUtterance(utterance, block.target, signal, (result) => {
          setFeedback(result.passed ? null : { id: block.id, feedback: result });
        });
      },
    };
  }, [blocks]);

  const flow = useGuidedFlow(blocks, deps, {
    onMark: (id, mark) => (mark === "done" ? markExercisePassed(progressKey, id) : markExerciseSkipped(progressKey, id)),
    onFinished: () => {
      markLessonCompleted(progressKey);
      releaseMic(); // the browser's microphone indicator turns off
    },
    onFallback: (reason) => {
      releaseMic();
      setNote(reason === "microphone" ? NOTE.mic : NOTE.service);
      setMode("fallback");
    },
  });

  /** Inside a tap: unlock audio (one reused element) and ask for the microphone; false = the buttons. */
  async function openAudio() {
    narrator.current?.unlock();
    if (mic.current) return true;
    try {
      mic.current = await openGuidedMic();
      return true;
    } catch {
      setNote(NOTE.mic);
      setMode("fallback");
      return false;
    }
  }

  async function start() {
    if (!(await openAudio())) return;
    // Sent back by the picture test (?repeat=1): every word again, from the first one.
    const again = new URLSearchParams(window.location.search).has("repeat");
    const saved = again ? { passed: [], skipped: [] } : getLessonProgress(progressKey);
    const marks: Record<string, BlockMark> = {};
    for (const id of saved.skipped ?? []) marks[id] = "practice";
    for (const id of saved.passed) marks[id] = "done";
    setMode("guided");
    flow.start(marks);
  }

  function askRestart() {
    setConfirmRestart(true);
    flow.pause(); // no sound or listening while the question is open
  }

  function cancelRestart() {
    setConfirmRestart(false);
    flow.resume();
  }

  async function restart() {
    setConfirmRestart(false);
    // At the end the microphone was released; this tap may open it again.
    if (!(await openAudio())) return;
    resetLessonProgress(progressKey);
    flow.restart();
  }

  async function repeat(id: string) {
    if (!(await openAudio())) return;
    setMode("guided");
    flow.repeat(id, marks);
  }

  function toggleMute() {
    const value = !muted;
    setMuted(value);
    narrator.current?.setMuted(value);
  }

  // Before the start: the saved state; afterwards the flow's.
  const savedMarks = useSyncExternalStore(
    subscribeProgress,
    () => JSON.stringify(getLessonProgress(progressKey)),
    () => "{}"
  );
  const marks: Record<string, BlockMark> = useMemo(() => {
    if (mode === "guided") return flow.state.marks;
    const saved = JSON.parse(savedMarks) as { passed?: string[]; skipped?: string[] };
    const result: Record<string, BlockMark> = {};
    for (const id of saved.skipped ?? []) result[id] = "practice";
    for (const id of saved.passed ?? []) result[id] = "done";
    return result;
  }, [mode, flow.state.marks, savedMarks]);
  // Every block passed = the step is done, however it got there: a block repeated with
  // "Wiederholen", the buttons (fallback), or leaving the page before the run ended.
  useEffect(() => {
    const saved = JSON.parse(savedMarks) as { passed?: string[] };
    if (blocks.length > 0 && blocks.every((b) => saved.passed?.includes(b.id))) markLessonCompleted(progressKey);
  }, [savedMarks, blocks, progressKey]);
  const firstOpen = blocks.find((b) => marks[b.id] !== "done")?.id ?? null;
  const active = mode === "guided" ? flow.active : null;
  activeRef.current = active;
  const stage = flow.state.stage;
  const solo = flow.state.solo;
  const finished = mode === "guided" && (stage === "finished" || solo === "finished");

  // A word repeated from the start card is answered: back to the start card.
  useEffect(() => {
    if (mode !== "guided" || stage !== "idle") return;
    releaseMic();
    setMode("start");
  }, [mode, stage, releaseMic]);

  // Clear the reason of a wrong answer once the word is right or another word starts.
  useEffect(() => {
    if (feedback && (feedback.id !== active || stage === "right")) setFeedback(null);
  }, [active, stage, feedback]);

  // A wrong answer: the block shakes its head (every time, also the second time in a row). Not when
  // the answer could not be evaluated – that is not the child's fault. Uses `translate`, so it adds
  // to the block's fall-in / zoom instead of replacing them.
  useEffect(() => {
    if (!feedback || feedback.feedback.analysisUnavailable) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    cards.current
      .get(feedback.id)
      ?.animate?.([{ translate: "0 0" }, { translate: "-9px 0" }, { translate: "9px 0" }, { translate: "-6px 0" }, { translate: "6px 0" }, { translate: "0 0" }], { duration: 450, easing: "ease-in-out" });
  }, [feedback]);

  // Bring the active block into view – smoothly, and only when it is not fully visible.
  useEffect(() => {
    if (!active || stage !== "focus") return;
    const el = frames.current.get(active);
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top >= 0 && r.bottom <= window.innerHeight) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
  }, [active, stage]);

  const caption =
    stage === "play" || stage === "focus" ? (flow.state.retry ? CAPTION.retry : CAPTION.play) : stage === "listen" ? CAPTION.listen : stage === "check" ? CAPTION.check : stage === "right" ? CAPTION.right : "";

  const frame = (id: string, card: ReactNode, inline = false) => {
    const mark = marks[id];
    const isActive = id === active;
    // The other word of the active pair (opposites) comes down together with it.
    const partner = active !== null && partners?.[active] === id;
    // A block appears when its turn comes (it falls into its place) and stays once answered;
    // until then only its empty place is shown. Before the start the first open block is "next".
    const shown = inline || isActive || partner || mark !== undefined || finished;
    const state = isActive ? "active" : mark === "done" ? "done" : mark === "practice" ? "practice" : partner || (mode === "start" && id === firstOpen) ? "next" : "waiting";
    // Falls in only the first time (a word answered before, e.g. after "Vorheriges Wort", is already there).
    const dropping = !inline && (isActive || partner) && mark === undefined;
    const cheering = !inline && isActive && stage === "right";
    return (
      <div
        ref={(el) => {
          if (inline) return;
          if (el) frames.current.set(id, el);
          else frames.current.delete(id);
        }}
        data-testid={`block-${id}`}
        data-state={state}
        data-shown={shown}
        aria-current={isActive ? "step" : undefined}
        className={cn(
          "crossfade relative grid rounded-3xl transition-[opacity,transform,box-shadow] duration-[400ms] ease-out",
          !isActive && "pointer-events-none",
          isActive && !inline && "z-10 shadow-lift motion-safe:scale-[1.05]"
        )}
      >
        {!shown && (
          // The empty place of a word whose turn has not come yet.
          <span aria-hidden data-testid={`slot-${id}`} className="pointer-events-none absolute inset-0 rounded-3xl border-2 border-dashed border-primary/25 bg-primary-soft/40" />
        )}
        <div
          ref={(el) => {
            if (inline) return;
            if (el) cards.current.set(id, el);
            else cards.current.delete(id);
          }}
          data-testid={`block-card-${id}`}
          className={cn(
            "relative grid rounded-3xl transition-opacity duration-300",
            !shown && "opacity-0",
            dropping && "motion-safe:animate-drop-in",
            cheering && "ring-4 ring-success/60 motion-safe:animate-cheer"
          )}
        >
          {card}
          {!inline && (mark === "done" || mark === "practice") && (
            <span aria-hidden data-testid={`tint-${id}`} className={cn("pointer-events-none absolute inset-0 rounded-3xl", mark === "done" ? "bg-success/10" : "bg-accent/10")} />
          )}
          {cheering && <Stars />}
        </div>
        {!inline && !isActive && mark !== undefined && !confirmRestart && (
          <button
            type="button"
            onClick={() => void repeat(id)}
            data-testid={`repeat-${id}`}
            className="pointer-events-auto absolute -bottom-4 left-1/2 z-10 flex min-h-10 -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-primary/30 bg-card px-3 text-sm font-semibold text-primary shadow transition hover:bg-primary-soft"
          >
            <RotateCcw className="h-4 w-4" aria-hidden />
            {t("Wiederholen")}
          </button>
        )}
        {isActive && stage === "listen" && (
          // Listening sign on the block (a microphone in a pulsing ring – shape, not colour only; static
          // when motion is reduced). The words "Jetzt du!" are in the caption below the block.
          <span data-testid="listening-sign" role="img" aria-label={t("Das Mikrofon hört zu")} className="pointer-events-none absolute left-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-card shadow">
            <span aria-hidden className="absolute inset-1 rounded-full border-2 border-primary motion-safe:animate-pulse-ring" />
            <Mic className="relative h-5 w-5 text-primary" aria-hidden />
          </span>
        )}
        {isActive && stage === "check" && (
          <span data-testid="checking-sign" role="img" aria-label={t("Wird geprüft")} className="pointer-events-none absolute left-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-card text-muted-foreground shadow">
            <Loader2 className="h-5 w-5 motion-safe:animate-spin" aria-hidden />
          </span>
        )}
        {isActive && caption && (
          <span data-testid="guided-caption" dir="ltr" className="pointer-events-none absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-card px-3 py-1 text-sm font-semibold shadow">
            {stage === "play" || stage === "focus" ? <Volume2 className="h-4 w-4 text-primary" aria-hidden /> : null}
            {t(caption)}
          </span>
        )}
      </div>
    );
  };

  if (mode === "fallback") {
    return (
      <div data-testid="guided-fallback">
        {note && (
          <p role="status" data-testid="guided-note" className="mb-4 rounded-2xl border border-warning/30 bg-warning-soft px-4 py-3 text-sm">
            {t(note)}
          </p>
        )}
        {render()}
      </div>
    );
  }

  return (
    <div data-testid="guided-step" data-mode={mode} data-stage={stage} data-active={active ?? ""}>
      <div className="mb-4 flex items-center justify-between gap-3">
        {hydrated && (completed || finished) ? (
          <p className="inline-flex items-center gap-1 rounded-full bg-success px-2.5 py-1 text-xs font-semibold text-success-foreground shadow" data-testid="step-completed">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> {t("Geschafft")}
          </p>
        ) : (
          <span />
        )}
        <Button
          variant="secondary"
          onClick={toggleMute}
          aria-pressed={muted}
          aria-label={muted ? t("Ton einschalten") : t("Ton ausschalten")}
          className="min-h-12 min-w-12"
          data-testid="mute-toggle"
        >
          {muted ? <VolumeX className="h-5 w-5" aria-hidden /> : <Volume2 className="h-5 w-5" aria-hidden />}
        </Button>
      </div>

      {(mode === "start" || solo === "idle") && (
        <div className="mb-6 flex flex-col items-center justify-center gap-4 rounded-3xl border bg-card p-8 text-center shadow-card" data-testid="start-overlay">
          <p className="max-w-sm text-muted-foreground">{t(intro)}</p>
          <Button size="lg" onClick={() => void start()} disabled={!narrator.current} data-testid="start-button" className="min-h-14">
            <Play className="h-5 w-5" aria-hidden /> {t("Los geht's!")}
          </Button>
        </div>
      )}

      {finished && (
        <div data-testid="guided-done" className="mb-6 animate-fade-in rounded-3xl border border-success/40 bg-card p-6 text-center shadow-card">
          <span className="inline-flex items-center gap-1 rounded-full bg-success px-2.5 py-1 text-xs font-semibold text-success-foreground shadow">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> {t("Geschafft")}
          </span>
          <p className="mt-3 text-4xl font-bold text-success">
            <T>Ausgezeichnet!</T> 👏
          </p>
        </div>
      )}

      <p aria-live="polite" className="sr-only" data-testid="guided-live">
        {t(caption).replace(" …", "").replace("!", "")}
      </p>

      {render({ frame, passed: (id) => marks[id] === "done", active, mark: (id) => marks[id], repeat: confirmRestart ? undefined : (id) => void repeat(id) })}

      {mode === "guided" && (
        // Stays at the bottom of the screen while the words scroll. "Überspringen" (only after two
        // wrong answers) above the quiet controls; RTL like the words, so "previous" is on the right.
        <div dir="rtl" data-testid="guided-controls" className="pointer-events-none sticky bottom-3 z-20 mt-6 flex flex-col items-center gap-2">
          {feedback && feedback.id === active && !confirmRestart && (
            <div dir="ltr" role="status" data-testid="guided-feedback" className="max-w-sm animate-fade-in rounded-2xl border border-warning/30 bg-warning-soft px-3 py-2 text-center text-sm shadow-sm">
              <p className="font-semibold">{feedback.feedback.analysisUnavailable ? t("Nicht eindeutig") : t(feedback.feedback.headline)}</p>
              <p>{feedback.feedback.analysisUnavailable ? t("Deine Aussprache konnte gerade nicht bewertet werden. Versuch es gleich noch einmal.") : t(feedback.feedback.tip)}</p>
              {feedback.feedback.diagnosis && (
                <p lang="ar" dir="rtl" data-testid="guided-diagnosis" className="mt-1.5 border-t border-warning/30 pt-1.5 text-right text-base leading-relaxed">
                  {feedback.feedback.diagnosis}
                </p>
              )}
            </div>
          )}
          {flow.canSkip && !confirmRestart && (
            <Button variant="secondary" onClick={flow.skip} data-testid="guided-skip" className="pointer-events-auto animate-fade-in">
              <span>{t("Überspringen")}</span>
              <ChevronLeft className="h-4 w-4" aria-hidden />
            </Button>
          )}
          {!solo && (
          <div className="pointer-events-auto flex max-w-full items-center gap-1 rounded-2xl border bg-card/90 p-1 shadow-sm backdrop-blur">
            {confirmRestart ? (
              <div dir="ltr" role="group" aria-labelledby="guided-restart-question" data-testid="guided-restart-confirm" className="flex animate-fade-in flex-col items-center gap-1 px-2 py-1 sm:flex-row sm:gap-2">
                <p id="guided-restart-question" className="text-sm font-semibold">
                  {t("Von vorn anfangen?")}
                </p>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" onClick={cancelRestart} data-testid="guided-restart-cancel">
                    {t("Abbrechen")}
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => void restart()} data-testid="guided-restart-yes">
                    {t("Ja, von vorn")}
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={flow.previous} disabled={!flow.previousBlock} data-testid="guided-previous">
                  <ChevronRight className="h-4 w-4" aria-hidden />
                  <span className="sm:hidden">{t("Zurück")}</span>
                  <span className="hidden sm:inline">{t("Vorheriges Wort")}</span>
                </Button>
                <span aria-hidden className="h-5 w-px bg-border" />
                <Button variant="ghost" size="sm" onClick={askRestart} data-testid="guided-restart">
                  <RotateCcw className="h-4 w-4" aria-hidden />
                  <span>{t("Von vorn")}</span>
                </Button>
              </>
            )}
          </div>
          )}
        </div>
      )}
    </div>
  );
}

/** Where the stars of a right answer fly (from the middle of the block): px, a ring of eight. */
const STAR_PATHS = [
  [0, -125],
  [90, -90],
  [130, 0],
  [90, 85],
  [0, 115],
  [-90, 85],
  [-130, 0],
  [-90, -90],
] as const;

/** Stars flying out of a block that was said right (only an ornament; none when motion is reduced). */
function Stars() {
  return (
    <span aria-hidden data-testid="guided-stars" className="pointer-events-none absolute inset-0 z-10 hidden motion-safe:block">
      {STAR_PATHS.map(([dx, dy], i) => (
        <span
          key={i}
          className={cn("absolute left-1/2 top-[45%] animate-burst leading-none text-accent drop-shadow", i % 2 ? "text-3xl" : "text-5xl")}
          style={{ "--dx": `${dx}px`, "--dy": `${dy}px`, animationDelay: `${(i % 3) * 60}ms` } as CSSProperties}
        >
          ★
        </span>
      ))}
    </span>
  );
}
