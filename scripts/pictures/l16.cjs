// Lesson 16 «أَيْنَ الصَّيْدَلِيَّةُ؟» (book pp. 237–245): the maps and scenes.
// node scripts/pictures/l16.cjs [name-filter]
const path = require("path");
const C = require("./lib/core.cjs");
const P = require("./lib/people.cjs");
const T = require("./lib/props.cjs");
const { H } = require("./l20.cjs");

const ROOT = path.join(__dirname, "..", "..");
const DIR = "images/a1/unit-8";
const { person, WOMEN_HAIR } = P;
const { tone } = C;
const { numText } = H;

const PICS = [];
const pic = (name, alt, draw, size, view) => PICS.push({ name, alt, draw, size: size || [1000, 760], view });
const AR = (s) => String(s).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);

// ── map helpers ─────────────────────────────────────────────────────────────
const ROAD = "#d6dade", ROADEDGE = "#aab3ba";
const road = (x1, y1, x2, y2, w = 34) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${ROADEDGE}" stroke-width="${w + 6}" stroke-linecap="butt"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${ROAD}" stroke-width="${w}" stroke-linecap="butt"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="#ffffff" stroke-width="2" stroke-dasharray="14 12" opacity=".9"/>`;
const label = (x, y, text, a = 0, size = 22, fill = "#37474f", pill = true) => `<g transform="rotate(${a} ${x} ${y})">${pill ? `<rect x="${x - text.length * size * 0.26 - 10}" y="${y - size * 0.95}" width="${text.length * size * 0.52 + 20}" height="${size * 1.35}" rx="${size * 0.67}" fill="#ffffff" opacity=".9"/>` : ""}${C.arText(x, y, size, text, { weight: "bold", fill })}</g>`;
const badge = (x, y, n, c = "#c0392b") => T.numberBadge(x, y, AR(n), c);
const block = (x, y, w, h, c = "#e9e3d4") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${c}" stroke="#d1c8b2" stroke-width="2"/>`;
const pinHere = (x, y, text) => `<g transform="translate(${x} ${y})"><path d="M0 0 C-22 -26 -22 -54 0 -54 C22 -54 22 -26 0 0 Z" fill="#e53935" stroke="#ffffff" stroke-width="3"/><circle cy="-36" r="7" fill="#ffffff"/></g><rect x="${x - 62}" y="${y + 6}" width="124" height="32" rx="16" fill="#e53935"/>` + C.arText(x, y + 30, 20, text, { weight: "bold", fill: "#ffffff" });

// ── تقديم (٢) ١: the map of the town with the eight numbers ───────────────────
pic("city-map", "Ein Stadtplan: Straßen mit ihren Namen und acht Nummern für Postamt (1), Apotheke (2), Wäscherei (3), Café (4), Moschee (5), Kirche (6), Restaurant (7) und Theater (8).", () => {
  let b = `<rect width="1000" height="760" rx="24" fill="#f4f0e6"/>`;
  const XS = [110, 300, 490, 680, 860], YS = [250, 430, 610];
  for (let i = 0; i < XS.length - 1; i++) for (let r = 0; r < 4; r++) {
    const y0 = r === 0 ? 40 : YS[r - 1] + 24, y1 = r === 3 ? 730 : YS[r] - 24;
    b += block(XS[i] + 24, y0, XS[i + 1] - XS[i] - 48, y1 - y0, r === 3 ? "#cfe3c4" : "#ece6d6");
  }
  b += block(884, 40, 96, 186, "#ece6d6") + block(884, 274, 96, 132, "#ece6d6") + block(884, 454, 96, 152, "#ece6d6") + block(884, 634, 96, 96, "#cfe3c4") + block(20, 40, 66, 186, "#ece6d6") + block(20, 274, 66, 132, "#ece6d6") + block(20, 454, 66, 152, "#ece6d6");
  for (const x of XS) b += road(x, 20, x, 740);
  for (const y of YS) b += road(0, y, 1000, y);
  const vn = ["شَارِع عَمَّان", "شَارِع آمُون", "شَارِع عُرَابِي", "شَارِع أَحْمَس", "شَارِع كِلْيُوبَاتْرَا"];
  XS.forEach((x, i) => { b += label(x, 340, vn[i], -90, 20); });
  b += label(395, 254, "شَارِع رَمْسِيس", 0, 22) + label(395, 434, "شَارِع مِصْرَ وَالسُّودَان", 0, 22) + label(395, 614, "شَارِع لُبْنَان", 0, 22);
  b += badge(930, 120, 1) + badge(886, 218, 2) + badge(585, 120, 3) + badge(395, 120, 4) + badge(770, 330, 5) + badge(585, 330, 6) + badge(395, 330, 7) + badge(205, 330, 8);
  b += pinHere(860, 440, "أَنْتِ هُنَا").replace(/\n/g, "");
  return b;
});

// ── تقديم (٢) ٢: the words of the way ─────────────────────────────────────────
pic("directions", "Eine Kreuzung mit Wegwörtern: Platz (Kreisverkehr, herumfahren), geradeaus, rechts, links, einbiegen, Ecke, vor und nach der Kreuzung.", () => {
  let b = `<rect width="1000" height="680" rx="24" fill="#f4f0e6"/>`;
  b += block(40, 40, 330, 250) + block(630, 40, 330, 250) + block(40, 400, 330, 240) + block(630, 400, 330, 240);
  b += road(500, 20, 500, 660, 90) + road(20, 345, 980, 345, 90);
  // the roundabout in the north arm
  b += `<circle cx="500" cy="130" r="58" fill="#ffffff" stroke="${ROADEDGE}" stroke-width="6"/><circle cx="500" cy="130" r="40" fill="#cfe3c4" stroke="#a5c79a" stroke-width="3"/>` + C.arText(500, 138, 26, "مَيْدَان", { weight: "bold", fill: "#2e5d2a" });
  b += `<path d="M560 150 A62 62 0 0 0 546 70" stroke="#e53935" stroke-width="6" fill="none" marker-end="url(#ar)"/>`;
  b += `<defs><marker id="ar" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 Z" fill="#e53935"/></marker></defs>`;
  b += C.arText(655, 76, 26, "دُرْ = لِفَّ", { weight: "bold", fill: "#e53935" });
  const arrow = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#e53935" stroke-width="7" stroke-linecap="round" marker-end="url(#ar)"/>`;
  b += arrow(530, 300, 530, 200) + C.arText(580, 240, 28, "أَمَام", { weight: "bold", fill: "#c62828" });
  b += arrow(540, 345, 650, 345) + C.arText(730, 350, 28, "يَمِين", { weight: "bold", fill: "#c62828" });
  b += arrow(460, 345, 350, 345) + C.arText(280, 350, 28, "شِمَال", { weight: "bold", fill: "#c62828" });
  b += `<path d="M530 560 L530 400 Q530 370 560 370 L700 370" stroke="#1565c0" stroke-width="7" fill="none" stroke-linecap="round" marker-end="url(#ar2)"/><defs><marker id="ar2" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 Z" fill="#1565c0"/></marker></defs>` + C.arText(820, 440, 26, "اُدْخُلْ يَمِينًا", { weight: "bold", fill: "#1565c0" }) + C.arText(820, 476, 22, "وَاسْتَمِرَّ حَتَّى آخِرِ الشَّارِعِ", { fill: "#1565c0" });
  b += `<rect x="640" y="296" width="30" height="30" fill="#ffd54f" stroke="#e0a800" stroke-width="3"/>` + C.arText(740, 312, 24, "نَاصِيَة", { weight: "bold", fill: "#6d4c00" });
  b += `<circle cx="500" cy="500" r="16" fill="#ffffff" stroke="#546e7a" stroke-width="5"/>` + C.arText(300, 512, 24, "قَبْلَ التَّقَاطُعِ", { weight: "bold", fill: "#37474f" }) + C.arText(300, 420, 24, "بَعْدَ التَّقَاطُعِ مَعَ …", { weight: "bold", fill: "#37474f" });
  b += pinHere(500, 612, "أَنْتَ هُنَا");
  return b;
}, [1000, 680]);

// ── the tourist asks the way ─────────────────────────────────────────────────
pic("tourist-scene", "Auf der Straße: Eine Touristin mit Stadtplan und Kamera fragt einen Mann nach dem Weg; er zeigt mit dem Finger die Richtung.", () => {
  let b = T.street ? "" : "";
  b = `<rect width="1200" height="640" fill="${C.vgrad("#a9dcf5", "#e6f6ff")}"/>`;
  b += H.skyline(380, { c: "#d9c9ad", seed: 5, mosque: 0.7, w: 1200, win: "#c9b894" });
  b += `<rect y="380" width="1200" height="260" fill="#9aa1a6"/><rect y="372" width="1200" height="14" fill="#cfc3ad"/><path d="M0 560 H1200" stroke="#ffffff" stroke-width="5" stroke-dasharray="40 34" opacity=".8"/>`;
  b += T.car(900, 520, "#f4b400", -1).back + T.car(900, 520, "#f4b400", -1).front;
  b += person({ skin: "mid", hair: "short", hairColor: "#1b1b1b", pose: "stand", x: 330, y: 625, s: 1.7, top: { kind: "suit", color: "#5d6d7e", shirt: "#ffffff", tie: "#922b21" }, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: 1, eyes: "open", mouth: "open",
    armR: [[17, -40], [36, -66], [60, -104]], rHand: "point", armL: [[-17, -40], [-24, -18], [-20, 2]] });
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.long("#d4a76a"), pose: "stand", x: 640, y: 625, s: 1.7, top: { kind: "tshirt", color: "#e8f1f8" }, outer: { color: "#2e4a8a" }, legs: { kind: "jeans", color: "#2e4053" }, shoes: "sneakers", look: -1, eyes: "open", mouth: "smile",
    armL: [[-15.6, -40], [-30, -30], [-26, -50]], armR: [[15.6, -40], [30, -30], [18, -50]],
    held: `<g transform="translate(-4 -34) rotate(-6) scale(.8)"><rect x="-34" y="-28" width="68" height="46" rx="3" fill="#fdf6e3" stroke="#bfae82" stroke-width="2"/><path d="M-30 -10 L-8 -22 L12 -6 L30 -18 M-12 -24 L-4 14 M16 -14 L22 16" stroke="#7f9c6a" stroke-width="3" fill="none"/><path d="M-26 4 H4" stroke="#e53935" stroke-width="3"/></g>`,
    front: `<path d="M-14 -44 L12 -2" stroke="#3e2723" stroke-width="3"/><rect x="8" y="-8" width="24" height="18" rx="4" fill="#263238"/><circle cx="20" cy="1" r="6" fill="#546e7a"/><circle cx="20" cy="1" r="2.6" fill="#90a4ae"/>` });
  return b;
}, [1200, 640]);

// ── تدريب (٢): the plan of the quarter for the connecting exercise ────────────
pic("block-map", "Ein Plan mit Plätzen und Straßen: oben Botschaft, Einkaufszentrum (1) und Universität; in der Mitte Café, Busbahnhof, Moschee, Schule, Friseur, Wäscherei, Apotheke, Cafeteria; darunter Kirche, Bibliothek, Museum, Kino, Einkaufszentrum (2), Postamt, Supermarkt; unten Polizeiwache, Park, Krankenhaus. Die Straßen sind nummeriert.", () => {
  let b = `<rect width="1000" height="860" rx="24" fill="#f4f0e6"/><rect x="24" y="24" width="952" height="812" rx="14" fill="#fbf9f2" stroke="#78909c" stroke-width="3"/>`;
  const box = (x, y, w, h, t, c = "#ffffff", size = 26) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${c}" stroke="#546e7a" stroke-width="3"/>` + C.arText(x + w / 2, y + h / 2 + size * 0.34, size, t, { weight: "bold", fill: "#263238" });
  b += box(60, 56, 250, 110, "السِّفَارَة") + box(380, 56, 250, 110, "مَرْكَز تِجَارِي (١)") + box(700, 56, 240, 110, "جَامِعَة");
  b += C.arText(500, 228, 26, "شَارِع ٣", { weight: "bold", fill: "#546e7a" }) + `<path d="M60 206 H940 M60 252 H940" stroke="#b0bec5" stroke-width="3"/>`;
  // west block: café, bus station, theatre, bank around the roundabout
  b += box(60, 280, 110, 60, "مَقْهَى") + box(180, 280, 130, 60, "مَحَطَّة أُوتُوبِيس", "#fff8e1", 20) + box(60, 350, 110, 60, "بَنْك") + box(180, 350, 130, 60, "مَسْرَح");
  b += `<circle cx="175" cy="345" r="20" fill="#ffffff" stroke="#546e7a" stroke-width="4"/>`;
  // middle block: mosque, school, barber
  b += box(380, 280, 250, 54, "مَسْجِد") + box(380, 340, 170, 70, "مَدْرَسَة") + box(556, 340, 74, 70, "حَلَّاق", "#ffffff", 20);
  // east block: laundry, pharmacy, cafeteria
  b += box(700, 280, 240, 54, "مَغْسَلَة") + box(700, 340, 150, 70, "صَيْدَلِيَّة") + box(856, 340, 84, 70, "كَافِيتِيرْيَا", "#ffffff", 16);
  b += C.arText(500, 452, 26, "شَارِع ٢", { weight: "bold", fill: "#546e7a" }) + `<path d="M60 432 H940 M60 478 H940" stroke="#b0bec5" stroke-width="3"/>`;
  b += box(60, 506, 140, 70, "مَكْتَبَة") + box(60, 582, 250, 70, "كَنِيسَة", "#ffffff") + box(380, 506, 130, 70, "مَتْحَف") + box(516, 506, 114, 70, "سِينِمَا") + box(380, 582, 250, 70, "مَرْكَز تِجَارِي (٢)") + box(700, 506, 240, 70, "مَكْتَب بَرِيد") + box(700, 582, 240, 70, "سُوبَر مَارْكِت");
  b += C.arText(500, 696, 26, "شَارِع ١", { weight: "bold", fill: "#546e7a" }) + `<path d="M60 676 H940 M60 722 H940" stroke="#b0bec5" stroke-width="3"/>`;
  b += box(60, 748, 250, 70, "قِسْم شُرْطَة") + box(380, 748, 250, 70, "حَدِيقَة", "#e3f1d8") + box(700, 748, 240, 70, "مُسْتَشْفَى");
  b += `<path d="M345 252 V676" stroke="#b0bec5" stroke-width="3"/><path d="M665 252 V676" stroke="#b0bec5" stroke-width="3"/>` + label(345, 470, "شَارِع ٤", -90, 22, "#546e7a") + label(665, 470, "شَارِع ٥", -90, 22, "#546e7a");
  return b;
}, [1000, 860]);

// ── تدريب (٤): Shadi's way ───────────────────────────────────────────────────
pic("shadi-map", "Der Plan zu Schadis Nachricht: Platz in der Mitte, oben das Einkaufszentrum, unten die as-Siddiq-Moschee, daneben die Ahmad-Husain-Straße; Schadis Haus liegt an der Ecke nach der Kreuzung.", () => {
  let b = `<rect width="1000" height="720" rx="24" fill="#f4f0e6"/>`;
  b += block(40, 40, 330, 230) + block(630, 40, 330, 230) + block(40, 450, 330, 230) + block(630, 450, 330, 230);
  b += road(500, 20, 500, 700, 80) + road(20, 360, 980, 360, 80) + road(100, 20, 100, 700, 60).replace(/stroke-dasharray="14 12"/, "");
  b += `<circle cx="500" cy="360" r="62" fill="#ffffff" stroke="${ROADEDGE}" stroke-width="6"/><circle cx="500" cy="360" r="40" fill="#cfe3c4" stroke="#a5c79a" stroke-width="3"/>`;
  b += `<rect x="395" y="50" width="210" height="74" rx="10" fill="#ffffff" stroke="#546e7a" stroke-width="3"/>` + C.arText(500, 98, 30, "الْمَرْكَز التِّجَارِي", { weight: "bold", fill: "#263238" });
  b += `<rect x="395" y="596" width="210" height="74" rx="10" fill="#ffffff" stroke="#546e7a" stroke-width="3"/>` + C.arText(500, 644, 30, "الْمَسْجِد", { weight: "bold", fill: "#263238" }) + `<g transform="translate(570 626)"><path d="M-12 14 V-10 Q-12 -22 0 -26 Q12 -22 12 -10 V14 Z" fill="#7aa88a"/><rect x="14" y="-26" width="5" height="40" fill="#7aa88a"/></g>`;
  b += label(500, 240, "شَارِع الثَّوْرَة", -90, 26) + label(300, 352, "شَارِع أَحْمَد حُسَيْن", 0, 26) + label(100, 360, "شَارِع الْمُهَنْدِسِين", -90, 22);
  // Shadi's house on the corner after the crossing
  b += `<g transform="translate(700 306)"><rect x="-40" y="-60" width="80" height="60" rx="4" fill="#e57373"/><path d="M-50 -60 L0 -100 L50 -60 Z" fill="#8d3a3a"/><rect x="-10" y="-34" width="20" height="34" fill="#fff3e0"/><rect x="-32" y="-48" width="16" height="16" fill="#fff3e0"/><rect x="16" y="-48" width="16" height="16" fill="#fff3e0"/></g>` + `<rect x="650" y="316" width="100" height="30" rx="15" fill="#c62828"/>` + C.arText(700, 338, 20, "عِمَارَة شَادِي", { weight: "bold", fill: "#ffffff" });
  return b;
}, [1000, 720]);

// ── تدريب (٥): the invitation card ──────────────────────────────────────────
pic("invitation", "Die Einladungskarte zur Feier: Donnerstag um sechs Uhr abends; das Haus ist am Ende der Mustafa-Mahmud-Straße neben dem Hurriya-Krankenhaus, gegenüber der Apotheke an-Nur nach der Kreuzung mit der Ahmad-Ragab-Straße; Adresse und Handynummer stehen darauf.", () => {
  let b = `<rect width="1000" height="760" rx="24" fill="#f4ecd8"/>`;
  b += `<rect x="40" y="40" width="920" height="680" rx="26" fill="#fffaf0" stroke="#b08d57" stroke-width="8"/><rect x="62" y="62" width="876" height="636" rx="18" fill="none" stroke="#d6b979" stroke-width="3"/>`;
  const fl = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="0" cy="-16" rx="8" ry="14" fill="${c}" transform="rotate(${a})"/>`).join("")}<circle r="7" fill="#f4d03f"/></g>`;
  [[90, 90, "#e57373"], [910, 90, "#ba68c8"], [90, 670, "#64b5f6"], [910, 670, "#81c784"], [500, 66, "#f06292"], [500, 694, "#ffb74d"]].forEach(([x, y, c]) => { b += fl(x, y, 1.5, c); });
  [[170, 76], [830, 76], [170, 684], [830, 684]].forEach(([x, y]) => { b += `<path d="M${x - 30} ${y} q15 -18 30 0 q15 18 30 0" stroke="#7cb342" stroke-width="4" fill="none"/>`; });
  const lines = [
    ["الْحَفْلَةُ يَوْمَ الْخَمِيسِ السَّاعَةَ السَّادِسَةَ مَسَاءً", true],
    ["الْبَيْتُ فِي آخِرِ شَارِعِ مُصْطَفَى مَحْمُود بِجِوَارِ مُسْتَشْفَى الْحُرِّيَّةِ", false],
    ["أَمَامَ صَيْدَلِيَّةِ النُّورِ بَعْدَ التَّقَاطُعِ مَعَ شَارِعِ أَحْمَد رَجَب", false],
    ["الْعُنْوَانُ: شَارِعُ مُصْطَفَى مَحْمُود – الدَّوْرُ الثَّانِي، شَقَّةُ ١٢", false],
  ];
  lines.forEach(([t, bold], i) => { b += C.arText(900, 190 + i * 92, bold ? 38 : 32, t, { anchor: "start", weight: bold ? "bold" : "normal", fill: "#3e2f1c" }); });
  b += C.arText(900, 580, 32, "مَحْمُول:", { anchor: "start", weight: "bold", fill: "#3e2f1c" }) + numText(660, 580, 40, AR("0122456749"), { anchor: "end", fill: "#3e2f1c" });
  return b;
}, [1000, 760]);

// ── المحادثة (١): «Here is my house» ───────────────────────────────────────────
pic("my-house-map", "Ein Plan zum Wegbeschreiben: In der Ramses-Straße zwei Plätze; oben Schule, Apotheke, Bank, rechts „mein Haus“; unten Bibliothek, Einkaufszentrum, Friseur, Krankenhaus, Postamt, Haus des Partners, Polizeiwache; links oben der Pfeil „Du bist hier“.", () => {
  let b = `<rect width="1100" height="640" rx="24" fill="#f4f0e6"/><rect x="24" y="24" width="1052" height="592" rx="10" fill="#fbf9f2" stroke="#78909c" stroke-width="3"/>`;
  const box = (x, y, w, h, t, c = "#ffffff", size = 26) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${c}" stroke="#546e7a" stroke-width="3"/>` + C.arText(x + w / 2, y + h / 2 + size * 0.34, size, t, { weight: "bold", fill: "#263238" });
  b += `<path d="M40 304 H1060 M40 356 H1060" stroke="#b0bec5" stroke-width="3"/>` + C.arText(560, 336, 26, "شَارِع رَمْسِيس", { weight: "bold", fill: "#546e7a" });
  b += `<circle cx="430" cy="330" r="22" fill="#ffffff" stroke="#546e7a" stroke-width="4"/><circle cx="780" cy="330" r="22" fill="#ffffff" stroke="#546e7a" stroke-width="4"/>`;
  // top row (north of Ramses)
  b += box(40, 60, 70, 150, "صَيْدَلِيَّة", "#e8f5e9", 20) + box(130, 60, 220, 150, "مَدْرَسَة") + box(450, 60, 150, 110, "بَنْك") + box(610, 60, 140, 110, "صَيْدَلِيَّة", "#ffffff", 22) + box(880, 60, 160, 110, "بَيْتِي", "#fff3c4");
  // bottom row (south of Ramses)
  b += box(40, 390, 110, 190, "") + box(170, 390, 230, 90, "مَكْتَبَة") + box(170, 490, 230, 90, "حَلَّاق") + box(470, 390, 300, 90, "مَرْكَز تِجَارِي") + box(470, 490, 300, 90, "مُسْتَشْفَى") + box(850, 390, 120, 90, "مَكْتَب بَرِيد", "#ffffff", 20) + box(850, 490, 120, 90, "بَيْت زَمِيلِكَ", "#fff3c4", 20) + box(980, 390, 80, 190, "قِسْم الْبُولِيس", "#ffffff", 18);
  b += label(396, 210, "شَارِع", -90, 22, "#78909c") + `<path d="M120 60 V300 M340 60 V300 M430 60 V300 M780 60 V300 M860 60 V300 M430 360 V590 M780 360 V590 M860 360 V590" stroke="#cfd8dc" stroke-width="2"/>`;
  b += `<g transform="translate(40 120)"><path d="M0 0 H70" stroke="#e53935" stroke-width="6"/><path d="M60 -12 L78 0 L60 12 Z" fill="#e53935"/></g>` + C.arText(130, 106, 28, "أَنْتَ هُنَا", { weight: "bold", fill: "#e53935" });
  return b;
}, [1100, 640]);

// ── المحادثة (٢): Mohandessin – Dokki – Giza ───────────────────────────────────
pic("city-areas", "Ein Stadtplan von Kairo: oben links al-Muhandisin mit dem as-Salam-Krankenhaus am Libanon-Platz und der Universität-der-Arabischen-Liga-Straße; in der Mitte ad-Duqqi mit der at-Tahrir-Straße, dem Landwirtschaftsmuseum und dem Jagdclub; unten al-Gisa mit der Deutschen Schule neben dem Concord-Hotel; rechts der Nil; oben rechts al-Agusa und az-Zamalik.", () => {
  let b = `<rect width="1100" height="900" rx="24" fill="#e9eef2"/>`;
  b += `<path d="M900 0 H1100 V900 H860 C880 700 840 500 880 300 C900 200 880 100 900 0 Z" fill="#9fd0ee"/>` + label(990, 450, "النِّيل", -90, 34, "#2e6f9e");
  const areas = [["الْمُهَنْدِسِين", 50, 60, 560, 330, "#f1e9cf"], ["الْعَجُوزَة", 640, 60, 220, 330, "#efe3d0"], ["الدُّقِّي", 120, 420, 700, 270, "#e9efd6"], ["الْجِيزَة", 230, 720, 560, 160, "#dfeed2"]];
  areas.forEach(([n, x, y, w, h, c]) => { b += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="${c}" stroke="#b6b08f" stroke-width="3"/>`; });
  b += `<rect x="640" y="60" width="220" height="64" rx="12" fill="#efe3d0"/>`;
  // streets
  const st = (d, w = 18) => `<path d="${d}" stroke="#ffffff" stroke-width="${w + 6}" fill="none"/><path d="${d}" stroke="#cfd6dc" stroke-width="${w}" fill="none"/>`;
  b += st("M70 410 H830", 22) + st("M180 440 H800", 14) + st("M150 150 H600", 16) + st("M150 280 H600", 14) + st("M300 70 V380", 14) + st("M450 70 V380", 14) + st("M520 440 V860", 14) + st("M300 440 V700", 14);
  b += `<path d="M180 500 H800" stroke="#ffffff" stroke-width="24"/><path d="M180 500 H800" stroke="#cfd6dc" stroke-width="18"/>` + label(600, 408, "شَارِع جَامِعَةِ الدُّوَلِ الْعَرَبِيَّةِ", 0, 22) + label(420, 508, "شَارِع التَّحْرِير", 0, 24, "#c0392b");
  areas.forEach(([n, x, y, w, h]) => { b += `<rect x="${x + w - 24 - n.length * 20 - 20}" y="${y + 6}" width="${n.length * 20 + 40}" height="56" rx="28" fill="#ffffff" opacity=".85"/>` + C.arText(x + w - 24 - 4, y + 46, 36, n, { anchor: "start", weight: "bold", fill: "#6d5f2c" }); });
  // landmarks
  const lm = (x, y, t, c, w = 190) => `<rect x="${x - w / 2}" y="${y - 22}" width="${w}" height="44" rx="12" fill="${c}"/>` + C.arText(x, y + 8, 22, t, { weight: "bold", fill: "#ffffff" });
  b += lm(300, 200, "مُسْتَشْفَى السَّلَامِ", "#c0392b", 220) + `<g transform="translate(300 240)"><circle r="22" fill="#ffffff" stroke="#c0392b" stroke-width="5"/><path d="M-10 0 H10 M0 -10 V10" stroke="#c0392b" stroke-width="6"/></g>`;
  b += lm(450, 320, "مَيْدَانُ لُبْنَان", "#2e86c1", 180);
  b += lm(560, 560, "الْمُتْحَفُ الزِّرَاعِيُّ", "#7d3c98", 220) + lm(300, 600, "نَادِي الصَّيْدِ", "#16a085", 180);
  b += lm(470, 800, "الْمَدْرَسَةُ الْأَلْمَانِيَّةُ", "#e67e22", 240) + lm(700, 800, "فُنْدُقُ كُونْكُورْد", "#34495e", 190);
  b += lm(750, 230, "الْأَجَوْزَة · الزَّمَالِك", "#7f8c8d", 190);
  return b;
}, [1100, 900]);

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
