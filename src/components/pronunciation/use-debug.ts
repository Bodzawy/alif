"use client";

import { useSyncExternalStore } from "react";

/**
 * The team's box under a spoken result (what IQRA heard, Azure's score) is hidden from learners.
 * Add ?debug=1 to the address of a page to see it (for the team, while checking a word).
 */
export function useDebug(): boolean {
  return useSyncExternalStore(
    () => () => undefined,
    () => new URLSearchParams(window.location.search).has("debug"),
    () => false
  );
}
