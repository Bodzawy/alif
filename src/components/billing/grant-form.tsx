"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { T } from "@/i18n/use-locale";

const field = "h-11 rounded-2xl border bg-card px-3 text-sm focus-ring";

/** The administrator opens a level for a learner (cash payment, gift). */
export function GrantForm({ email = "" }: { email?: string }) {
  const router = useRouter();
  const [message, setMessage] = useState<{ ok: boolean; text: string }>();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const months = Number(form.get("months"));
    const response = await fetch("/api/admin/grant", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: form.get("email"), level: form.get("level"), months: months || undefined }) });
    const data = (await response.json().catch(() => ({}))) as { error?: string };
    setMessage(response.ok ? { ok: true, text: "Gespeichert." } : { ok: false, text: data.error ?? "Etwas ist schiefgegangen. Bitte versuche es noch einmal." });
    if (response.ok) router.refresh();
  }

  return (
    <form onSubmit={submit} className="flex flex-wrap items-end gap-3 rounded-3xl border bg-card p-4" data-testid="grant-form">
      <label className="text-sm font-semibold">
        E-Mail
        <input name="email" type="email" required defaultValue={email} className={`${field} mt-1 block w-60`} dir="ltr" />
      </label>
      <label className="text-sm font-semibold">
        <T>Stufe</T>
        <select name="level" className={`${field} mt-1 block`} defaultValue="a0">
          <option value="a0">A0</option>
          <option value="a1">A1</option>
        </select>
      </label>
      <label className="text-sm font-semibold">
        <T>Monate (optional)</T>
        <input name="months" type="number" min={1} max={24} placeholder="2" className={`${field} mt-1 block w-24`} dir="ltr" />
      </label>
      <button type="submit" className="h-11 rounded-2xl bg-primary px-5 text-sm font-semibold text-primary-foreground focus-ring">
        <T>Freischalten</T>
      </button>
      {message && (
        <p role="status" className={message.ok ? "text-sm font-semibold text-success" : "text-sm text-destructive"}>
          <T>{message.text}</T>
        </p>
      )}
    </form>
  );
}
