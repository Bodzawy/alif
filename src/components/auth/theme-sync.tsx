"use client";

import { useEffect } from "react";

import { useMe } from "./use-me";

/** Sets the site's colour theme on <html>: girls get the rose-pink one, everybody else the blue one. */
export function applyTheme(theme: "female" | null) {
  if (theme) document.documentElement.dataset.theme = theme;
  else delete document.documentElement.dataset.theme;
}

export function ThemeSync() {
  const me = useMe();
  useEffect(() => {
    if (me.status === "loading") return;
    const theme = me.status === "in" && me.me.gender === "female" ? "female" : null;
    applyTheme(theme);
    try {
      if (theme) localStorage.setItem("alif:theme", theme);
      else localStorage.removeItem("alif:theme");
    } catch {}
  }, [me]);
  return null;
}
