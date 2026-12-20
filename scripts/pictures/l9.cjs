// Lesson 9 «كِتَابُ مَنْ هَذَا؟» (book pp. 152–159): Khalid's class, Zaid's room, school and classroom.
// node scripts/pictures/l9.cjs [name-filter]
const path = require("path");
const C = require("./lib/core.cjs");
const P = require("./lib/people.cjs");
const T = require("./lib/props.cjs");
const { H } = require("./l20.cjs");

const ROOT = path.join(__dirname, "..", "..");
const DIR = "images/a1/unit-5";
const { person, WOMEN_HAIR } = P;
const { tone } = C;
const { nameTag } = H;

const PICS = [];
const pic = (name, alt, draw, size, view) => PICS.push({ name, alt, draw, size: size || [1200, 640], view });

const KHALID = { skin: "light", hair: "side", hairColor: "#2a1a10", top: { kind: "sweater", color: "#2e86c1" } };
const SHAIMAA = { kind: "woman", skin: "light", hijab: { color: "#5b2c6f" }, top: { kind: "blouse", color: "#c0392b" } };
const ghutra = `<path d="M-13.4 -3 C-14.6 -24 14.6 -24 13.4 -3 L17 16 L-17 16 Z" fill="#ffffff" stroke="#e0e0e0" stroke-width="1"/><ellipse cx="0" cy="-12.6" rx="12.4" ry="3" fill="none" stroke="#1b1b1b" stroke-width="2.4"/>`;
const bubble = (x, y, w, text) => `<g transform="translate(${x} ${y})"><path d="M${-w / 2} -30 H${w / 2} Q${w / 2 + 18} -30 ${w / 2 + 18} -8 V8 Q${w / 2 + 18} 30 ${w / 2} 30 H${-w / 2 + 40} L${-w / 2 + 14} 52 L${-w / 2 + 20} 30 H${-w / 2} Q${-w / 2 - 18} 30 ${-w / 2 - 18} 8 V-8 Q${-w / 2 - 18} -30 ${-w / 2} -30 Z" fill="#ffffff" stroke="#37474f" stroke-width="3"/>${C.arText(0, 9, 30, text, { weight: "bold", fill: "#263238" })}</g>`;

// ── Khalid's class: the things on the table (تقديم ١) ────────────────────────
pic("class-table", "Khalids Klasse: Alle stehen um einen großen Tisch voller Sachen (Bücher, Hefte, Schlüssel, Federmäppchen, Papiere, Fotos, Brille); Khalid hebt ein Buch hoch und fragt: „Wessen Buch ist das?“", () => {
  let b = T.room(1200, 640, { wall: "#eaf0e4", floorY: 330, floor: "plain", floorColor: "#d8cdb8" });
  b += T.blackboard(300, 30, 600, 220, "none");
  // the big table with its things
  b += `<path d="M180 430 L1020 430 L1100 560 L100 560 Z" fill="#c49a6c" stroke="#8d5a2b" stroke-width="4"/><rect x="100" y="560" width="1000" height="14" fill="#a5713f"/>`;
  const book = (x, y, c, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-34" y="-8" width="68" height="46" rx="3" fill="${c}"/><rect x="-30" y="-4" width="60" height="38" fill="#fffdf6"/><path d="M0 -4 V34" stroke="#cfc6b0" stroke-width="2"/></g>`;
  b += book(320, 476, "#c0392b", -6) + book(420, 486, "#2e86c1", 4) + book(900, 478, "#27ae60", 8);
  b += `<g transform="translate(560 484)"><rect x="-30" y="-10" width="60" height="22" rx="8" fill="#8e44ad"/><rect x="-26" y="-18" width="8" height="12" fill="#f4d03f"/><rect x="-12" y="-20" width="8" height="14" fill="#e74c3c"/><rect x="2" y="-18" width="8" height="12" fill="#27ae60"/></g>`;
  b += `<g transform="translate(660 490) rotate(-12)"><circle cx="-14" cy="0" r="9" fill="none" stroke="#b0bec5" stroke-width="4"/><circle cx="8" cy="2" r="8" fill="none" stroke="#b0bec5" stroke-width="4"/><rect x="0" y="-4" width="48" height="8" rx="2" fill="#cfd8dc"/><rect x="34" y="-8" width="6" height="12" fill="#cfd8dc"/></g>`;
  b += `<g transform="translate(760 498)"><rect x="-26" y="-8" width="52" height="20" rx="3" fill="#ffffff" stroke="#b0bec5" stroke-width="2"/><rect x="-18" y="-14" width="44" height="18" rx="2" fill="#fdfefe" stroke="#b0bec5" stroke-width="2" transform="rotate(-8)"/></g>`;
  b += `<g transform="translate(480 520)" stroke="#263238" stroke-width="3" fill="#cfe7f2" fill-opacity=".5"><ellipse cx="-14" cy="0" rx="12" ry="8"/><ellipse cx="14" cy="0" rx="12" ry="8"/><path d="M-2 -1 h4" fill="none"/></g>`;
  b += `<g transform="translate(840 524)"><rect x="-30" y="-24" width="60" height="36" rx="4" fill="#37474f"/><circle cx="0" cy="-6" r="10" fill="#546e7a"/></g>`;
  // the pupils around the table (back row)
  const kid = (x, y, o) => person({ pose: "stand", s: 1.3, look: 0, mouth: "smile", ...o, x, y });
  b += kid(230, 420, { kind: "girl", skin: "light", hijab: { color: "#d68910" }, top: { kind: "sweater", color: "#5d6d7e" }, legs: { kind: "longskirt", color: "#4e342e" }, look: 0.6 });
  b += kid(330, 424, { kind: "boy", skin: "mid", hair: "short", hairColor: "#1b1b1b", top: { kind: "tshirt", color: "#27ae60" }, legs: { kind: "trousers", color: "#34495e" }, look: 0.4 });
  b += person({ ...KHALID, pose: "stand", x: 600, y: 440, s: 1.5, legs: { kind: "trousers", color: "#34495e" }, look: 0, eyes: "open", mouth: "open", armR: [[17, -40], [34, -58], [24, -92]], held: `<g transform="translate(26 -104) rotate(10)"><rect x="-30" y="-22" width="60" height="44" rx="3" fill="#c0392b"/><rect x="-26" y="-18" width="52" height="36" fill="#fffdf6"/><path d="M-18 -8 H18 M-18 0 H18 M-18 8 H8" stroke="#90a4ae" stroke-width="3"/></g>` });
  b += kid(780, 424, { kind: "girl", skin: "fair", hair: WOMEN_HAIR.ponytail("#6d4c41"), top: { kind: "tshirt", color: "#f48fb1" }, legs: { kind: "jeans", color: "#2e4053" }, look: -0.5 });
  b += kid(890, 420, { kind: "boy", skin: "light", hair: "curly", hairColor: "#2a1a10", top: { kind: "sweater", color: "#d4ac0d" }, legs: { kind: "trousers", color: "#4e342e" }, look: -0.6 });
  b += kid(990, 424, { kind: "girl", skin: "mid", hair: WOMEN_HAIR.shoulder("#1b1b1b"), top: { kind: "blouse", color: "#a9cce3" }, legs: { kind: "trousers", color: "#5d6d7e" }, look: -0.4 });
  // front row (with their backs to us: just heads and shoulders at the near edge)
  b += person({ kind: "boy", skin: "tan", hair: "short", hairColor: "#1b1b1b", pose: "bust", x: 330, y: 650, s: 2.1, top: { kind: "shirt", color: "#aed6f1" }, look: 0 });
  b += person({ kind: "girl", skin: "light", hair: WOMEN_HAIR.long("#8d5a2b"), pose: "bust", x: 880, y: 650, s: 2.1, top: { kind: "tshirt", color: "#58d68d" }, look: 0 });
  b += bubble(430, 330, 270, "كِتَابُ مَنْ هَذَا؟").replace(/translate\(430 330\)/, "translate(430 330)");
  return b;
});

// ── Zaid's room (تدريب ٤ and ٥) ────────────────────────────────────────────────
pic("zaid-room", "In Zaids Zimmer: Drei Männer sitzen in Sesseln – Talal im Anzug, Ali mit Brille, Zaid im weißen Gewand mit Kopftuch; am Schreibtisch Teller, Becher, Flasche, Taschenmesser und eine Brieftasche; links auf dem Tischchen eine Kamera, darunter Schuhe; rechts eine Brille; auf dem Boden liegen Papiere, eine Frau sucht auf allen Vieren; Khalid geht mit einer Tasche vorbei, Schaimaa mit Kopftuch sitzt am Schreibtisch.", () => {
  let b = T.room(1200, 760, { wall: "#f1e8d6", floorY: 440, floor: "wood", floorColor: "#c4966a" });
  b += T.windowView(480, 60, 240, 190, { sky: "day", curtains: "#a04000" }) + T.framePic(120, 90, 160, 120) + T.framePic(900, 100, 140, 110);
  const arm = (x, c) => T.armchair(x, 0, c, 1.25);
  // the three armchairs with the guests
  const seatY = 470;
  b += `<g transform="translate(0 ${seatY})">${T.armchair(240, 0, "#7f8c8d", 1.25).back}</g>` + person({ skin: "mid", hair: "short", hairColor: "#1b1b1b", pose: "sitFront", x: 240, y: seatY, s: 1.25, top: { kind: "suit", color: "#34495e", shirt: "#ffffff", tie: "#922b21" }, legs: { kind: "trousers", color: "#2c3e50" }, shoes: "formal", look: 0.6, eyes: "open", mouth: "open", armR: [[17, -40], [30, -50], [40, -62]] }) + `<g transform="translate(0 ${seatY})">${T.armchair(240, 0, "#7f8c8d", 1.25).front}</g>`;
  b += `<g transform="translate(0 ${seatY})">${T.armchair(540, 0, "#7f8c8d", 1.25).back}</g>` + person({ skin: "light", hair: "bald", hairColor: "#bdc3c7", glasses: true, facial: "mustache", facialColor: "#bdc3c7", pose: "sitFront", x: 540, y: seatY, s: 1.25, top: { kind: "suit", color: "#5d6d7e", shirt: "#ffffff", tie: "#1b2631" }, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: -0.6, eyes: "open", mouth: "smile", armL: [[-17, -40], [-30, -30], [-22, -20]] }) + `<g transform="translate(0 ${seatY})">${T.armchair(540, 0, "#7f8c8d", 1.25).front}</g>`;
  b += `<g transform="translate(0 ${seatY})">${T.armchair(850, 0, "#7f8c8d", 1.25).back}</g>` + person({ skin: "mid", hair: "short", hairColor: "#1b1b1b", cap: ghutra, facial: "mustache", facialColor: "#1b1b1b", pose: "sitFront", x: 850, y: seatY, s: 1.25, top: { kind: "galabeya", color: "#fdfefe" }, shoes: "slippers", shoeColor: "#8d6e63", look: -0.3, eyes: "open", mouth: "smile", armR: [[17, -40], [30, -26], [18, -14]] }) + `<g transform="translate(0 ${seatY})">${T.armchair(850, 0, "#7f8c8d", 1.25).front}</g>`;
  // left side table: the camera on it, the shoes under it
  b += `<rect x="60" y="440" width="120" height="12" rx="4" fill="#8d5a2b"/><rect x="70" y="452" width="8" height="70" fill="#6b4423"/><rect x="162" y="452" width="8" height="70" fill="#6b4423"/>`;
  b += `<g transform="translate(100 440)"><rect x="-26" y="-36" width="52" height="36" rx="6" fill="#263238"/><circle cx="0" cy="-17" r="13" fill="#455a64"/><circle cx="0" cy="-17" r="7" fill="#90a4ae"/><rect x="12" y="-44" width="14" height="8" rx="2" fill="#37474f"/></g>`;
  b += `<g transform="translate(110 520)"><path d="M0 0 L36 0 Q44 0 44 -8 L44 -12 Q26 -14 16 -8 L6 -8 Q0 -6 0 0 Z" fill="#5d4037"/><g transform="translate(42 4)"><path d="M0 0 L36 0 Q44 0 44 -8 L44 -12 Q26 -14 16 -8 L6 -8 Q0 -6 0 0 Z" fill="#5d4037"/></g></g>`;
  // right side table with the glasses
  b += `<rect x="1020" y="470" width="120" height="12" rx="4" fill="#8d5a2b"/><rect x="1030" y="482" width="8" height="64" fill="#6b4423"/><rect x="1122" y="482" width="8" height="64" fill="#6b4423"/>`;
  b += `<g transform="translate(1070 470)" stroke="#263238" stroke-width="3" fill="#cfe7f2" fill-opacity=".5"><ellipse cx="-14" cy="-8" rx="11" ry="8"/><ellipse cx="14" cy="-8" rx="11" ry="8"/><path d="M-3 -9 h6 M-25 -9 l-6 6" fill="none"/></g>`;
  // the desk with the things (plate, cup, bottle, knife, wallet) – the chair back and Shaimaa behind it
  b += person({ ...SHAIMAA, pose: "sitFront", x: 330, y: 610, s: 1.25, legs: { kind: "longskirt", color: "#4a235a" }, shoes: "formal", look: 1, eyes: "open", mouth: "smile", armR: [[15.6, -40], [30, -26], [20, -14]] });
  b += `<rect x="200" y="585" width="560" height="22" rx="6" fill="#9c6b3f"/><rect x="214" y="607" width="150" height="140" fill="#865a34"/><rect x="596" y="607" width="150" height="140" fill="#865a34"/><path d="M364 607 H596" stroke="#6b4423" stroke-width="6"/>`;
  b += `<g transform="translate(300 585)"><ellipse cx="0" cy="-3" rx="34" ry="8" fill="#ffffff" stroke="#d5dbdb" stroke-width="2"/></g><g transform="translate(380 585)"><rect x="-12" y="-26" width="24" height="26" rx="4" fill="#ffffff" stroke="#cfd8dc" stroke-width="2"/><path d="M12 -18 q10 0 8 8 q-2 6 -8 5" stroke="#cfd8dc" stroke-width="3" fill="none"/></g><g transform="translate(460 585)"><rect x="-12" y="-52" width="24" height="52" rx="6" fill="#5d4037" opacity=".9"/><rect x="-6" y="-64" width="12" height="14" rx="3" fill="#bf360c"/></g>`;
  b += `<g transform="translate(540 585) rotate(-10)"><rect x="-36" y="-5" width="48" height="8" rx="3" fill="#cfd8dc"/><rect x="8" y="-8" width="30" height="12" rx="4" fill="#8d6e63"/></g><g transform="translate(650 585)"><rect x="-22" y="-10" width="44" height="12" rx="3" fill="#6d4c41"/></g>`;
  // the woman on all fours, the papers on the floor, the bin
  b += `<g transform="translate(790 700)"><path d="M0 0 L64 -8 L56 8 L-6 14 Z" fill="#ffffff" stroke="#cfd8dc" stroke-width="2"/><path d="M40 12 L110 4 L104 22 L36 28 Z" fill="#fdfefe" stroke="#cfd8dc" stroke-width="2"/></g>`;
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.shoulder("#3b2417"), pose: "sitFront", legPts: [[[-7, 0], [22, 34], [-8, 52]], [[7, 0], [38, 34], [10, 52]]], x: 900, y: 700, s: 1.15, top: { kind: "blouse", color: "#e8daef" }, legs: { kind: "trousers", color: "#4a235a" }, shoes: "none", look: -1, lookY: 2.4, mouth: "o", brows: "worried", armR: [[15.6, -40], [30, -20], [46, 6]], rHand: "open", armL: [[-15.6, -40], [-26, -18], [-20, 6]] });
  b += `<g transform="translate(150 640)"><path d="M-28 0 L28 0 L22 -60 L-22 -60 Z" fill="#455a64"/><path d="M-22 -50 H22 M-24 -34 H24 M-26 -18 H26" stroke="#37474f" stroke-width="3"/><rect x="-32" y="-68" width="64" height="12" rx="5" fill="#546e7a"/></g>`;
  // Khalid walks in with his bag
  b += person({ ...KHALID, pose: "walk", x: 1130, y: 700, s: 1.3, legs: { kind: "trousers", color: "#34495e" }, shoes: "sneakers", look: -1, eyes: "open", mouth: "smile", armL: [[-17, -40], [-28, -22], [-22, -4]], bag: "#6d4c41" });
  return b;
}, [1200, 760]);

// ── the school and the class (تدريب ٢): redrawn ────────────────────────────────
pic("school", "Eine Schule: ein zweistöckiges Gebäude mit Fahne; davor stehen viele Schüler in Schuluniform.", () => {
  let b = H.sky("#8ed0f5", "#e8f7ff", 400, 300) + H.puff(70, 40, 0.5) + H.puff(330, 52, 0.45);
  b += `<rect y="228" width="400" height="72" fill="#cfd8dc"/><rect y="222" width="400" height="10" fill="#9fb0ba"/>`;
  b += `<rect x="60" y="80" width="280" height="148" fill="#f0c98e" stroke="#c9a15f" stroke-width="3"/><path d="M48 80 L200 40 L352 80 Z" fill="#c0392b"/><rect x="170" y="150" width="60" height="78" rx="4" fill="#6d4c41"/>`;
  b += [[90, 100], [136, 100], [244, 100], [290, 100], [90, 160], [136, 160], [244, 160], [290, 160]].map(([x, y]) => `<rect x="${x}" y="${y}" width="26" height="30" rx="3" fill="#cfe9f7" stroke="#9fb8cc" stroke-width="2"/>`).join("");
  b += `<path d="M200 40 V8" stroke="#6d4c41" stroke-width="3"/><path d="M200 8 L230 16 L200 24 Z" fill="#e74c3c"/>`;
  const cols = ["#2e86c1", "#c0392b", "#27ae60", "#d68910", "#8e44ad", "#16a085"];
  for (let i = 0; i < 9; i++) b += person({ kind: i % 2 ? "girl" : "boy", skin: ["light", "mid", "tan"][i % 3], hair: i % 2 ? WOMEN_HAIR.ponytail("#3e2723") : "short", hairColor: "#2a1a10", pose: "stand", x: 40 + i * 40, y: 290 + (i % 2) * 4, s: 0.5, top: { kind: "tshirt", color: cols[i % 6] }, legs: { kind: "trousers", color: "#34495e" }, shadow: false, mouth: "smile" });
  return b;
}, [400, 300]);
pic("class", "Ein Klassenzimmer: Der Lehrer steht an der Tafel, die Schüler sitzen an ihren Tischen.", () => {
  let b = T.room(400, 300, { wall: "#eaf0e4", floorY: 190, floor: "plain", floorColor: "#d8cdb8" });
  b += T.blackboard(110, 14, 180, 80, "letters");
  b += person({ skin: "light", hair: "short", hairColor: "#3a2417", glasses: true, pose: "stand", x: 80, y: 206, s: 0.8, top: { kind: "suit", color: "#f4f6f7", shirt: "#ecf0f1", tie: "#34495e" }, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: 1, mouth: "smile", armR: [[17, -40], [34, -54], [46, -66]], rHand: "point" });
  const desk = (x, y) => `<rect x="${x - 36}" y="${y}" width="72" height="8" rx="3" fill="#c49a72"/><rect x="${x - 30}" y="${y + 8}" width="60" height="22" fill="#a5713f"/>`;
  [[150, 214, "boy", "#2e86c1"], [250, 214, "girl", "#c0392b"], [110, 262, "girl", "#27ae60"], [210, 262, "boy", "#d68910"], [310, 262, "girl", "#8e44ad"]].forEach(([x, y, k, c]) => { b += person({ kind: k, skin: k === "boy" ? "light" : "mid", hair: k === "boy" ? "short" : WOMEN_HAIR.ponytail("#3e2723"), hairColor: "#2a1a10", pose: "sitFront", x, y: y + 4, s: 0.55, top: { kind: "tshirt", color: c }, legs: { kind: "trousers", color: "#34495e" }, shadow: false, mouth: "smile" }) + desk(x, y + 6); });
  return b;
}, [400, 300]);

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
