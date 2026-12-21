"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

import { mergeTrackProgress, readTrackProgress, subscribeProgress, type LessonProgress } from "@/lib/progress";

import { useMe } from "./use-me";

type Track = "pronunciation" | "speaking";
const TRACKS: Track[] = ["pronunciation", "speaking"];
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/**
 * Keeps the learner's progress in step with the account (no visible part): once logged in, what the server
 * has is added to the browser (a second device continues where the first stopped), what the browser has
 * is sent up (the progress made before the account existed is kept), and every later change is sent after a
 * moment. Also remembers where the learner is, for "Weiter lernen" in the profile.
 */
export function ProgressSync() {
  const me = useMe();
  const pathname = usePathname();
  const sent = useRef<Record<Track, Record<string, LessonProgress>>>({ pronunciation: {}, speaking: {} });
  const ready = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const loggedIn = me.status === "in";

  useEffect(() => {
    if (!loggedIn) return;
    let cancelled = false;

    async function push() {
      for (const track of TRACKS) {
        const local = readTrackProgress(track);
        const changed = Object.fromEntries(Object.entries(local).filter(([key, value]) => !same(sent.current[track][key], value)));
        if (!Object.keys(changed).length) continue;
        try {
          const response = await fetch("/api/progress", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ track, entries: changed }) });
          if (response.ok) Object.assign(sent.current[track], changed);
        } catch {
          // Offline: tried again with the next change.
        }
      }
    }

    async function start() {
      try {
        const response = await fetch("/api/progress", { cache: "no-store" });
        if (!response.ok) return;
        const server = (await response.json()) as Record<Track, Record<string, LessonProgress>>;
        for (const track of TRACKS) {
          mergeTrackProgress(track, server[track] ?? {});
          sent.current[track] = { ...(server[track] ?? {}) };
        }
      } catch {
        return;
      }
      if (cancelled) return;
      ready.current = true;
      await push();
    }

    void start();
    const unsubscribe = subscribeProgress(() => {
      if (!ready.current) return;
      clearTimeout(timer.current);
      timer.current = setTimeout(() => void push(), 1500);
    });
    return () => {
      cancelled = true;
      ready.current = false;
      clearTimeout(timer.current);
      unsubscribe();
    };
  }, [loggedIn]);

  useEffect(() => {
    if (!loggedIn || !/^\/a[012](\/|$)/.test(pathname)) return;
    const wait = setTimeout(() => {
      void fetch("/api/progress", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ position: pathname }) }).catch(() => undefined);
    }, 2000);
    return () => clearTimeout(wait);
  }, [loggedIn, pathname]);

  return null;
}
