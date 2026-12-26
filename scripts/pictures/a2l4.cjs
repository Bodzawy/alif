// A2 · Lektion 4 «رِيَاضَةُ الْمَشْيِ» (book pp. 86–106): the pictures the checklist lists.
// node scripts/pictures/a2l4.cjs [name-filter]   → public/images/a2/unit-4/
const path = require("path");
const C = require("./lib/core.cjs");
const P = require("./lib/people.cjs");
const T = require("./lib/props.cjs");

const ROOT = path.join(__dirname, "..", "..");
const DIR = "images/a2/unit-4";
const { person, WOMEN_HAIR } = P;
const { tone } = C;

const PICS = [];
const pic = (name, alt, draw, size, view) => PICS.push({ name, alt, draw, size: size || [1200, 640], view });

const tree = (x, y, s = 1, c = "#4c9a5a") => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="-60" width="16" height="64" fill="#8d5a2b"/><circle cx="0" cy="-90" r="52" fill="${c}"/><circle cx="-34" cy="-66" r="32" fill="${tone(c, 0.1)}"/><circle cx="34" cy="-70" r="34" fill="${tone(c, -0.08)}"/></g>`;

// ═══ p. 86 · Farid walks to the park (the gate at the end of the street) ═══════
pic("park-gate", "Früh am Morgen geht Farid im Trainingsanzug die Straße entlang; am Ende der Straße steht das Tor des Parks mit Bäumen dahinter.", () => {
  let b = `<rect width="1200" height="640" fill="${C.vgrad("#ffd9a8", "#fdf1d6")}"/><circle cx="900" cy="130" r="64" fill="#fff3b0"/><circle cx="900" cy="130" r="100" fill="#fff3b0" opacity=".3"/>`;
  b += `<rect y="330" width="1200" height="310" fill="#9aa0a4"/><rect y="320" width="1200" height="30" fill="#d9c7a8"/>`;
  b += `<path d="M0 420 H1200" stroke="#fff" stroke-width="5" stroke-dasharray="40 30" opacity=".6"/>`;
  // park behind the gate
  b += `<rect y="250" width="1200" height="80" fill="#6fbf73"/>` + tree(560, 320, 1.7) + tree(700, 320, 1.4, "#58a864") + tree(900, 320, 1.8) + tree(1090, 320, 1.4, "#58a864") + tree(380, 320, 1.3, "#58a864");
  // gate
  b += `<g transform="translate(0 0)"><rect x="470" y="190" width="30" height="170" fill="#8d6e63"/><rect x="800" y="190" width="30" height="170" fill="#8d6e63"/><rect x="470" y="180" width="360" height="18" rx="6" fill="#6d4c41"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${506 + i * 32}" y="198" width="8" height="150" fill="#37474f"/>`).join("")}<rect x="506" y="256" width="288" height="8" fill="#37474f"/></g>`;
  // houses on the left
  b += `<rect x="0" y="130" width="270" height="220" fill="#e8c49b"/><rect x="0" y="130" width="270" height="10" fill="#c9a075"/>` + Array.from({ length: 6 }, (_, i) => `<rect x="${24 + (i % 3) * 84}" y="${164 + Math.floor(i / 3) * 74}" width="40" height="48" rx="3" fill="#bfe2f5" stroke="#fff" stroke-width="4"/>`).join("");
  b += `<rect x="290" y="170" width="150" height="180" fill="#f0d5b2"/>` + Array.from({ length: 4 }, (_, i) => `<rect x="${310 + (i % 2) * 64}" y="${190 + Math.floor(i / 2) * 76}" width="38" height="46" rx="3" fill="#bfe2f5" stroke="#fff" stroke-width="4"/>`).join("");
  b += person({ skin: "light", hair: "short", hairColor: "#2a1a10", pose: "walk", x: 320, y: 590, s: 1.75, top: { kind: "sweater", color: "#2e86c1" }, legs: { kind: "trousers", color: "#1b2a3a" }, shoes: "sneakers", shoeColor: "#f4f4f4", look: 1, eyes: "happy", mouth: "smile", armR: [[17, -40], [30, -50], [34, -34]], armL: [[-17, -40], [-30, -50], [-34, -34]] });
  b += `<g fill="#3a6b3a"><circle cx="1000" cy="560" r="8"/></g>`;
  return b;
});

// ═══ p. 91 · dialogue ١: the couple looks for their girls at the club ══════════
pic("club-cafe", "Im Klub: Ein Ehepaar sitzt im Café und sucht seine Töchter; hinter dem Tennisplatz spielen zwei Mädchen auf der Schaukel.", () => {
  let b = `<rect width="1200" height="640" fill="${C.vgrad("#cfe9fb", "#eaf6e0")}"/><circle cx="1050" cy="90" r="46" fill="#ffe27a"/>`;
  b += `<rect y="290" width="1200" height="350" fill="#8fcf7a"/>`;
  // tennis court
  b += `<path d="M120 330 L560 330 L610 450 L60 450 Z" fill="#d9644a"/><path d="M120 330 L560 330 L610 450 L60 450 Z" fill="none" stroke="#fff" stroke-width="5"/><path d="M340 330 V450 M95 390 H585" stroke="#fff" stroke-width="4"/><path d="M110 360 L570 360" stroke="#eceff1" stroke-width="3"/><path d="M110 360 V332 M570 360 V332" stroke="#eceff1" stroke-width="4"/><path d="M114 336 H566 M114 346 H566 M114 354 H566" stroke="#eceff1" stroke-width="1.6" opacity=".8"/>`;
  // swing
  b += `<g transform="translate(900 470)"><path d="M-110 0 L-60 -170 M110 0 L60 -170 M-60 -170 H60" stroke="#e57373" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M-22 -166 V-60 M22 -166 V-60" stroke="#78909c" stroke-width="3"/><rect x="-34" y="-62" width="68" height="10" rx="4" fill="#8d6e63"/></g>`;
  b += person({ kind: "girl", skin: "light", hair: WOMEN_HAIR.long("#5a3825"), pose: "sit", x: 892, y: 408, s: 0.9, top: { kind: "dress", color: "#f06292" }, look: -1, eyes: "happy", mouth: "open" });
  b += person({ kind: "girl", skin: "light", hair: WOMEN_HAIR.shoulder("#2a1a10"), pose: "sit", x: 930, y: 410, s: 0.9, top: { kind: "dress", color: "#4dd0e1" }, look: -1, eyes: "happy", mouth: "open", flip: true });
  b += tree(1130, 330, 1.2) + tree(700, 320, 1.2, "#58a864");
  // café table with umbrella (front)
  b += `<rect y="440" width="1200" height="200" fill="#c9b79a"/>`;
  b += `<g transform="translate(420 560)"><rect x="-4" y="-330" width="8" height="330" fill="#8d6e63"/><path d="M-210 -330 C-190 -420 190 -420 210 -330 Z" fill="${C.stripes("#ffffff", "#e74c3c", 28, 14)}"/></g>`;
  b += T.table(250, 520, 340, 80, { color: "#8d6e63", cloth: "#fff8e1" });
  b += T.mug(380, 508, "#ffffff", 1.4) + T.glass(430, 506, "#f39c12", 1.6) + T.teacup(500, 508, 1.5);
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.shoulder("#4a2c1a"), pose: "sitFront", x: 310, y: 548, s: 1.35, top: { kind: "blouse", color: "#16a085" }, legs: { kind: "skirt", color: "#34495e" }, look: 1, eyes: "open", mouth: "open", armR: [[15.6, -40], [34, -58], [46, -82]], rHand: "point" });
  b += person({ skin: "light", hair: "side", hairColor: "#2a1a10", pose: "sitFront", x: 520, y: 550, s: 1.35, top: { kind: "shirt", color: "#e07a5f" }, legs: { kind: "trousers", color: "#34495e" }, look: -1, eyes: "open", mouth: "open", armL: [[-17, -40], [-34, -54], [-46, -64]] });
  return b;
});

// ═══ p. 92 · dialogue ٢: the director asks his secretary for the file ══════════
pic("director-office", "Im Büro: Der Direktor sitzt am Schreibtisch und fragt nach einem Ordner; die Sekretärin steht neben dem Aktenschrank und zeigt auf einen Aktenstapel.", () => {
  let b = T.room(1200, 640, { wall: "#e9eef2", floorY: 470, floor: "wood", floorColor: "#b98b5e" });
  b += T.windowView(70, 90, 280, 250, { sky: "day", curtains: "#34495e" }) + T.framePic(470, 100, 170, 120) + T.wallClock(760, 130, 44, 10, 10);
  // file cabinet with folders
  b += `<g transform="translate(860 470)"><rect x="0" y="-330" width="260" height="330" rx="8" fill="#9aa5b1"/>${[0, 1, 2, 3].map((i) => `<rect x="14" y="${-316 + i * 78}" width="232" height="66" rx="5" fill="#b3bcc6" stroke="#7b8794" stroke-width="3"/><rect x="100" y="${-290 + i * 78}" width="60" height="12" rx="4" fill="#5e6b78"/>`).join("")}</g>`;
  b += `<g transform="translate(990 140)">${["#e74c3c", "#3498db", "#f1c40f", "#2ecc71", "#9b59b6"].map((c, i) => `<rect x="${-60 + i * 26}" y="${i % 2 ? 0 : 6}" width="22" height="${50 - (i % 2) * 6}" rx="3" fill="${c}"/>`).join("")}</g>`;
  b += T.officeChairBack(500, 520, "#37474f");
  b += person({ skin: "light", hair: "bald", hairColor: "#1b1b1b", facial: "mustache", facialColor: "#555", glasses: true, pose: "sitFront", x: 500, y: 500, s: 1.65, top: { kind: "suit", color: "#2c3e50", tie: "#c0392b" }, legs: { kind: "trousers", color: "#2c3e50" }, shoes: "formal", look: 1, eyes: "open", mouth: "open", armR: [[17, -40], [34, -56], [48, -78]], rHand: "open" });
  b += T.officeDesk(500, 560, 520, { computer: true, phone: true, papers: true, color: "#8d5a2b" });
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.bun("#3b2417"), glasses: true, pose: "stand", x: 790, y: 630, s: 1.65, top: { kind: "blouse", color: "#c0392b" }, legs: { kind: "trousers", color: "#2c3e50" }, shoes: "formal", look: -1, eyes: "open", mouth: "smile", armL: [[-15.6, -40], [-32, -52], [-46, -66]], armR: [[15.6, -40], [28, -50], [26, -70]], held: `<g transform="translate(26 -78)"><rect x="-18" y="-20" width="36" height="40" rx="3" fill="#f1c40f" stroke="#c99a0a" stroke-width="2"/></g>` });
  return b;
});

// ═══ p. 93 · Tahrir Square: a young man shows a map to a tourist ═══════════════
pic("tahrir-scene", "Am Tahrir-Platz in Kairo zeigt ein junger Mann einer Touristin mit Sonnenhut und Rucksack etwas auf einem Stadtplan; hinter ihnen das große Verwaltungsgebäude Al-Mugamma und eine ägyptische Flagge.", () => {
  let b = `<rect width="1200" height="640" fill="${C.vgrad("#a9d8f5", "#fdf1d6")}"/>`;
  // Mugamma: a big curved administrative building
  b += `<path d="M120 380 L120 120 C120 90 180 80 330 80 L860 80 C1010 80 1070 90 1070 120 L1070 380 Z" fill="#d8c7a3"/><path d="M120 120 C120 90 180 80 330 80 L860 80 C1010 80 1070 90 1070 120" stroke="#b9a57e" stroke-width="8" fill="none"/>`;
  b += Array.from({ length: 4 }, (_, r) => Array.from({ length: 17 }, (_, c) => `<rect x="${150 + c * 52}" y="${112 + r * 62}" width="26" height="36" rx="3" fill="#7d94a8"/>`).join("")).join("");
  b += `<rect x="540" y="300" width="110" height="80" fill="#8d7b5a"/><rect x="560" y="320" width="70" height="60" fill="#37474f"/>`;
  b += `<g transform="translate(160 200)"><rect x="-3" y="-120" width="6" height="320" fill="#78909c"/><rect x="3" y="-118" width="76" height="22" fill="#ce1126"/><rect x="3" y="-96" width="76" height="22" fill="#ffffff"/><rect x="3" y="-74" width="76" height="22" fill="#111"/><path d="M41 -88 l5 8 h-10 z" fill="#c8a74a"/></g>`;
  b += `<rect y="380" width="1200" height="260" fill="#a7a49d"/><path d="M0 456 H1200" stroke="#fff" stroke-width="5" stroke-dasharray="44 30" opacity=".6"/>`;
  b += `<ellipse cx="190" cy="430" rx="120" ry="26" fill="#9e9b94"/><circle cx="190" cy="410" r="40" fill="#8fd0e8" opacity=".9"/><path d="M190 410 q0 -80 -30 -90 M190 410 q0 -80 30 -90 M190 410 V310" stroke="#d4effa" stroke-width="6" fill="none" opacity=".8"/>`;
  b += person({ skin: "mid", hair: "short", hairColor: "#1b1b1b", pose: "stand", x: 640, y: 610, s: 1.8, top: { kind: "shirt", color: "#4a90d9" }, legs: { kind: "jeans", color: "#2e4053" }, look: 1, eyes: "open", mouth: "open", armL: [[-17, -40], [-36, -50], [-56, -58]], armR: [[17, -40], [34, -42], [30, -58]], held: `<g transform="translate(-62 -66) rotate(-8)"><rect x="-36" y="-26" width="72" height="52" rx="3" fill="#f7ecc9" stroke="#b9a57e" stroke-width="3"/><path d="M-26 -14 H20 M-26 -2 L14 6 M-26 12 H28" stroke="#4aa0c8" stroke-width="3" fill="none"/><circle cx="14" cy="-10" r="4" fill="#e74c3c"/></g>`, lHand: "point" });
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.long("#e3c16f"), pose: "stand", x: 480, y: 620, s: 1.8, top: { kind: "tshirt", color: "#2a9d8f" }, legs: { kind: "shorts", color: "#c9a27a" }, look: -1, eyes: "open", mouth: "smile", armR: [[15.6, -40], [30, -50], [44, -46]], front: `<ellipse cx="0" cy="-77" rx="25" ry="5.5" fill="#f3d58a"/><path d="M-13 -78 C-13 -92 13 -92 13 -78 Z" fill="#f3d58a"/><rect x="-13" y="-80" width="26" height="3.4" fill="#e76f51"/>` });
  b += `<g transform="translate(436 574)"><rect x="-18" y="-80" width="36" height="76" rx="12" fill="#e76f51" opacity=".0"/></g>`;
  return b;
});

// ═══ p. 96 · the centre of Cairo: a sketch map and four sights ═════════════════
const label = (x, y, text, size = 26, fill = "#2f2a26") => C.arText(x, y, size, text, { weight: "bold", fill });
const sight = {
  metro: () => `<rect width="300" height="220" fill="${C.vgrad("#cfe3f5", "#eaf1f6")}"/><rect y="170" width="300" height="50" fill="#9aa0a4"/><path d="M60 170 L60 108 L170 108 L230 170 Z" fill="#c9cdd2"/><path d="M70 170 L70 112 M96 170 L96 112 M122 170 L122 112 M148 170 L148 112" stroke="#8a9096" stroke-width="3"/><rect x="40" y="96" width="200" height="14" rx="4" fill="#546e7a"/><circle cx="240" cy="70" r="34" fill="#c0392b"/><text x="240" y="86" font-size="46" font-family="Arial,sans-serif" font-weight="bold" fill="#fff" text-anchor="middle">M</text><rect x="236" y="100" width="8" height="70" fill="#78909c"/><rect x="62" y="116" width="170" height="8" fill="#37474f"/>`,
  mugamma: () => `<rect width="300" height="220" fill="${C.vgrad("#bfe0f5", "#f4eede")}"/><path d="M20 180 L20 70 C20 52 60 48 150 48 C240 48 280 52 280 70 L280 180 Z" fill="#d8c7a3"/>${Array.from({ length: 4 }, (_, r) => Array.from({ length: 10 }, (_, c) => `<rect x="${32 + c * 25}" y="${62 + r * 28}" width="12" height="16" rx="2" fill="#7d94a8"/>`).join("")).join("")}<rect x="125" y="144" width="50" height="36" fill="#8d7b5a"/><rect y="180" width="300" height="40" fill="#a7a49d"/>`,
  bridge: () => `<rect width="300" height="220" fill="${C.vgrad("#cfe9fb", "#f6efdc")}"/><rect y="150" width="300" height="70" fill="${C.vgrad("#5ab0d6", "#3a86b0")}"/><path d="M0 120 H300 V138 H0 Z" fill="#c9b99a"/><path d="M0 138 q37 44 75 0 q38 44 75 0 q38 44 75 0 q38 44 75 0" fill="#b3a483"/>${[20, 90, 160, 230, 280].map((x) => `<rect x="${x}" y="96" width="8" height="26" fill="#8d6e63"/>`).join("")}<g fill="#a98a4a"><rect x="4" y="82" width="34" height="38" rx="4"/><ellipse cx="21" cy="76" rx="14" ry="12"/><rect x="262" y="82" width="34" height="38" rx="4"/><ellipse cx="279" cy="76" rx="14" ry="12"/></g>`,
  museum: () => `<rect width="300" height="220" fill="${C.vgrad("#bfe0f5", "#fbeedd")}"/><rect x="24" y="64" width="252" height="116" fill="#e6a597"/><rect x="24" y="64" width="252" height="14" fill="#c9857a"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${44 + i * 40}" y="${96}" width="22" height="46" rx="3" fill="#7a4a42"/>`).join("")}<rect x="112" y="150" width="76" height="30" fill="#8d4c42"/><path d="M130 64 L150 34 L170 64 Z" fill="#c9857a"/><rect y="180" width="300" height="40" fill="#b9b2a6"/>`,
};
pic("tahrir-map", "Eine Skizze der Kairoer Innenstadt mit Tahrir-Platz, Nil, Kasr-el-Nil-Brücke, Ägyptischem Museum, Al-Mugamma und der Metrostation; rechts vier kleine Bilder dieser Orte.", () => {
  let b = `<rect width="1200" height="640" fill="#f6f0e0"/>`;
  b += `<rect x="30" y="30" width="660" height="580" rx="18" fill="#efe4c8" stroke="#b9a57e" stroke-width="5"/>`;
  b += `<path d="M30 60 C90 140 70 240 120 330 C170 420 120 520 150 610 H30 Z" fill="${C.vgrad("#7cc3e6", "#4a9ac4")}"/><text x="76" y="330" font-size="30" font-family="Arial,sans-serif" font-weight="bold" fill="#fff" text-anchor="middle" transform="rotate(-82 76 330)">NIL</text>`;
  b += `<g stroke="#fff" stroke-width="22" stroke-linecap="round" fill="none"><path d="M120 250 H660"/><path d="M110 430 H660"/><path d="M360 60 V590"/><path d="M520 60 V590"/></g><g stroke="#d3c6a2" stroke-width="3" fill="none"><path d="M120 250 H660"/><path d="M110 430 H660"/></g>`;
  b += `<circle cx="360" cy="340" r="62" fill="#9fd2a0" stroke="#fff" stroke-width="14"/><circle cx="360" cy="340" r="22" fill="#8fc1e0"/>`;
  b += `<g fill="#d8c7a3" stroke="#b9a57e" stroke-width="3"><rect x="400" y="400" width="120" height="70" rx="6"/><rect x="400" y="190" width="110" height="80" rx="6" fill="#e6a597"/><rect x="190" y="120" width="120" height="60" rx="6"/></g>`;
  b += `<path d="M122 250 H220" stroke="#8d6e63" stroke-width="24" stroke-linecap="round" opacity=".0"/><rect x="150" y="238" width="90" height="26" fill="#c9b99a" stroke="#8d6e63" stroke-width="3"/>`;
  b += `<circle cx="610" cy="520" r="26" fill="#c0392b"/><text x="610" y="535" font-size="38" font-family="Arial,sans-serif" font-weight="bold" fill="#fff" text-anchor="middle">M</text>`;
  b += label(360, 346, "مَيْدَانُ التَّحْرِيرِ", 22, "#1b5e3a") + label(196, 232, "كُبْرِي قَصْرِ النِّيلِ", 22) + label(455, 182, "الْمَتْحَفُ الْمِصْرِيُّ", 22) + label(460, 440, "الْمُجَمَّعُ", 22) + label(610, 566, "الْمِتْرُو", 22);
  // the four sights
  const tiles = [["metro", "مَحَطَّةُ الْمِتْرُو", 710, 30], ["mugamma", "مُجَمَّعُ التَّحْرِيرِ", 975, 30], ["bridge", "كُبْرِي قَصْرِ النِّيلِ", 710, 330], ["museum", "الْمَتْحَفُ الْمِصْرِيُّ", 975, 330]];
  tiles.forEach(([k, ar, x, y], i) => {
    const id = `t${i}`;
    b += `<g transform="translate(${x} ${y}) scale(.8)"><clipPath id="${id}"><rect width="300" height="220" rx="18"/></clipPath><g clip-path="url(#${id})">${sight[k]()}</g><rect width="300" height="220" rx="18" fill="none" stroke="#b9a57e" stroke-width="6"/></g>`;
    b += label(x + 120, y + 206, ar, 26);
  });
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
