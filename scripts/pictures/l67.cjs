// Lessons 6 «مِنْ أَيْنَ أَنْتَ؟» (unit-3) and 7 «أَنَا مِصْرِيّ» (unit-4): the dialogue scenes.
// node scripts/pictures/l67.cjs [name-filter]
const path = require("path");
const C = require("./lib/core.cjs");
const P = require("./lib/people.cjs");
const T = require("./lib/props.cjs");
const { H } = require("./l20.cjs");

const ROOT = path.join(__dirname, "..", "..");
const { person, WOMEN_HAIR } = P;

const PICS = [];
const pic = (dir, name, alt, draw, size) => PICS.push({ dir, name, alt, draw, size: size || [1200, 640] });

const AHMAD = { skin: "light", hair: "short", hairColor: "#5a3a22", glasses: true, top: { kind: "suit", color: "#5d6d7e", shirt: "#ffffff", tie: "#c0392b" } };
const ghutra = `<path d="M-13.4 -3 C-14.6 -24 14.6 -24 13.4 -3 L17 16 L-17 16 Z" fill="#ffffff" stroke="#e0e0e0" stroke-width="1"/><ellipse cx="0" cy="-12.6" rx="12.4" ry="3" fill="none" stroke="#1b1b1b" stroke-width="2.4"/>`;
const ABDULLAH = { skin: "tan", hair: "short", hairColor: "#1b1b1b", facial: "beard", facialColor: "#2a1a10", cap: ghutra, top: { kind: "galabeya", color: "#ffffff" } };
const hijabW = { color: "#f4f1ea" };
const FARIDA = { kind: "woman", skin: "light", hijab: hijabW, top: { kind: "blouse", color: "#7d6608" } };
const HANA = { kind: "woman", skin: "light", hair: WOMEN_HAIR.shoulder("#3a2417"), top: { kind: "blouse", color: "#922b21" } };
const MUSTAFA = { skin: "light", hair: "short", hairColor: "#1b1b1b", facial: "mustache", facialColor: "#1b1b1b", top: { kind: "shirt", color: "#5d6d7e", tie: "#922b21" } };
const YAMAHU = { skin: "light", hair: "short", hairColor: "#1b1b1b", glasses: true, top: { kind: "sweater", color: "#7f8c8d" } };
const WOMAN1 = { kind: "woman", skin: "light", hair: WOMEN_HAIR.long("#2a1a10"), top: { kind: "blouse", color: "#f4f4f4" } };
const WOMAN2 = { kind: "woman", skin: "fair", hair: WOMEN_HAIR.curly("#e0c068"), top: { kind: "blouse", color: "#1b1b1b" } };

// ── lesson 6 ───────────────────────────────────────────────────────────────────
pic("unit-3", "office-greeting", "Im Büro: Ahmad im Anzug mit Brille begrüßt Abdullah im weißen Gewand mit Kopftuch (Ghutra) per Handschlag; im Hintergrund ein Schreibtisch mit Laptop und ein Fenster.", () => {
  let b = T.room(1200, 640, { wall: "#e9eef2", floorY: 470, floor: "plain", floorColor: "#c4ccd2" });
  b += T.windowView(70, 80, 300, 230, { sky: "day", curtains: "#34495e" }) + T.framePic(840, 100, 160, 120);
  b += T.officeDesk(300, 520, 420, { computer: true, phone: true, papers: true, color: "#a5713f" });
  b += person({ ...AHMAD, pose: "stand", x: 600, y: 620, s: 1.7, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: 1, eyes: "happy", mouth: "smile", armR: [[17, -40], [36, -34], [60, -30]], rHand: "open", armL: [[-17, -40], [-24, -18], [-20, 2]] });
  b += person({ ...ABDULLAH, pose: "stand", x: 840, y: 620, s: 1.7, shoes: "slippers", shoeColor: "#8d6e63", look: -1, eyes: "happy", mouth: "smile", armL: [[-17, -40], [-36, -34], [-62, -30]], lHand: "open", armR: [[17, -40], [24, -18], [20, 2]] });
  return b;
});
pic("unit-3", "door-evening", "Am Abend vor einer Haustür: Farida mit hellem Kopftuch begrüßt Hana mit kurzen Haaren und Handtasche; die Lampe über der Tür brennt.", () => {
  let b = `<rect width="1200" height="640" fill="${C.vgrad("#1f2d4a", "#3b4a73")}"/><circle cx="1050" cy="90" r="40" fill="#f9f3d3"/><circle cx="1066" cy="82" r="36" fill="#2a3759"/>`;
  b += `<rect x="60" y="120" width="560" height="440" fill="#d9c7a7" stroke="#a88b5c" stroke-width="6"/><rect x="250" y="170" width="190" height="390" rx="6" fill="#8d5a2b" stroke="#6b4423" stroke-width="6"/><rect x="275" y="200" width="140" height="150" rx="4" fill="#a5713f"/><circle cx="410" cy="380" r="9" fill="#d9b04a"/>`;
  b += `<g transform="translate(345 130)"><path d="M-30 0 L30 0 L22 -26 L-22 -26 Z" fill="#37474f"/><circle cy="14" r="12" fill="#ffe27a"/></g><path d="M240 560 L450 560 L560 640 L130 640 Z" fill="#fff3c4" opacity=".28"/>`;
  b += `<rect y="560" width="1200" height="80" fill="#4a4e5a"/>`;
  b += person({ ...FARIDA, pose: "stand", x: 560, y: 628, s: 1.7, legs: { kind: "longskirt", color: "#4a235a" }, shoes: "formal", look: 1, eyes: "happy", mouth: "smile", armR: [[15.6, -40], [34, -36], [58, -34]], rHand: "open", armL: [[-15.6, -40], [-22, -18], [-20, 2]] });
  b += person({ ...HANA, pose: "stand", x: 800, y: 628, s: 1.7, legs: { kind: "trousers", color: "#2c3e50" }, shoes: "heels", look: -1, eyes: "happy", mouth: "smile", armL: [[-15.6, -40], [-34, -36], [-58, -34]], lHand: "open", armR: [[15.6, -40], [24, -18], [20, 2]], bag: "#8e44ad" });
  return b;
});

// ── lesson 7 ───────────────────────────────────────────────────────────────────
pic("unit-4", "airport-scene", "In der Ankunftshalle des Flughafens: Mustafa im Hemd mit Krawatte ist mit Yamahu (Brille, Koffer) zusammengestoßen und entschuldigt sich; hinten hängen Schilder mit Ländernamen.", () => {
  let b = T.room(1200, 640, { wall: "#eaeff3", floorY: 440, floor: "plain", floorColor: "#cfd5da" });
  b += `<rect x="0" y="60" width="1200" height="14" fill="#cfd8dc"/>`;
  [["مِصْر", 150, "#c0392b"], ["الْيَابَان", 420, "#e8eaf6"], ["أَمْرِيكَا", 690, "#2e4a8a"], ["كَنَدَا", 960, "#c0392b"]].forEach(([t, x, c]) => { b += `<rect x="${x - 100}" y="110" width="200" height="56" rx="12" fill="${c}"/>` + C.arText(x, 150, 32, t, { weight: "bold", fill: c === "#e8eaf6" ? "#263238" : "#ffffff" }); });
  b += `<g transform="translate(1040 560)"><rect x="-34" y="-62" width="68" height="62" rx="8" fill="#2e86c1"/><path d="M-12 -62 v-14 h24 v14" stroke="#1b4f72" stroke-width="5" fill="none"/></g>`;
  b += person({ ...MUSTAFA, pose: "stand", x: 470, y: 620, s: 1.7, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: 1, eyes: "open", brows: "worried", mouth: "o", armR: [[17, -40], [36, -52], [46, -70]], rHand: "open", armL: [[-17, -40], [-24, -18], [-20, 2]] });
  b += person({ ...YAMAHU, pose: "stand", x: 700, y: 620, s: 1.7, legs: { kind: "trousers", color: "#2c3e50" }, shoes: "formal", look: -1, eyes: "happy", mouth: "smile", armL: [[-17, -40], [-30, -22], [-30, -4]] });
  b += `<g transform="translate(790 620)"><rect x="-30" y="-72" width="60" height="72" rx="8" fill="#c0392b"/><path d="M-12 -72 v-16 h24 v16" stroke="#7b241c" stroke-width="5" fill="none"/><circle cx="-18" cy="4" r="5" fill="#37474f"/><circle cx="18" cy="4" r="5" fill="#37474f"/></g>`;
  return b;
});
pic("unit-4", "plane-scene", "Im Flugzeug: Zwei Frauen sitzen nebeneinander am Fenster und unterhalten sich – die eine mit langen dunklen Haaren, die andere mit blonden Locken.", () => {
  let b = `<rect width="1200" height="640" fill="#dfe6ec"/><rect x="0" y="0" width="1200" height="640" fill="#cfd8dc"/>`;
  b += `<rect x="120" y="90" width="260" height="360" rx="130" fill="#f4f6f7" stroke="#b0bec5" stroke-width="10"/><rect x="152" y="130" width="196" height="280" rx="98" fill="${C.vgrad("#7ec8f2", "#d9f1ff")}"/><path d="M152 330 q98 -60 196 0 V410 H152 Z" fill="#fdfefe" opacity=".75"/>`;
  b += `<rect x="440" y="420" width="700" height="160" rx="24" fill="#5b7fa6"/><rect x="440" y="360" width="150" height="90" rx="20" fill="#4a6c92"/><rect x="990" y="360" width="150" height="90" rx="20" fill="#4a6c92"/><rect x="440" y="560" width="700" height="80" fill="#34495e"/>`;
  b += person({ ...WOMAN2, pose: "sitFront", x: 640, y: 470, s: 1.8, legs: { kind: "trousers", color: "#2c3e50" }, shoes: "formal", look: 1, eyes: "happy", mouth: "smile" });
  b += person({ ...WOMAN1, pose: "sitFront", x: 900, y: 470, s: 1.8, legs: { kind: "jeans", color: "#2e4053" }, shoes: "sneakers", look: -1, eyes: "happy", mouth: "smile", armL: [[-15.6, -40], [-30, -30], [-24, -22]] });
  b += `<rect x="440" y="470" width="700" height="14" rx="6" fill="#2c3e50" opacity=".45"/>`;
  return b;
});

// ── lesson 7 «general exercises», exercise 4: the library with the lettered students ────────────────────
const LIB = [["أ", "مَأْمُون", "m"], ["ب", "شَيْمَاء", "f"], ["ج", "غَسَّان", "m"], ["د", "عَلَاء", "m"], ["هـ", "إِسْرَاء", "f"], ["و", "عَبَّاس", "m"], ["ز", "عَلِيَّة", "f"], ["ح", "وَائِل", "m"]];
const OWN = { أ: 1, ج: 1, "هـ": 1, ح: 1 }; // the letters whose names are asked in picture 1
function library(missing) {
  let b = T.room(1200, 620, { wall: "#efe6d4", floorY: 430, floor: "wood", floorColor: "#c4966a" });
  for (let i = 0; i < 5; i++) b += `<rect x="${40 + i * 230}" y="40" width="210" height="270" rx="6" fill="#8d5a2b"/>` + [0, 1, 2].map((r) => `<rect x="${50 + i * 230}" y="${52 + r * 86}" width="190" height="74" fill="#6b4423"/>` + Array.from({ length: 9 }, (_, k) => `<rect x="${56 + i * 230 + k * 20}" y="${58 + r * 86 + (k % 3) * 4}" width="15" height="${62 - (k % 3) * 4}" fill="${["#c0392b", "#2e86c1", "#27ae60", "#f39c12", "#8e44ad"][(k + r + i) % 5]}"/>`).join("")).join("");
  b += `<rect x="40" y="410" width="1120" height="16" rx="6" fill="#8d6e63"/>`;
  LIB.forEach(([letter, name, g], i) => {
    const x = 1080 - i * 140;
    const hide = missing === "1" ? OWN[letter] : !OWN[letter];
    const female = g === "f";
    b += person({ kind: female ? "girl" : "boy", skin: ["light", "mid", "tan", "fair"][i % 4], hair: female ? [WOMEN_HAIR.long("#3e2723"), WOMEN_HAIR.ponytail("#2a1a10"), WOMEN_HAIR.shoulder("#5d4037")][i % 3] : ["short", "side", "curly"][i % 3], hairColor: ["#1b1b1b", "#3b2417", "#5a3a22"][i % 3], pose: "stand", x, y: 440, s: 1.05, top: { kind: female ? "blouse" : "tshirt", color: ["#2e86c1", "#c0392b", "#27ae60", "#d68910", "#8e44ad", "#16a085", "#e84393", "#34495e"][i] }, legs: { kind: "trousers", color: "#34495e" }, shoes: "sneakers", look: 0, mouth: "smile", shadow: false });
    b += T.numberBadge(x, 500, letter, "#1f8a8a") + (hide ? `<rect x="${x - 56}" y="520" width="112" height="40" rx="12" fill="#fffdf2" stroke="#c9a227" stroke-width="3" stroke-dasharray="8 6"/>` + C.arText(x, 552, 28, "؟", { weight: "bold", fill: "#c9a227" }) : `<rect x="${x - 56}" y="520" width="112" height="40" rx="12" fill="#ffffff" stroke="#1f8a8a" stroke-width="3"/>` + C.arText(x, 549, 22, name, { weight: "bold", fill: "#14595c" }));
  });
  return b;
}
pic("unit-4", "library-1", "Bild 1 – in der Bibliothek stehen acht Studenten mit den Buchstaben أ bis ح; bei vier von ihnen (أ، ج، هـ، ح) fehlt der Name.", () => library("1"), [1200, 620]);
pic("unit-4", "library-2", "Bild 2 – in der Bibliothek stehen acht Studenten mit den Buchstaben أ bis ح; bei vier von ihnen (ب، د، و، ز) fehlt der Name.", () => library("2"), [1200, 620]);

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
