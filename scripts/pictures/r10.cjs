// Review «مُرَاجَعَةٌ عَامَّة ٦–١٠» (book pp. 291–301): the pictures.
// node scripts/pictures/r10.cjs [name-filter]
// Boards and tables are drawn once per question, the asked cell marked.
const path = require("path");
const C = require("./lib/core.cjs");
const P = require("./lib/people.cjs");
const T = require("./lib/props.cjs");
const { H } = require("./l20.cjs");

const ROOT = path.join(__dirname, "..", "..");
const DIR = "images/a1/unit-10/review";
const W = 400, HH = 300;
const { person, WOMEN_HAIR, zzz } = P;
const { tone, f1 } = C;
const { nameTag, numText, puff, bigSun, rain, flake, puddle, splash, tree, skyline, sailboat, gull, flower } = H;

const PICS = [];
const pic = (name, alt, draw, size, view) => PICS.push({ name, alt, draw, size, view });

// ── small things ───────────────────────────────────────────────────────────
const plane = (x, y, s = 1, c = "#1c2a3a") => `<g transform="translate(${x} ${y}) rotate(22) scale(${s})" fill="${c}"><ellipse cx="0" cy="0" rx="26" ry="4.8"/><path d="M-4 -2 L-13 -24 L-6 -24 L9 -2 Z M-4 2 L-13 24 L-6 24 L9 2 Z M-21 -1 L-28 -11 L-23 -11 L-15 -1 Z M-21 1 L-28 11 L-23 11 L-15 1 Z"/></g>`;
/** An open umbrella held at (hx, hy) (hip units); canopy radius r. */
const umbrella = (hx, hy, r = 60, c = "#2e86c1") => {
  const q = (k) => f1(hy - r * k);
  return `<path d="M${hx} ${hy + 14} L${hx} ${q(1.5)}" stroke="#37474f" stroke-width="2.6"/><path d="M${hx} ${hy + 14} q0 6 -5 6 q-5 0 -5 -5" stroke="#37474f" stroke-width="2.6" fill="none"/>`
    + `<path d="M${hx - r} ${q(0.95)} C${f1(hx - r * 0.9)} ${q(2)} ${f1(hx + r * 0.9)} ${q(2)} ${hx + r} ${q(0.95)} Q${f1(hx + r * 0.75)} ${q(1.08)} ${f1(hx + r * 0.5)} ${q(0.95)} Q${f1(hx + r * 0.25)} ${q(1.08)} ${hx} ${q(0.95)} Q${f1(hx - r * 0.25)} ${q(1.08)} ${f1(hx - r * 0.5)} ${q(0.95)} Q${f1(hx - r * 0.75)} ${q(1.08)} ${hx - r} ${q(0.95)} Z" fill="${c}"/>`
    + `<path d="M${hx} ${q(1.74)} L${f1(hx - r * 0.5)} ${q(0.95)} M${hx} ${q(1.74)} L${f1(hx + r * 0.5)} ${q(0.95)}" stroke="${tone(c, -0.2)}" stroke-width="1.6" fill="none"/><path d="M${hx} ${q(1.74)} V${q(1.88)}" stroke="#37474f" stroke-width="3"/>`;
};
const sunHat = (c = "#f5deb3", band = "#e74c3c") => `<ellipse cx="0" cy="-8" rx="23" ry="5.4" fill="${c}"/><path d="M-11.6 -8 C-12 -23 12 -23 11.6 -8 Z" fill="${c}"/><path d="M-11.6 -11 C-6 -13 6 -13 11.6 -11 L11.4 -8.4 C6 -10 -6 -10 -11.4 -8.4 Z" fill="${band}"/>`;
const headphones = (c = "#e74c3c") => `<path d="M-12.6 -1 C-13 -22 13 -22 12.6 -1" stroke="#263238" stroke-width="2.6" fill="none"/><rect x="-15.4" y="-5" width="6" height="11" rx="2.6" fill="${c}"/><rect x="9.4" y="-5" width="6" height="11" rx="2.6" fill="${c}"/>`;
const note = (x, y, s = 1, c = "#8e44ad") => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><ellipse cx="0" cy="0" rx="5" ry="3.6" transform="rotate(-20)"/><rect x="3.4" y="-20" width="2" height="20"/><path d="M5.4 -20 q8 4 6 12" stroke="${c}" stroke-width="2" fill="none"/></g>`;
const cross = (x, y, r = 18) => `<path d="M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}" stroke="#ffffff" stroke-width="13" stroke-linecap="round"/><path d="M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}" stroke="#e53935" stroke-width="8" stroke-linecap="round"/>`;
const ballBeach = (x, y, r = 16) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#ffffff"/><path d="M0 ${-r} A${r} ${r} 0 0 1 ${r} 0 L0 0 Z" fill="#e74c3c"/><path d="M0 ${r} A${r} ${r} 0 0 1 ${-r} 0 L0 0 Z" fill="#3498db"/><path d="M${-r} 0 A${r} ${r} 0 0 1 0 ${-r} L0 0 Z" fill="#f4d03f"/><circle r="${r}" fill="none" stroke="#d5d8dc" stroke-width="1.4"/></g>`;
const football = (x, y, r = 10) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#ffffff" stroke="#37474f" stroke-width="1.4"/><path d="M0 ${-r * 0.4} L${r * 0.38} ${-r * 0.12} L${r * 0.24} ${r * 0.32} L${-r * 0.24} ${r * 0.32} L${-r * 0.38} ${-r * 0.12} Z" fill="#263238"/></g>`;
const racket = (x, y, s = 1, a = 0, c = "#e74c3c") => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><rect x="-2.6" y="6" width="5.2" height="30" rx="2.4" fill="#37474f"/><ellipse cx="0" cy="-14" rx="15" ry="19" fill="#ffffff" fill-opacity=".35"/><g stroke="#b0bec5" stroke-width=".9">${[-10, -5, 0, 5, 10].map((d) => `<path d="M${d} -31 V3"/><path d="M-14 ${-14 + d} H14"/>`).join("")}</g><ellipse cx="0" cy="-14" rx="15" ry="19" fill="none" stroke="${c}" stroke-width="3.6"/></g>`;
const tennisBall = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d4e157"/><path d="M${x - r * 0.8} ${y - r * 0.5} Q${x} ${y} ${x - r * 0.4} ${y + r * 0.9}" stroke="#ffffff" stroke-width="1.4" fill="none"/>`;
const laptopBack = (x, y, s = 1) => C.at(x, y, s, `<path d="M-44 0 L44 0 L40 -58 L-40 -58 Z" fill="#b0bec5"/><path d="M-44 0 L44 0 L40 -58 L-40 -58 Z" fill="none" stroke="#90a4ae" stroke-width="2"/><circle cx="0" cy="-30" r="7" fill="#cfd8dc"/><rect x="-54" y="0" width="108" height="6" rx="3" fill="#78909c"/>`);
/** A vacuum cleaner: the body on the floor at (x, y), the wand up to the hand at (hx, hy) (same units). */
const vacuum = (x, y, hx, hy, c = "#e74c3c") => {
  const nx = hx - 34, ny = y;
  return `<path d="M${hx} ${hy} L${nx} ${ny - 6}" stroke="#78909c" stroke-width="4" stroke-linecap="round"/><rect x="${nx - 22}" y="${ny - 8}" width="44" height="9" rx="3" fill="#455a64"/><path d="M${hx - 6} ${hy + 18} C${hx - 40} ${hy + 30} ${x + 30} ${y - 50} ${x + 10} ${y - 24}" stroke="#37474f" stroke-width="3.4" fill="none"/>`
    + `<ellipse cx="${x}" cy="${y - 16}" rx="26" ry="16" fill="${c}"/><rect x="${x - 26}" y="${y - 16}" width="52" height="12" rx="5" fill="${tone(c, -0.15)}"/><circle cx="${x - 16}" cy="${y}" r="5.4" fill="#37474f"/><circle cx="${x + 16}" cy="${y}" r="5.4" fill="#37474f"/>`;
};
const AR_DIG = (s) => String(s).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);

// ── تدريب (٣): the arrivals boards (one per question, the asked cell marked) ─
const BOARD = {
  a: [["٢٥٩", "سِيدْنِي", "٩:١٥ PM", "١٢"], ["٤٢٩", "تُورُنْتُو", "٨:٣٠ PM", "١٠"], ["٢٦٧", "الْقَاهِرَة", null, null], ["١٩٨", "طُوكْيُو", "١٢:٢٠ PM", "٤"], ["٨٢١", "بَرْشَلُونَة", null, null], ["٦٧٢", "لُوس أَنْجِلُوس", "١٠:٢٠ AM", "٦"]],
  b: [["٢٥٩", "سِيدْنِي", "٩:١٥ PM", "١٢"], ["٤٢٩", "تُورُنْتُو", null, null], ["٢٦٧", "الْقَاهِرَة", "٦:٠٠ AM", "٧"], ["١٩٨", "طُوكْيُو", null, null], ["٨٢١", "بَرْشَلُونَة", "٧:٢٠ PM", "٢"], ["٦٧٢", "لُوس أَنْجِلُوس", null, null]],
};
function board(rows, who, mark) {
  const COLS = [[778, 148, "رَقْمُ الرِّحْلَةِ"], [565, 250, "الْوُصُولُ مِنْ"], [333, 186, "الْوَقْتُ"], [144, 160, "الْبَوَّابَةُ"]];
  let b = `<rect width="900" height="560" rx="26" fill="#dfe6ec"/><rect x="18" y="18" width="864" height="524" rx="22" fill="#162232"/><rect x="28" y="28" width="844" height="504" rx="16" fill="#1f3048"/>`;
  b += `<path d="M28 44 Q28 28 44 28 L856 28 Q872 28 872 44 L872 96 L28 96 Z" fill="#f4b400"/>`;
  b += C.arText(844, 76, 36, "الْوُصُولُ", { anchor: "start", weight: "bold", fill: "#162232" }) + plane(680, 60, 1.2) + C.latin(330, 74, 24, "ARRIVALS", { fill: "#162232" });
  b += `<rect x="50" y="44" width="150" height="40" rx="20" fill="#162232"/>` + C.arText(125, 73, 24, `طَالِب (${who})`, { weight: "bold", fill: "#f4b400" });
  for (const [x, , t] of COLS) b += C.arText(x, 140, 24, t, { weight: "bold", fill: "#90caf9" });
  b += `<path d="M44 158 H856" stroke="#3d5a80" stroke-width="2"/>`;
  rows.forEach((r, i) => {
    const y = 200 + i * 56;
    const rowOn = mark && mark[0] === i;
    if (rowOn) b += `<rect x="46" y="${y - 32}" width="808" height="54" rx="12" fill="#f4b400" opacity=".22"/>`;
    r.forEach((v, c) => {
      const [cx, w] = COLS[c];
      if (v == null) {
        const on = rowOn && mark[1] === c;
        b += `<rect x="${cx - w / 2}" y="${y - 26}" width="${w}" height="42" rx="9" fill="${on ? "#fff3c4" : "none"}" stroke="${on ? "#f4b400" : "#f6c453"}" stroke-width="${on ? 4 : 2}" ${on ? "" : `stroke-dasharray="6 5"`}/>` + C.arText(cx, y + 8, 30, "؟", { weight: "bold", fill: on ? "#c0392b" : "#f6c453" });
      } else {
        b += `<rect x="${cx - w / 2}" y="${y - 26}" width="${w}" height="42" rx="9" fill="#132031"/><path d="M${cx - w / 2 + 6} ${y - 5} H${cx + w / 2 - 6}" stroke="#0c1622" stroke-width="1.4"/>`;
        b += c === 1 ? C.arText(cx, y + 6, 26, v, { weight: "bold", fill: "#ffffff" }) : numText(cx, y + 6, 26, v, { fill: c === 0 ? "#ffd54f" : "#ffffff" });
      }
    });
  });
  return b;
}
const ASK = { a: [[2, 2], [2, 3], [4, 2], [4, 3]], b: [[1, 2], [1, 3], [3, 2], [3, 3], [5, 2], [5, 3]] };
for (const who of ["a", "b"]) ASK[who].forEach((m, n) => {
  const city = BOARD[who][m[0]][1], what = m[1] === 2 ? "die Zeit" : "das Gate";
  pic(`board-${who}-${n + 1}`, `Die Ankunftstafel von Student (${who === "a" ? "أ" : "ب"}); gefragt: ${what} des Flugs aus ${city}.`, () => board(BOARD[who], who === "a" ? "أ" : "ب", m), [900, 560]);
});

// ── تدريب (٤): six pictures ─────────────────────────────────────────────────
pic("e4-1", "Es regnet: Eine Frau mit Kopftuch und ein Mädchen gehen mit Regenschirmen über die nasse Straße.", () => {
  let b = H.sky("#77838f", "#c0c9d1");
  b += skyline(232, { c: "#96a2ad", seed: 7, mosque: 0.72, win: "#b8c3cc" });
  b += puff(60, 34, 1.3, "#606c78") + puff(220, 22, 1.6, "#5a6570") + puff(370, 40, 1.3, "#65707b");
  b += `<rect y="232" width="400" height="68" fill="#626e78"/><rect y="232" width="400" height="4" fill="#7d8994"/>`;
  b += puddle(90, 280, 44) + puddle(330, 290, 34);
  b += rain(-10, 50, 420, 300, 150, { dx: -3, dy: 17, seed: 31 });
  b += person({ kind: "girl", skin: "light", hair: WOMEN_HAIR.ponytail("#3e2723"), pose: "walk", x: 140, y: 290, s: 0.82, top: { kind: "sweater", color: "#f48fb1" }, outer: { color: "#f4d03f", long: true, pockets: true }, legs: { kind: "trousers", color: "#5d6d7e" }, shoes: "formal", shoeColor: "#c0392b", look: 1, eyes: "happy", mouth: "grin",
    armR: [[15.6, -40], [24, -44], [22, -60]], held: umbrella(22, -60, 44, "#e74c3c"), armL: [[-15.6, -40], [-22, -18], [-20, 2]], shadow: false });
  b += person({ kind: "woman", skin: "mid", hijab: { color: "#5d6d7e" }, pose: "walk", x: 252, y: 292, s: 1.04, top: { kind: "sweater", color: "#a04000" }, outer: { color: "#c9a66b", long: true, pockets: true }, legs: { kind: "longskirt", color: "#4e342e" }, shoes: "formal", shoeColor: "#3e2723", look: -0.6, mouth: "smile",
    armL: [[-15.6, -40], [-24, -44], [-22, -62]], held: umbrella(-22, -62, 62, "#2e86c1"), armR: [[15.6, -40], [22, -18], [20, 2]], shadow: false });
  b += splash(262, 290, 0.8) + rain(-10, 140, 420, 300, 30, { dx: -3, dy: 17, seed: 37, w: 2.2 });
  return b;
});

pic("e4-2", "Am Morgen: Rauf sitzt am Tisch am Fenster und frühstückt – Tee, Eier, Brot. Die Uhr zeigt sieben.", () => {
  let b = T.room(W, HH, { wall: "#fdf0dc", floorY: 258, floorColor: "#c49a72" });
  b += T.windowView(24, 34, 132, 124, { sky: "dawn", curtains: "#e59866" });
  b += T.wallClock(338, 62, 24, 7, 0) + T.lightBeam(40, 150, 30, 120, 260, 258);
  b += person({ skin: "mid", hair: "short", hairColor: "#2a1a10", facial: "mustache", pose: "sitFront", x: 240, y: 214, s: 1.05, top: { kind: "sweater", color: "#2e86c1", fill: C.stripes("#2e86c1", "#85c1e9", 12, 5) }, legs: { kind: "trousers", color: "#34495e" }, look: -0.4, eyes: "happy", mouth: "chew",
    armR: [[17, -40], [30, -22], [14, -50]], held: `<ellipse cx="14" cy="-58" rx="9" ry="5" fill="#e0a052" transform="rotate(-30 14 -58)"/>`, armL: [[-17, -40], [-30, -18], [-36, -4]] });
  b += T.table(240, 220, 250, 40, { color: "#b07a48", cloth: "#fdfefe" });
  b += T.teapot(160, 214, "#e74c3c") + T.plate(232, 216, "eggs", 1.3) + T.teacup(286, 214, 1.1) + T.glass(318, 214, "#f39c12", 1) + `<g transform="translate(196 214)"><path d="M-14 0 L14 0 L10 -8 L-10 -8 Z" fill="#a0522d"/><ellipse cx="-4" cy="-10" rx="8" ry="4" fill="#e0a052"/><ellipse cx="6" cy="-11" rx="7" ry="4" fill="#d4943f"/></g>`;
  return b;
});

pic("e4-3", "Ali sitzt im Schlafanzug im Bett, streckt sich und gähnt; der Wecker klingelt.", () => {
  let b = T.room(W, HH, { wall: "#e8eaf6", floorY: 252, floorColor: "#b39274" });
  b += T.windowView(150, 30, 110, 96, { sky: "dawn", curtains: "#7986cb" });
  const bd = T.bed(70, 196, 240, { blanket: "#7986cb", blanketPattern: C.dots("#7986cb", "#c5cae9", 14, 3) });
  b += bd.back;
  b += person({ skin: "light", hair: "messy", hairColor: "#3b2a20", pose: "bust", x: 130, y: 214, s: 1.0, top: { kind: "pyjama", color: "#5b8fcb", fill: C.stripes("#5b8fcb", "#d6eaf8", 9, 4) }, eyes: "closed", mouth: "yawn",
    armR: [[17, -40], [32, -70], [24, -98]], rHand: "open", armL: [[-17, -40], [-32, -70], [-24, -98]], lHand: "open" });
  b += bd.front + T.nightstand(326, 204, { lamp: true, clock: true }) + `<g stroke="#e74c3c" stroke-width="2.4" stroke-linecap="round"><path d="M356 180 l-6 -6 M372 180 l6 -6 M364 176 v-9"/></g>`;
  return b;
});

pic("e4-4", "In der Klasse: Mustafa sitzt vorne und schreibt in sein Heft; die anderen lesen.", () => {
  let b = T.room(W, HH, { wall: "#eaf2e3", floorY: 262, floor: "tiles", floorColor: "#e3dccf" });
  b += T.blackboard(40, 22, 170, 80, "letters") + T.framePic(270, 30, 70, 52);
  const desk = (x, y, w) => `<rect x="${x - w / 2}" y="${y - 6}" width="${w}" height="10" rx="3" fill="#c49a72"/><rect x="${x - w / 2 + 6}" y="${y + 4}" width="${w - 12}" height="44" rx="3" fill="#a5713f"/>`;
  const kid = (o) => person({ pose: "sitFront", top: { kind: "shirt", color: "#ffffff" }, ...o });
  // back row
  b += kid({ kind: "girl", skin: "light", hair: WOMEN_HAIR.ponytail("#3e2723"), x: 110, y: 168, s: 0.74, top: { kind: "blouse", color: "#f8f9f9" }, outer: { color: "#5d6d7e" }, eyes: "down", lookY: 2, armR: [[15.6, -40], [18, -16], [6, -6]], armL: [[-15.6, -40], [-18, -16], [-6, -6]] });
  b += kid({ kind: "boy", skin: "mid", hair: "short", hairColor: "#1b1b1b", x: 210, y: 168, s: 0.74, outer: { color: "#5d6d7e" }, look: 0.6, mouth: "smile", armR: [[17, -40], [20, -16], [8, -6]], armL: [[-17, -40], [-20, -16], [-8, -6]] });
  b += kid({ kind: "girl", skin: "fair", hair: WOMEN_HAIR.bun("#6d4c41"), x: 310, y: 168, s: 0.74, top: { kind: "blouse", color: "#f8f9f9" }, outer: { color: "#5d6d7e" }, eyes: "down", lookY: 2, armR: [[15.6, -40], [18, -16], [6, -6]], armL: [[-15.6, -40], [-18, -16], [-6, -6]] });
  b += desk(110, 172, 110) + desk(260, 172, 170) + T.book(110, 166, 34, 18, "#2e86c1") + T.book(310, 166, 34, 18, "#27ae60");
  // front row: a girl reading and Mustafa writing
  b += kid({ kind: "girl", skin: "light", hair: WOMEN_HAIR.shoulder("#3e2723"), x: 116, y: 242, s: 0.9, top: { kind: "blouse", color: "#f8f9f9" }, outer: { color: "#5d6d7e" }, eyes: "down", lookY: 2, armR: [[15.6, -40], [18, -16], [6, -6]], armL: [[-15.6, -40], [-18, -16], [-6, -6]] });
  b += kid({ kind: "boy", skin: "light", hair: "side", hairColor: "#3b2a20", x: 274, y: 242, s: 0.9, outer: { color: "#5d6d7e" }, eyes: "down", lookY: 2.4, mouth: "flat", brows: "focus", armR: [[17, -40], [22, -14], [6, -4]], armL: [[-17, -40], [-22, -14], [-12, -4]] });
  b += desk(116, 246, 130) + desk(274, 246, 150) + T.book(116, 240, 40, 22, "#c0392b") + `<g transform="translate(270 240)"><rect x="-22" y="-9" width="44" height="18" fill="#ffffff" stroke="#bdc3c7"/><path d="M-16 -3 h20 M-16 2 h26" stroke="#5d6d7e" stroke-width="1.4"/><g transform="rotate(30 10 -2)"><rect x="8" y="-22" width="5" height="26" rx="1.5" fill="#f39c12"/><path d="M8 4 L10.5 10 L13 4 Z" fill="#f5cba7"/></g></g>`;
  b += nameTag(274, 278, "مُصْطَفَى", 1.05);
  return b;
}, null, [20, 20, 360, 270]);

pic("e4-5", "Fatima trägt Shorts und ein T-Shirt mit Blumen; sie steht im Garten.", () => {
  let b = H.sky("#8ed0f5", "#e8f7ff") + bigSun(340, 50, 20, { n: 12, long: 1.7 }) + puff(90, 50, 0.6);
  b += `<path d="M0 200 Q150 176 300 196 T400 190 L400 300 L0 300 Z" fill="#a5d6a7"/><rect y="236" width="400" height="64" fill="#8bc34a"/>`;
  b += `<g fill="#ffffff">${Array.from({ length: 14 }, (_, i) => `<rect x="${i * 30 + 4}" y="186" width="9" height="56" rx="3"/>`).join("")}<rect y="200" width="400" height="6"/><rect y="224" width="400" height="6"/></g>`;
  b += [[40, 286, "#e74c3c"], [70, 294, "#f4d03f"], [330, 288, "#ec407a"], [362, 296, "#ab47bc"]].map(([x, y, c]) => flower(x, y, 0.9, c)).join("");
  const tee = `<g transform="translate(0 -30)">${[[-6, -2, "#e74c3c"], [5, -5, "#f4d03f"], [2, 5, "#ec407a"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4" fill="${c}"/><circle cx="${x}" cy="${y}" r="1.5" fill="#fff8e1"/>`).join("")}</g>`;
  b += person({ kind: "girl", skin: "light", hair: WOMEN_HAIR.shoulder("#4a2c1a"), pose: "apart", x: 200, y: 290, s: 1.2, top: { kind: "tshirt", color: "#fdfefe" }, legs: { kind: "shorts", color: "#5dade2" }, shoes: "sneakers", shoeColor: "#e74c3c", eyes: "happy", mouth: "grin",
    armR: [[15.6, -40], [22, -18], [24, 2]], armL: [[-15.6, -40], [-22, -18], [-24, 2]], front: tee + `<rect x="-14" y="-88" width="6" height="3" rx="1.5" fill="#ec407a" transform="rotate(-20 -11 -86.5)"/><rect x="8" y="-88" width="6" height="3" rx="1.5" fill="#ec407a" transform="rotate(20 11 -86.5)"/>` });
  return b;
});

pic("e4-6", "Suad sitzt im Sessel und sieht fern, ein kleines Mädchen schaut mit; das Buch liegt zu auf dem Tisch.", () => {
  let b = T.room(W, HH, { wall: "#f6e7d8", floorY: 248, floorColor: "#b98a5e" });
  b += T.framePic(40, 40, 70, 52) + T.plant(28, 250, 1);
  b += T.tv(330, 128, 100);
  const ac = T.armchair(0, 0, "#16a085", 1);
  b += C.at(150, 214, 1.05, ac.back);
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.long("#3e2723"), pose: "sitFront", x: 150, y: 214, s: 1.05, top: { kind: "blouse", color: "#f5b7b1" }, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", shoeColor: "#6d4c41", look: 1, eyes: "open", mouth: "smile",
    armR: [[15.6, -40], [30, -30], [44, -38]], held: `<rect x="40" y="-48" width="8" height="18" rx="2" fill="#37474f" transform="rotate(-50 44 -38)"/>`, armL: [[-15.6, -40], [-22, -18], [-8, -6]] });
  b += C.at(150, 214, 1.05, ac.front);
  b += `<rect x="200" y="244" width="40" height="22" rx="9" fill="#f39c12"/>` + person({ kind: "girl", skin: "fair", hair: WOMEN_HAIR.bun("#3e2723"), pose: "sitFront", x: 220, y: 244, s: 0.66, top: { kind: "tshirt", color: "#ab47bc" }, legs: { kind: "trousers", color: "#5c6bc0" }, look: 1, eyes: "happy", mouth: "grin", armR: [[15.6, -40], [22, -18], [8, -6]], armL: [[-15.6, -40], [-22, -18], [-8, -6]] });
  b += `<rect x="12" y="200" width="52" height="8" rx="3" fill="#8d6e63"/><rect x="20" y="208" width="6" height="40" fill="#6d4c41"/><rect x="50" y="208" width="6" height="40" fill="#6d4c41"/>` + T.bookClosed(18, 200, 34, 7, "#c0392b") + T.mug(52, 196, "#ffffff", 0.7, false);
  b += `<g transform="translate(330 155)"><circle cx="-14" cy="-6" r="10" fill="#ffeb3b"/><circle cx="-17" cy="-8" r="1.6" fill="#333"/><circle cx="-11" cy="-8" r="1.6" fill="#333"/><path d="M-18 -3 Q-14 1 -10 -3" stroke="#333" stroke-width="1.4" fill="none"/><circle cx="14" cy="2" r="8" fill="#ff8a65"/></g>`;
  return b;
});

// ── تدريب (٥): four pictures ─────────────────────────────────────────────────
pic("e5-1", "Eine Frau mit Brille fährt Auto.", () => {
  let b = H.sky("#9fd3f5", "#e3f4ff") + puff(80, 50, 0.7) + puff(300, 36, 0.5);
  b += tree(40, 214, 0.8, { crown: "#66bb6a" }) + tree(360, 210, 0.9, { crown: "#4caf50" }) + skyline(214, { c: "#d7c4a8", seed: 11, mosque: null, op: 0.6 });
  b += `<rect y="214" width="400" height="86" fill="#8f9498"/><rect y="210" width="400" height="8" fill="#cfc3ad"/>${Array.from({ length: 7 }, (_, k) => `<rect x="${k * 60 + 8}" y="280" width="34" height="4" fill="#ffffff" opacity=".8"/>`).join("")}`;
  const car = T.car(200, 270, "#e74c3c", 1);
  b += car.back;
  const [sx, sy] = car.seat;
  const win = C.clip(`<path d="M148 208 C160 184 170 180 196 180 L236 180 C252 180 262 190 272 208 Z"/>`);
  b += `<g clip-path="${win}">` + person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.shoulder("#4a2c1a"), glasses: true, pose: "bust", x: sx + 2, y: 243, s: 0.74, top: { kind: "blouse", color: "#8e44ad" }, look: 1, mouth: "smile", armR: [[15.6, -40], [34, -40], [46, -52]], armL: [[-15.6, -40], [10, -44], [40, -54]] }) + `<ellipse cx="232" cy="204" rx="4" ry="12" fill="none" stroke="#263238" stroke-width="3.4"/></g>`;
  b += car.front;
  return b;
});

pic("e5-2", "Eine Frau im Kostüm geht mit ihrer Tasche an Schaufenstern vorbei zur Arbeit.", () => {
  let b = `<rect width="400" height="300" fill="#e8dcc8"/>`;
  for (const x of [20, 214]) b += `<rect x="${x}" y="30" width="166" height="190" rx="4" fill="#5d4037"/><rect x="${x + 8}" y="38" width="150" height="174" fill="${C.vgrad("#d6eaf8", "#aed6f1")}"/><path d="M${x + 30} 60 L${x + 70} 40 M${x + 40} 110 L${x + 120} 60 M${x + 90} 190 L${x + 150} 150" stroke="#ffffff" stroke-width="6" opacity=".55"/>`;
  b += `<g transform="translate(70 180)"><path d="M-16 -70 L16 -70 L22 0 L-22 0 Z" fill="#c0392b"/><circle cx="0" cy="-80" r="9" fill="#ecf0f1"/></g><g transform="translate(140 180)"><path d="M-14 -70 L14 -70 L20 0 L-20 0 Z" fill="#2e86c1"/><circle cx="0" cy="-80" r="9" fill="#ecf0f1"/></g><g transform="translate(300 160)"><rect x="-26" y="-20" width="52" height="40" rx="6" fill="#8e44ad"/><path d="M-12 -20 q12 -16 24 0" stroke="#5b2c6f" stroke-width="3" fill="none"/></g>`;
  b += `<rect y="220" width="400" height="80" fill="#cfc6b6"/><rect y="220" width="400" height="5" fill="#b5ab99"/>${Array.from({ length: 8 }, (_, k) => `<path d="M${k * 56} 226 L${k * 56 - 30} 300" stroke="#bdb3a1" stroke-width="2"/>`).join("")}`;
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.shoulder("#2b1a12"), pose: "walk", x: 200, y: 290, s: 1.08, top: { kind: "suit", color: "#d5d8dc", shirt: "#1b2631" }, legs: { kind: "skirt", color: "#1b2631" }, shoes: "heels", shoeColor: "#1b2631", look: 0.8, mouth: "smile", eyes: "happy",
    armL: [[-15.6, -40], [-22, -18], [-22, 0]], held: `<rect x="-34" y="-4" width="22" height="18" rx="3" fill="#1b2631"/><path d="M-30 -4 q7 -8 14 0" stroke="#1b2631" stroke-width="2.4" fill="none"/>`, armR: [[15.6, -40], [22, -18], [24, 2]] });
  return b;
});

pic("e5-3", "Am Wochenende: Ein Mann mit Sonnenbrille geht mit seiner Frau (mit Sonnenhut) im Park spazieren.", () => {
  let b = H.sky("#8ed0f5", "#e8f7ff") + bigSun(60, 50, 18, { n: 12, long: 1.7 }) + puff(300, 46, 0.6);
  b += `<path d="M0 196 Q150 170 300 190 T400 184 L400 300 L0 300 Z" fill="#a5d6a7"/><rect y="232" width="400" height="68" fill="#8bc34a"/><path d="M110 300 L170 232 L250 232 L320 300 Z" fill="#e6d5b8"/>`;
  b += tree(330, 248, 1.15, { crown: "#4caf50" }) + tree(60, 236, 0.9, { crown: "#66bb6a" });
  b += person({ skin: "mid", hair: "short", hairColor: "#1b1b1b", glasses: "sun", pose: "walk", x: 168, y: 292, s: 1.05, top: { kind: "polo", color: "#7d3c98" }, legs: { kind: "trousers", color: "#d5c4a1" }, shoes: "formal", shoeColor: "#6d4c41", look: 0.8, mouth: "smile",
    armR: [[17, -40], [24, -18], [22, 2]], armL: [[-17, -40], [-24, -18], [-24, 2]] });
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.shoulder("#6d4c41"), cap: sunHat("#f5deb3", "#e74c3c"), pose: "walk", x: 236, y: 290, s: 1.0, top: { kind: "blouse", color: "#fdfefe" }, legs: { kind: "trousers", color: "#5d6d7e" }, shoes: "heels", shoeColor: "#6d4c41", look: -0.8, eyes: "happy", mouth: "grin",
    armR: [[15.6, -40], [22, -18], [22, 2]], armL: [[-15.6, -40], [-22, -18], [-22, 2]] });
  return b;
});

pic("e5-4", "Ein junger Mann in Sportkleidung und Turnschuhen läuft im Sportclub.", () => {
  let b = H.sky("#9fd3f5", "#e8f7ff") + puff(100, 46, 0.7) + puff(300, 30, 0.5);
  b += `<g fill="#5aa469">${Array.from({ length: 12 }, (_, i) => `<circle cx="${i * 36 + 10}" cy="${186 + (i % 3) * 4}" r="${24 + (i % 2) * 6}"/>`).join("")}</g><rect y="196" width="400" height="20" fill="#5aa469"/>`;
  b += `<rect y="212" width="400" height="88" fill="#d35400"/><g stroke="#ffffff" stroke-width="2.4"><path d="M0 236 H400 M0 264 H400 M0 292 H400"/></g>`;
  b += person({ skin: "tan", hair: "curly", hairColor: "#1b1b1b", pose: "walk", legPts: [[[-7, -2], [-20, 30], [-42, 46]], [[7, -2], [22, 30], [16, 70]]], x: 200, y: 288, s: 1.08, top: { kind: "tshirt", color: "#e74c3c" }, legs: { kind: "shorts", color: "#2c3e50" }, shoes: "sneakers", shoeColor: "#ffffff", look: 1, mouth: "open", eyes: "open", brows: "focus",
    armR: [[17, -40], [30, -26], [40, -44]], armL: [[-17, -40], [-28, -20], [-36, -2]], front: `<rect x="-11" y="-36" width="22" height="16" rx="2" fill="#ffffff"/>` + numText(0, -23, 12, "٧", { fill: "#e74c3c" }) + `<rect x="-11.6" y="-79" width="23.2" height="3.6" fill="#f4d03f"/>`, shadow: true });
  b += `<g stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity=".8"><path d="M120 170 h-30 M126 190 h-40 M118 210 h-26"/></g>`;
  return b;
});

// ── تدريب (٦): the weather table of student (أ), the asked cell marked ─────
const WT_ROWS = [["يَنَايِر", "فِبْرَايِر"], ["مَارِس", "أَبْرِيل"], ["مَايُو", "يُونْيُو"], ["يُولْيُو", "أُغُسْطُس"], ["سِبْتَمْبِر", "أُكْتُوبَر"], ["نُوفَمْبِر", "دِيسَمْبِر"]];
const WT_A = [
  [null, ["rain", "٢٩°"], ["rain", "١٤°"]],
  [["cloud", "٤°"], null, ["cloud", "٢٢°"]],
  [null, ["sun", "١٨°"], null],
  [["sun", "٢٥°"], null, ["sun", "٣٤°"]],
  [null, ["sun", "٢٤°"], null],
  [["snow", "١°"], null, ["rain", "١٨°"]],
];
const WT_ASK = [[0, 0], [1, 1], [2, 2], [2, 0], [3, 1], [4, 2], [4, 0], [5, 1]];
function wIcon(kind, x, y, s = 1) {
  let i = "";
  if (kind === "sun") i = bigSun(0, 0, 21, { n: 12, long: 1.6 });
  if (kind === "cloud") i = puff(-12, 10, 0.5, "#b0bec5", { shade: "#78909c" }) + puff(8, 0, 0.6, "#eceff1", { shade: "#b0bec5" });
  if (kind === "rain") i = puff(0, -4, 0.62, "#90a4ae", { shade: "#607d8b" }) + rain(-26, 18, 30, 40, 9, { color: "#2e86c1", dx: -3, dy: 10, w: 2.8, op: 1, seed: 4 });
  if (kind === "snow") i = puff(0, -4, 0.62, "#cfd8dc", { shade: "#90a4ae" }) + flake(-18, 26, 6, "#3498db") + flake(2, 34, 6, "#3498db") + flake(21, 24, 6, "#3498db");
  return `<g transform="translate(${x} ${y}) scale(${s})">${i}</g>`;
}
function weatherTable(mark) {
  const X0 = 30, COLW = 228, MW = 216, TOP = 30, HEAD = 100, RH = 112;
  const cityX = (c) => X0 + (2 - c) * COLW; // c: 0 Seattle (next to the months), 1 Sydney, 2 Egypt (left)
  const mx = X0 + 3 * COLW;
  let b = `<rect width="960" height="${TOP + HEAD + 6 * RH + 40}" rx="26" fill="#eef6fb"/>`;
  b += `<rect x="${X0}" y="${TOP}" width="${3 * COLW + MW}" height="${HEAD + 6 * RH}" rx="18" fill="#ffffff" stroke="#9fb8cc" stroke-width="3"/>`;
  b += `<path d="M${X0 + 18} ${TOP} H${X0 + 3 * COLW + MW - 18} Q${X0 + 3 * COLW + MW} ${TOP} ${X0 + 3 * COLW + MW} ${TOP + 18} V${TOP + HEAD} H${X0} V${TOP + 18} Q${X0} ${TOP} ${X0 + 18} ${TOP} Z" fill="#1f8a8a"/>`;
  b += C.arText(mx + MW / 2, TOP + 44, 26, "كَيْفَ حَالُ", { weight: "bold", fill: "#ffffff" }) + C.arText(mx + MW / 2, TOP + 80, 26, "الْجَوِّ فِي…؟", { weight: "bold", fill: "#ffffff" });
  ["سِيَاتِل", "سِيدْنِي", "مِصْر"].forEach((city, c) => { b += C.arText(cityX(c) + COLW / 2, TOP + 64, 34, city, { weight: "bold", fill: "#ffffff" }); });
  for (let r = 0; r <= 6; r++) b += `<path d="M${X0} ${TOP + HEAD + r * RH} H${X0 + 3 * COLW + MW}" stroke="#c5d6e3" stroke-width="2"/>`;
  for (let c = 1; c <= 3; c++) b += `<path d="M${X0 + c * COLW} ${TOP} V${TOP + HEAD + 6 * RH}" stroke="#c5d6e3" stroke-width="2"/>`;
  WT_ROWS.forEach(([m1, m2], r) => {
    const y = TOP + HEAD + r * RH;
    b += `<rect x="${mx + 4}" y="${y + 4}" width="${MW - 8}" height="${RH - 8}" rx="10" fill="#f2f7fa"/>` + C.arText(mx + MW / 2, y + 48, 28, m1, { weight: "bold", fill: "#2f2a26" }) + C.arText(mx + MW / 2, y + 88, 28, m2, { weight: "bold", fill: "#2f2a26" });
    WT_A[r].forEach((cell, c) => {
      const x = cityX(c);
      if (cell) b += wIcon(cell[0], x + COLW / 2 + 18, y + RH / 2 + 4, 1.05) + numText(x + 16, y + 34, 28, cell[1], { anchor: "start", fill: "#1f618d" });
      else {
        const on = mark && mark[0] === r && mark[1] === c;
        b += `<rect x="${x + 12}" y="${y + 10}" width="${COLW - 24}" height="${RH - 20}" rx="12" fill="${on ? "#fff3c4" : "#f8f9f9"}" stroke="${on ? "#f4b400" : "#c5d6e3"}" stroke-width="${on ? 5 : 2}" ${on ? "" : `stroke-dasharray="7 6"`}/>` + C.arText(x + COLW / 2, y + RH / 2 + 18, on ? 54 : 40, "؟", { weight: "bold", fill: on ? "#c0392b" : "#b0bec5" });
      }
    });
  });
  return b;
}
const WT_CITY = ["Seattle", "Sydney", "Ägypten"];
WT_ASK.forEach((m, n) => pic(`weather-${n + 1}`, `Die Wettertabelle von Student (أ): gefragt ist ${WT_CITY[m[1]]} im ${["Januar/Februar", "März/April", "Mai/Juni", "Juli/August", "September/Oktober", "November/Dezember"][m[0]]}.`, () => weatherTable(m), [960, 30 + 100 + 6 * 112 + 40]));

// ── تدريب (٧): the beach with names ─────────────────────────────────────────
pic("beach", "Am Strand: Sayf (in Badehose) läuft, Siham schwimmt im Meer, Abir (mit Hut, T-Shirt, Rock und Turnschuhen) und Wail (in Badehose) spielen Ball, Tahani (mit Hut, T-Shirt und Shorts) liest, Magid (mit Brille und Jeans) schreibt unter dem Sonnenschirm.", () => {
  let b = H.sky("#5bb8f0", "#d2effd", 1200, 720) + bigSun(110, 84, 36) + puff(420, 70, 1) + puff(760, 50, 0.8) + puff(1020, 96, 0.9);
  b += `<rect y="240" width="1200" height="170" fill="${C.vgrad("#1e88c7", "#6cc0ea")}"/><path d="M0 240 H1200" stroke="#e3f2fd" stroke-width="2"/>`;
  b += `<g stroke="#ffffff" stroke-width="2" fill="none" opacity=".7">${[[80, 290], [240, 270], [520, 300], [700, 276], [920, 300], [1080, 280], [400, 350], [860, 360]].map(([x, y]) => `<path d="M${x} ${y} q8 -5 16 0 q8 5 16 0"/>`).join("")}</g>`;
  b += `<g transform="translate(470 244)"><path d="M-70 0 L70 0 L58 14 L-58 14 Z" fill="#eceff1"/><rect x="-40" y="-18" width="70" height="18" rx="3" fill="#ffffff"/><rect x="-28" y="-30" width="40" height="12" rx="2" fill="#ffffff"/><g fill="#5dade2"><rect x="-34" y="-13" width="8" height="6"/><rect x="-20" y="-13" width="8" height="6"/><rect x="-6" y="-13" width="8" height="6"/><rect x="8" y="-13" width="8" height="6"/></g><rect x="-4" y="-44" width="6" height="14" fill="#e74c3c"/></g>`;
  b += sailboat(840, 272, 0.9, "#f4d03f", "#2e86c1") + gull(560, 120, 1.4) + gull(600, 140, 1) + gull(980, 170, 1.2);
  b += `<path d="M0 404 Q300 380 600 410 T1200 392 L1200 720 L0 720 Z" fill="#f3d9a4"/><path d="M0 404 Q300 380 600 410 T1200 392 L1200 420 Q900 440 600 432 T0 424 Z" fill="#e2c48b"/><path d="M0 404 Q300 380 600 410 T1200 392" stroke="#ffffff" stroke-width="5" fill="none" opacity=".75"/>`;
  // Siham swims
  b += `<g transform="translate(330 330)"><ellipse cx="0" cy="18" rx="60" ry="10" fill="#ffffff" opacity=".45"/><path d="M-34 10 C-30 -14 -10 -24 4 -12" stroke="#e0a982" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="16" cy="0" r="17" fill="#e0a982"/><path d="M0 -6 C0 -22 32 -24 34 -4 C26 -12 10 -12 0 -6 Z" fill="#3e2723"/><path d="M2 -4 C-8 6 -16 8 -22 6" stroke="#3e2723" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M12 2 q3 3 6 0 M20 2 q3 3 6 0" stroke="#2b211c" stroke-width="1.6" fill="none"/><path d="M14 9 q4 3 8 0" stroke="#8a3b2b" stroke-width="1.6" fill="none"/><ellipse cx="10" cy="20" rx="44" ry="9" fill="#5dade2"/><path d="M-36 14 q6 -6 12 0 q6 6 12 0 q6 -6 12 0 q6 6 12 0 q6 -6 12 0" stroke="#ffffff" stroke-width="2.4" fill="none"/>${[[-44, 0], [-50, -8], [-38, -12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#ffffff"/>`).join("")}</g>`;
  // the umbrella
  b += `<path d="M1030 650 L1010 330" stroke="#6d4c41" stroke-width="7"/><path d="M850 392 C870 270 1160 250 1190 360 Z" fill="${C.stripes("#c0392b", "#fdfefe", 40, 20)}"/><path d="M850 392 C870 270 1160 250 1190 360" stroke="#922b21" stroke-width="3" fill="none"/><ellipse cx="1020" cy="662" rx="150" ry="16" fill="#d9b77a" opacity=".6"/>`;
  // Magid on a folding chair, writing
  b += `<g stroke="#8d6e63" stroke-width="6" stroke-linecap="round"><path d="M1050 600 L1100 676 M1100 600 L1050 676"/></g><rect x="1036" y="586" width="84" height="16" rx="4" fill="#2e86c1"/>`;
  b += person({ skin: "mid", hair: "short", hairColor: "#1b1b1b", glasses: true, facial: "mustache", pose: "sitFront", x: 1078, y: 590, s: 1.35, top: { kind: "shirt", color: "#d6eaf8" }, legs: { kind: "jeans", color: "#2e4a6b" }, shoes: "formal", shoeColor: "#3e2723", eyes: "down", lookY: 2, mouth: "flat", brows: "focus",
    armL: [[-17, -40], [-22, -16], [-8, -10]], armR: [[17, -40], [24, -18], [8, -14]], held: `<g transform="translate(0 -12) rotate(-8)"><rect x="-20" y="-10" width="36" height="24" rx="2" fill="#ffffff" stroke="#b0bec5"/><path d="M-14 -4 h22 M-14 2 h18 M-14 8 h20" stroke="#90a4ae" stroke-width="1.4"/></g><rect x="6" y="-30" width="4" height="22" rx="1" fill="#f39c12" transform="rotate(26 8 -19)"/>` });
  // Tahani on a towel, reading (with a hat)
  b += `<path d="M800 660 L960 640 L990 690 L830 712 Z" fill="${C.stripes("#ab47bc", "#f3e5f5", 16, 8)}"/>`;
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.long("#3e2723"), cap: sunHat("#fff59d", "#ab47bc"), pose: "sit", x: 860, y: 672, s: 1.25, legPts: [[[-6, 0], [34, 4], [66, 8]], [[6, 0], [40, -2], [72, 2]]], shoes: "none", top: { kind: "tshirt", color: "#ff8a65" }, legs: { kind: "shorts", color: "#26a69a" }, eyes: "down", lookY: 2, mouth: "smile",
    armR: [[15.6, -40], [26, -22], [18, -30]], armL: [[-15.6, -40], [-14, -18], [2, -30]], held: T.book(10, -36, 40, 26, "#2e86c1"),
    front: `<ellipse cx="68" cy="2" rx="4" ry="7" fill="#f3c9a5" transform="rotate(-10 68 2)"/><ellipse cx="74" cy="-4" rx="4" ry="7" fill="#e3ad87" transform="rotate(-10 74 -4)"/>` });
  // Wail and Abir play ball
  b += ballBeach(640, 316, 22);
  b += person({ skin: "tan", hair: "short", hairColor: "#2a1a10", pose: "walk", x: 760, y: 610, s: 1.45, top: { kind: "bare", color: P.skinOf("tan").base }, legs: { kind: "shorts", color: "#1565c0", fill: C.stripes("#1565c0", "#5dade2", 10, 4) }, shoes: "none", look: -1, lookY: -2, eyes: "happy", mouth: "grin",
    armR: [[17, -40], [30, -66], [24, -96]], rHand: "open", armL: [[-17, -40], [-32, -66], [-26, -96]], lHand: "open", front: `<ellipse cx="-18" cy="82" rx="9" ry="4" fill="#c98b5e"/><ellipse cx="15" cy="83" rx="9" ry="4" fill="#b47649"/>` });
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.long("#6d4c41"), cap: sunHat("#f5deb3", "#e74c3c"), pose: "walk", x: 510, y: 620, s: 1.4, top: { kind: "tshirt", color: "#fdfefe" }, legs: { kind: "skirt", color: "#e74c3c" }, shoes: "sneakers", shoeColor: "#ffffff", look: 1, lookY: -2, eyes: "happy", mouth: "open",
    armR: [[15.6, -40], [30, -66], [26, -96]], rHand: "open", armL: [[-15.6, -40], [-28, -66], [-22, -96]], lHand: "open" });
  // Sayf runs along the water
  b += person({ skin: "mid", hair: "side", hairColor: "#1b1b1b", pose: "walk", legPts: [[[-7, -2], [-20, 30], [-42, 46]], [[7, -2], [22, 30], [16, 70]]], x: 200, y: 612, s: 1.45, top: { kind: "bare", color: P.skinOf("mid").base }, legs: { kind: "shorts", color: "#e67e22" }, shoes: "none", look: 1, mouth: "open", eyes: "open", brows: "focus",
    armR: [[17, -40], [30, -26], [40, -44]], armL: [[-17, -40], [-28, -20], [-36, -2]], front: `<ellipse cx="-44" cy="52" rx="9" ry="4" fill="#c98d66" transform="rotate(-30 -44 52)"/><ellipse cx="18" cy="78" rx="9" ry="4" fill="#dca47c"/>` });
  // names
  b += nameTag(200, 318, "سَيْف", 1.35) + nameTag(330, 268, "سِهَام", 1.35) + nameTag(510, 314, "عَبِير", 1.35) + nameTag(770, 296, "وَائِل", 1.35) + nameTag(870, 520, "تَهَانِي", 1.35) + nameTag(1078, 420, "مَاجِد", 1.35);
  return b;
}, [1200, 720]);

// ── تدريب (٨): the living room with names ───────────────────────────────────
pic("living", "Im Wohnzimmer: Sanaa telefoniert, Shakir trinkt Saft, Safwat sieht fern, Salim isst Pizza, Tamer liest ein Buch, Safaa schreibt einen Brief, Alaa schläft auf dem Sofa.", () => {
  let b = `<rect width="1200" height="760" fill="${C.vgrad("#f7eee2", "#efe1cf")}"/><rect y="470" width="1200" height="290" fill="#c49a72"/>`;
  for (let i = 0, y = 486; y < 760; i++, y += 22) { b += `<path d="M0 ${y} H1200" stroke="#b38660" stroke-width="1.4"/>`; for (let x = (i * 71) % 140; x < 1200; x += 140) b += `<path d="M${x} ${y - 22} v22" stroke="#b38660" stroke-width="1.4"/>`; }
  b += `<rect y="464" width="1200" height="8" fill="#a77d58"/>`;
  // Safaa's corner (back left): a study behind an opening
  b += `<rect x="40" y="110" width="300" height="362" fill="#e3eef5"/><rect x="40" y="110" width="300" height="362" fill="none" stroke="#a77d58" stroke-width="10"/>` + T.windowView(90, 140, 120, 90, { sky: "day" }) + `<rect x="230" y="150" width="60" height="44" rx="3" fill="#8d6e63"/><rect x="236" y="156" width="48" height="32" fill="#fdebd0"/>`;
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.shoulder("#4a2c1a"), pose: "sitFront", x: 190, y: 396, s: 1.15, top: { kind: "blouse", color: "#f8bbd0" }, legs: { kind: "trousers", color: "#5d6d7e" }, eyes: "down", lookY: 2, mouth: "smile",
    armR: [[15.6, -40], [22, -16], [8, -8]], armL: [[-15.6, -40], [-22, -16], [-10, -8]] });
  b += `<rect x="96" y="396" width="190" height="12" rx="3" fill="#8d6e63"/><rect x="104" y="408" width="174" height="60" fill="#795548"/><g transform="translate(196 394) rotate(-4)"><rect x="-24" y="-8" width="48" height="12" fill="#ffffff"/><path d="M-18 -4 h28 M-18 0 h22" stroke="#5d6d7e" stroke-width="1.2"/></g><rect x="200" y="368" width="5" height="26" rx="1.5" fill="#2e86c1" transform="rotate(28 202 381)"/>`;
  // the counter (back) with Salim and Shakir
  b += person({ skin: "light", hair: "side", hairColor: "#2a1a10", pose: "stand", x: 500, y: 472, s: 1.35, top: { kind: "suit", color: "#5d6d7e", tie: "#922b21", shirt: "#ffffff" }, legs: { kind: "trousers", color: "#4d5656" }, look: 0.3, eyes: "happy", mouth: "chew",
    armR: [[17, -40], [30, -26], [12, -58]], held: `<path d="M8 -54 L34 -70 L28 -48 Z" fill="#f5b041"/><circle cx="22" cy="-60" r="2.6" fill="#e74c3c"/><circle cx="28" cy="-56" r="2.2" fill="#e74c3c"/><path d="M8 -54 L34 -70" stroke="#d68910" stroke-width="3"/>`, armL: [[-17, -40], [-24, -18], [-20, -4]] });
  b += person({ skin: "tan", hair: "short", hairColor: "#1b1b1b", pose: "stand", x: 720, y: 472, s: 1.35, top: { kind: "shirt", color: "#f5f5f5", fill: C.checks("#f5f5f5", "#2e86c1", 10) }, legs: { kind: "jeans", color: "#2e4053" }, tilt: -6, lookY: -1, eyes: "closed", mouth: "sip",
    armL: [[-17, -40], [-26, -36], [-14, -48]], held: `<g transform="translate(-9 -56) rotate(28)"><path d="M-5 -11 L5 -11 L4.2 9 L-4.2 9 Z" fill="#e3f2fd" opacity=".95"/><path d="M-4.7 -4 L4.7 -4 L4.2 9 L-4.2 9 Z" fill="#f39c12"/></g>`, armR: [[17, -40], [26, -18], [14, -4]] });
  b += `<rect x="380" y="372" width="480" height="18" rx="4" fill="#e5e8e8"/><rect x="390" y="390" width="460" height="82" fill="#b0a08a"/><path d="M543 390 V472 M697 390 V472" stroke="#9c8c76" stroke-width="3"/>` + T.plate(420, 372, "bread", 1.3) + T.teapot(820, 372, "#5b8fcb") + T.mug(780, 372, "#ffffff", 0.9, false);
  // the TV (front left)
  b += T.tv(140, 470, 170);
  // the sofa with Safwat and Alaa
  const sf = T.sofa(560, 560, 400, "#c0573e");
  b += sf.back;
  b += person({ skin: "mid", hair: "short", hairColor: "#1b1b1b", facial: "mustache", pose: "sitFront", x: 460, y: 560, s: 1.5, top: { kind: "sweater", color: "#34495e" }, outer: { color: "#d5c4a1" }, legs: { kind: "trousers", color: "#4e342e" }, shoes: "formal", look: -1, mouth: "smile",
    armL: [[-17, -40], [-28, -20], [-36, -6]], armR: [[17, -40], [22, -18], [8, -6]] });
  b += sf.front;
  b += `<path d="M688 534 C716 512 764 520 760 550 L700 562 Z" fill="#ffffff"/><path d="M688 534 C716 512 764 520 760 550" stroke="#e3e6e8" stroke-width="2" fill="none"/>`;
  b += P.sleeper({ skin: "light", hair: "short", hairColor: "#3b2a20", x: 716, y: 526, s: 1.5, angle: -72 });
  b += `<path d="M584 562 C580 530 612 506 652 508 C684 510 706 520 712 548 L714 564 Z" fill="${C.stripes("#2e86c1", "#85c1e9", 16, 7)}"/><path d="M590 540 C620 526 660 524 700 532" stroke="#1b4f72" stroke-width="2" fill="none" opacity=".4"/><ellipse cx="580" cy="546" rx="8" ry="12" fill="#ecf0f1"/><ellipse cx="588" cy="556" rx="8" ry="11" fill="#d5dbdb"/>`;
  b += zzz(742, 488, 1.5);
  // Tamer in the armchair, reading
  const ac = T.armchair(0, 0, "#d68910", 1);
  b += C.at(900, 578, 1.5, ac.back);
  b += person({ skin: "light", hair: "curly", hairColor: "#2a1a10", glasses: true, pose: "sitFront", x: 900, y: 578, s: 1.5, top: { kind: "shirt", color: "#ffffff" }, outer: { color: "#5b6b3a" }, legs: { kind: "trousers", color: "#3e2723" }, shoes: "formal", eyes: "down", lookY: 2, mouth: "flat",
    armR: [[17, -40], [26, -24], [12, -28]], armL: [[-17, -40], [-26, -24], [-12, -28]], held: T.book(0, -34, 46, 30, "#c0392b") });
  b += C.at(900, 578, 1.5, ac.front);
  // Sanaa on the phone (right)
  b += `<rect x="1110" y="560" width="80" height="12" rx="3" fill="#8d6e63"/><rect x="1120" y="572" width="8" height="90" fill="#6d4c41"/><rect x="1172" y="572" width="8" height="90" fill="#6d4c41"/><rect x="1124" y="540" width="50" height="22" rx="6" fill="#263238"/><g fill="#90a4ae">${[0, 1, 2].map((i) => `<rect x="${1132 + i * 12}" y="546" width="8" height="5" rx="1"/>`).join("")}</g>`;
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.curly("#3e2723"), pose: "stand", x: 1060, y: 690, s: 1.5, top: { kind: "blouse", color: "#7d3c98", fill: C.dots("#7d3c98", "#d2b4de", 12, 2.6) }, legs: { kind: "longskirt", color: "#4a235a" }, shoes: "heels", look: -0.6, eyes: "happy", mouth: "open",
    armR: [[15.6, -40], [28, -50], [12, -66]], held: `<path d="M8 -74 C16 -76 20 -64 14 -56" stroke="#263238" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14 -56 C30 -40 60 -10 70 30" stroke="#263238" stroke-width="1.6" fill="none"/>`, armL: [[-15.6, -40], [-22, -18], [-20, 2]] });
  // names
  b += nameTag(190, 96, "صَفَاء", 1.3) + nameTag(500, 210, "سَلِيم", 1.3) + nameTag(720, 210, "شَاكِر", 1.3);
  b += nameTag(440, 728, "صَفْوَت", 1.3) + nameTag(660, 728, "عَلَاء", 1.3) + nameTag(900, 728, "تَامِر", 1.3) + nameTag(1080, 728, "سَنَاء", 1.3);
  return b;
}, [1200, 760]);

// ── تدريب (٩): Huwaida's and her father's weekend (mind maps) ───────────────
const HUWAIDA = { kind: "woman", skin: "fair", hair: WOMEN_HAIR.shoulder("#4a2c1a") };
const FATHER = { skin: "light", hair: "side", hairColor: "#2a1a10", facial: "mustache" };
const room = (wall = "#fbeed6", floor = "#c99a6b") => T.room(W, HH, { wall, floorY: 236, floor: "plain", floorColor: floor });
const ACT = {
  tv: (o, top) => { const ac = T.armchair(0, 0, "#5b8fcb", 1); return room() + T.tv(318, 110, 100) + C.at(150, 200, 1.05, ac.back) + person({ ...o, pose: "sitFront", x: 150, y: 200, s: 1.05, top, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: 1, mouth: "smile", armR: [[17, -40], [30, -30], [46, -40]], held: `<rect x="42" y="-50" width="8" height="18" rx="2" fill="#37474f" transform="rotate(-50 46 -40)"/>`, armL: [[-17, -40], [-22, -18], [-8, -6]] }) + C.at(150, 200, 1.05, ac.front); },
  sport: (o, top) => H.sky("#9fd3f5", "#e8f7ff") + `<rect y="200" width="400" height="100" fill="#66bb6a"/><path d="M0 250 H400" stroke="#ffffff" stroke-width="3" opacity=".6"/><rect x="300" y="120" width="6" height="90" fill="#ffffff"/><rect x="380" y="120" width="6" height="90" fill="#ffffff"/><rect x="300" y="120" width="86" height="6" fill="#ffffff"/>` + person({ ...o, pose: "walk", legPts: [[[-7, -2], [-10, 38], [-14, 77]], [[7, -2], [26, 26], [44, 50]]], x: 180, y: 290, s: 1.05, top: { kind: "tshirt", color: "#e74c3c" }, legs: { kind: "trousers", color: "#2c3e50" }, shoes: "sneakers", look: 1, lookY: 2, mouth: "open", armR: [[17, -40], [34, -30], [44, -14]], armL: [[-17, -40], [-32, -54], [-46, -60]] }) + football(244, 268, 12),
  cook: (o, top) => room("#e8f6f3", "#d5dbdb") + `<rect x="0" y="80" width="400" height="20" fill="#a3e4d7"/>` + T.stove(60, 152, { pot: true }) + person({ ...o, pose: "stand", x: 196, y: 290, s: 1.05, top: { ...top, apron: "#fdfefe" }, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: -1, lookY: 1.5, eyes: "happy", mouth: "smile", armL: [[-17, -40], [-32, -58], [-46, -72]], held: `<path d="M-46 -72 L-80 -62" stroke="#8d6e63" stroke-width="4" stroke-linecap="round"/>`, armR: [[17, -40], [24, -18], [20, 2]] }),
  clean: (o, top) => room() + T.plant(360, 236, 1.1) + person({ ...o, pose: "walk", x: 220, y: 290, s: 1.05, top, legs: { kind: "trousers", color: "#5d6d7e" }, shoes: "sneakers", look: -0.8, lookY: 1.5, mouth: "smile", armL: [[-17, -40], [-30, -22], [-36, -8]], armR: [[17, -40], [6, -22], [-30, -8]] }) + vacuum(320, 286, 220 - 36 * 1.05, 290 - 84 * 1.05 - 8 * 1.05, "#e74c3c"),
  read: (o, top) => { const ac = T.armchair(0, 0, "#a04000", 1); return room("#f4ecf7") + T.framePic(290, 40, 70, 50) + C.at(200, 200, 1.05, ac.back) + person({ ...o, pose: "sitFront", x: 200, y: 200, s: 1.05, top, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", eyes: "down", lookY: 2, mouth: "smile", armR: [[17, -40], [26, -24], [12, -28]], armL: [[-17, -40], [-26, -24], [-12, -28]], held: T.book(0, -34, 46, 30, "#16a085") }) + C.at(200, 200, 1.05, ac.front); },
  news: (o, top) => { const ac = T.armchair(0, 0, "#7d3c98", 1); return room("#fdf2e9") + T.plant(350, 236, 1) + C.at(200, 200, 1.05, ac.back) + person({ ...o, pose: "sitFront", x: 200, y: 200, s: 1.05, top, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", eyes: "down", lookY: 2, mouth: "flat", armR: [[17, -40], [30, -26], [26, -36]], armL: [[-17, -40], [-30, -26], [-26, -36]], held: T.newspaper(0, -40, 70, 46, 0) }) + C.at(200, 200, 1.05, ac.front); },
  music: (o, top) => { const ac = T.armchair(0, 0, "#16a085", 1); return room("#eaf2f8") + `<rect x="300" y="150" width="70" height="86" rx="6" fill="#37474f"/><circle cx="335" cy="176" r="14" fill="#263238"/><circle cx="335" cy="176" r="6" fill="#78909c"/><circle cx="335" cy="214" r="10" fill="#263238"/>` + C.at(170, 200, 1.05, ac.back) + person({ ...o, pose: "sitFront", x: 170, y: 200, s: 1.05, top, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", eyes: "closed", mouth: "smile", cap: headphones(), armR: [[17, -40], [22, -18], [8, -6]], armL: [[-17, -40], [-22, -18], [-8, -6]] }) + C.at(170, 200, 1.05, ac.front) + note(250, 70, 1.3) + note(290, 100, 1, "#e74c3c") + note(70, 80, 1.1, "#2e86c1"); },
  computer: (o, top) => room("#eef4e6") + T.framePic(40, 40, 70, 50) + person({ ...o, pose: "bust", x: 200, y: 214, s: 1.05, top, look: 0, lookY: 1.6, mouth: "smile", brows: "focus", armR: [[17, -40], [22, -18], [12, -10]], armL: [[-17, -40], [-22, -18], [-12, -10]] }) + `<rect x="60" y="222" width="280" height="16" rx="4" fill="#8d6e63"/><rect x="70" y="238" width="260" height="62" fill="#795548"/>` + laptopBack(200, 222, 0.95) + T.mug(310, 220, "#f39c12", 0.9),
  tennis: (o, top) => H.sky("#9fd3f5", "#e8f7ff") + `<path d="M-20 300 L60 170 L420 170 L420 300 Z" fill="#2e7d6b"/><path d="M40 300 L96 182 L420 182" stroke="#ffffff" stroke-width="3" fill="none"/><rect x="0" y="210" width="400" height="30" fill="${C.checks("#ffffff00", "#263238", 6)}" opacity=".55"/><rect x="0" y="208" width="400" height="4" fill="#ffffff"/>` + person({ ...o, pose: "walk", x: 200, y: 292, s: 1.05, top: { kind: "polo", color: "#ffffff" }, legs: { kind: "shorts", color: "#ecf0f1" }, shoes: "sneakers", look: 1, lookY: -1.5, mouth: "open", armR: [[17, -40], [34, -58], [40, -82]], armL: [[-17, -40], [-28, -20], [-30, 0]], front: racket(46, -96, 1.1, 20) }) + tennisBall(300, 80, 7),
};
const HUW_ACTS = [["tv", false], ["sport", false], ["cook", true], ["clean", true], ["read", false], ["music", false], ["computer", true]];
const FAT_ACTS = [["clean", false], ["news", true], ["cook", false], ["music", true], ["computer", false], ["tv", true], ["tennis", true]];
/** One picture per question: the activity, numbered as in the book, with a red × when it is not done. */
const AR_N = (i) => AR_DIG(i + 1);
function actPic(o, top, kind, yes, i) {
  return ACT[kind](o, top) + C.at(30, 30, 1.5, T.numberBadge(0, 0, AR_N(i))) + (yes ? "" : cross(360, 42, 24));
}
const ACT_DE = { tv: "fernsehen", sport: "Sport (Fußball)", cook: "kochen", clean: "putzen (Staubsauger)", read: "lesen", news: "Zeitung lesen", music: "Musik hören", computer: "am Computer schreiben", tennis: "Tennis spielen" };
HUW_ACTS.forEach(([kind, yes], i) => pic(`huwaida-${i + 1}`, `Huwaida – ${ACT_DE[kind]}${yes ? "" : " (rotes ×)"}.`, () => actPic(HUWAIDA, { kind: "blouse", color: "#f5b7b1" }, kind, yes, i)));
FAT_ACTS.forEach(([kind, yes], i) => pic(`father-${i + 1}`, `Huwaidas Vater – ${ACT_DE[kind]}${yes ? "" : " (rotes ×)"}.`, () => actPic(FATHER, { kind: "polo", color: "#5dade2" }, kind, yes, i)));

// ── build ──────────────────────────────────────────────────────────────────
if (require.main === module) {
  const filter = process.argv[2];
  const out = [];
  for (const p of PICS) {
    if (filter && !p.name.includes(filter)) continue;
    C.begin();
    const body = p.draw();
    const [w, h] = p.size || [W, HH];
    out.push(C.save(ROOT, `${DIR}/${p.name}.svg`, C.svg(w, h, p.alt, body, p.view)));
  }
  console.log(out.length + " pictures");
}
const ALT = Object.fromEntries(PICS.map((p) => [p.name, p.alt]));
module.exports = { PICS, DIR, ALT };
