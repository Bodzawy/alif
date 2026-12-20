// The recurring characters of the A1 pictures: one definition per person, so a name looks the same in every lesson.
// Use: person({ ...CAST.basim, pose: ..., top: ... }) – only clothes and pose change from picture to picture.
const { WOMEN_HAIR } = require("./people.cjs");

const CAST = {
  // lesson 17 (a day in Basim's life)
  basim: { skin: "light", hair: "side", hairColor: "#2a1a10" },
  ali: { skin: "tan", hair: "curly", hairColor: "#2b1b12", facial: "mustache", facialColor: "#2b1b12" },
  layla: { kind: "woman", skin: "fair", hair: null },
  // lesson 18
  hala: { kind: "woman", skin: "light", hair: WOMEN_HAIR.long("#5a3825") },
  husain: { skin: "light", hair: "short", hairColor: "#2b1b12" },
  aliya: { kind: "woman", skin: "mid", hair: WOMEN_HAIR.shoulder("#1b1b1b"), glasses: true },
  asmaa: { kind: "woman", skin: "fair", hair: WOMEN_HAIR.bun("#7a4a2a") },
  // lesson 19 (the family; the book shows these two women with hijab)
  salih: { skin: "light", hair: "bald", hairColor: "#d5d8dc", glasses: true, facial: "mustache", facialColor: "#e5e7e9" },
  zainab: { kind: "woman", skin: "fair", glasses: true, hijab: { color: "#f3e5c8" } },
  mahmud: { skin: "mid", hair: "short", hairColor: "#1b1b1b", facial: "mustache", facialColor: "#1b1b1b" },
  fatima: { kind: "woman", skin: "mid", hijab: { color: "#2e4053" } },
  khadija: { kind: "woman", skin: "light", hijab: { color: "#f5b7b1" } },
  tariq: { skin: "tan", hair: "side", hairColor: "#1b1b1b" },
  essam: { skin: "light", hair: "short", hairColor: "#1b1b1b" },
  // lesson 20
  emad: { skin: "light", hair: "side", hairColor: "#2a1a10", facial: "mustache" },
  salwa: { kind: "woman", skin: "fair", hair: WOMEN_HAIR.long("#2b1a12") },
  // review 6–10
  huwaida: { kind: "woman", skin: "fair", hair: WOMEN_HAIR.shoulder("#4a2c1a") },
  huwaidaFather: { skin: "light", hair: "side", hairColor: "#2a1a10", facial: "mustache" },
};

module.exports = { CAST };
