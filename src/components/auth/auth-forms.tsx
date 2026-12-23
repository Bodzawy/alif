"use client";

import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { buttonClasses } from "@/components/ui/button";
import { T, useLocale, useRichT, useT } from "@/i18n/use-locale";
import { COUNTRY_CODES, countryName } from "@/lib/countries";
import { cn } from "@/lib/utils";

import { applyTheme } from "./theme-sync";
import { refreshMe } from "./use-me";

const input = "h-12 w-full rounded-2xl border bg-card px-4 text-base focus-ring placeholder:text-muted-foreground/70";

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold">
        <T>{label}</T>
      </span>
      {children}
      {error && (
        <span role="alert" className="mt-1 block text-sm text-destructive">
          <T>{error}</T>
        </span>
      )}
    </label>
  );
}

export function AuthCard({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <div className="container flex justify-center py-10 sm:py-16">
      <div className="w-full max-w-xl rounded-[2rem] border bg-card p-6 shadow-sm sm:p-10">
        <h1 className="text-2xl font-bold sm:text-3xl">
          <T>{title}</T>
        </h1>
        {intro && (
          <p className="mt-2 text-muted-foreground">
            <T>{intro}</T>
          </p>
        )}
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}

async function send(url: string, payload: unknown): Promise<{ ok: boolean; error?: string; field?: string }> {
  try {
    const response = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const data = (await response.json().catch(() => ({}))) as { error?: string; field?: string };
    return response.ok ? { ok: true } : { ok: false, error: data.error ?? "Etwas ist schiefgegangen. Bitte versuche es noch einmal.", field: data.field };
  } catch {
    return { ok: false, error: "Keine Verbindung. Bitte versuche es noch einmal." };
  }
}

/** Only paths of this site, so a log-in link cannot lead somewhere else. */
const safeNext = (next: string | null) => (next && /^\/[^/\\]/.test(next) ? next : "/profile");

export function LoginForm({ next }: { next: string | null }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError(undefined);
    const result = await send("/api/auth/login", { email: form.get("email"), password: form.get("password") });
    if (!result.ok) {
      setError(result.error);
      setBusy(false);
      return;
    }
    await refreshMe();
    router.push(safeNext(next));
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="space-y-4" data-testid="login-form">
      <Field label="E-Mail">
        <input name="email" type="email" autoComplete="email" required className={input} dir="ltr" />
      </Field>
      <Field label="Passwort">
        <input name="password" type="password" autoComplete="current-password" required className={input} dir="ltr" />
      </Field>
      {error && (
        <p role="alert" className="rounded-2xl bg-destructive-soft px-4 py-3 text-sm text-destructive">
          <T>{error}</T>
        </p>
      )}
      <button type="submit" disabled={busy} className={cn(buttonClasses({ size: "lg" }), "w-full")}>
        <T>Anmelden</T>
      </button>
      <p className="flex flex-wrap justify-between gap-2 text-sm">
        <Link href="/forgot-password" className="text-primary underline-offset-2 hover:underline">
          <T>Passwort vergessen?</T>
        </Link>
        <Link href={`/register${next ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-semibold text-primary underline-offset-2 hover:underline">
          <T>Noch kein Konto? Jetzt registrieren</T>
        </Link>
      </p>
    </form>
  );
}

export function RegisterForm({ next }: { next: string | null }) {
  const router = useRouter();
  const locale = useLocale();
  const t = useT();
  const rich = useRichT();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<{ field?: string; message: string }>();
  // The country names come from the browser's own language data, which differs from the server's:
  // the list is filled in after the page has loaded (otherwise the server's and the browser's HTML do not match).
  const [loaded, setLoaded] = useState(false);
  useEffect(() => setLoaded(true), []);
  const countries = useMemo(
    () => (loaded ? COUNTRY_CODES.map((code) => ({ code, name: countryName(code, locale) })).sort((a, b) => a.name.localeCompare(b.name, locale)) : []),
    [loaded, locale]
  );

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError(undefined);
    const result = await send("/api/auth/register", {
      name: form.get("name"),
      email: form.get("email"),
      password: form.get("password"),
      phone: form.get("phone"),
      age: form.get("age"),
      gender: form.get("gender"),
      country: form.get("country"),
      consent: form.get("consent") === "on",
    });
    if (!result.ok) {
      setError({ field: result.field, message: result.error ?? "" });
      setBusy(false);
      return;
    }
    await refreshMe();
    router.push(safeNext(next));
    router.refresh();
  }

  const fieldError = (field: string) => (error?.field === field ? error.message : undefined);

  return (
    <form onSubmit={submit} className="space-y-4" data-testid="register-form">
      <Field label="Name" error={fieldError("name")}>
        <input name="name" autoComplete="name" required className={input} />
      </Field>
      <Field label="E-Mail" error={fieldError("email")}>
        <input name="email" type="email" autoComplete="email" required className={input} dir="ltr" />
      </Field>
      <Field label="Passwort (mindestens 8 Zeichen)" error={fieldError("password")}>
        <input name="password" type="password" autoComplete="new-password" minLength={8} required className={input} dir="ltr" />
      </Field>
      <Field label="Telefon" error={fieldError("phone")}>
        <input name="phone" type="tel" autoComplete="tel" placeholder="+49 …" required className={input} dir="ltr" />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Alter" error={fieldError("age")}>
          <input name="age" type="number" inputMode="numeric" min={1} max={120} required className={input} dir="ltr" />
        </Field>
        <Field label="Geschlecht" error={fieldError("gender")}>
          <select name="gender" required defaultValue="" className={input} onChange={(e) => applyTheme(e.target.value === "female" ? "female" : null)}>
            <option value="" disabled>
              {t("Bitte wählen")}
            </option>
            <option value="male">{t("männlich")}</option>
            <option value="female">{t("weiblich")}</option>
          </select>
        </Field>
      </div>
      <Field label="Land" error={fieldError("country")}>
        <select name="country" required defaultValue="" className={input}>
          <option value="" disabled>
            {t("Bitte wählen")}
          </option>
          {countries.map((country) => (
            <option key={country.code} value={country.code}>
              {country.name}
            </option>
          ))}
        </select>
      </Field>
      <label className="flex items-start gap-3 text-sm">
        <input name="consent" type="checkbox" required className="mt-1 h-5 w-5 shrink-0 accent-[hsl(var(--primary))]" />
        <span>
          {rich("Ich habe die {link} gelesen und stimme der Speicherung meiner Daten und meines Lernfortschritts zu.", {
            link: (
              <Link href="/privacy" target="_blank" className="font-semibold text-primary underline-offset-2 hover:underline">
                <T>Datenschutzerklärung</T>
              </Link>
            ),
          })}
        </span>
      </label>
      {error && !error.field && (
        <p role="alert" className="rounded-2xl bg-destructive-soft px-4 py-3 text-sm text-destructive">
          <T>{error.message}</T>
        </p>
      )}
      {fieldError("consent") && (
        <p role="alert" className="text-sm text-destructive">
          <T>{fieldError("consent")!}</T>
        </p>
      )}
      <button type="submit" disabled={busy} className={cn(buttonClasses({ size: "lg" }), "w-full")}>
        <T>Konto erstellen</T>
      </button>
      <p className="text-center text-sm">
        <Link href={`/login${next ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-semibold text-primary underline-offset-2 hover:underline">
          <T>Schon ein Konto? Anmelden</T>
        </Link>
      </p>
    </form>
  );
}

export function ForgotForm() {
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string>();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError(undefined);
    const result = await send("/api/auth/forgot", { email: new FormData(event.currentTarget).get("email") });
    setBusy(false);
    if (result.ok) setDone(true);
    else setError(result.error);
  }

  if (done) {
    return (
      <p className="rounded-2xl bg-primary-soft px-4 py-4" data-testid="forgot-done">
        <T>Wenn es ein Konto mit dieser E-Mail-Adresse gibt, haben wir dir einen Link zum Zurücksetzen geschickt. Schau auch im Spam-Ordner nach.</T>
      </p>
    );
  }
  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label="E-Mail">
        <input name="email" type="email" autoComplete="email" required className={input} dir="ltr" />
      </Field>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          <T>{error}</T>
        </p>
      )}
      <button type="submit" disabled={busy} className={cn(buttonClasses({ size: "lg" }), "w-full")}>
        <T>Link senden</T>
      </button>
    </form>
  );
}

export function ResetForm({ token }: { token: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError(undefined);
    const result = await send("/api/auth/reset", { token, password: new FormData(event.currentTarget).get("password") });
    if (!result.ok) {
      setError(result.error);
      setBusy(false);
      return;
    }
    await refreshMe();
    router.push("/profile");
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label="Neues Passwort (mindestens 8 Zeichen)">
        <input name="password" type="password" autoComplete="new-password" minLength={8} required className={input} dir="ltr" />
      </Field>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          <T>{error}</T>
        </p>
      )}
      <button type="submit" disabled={busy} className={cn(buttonClasses({ size: "lg" }), "w-full")}>
        <T>Passwort speichern</T>
      </button>
    </form>
  );
}
