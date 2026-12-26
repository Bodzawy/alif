// A2 · Lektion 5 «حَفْلُ التَّخَرُّجِ» (book pp. 108–125): the two scenes the checklist lists.
// node scripts/pictures/a2l5.cjs [name-filter]   → public/images/a2/unit-5/
const path = require("path");
const C = require("./lib/core.cjs");
const P = require("./lib/people.cjs");
const T = require("./lib/props.cjs");

const ROOT = path.join(__dirname, "..", "..");
const DIR = "images/a2/unit-5";
const { person, WOMEN_HAIR } = P;
const { tone } = C;

const PICS = [];
const pic = (name, alt, draw, size, view) => PICS.push({ name, alt, draw, size: size || [1200, 640], view });

const tree = (x, y, s = 1, c = "#4c9a5a") => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="-60" width="16" height="64" fill="#8d5a2b"/><circle cx="0" cy="-90" r="52" fill="${c}"/><circle cx="-34" cy="-66" r="32" fill="${tone(c, 0.1)}"/><circle cx="34" cy="-70" r="34" fill="${tone(c, -0.08)}"/></g>`;
const cap = `<path d="M-23 -86 L0 -97 L23 -86 L0 -76 Z" fill="#1b1b1b"/><path d="M-12 -83 H12 V-76 Q0 -71 -12 -76 Z" fill="#2b2b2b"/><path d="M21 -87 v15" stroke="#f1c40f" stroke-width="2"/><circle cx="21" cy="-71" r="2.6" fill="#f1c40f"/>`;

// ═══ p. 108 · Maha's graduation party ═════════════════════════════════════════
pic("graduation-party", "Mahas Abschlussfeier: Maha steht in Talar und Doktorhut vor ihrer großen Familie – vorne sitzen Großvater und Großmutter, dahinter Onkel, Tanten, Cousins und Cousinen; auf dem Tisch steht eine große Torte, über allem hängt ein Banner und Luftballons.", () => {
  let b = T.room(1200, 640, { wall: "#fbe6ec", floorY: 430, floor: "wood", floorColor: "#c99a6b" });
  // banner and balloons
  b += `<path d="M120 50 Q600 130 1080 50" stroke="#c0392b" stroke-width="5" fill="none"/>${Array.from({ length: 9 }, (_, i) => { const t = (i + 0.5) / 9; const x = 120 + t * 960, y = 50 + 4 * 80 * t * (1 - t); return `<path d="M${x - 24} ${y} L${x + 24} ${y} L${x + 24} ${y + 56} L${x} ${y + 44} L${x - 24} ${y + 56} Z" fill="${["#e74c3c", "#f1c40f", "#3498db", "#2ecc71", "#9b59b6"][i % 5]}"/>`; }).join("")}`;
  b += [[90, 150, "#e74c3c"], [150, 120, "#f1c40f"], [1110, 150, "#3498db"], [1050, 120, "#2ecc71"], [60, 220, "#9b59b6"], [1140, 220, "#e67e22"]].map(([x, y, c]) => `<path d="M${x} ${y + 40} q-6 60 4 120" stroke="#90a4ae" stroke-width="2" fill="none"/><ellipse cx="${x}" cy="${y}" rx="30" ry="38" fill="${c}"/><ellipse cx="${x - 10}" cy="${y - 12}" rx="6" ry="11" fill="#fff" opacity=".4"/>`).join("");
  b += C.arText(600, 156, 38, "مَبْرُوك", { weight: "bold", fill: "#8e2c3f" });
  // back row (standing): uncles, aunts
  const BACK = [
    { skin: "light", hair: "bald", hairColor: "#1b1b1b", facial: "mustache", top: { kind: "shirt", color: "#5d6d7e" }, legs: { kind: "trousers", color: "#2c3e50" } },
    { kind: "woman", skin: "mid", hijab: { color: "#7d3c98" }, top: { kind: "blouse", color: "#8e44ad" }, legs: { kind: "longskirt", color: "#4a235a" } },
    { skin: "tan", hair: "short", hairColor: "#1b1b1b", top: { kind: "polo", color: "#2e86c1" }, legs: { kind: "trousers", color: "#34495e" } },
    { kind: "woman", skin: "light", hair: WOMEN_HAIR.shoulder("#3b2417"), top: { kind: "blouse", color: "#e67e22" }, legs: { kind: "skirt", color: "#6e2c00" } },
    { skin: "light", hair: "side", hairColor: "#3b2417", glasses: true, top: { kind: "suit", color: "#34495e" }, legs: { kind: "trousers", color: "#34495e" } },
    { kind: "woman", skin: "fair", hijab: { color: "#f5b7b1" }, top: { kind: "blouse", color: "#148f77" }, legs: { kind: "longskirt", color: "#0e6655" } },
    { skin: "mid", hair: "curly", hairColor: "#2b1b12", facial: "mustache", top: { kind: "shirt", color: "#e07a5f" }, legs: { kind: "trousers", color: "#34495e" } },
  ];
  BACK.forEach((p, i) => { b += person({ ...p, pose: "stand", x: 130 + i * 156 + (i % 2) * 8, y: 450 + (i % 2) * 8, s: 1.18, look: i < 3 ? 1 : -1, eyes: "happy", mouth: "smile", shoes: "formal" }); });
  // cake table (centre)
  b += T.table(470, 520, 300, 90, { color: "#8d6e63", cloth: "#ffffff" });
  b += `<g transform="translate(620 516)"><ellipse cx="0" cy="2" rx="86" ry="14" fill="#f3e5f5"/><rect x="-74" y="-46" width="148" height="48" rx="8" fill="#fff3e0"/><path d="M-74 -46 q18 22 37 0 q18 22 37 0 q18 22 37 0 q18 22 37 0" fill="#f06292"/><rect x="-52" y="-86" width="104" height="42" rx="8" fill="#ffe0b2"/><path d="M-52 -86 q13 18 26 0 q13 18 26 0 q13 18 26 0 q13 18 26 0" fill="#f06292"/>${[-30, -10, 10, 30].map((x) => `<rect x="${x - 2}" y="-106" width="4" height="20" fill="#4fc3f7"/><path d="M${x} -108 q-5 -8 0 -14 q5 6 0 14" fill="#ffb300"/>`).join("")}<g transform="translate(0 -38)"><path d="M-14 -4 L0 -14 L14 -4 L0 4 Z" fill="#1b1b1b"/></g></g>`;
  b += T.glass(510, 514, "#f39c12", 1.5) + T.glass(730, 514, "#e57373", 1.5) + T.teapot(750, 510, "#5b8fcb");
  // grandparents seated (front, either side of the table)
  b += person({ skin: "light", hair: "bald", hairColor: "#d5d8dc", facial: "mustache", facialColor: "#d5d8dc", glasses: true, pose: "stand", x: 130, y: 628, s: 1.4, top: { kind: "galabeya", color: "#e8dcc4" }, look: 1, eyes: "happy", mouth: "smile" });
  b += person({ kind: "woman", skin: "light", hijab: { color: "#ffffff" }, pose: "stand", x: 235, y: 632, s: 1.4, top: { kind: "dress", color: "#8e6c9f" }, look: 1, eyes: "happy", mouth: "smile" });
  // cousins in front on the right, aunt + uncle
  b += person({ kind: "woman", skin: "mid", hijab: { color: "#2e4053" }, pose: "stand", x: 880, y: 625, s: 1.4, top: { kind: "blouse", color: "#d35400" }, legs: { kind: "longskirt", color: "#2e4053" }, look: -1, eyes: "happy", mouth: "smile" });
  b += person({ skin: "light", hair: "short", hairColor: "#2a1a10", pose: "stand", x: 980, y: 628, s: 1.4, top: { kind: "tshirt", color: "#27ae60" }, legs: { kind: "jeans", color: "#2e4053" }, look: -1, eyes: "happy", mouth: "open" });
  b += person({ kind: "girl", skin: "mid", hair: WOMEN_HAIR.long("#2a1a10"), pose: "stand", x: 1070, y: 632, s: 1.2, top: { kind: "dress", color: "#f48fb1" }, look: -1, eyes: "happy", mouth: "open" });
  // Maha in cap and gown, with her certificate
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.long("#4a2c1a"), pose: "stand", x: 370, y: 632, s: 1.7, top: { kind: "dress", color: "#1f2a44" }, shoes: "formal", look: 0, eyes: "happy", mouth: "smile", armR: [[15.6, -40], [30, -56], [36, -72]], armL: [[-15.6, -40], [-26, -26], [-20, -12]], front: cap, held: `<g transform="translate(40 -78) rotate(-10)"><rect x="-26" y="-7" width="52" height="14" rx="3" fill="#fff8e1" stroke="#c9a227" stroke-width="2"/><circle cx="0" cy="0" r="5" fill="#c0392b"/></g>` });
  return b;
});

// ═══ p. 116 · the campus: Sami shows Rania the university ═════════════════════
pic("campus-scene", "Auf dem Campus der Universität zeigt Sami der neuen Studentin Rania, wer die Studenten und Lehrer um sie herum sind; im Hintergrund das Universitätsgebäude mit Säulen, Bäume, Studenten mit Büchern und ein Professor.", () => {
  let b = `<rect width="1200" height="640" fill="${C.vgrad("#bfe3f7", "#f6f0dc")}"/>`;
  // main building with columns
  b += `<rect x="260" y="130" width="680" height="250" fill="#e9dcc0"/><path d="M230 132 L600 30 L970 132 Z" fill="#d6c49d"/><rect x="230" y="128" width="740" height="16" fill="#c4b085"/>`;
  b += Array.from({ length: 8 }, (_, i) => `<rect x="${290 + i * 80}" y="150" width="30" height="230" fill="#f8f0dd"/><rect x="${284 + i * 80}" y="146" width="42" height="12" fill="#cdbb94"/>`).join("");
  b += `<rect x="540" y="250" width="120" height="130" rx="10" fill="#5d4037"/><rect x="552" y="262" width="44" height="118" fill="#8d6e63"/><rect x="604" y="262" width="44" height="118" fill="#8d6e63"/>`;
  b += `<circle cx="600" cy="92" r="26" fill="#1f4e79"/><text x="600" y="102" font-size="30" font-family="Georgia,serif" font-weight="bold" fill="#fff" text-anchor="middle">U</text>`;
  b += `<rect y="380" width="1200" height="260" fill="#bfb7a3"/><path d="M0 380 H1200" stroke="#a39b86" stroke-width="6"/><path d="M460 380 L360 640 M740 380 L840 640" stroke="#a39b86" stroke-width="3" opacity=".6"/>`;
  b += `<rect y="372" width="1200" height="24" fill="#8fcf7a"/>` + tree(120, 400, 1.5) + tree(1100, 400, 1.5) + tree(260, 410, 1.1, "#58a864") + tree(960, 410, 1.1, "#58a864");
  // bench with two students reading
  b += `<rect x="80" y="520" width="190" height="12" rx="5" fill="#8d6e63"/><rect x="90" y="532" width="8" height="36" fill="#6d4c41"/><rect x="252" y="532" width="8" height="36" fill="#6d4c41"/>`;
  b += person({ skin: "light", hair: "side", hairColor: "#2a1a10", pose: "sit", x: 130, y: 512, s: 1.15, top: { kind: "shirt", color: "#e07a5f" }, legs: { kind: "jeans", color: "#2e4053" }, look: 1, eyes: "open", mouth: "smile", held: T.book(26, -22, 30, 20, "#2e86c1", 0) });
  b += person({ kind: "woman", skin: "mid", hijab: { color: "#7d3c98" }, pose: "sit", x: 206, y: 512, s: 1.15, top: { kind: "blouse", color: "#16a085" }, look: 1, eyes: "open", mouth: "smile", held: T.book(26, -22, 30, 20, "#c0392b", 0) });
  // professor on the right with a folder, students walking
  b += person({ skin: "light", hair: "bald", hairColor: "#c8ccd0", facial: "beard", facialColor: "#cfd2d4", glasses: true, pose: "stand", x: 1030, y: 570, s: 1.45, top: { kind: "suit", color: "#5d4037", tie: "#e9c46a" }, legs: { kind: "trousers", color: "#4e342e" }, shoes: "formal", look: -1, eyes: "open", mouth: "smile", armR: [[17, -40], [28, -26], [30, -8]], held: `<g transform="translate(28 -6)"><rect x="-16" y="-14" width="32" height="30" rx="3" fill="#c0392b"/></g>` });
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.bun("#3b2417"), pose: "walk", x: 860, y: 575, s: 1.4, top: { kind: "tshirt", color: "#f4a261" }, legs: { kind: "jeans", color: "#2e4053" }, look: -1, eyes: "happy", mouth: "smile", armR: [[15.6, -40], [26, -26], [24, -12]], held: `<g transform="translate(24 -8)"><rect x="-22" y="-8" width="40" height="34" rx="6" fill="#2a9d8f"/></g>` });
  b += person({ skin: "tan", hair: "curly", hairColor: "#2b1b12", pose: "walk", x: 690, y: 560, s: 1.3, top: { kind: "polo", color: "#5dade2" }, legs: { kind: "shorts", color: "#34495e" }, look: -1, eyes: "open", mouth: "open", armL: [[-17, -40], [-30, -30], [-26, -14]], held: `<g transform="translate(-26 -8)"><rect x="-14" y="-6" width="28" height="20" rx="2" fill="#27ae60"/></g>` });
  // Sami and Rania in front
  b += person({ skin: "light", hair: "short", hairColor: "#2a1a10", pose: "stand", x: 450, y: 630, s: 1.85, top: { kind: "shirt", color: "#6c3483" }, legs: { kind: "jeans", color: "#2e4053" }, look: -1, eyes: "open", mouth: "open", armR: [[17, -40], [36, -52], [60, -60]], rHand: "point" });
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.long("#8a4b2a"), pose: "stand", x: 600, y: 636, s: 1.85, top: { kind: "blouse", color: "#d35400" }, legs: { kind: "jeans", color: "#2c3e50" }, look: 1, eyes: "happy", mouth: "smile", armR: [[15.6, -40], [28, -28], [26, -12]], held: `<g transform="translate(26 -12)"><rect x="-17" y="-8" width="34" height="30" rx="5" fill="#8e6c9f"/><path d="M-10 -8 q10 -14 20 0" stroke="#6d5480" stroke-width="3" fill="none"/></g>` });
  return b;
});

// ── build ──────────────────────────────────────────────────────────────────
if (require.main === module) {
  const filter = process.argv[2];
  const out = [];
  for (const p of PICS) {
    if (filter && !p.name.includes(filter)) continue;
    C.begin();
    out.push(C.save(ROOT, `${DIR}/${p.name}.svg`, C.svg(p.size[0], p.size[1], p.alt, p.draw(), p.view)));
  }
  console.log(out.length + " pictures");
}
const ALT = Object.fromEntries(PICS.map((p) => [p.name, p.alt]));
module.exports = { PICS, DIR, ALT };
