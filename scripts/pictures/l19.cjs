// Lesson 19 «أَنَا وَأُسْرَتِي» (book pp. 268–275): the pictures.
// node scripts/pictures/l19.cjs [name-filter]
const path = require("path");
const C = require("./lib/core.cjs");
const P = require("./lib/people.cjs");
const T = require("./lib/props.cjs");

const ROOT = path.join(__dirname, "..", "..");
const DIR = "images/a1/unit-10";
const W = 400, H = 300;
const { person, WOMEN_HAIR } = P;
const { tone, f1 } = C;

const nameTag = (x, y, name, s = 1) => C.at(x, y, s, `<rect x="-46" y="-20" width="92" height="30" rx="15" fill="#ffffff" opacity=".95"/><rect x="-46" y="-20" width="92" height="30" rx="15" fill="none" stroke="#1f8a8a" stroke-width="2"/>` + C.arText(0, 3, 19, name, { weight: "bold", fill: "#14595c" }));

// ── the family of Essam (book p. 268): hijab as in the book ────────────────
const SALIH = { skin: "light", hair: "bald", hairColor: "#d5d8dc", glasses: true, facial: "mustache", facialColor: "#e5e7e9" };
const ZAINAB = { kind: "woman", skin: "fair", glasses: true, hijab: { color: "#f3e5c8" } };
const MAHMUD = { skin: "mid", hair: "short", hairColor: "#1b1b1b", facial: "mustache", facialColor: "#1b1b1b" };
const FATIMA = { kind: "woman", skin: "mid", hijab: { color: "#2e4053" } };
const KHADIJA = { kind: "woman", skin: "light", hijab: { color: "#f5b7b1" } };
const TARIQ = { skin: "tan", hair: "side", hairColor: "#1b1b1b" };
const ESSAM = { skin: "light", hair: "short", hairColor: "#1b1b1b" };

const officer = (color = "#5b6b3a") => ({ top: { kind: "suit", color, tie: "#3d4a22", shirt: "#d6d1a6" }, legs: { kind: "trousers", color: tone(color, -0.08) }, shoes: "formal",
  front: `<rect x="-24" y="-50" width="12" height="4.6" rx="1.4" fill="#c9a227"/><rect x="12" y="-50" width="12" height="4.6" rx="1.4" fill="#c9a227"/><circle cx="-18" cy="-48" r="1.2" fill="#fff8dc"/><circle cx="18" cy="-48" r="1.2" fill="#fff8dc"/><rect x="5" y="-38" width="9" height="2.4" fill="#e74c3c"/><rect x="5" y="-35.6" width="9" height="2.4" fill="#2e86c1"/><rect x="-14" y="-38" width="8" height="2.4" fill="#c9a227"/>` });
const officerCap = (color = "#5b6b3a") => `<path d="M-14 -82 C-14 -94 14 -94 14 -82 Z" fill="${color}"/><rect x="-15" y="-84" width="30" height="5" rx="2" fill="${tone(color, -0.25)}"/><path d="M-12 -79 Q0 -74 12 -79 L10 -76 Q0 -72 -10 -76 Z" fill="#1b1b1b"/><circle cx="0" cy="-88" r="3" fill="#c9a227"/>`;
const nurseCap = `<path d="M-9 -88 L9 -88 L7 -80 L-7 -80 Z" fill="#ffffff" stroke="#d5d8dc" stroke-width=".8"/><path d="M1.8 -86.6 A3 3 0 1 0 1.8 -81.4 A2.3 2.3 0 1 1 1.8 -86.6 Z" fill="#e53935"/>`;
const tray = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-22" y="-2" width="44" height="6" rx="2" fill="#90a4ae"/><rect x="-16" y="-16" width="9" height="14" rx="2" fill="#a04000"/><rect x="-15" y="-19" width="7" height="4" fill="#ecf0f1"/><rect x="-4" y="-12" width="8" height="10" rx="1.5" fill="#5dade2"/><rect x="7" y="-9" width="12" height="7" rx="3" fill="#f5b7b1"/><circle cx="11" cy="-5.5" r="1.4" fill="#ffffff"/></g>`;

/** A framed scene (400×300) scaled into a panel with a caption under it. */
function panel(x, y, w, inner, caption, crop = [40, 30, 320, 240]) {
  const s = w / crop[2], h = crop[3] * s;
  return `<g transform="translate(${x} ${y})"><rect x="-6" y="-6" width="${w + 12}" height="${h + 60}" rx="18" fill="#ffffff"/><g clip-path="${C.clip(`<rect width="${w}" height="${h}" rx="12"/>`)}"><g transform="scale(${f1(s)}) translate(${-crop[0]} ${-crop[1]})">${inner}</g></g><rect width="${w}" height="${h}" rx="12" fill="none" stroke="#e5d8c0" stroke-width="2"/>${C.arText(w / 2, h + 40, 25, caption, { weight: "bold", fill: "#2f2a26" })}</g>`;
}

const PICS = [];
const pic = (name, alt, draw, size, view) => PICS.push({ name, alt, draw, size, view });

// ── تقديم (١ أ): the family photo ──────────────────────────────────────────
pic("essam-family", "Essams Familienfoto: vorne auf dem Sofa Khadija, Großvater Salih und Großmutter Zainab; dahinter der Vater Mahmud und die Mutter Fatima; links Tarek, rechts Essam.", () => {
  let b = `<rect width="1200" height="700" fill="#e9dcc6"/><rect x="26" y="26" width="1148" height="648" rx="10" fill="#fffaf0"/>`;
  b += `<g clip-path="${C.clip(`<rect x="44" y="44" width="1112" height="612" rx="6"/>`)}">`;
  b += `<rect x="44" y="44" width="1112" height="612" fill="${C.vgrad("#f6e3c4", "#eed2a8")}"/><circle cx="600" cy="300" r="440" fill="${C.glow("#fff6e3")}"/>`;
  b += `<rect x="44" y="588" width="1112" height="70" fill="#b98a5e"/><rect x="44" y="586" width="1112" height="5" fill="#9c7048"/>`;
  b += T.framePic(118, 92, 120, 86, "#b7950b") + T.plant(1072, 600, 1.6);
  // back row: Mahmud and Fatima behind the sofa
  b += person({ ...MAHMUD, ...officer(), pose: "stand", x: 512, y: 518, s: 1.9, look: 0.4, mouth: "smile" });
  b += person({ ...FATIMA, pose: "stand", x: 688, y: 522, s: 1.86, top: { kind: "dress", color: "#5d6d7e" }, look: -0.4, mouth: "smile", eyes: "happy" });
  // the sofa
  const sf = T.sofa(0, 0, 330, "#a04000");
  b += C.at(600, 506, 1.9, sf.back);
  b += person({ ...KHADIJA, pose: "sitFront", x: 410, y: 506, s: 1.86, top: { kind: "blouse", color: "#fdfefe" }, legs: { kind: "longskirt", color: "#7d3c98" }, shoes: "formal", shoeColor: "#6d4c41", look: 0.5, eyes: "happy", mouth: "smile",
    armR: [[15.6, -40], [22, -18], [8, -6]], armL: [[-15.6, -40], [-22, -18], [-8, -6]] });
  b += person({ ...SALIH, pose: "sitFront", x: 600, y: 506, s: 1.9, top: { kind: "suit", color: "#7f8c8d", tie: "#34495e", shirt: "#ffffff" }, legs: { kind: "trousers", color: "#626567" }, shoes: "formal", mouth: "grin",
    armR: [[17, -40], [28, -18], [20, -4]], armL: [[-17, -40], [-28, -18], [-20, -4]] });
  b += person({ ...ZAINAB, pose: "sitFront", x: 790, y: 506, s: 1.86, top: { kind: "dress", color: "#f5eef8" }, shoes: "formal", shoeColor: "#5d4037", mouth: "smile", eyes: "happy",
    armR: [[15.6, -40], [22, -18], [6, -6]], armL: [[-15.6, -40], [-22, -18], [-6, -6]] });
  b += C.at(600, 506, 1.9, sf.front);
  // the sides: Tarek and Essam
  b += person({ ...TARIQ, pose: "stand", x: 190, y: 640, s: 1.9, top: { kind: "suit", color: "#2c3e50", tie: "#922b21", shirt: "#ffffff" }, legs: { kind: "trousers", color: "#212f3d" }, look: 0.6, mouth: "smile" });
  b += person({ ...ESSAM, pose: "stand", x: 1010, y: 640, s: 1.9, top: { kind: "shirt", color: "#d6eaf8" }, outer: { color: "#a67c52" }, legs: { kind: "jeans", color: "#2e4053" }, look: -0.6, mouth: "grin" });
  b += `</g>`;
  // the names
  b += nameTag(512, 94, "مَحْمُود", 1.35) + nameTag(688, 98, "فَاطِمَة", 1.35) + nameTag(190, 266, "طَارِق", 1.35) + nameTag(1010, 266, "عِصَام", 1.35);
  b += nameTag(410, 628, "خَدِيجَة", 1.35) + nameTag(600, 628, "صَالِح", 1.35) + nameTag(790, 628, "زَيْنَب", 1.35);
  return b;
}, [1200, 700]);

// ── تقديم (١ ب): the jobs, one picture with seven panels ───────────────────
const JOB_SCENES = {
  salih: () => {
    let b = T.room(W, H, { wall: "#eaf2f8", floorY: 262, floor: "plain", floorColor: "#aab7b8" });
    b += `<rect x="40" y="40" width="110" height="80" fill="#d6eaf8" stroke="#5dade2" stroke-width="2"/><path d="M52 104 V64 L80 50 L108 64 V104 Z M64 104 V80 H96 V104" stroke="#2e86c1" stroke-width="2" fill="none"/><path d="M120 60 h20 M120 70 h20 M120 80 h14" stroke="#5dade2" stroke-width="2"/>`;
    b += person({ ...SALIH, pose: "stand", x: 230, y: 290, s: 1.12, top: { kind: "shirt", color: "#f8f9f9", tie: "#c0392b" }, outer: { color: "#7f8c8d" }, legs: { kind: "trousers", color: "#626567" }, shoes: "formal", look: -0.6, mouth: "grin",
      armR: [[17, -40], [26, -18], [10, -16]], armL: [[-17, -40], [-26, -20], [-38, -26]],
      held: `<g transform="translate(-14 -30) rotate(-8)"><rect x="-36" y="-22" width="62" height="44" fill="#2e86c1"/><path d="M-30 14 V-8 L-6 -18 L18 -8 V14 Z M-20 14 V0 H8 V14 M-30 -8 H18" stroke="#ffffff" stroke-width="1.6" fill="none"/></g>` });
    b += `<path d="M300 236 C300 218 336 218 336 236 Z" fill="#f4d03f"/><rect x="296" y="234" width="44" height="6" rx="2" fill="#d4ac0d"/>`;
    return b;
  },
  mahmud: () => {
    let b = T.room(W, H, { wall: "#f4ecd8", floorY: 262, floor: "plain", floorColor: "#c9b79a" });
    b += `<rect x="300" y="50" width="4" height="212" fill="#7f8c8d"/><path d="M304 56 h60 v40 h-60 Z" fill="#27ae60"/><path d="M304 69 h60 M304 83 h60" stroke="#ffffff" stroke-width="13"/><path d="M304 69 h60" stroke="#ffffff" stroke-width="0"/>`;
    b += `<circle cx="90" cy="90" r="34" fill="#c9a227"/><circle cx="90" cy="90" r="26" fill="#f7dc6f"/><path d="M90 70 l6 14 h15 l-12 9 l5 15 l-14 -9 l-14 9 l5 -15 l-12 -9 h15 Z" fill="#c9a227"/>`;
    b += person({ ...MAHMUD, ...officer(), pose: "stand", x: 196, y: 290, s: 1.15, mouth: "smile", front: officer().front + officerCap(), armR: [[17, -40], [30, -60], [14, -80]], rHand: "open" });
    return b;
  },
  tariq: () => {
    let b = T.room(W, H, { wall: "#fbeee6", floorY: 262, floor: "plain", floorColor: "#c9b79a" });
    b += `<rect x="40" y="46" width="90" height="70" rx="4" fill="#ffffff" stroke="#d5d8dc" stroke-width="2"/><path d="M50 104 L70 84 L86 94 L118 60" stroke="#27ae60" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    b += T.officeChairBack(196, 198, "#5d6d7e");
    b += person({ ...TARIQ, pose: "bust", x: 196, y: 206, s: 1.12, top: { kind: "shirt", color: "#aed6f1", tie: "#922b21" }, look: 1, mouth: "smile", armR: [[17, -40], [30, -18], [44, -6]], armL: [[-17, -40], [-26, -18], [-6, -6]] });
    b += T.officeDesk(210, 210, 290, { computer: true, phone: false, papers: false, facing: 1 });
    b += `<g transform="translate(150 200)"><rect x="-16" y="-20" width="32" height="40" rx="4" fill="#34495e"/><rect x="-12" y="-16" width="24" height="9" rx="1" fill="#a9dfbf"/>${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${-12 + c * 9}" y="${-3 + r * 7}" width="6" height="5" rx="1" fill="#ecf0f1"/>`).join("")).join("")}</g>`;
    return b;
  },
  zainab: () => {
    let b = T.room(W, H, { wall: "#f5eef8", floorY: 262, floor: "plain", floorColor: "#c9b79a" });
    b += `<rect x="60" y="40" width="70" height="90" rx="3" fill="#ffffff" stroke="#d5d8dc" stroke-width="2"/><path d="M70 56 h50 M70 66 h50 M70 76 h36 M70 92 h50 M70 102 h40" stroke="#aab7b8" stroke-width="2.4"/>`;
    b += T.officeChairBack(220, 196, "#6c3483");
    b += person({ ...ZAINAB, pose: "bust", x: 220, y: 204, s: 1.12, top: { kind: "dress", color: "#d2b4de" }, look: -0.6, mouth: "smile", armR: [[15.6, -40], [26, -18], [12, -6]], armL: [[-15.6, -40], [-30, -20], [-34, -6]],
      held: `<g transform="translate(-30 -10) rotate(30)"><rect x="-1.4" y="-9" width="2.8" height="16" fill="#1b1b1b"/></g>` });
    b += T.officeDesk(210, 208, 320, { computer: false, phone: true, papers: true, color: "#784212" });
    b += `<g transform="translate(270 196)"><path d="M-32 0 L-28 -16 L28 -16 L32 0 Z" fill="#f7dc6f"/>${C.arText(0, -4, 11, "الْمُدِيرَة", { weight: "bold", fill: "#6e2c00" })}</g>`;
    return b;
  },
  fatima: () => {
    let b = T.room(W, H, { wall: "#eef4e6", floorY: 262, floor: "plain", floorColor: "#c9b79a" });
    b += T.blackboard(30, 36, 220, 136, "math");
    b += person({ ...FATIMA, pose: "stand", x: 300, y: 290, s: 1.12, top: { kind: "dress", color: "#f8f9f9" }, outer: { color: "#1a5276", long: true }, shoes: "formal", look: -1, mouth: "open", brows: "up", armL: [[-15.6, -40], [-40, -50], [-62, -60]], lHand: "point" });
    return b;
  },
  khadija: () => {
    let b = T.room(W, H, { wall: "#e8f8f5", floorY: 262, floor: "tiles", floorColor: "#dfe9e6" });
    b += `<rect x="40" y="40" width="70" height="70" rx="6" fill="#ffffff" stroke="#d5f5e3" stroke-width="3"/><path d="M84 60 A18 18 0 1 0 84 92 A14 14 0 1 1 84 60 Z" fill="#e53935"/>`;
    b += `<rect x="290" y="150" width="70" height="112" rx="4" fill="#d5dbdb"/><rect x="296" y="160" width="58" height="40" rx="3" fill="#ffffff"/><rect x="296" y="208" width="58" height="40" rx="3" fill="#ffffff"/>`;
    b += person({ ...KHADIJA, pose: "stand", x: 196, y: 290, s: 1.12, top: { kind: "dress", color: "#ffffff" }, shoes: "formal", shoeColor: "#ffffff", mouth: "smile", eyes: "happy", look: 0.4,
      armR: [[15.6, -40], [24, -18], [16, -8]], armL: [[-15.6, -40], [-24, -18], [-16, -8]], held: tray(0, -10), front: nurseCap });
    return b;
  },
  essam: () => {
    let b = T.room(W, H, { wall: "#f3e9dc", floorY: 262, floor: "plain", floorColor: "#a1887f" });
    b += `<g transform="translate(320 90)"><path d="M0 -40 V40 M-26 -26 H26" stroke="#b7950b" stroke-width="4" stroke-linecap="round"/><path d="M-26 -26 L-36 0 H-16 Z M26 -26 L16 0 H36 Z" fill="#f7dc6f" stroke="#b7950b" stroke-width="2"/><rect x="-16" y="38" width="32" height="6" rx="2" fill="#b7950b"/></g>`;
    b += `<rect x="20" y="200" width="120" height="62" fill="#784212"/><rect x="14" y="194" width="132" height="10" rx="3" fill="#6e2c00"/>`;
    b += person({ ...ESSAM, pose: "stand", x: 206, y: 290, s: 1.15, top: { kind: "suit", color: "#1b1b1b", tie: "#1b1b1b", shirt: "#ffffff" }, outer: { color: "#111111", long: true }, legs: { kind: "trousers", color: "#1b1b1b" }, look: -0.5, mouth: "open", brows: "up",
      armL: [[-17, -40], [-36, -58], [-52, -74]], lHand: "open", armR: [[17, -40], [24, -18], [18, -8]], held: `<rect x="10" y="-16" width="18" height="24" rx="2" fill="#fdfefe" transform="rotate(-10 19 -4)"/>` });
    return b;
  },
};
const JOB_CAPTIONS = [["salih", "جَدِّي صَالِح مُهَنْدِسٌ"], ["mahmud", "أَبِي مَحْمُود ضَابِطٌ"], ["tariq", "أَخِي طَارِق مُحَاسِبٌ"], ["zainab", "جَدَّتِي زَيْنَب مُدِيرَةٌ"], ["fatima", "وَالِدَتِي فَاطِمَة مُدَرِّسَةٌ"], ["khadija", "أُخْتِي خَدِيجَة مُمَرِّضَةٌ"], ["essam", "أَنَا عِصَام مُحَامٍ"]];
pic("essam-jobs", "Die Berufe in Essams Familie: Großvater Salih ist Ingenieur, Vater Mahmud Offizier, Bruder Tarek Buchhalter, Großmutter Zainab Direktorin, Mutter Fatima Lehrerin, Schwester Khadija Krankenschwester, Essam Anwalt.", () => {
  let b = `<rect width="1200" height="820" fill="#f7f1e3"/>`;
  const w = 270, gap = 26, top = [4, 3, 2, 1].map((k) => 1200 - 20 - k * w - (k - 1) * gap + 0);
  const row1 = [0, 1, 2, 3].map((i) => 1200 - 24 - (i + 1) * w - i * gap);
  const row2 = [0, 1, 2].map((i) => 1200 - 24 - 148 - (i + 1) * w - i * gap);
  void top;
  JOB_CAPTIONS.forEach(([id, cap], n) => {
    const x = n < 4 ? row1[n] : row2[n - 4];
    const y = n < 4 ? 24 : 326;
    b += panel(x, y, w, JOB_SCENES[id](), cap);
  });
  return b;
}, [1200, 622]);

// ── تدريب (٣): six jobs ────────────────────────────────────────────────────
pic("t3-engineer", "Ein Ingenieur arbeitet an elektronischen Geräten.", () => {
  let b = T.room(W, H, { wall: "#eaf2f8", floorY: 256, floor: "plain", floorColor: "#aab7b8" });
  b += `<rect x="220" y="70" width="150" height="150" rx="6" fill="#5d6d7e"/><rect x="230" y="80" width="60" height="40" rx="3" fill="#1b2631"/><path d="M234 104 q8 -16 16 0 t16 0 t16 0" stroke="#58d68d" stroke-width="2" fill="none"/>`;
  b += [[316, 96], [346, 96], [316, 136], [346, 136]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#d5d8dc"/><path d="M${x} ${y} l6 -6" stroke="#2c3e50" stroke-width="2.4"/>`).join("") + `<rect x="232" y="132" width="56" height="10" rx="3" fill="#f4d03f"/><rect x="232" y="150" width="130" height="56" rx="4" fill="#85929e"/>${[0, 1, 2, 3, 4].map((i) => `<circle cx="${250 + i * 24}" cy="178" r="5" fill="${["#e74c3c", "#f4d03f", "#58d68d", "#5dade2", "#e74c3c"][i]}"/>`).join("")}`;
  b += person({ skin: "light", hair: "side", hairColor: "#6d4c41", glasses: true, pose: "stand", x: 150, y: 288, s: 1.12, top: { kind: "labcoat", color: "#f8fafb", shirt: "#aed6f1" }, legs: { kind: "trousers", color: "#5d6d7e" }, shoes: "formal",
    look: 1, mouth: "smile", brows: "focus", armR: [[17, -40], [40, -40], [62, -60]], rHand: "point" });
  return b;
}, null, [40, 40, 340, 255]);

pic("t3-nurse", "Eine Krankenschwester trägt ein Tablett mit Medikamenten.", () => {
  let b = T.room(W, H, { wall: "#e8f8f5", floorY: 262, floor: "tiles", floorColor: "#dfe9e6" });
  b += `<rect x="280" y="120" width="96" height="142" rx="6" fill="#ffffff" stroke="#d5d8dc" stroke-width="2"/><rect x="290" y="140" width="76" height="12" rx="3" fill="#aed6f1"/><path d="M60 60 h40 M80 40 v40" stroke="#e74c3c" stroke-width="12"/>`;
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.curly("#a04000"), pose: "stand", x: 190, y: 290, s: 1.14, top: { kind: "dress", color: "#d6eaf8" }, shoes: "formal", shoeColor: "#ffffff", mouth: "smile", eyes: "open", look: 0.4,
    armR: [[15.6, -40], [24, -18], [16, -8]], armL: [[-15.6, -40], [-24, -18], [-16, -8]], held: tray(0, -10), front: nurseCap });
  return b;
}, null, [50, 30, 300, 225]);

pic("t3-actor", "Ein Schauspieler spielt auf der Bühne.", () => {
  let b = `<rect width="${W}" height="${H}" fill="#2c1b33"/><path d="M60 0 L0 300 H130 L120 0 Z" fill="#fff3c4" opacity=".18"/><path d="M340 0 L270 300 H400 L400 0 Z" fill="#fff3c4" opacity=".12"/>`;
  b += `<rect y="250" width="${W}" height="50" fill="#8d5a2b"/><rect y="248" width="${W}" height="6" fill="#6e4b2a"/>`;
  b += `<path d="M0 0 H70 Q60 120 80 250 H0 Z" fill="#922b21"/><path d="M400 0 H330 Q340 120 320 250 H400 Z" fill="#922b21"/><path d="M0 0 H400 V30 Q300 50 200 30 Q100 50 0 30 Z" fill="#b03a2e"/>`;
  b += `<circle cx="200" cy="150" r="110" fill="${C.glow("#fff3c4")}" opacity=".7"/>`;
  b += person({ skin: "light", hair: "short", hairColor: "#3b2a20", pose: "apart", x: 200, y: 282, s: 1.15, top: { kind: "galabeya", color: "#fdfefe" }, shoes: "slippers", shoeColor: "#a04000", look: 0.5, lookY: -1, mouth: "open", brows: "up",
    armR: [[17, -40], [38, -60], [50, -84]], rHand: "open", armL: [[-17, -40], [-28, -20], [-20, -8]],
    front: `<path d="M-17 -48 C-6 -30 8 -10 16 20 L6 22 C0 -2 -10 -26 -22 -40 Z" fill="#c0392b"/><g fill="#27ae60">${[-14, -9, -4, 2, 7, 12].map((x, i) => `<ellipse cx="${x}" cy="${-84 + Math.abs(x) * 0.18}" rx="3.4" ry="1.8" transform="rotate(${x * 2} ${x} -84)"/>`).join("")}</g>` });
  b += `<g fill="#f4d03f" opacity=".9">${[[110, 70], [300, 60], [86, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join("")}</g>`;
  return b;
}, null, [50, 30, 300, 225]);

pic("t3-lawyer", "Ein Anwalt spricht im Gericht.", () => {
  let b = T.room(W, H, { wall: "#f3e9dc", floorY: 262, floor: "plain", floorColor: "#8d6e63" });
  b += `<rect x="220" y="140" width="170" height="122" fill="#6e2c00"/><rect x="212" y="132" width="186" height="12" rx="3" fill="#5d4037"/><rect x="250" y="70" width="110" height="70" rx="6" fill="#784212"/>`;
  b += `<g transform="translate(305 60)"><path d="M0 -26 V24 M-18 -16 H18" stroke="#f4d03f" stroke-width="3" stroke-linecap="round"/><path d="M-18 -16 L-25 2 H-11 Z M18 -16 L11 2 H25 Z" fill="#f7dc6f"/></g>`;
  b += person({ skin: "mid", hair: "side", hairColor: "#1b1b1b", glasses: true, pose: "stand", x: 140, y: 290, s: 1.15, top: { kind: "suit", color: "#1b1b1b", tie: "#7b241c", shirt: "#ffffff" }, outer: { color: "#111111", long: true }, legs: { kind: "trousers", color: "#1b1b1b" }, look: 1, mouth: "open", brows: "up",
    armR: [[17, -40], [38, -58], [56, -76]], rHand: "open" });
  return b;
}, null, [40, 30, 320, 240]);

pic("t3-pilot", "Ein Pilot sitzt im Cockpit eines Flugzeugs.", () => {
  let b = `<rect width="${W}" height="${H}" fill="#37474f"/>`;
  b += `<path d="M0 0 H400 V130 Q300 160 200 150 Q100 160 0 130 Z" fill="${C.vgrad("#5dade2", "#d6eaf8")}"/>` + T.cloud(90, 70, 1.1) + T.cloud(300, 50, 0.9) + T.cloud(220, 110, 0.7);
  b += `<path d="M0 0 L60 150 M400 0 L340 150 M200 0 V150" stroke="#263238" stroke-width="10"/>`;
  b += `<rect x="40" y="200" width="320" height="100" rx="10" fill="#263238"/>${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${80 + i * 48}" cy="236" r="13" fill="#1b2631" stroke="#90a4ae" stroke-width="2"/><path d="M${80 + i * 48} 236 l7 -6" stroke="#f4d03f" stroke-width="2"/>`).join("")}${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${70 + i * 34}" y="268" width="22" height="10" rx="2" fill="${i % 3 ? "#58d68d" : "#e74c3c"}"/>`).join("")}`;
  b += `<rect x="128" y="120" width="140" height="80" rx="20" fill="#455a64"/>`;
  b += person({ skin: "light", hair: "short", hairColor: "#3b2a20", pose: "bust", x: 200, y: 214, s: 1.15, top: { kind: "shirt", color: "#ffffff", tie: "#1b1b1b" }, look: 0, mouth: "grin",
    armR: [[17, -40], [30, -20], [40, -14]], armL: [[-17, -40], [-30, -20], [-40, -14]],
    front: `<rect x="-24" y="-50" width="10" height="4" fill="#f4d03f"/><rect x="14" y="-50" width="10" height="4" fill="#f4d03f"/><path d="M-17 -74 C-17 -96 17 -96 17 -74" stroke="#263238" stroke-width="3.4" fill="none"/><rect x="-21" y="-78" width="8" height="12" rx="3" fill="#263238"/><rect x="13" y="-78" width="8" height="12" rx="3" fill="#263238"/><path d="M-17 -68 Q-14 -56 -6 -56" stroke="#263238" stroke-width="1.8" fill="none"/><circle cx="-5" cy="-56" r="2" fill="#263238"/>` });
  b += `<rect x="186" y="196" width="28" height="22" rx="6" fill="#1b2631"/>`;
  return b;
}, null, [40, 30, 320, 240]);

pic("t3-teacher", "Eine Lehrerin zeigt den Schülern etwas an der Tafel.", () => {
  let b = T.room(W, H, { wall: "#f4ecd8", floorY: 262, floor: "plain", floorColor: "#c9b79a" });
  b += T.blackboard(30, 36, 230, 140, "math");
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.long("#a04000"), pose: "stand", x: 306, y: 288, s: 1.12, top: { kind: "blouse", color: "#48c9b0" }, legs: { kind: "skirt", color: "#5b6fa6" }, shoes: "heels", look: -1, mouth: "open", brows: "up",
    armL: [[-15.6, -40], [-40, -50], [-64, -62]], lHand: "point" });
  b += [[70, 236, "#3b2a20", 1.6, "#2e86c1"], [160, 244, "#6d4c41", 1.5, "#e74c3c"], [240, 250, "#1b1b1b", 1.4, "#27ae60"]].map(([x, y, h, s, c]) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-16" y="14" width="32" height="20" rx="10" fill="${c}"/><ellipse cx="-11" cy="2" rx="2.6" ry="3.6" fill="#e3ad87"/><ellipse cx="11" cy="2" rx="2.6" ry="3.6" fill="#e3ad87"/><ellipse cx="0" cy="0" rx="11.5" ry="13" fill="${h}"/></g>`).join("");
  return b;
}, null, [20, 30, 360, 270]);

// ── تدريب (١): Adil's family on the sofa (replaces the small old picture) ──
pic("adil-family", "Adils Familie im Wohnzimmer: Samiha, Adil, Nima, Salah, Duaa und Wail.", () => {
  let b = T.room(1200, 700, { wall: "#f2e6d8", floorY: 560, floorColor: "#b98a5e" });
  b += `<circle cx="600" cy="300" r="460" fill="${C.glow("#fff8e7")}"/>` + T.framePic(520, 70, 160, 104, "#b7950b") + T.windowView(90, 70, 160, 170, { sky: "day", curtains: "#c39bd3" });
  // left armchairs: Samiha, Adil
  const a1 = T.armchair(0, 0, "#7d3c98", 1);
  b += C.at(150, 470, 1.9, a1.back);
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.long("#6e2c00"), pose: "sitFront", x: 150, y: 470, s: 1.85, top: { kind: "blouse", color: "#f5b7b1" }, legs: { kind: "skirt", color: "#5b6fa6" }, shoes: "heels", look: 0.6, mouth: "smile", eyes: "happy",
    armR: [[15.6, -40], [22, -18], [10, -6]], armL: [[-15.6, -40], [-22, -18], [-10, -6]] });
  b += C.at(150, 470, 1.9, a1.front);
  b += C.at(330, 470, 1.9, a1.back);
  b += person({ skin: "mid", hair: "side", hairColor: "#1b1b1b", pose: "sitFront", x: 330, y: 470, s: 1.9, top: { kind: "shirt", color: "#ffffff" }, outer: { color: "#7b241c" }, legs: { kind: "trousers", color: "#5d6d7e" }, shoes: "formal", look: 0.6, mouth: "grin",
    armR: [[17, -40], [34, -34], [44, -48]], rHand: "open", armL: [[-17, -40], [-24, -18], [-12, -6]] });
  b += C.at(330, 470, 1.9, a1.front);
  // the sofa: Nima, Salah, Duaa
  const sf = T.sofa(0, 0, 300, "#d4ac0d");
  b += C.at(690, 470, 1.9, sf.back);
  b += person({ kind: "woman", skin: "mid", hijab: { color: "#1b1b1b" }, pose: "sitFront", x: 560, y: 470, s: 1.85, top: { kind: "dress", color: "#5d6d7e" }, shoes: "formal", look: 0.4, mouth: "smile",
    armR: [[15.6, -40], [22, -18], [8, -6]], armL: [[-15.6, -40], [-22, -18], [-8, -6]] });
  b += person({ skin: "light", hair: "bald", hairColor: "#d5d8dc", facial: "mustache", facialColor: "#e5e7e9", pose: "sitFront", x: 700, y: 470, s: 1.9, top: { kind: "suit", color: "#a6acaf", tie: "#7b241c", shirt: "#ffffff" }, legs: { kind: "trousers", color: "#7f8c8d" }, shoes: "formal", look: -0.3, mouth: "grin",
    armR: [[17, -40], [24, -18], [10, -6]], armL: [[-17, -40], [-24, -18], [-10, -6]] });
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.shoulder("#784212"), pose: "sitFront", x: 836, y: 470, s: 1.8, top: { kind: "blouse", color: "#f8f9f9" }, legs: { kind: "jeans", color: "#5dade2" }, shoes: "sneakers", look: 0.6, mouth: "grin", eyes: "happy",
    armR: [[15.6, -40], [22, -18], [8, -6]], armL: [[-15.6, -40], [-22, -18], [-8, -6]] });
  b += C.at(690, 470, 1.9, sf.front);
  // right armchair: Wail
  b += C.at(1040, 470, 1.9, a1.back);
  b += person({ kind: "boy", skin: "mid", hair: "short", hairColor: "#1b1b1b", pose: "sitFront", x: 1040, y: 470, s: 1.65, top: { kind: "tshirt", color: "#2e86c1" }, legs: { kind: "jeans", color: "#2e4053" }, shoes: "sneakers", look: -0.8, mouth: "grin",
    armR: [[14, -40], [20, -18], [8, -6]], armL: [[-14, -40], [-20, -18], [-8, -6]] });
  b += C.at(1040, 470, 1.9, a1.front);
  // the coffee table
  b += `<ellipse cx="600" cy="600" rx="220" ry="34" fill="#8d5a2b"/><ellipse cx="600" cy="594" rx="220" ry="34" fill="#a5713f"/><rect x="430" y="610" width="14" height="70" fill="#6b4423"/><rect x="756" y="610" width="14" height="70" fill="#6b4423"/>`;
  b += `<g transform="translate(560 590) scale(1.8)"><path d="M-8 0 L8 0 L6 -16 L-6 -16 Z" fill="#5dade2"/><path d="M0 -16 L-8 -34 M0 -16 L0 -38 M0 -16 L8 -32" stroke="#27ae60" stroke-width="2"/><circle cx="-8" cy="-36" r="4.6" fill="#e74c3c"/><circle cx="0" cy="-41" r="4.6" fill="#f4d03f"/><circle cx="9" cy="-34" r="4.6" fill="#ec7063"/></g>` + T.teacup(660, 590, 1.8) + T.teacup(700, 594, 1.6);
  // the names
  b += nameTag(150, 286, "سَمِيحَة", 1.4) + nameTag(330, 280, "عَادِل", 1.4) + nameTag(560, 286, "نِعْمَة", 1.4) + nameTag(700, 280, "صَلَاح", 1.4) + nameTag(836, 292, "دُعَاء", 1.4) + nameTag(1040, 312, "وَائِل", 1.4);
  return b;
}, [1200, 700]);

// ── تدريب (٥): Hanaa shows Shirin a photo ──────────────────────────────────
pic("hanaa-shirin", "Hanaa (mit Kopftuch) zeigt Schirin ein Foto: Hinter Hanaa steht ihr Mann Emad, daneben ihr Sohn Samir.", () => {
  let b = T.room(1200, 640, { wall: "#f4ecf7", floorY: 560, floorColor: "#a98a6a" });
  b += `<circle cx="600" cy="260" r="420" fill="${C.glow("#fff8e7")}"/>` + T.plant(80, 560, 2);
  // the photo they look at, shown large between them
  const ph = (() => {
    let p = `<rect x="-130" y="-100" width="260" height="190" fill="#ffffff"/><rect x="-118" y="-88" width="236" height="152" fill="${C.vgrad("#d6eaf8", "#f9e79f")}"/>`;
    p += `<g clip-path="${C.clip(`<rect x="-118" y="-88" width="236" height="152"/>`)}">`;
    p += person({ skin: "mid", hair: "short", hairColor: "#1b1b1b", facial: "mustache", facialColor: "#1b1b1b", pose: "stand", x: -20, y: 160, s: 1.05, top: { kind: "suit", color: "#2c3e50", tie: "#c0392b", shirt: "#ffffff" }, mouth: "smile" });
    p += person({ kind: "woman", skin: "light", hijab: { color: "#fdfefe" }, pose: "bust", x: -20, y: 94, s: 0.95, top: { kind: "blouse", color: "#7d3c98" }, mouth: "smile", eyes: "happy" });
    p += person({ skin: "light", hair: "side", hairColor: "#3b2a20", pose: "stand", x: 70, y: 150, s: 0.92, top: { kind: "tshirt", color: "#27ae60" }, legs: { kind: "jeans", color: "#2e4053" }, mouth: "grin" });
    p += `</g>`;
    return p;
  })();
  b += `<g transform="translate(600 196) rotate(-3) scale(1.55)"><rect x="-136" y="-106" width="272" height="202" fill="#000" opacity=".12" transform="translate(6 8)"/>${ph}</g>`;
    // Hanaa (left)
  const a1 = T.armchair(0, 0, "#6c3483", 1);
  b += C.at(420, 450, 1.95, a1.back);
  b += person({ kind: "woman", skin: "light", hijab: { color: "#fdfefe" }, pose: "sitFront", x: 420, y: 450, s: 1.95, top: { kind: "blouse", color: "#7d3c98" }, legs: { kind: "longskirt", color: "#4a235a" }, shoes: "formal", look: 1, eyes: "happy", mouth: "grin",
    armR: [[15.6, -40], [30, -26], [46, -32]], armL: [[-15.6, -40], [-22, -18], [-6, -8]], held: `<g transform="translate(52 -36) rotate(-8)"><rect x="-16" y="-12" width="32" height="24" fill="#ffffff"/><rect x="-13" y="-9" width="26" height="18" fill="#aed6f1"/></g>` });
  b += C.at(420, 450, 1.95, a1.front);
  // Shirin (right)
  b += C.at(780, 450, 1.95, a1.back);
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.long("#d4ac0d"), pose: "sitFront", x: 780, y: 450, s: 1.95, top: { kind: "sweater", color: "#f39c12" }, legs: { kind: "jeans", color: "#2e4053" }, shoes: "sneakers", look: -1, eyes: "open", mouth: "o", brows: "up", tilt: -6,
    armL: [[-15.6, -40], [-30, -24], [-44, -36]], lHand: "point", armR: [[15.6, -40], [22, -18], [8, -6]] });
  b += C.at(780, 450, 1.95, a1.front);
  b += nameTag(250, 290, "هَنَاء", 1.4) + nameTag(950, 290, "شِيرِين", 1.4);
  return b;
}, [1200, 640]);

// ── build ──────────────────────────────────────────────────────────────────
if (require.main === module) {
  const filter = process.argv[2];
  const out = [];
  for (const p of PICS) {
    if (filter && !p.name.includes(filter)) continue;
    C.begin();
    const body = p.draw();
    const [w, h] = p.size || [W, H];
    out.push(C.save(ROOT, `${DIR}/${p.name}.svg`, C.svg(w, h, p.alt, body, p.view)));
  }
  console.log(out.length + " pictures");
}
const ALT = Object.fromEntries(PICS.map((p) => [p.name, p.alt]));
module.exports = { PICS, DIR, ALT };
