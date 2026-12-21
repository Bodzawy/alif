"use client";

import Link from "next/link";
import { ArrowRight, ChevronDown, LayoutDashboard, LogOut, UserRound } from "lucide-react";

import { T } from "@/i18n/use-locale";
import { cn } from "@/lib/utils";

import { logout, useMe } from "./use-me";

/**
 * "Anmelden" for a visitor, the account menu (profile, administration, log out) for a learner.
 * `home`: the style of the homepage header; otherwise the style of the lesson header.
 */
export function AccountMenu({ home = false, className }: { home?: boolean; className?: string }) {
  const me = useMe();
  const button = home
    ? "flex h-11 items-center gap-2 rounded-full bg-brand-emerald px-5 text-[0.95rem] font-semibold text-white shadow-[0_8px_18px_-8px_rgb(19_113_156/0.7)] transition hover:bg-brand-emerald-dark focus-ring"
    : "flex h-10 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition hover:opacity-90 focus-ring";

  // Until we know, an empty place of the same size (no flash of "Anmelden" for a learner who is logged in).
  if (me.status === "loading") return <span aria-hidden className={cn("inline-block h-10 w-24", home && "h-11", className)} />;
  if (me.status !== "in") {
    return (
      <Link href="/login" className={cn(button, className)} data-testid="login-link">
        <T>Anmelden</T> {home && <ArrowRight className="h-4 w-4" aria-hidden />}
      </Link>
    );
  }
  const first = me.me.name.split(" ")[0] ?? me.me.name;
  return (
    <details className={cn("group relative", className)} data-testid="account-menu">
      <summary className={cn(button, "cursor-pointer list-none [&::-webkit-details-marker]:hidden")}>
        <UserRound className="h-4 w-4" aria-hidden />
        <span className="max-w-[8rem] truncate">{first}</span>
        <ChevronDown className="h-4 w-4" aria-hidden />
      </summary>
      <div className="absolute right-0 top-[calc(100%+0.5rem)] z-40 w-56 rounded-2xl border bg-card p-2 text-left text-sm shadow-lg">
        <p className="truncate px-3 py-2 text-xs text-muted-foreground" dir="ltr">
          {me.me.email}
        </p>
        <Link href="/profile" className="flex items-center gap-2 rounded-xl px-3 py-2.5 font-medium hover:bg-muted focus-ring">
          <UserRound className="h-4 w-4" aria-hidden /> <T>Mein Profil</T>
        </Link>
        {me.me.role === "admin" && (
          <Link href="/admin" className="flex items-center gap-2 rounded-xl px-3 py-2.5 font-medium hover:bg-muted focus-ring">
            <LayoutDashboard className="h-4 w-4" aria-hidden /> <T>Verwaltung</T>
          </Link>
        )}
        <button type="button" onClick={() => void logout()} className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left font-medium hover:bg-muted focus-ring" data-testid="logout">
          <LogOut className="h-4 w-4" aria-hidden /> <T>Abmelden</T>
        </button>
      </div>
    </details>
  );
}
