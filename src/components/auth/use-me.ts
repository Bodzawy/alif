"use client";

import { useSyncExternalStore } from "react";

// Who is logged in: asked once from /api/auth/me and shared by the header, the progress sync and the pages.

export type Me = { id: number; name: string; email: string; role: "user" | "admin"; emailVerified: boolean; gender: "male" | "female" | null };
type State = { status: "loading" } | { status: "in"; me: Me } | { status: "out" };

const LOADING: State = { status: "loading" };
let state: State = LOADING;
let started = false;
const listeners = new Set<() => void>();

function set(next: State) {
  state = next;
  listeners.forEach((listener) => listener());
}

export async function refreshMe(): Promise<void> {
  try {
    const response = await fetch("/api/auth/me", { cache: "no-store" });
    if (response.ok) set({ status: "in", me: ((await response.json()) as { user: Me }).user });
    else set({ status: "out" });
  } catch {
    set({ status: "out" });
  }
}

export function useMe(): State {
  if (typeof window !== "undefined" && !started) {
    started = true;
    void refreshMe();
  }
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state,
    () => LOADING
  );
}

export async function logout(): Promise<void> {
  await fetch("/api/auth/logout", { method: "POST" });
  set({ status: "out" });
  window.location.href = "/";
}
