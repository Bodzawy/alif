// Lesson 5 «مَنْ هُوَ؟» (book p. 107): a woman and a man point at one, two and three people.
// node scripts/pictures/l5.cjs
const path = require("path");
const C = require("./lib/core.cjs");
const P = require("./lib/people.cjs");
const T = require("./lib/props.cjs");

const ROOT = path.join(__dirname, "..", "..");
const { person, WOMEN_HAIR } = P;
const ASKER = { kind: "woman", skin: "light", hair: WOMEN_HAIR.curly("#2a1a10"), top: { kind: "blouse", color: "#8e44ad" } };
const ANSWER = { skin: "light", hair: "short", hairColor: "#2a1a10", facial: "mustache", facialColor: "#2a1a10", top: { kind: "shirt", color: "#f4f4f4", fill: C.checks("#f4f4f4", "#c0392b", 10) } };
const MEN = [
  { skin: "mid", hair: "short", hairColor: "#1b1b1b", top: { kind: "shirt", color: "#aed6f1" } },
  { skin: "light", hair: "side", hairColor: "#5a3a22", top: { kind: "tshirt", color: "#27ae60" } },
  { skin: "tan", hair: "curly", hairColor: "#1b1b1b", top: { kind: "sweater", color: "#d4ac0d" } },
  { skin: "light", hair: "short", hairColor: "#3b2417", glasses: true, top: { kind: "shirt", color: "#f5b7b1" } },
  { skin: "mid", hair: "buzz", hairColor: "#1b1b1b", top: { kind: "polo", color: "#5d6d7e" } },
  { skin: "light", hair: "side", hairColor: "#1b1b1b", top: { kind: "sweater", color: "#c0392b" } },
];
const WOMEN = [
  { kind: "woman", skin: "light", hair: WOMEN_HAIR.long("#3e2723"), top: { kind: "blouse", color: "#e84393" } },
  { kind: "woman", skin: "mid", hijab: { color: "#2e86c1" }, top: { kind: "blouse", color: "#fdfefe" } },
  { kind: "woman", skin: "fair", hair: WOMEN_HAIR.bun("#6d4c41"), top: { kind: "tshirt", color: "#16a085" } },
  { kind: "woman", skin: "light", hair: WOMEN_HAIR.ponytail("#2a1a10"), top: { kind: "blouse", color: "#f4d03f" } },
  { kind: "woman", skin: "tan", hair: WOMEN_HAIR.shoulder("#1b1b1b"), top: { kind: "sweater", color: "#a04000" } },
  { kind: "woman", skin: "light", hair: WOMEN_HAIR.long("#8d6e4a"), top: { kind: "blouse", color: "#5dade2" } },
];
function scene(group, legs) {
  let b = T.room(1200, 640, { wall: "#eef3ea", floorY: 400, floor: "plain", floorColor: "#d3cabb" });
  b += T.windowView(60, 70, 260, 200, { sky: "day", curtains: "#7d3c98" }) + T.framePic(860, 80, 150, 110);
  // groups of 1, 2 and 3 people in the back, at three positions
  const spots = [[200, 1], [540, 2], [900, 3]];
  let k = 0;
  for (const [cx, n] of spots) for (let i = 0; i < n; i++) b += person({ ...group[k++], pose: "stand", x: cx + (i - (n - 1) / 2) * 100, y: 470, s: 1.15, legs, shoes: "sneakers", look: 0, mouth: "smile", eyes: "happy" });
  b += person({ ...ASKER, pose: "stand", x: 380, y: 640, s: 1.6, legs: { kind: "trousers", color: "#2c3e50" }, shoes: "sneakers", look: -0.4, eyes: "open", mouth: "open", armR: [[15.6, -40], [34, -50], [54, -64]], rHand: "point", armL: [[-15.6, -40], [-22, -18], [-20, 2]] });
  b += person({ ...ANSWER, pose: "stand", x: 640, y: 640, s: 1.6, legs: { kind: "jeans", color: "#2e4053" }, shoes: "sneakers", look: -0.4, eyes: "happy", mouth: "smile", armL: [[-17, -40], [-34, -50], [-54, -64]], lHand: "point", armR: [[17, -40], [24, -18], [20, 2]] });
  return b;
}
const out = [];
for (const [name, alt, group, legs] of [
  ["who-men", "Eine Frau mit dunklen Locken und ein Mann mit kariertem Hemd zeigen auf Männer: im Hintergrund einer, zwei und drei Männer nebeneinander.", MEN, { kind: "trousers", color: "#34495e" }],
  ["who-women", "Eine Frau mit dunklen Locken und ein Mann mit kariertem Hemd zeigen auf Frauen: im Hintergrund eine, zwei und drei Frauen nebeneinander.", WOMEN, { kind: "longskirt", color: "#4e342e" }],
]) { C.begin(); out.push(C.save(ROOT, `images/a1/unit-3/${name}.svg`, C.svg(1200, 640, alt, scene(group, legs)))); }
console.log(out.length + " pictures");
