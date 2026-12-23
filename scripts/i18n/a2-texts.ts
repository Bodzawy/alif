// Lists the German texts of an A2 lesson (the same walk as tests/unit/i18n.test.ts).
// npx vite-node -c vitest.config.mts scripts/i18n/a2-texts.ts [unit-N]
import { writeFileSync } from "node:fs";
import { A2_LEVEL } from "@/data/a2";
import { DICTIONARIES } from "@/i18n/translate";

const NOT_TEXT = new Set(["id", "slug", "src", "audio", "audioBase", "kind", "mode", "voice", "speaker", "target", "transliteration", "modelText", "arabic", "glyph", "label", "titleArabic", "hint", "pattern", "choices", "gapChoices", "answer", "spoken", "line", "tiles", "accepts", "mark", "position", "form", "d", "path", "bookLabel", "letter", "speakers", "tag"]);
const only = process.argv[2];
const known = new Set(DICTIONARIES.flatMap((d) => Object.keys(d)));
const seen = new Set<string>();
for (const unit of A2_LEVEL.units) {
  if (only && unit.slug !== only) continue;
  const out = new Set<string>();
  const walk = (value: unknown, key: string) => {
    if (typeof value === "string") {
      const latin = value.replace(/[؀-ۿً-ْـ·\s]/g, "");
      if (/[A-Za-zÄÖÜäöüß]{2,}/.test(latin) && !/^[a-z0-9_\-/.]+$/.test(value) && !NOT_TEXT.has(key)) out.add(value);
      return;
    }
    if (!value || typeof value !== "object") return;
    for (const [k, v] of Object.entries(value)) {
      if (k === "speakers" && Array.isArray(v)) for (const s of v) { if (s?.name) out.add(s.name); if (s?.avatar?.alt) out.add(s.avatar.alt); }
      else if (k === "tag" && typeof v === "string") out.add(v);
      else walk(v, k);
    }
  };
  walk(unit, "");
  out.add(unit.titleGerman); out.add(unit.group.german);
  const list = [...out].filter((t) => !known.has(t) && !seen.has(t));
  list.forEach((t) => seen.add(t));
  console.log(`${unit.slug}: ${list.length} new texts, ${list.reduce((n, t) => n + t.length, 0)} chars`);
  if (process.env.OUT) writeFileSync(`${process.env.OUT}/${unit.slug}.json`, JSON.stringify(list, null, 1));
}
