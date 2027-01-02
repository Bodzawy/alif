import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { lookup } from "@/i18n/translate";
import { LOCALE_ORDER } from "@/lib/locale";

const files = ["src/components/auth/auth-forms.tsx","src/components/auth/account-menu.tsx","src/components/auth/results.tsx","src/components/auth/restart-button.tsx","src/app/login/page.tsx","src/app/register/page.tsx","src/app/forgot-password/page.tsx","src/app/reset-password/page.tsx","src/app/profile/page.tsx","src/app/admin/page.tsx","src/app/admin/learners/[id]/page.tsx","src/app/privacy/page.tsx","src/lib/server/auth.ts","src/app/api/auth/register/route.ts","src/app/api/auth/login/route.ts","src/app/api/auth/reset/route.ts","src/lib/server/http.ts","src/app/api/progress/route.ts","src/middleware.ts","src/components/ui/site-footer.tsx","src/components/billing/locked.tsx","src/components/billing/buy-button.tsx","src/components/billing/limit-watcher.tsx","src/components/billing/grant-form.tsx","src/app/preise/page.tsx","src/app/admin/purchases/page.tsx","src/app/admin/azure/page.tsx","src/app/api/billing/checkout/route.ts","src/app/api/admin/grant/route.ts","src/lib/pronunciation/errors.ts"];
const skip = new Set(["message","Preise · Arabisan","Käufe · Arabisan","Bedingungen · Arabisan","a0","error","error.message","info.lessonLabel","info.stepTitle","intro","label","label as string","level.title","title",'fieldError("consent")!',"Datenschutz · Arabisan","Anmelden · Arabisan","Mein Profil · Arabisan","Neues Passwort · Arabisan","Passwort vergessen · Arabisan","Registrieren · Arabisan","Verwaltung · Arabisan","Lernende(r) · Arabisan","Name / E-Mail","Hinweis","Azure · Arabisan","first"]);
describe("account texts are translated", () => {
  it("every text in every language", () => {
    const found = new Set<string>();
    for (const f of files) {
      const s = fs.readFileSync(f, "utf8");
      for (const m of s.matchAll(/<T[^>]*>\s*\{?"?([^<{}]+?)"?\}?\s*<\/T>/g)) found.add(m[1]!.trim());
      for (const m of s.matchAll(/\bt\("([^"]+)"\)/g)) found.add(m[1]!);
      for (const m of s.matchAll(/(?:error|title|intro)[:=]\s*"([^"]{4,})"/g)) found.add(m[1]!);
      for (const m of s.matchAll(/json\(\{ error: "([^"]+)"/g)) found.add(m[1]!);
      for (const m of s.matchAll(/fail\("\w+", "([^"]+)"\)/g)) found.add(m[1]!);
      for (const m of s.matchAll(/rich\("([^"]+)"/g)) found.add(m[1]!);
      for (const m of s.matchAll(/\["([^"]{3,})", "([^"]{3,})"\]/g)) found.add(m[1]!);
      for (const m of s.matchAll(/\[(?:\w+\.\w+), "([^"]+)"\]/g)) found.add(m[1]!);
      for (const m of s.matchAll(/\["(Telefon|Alter|Geschlecht|Land|Registriert|Zuletzt angemeldet|Zuletzt aktiv|Zuletzt bei|Tarif)",/g)) found.add(m[1]!);
    }
    // A text chosen by a condition (a ? "x" : "y") counts as its quoted parts; a variable (info.stepTitle) is not a text.
    for (const text of [...found]) {
      if (text.includes(" ? ")) {
        found.delete(text);
        for (const part of text.matchAll(/"([^"]+)"/g)) found.add(part[1]!);
        if (/^[^"]*\?\s*"[^"]*$/.test(text)) found.add(text.replace(/^.*?"/, "").replace(/"\s*:.*$/, ""));
      }
      if (/^[\w.!()]+$/.test(text) && text.includes(".")) found.delete(text);
    }
    const missing: string[] = [];
    for (const text of found) {
      if (skip.has(text) || /^[A-Z0-9 /%.-]+$/.test(text) && text.length < 4) continue;
      for (const locale of LOCALE_ORDER.filter((l) => l !== "de")) if (lookup(text, locale) === undefined) missing.push(`${locale}: ${text}`);
    }
    expect([...new Set(missing)].slice(0, 60)).toEqual([]);
  });
});
