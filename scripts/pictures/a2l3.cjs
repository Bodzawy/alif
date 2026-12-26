// A2 · Lektion 3 «أَمَاكِنُ وَمُوَاصَلَاتٌ» (book "لغتنا الفصحى 2", pp. 56–85): the pictures the checklist lists.
// node scripts/pictures/a2l3.cjs [name-filter]   → public/images/a2/unit-3/
const path = require("path");
const C = require("./lib/core.cjs");
const P = require("./lib/people.cjs");
const T = require("./lib/props.cjs");

const ROOT = path.join(__dirname, "..", "..");
const DIR = "images/a2/unit-3";
const { person, sleeper, zzz, WOMEN_HAIR } = P;
const { tone } = C;

const PICS = [];
const pic = (name, alt, draw, size, view) => PICS.push({ name, alt, draw, size: size || [600, 440], view });

// ── shared looks ──────────────────────────────────────────────────────────────
const WAFAA = { kind: "woman", skin: "fair", hair: WOMEN_HAIR.long("#3b2417") };
const PALE = { skin: "light", hair: "short", hairColor: "#2a1a10" };
const hand = (extra) => ({ eyes: "open", mouth: "smile", ...extra });

/** A soft card background for a single object. */
const card = (w, h, c1, c2, ground = true) => {
  let s = `<rect width="${w}" height="${h}" fill="${C.vgrad(c1, c2)}"/>`;
  if (ground) s += `<ellipse cx="${w / 2}" cy="${h * 0.82}" rx="${w * 0.36}" ry="14" fill="#3b2a1a" opacity=".14"/>`;
  return s;
};
const SZ = [500, 380];

// ═══ p. 56 · the kiosk and the bus stop ═════════════════════════════════════════
const busStopSign = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-4" y="-150" width="8" height="150" fill="#78909c"/><rect x="-36" y="-196" width="72" height="52" rx="8" fill="#1f8a8a"/><text x="0" y="-160" font-size="34" font-family="Arial,sans-serif" font-weight="bold" fill="#fff" text-anchor="middle">BUS</text><rect x="-50" y="-4" width="100" height="8" rx="4" fill="#546e7a"/></g>`;
const kiosk = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-90" y="-150" width="180" height="150" rx="6" fill="#e6b35a"/><rect x="-100" y="-168" width="200" height="30" rx="6" fill="#c0392b"/><path d="M-100 -138 q12 18 25 0 q12 18 25 0 q12 18 25 0 q12 18 25 0 q12 18 25 0 q12 18 25 0 q12 18 25 0 q12 18 25 0" fill="#fff8e1" stroke="#c0392b" stroke-width="2"/><rect x="-70" y="-110" width="140" height="64" rx="4" fill="#fff3cd" stroke="#8d6e63" stroke-width="4"/>${[0, 1, 2, 3].map((i) => `<rect x="${-62 + i * 34}" y="-104" width="28" height="50" fill="${["#ef5350", "#42a5f5", "#66bb6a", "#ffca28"][i]}" opacity=".9"/>`).join("")}<rect x="-90" y="-44" width="180" height="10" fill="#8d6e63"/><rect x="-66" y="-170" width="132" height="0" /></g>`;
pic("kiosk-bus-stop", "Eine Haltestelle: Neben dem Zeitungskiosk steht das Haltestellenschild, zwei Leute warten auf den Bus.", () => {
  let b = T.street(1000, 520, 330, { sky: "day", seed: 3 });
  b += T.bus(780, 330, "#f4b400", -1);
  b += kiosk(250, 330) + busStopSign(560, 345);
  b += person({ ...PALE, pose: "stand", x: 500, y: 430, s: 1.45, top: { kind: "shirt", color: "#e67e22" }, legs: { kind: "jeans", color: "#2e4053" }, look: 1, ...hand({ held: "", armL: [[-17, -40], [-26, -26], [-22, -14]], armR: [[17, -40], [24, -22], [20, -10]] }) });
  b += person({ ...WAFAA, pose: "stand", x: 650, y: 440, s: 1.45, top: { kind: "blouse", color: "#7d3c98" }, legs: { kind: "longskirt", color: "#4a235a" }, look: -1, ...hand({ held: "" }) });
  return b;
}, [1000, 520]);

// ═══ p. 57 · rain in the city ═════════════════════════════════════════════════
pic("rain-scene", "Regen in der Stadt: Ein Mann mit Fahrrad hält sich die Zeitung über den Kopf, eine Frau geht unter einem Regenschirm, dahinter eine Haltestelle, ein Metro-Schild, eine Ampel und ein Taxi.", () => {
  let b = T.street(1200, 640, 380, { sky: "dusk", seed: 4 });
  b += `<rect width="1200" height="640" fill="#546e7a" opacity=".22"/>`;
  b += T.cloud(200, 70, 2.2, "#90a4ae", 0.95) + T.cloud(620, 50, 2.6, "#78909c", 0.95) + T.cloud(1000, 80, 2.2, "#90a4ae", 0.95);
  // metro sign, traffic light
  b += `<g transform="translate(120 400)"><rect x="-4" y="-180" width="8" height="180" fill="#546e7a"/><rect x="-34" y="-230" width="68" height="60" rx="10" fill="#c0392b"/><text x="0" y="-186" font-size="46" font-family="Arial,sans-serif" font-weight="bold" fill="#fff" text-anchor="middle">M</text></g>`;
  b += `<g transform="translate(1100 400)"><rect x="-4" y="-200" width="8" height="200" fill="#37474f"/><rect x="-20" y="-270" width="40" height="92" rx="10" fill="#263238"/><circle cx="0" cy="-248" r="9" fill="#e74c3c"/><circle cx="0" cy="-224" r="9" fill="#4a4a3a"/><circle cx="0" cy="-200" r="9" fill="#2e4a35"/></g>`;
  b += busStopSign(980, 410);
  // taxi
  const taxi = T.car(700, 520, "#f4c20d", -1);
  b += taxi.back + taxi.front;
  b += `<rect x="650" y="410" width="60" height="18" rx="4" fill="#263238"/><text x="680" y="424" font-size="14" font-family="Arial,sans-serif" font-weight="bold" fill="#f4c20d" text-anchor="middle">TAXI</text>`;
  // man with bicycle, newspaper over his head
  b += `<g transform="translate(300 540)"><circle cx="-60" cy="0" r="46" fill="none" stroke="#37474f" stroke-width="7"/><circle cx="70" cy="0" r="46" fill="none" stroke="#37474f" stroke-width="7"/><path d="M-60 0 L-8 -68 H46 L70 0 M-8 -68 L8 0 H-60 M46 -68 L40 -86 H66" stroke="#2e86c1" stroke-width="7" stroke-linecap="round" fill="none"/></g>`;
  b += person({ ...PALE, pose: "stand", x: 320, y: 545, s: 1.55, top: { kind: "sweater", color: "#c0392b" }, legs: { kind: "jeans", color: "#2e4053" }, look: 1, eyes: "open", mouth: "open", armR: [[17, -40], [34, -66], [30, -92]], armL: [[-17, -40], [-26, -62], [-8, -92]], held: `<g transform="translate(10 -104) rotate(-14)"><rect x="-34" y="-5" width="68" height="12" rx="3" fill="#fdfefe" stroke="#b0bec5" stroke-width="2"/><path d="M-26 0 H26" stroke="#90a4ae" stroke-width="2"/></g>` });
  // woman with umbrella
  b += person({ ...WAFAA, pose: "walk", x: 560, y: 560, s: 1.55, top: { kind: "blouse", color: "#16a085" }, legs: { kind: "longskirt", color: "#1a5276" }, look: 1, eyes: "open", mouth: "smile", armR: [[15.6, -40], [26, -54], [20, -76]], held: `<g transform="translate(22 -86)"><path d="M-62 0 C-60 -40 60 -40 62 0 C48 -8 36 -8 24 0 C12 -8 -12 -8 -24 0 C-36 -8 -48 -8 -62 0 Z" fill="#e74c3c"/><rect x="-1.6" y="-4" width="3.2" height="86" fill="#37474f" transform="translate(0 0)"/></g>` });
  // rain
  let rain = "";
  for (let i = 0; i < 140; i++) { const x = (i * 97) % 1200, y = (i * 53) % 560; rain += `M${x} ${y} l-7 20 `; }
  b += `<path d="${rain}" stroke="#e3f2fd" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>`;
  b += `<ellipse cx="250" cy="600" rx="90" ry="9" fill="#b3e5fc" opacity=".45"/><ellipse cx="860" cy="610" rx="120" ry="9" fill="#b3e5fc" opacity=".45"/>`;
  return b;
}, [1200, 640]);

// ═══ p. 63 · the eight pictures of تدريب ٦ ٧ ══════════════════════════════════
pic("p63-dog", "Ein brauner Hund mit Schlappohren und herausgestreckter Zunge.", () => {
  let b = card(...SZ, "#e3f4d7", "#c9e4b3");
  b += `<path d="M120 230 C60 210 50 150 78 126" stroke="#a06a3a" stroke-width="22" fill="none" stroke-linecap="round"/>`;
  b += `<ellipse cx="250" cy="225" rx="108" ry="62" fill="#b9824a"/><ellipse cx="250" cy="250" rx="70" ry="34" fill="#e0b88a"/>`;
  b += [[170, 270], [205, 276], [290, 276], [326, 270]].map(([x, y]) => `<rect x="${x - 14}" y="${y - 20}" width="28" height="64" rx="13" fill="#a06a3a"/><ellipse cx="${x}" cy="${y + 44}" rx="20" ry="9" fill="#8a5a2e"/>`).join("");
  b += `<circle cx="350" cy="160" r="58" fill="#c4915a"/><path d="M308 132 C288 140 282 188 298 206 C316 196 322 160 318 138 Z" fill="#7b4a24"/><ellipse cx="402" cy="182" rx="40" ry="28" fill="#e6c299"/><circle cx="436" cy="172" r="10" fill="#263238"/><circle cx="352" cy="148" r="8" fill="#263238"/><circle cx="355" cy="145" r="2.6" fill="#fff"/><path d="M382 202 Q408 214 420 200" stroke="#7b3b2a" stroke-width="3" fill="none"/><path d="M392 204 q8 26 20 8" fill="#ef7f8f"/>`;
  return b;
}, SZ);
pic("p63-villa", "Eine Villa mit rotem Dach, Balkon, Garten und Zaun.", () => {
  let b = card(...SZ, "#cfe9fb", "#e9f7e0", false);
  b += `<circle cx="420" cy="70" r="30" fill="#ffe27a"/><rect y="290" width="500" height="90" fill="#8fcf7a"/>`;
  b += `<rect x="90" y="150" width="320" height="150" fill="#f6e3b4"/><path d="M70 152 L250 58 L430 152 Z" fill="#c0573e"/><rect x="300" y="86" width="26" height="46" fill="#a9442f"/>`;
  b += `<rect x="224" y="206" width="52" height="94" rx="4" fill="#7b4f26"/><circle cx="266" cy="256" r="4" fill="#f4d03f"/>`;
  b += [[116, 178], [334, 178]].map(([x, y]) => `<rect x="${x}" y="${y}" width="58" height="62" rx="3" fill="#bfe2f5" stroke="#fff" stroke-width="5"/><path d="M${x + 29} ${y} V${y + 62} M${x} ${y + 31} H${x + 58}" stroke="#fff" stroke-width="4"/>`).join("");
  b += `<rect x="190" y="150" width="120" height="8" fill="#8d6e63"/><path d="M196 150 v-26 M222 150 v-26 M250 150 v-26 M278 150 v-26 M304 150 v-26" stroke="#8d6e63" stroke-width="4"/>`;
  b += `<rect x="30" y="300" width="440" height="6" fill="#fff"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${40 + i * 38}" y="282" width="10" height="46" rx="3" fill="#fff"/>`).join("")}`;
  b += `<g transform="translate(60 250)"><rect x="-6" y="0" width="12" height="52" fill="#8d5a2b"/><circle cx="0" cy="-10" r="38" fill="#4c9a5a"/><circle cx="-20" cy="6" r="22" fill="#5aae69"/></g>`;
  b += `<g fill="#e57373"><circle cx="130" cy="330" r="7"/><circle cx="360" cy="338" r="7"/></g><g fill="#fff176"><circle cx="400" cy="330" r="6"/><circle cx="150" cy="344" r="6"/></g>`;
  return b;
}, SZ);
pic("p63-dress", "Ein pinkes Kleid mit weißen Punkten auf einem Kleiderbügel.", () => {
  let b = card(...SZ, "#fde8f1", "#f9cfe0", false);
  b += `<path d="M250 56 q0 -22 20 -24 q18 -1 18 16" stroke="#78909c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M250 58 L120 108 Q100 118 128 122 L372 122 Q400 118 380 108 Z" fill="none" stroke="#78909c" stroke-width="6" stroke-linejoin="round"/>`;
  const dots = C.dots("#ee5c92", "#ffffff", 22, 4.2);
  b += `<path d="M196 130 L214 116 Q250 150 286 116 L304 130 L292 200 L322 330 Q250 352 178 330 L208 200 Z" fill="${dots}"/>`;
  b += `<path d="M178 330 Q250 352 322 330 L330 352 Q250 378 170 352 Z" fill="#d1457f"/><path d="M208 200 H292 L296 220 H204 Z" fill="#fff" opacity=".9"/><path d="M214 116 Q250 150 286 116" stroke="#c63b73" stroke-width="5" fill="none"/>`;
  b += `<path d="M250 200 q-22 -26 -40 -4 q18 22 40 4 q22 18 40 -4 q-18 -22 -40 4 Z" fill="#fff3a8" stroke="#e2b93b" stroke-width="3"/>`;
  return b;
}, SZ);
pic("p63-suit", "Ein dunkelblauer Anzug mit weißem Hemd und roter Krawatte auf einem Bügel.", () => {
  let b = card(...SZ, "#e1e8f2", "#cbd6e6", false);
  b += `<path d="M250 40 q0 -18 18 -18 q16 0 16 14" stroke="#78909c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M250 46 L120 96 L380 96 Z" fill="none" stroke="#78909c" stroke-width="6" stroke-linejoin="round"/>`;
  b += `<path d="M130 100 L210 88 L250 130 L290 88 L370 100 L392 330 L108 330 Z" fill="#2c3e5a"/><path d="M210 88 L250 130 L250 330 L186 330 L204 190 Z" fill="#34496b"/><path d="M290 88 L250 130 L250 330 L314 330 L296 190 Z" fill="#34496b"/>`;
  b += `<path d="M222 92 L250 126 L278 92 L264 88 L250 104 L236 88 Z" fill="#fff"/><path d="M243 112 L257 112 L262 130 L250 262 L238 130 Z" fill="#d63a3a"/><path d="M243 112 L257 112 L254 124 L246 124 Z" fill="#b92d2d"/>`;
  b += `<circle cx="244" cy="200" r="4" fill="#1d2b44"/><circle cx="244" cy="240" r="4" fill="#1d2b44"/><path d="M290 196 h42" stroke="#1d2b44" stroke-width="3"/>`;
  b += `<path d="M130 100 L108 330 L80 330 L102 118 Z" fill="#273850"/><path d="M370 100 L392 330 L420 330 L398 118 Z" fill="#273850"/>`;
  return b;
}, SZ);
pic("p63-socks", "Ein Paar bunt gestreifte Socken.", () => {
  let b = card(...SZ, "#fff3d4", "#ffe3a8");
  const sock = (x, y, a, c1, c2) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-34 -120 H34 V20 C34 30 70 40 80 66 C94 100 56 122 24 118 C-10 114 -34 96 -34 60 Z" fill="${C.stripes(c1, c2, 20, 9)}" stroke="${tone(c1, -0.3)}" stroke-width="3"/><path d="M-34 -120 H34 V-96 H-34 Z" fill="${tone(c2, -0.05)}"/><path d="M60 82 C70 104 52 112 34 110 C48 104 56 96 60 82 Z" fill="${tone(c2, 0.2)}" opacity=".7"/></g>`;
  b += sock(200, 150, -8, "#ffffff", "#e5533d") + sock(310, 170, 10, "#ffffff", "#2f80c8");
  return b;
}, SZ);
pic("p63-teapot", "Eine blaue Teekanne, aus der heißer Dampf steigt, daneben ein Teeglas.", () => {
  let b = card(...SZ, "#e6f3ee", "#cfe7de");
  b += `<ellipse cx="250" cy="300" rx="130" ry="20" fill="#b8b2a6"/>`;
  b += `<path d="M130 250 C120 150 200 120 250 120 C300 120 380 150 370 250 C366 300 330 306 250 306 C170 306 134 300 130 250 Z" fill="#3d7fc4"/><path d="M150 200 C160 150 220 132 250 132 C230 150 190 160 176 232 Z" fill="#6aa3de" opacity=".6"/>`;
  b += `<path d="M130 240 L66 190 C54 182 56 170 70 172 L150 196 Z" fill="#3d7fc4"/><path d="M370 210 C430 190 440 270 364 276" stroke="#2b5f98" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  b += `<ellipse cx="250" cy="120" rx="64" ry="14" fill="#2b5f98"/><path d="M200 116 C204 90 296 90 300 116 Z" fill="#4a90d9"/><circle cx="250" cy="84" r="12" fill="#2b5f98"/>`;
  b += `<path d="M150 236 H350" stroke="#f4d03f" stroke-width="8" stroke-dasharray="14 10"/>`;
  b += T.steam(70, 168, 1.6, "#ffffff").replace(/stroke-width="[^"]*"/, 'stroke-width="3.4"');
  b += `<g transform="translate(410 290)"><path d="M-22 -50 H22 L18 0 H-18 Z" fill="#e8b36b" opacity=".9"/><path d="M-22 -50 H22" stroke="#fff" stroke-width="4"/></g>`;
  return b;
}, SZ);
pic("p63-man", "Ein bekannter Rechtsanwalt im schwarzen Talar mit weißem Kragen, grauem Haar und Brille.", () => {
  let b = card(...SZ, "#e9e4f5", "#d6cdea", false);
  b += `<circle cx="250" cy="190" r="170" fill="#ffffff" opacity=".35"/>`;
  b += person({ skin: "light", hair: "short", hairColor: "#c8ccd0", glasses: true, facial: "mustache", facialColor: "#aeb4b9", pose: "bust", x: 250, y: 392, s: 4.4, top: { kind: "suit", color: "#1c1c24" }, outer: { color: "#14141c", long: true }, eyes: "open", mouth: "smile" });
  b += `<path d="M222 292 L250 330 L278 292 L270 286 L250 306 L230 286 Z" fill="#fff"/>`;
  return b;
}, SZ);
pic("p63-door", "Eine hölzerne Tür mit Türklinke und Fußmatte.", () => {
  let b = card(...SZ, "#f6ecd9", "#ecdcb8", false);
  b += `<rect x="130" y="40" width="240" height="300" rx="8" fill="#6d4426"/><rect x="146" y="56" width="208" height="284" rx="4" fill="#a46c3a"/>`;
  b += [[164, 74], [256, 74], [164, 206], [256, 206]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="80" height="${i < 2 ? 110 : 120}" rx="5" fill="#b87b45" stroke="#8a5528" stroke-width="4"/>`).join("");
  b += `<circle cx="336" cy="200" r="11" fill="#f4d03f" stroke="#c9a227" stroke-width="3"/><rect x="326" y="226" width="20" height="30" rx="8" fill="#f4d03f" opacity="0"/>`;
  b += `<rect x="110" y="340" width="280" height="14" rx="3" fill="#8d6e63"/><rect x="160" y="356" width="180" height="16" rx="6" fill="#c0573e"/>`;
  return b;
}, SZ);

// ═══ p. 64 · Wafaa's day (the order of the verbs) ═════════════════════════════
const cast = (b) => b;
const W = [600, 440];
const wroom = (wall, floor) => T.room(600, 440, { wall, floorY: 320, floor: "wood", floorColor: floor || "#cfa77a" });
pic("v1-wake", "Wafaa wacht am Morgen auf, streckt sich im Bett und die Sonne scheint durchs Fenster.", () => {
  let b = wroom("#fdeccc");
  b += T.windowView(60, 60, 200, 170, { sky: "day", curtains: "#f4a261" }) + T.lightBeam(60, 260, 70, 240, 480, 330, "#fff1b8", 0.35);
  const bd = T.bed(250, 290, 300, { blanket: "#48a999" });
  b += bd.back;
  b += person({ ...WAFAA, pose: "bust", x: 380, y: 318, s: 2.1, top: { kind: "pyjama", color: "#f2a7c3" }, eyes: "closed", mouth: "open", armR: [[15.6, -40], [30, -66], [24, -100]], armL: [[-15.6, -40], [-30, -66], [-24, -100]] });
  b += bd.front;
  b += T.nightstand(190, 290, { lamp: false, clock: true });
  return b;
}, W);
pic("v2-shower", "Wafaa duscht: Wasser fließt aus der Brause, Dampf steigt auf.", () => {
  let b = T.room(600, 440, { wall: "#d9eef3", floorY: 330, floor: "tiles", floorColor: "#e9f1f4" });
  b += T.shower(190, 90, 220, 270);
  b += person({ ...WAFAA, pose: "bust", x: 300, y: 330, s: 2.1, top: { kind: "tshirt", color: "#f2a7c3" }, eyes: "closed", mouth: "smile" });
  b += T.steam(150, 100, 1.5, "#ffffff") + T.steam(440, 90, 1.3, "#ffffff");
  b += `<g fill="#bfe6fb">${Array.from({ length: 16 }, (_, i) => `<rect x="${230 + (i % 8) * 18}" y="${130 + Math.floor(i / 8) * 54 + (i * 7) % 20}" width="3" height="22" rx="1.5" opacity=".8"/>`).join("")}</g>`;
  b += `<g transform="translate(510 360)"><rect x="-38" y="-10" width="76" height="10" rx="5" fill="#ffffff"/><rect x="-30" y="-24" width="60" height="14" rx="6" fill="#4db6ac"/></g>`;
  return b;
}, W);
pic("v3-breakfast", "Wafaa bereitet das Frühstück vor: Brot, Eier, Tee und Käse stehen auf dem gedeckten Tisch.", () => {
  let b = wroom("#fdf0d0", "#d3ab7c");
  b += T.windowView(420, 60, 130, 150, { sky: "day", curtains: "#e9967a" });
  b += person({ ...WAFAA, pose: "stand", x: 190, y: 420, s: 1.5, top: { kind: "blouse", color: "#e76f51" }, legs: { kind: "skirt", color: "#264653" }, look: 1, ...hand({ armR: [[15.6, -40], [32, -40], [50, -48]], armL: [[-15.6, -40], [-26, -26], [-22, -12]] }) });
  b += T.table(280, 330, 300, 90, { cloth: C.checks("#ffffff", "#e57373", 16) });
  b += T.plate(330, 322, "eggs", 1.5) + T.plate(430, 322, "bread", 1.5) + T.teapot(500, 322, "#5b8fcb") + T.glass(380, 318, "#f39c12", 1.5) + T.mug(470, 320, "#ffffff", 1.2);
  return b;
}, W);
pic("v4-shop", "Wafaa kauft ein und trägt zwei volle Einkaufstüten mit Obst und Gemüse.", () => {
  let b = T.street(600, 440, 270, { sky: "day", seed: 6 });
  b += `<rect x="360" y="170" width="200" height="110" rx="6" fill="#fff8e1"/><path d="M350 170 H570 L556 140 H364 Z" fill="${C.stripes("#e74c3c", "#ffffff", 22, 11)}"/>`;
  b += `<g>${["#e74c3c", "#f39c12", "#8bc34a", "#e74c3c", "#f39c12"].map((c, i) => `<circle cx="${392 + i * 34}" cy="260" r="14" fill="${c}"/>`).join("")}</g><rect x="372" y="268" width="180" height="14" fill="#a1704a"/>`;
  b += person({ ...WAFAA, pose: "walk", x: 230, y: 420, s: 1.55, top: { kind: "blouse", color: "#2a9d8f" }, legs: { kind: "jeans", color: "#2e4053" }, look: 1, eyes: "happy", mouth: "smile", armR: [[15.6, -40], [30, -26], [34, -8]], armL: [[-15.6, -40], [-30, -26], [-34, -8]], held: `<g transform="translate(34 6)"><path d="M-14 0 L14 0 L18 52 L-18 52 Z" fill="#f1c27d"/><circle cx="-4" cy="-4" r="8" fill="#e74c3c"/><path d="M4 -4 l10 -14" stroke="#5aa469" stroke-width="6" stroke-linecap="round"/></g><g transform="translate(-34 6)"><path d="M-14 0 L14 0 L18 52 L-18 52 Z" fill="#9ccc65"/><circle cx="4" cy="-4" r="8" fill="#f39c12"/></g>` });
  return b;
}, W);
pic("v5-cook", "Wafaa kocht in der Küche: Ein Topf mit Deckel dampft auf dem Herd, sie rührt mit dem Löffel.", () => {
  let b = T.room(600, 440, { wall: "#e7f3ec", floorY: 330, floor: "tiles", floorColor: "#e3dccb" });
  b += T.cabinets(40, 100, 250, 60, "#a5d6c4") + T.fridge(500, 150, 190);
  b += T.stove(250, 340, { pot: true, kettle: false }) + T.steam(255, 250, 1.5, "#ffffff");
  b += person({ ...WAFAA, pose: "stand", x: 380, y: 425, s: 1.5, top: { kind: "tshirt", color: "#f4a261" }, legs: { kind: "jeans", color: "#2e4053" }, look: -1, ...hand({ armL: [[-15.6, -40], [-34, -44], [-56, -34]], armR: [[15.6, -40], [22, -24], [18, -10]] }), held: "" });
  return b;
}, W);
pic("v6-clean", "Wafaa putzt die Wohnung mit dem Staubsauger, auf dem Sofa liegen Kissen.", () => {
  let b = wroom("#eef3fb", "#c9a577");
  b += T.sofa(40, 300, 190, "#5b8fcb") + T.plant(540, 330, 1.3);
  b += person({ ...WAFAA, pose: "stand", x: 340, y: 425, s: 1.5, top: { kind: "tshirt", color: "#e56b6f" }, legs: { kind: "jeans", color: "#2e4053" }, look: 1, ...hand({ armR: [[15.6, -40], [40, -30], [62, -24]], armL: [[-15.6, -40], [-26, -26], [-22, -12]] }) });
  b += `<g transform="translate(450 420)"><ellipse cx="0" cy="-12" rx="46" ry="22" fill="#e9c46a"/><path d="M-46 -12 L-120 -50 L-122 -34 L-80 -12" stroke="#37474f" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-24" cy="2" r="9" fill="#37474f"/><circle cx="26" cy="2" r="9" fill="#37474f"/><rect x="-14" y="-40" width="28" height="16" rx="5" fill="#e76f51"/></g>`;
  b += `<g fill="#ffffff" opacity=".8"><circle cx="520" cy="360" r="3"/><circle cx="540" cy="372" r="2"/><circle cx="508" cy="380" r="2.4"/></g>`;
  return b;
}, W);
pic("v7-lunch", "Wafaa isst zu Mittag: Reis, Salat und ein Glas Saft stehen vor ihr auf dem Tisch.", () => {
  let b = wroom("#fff2d6", "#d0a77a");
  b += T.table(110, 330, 380, 90, { cloth: C.checks("#fff8e1", "#8bc34a", 16) });
  b += person({ ...WAFAA, pose: "sitFront", x: 300, y: 352, s: 1.35, top: { kind: "blouse", color: "#3a7ca5" }, legs: { kind: "skirt", color: "#264653" }, eyes: "happy", mouth: "smile", armR: [[15.6, -40], [26, -34], [8, -40]], armL: [[-15.6, -40], [-30, -30], [-14, -38]] });
  b += T.plate(230, 336, "rice", 1.6) + T.plate(370, 336, "salad", 1.6) + T.glass(300, 330, "#f39c12", 1.6) + T.steam(230, 300, 1.2);
  return b;
}, W);
pic("v8-film", "Wafaa und ihre Familie sehen auf dem Sofa einen Film, der Fernseher leuchtet.", () => {
  let b = wroom("#2a3550", "#4a3b32");
  b += T.tv(350, 150, 200, { on: true });
  b += `<path d="M350 150 L330 340 H560 L540 150 Z" fill="#8ec5ff" opacity=".12"/>`;
  b += T.sofa(40, 340, 240, "#c0573e");
  b += person({ ...WAFAA, pose: "sitFront", x: 100, y: 345, s: 1.2, top: { kind: "sweater", color: "#f4a261" }, legs: { kind: "jeans", color: "#2e4053" }, look: 1, eyes: "happy", mouth: "open" });
  b += person({ ...PALE, pose: "sitFront", x: 190, y: 345, s: 1.2, top: { kind: "tshirt", color: "#5dade2" }, legs: { kind: "jeans", color: "#2e4053" }, look: 1, eyes: "happy", mouth: "smile" });
  b += `<g transform="translate(150 300)"><path d="M-22 0 L22 0 L18 -34 L-18 -34 Z" fill="#fff8e1"/><path d="M-22 0 H22" stroke="#e74c3c" stroke-width="5"/><g fill="#ffe082"><circle cx="-8" cy="-40" r="6"/><circle cx="6" cy="-42" r="6"/></g></g>`;
  return b;
}, W);
pic("v9-dishes", "Wafaa spült das Geschirr am Waschbecken, Seifenblasen steigen auf.", () => {
  let b = T.room(600, 440, { wall: "#eaf4f1", floorY: 330, floor: "tiles", floorColor: "#e6dfce" });
  b += T.cabinets(300, 90, 250, 60, "#a5d6c4") + T.sink(430, 340, { mirror: false, water: true });
  b += person({ ...WAFAA, pose: "stand", x: 280, y: 428, s: 1.5, top: { kind: "blouse", color: "#e9c46a" }, legs: { kind: "jeans", color: "#2e4053" }, look: 1, ...hand({ armR: [[15.6, -40], [38, -44], [60, -50]], armL: [[-15.6, -40], [-4, -34], [20, -40]] }) });
  b += `<g transform="translate(440 316)"><ellipse cx="0" cy="0" rx="30" ry="7" fill="#fff" stroke="#cfd8dc"/><ellipse cx="0" cy="-8" rx="26" ry="6" fill="#fff" stroke="#cfd8dc"/><ellipse cx="0" cy="-16" rx="22" ry="5" fill="#fff" stroke="#cfd8dc"/></g>`;
  b += `<g fill="#ffffff" stroke="#9fd4ee" stroke-width="1.6" opacity=".9"><circle cx="360" cy="260" r="10"/><circle cx="384" cy="232" r="7"/><circle cx="340" cy="228" r="6"/><circle cx="410" cy="250" r="5"/></g>`;
  return b;
}, W);
pic("v10-study", "Wafaa lernt am Schreibtisch: aufgeschlagene Bücher, ein Heft und eine Lampe.", () => {
  let b = wroom("#ece8f7", "#c8a679");
  b += T.framePic(60, 90, 130, 100) + T.framePic(440, 70, 100, 80);
  b += T.officeDesk(300, 350, 440, { computer: false, phone: false, papers: false, lamp: true });
  b += person({ ...WAFAA, pose: "sitFront", x: 300, y: 340, s: 1.35, top: { kind: "sweater", color: "#6a4c93" }, legs: { kind: "jeans", color: "#2e4053" }, look: 0, eyes: "open", mouth: "smile", armR: [[15.6, -40], [30, -26], [18, -14]], armL: [[-15.6, -40], [-30, -26], [-18, -14]] });
  b += T.book(220, 346, 60, 34, "#c0392b", -6) + T.book(390, 346, 56, 32, "#2e86c1", 8) + T.bookClosed(430, 352, 50, 9, "#27ae60");
  return b;
}, W);
pic("v11-dance", "Ein junger Mann tanzt fröhlich zu Musik, Notenzeichen fliegen durch den Raum.", () => {
  let b = T.room(600, 440, { wall: "#2d1b4e", floorY: 330, floor: "wood", floorColor: "#5a3c2a" });
  b += `<g opacity=".5">${[["#ff6b9d", 90, 60], ["#4dd0e1", 300, 40], ["#ffd54f", 500, 70], ["#a5d6a7", 180, 120]].map(([c, x, y]) => `<circle cx="${x}" cy="${y}" r="38" fill="${c}" opacity=".35"/>`).join("")}</g>`;
  b += person({ ...PALE, pose: "apart", x: 300, y: 420, s: 1.6, top: { kind: "shirt", color: "#f4d03f" }, legs: { kind: "jeans", color: "#2980b9" }, eyes: "happy", mouth: "open", tilt: -6, armR: [[17, -40], [40, -60], [52, -92]], armL: [[-17, -40], [-44, -48], [-62, -26]] });
  b += `<g fill="#ffd1e8" font-family="Arial,sans-serif" font-weight="bold"><text x="120" y="170" font-size="54">♪</text><text x="440" y="150" font-size="64">♫</text><text x="480" y="270" font-size="44">♪</text><text x="90" y="290" font-size="40">♫</text></g>`;
  return b;
}, W);
pic("v12-sleep", "Wafaa schläft tief im Bett, draußen scheint der Mond.", () => {
  let b = T.room(600, 440, { wall: "#27345c", floorY: 330, floor: "wood", floorColor: "#4a3a30" });
  b += T.windowView(60, 60, 200, 170, { sky: "night", curtains: "#5c6bc0" });
  const bd = T.bed(240, 280, 300, { blanket: "#7e57c2" });
  b += bd.back;
  b += sleeper({ ...WAFAA, x: 268, y: 262, s: 1.35, angle: -18 });
  b += bd.front;
  b += zzz(300, 190, 1.6, "#cfd8ff") + T.nightstand(560, 290, { lamp: true });
  return b;
}, W);

// ═══ p. 73 · Am Hassan's family in front of the building (dialogue scene) ═════
pic("am-hassan-scene", "Vor dem Haus sitzen Am Hassan und seine Frau auf einer Bank; der Sohn isst ein Stück Brot, die Tochter im geblümten Kleid steht daneben und schaut zu.", () => {
  let b = T.street(1200, 640, 400, { sky: "day", seed: 5 });
  b += `<rect x="500" y="230" width="360" height="170" fill="#d9c7a8"/><rect x="560" y="290" width="70" height="110" fill="#5d4037"/><rect x="740" y="270" width="64" height="70" fill="#9ccbe8" stroke="#fff" stroke-width="5"/>`;
  b += `<rect x="620" y="470" width="340" height="14" rx="5" fill="#8d6e63"/><rect x="640" y="484" width="12" height="42" fill="#6d4c41"/><rect x="926" y="484" width="12" height="42" fill="#6d4c41"/><rect x="620" y="440" width="340" height="12" rx="5" fill="#8d6e63"/>`;
  b += person({ ...PALE, hair: "bald", facial: "mustache", facialColor: "#444", pose: "sit", x: 740, y: 470, s: 1.45, top: { kind: "galabeya", color: "#8d7b68" }, legs: { kind: "trousers", color: "#6d5e4f" }, look: 1, eyes: "open", mouth: "smile" });
  b += person({ kind: "woman", skin: "mid", hijab: { color: "#7d6e5d" }, pose: "sit", x: 860, y: 470, s: 1.4, top: { kind: "dress", color: "#8e7f8f" }, look: 1, eyes: "open", mouth: "smile" });
  b += person({ kind: "boy", skin: "mid", hair: "short", hairColor: "#1b1b1b", pose: "stand", x: 500, y: 560, s: 1.1, top: { kind: "tshirt", color: "#9aa4a8" }, legs: { kind: "shorts", color: "#6d6a63" }, shoes: "formal", shoeColor: "#6b5a46", look: 1, eyes: "open", mouth: "smile", armR: [[14, -34], [22, -50], [16, -62]], held: `<g transform="translate(12 -66) rotate(-20)"><ellipse rx="14" ry="7" fill="#e0a052"/><path d="M-6 -3 l3 5 M2 -4 l3 5" stroke="#b5762e" stroke-width="1.6"/></g>` });
  b += person({ kind: "girl", skin: "mid", hair: WOMEN_HAIR.long("#2a1a10"), pose: "stand", x: 620, y: 570, s: 1.1, top: { kind: "dress", color: C.dots("#f2d16b", "#e76f51", 16, 3) }, look: -1, eyes: "open", mouth: "sad" });
  return b;
}, [1200, 640], [420, 240, 640, 341]);

// ═══ p. 79 · Halim Barakat ═════════════════════════════════════════════════════
pic("halim-barakat", "Ein älterer Mann mit weißem Haar und Brille in Jackett und Hemd: der Schriftsteller Halim Barakat (gezeichnet).", () => {
  let b = card(...SZ, "#e9eef6", "#d3dbea", false);
  b += `<rect x="80" y="40" width="340" height="300" rx="10" fill="#f6efe2" stroke="#caa86a" stroke-width="8"/>`;
  b += person({ skin: "light", hair: "short", hairColor: "#e4e6e8", glasses: true, facial: "mustache", facialColor: "#cfd2d4", pose: "bust", x: 250, y: 360, s: 3.7, top: { kind: "suit", color: "#4b5563", tie: "#9b2d30" }, eyes: "open", mouth: "smile" });
  return b;
}, SZ);

// ═══ p. 81 · rich and poor ═════════════════════════════════════════════════════
pic("rich-woman", "Eine reiche, elegante Frau im Pelzmantel mit Sonnenbrille, neben ihr ein Auto und ein kleiner weißer Hund.", () => {
  let b = T.street(700, 520, 330, { sky: "day", seed: 2 });
  const car = T.car(480, 460, "#2c3e50", -1);
  b += car.back + car.front;
  b += person({ ...WAFAA, hair: WOMEN_HAIR.bun("#d8b36a"), glasses: true, pose: "stand", x: 250, y: 500, s: 1.6, top: { kind: "blouse", color: "#f4eadb" }, outer: { color: "#c9a27a", long: true }, legs: { kind: "longskirt", color: "#3b2f2f" }, shoes: "formal", look: 1, eyes: "open", mouth: "smile", armR: [[15.6, -40], [28, -28], [30, -12]], held: `<g transform="translate(30 -10)"><rect x="-16" y="-2" width="32" height="24" rx="6" fill="#b03a48"/><path d="M-8 -2 q8 -16 16 0" stroke="#8a2a36" stroke-width="3" fill="none"/></g>` });
  b += `<g transform="translate(120 500)"><ellipse cx="0" cy="-16" rx="26" ry="18" fill="#ffffff" stroke="#e0e0e0" stroke-width="2"/><circle cx="24" cy="-30" r="14" fill="#ffffff" stroke="#e0e0e0" stroke-width="2"/><ellipse cx="36" cy="-26" rx="8" ry="6" fill="#f3e9e9"/><circle cx="40" cy="-28" r="3" fill="#263238"/><circle cx="26" cy="-34" r="2.6" fill="#263238"/><path d="M12 -42 q-8 -2 -8 8" fill="#e8e8e8"/><rect x="-16" y="-4" width="8" height="18" rx="4" fill="#ffffff" stroke="#e0e0e0"/><rect x="8" y="-4" width="8" height="18" rx="4" fill="#ffffff" stroke="#e0e0e0"/></g>`;
  return b;
}, [700, 520]);
pic("poor-girl", "Ein armes Mädchen in einem zerrissenen Rock mit einer alten, geflickten Tasche, es schaut traurig.", () => {
  let b = T.street(700, 520, 330, { sky: "dusk", seed: 8 });
  b += person({ kind: "girl", skin: "mid", hair: WOMEN_HAIR.long("#2a1a10"), pose: "stand", x: 350, y: 500, s: 1.9, top: { kind: "tshirt", color: "#b0a69a" }, legs: { kind: "skirt", color: "#7d6f63" }, shoes: "sneakers", shoeColor: "#6b5a46", look: -1, eyes: "open", mouth: "sad", armL: [[-14, -34], [-22, -18], [-20, -2]], armR: [[14, -34], [26, -20], [24, -4]], held: `<g transform="translate(26 -2)"><rect x="-18" y="-2" width="36" height="30" rx="5" fill="#8a6d4f"/><path d="M-18 8 H18 M0 -2 V28" stroke="#5e4631" stroke-width="2" stroke-dasharray="4 3"/><rect x="-9" y="8" width="12" height="10" fill="#a08a6c"/><path d="M-10 -2 q10 -14 20 0" stroke="#5e4631" stroke-width="3" fill="none"/></g>` });
  b += `<path d="M322 396 l8 14 l8 -10 l9 14 l9 -12" stroke="#7d6f63" stroke-width="3" fill="none" opacity=".0"/>`;
  b += `<path d="M330 402 l8 12 l8 -12 l8 12 l8 -12 l8 12" stroke="#4a3f36" stroke-width="2.4" fill="none"/>`;
  return b;
}, [700, 520]);

// ═══ p. 83 · the vehicles of the book ═════════════════════════════════════════
const rails = (y) => `<rect x="0" y="${y}" width="500" height="10" fill="#8d8d8d"/><rect x="0" y="${y + 12}" width="500" height="6" fill="#6e6e6e"/>${Array.from({ length: 13 }, (_, i) => `<rect x="${i * 40}" y="${y + 10}" width="14" height="8" fill="#5d4037"/>`).join("")}`;
pic("tuk-tuk", "Ein gelb-grünes Tuk-Tuk, ein dreirädriges Taxi mit Verdeck.", () => {
  let b = card(...SZ, "#fdf0d0", "#f6d9a0");
  b += `<rect y="300" width="500" height="80" fill="#9a9a9a"/>`;
  b += `<path d="M120 120 C120 80 300 80 330 120 L330 160 L120 160 Z" fill="#f1c40f"/><path d="M110 118 H340" stroke="#d4a60a" stroke-width="8"/>`;
  b += `<path d="M130 160 H330 L360 230 C380 232 392 244 392 260 V290 H110 L110 220 Z" fill="#2e9d5f"/><path d="M330 160 L392 230 H340 Z" fill="#bfe2f5"/><rect x="150" y="170" width="150" height="60" rx="6" fill="#bfe2f5" opacity=".75"/>`;
  b += `<path d="M120 122 V170 M330 122 V170" stroke="#d4a60a" stroke-width="6"/><circle cx="380" cy="258" r="10" fill="#ffe27a"/>`;
  b += `<circle cx="160" cy="294" r="34" fill="#263238"/><circle cx="160" cy="294" r="16" fill="#b0bec5"/><circle cx="360" cy="294" r="30" fill="#263238"/><circle cx="360" cy="294" r="14" fill="#b0bec5"/>`;
  b += `<path d="M130 240 H330" stroke="#1d7a48" stroke-width="4"/>`;
  return b;
}, SZ);
pic("tram", "Eine rote Straßenbahn auf Schienen mit Stromabnehmer und Fahrleitung.", () => {
  let b = card(...SZ, "#dff0fb", "#f1f7e8", false);
  b += `<rect y="305" width="500" height="75" fill="#b9b2a6"/>` + rails(330);
  b += `<path d="M0 60 H500" stroke="#37474f" stroke-width="3"/><path d="M230 60 L258 130 M290 60 L262 130" stroke="#37474f" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M236 130 H284" stroke="#37474f" stroke-width="6"/>`;
  b += `<rect x="70" y="136" width="360" height="160" rx="26" fill="#d6443b"/><rect x="70" y="236" width="360" height="26" fill="#ffffff"/>`;
  b += Array.from({ length: 5 }, (_, i) => `<rect x="${96 + i * 66}" y="158" width="52" height="64" rx="8" fill="#bfe2f5"/>`).join("");
  b += `<rect x="70" y="268" width="360" height="12" fill="#a8312a"/><circle cx="130" cy="312" r="16" fill="#37474f"/><circle cx="370" cy="312" r="16" fill="#37474f"/><circle cx="420" cy="214" r="8" fill="#ffe27a"/>`;
  return b;
}, SZ);
pic("maglev", "Ein weißer Schwebezug mit blauem Streifen über einer Magnetschiene.", () => {
  let b = card(...SZ, "#cfe3fb", "#eaf3fc", false);
  b += `<rect y="290" width="500" height="90" fill="#8aa4c0" opacity=".55"/>`;
  b += `<rect x="0" y="286" width="500" height="22" fill="#9aa5b1"/><rect x="0" y="308" width="500" height="10" fill="#5e6b78"/>`;
  b += `<path d="M30 270 L30 190 C30 150 90 130 190 130 L380 130 C440 130 478 170 482 230 L486 270 Z" fill="#f8fbff" stroke="#c9d6e6" stroke-width="3"/>`;
  b += `<path d="M30 236 H486 V256 H30 Z" fill="#1d6fd1"/><path d="M60 170 C60 152 100 146 140 146 L204 146 L190 214 L60 214 Z" fill="#273c5a"/>`;
  b += Array.from({ length: 5 }, (_, i) => `<rect x="${230 + i * 46}" y="156" width="34" height="46" rx="6" fill="#273c5a"/>`).join("");
  b += `<path d="M20 296 H500" stroke="#35c6ff" stroke-width="5" opacity=".8"/><path d="M28 282 H500" stroke="#35c6ff" stroke-width="2" stroke-dasharray="10 8" opacity=".7"/>`;
  return b;
}, SZ);
pic("gondola", "Eine schwarze Gondel auf dem Kanal, der Gondoliere steht hinten mit seinem Ruder, ein Pärchen sitzt im Boot.", () => {
  let b = card(...SZ, "#ffeacc", "#cfe9f5", false);
  b += `<rect y="250" width="500" height="130" fill="${C.vgrad("#6ab7da", "#3f8fb8")}"/>`;
  b += `<path d="M0 270 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#bfe6f6" stroke-width="3" fill="none"/>`;
  b += `<path d="M60 230 C40 190 70 168 90 166 L100 200 C130 252 380 252 410 200 L420 166 C450 168 470 190 450 230 C400 300 110 300 60 230 Z" fill="#1d1d24"/><path d="M96 232 C150 262 360 262 414 232" stroke="#c9a227" stroke-width="5" fill="none"/>`;
  b += `<path d="M62 232 C46 200 62 178 84 168" stroke="#c9a227" stroke-width="5" fill="none"/><path d="M448 232 C464 200 448 178 426 168" stroke="#c9a227" stroke-width="5" fill="none"/>`;
  b += `<rect x="190" y="198" width="110" height="38" rx="10" fill="#c0392b"/>`;
  b += person({ skin: "light", hair: "short", hairColor: "#2a1a10", pose: "sit", x: 220, y: 206, s: 0.8, top: { kind: "shirt", color: "#ffffff" }, legs: { kind: "trousers", color: "#34495e" }, look: 1, eyes: "happy", mouth: "smile" });
  b += person({ ...WAFAA, pose: "sit", x: 264, y: 206, s: 0.8, top: { kind: "dress", color: "#f2a7c3" }, look: -1, eyes: "happy", mouth: "smile", flip: true });
  b += person({ skin: "tan", hair: "short", hairColor: "#2a1a10", pose: "stand", x: 400, y: 232, s: 0.85, top: { kind: "shirt", color: C.stripes("#ffffff", "#c0392b", 10, 5) }, legs: { kind: "trousers", color: "#1b1b1b" }, look: -1, eyes: "open", mouth: "smile", armR: [[17, -40], [30, -26], [40, 0]], shadow: false });
  b += `<path d="M446 150 L418 250" stroke="#8d5a2b" stroke-width="6" stroke-linecap="round"/>`;
  return b;
}, SZ);
pic("ferry", "Eine weiße Fähre mit zwei Decks und rotem Schornstein auf dem Wasser, Möwen fliegen darüber.", () => {
  let b = card(...SZ, "#d7ecfb", "#f3f9fd", false);
  b += `<circle cx="420" cy="70" r="28" fill="#ffe27a"/>`;
  b += `<rect y="270" width="500" height="110" fill="${C.vgrad("#5ab0d6", "#2f86b3")}"/>`;
  b += `<path d="M0 300 q22 -9 44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0" stroke="#bfe6f6" stroke-width="3" fill="none"/>`;
  b += `<path d="M50 236 L450 236 L420 300 C300 316 200 316 90 300 Z" fill="#1f5f8b"/><path d="M60 236 H440 V252 H64 Z" fill="#d6443b"/>`;
  b += `<rect x="100" y="184" width="300" height="52" rx="6" fill="#ffffff"/><rect x="140" y="140" width="210" height="46" rx="6" fill="#f2f6fa"/><rect x="210" y="104" width="60" height="38" rx="6" fill="#ffffff"/>`;
  b += Array.from({ length: 8 }, (_, i) => `<rect x="${114 + i * 36}" y="198" width="22" height="22" rx="4" fill="#7ab8e0"/>`).join("") + Array.from({ length: 5 }, (_, i) => `<rect x="${156 + i * 38}" y="152" width="22" height="22" rx="4" fill="#7ab8e0"/>`).join("");
  b += `<rect x="226" y="60" width="28" height="48" rx="4" fill="#d6443b"/><rect x="226" y="60" width="28" height="9" fill="#2a2a2a"/>` + T.cloud(280, 40, 0.7, "#ffffff", 0.9);
  b += `<path d="M90 90 q10 -12 22 0 q10 -12 22 0 M60 130 q8 -9 18 0 q8 -9 18 0" stroke="#37474f" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  return b;
}, SZ);

// ═══ p. 85 · the information desk at the airport ═══════════════════════════════
pic("airport-info", "Am Informationsschalter des Flughafens: Eine freundliche Angestellte in Uniform antwortet einem Reisenden mit Koffer.", () => {
  let b = T.room(1200, 640, { wall: "#e3edf6", floorY: 470, floor: "plain", floorColor: "#c9d3dc" });
  b += `<rect x="60" y="60" width="520" height="100" rx="10" fill="#1f4e79"/><text x="320" y="124" font-size="58" font-family="Arial,sans-serif" font-weight="bold" fill="#fff" text-anchor="middle">INFORMATION</text><circle cx="640" cy="110" r="40" fill="#1f8a8a"/><text x="640" y="136" font-size="68" font-family="Georgia,serif" font-weight="bold" fill="#fff" text-anchor="middle">i</text>`;
  b += T.windowView(800, 190, 340, 220, { sky: "day", curtains: undefined });
  b += `<path d="M830 340 L905 296 L1015 328 L1010 344 L905 330 Z" fill="#fff" opacity=".9"/>`;
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.bun("#3b2417"), pose: "sitFront", x: 400, y: 480, s: 1.6, top: { kind: "blouse", color: "#c0392b" }, legs: { kind: "trousers", color: "#2c3e50" }, look: 1, eyes: "open", mouth: "open", armR: [[15.6, -40], [30, -50], [48, -64]], rHand: "open" });
  b += `<rect x="190" y="470" width="420" height="30" rx="8" fill="#7b8794"/><rect x="204" y="500" width="392" height="130" fill="#9aa5b1"/><g transform="translate(500 470)"><rect x="-36" y="-26" width="72" height="26" rx="4" fill="#263238"/><rect x="-28" y="-44" width="56" height="20" rx="3" fill="#455a64"/></g>`;
  b += person({ ...PALE, pose: "stand", x: 780, y: 625, s: 1.7, top: { kind: "shirt", color: "#2a9d8f" }, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: -1, eyes: "open", mouth: "open", flip: false, armL: [[-17, -40], [-34, -52], [-48, -66]], lHand: "point", armR: [[17, -40], [26, -20], [30, 0]] });
  b += `<g transform="translate(900 626)"><rect x="-40" y="-110" width="80" height="110" rx="10" fill="#e07a5f"/><rect x="-26" y="-134" width="52" height="28" rx="8" fill="none" stroke="#6b4a40" stroke-width="8"/><circle cx="-26" cy="6" r="8" fill="#263238"/><circle cx="26" cy="6" r="8" fill="#263238"/></g>`;
  return b;
}, [1200, 640]);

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
