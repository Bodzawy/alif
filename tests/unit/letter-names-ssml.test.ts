import { describe, expect, it } from "vitest";
import { buildSsml } from "@/lib/tts/ssml";

describe("letter names in German sentences", () => {
  it("speaks the letter with the Arabic voice and the rest with the German one", () => {
    const ssml = buildSsml("Das Ba hat immer eine Hand.");
    expect(ssml).toContain('ph="baːːː"');
    expect(ssml).toContain("de-DE-KatjaNeural");
    expect(ssml).toContain("ar-SA-ZariyahNeural");
  });
  it("does not take the German word «Nun» for a letter", () => {
    expect(buildSsml("Nun kommt es.")).not.toContain("ar-SA-ZariyahNeural");
    expect(buildSsml("Das Nun steht allein.")).toContain('ph="nuːːn"');
  });
});

describe("letter names in the other languages", () => {
  it.each([
    ["en", "The Ba always has a hand.", 'ph="baːːː"'],
    ["tr", "Ba harfinin sonraki harf için her zaman bir eli var.", 'ph="baːːː"'],
    ["fr", "Le Lam a toujours une main.", 'ph="laːːm"'],
  ] as const)("%s", (lang, text, expected) => {
    const ssml = buildSsml(text, undefined, lang);
    expect(ssml).toContain(expected);
    expect(ssml).toContain("ar-SA-ZariyahNeural");
  });
  it("keeps an ordinary word at the start of a sentence (Spanish «Sin»)", () => {
    expect(buildSsml("Sin mano no se sostiene.", undefined, "es")).not.toContain("ar-SA-ZariyahNeural");
  });
});
