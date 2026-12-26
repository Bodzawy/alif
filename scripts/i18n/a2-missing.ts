// npx vite-node -c vitest.config.mts scripts/i18n/a2-missing.ts → prints the A2 texts that still have no translation.
import { A2_LEVEL } from "@/data/a2";
import { DICTIONARIES } from "@/i18n/translate";
const NOT_TEXT = new Set(["id", "slug", "src", "audio", "audioBase", "kind", "mode", "voice", "speaker", "target", "transliteration", "modelText", "arabic", "glyph", "label", "titleArabic", "hint", "pattern", "choices", "gapChoices", "answer", "spoken", "line", "tiles", "accepts", "mark", "position", "form", "d", "path", "bookLabel", "letter", "speakers", "tag"]);
const known = new Set(DICTIONARIES.flatMap((d) => Object.keys(d)));
for (const unit of A2_LEVEL.units) {
  const miss = new Set<string>();
  const walk = (value: unknown, key: string) => {
    if (typeof value === "string") {
      const latin = value.replace(/[؀-ۿً-ْـ·\s]/g, "");
      if (/[A-Za-zÄÖÜäöüß]{2,}/.test(latin) && !/^[a-z0-9_\-/.]+$/.test(value) && !NOT_TEXT.has(key) && !known.has(value)) miss.add(value);
      return;
    }
    if (!value || typeof value !== "object") return;
    for (const [k, v] of Object.entries(value)) {
      if (k === "speakers" && Array.isArray(v)) for (const s of v) { for (const t of [s?.name, s?.avatar?.alt]) if (t && !known.has(t)) miss.add(t); }
      else if (k === "tag" && typeof v === "string") { if (!known.has(v)) miss.add(v); }
      else walk(v, k);
    }
  };
  walk(unit, "");
  console.log(`${unit.slug}: ${miss.size} missing`);
  if (process.env.SHOW === unit.slug) console.log(JSON.stringify([...miss], null, 1));
}
