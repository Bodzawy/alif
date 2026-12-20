// Lessons 1–4: the dialogue scenes that were missing (and the two redrawn avatars of lesson 1).
// node scripts/pictures/l1234.cjs [name-filter]
const path = require("path");
const C = require("./lib/core.cjs");
const P = require("./lib/people.cjs");
const T = require("./lib/props.cjs");
const { H } = require("./l20.cjs");

const ROOT = path.join(__dirname, "..", "..");
const { person, WOMEN_HAIR } = P;
const PICS = [];
const pic = (dir, name, alt, draw, size) => PICS.push({ dir, name, alt, draw, size: size || [1200, 640] });

// ── lesson 1: Nabila (violet) and Fatima (orange, glasses) – casual clothes, no hijab ───────────────────────────
const NABILA = { kind: "woman", skin: "light", hair: WOMEN_HAIR.long("#3e2723"), top: { kind: "tshirt", color: "#8e5cc7" }, legs: { kind: "jeans", color: "#2e4053" } };
const FATIMA = { kind: "woman", skin: "mid", hair: WOMEN_HAIR.shoulder("#2a1a10"), glasses: true, top: { kind: "blouse", color: "#e67e22" }, legs: { kind: "trousers", color: "#4e342e" } };
pic("sabah-al-khayr", "women-scene", "Am Morgen auf der Straße: Nabila im lila T-Shirt und Fatima im orangen Oberteil mit Brille begrüßen sich mit Handschlag.", () => {
  let b = H.sky("#9fd6f7", "#fff4d6", 1200, 640) + H.bigSun(1020, 100, 40);
  b += H.skyline(380, { c: "#e0cfb0", seed: 9, mosque: 0.28, w: 1200, win: "#cdb98f" });
  b += `<rect y="380" width="1200" height="260" fill="#cfc6b3"/><rect y="372" width="1200" height="14" fill="#e6dcc8"/>`;
  b += H.tree(1100, 400, 1.3, { crown: "#66bb6a" }) + H.tree(90, 396, 1.1, { crown: "#4caf50" });
  b += person({ ...NABILA, pose: "stand", x: 500, y: 620, s: 1.75, shoes: "sneakers", look: 1, eyes: "happy", mouth: "smile", armR: [[15.6, -40], [34, -34], [60, -30]], rHand: "open", armL: [[-15.6, -40], [-22, -18], [-20, 2]] });
  b += person({ ...FATIMA, pose: "stand", x: 740, y: 620, s: 1.75, shoes: "sneakers", look: -1, eyes: "happy", mouth: "smile", armL: [[-15.6, -40], [-34, -34], [-62, -30]], lHand: "open", armR: [[15.6, -40], [24, -18], [20, 2]], bag: "#6d4c41" });
  return b;
});
function avatar(opts, bg) {
  return `<defs><clipPath id="cc"><circle cx="100" cy="100" r="100"/></clipPath></defs><g clip-path="url(#cc)"><circle cx="100" cy="100" r="100" fill="${bg}"/><g transform="translate(100 238) scale(1.7)">${person({ ...opts, pose: "bust", x: 0, y: 0, s: 1, eyes: "happy", mouth: "smile", shadow: false })}</g></g>`;
}
for (const [name, opts, bg, alt] of [["nabila", NABILA, "#fff0f3", "Nabila"], ["fatima", FATIMA, "#fff3e3", "Fatima"]]) pic("sabah-al-khayr", name, alt, () => avatar(opts, bg), [200, 200]);

// ── lesson 2: two evenings ───────────────────────────────────────────────────────────
const redGhutra = `<path d="M-13.4 -3 C-14.6 -24 14.6 -24 13.4 -3 L17 16 L-17 16 Z" fill="${C.checks("#ffffff", "#c0392b", 4)}" stroke="#c0392b" stroke-width="1"/><ellipse cx="0" cy="-12.6" rx="12.4" ry="3" fill="none" stroke="#1b1b1b" stroke-width="2.4"/>`;
const whiteGhutra = `<path d="M-13.4 -3 C-14.6 -24 14.6 -24 13.4 -3 L17 16 L-17 16 Z" fill="#ffffff" stroke="#e0e0e0" stroke-width="1"/><ellipse cx="0" cy="-12.6" rx="12.4" ry="3" fill="none" stroke="#1b1b1b" stroke-width="2.4"/>`;
const night = (extra = "") => `<rect width="1200" height="640" fill="${C.vgrad("#17224a", "#3b4a7d")}"/><circle cx="1040" cy="100" r="42" fill="#f9f3d3"/><circle cx="1058" cy="90" r="38" fill="#26325c"/>` + Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 97) % 1100 + 30}" cy="${(i * 53) % 250 + 20}" r="${1 + (i % 3) * 0.6}" fill="#ffffff" opacity=".7"/>`).join("") + extra + `<rect y="560" width="1200" height="80" fill="#3d4352"/>`;
pic("masa-al-khayr", "adnan-khalid-scene", "Am Abend vor der Moschee: Adnan im weißen Gewand mit rot-weißem Kopftuch und Khalid mit Bart und weißem Kopftuch begrüßen sich; die Minarette sind beleuchtet.", () => {
  let b = night(`<g fill="#2a3359"><rect x="60" y="300" width="380" height="260"/><path d="M80 300 C80 220 250 220 250 300 Z"/><rect x="420" y="160" width="26" height="400"/><path d="M416 160 L433 100 L450 160 Z"/><rect x="40" y="200" width="22" height="360"/></g><g fill="#ffd966"><rect x="120" y="360" width="30" height="50" rx="14"/><rect x="200" y="360" width="30" height="50" rx="14"/><rect x="280" y="360" width="30" height="50" rx="14"/><rect x="422" y="200" width="8" height="16"/><rect x="422" y="240" width="8" height="16"/></g>`);
  b += person({ skin: "tan", hair: "short", hairColor: "#1b1b1b", cap: redGhutra, top: { kind: "galabeya", color: "#fdfefe" }, pose: "stand", x: 640, y: 628, s: 1.75, shoes: "slippers", shoeColor: "#8d6e63", look: 1, eyes: "happy", mouth: "smile", armR: [[17, -40], [36, -34], [60, -30]], rHand: "open" });
  b += person({ skin: "mid", hair: "short", hairColor: "#1b1b1b", facial: "beard", facialColor: "#1b1b1b", cap: whiteGhutra, top: { kind: "galabeya", color: "#fdfefe" }, pose: "stand", x: 880, y: 628, s: 1.75, shoes: "slippers", shoeColor: "#8d6e63", look: -1, eyes: "happy", mouth: "smile", armL: [[-17, -40], [-36, -34], [-62, -30]], lHand: "open" });
  return b;
});
pic("masa-al-khayr", "nazik-dina-scene", "Abends auf einer Straße: Nazik mit Kopftuch und Umhängetasche und Dina mit kurzen Haaren und Umhängetasche begrüßen sich unter einer Straßenlaterne.", () => {
  let b = night(`<g fill="#2a3359"><rect x="60" y="260" width="200" height="300"/><rect x="300" y="200" width="240" height="360"/><rect x="900" y="240" width="220" height="320"/></g><g fill="#ffd966">${[[90, 300], [150, 300], [90, 380], [150, 380], [330, 250], [400, 250], [470, 250], [330, 340], [400, 340], [930, 290], [1000, 290], [1070, 290]].map(([x, y]) => `<rect x="${x}" y="${y}" width="34" height="48" rx="3"/>`).join("")}</g><g><rect x="596" y="190" width="10" height="370" fill="#37474f"/><path d="M570 190 H632" stroke="#37474f" stroke-width="8"/><ellipse cx="601" cy="188" rx="30" ry="14" fill="#ffe27a"/></g><path d="M520 560 L690 560 L760 640 L450 640 Z" fill="#ffe27a" opacity=".22"/>`);
  b += person({ kind: "woman", skin: "light", hijab: { color: "#2e86c1" }, top: { kind: "blouse", color: "#f4f6f7" }, legs: { kind: "longskirt", color: "#5d4037" }, pose: "stand", x: 500, y: 628, s: 1.75, shoes: "formal", look: 1, eyes: "happy", mouth: "smile", armR: [[15.6, -40], [34, -34], [60, -30]], rHand: "open", bag: "#8d5a2b" });
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.shoulder("#4a2c1a"), top: { kind: "blouse", color: "#c0392b" }, legs: { kind: "jeans", color: "#2e4053" }, pose: "stand", x: 740, y: 628, s: 1.75, shoes: "sneakers", look: -1, eyes: "happy", mouth: "smile", armL: [[-15.6, -40], [-34, -34], [-62, -30]], lHand: "open", bag: "#6d4c41" });
  return b;
});

// ── lesson 3: looking for Wagdi / Susi ────────────────────────────────────────────────
const hall = () => T.room(1200, 640, { wall: "#eef0f4", floorY: 430, floor: "plain", floorColor: "#cfd5da" }) + T.windowView(60, 80, 280, 220, { sky: "day", curtains: "#7f8c8d" }) + T.framePic(880, 90, 170, 120);
pic("unit-2", "shadi-wajdi-scene", "In einer Halle: Schadi (dunkle Jacke) fragt zuerst Walid (grünes Hemd) und dann Wagdi (Mantel), ob er Wagdi ist.", () => {
  let b = hall();
  b += person({ skin: "light", hair: "short", hairColor: "#2a1a10", top: { kind: "suit", color: "#2c3e50", shirt: "#ecf0f1" }, pose: "stand", x: 330, y: 625, s: 1.7, legs: { kind: "trousers", color: "#2c3e50" }, shoes: "formal", look: 1, eyes: "open", mouth: "open", armR: [[17, -40], [34, -44], [52, -56]], rHand: "open" });
  b += person({ skin: "mid", hair: "short", hairColor: "#5d4037", top: { kind: "shirt", color: "#27ae60" }, pose: "stand", x: 640, y: 625, s: 1.7, legs: { kind: "jeans", color: "#2e4053" }, shoes: "sneakers", look: -1, eyes: "open", mouth: "smile", armL: [[-17, -40], [-28, -26], [-24, -14]] });
  b += person({ skin: "light", hair: "short", hairColor: "#5d4037", top: { kind: "shirt", color: "#f5f5f5", fill: C.checks("#f5f5f5", "#a04000", 10) }, outer: { color: "#a0522d", long: true, pockets: true }, pose: "stand", x: 920, y: 625, s: 1.7, legs: { kind: "trousers", color: "#4e342e" }, shoes: "formal", look: -1, eyes: "happy", mouth: "smile" });
  return b;
});
pic("unit-2", "teriz-suzi-scene", "In einer Halle: Teresa (Locken, Brille) fragt zuerst Esther (lange Haare) und dann Susi (dunkler Bob), ob sie Susi ist.", () => {
  let b = hall();
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.curly("#3e2723"), glasses: true, top: { kind: "blouse", color: "#d35400" }, pose: "stand", x: 330, y: 625, s: 1.7, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: 1, eyes: "open", mouth: "open", armR: [[15.6, -40], [34, -44], [52, -56]], rHand: "open" });
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.long("#6d4c41"), top: { kind: "blouse", color: "#7986cb" }, pose: "stand", x: 640, y: 625, s: 1.7, legs: { kind: "jeans", color: "#2e4053" }, shoes: "sneakers", look: -1, eyes: "open", mouth: "smile", armL: [[-15.6, -40], [-28, -26], [-24, -14]] });
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.shoulder("#1b1b1b"), top: { kind: "blouse", color: "#c0392b" }, pose: "stand", x: 920, y: 625, s: 1.7, legs: { kind: "longskirt", color: "#4a235a" }, shoes: "formal", look: -1, eyes: "happy", mouth: "smile" });
  return b;
});

// ── lesson 4: «Who are you?» – one asker, six encounters ───────────────────────────────
const M = (hc, top, o = {}) => ({ skin: ["light", "mid", "tan"][(top.length) % 3], hair: ["short", "side", "curly"][hc.length % 3], hairColor: hc, top: { kind: "shirt", color: top }, legs: { kind: "trousers", color: "#34495e" }, ...o });
const F = (hair, top, o = {}) => ({ kind: "woman", skin: ["light", "mid", "fair"][top.length % 3], hair, top: { kind: "blouse", color: top }, legs: { kind: "jeans", color: "#2e4053" }, ...o });
pic("unit-2", "meet-scene", "Ein junger Mann (dunkle Locken) fragt nacheinander: einen Mann, eine Frau, zwei Männer, zwei Frauen, drei Männer und drei Frauen – „Wer bist du? / Wer seid ihr?“", () => {
  let b = T.room(1200, 800, { wall: "#f1ede2", floorY: 470, floor: "plain", floorColor: "#d5ccb9" });
  b += T.windowView(60, 60, 220, 180, { sky: "day", curtains: "#a04000" }) + T.framePic(940, 70, 160, 110);
  const row = (y, s, groups) => groups.map(([cx, arr]) => arr.map((o, i) => person({ ...o, pose: "stand", x: cx + (i - (arr.length - 1) / 2) * 92 * s, y, s, shoes: "sneakers", look: -0.6, mouth: "smile", eyes: "happy" })).join("")).join("");
  b += row(520, 1.15, [[470, [M("#a05a2c", "#e67e22")]], [700, [F(WOMEN_HAIR.shoulder("#5a3a22"), "#8e44ad")]], [930, [M("#1b1b1b", "#5d6d7e"), M("#3b2417", "#27ae60")]]]);
  b += row(790, 1.3, [[470, [F(WOMEN_HAIR.long("#2a1a10"), "#e84393"), F(WOMEN_HAIR.ponytail("#6d4c41"), "#16a085")]], [740, [M("#2a1a10", "#2e86c1"), M("#5a3a22", "#c0392b"), M("#1b1b1b", "#d4ac0d")]], [1020, [F(WOMEN_HAIR.bun("#3e2723"), "#f4d03f"), F(WOMEN_HAIR.curly("#1b1b1b"), "#5dade2"), F(WOMEN_HAIR.long("#8d6e4a"), "#a04000")]]]);
  b += person({ skin: "light", hair: "curly", hairColor: "#1b1b1b", top: { kind: "sweater", color: "#263238" }, pose: "stand", x: 170, y: 640, s: 1.6, legs: { kind: "jeans", color: "#2e4053" }, shoes: "sneakers", look: 1, eyes: "open", mouth: "open", armR: [[17, -40], [36, -48], [56, -62]], rHand: "open" });
  return b;
}, [1200, 800]);

// ── build ──────────────────────────────────────────────────────────────────
if (require.main === module) {
  const filter = process.argv[2];
  const out = [];
  for (const p of PICS) {
    if (filter && !p.name.includes(filter)) continue;
    C.begin();
    out.push(C.save(ROOT, `images/a1/${p.dir}/${p.name}.svg`, C.svg(p.size[0], p.size[1], p.alt, p.draw())));
  }
  console.log(out.length + " pictures");
}
module.exports = { PICS };
