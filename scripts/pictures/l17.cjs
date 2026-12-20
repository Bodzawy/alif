// Lesson 17 «يَوْمٌ فِي حَيَاةِ بَاسِم» (book pp. 248–256): the pictures.
// node scripts/pictures/l17.cjs [name-filter]
const path = require("path");
const C = require("./lib/core.cjs");
const P = require("./lib/people.cjs");
const T = require("./lib/props.cjs");

const ROOT = path.join(__dirname, "..", "..");
const DIR = "images/a1/unit-9/day";
const W = 400, H = 300;
const { person, WOMEN_HAIR, sleeper, zzz } = P;
const { stripes, tone } = C;

// ── the people ─────────────────────────────────────────────────────────────
const BASIM = { skin: "light", hair: "side", hairColor: "#2a1a10" };
const basimPJ = () => ({ top: { kind: "pyjama", color: "#4f86c6", fill: stripes("#4f86c6", "#86b0e0") }, legs: { kind: "trousers", color: "#4f86c6", fill: stripes("#4f86c6", "#86b0e0") }, shoes: "slippers" });
const basimSuit = () => ({ top: { kind: "suit", color: "#5d6d7e", tie: "#c0392b", shirt: "#f4f6f7" }, legs: { kind: "trousers", color: "#4e5c6b" } });
const basimShirt = () => ({ top: { kind: "shirt", color: "#eef3f8", tie: "#c0392b" }, legs: { kind: "trousers", color: "#4e5c6b" }, shoes: "formal" });
const basimHome = () => ({ top: { kind: "polo", color: "#e67e22" }, legs: { kind: "trousers", color: "#5d6d7e" }, shoes: "slippers" });

const ALI = { skin: "tan", hair: "curly", hairColor: "#2b1b12", facial: "mustache", facialColor: "#2b1b12" };
const aliPJ = () => ({ top: { kind: "pyjama", color: "#3d9970", fill: stripes("#3d9970", "#7fcfa8") }, legs: { kind: "trousers", color: "#3d9970", fill: stripes("#3d9970", "#7fcfa8") }, shoes: "slippers", shoeColor: "#8d5a3b" });
const aliWork = () => ({ top: { kind: "shirt", color: "#5d8ac0" }, legs: { kind: "jeans", color: "#3f5f8f" }, shoes: "formal", shoeColor: "#6d4c41" });

// arm presets (from the shoulder; right = +x)
const A = {
  stretch: { armR: [[16, -40], [31, -58], [25, -83]], armL: [[-16, -40], [-31, -58], [-25, -83]] },
  faceWash: { armR: [[16, -40], [24, -30], [7, -58]], armL: [[-16, -40], [-24, -30], [-7, -58]], rHand: "open", lHand: "open" },
  lapels: { armR: [[16, -40], [23, -28], [7, -42]], armL: [[-16, -40], [-23, -28], [-7, -42]] },
  table: { armR: [[16, -40], [28, -18], [18, -4]], armL: [[-16, -40], [-28, -18], [-18, -4]] },
  eatR: { armR: [[16, -40], [28, -18], [12, -50]], armL: [[-16, -40], [-28, -16], [-20, -2]] },
  drinkR: { armR: [[16, -40], [27, -22], [15, -48]], armL: [[-16, -40], [-22, -16], [-10, -6]] },
  holdFront: { armR: [[16, -40], [24, -18], [14, -10]], armL: [[-16, -40], [-24, -18], [-14, -10]] },
  wheel: { armR: [[16, -40], [28, -24], [40, -30]], armL: [[-16, -40], [-4, -20], [24, -28]] },
};

/** The time, as a round badge in a corner (outdoor pictures). */
const clockBadge = (x, y, h, m) => `<circle cx="${x}" cy="${y}" r="33" fill="#ffffff" opacity=".85"/>` + T.wallClock(x, y, 28, h, m);
/** A name tag (Arabic) in a corner. */
const nameTag = (x, y, name) => `<rect x="${x - 44}" y="${y - 20}" width="88" height="30" rx="15" fill="#ffffff" opacity=".92"/><rect x="${x - 44}" y="${y - 20}" width="88" height="30" rx="15" fill="none" stroke="#1f8a8a" stroke-width="2"/>` + C.arText(x, y + 3, 19, name, { weight: "bold", fill: "#14595c" });
const briefcase = (x, y, c = "#6d4c41") => `<rect x="${x - 15}" y="${y}" width="30" height="22" rx="3" fill="${c}"/><path d="M${x - 6} ${y} v-5 h12 v5" stroke="${tone(c, -0.2)}" stroke-width="2.4" fill="none"/><rect x="${x - 15}" y="${y + 8}" width="30" height="2.4" fill="${tone(c, -0.2)}"/>`;
const toolbox = (x, y) => `<rect x="${x - 18}" y="${y}" width="36" height="20" rx="3" fill="#e53935"/><path d="M${x - 8} ${y} v-6 h16 v6" stroke="#455a64" stroke-width="3" fill="none"/><rect x="${x - 18}" y="${y + 6}" width="36" height="3" fill="#b71c1c"/>`;
const sparkle = (x, y, s = 1, c = "#ffffff") => `<path d="M${x} ${y - 6 * s} L${x + 1.6 * s} ${y - 1.6 * s} L${x + 6 * s} ${y} L${x + 1.6 * s} ${y + 1.6 * s} L${x} ${y + 6 * s} L${x - 1.6 * s} ${y + 1.6 * s} L${x - 6 * s} ${y} L${x - 1.6 * s} ${y - 1.6 * s} Z" fill="${c}"/>`;
const drops = (pts, c = "#7fc8f0") => pts.map(([x, y, r = 2.6]) => `<path d="M${x} ${y - r * 1.8} Q${x + r} ${y} ${x} ${y + r} Q${x - r} ${y} ${x} ${y - r * 1.8} Z" fill="${c}"/>`).join("");
const remote = (x, y, a = -20) => `<rect x="${x - 3}" y="${y - 9}" width="6" height="18" rx="2" fill="#263238" transform="rotate(${a} ${x} ${y})"/><circle cx="${x}" cy="${y - 5}" r="1.2" fill="#e74c3c" transform="rotate(${a} ${x} ${y})"/>`;
const signal = (x, y, s = 1, c = "#f39c12") => `<g fill="none" stroke="${c}" stroke-width="${2.4 * s}" stroke-linecap="round"><path d="M${x} ${y - 6 * s} q${5 * s} ${6 * s} 0 ${12 * s}"/><path d="M${x + 6 * s} ${y - 11 * s} q${9 * s} ${11 * s} 0 ${22 * s}"/></g>`;
const towelOnShoulder = (c = "#ffffff") => `<path d="M-19 -42 C-12 -52 -2 -52 4 -48 L2 -40 C-4 -44 -12 -42 -16 -32 Z" fill="${c}"/><path d="M-19 -42 L-22 -6 L-13 -6 L-16 -32 Z" fill="${tone(c, -0.06)}"/>`;
const backHead = (x, y, s = 1, hair = "#3b2a20", skin = "#e3ad87") => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-16" y="14" width="32" height="20" rx="10" fill="#5b8fcb"/><ellipse cx="-11" cy="2" rx="2.6" ry="3.6" fill="${skin}"/><ellipse cx="11" cy="2" rx="2.6" ry="3.6" fill="${skin}"/><ellipse cx="0" cy="0" rx="11.5" ry="13" fill="${hair}"/><path d="M-4 -9 C0 -11 5 -10 7 -7" stroke="${tone(hair, 0.3)}" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`;

const PICS = [];
const pic = (name, alt, draw, size, view) => PICS.push({ name, alt, draw, size, view });
/** Zoom crops for the small pictures of the exercises (shown 200×150). */
const VIEW = {
  "ali-01": [60, 60, 320, 240], "ali-02": [50, 50, 300, 225], "ali-03": [80, 50, 320, 240], "ali-04": [50, 90, 280, 210], "ali-05": [80, 66, 240, 180], "ali-06": [60, 60, 320, 240], "ali-07": [40, 24, 336, 252], "ali-08": [70, 60, 320, 240], "ali-09": [10, 80, 293, 220],
  "t2-1": [60, 60, 320, 240], "t2-2": [56, 26, 340, 255], "t2-3": [60, 80, 293, 220], "t2-4": [60, 70, 320, 240], "t2-5": [40, 60, 320, 240], "t2-6": [50, 90, 280, 210], "t2-7": [100, 70, 300, 225], "t2-8": [40, 30, 333, 250],
  "t3-read": [40, 60, 320, 240], "t3-drink": [60, 60, 320, 240], "t3-breakfast": [60, 60, 320, 240],
};

// ── تقديم (١): Basim's day, 13 pictures ────────────────────────────────────
pic("basim-01", "Basim wacht um sechs Uhr morgens auf, streckt sich und gähnt.", () => {
  let b = T.room(W, H, { wall: "#f8e6c9", floorY: 242 });
  b += T.lightBeam(266, 356, 140, 190, 380, 300);
  b += T.windowView(266, 40, 90, 100, { sky: "dawn", curtains: "#e3a83b" });
  b += T.wallClock(64, 62, 30, 6, 0) + T.framePic(150, 44, 62, 44);
  b += T.nightstand(6, 192, { lamp: true, clock: true });
  const bd = T.bed(100, 196, 244, { blanketPattern: C.dots("#4caf9a", "#7fd1bf") });
  b += bd.back;
  b += person({ ...BASIM, ...basimPJ(), pose: "bust", x: 150, y: 214, s: 1.12, eyes: "closed", mouth: "yawn", brows: "up", hair: "messy", ...A.stretch });
  b += bd.front;
  b += `<ellipse cx="236" cy="276" rx="70" ry="14" fill="#d9776a"/><ellipse cx="236" cy="276" rx="58" ry="10" fill="none" stroke="#f3c3a8" stroke-width="2" stroke-dasharray="4 3"/>`;
  b += `<g fill="#3f6fb0"><ellipse cx="218" cy="274" rx="11" ry="4.6"/><ellipse cx="242" cy="278" rx="11" ry="4.6"/></g>`;
  return b;
});

pic("basim-02", "Basim trinkt um Viertel nach sechs Kaffee und liest die Zeitung.", () => {
  let b = T.room(W, H, { wall: "#e9f1e4", floorY: 236, floorColor: "#c49a72" });
  b += T.windowView(280, 40, 86, 92, { sky: "dawn", curtains: "#9b6fc4" });
  b += T.wallClock(60, 60, 30, 6, 15);
  b += `<rect x="40" y="250" width="320" height="30" rx="15" fill="#b5d3a8" opacity=".9"/>`;
  const ac = T.armchair(196, 196, "#d9774a", 1.15);
  b += ac.back;
  b += person({ ...BASIM, ...basimPJ(), pose: "sitFront", x: 196, y: 196, s: 1.15, eyes: "down", lookY: 1.4, mouth: "smile",
    armL: [[-16, -40], [-26, -18], [-20, -6]], armR: [[16, -40], [27, -24], [18, -48]],
    held: T.newspaper(-4, -14, 54, 38, -4) + T.mug(22, -46, "#ffffff", 0.9) });
  b += ac.front;
  b += `<rect x="300" y="196" width="56" height="8" rx="3" fill="#8d5a2b"/><rect x="324" y="204" width="8" height="46" fill="#8d5a2b"/><rect x="310" y="246" width="36" height="6" rx="3" fill="#6b4423"/>` + T.teapot(328, 196, "#5b8fcb");
  b += `<path d="M104 250 L104 120 M88 120 L120 120 L114 96 L94 96 Z" stroke="#6b4423" stroke-width="4" fill="#f7d9b3" stroke-linejoin="round"/>`;
  return b;
});

pic("basim-03", "Basim frühstückt um halb sieben: Eier, Brot, Tee und Saft.", () => {
  let b = T.room(W, H, { wall: "#fdf0d5", floorY: 250, floor: "tiles", floorColor: "#ead9c0" });
  b += T.lightBeam(40, 140, 120, 30, 220, 300, "#fff3c4", 0.35);
  b += T.windowView(40, 34, 100, 86, { sky: "noon", curtains: "#f2b5a7" });
  b += T.wallClock(330, 58, 30, 6, 30);
  b += person({ ...BASIM, ...basimPJ(), pose: "bust", x: 208, y: 212, s: 1.18, eyes: "happy", mouth: "chew",
    armR: [[16, -40], [28, -18], [14, -34]], armL: [[-16, -40], [-28, -14], [-22, 0]],
    held: `<rect x="8" y="-46" width="14" height="10" rx="3" fill="#e0a052" transform="rotate(-20 15 -41)"/>` });
  b += T.table(208, 214, 300, 86, { cloth: C.checks("#ffffff", "#e57373", 16) });
  b += T.plate(150, 210, "eggs", 1.2) + T.plate(212, 212, "bread", 1.1) + T.teacup(264, 210, 1.1) + T.glass(296, 210, "#f39c12", 1.1) + T.bowl(112, 206, "#5b8fcb", 0.9);
  return b;
});

pic("basim-04", "Basim wäscht sich um sieben Uhr das Gesicht.", () => {
  let b = `<rect width="${W}" height="${H}" fill="${C.tiles("#d9eef7", "#bcdcea", 24)}"/>`;
  b += T.wallClock(62, 60, 30, 7, 0);
  b += `<rect x="300" y="96" width="74" height="8" rx="3" fill="#ffffff"/>` + `<rect x="312" y="70" width="14" height="26" rx="3" fill="#80cbc4"/><path d="M316 70 l-2 -12 M322 70 l3 -14" stroke="#e57373" stroke-width="3" stroke-linecap="round"/>` + `<circle cx="352" cy="86" r="10" fill="#ffffff"/><circle cx="352" cy="86" r="6" fill="#f8bbd0"/>`;
  b += person({ ...BASIM, ...basimPJ(), pose: "bust", x: 200, y: 222, s: 1.22, eyes: "closed", mouth: "o", brows: "up", hair: "messy", ...A.faceWash, held: towelOnShoulder("#fdfefe") });
  b += drops([[176, 118], [228, 112, 3], [170, 140, 2], [232, 138], [214, 94, 2.2], [184, 96, 2]]);
  b += `<g fill="#ffffff" opacity=".9"><circle cx="192" cy="104" r="3"/><circle cx="210" cy="100" r="2.2"/><circle cx="222" cy="126" r="2.6"/></g>`;
  b += T.sink(200, 226, { mirror: false, water: true });
  b += `<rect x="0" y="282" width="${W}" height="18" fill="#9fc6d6"/>`;
  return b;
});

pic("basim-05", "Basim zieht sich um Viertel nach sieben an: Hemd, Krawatte, Jackett.", () => {
  let b = T.room(W, H, { wall: "#efe3f4", floorY: 246, floorColor: "#bf9369" });
  b += T.wallClock(330, 58, 30, 7, 15);
  b += T.wardrobe(20, 96, 96, 150, "#c4925f");
  b += `<rect x="66" y="104" width="44" height="134" fill="#8d6e63" opacity=".35"/><path d="M80 112 l8 -6 l8 6" stroke="#5d4037" stroke-width="2" fill="none"/><path d="M74 118 L102 118 L98 168 L78 168 Z" fill="#aed6f1"/>`;
  b += `<rect x="262" y="96" width="70" height="140" rx="35" fill="#d5e8f0" stroke="#a1887f" stroke-width="5"/><path d="M280 130 l20 -20 M282 156 l34 -34" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".7"/><rect x="290" y="236" width="14" height="10" fill="#a1887f"/>`;
  b += person({ ...BASIM, ...basimSuit(), pose: "stand", x: 188, y: 282, s: 1.18, look: 1, eyes: "open", mouth: "grin", ...A.lapels });
  b += `<path d="M150 272 L132 284 M228 272 L246 284" stroke="none"/>`;
  return b;
});

pic("basim-06", "Basim steigt um halb acht in sein Auto.", () => {
  let b = `<rect width="${W}" height="220" fill="${C.vgrad("#8fcbf0", "#e1f3fc")}"/>` + T.cloud(140, 50, 0.8);
  b += `<rect x="40" y="70" width="230" height="156" fill="#f3dcb9"/><path d="M28 74 L155 20 L282 74 Z" fill="#c0573e"/><rect x="200" y="140" width="40" height="86" rx="3" fill="#8d5a3b"/><circle cx="232" cy="186" r="2.4" fill="#f2c36b"/>` + [70, 130].map((x) => `<rect x="${x}" y="104" width="40" height="40" rx="3" fill="#9cc6e4" stroke="#ffffff" stroke-width="4"/>`).join("");
  b += T.plant(80, 226, 0.9) + T.plant(186, 226, 0.7, "#8d6e63", "#4f9a55");
  b += `<rect y="220" width="${W}" height="80" fill="#cfc6b4"/><rect y="218" width="${W}" height="5" fill="#b3a58b"/>`;
  const cr = T.car(268, 286, "#2e86c1", -1);
  b += cr.back + cr.front;
  b += `<path d="M184 190 L150 180 L146 262 L184 252 Z" fill="${tone("#2e86c1", -0.05)}"/><path d="M182 196 L152 188 L150 214 L182 216 Z" fill="#cfe7f2"/><rect x="158" y="228" width="12" height="3" rx="1.5" fill="#1b4f72"/>`;
  b += person({ ...BASIM, ...basimSuit(), pose: "stand", x: 214, y: 290, s: 1.02, look: -1, mouth: "smile",
    armL: [[-16, -40], [-30, -38], [-40, -54]], armR: [[16, -40], [20, -16], [21, 4]], held: briefcase(21, 6) });
  b += clockBadge(352, 46, 7, 30);
  return b;
});

pic("basim-07", "Basim fährt um Viertel vor acht mit dem Auto zur Arbeit.", () => {
  let b = T.street(W, H, 236, { sky: "day", seed: 2 });
  b += T.cloud(300, 50, 1) + T.cloud(120, 70, 0.7);
  const cr = T.car(206, 276, "#e74c3c", 1);
  b += cr.back;
  b += person({ ...BASIM, ...basimSuit(), pose: "bust", x: cr.seat[0], y: cr.seat[1], s: 0.92, look: 1, mouth: "smile", ...A.wheel });
  b += cr.front;
  b += `<g stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M40 222 h30 M24 240 h40 M48 258 h26"/></g>`;
  b += clockBadge(48, 46, 7, 45);
  return b;
});

pic("basim-08", "Basim isst um ein Uhr zu Mittag: Reis, Huhn und Salat.", () => {
  let b = T.room(W, H, { wall: "#fff4e0", floorY: 250, floor: "tiles", floorColor: "#e3d3bb" });
  b += T.windowView(276, 40, 96, 86, { sky: "noon", curtains: "#7fb3d5", city: true });
  b += T.wallClock(62, 60, 30, 1, 0) + T.plant(150, 248, 1);
  b += person({ ...BASIM, ...basimShirt(), pose: "bust", x: 210, y: 210, s: 1.18, eyes: "happy", mouth: "chew", ...A.eatR,
    held: T.fork(18, -52, 160) });
  b += T.table(210, 212, 280, 90, { cloth: "#f6f1e7" });
  b += T.plate(180, 208, "rice", 1.4) + T.plate(250, 208, "salad", 1.1) + T.glass(296, 206, "#e3f2fd", 1.1) + `<rect x="114" y="176" width="14" height="34" rx="4" fill="#85c1e9" opacity=".85"/><rect x="117" y="170" width="8" height="8" rx="2" fill="#2e86c1"/>`;
  return b;
});

pic("basim-09", "Basim arbeitet im Büro bis vier Uhr.", () => {
  let b = T.room(W, H, { wall: "#e8eef3", floorY: 252, floor: "plain", floorColor: "#b7c3cc" });
  b += T.windowView(150, 36, 110, 84, { sky: "day", city: true, frame: "#d5dde3" });
  b += T.wallClock(330, 58, 30, 4, 0);
  b += `<rect x="20" y="120" width="60" height="132" rx="3" fill="#90a4ae"/>${[132, 172, 212].map((y) => `<rect x="26" y="${y}" width="48" height="32" rx="2" fill="#b0bec5"/><rect x="42" y="${y + 12}" width="16" height="4" rx="2" fill="#607d8b"/>`).join("")}` + T.plant(50, 120, 0.7);
  b += T.officeChairBack(222, 200);
  b += person({ ...BASIM, ...basimShirt(), pose: "bust", x: 222, y: 206, s: 1.1, look: -1, mouth: "smile",
    armR: [[16, -40], [26, -18], [10, -4]], armL: [[-16, -40], [-26, -20], [-34, -6]] });
  b += T.officeDesk(212, 208, 260, { computer: true, phone: true, papers: true, facing: -1 });
  b += `<rect x="178" y="202" width="48" height="8" rx="2" fill="#cfd8dc"/>`;
  return b;
});

pic("basim-10", "Basim fährt um halb fünf nach Hause.", () => {
  let b = T.street(W, H, 236, { sky: "dusk", seed: 5 });
  b += T.sunRays(330, 70, 18);
  const cr = T.car(196, 276, "#e74c3c", -1);
  b += cr.back;
  b += person({ ...BASIM, ...basimSuit(), pose: "bust", x: cr.seat[0], y: cr.seat[1], s: 0.92, look: -1, mouth: "grin",
    armL: [[-16, -40], [-28, -24], [-40, -30]], armR: [[16, -40], [4, -20], [-24, -28]] });
  b += cr.front;
  b += `<g stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M330 222 h30 M340 240 h40 M326 258 h26"/></g>`;
  b += clockBadge(48, 46, 4, 30);
  return b;
});

pic("basim-11", "Basim sieht um acht Uhr abends fern.", () => {
  let b = T.room(W, H, { wall: "#f1e2d0", floorY: 240, floorColor: "#a9805a" });
  b += `<rect width="${W}" height="${H}" fill="#1d2b53" opacity=".16"/>`;
  b += T.windowView(40, 40, 80, 80, { sky: "night", curtains: "#5b6fa6" });
  b += T.wallClock(186, 52, 26, 8, 0);
  b += `<circle cx="70" cy="196" r="60" fill="${C.glow("#ffe9a8")}"/><path d="M70 250 L70 170 M56 170 L84 170 L78 146 L62 146 Z" stroke="#6b4423" stroke-width="4" fill="#ffe0a3" stroke-linejoin="round"/>`;
  b += T.tv(320, 136, 104);
  b += `<rect x="276" y="150" width="88" height="50" fill="#4caf50"/><path d="M320 150 v50 M276 175 h88" stroke="#ffffff" stroke-width="1.6"/><circle cx="320" cy="175" r="9" fill="none" stroke="#ffffff" stroke-width="1.6"/><circle cx="300" cy="166" r="3" fill="#ffffff"/>`;
  const ac = T.armchair(176, 200, "#7d5ba6", 1.05);
  b += ac.back;
  b += person({ ...BASIM, ...basimHome(), pose: "sitFront", x: 176, y: 200, s: 1.05, look: 1, mouth: "grin", eyes: "open",
    armR: [[16, -40], [30, -26], [38, -36]], armL: [[-16, -40], [-24, -18], [-12, -8]], held: remote(43, -40, 50) });
  b += ac.front;
  return b;
});

pic("basim-12", "Basim isst um halb neun zu Abend.", () => {
  let b = T.room(W, H, { wall: "#f6e3c6", floorY: 250, floor: "tiles", floorColor: "#d9c3a3" });
  b += `<rect width="${W}" height="${H}" fill="#1d2b53" opacity=".12"/>`;
  b += T.windowView(290, 40, 80, 80, { sky: "night", curtains: "#c0703c" });
  b += T.wallClock(60, 58, 28, 8, 30);
  b += `<path d="M200 0 L200 40" stroke="#5d4037" stroke-width="2"/><path d="M178 58 L222 58 L212 40 L188 40 Z" fill="#f4b400"/><circle cx="200" cy="110" r="90" fill="${C.glow("#fff1b8")}"/>`;
  b += person({ ...BASIM, ...basimHome(), pose: "bust", x: 200, y: 212, s: 1.16, eyes: "happy", mouth: "chew",
    armR: [[16, -40], [28, -20], [12, -44]], armL: [[-16, -40], [-28, -14], [-22, 0]], held: T.spoon(14, -46, 150) });
  b += T.table(200, 214, 280, 86, { cloth: C.checks("#fff8e1", "#8bc34a", 16) });
  b += `<path d="M168 206 L232 206 C230 222 216 228 200 228 C184 228 170 222 168 206 Z" fill="#ffffff"/><ellipse cx="200" cy="206" rx="32" ry="6" fill="#e59866"/>` + T.steam(200, 198, 0.8) + T.plate(270, 212, "bread", 1) + T.glass(120, 210, "#e3f2fd", 1.1);
  return b;
});

pic("basim-13", "Basim schläft um elf Uhr nachts.", () => {
  let b = T.room(W, H, { wall: "#c9d3ec", floorY: 242, floorColor: "#8d7a6a" });
  b += `<rect width="${W}" height="${H}" fill="#1d2b53" opacity=".28"/>`;
  b += T.windowView(268, 36, 90, 96, { sky: "night", curtains: "#3f5a96" });
  b += T.wallClock(64, 60, 30, 11, 0);
  b += T.nightstand(6, 192, { lamp: true, clock: false });
  const bd = T.bed(100, 196, 244, { blanket: "#5b6fa6", blanketPattern: C.dots("#5b6fa6", "#8ea1d4", 14, 2) });
  b += bd.back;
  b += sleeper({ ...BASIM, x: 128, y: 178, s: 1.05, angle: -18 });
  b += `<path d="M112 206 C126 186 220 180 300 186 C324 188 338 194 342 206 L342 234 L112 234 Z" fill="${C.dots("#5b6fa6", "#8ea1d4", 14, 2)}"/><path d="M112 206 C126 186 220 180 300 186 C324 188 338 194 342 206 L342 212 C300 200 200 198 112 216 Z" fill="#e8eaf6"/>`;
  b += zzz(150, 128, 1, "#e3ecff");
  b += `<g fill="#3f6fb0"><ellipse cx="218" cy="274" rx="11" ry="4.6"/><ellipse cx="242" cy="278" rx="11" ry="4.6"/></g>`;
  return b;
});

// ── تدريب (١): what is Ali doing now? 9 pictures ───────────────────────────
pic("ali-01", "Ali trinkt Kaffee.", () => {
  let b = T.room(W, H, { wall: "#fcefd9", floorY: 244 });
  b += T.windowView(270, 40, 90, 90, { sky: "noon", curtains: "#5dade2" });
  const ch = T.chair(150, 196, "#a5713f", 1);
  b += ch.back;
  b += person({ ...ALI, ...aliWork(), pose: "sit", x: 150, y: 196, s: 1.15, eyes: "happy", mouth: "sip", ...A.drinkR, held: T.mug(18, -50, "#ffffff", 1) });
  b += ch.front;
  b += `<ellipse cx="262" cy="214" rx="44" ry="9" fill="#a5713f"/><rect x="258" y="216" width="8" height="46" fill="#8a5d30"/><ellipse cx="262" cy="262" rx="22" ry="5" fill="#8a5d30"/>` + T.mug(250, 208, "#e57373", 0.9, false) + T.plate(276, 212, "bread", 0.7);
  return b;
});

pic("ali-02", "Ali liest die Zeitung.", () => {
  let b = T.room(W, H, { wall: "#e4eef6", floorY: 238, floorColor: "#b98a5e" });
  b += T.framePic(260, 46, 80, 56) + T.plant(360, 238, 0.9);
  const ac = T.armchair(190, 198, "#3d8b7d", 1.15);
  b += ac.back;
  b += person({ ...ALI, ...aliPJ(), pose: "sitFront", x: 190, y: 198, s: 1.15, eyes: "down", lookY: 1.2, mouth: "flat", brows: "focus",
    ...A.holdFront, held: T.newspaper(0, -16, 64, 44, 2) });
  b += ac.front;
  b += `<rect x="40" y="200" width="56" height="8" rx="3" fill="#8d5a2b"/><rect x="64" y="208" width="8" height="40" fill="#8d5a2b"/>` + T.mug(68, 200, "#ffffff", 0.9);
  return b;
});

pic("ali-03", "Ali wacht auf und reibt sich die Augen.", () => {
  let b = T.room(W, H, { wall: "#fdebd3", floorY: 244, floorColor: "#c79c70" });
  b += T.windowView(40, 40, 86, 90, { sky: "dawn", curtains: "#f5b041" });
  const bd = T.bed(150, 180, 230, { blanketPattern: C.dots("#e59866", "#f6c7a2") });
  b += bd.back + bd.front;
  b += person({ ...ALI, ...aliPJ(), pose: "sitFront", x: 216, y: 190, s: 1.1, eyes: "closed", mouth: "yawn", hair: "curly",
    armR: [[16, -40], [26, -26], [8, -66]], armL: [[-16, -40], [-30, -56], [-24, -80]], rHand: "fist" });
  b += T.nightstand(330, 194, { lamp: false, clock: true }) + signal(386, 178, 0.8, "#e74c3c") + signal(326, 178, -0.8, "#e74c3c");
  b += `<g fill="#8d5a3b"><ellipse cx="196" cy="268" rx="11" ry="4.6"/><ellipse cx="226" cy="272" rx="11" ry="4.6"/></g>`;
  return b;
});

pic("ali-04", "Ali geht zur Arbeit.", () => {
  let b = T.street(W, H, 250, { sky: "day", seed: 7 });
  b += T.sunRays(340, 54, 16);
  b += person({ ...ALI, ...aliWork(), pose: "walk", x: 190, y: 292, s: 1.1, look: 1, mouth: "grin",
    armR: [[16, -40], [24, -18], [24, 2]], armL: [[-16, -40], [-28, -24], [-36, -6]], held: toolbox(24, 4) });
  b += `<g stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M110 200 h-26 M116 222 h-34 M108 244 h-22"/></g>`;
  return b;
});

pic("ali-05", "Ali wäscht sich das Gesicht.", () => {
  let b = `<rect width="${W}" height="${H}" fill="${C.tiles("#e8f5e9", "#c8e6c9", 24)}"/>`;
  b += `<rect x="30" y="60" width="54" height="8" rx="3" fill="#ffffff"/><rect x="40" y="36" width="12" height="24" rx="3" fill="#ffcc80"/><rect x="58" y="44" width="14" height="16" rx="3" fill="#90caf9"/>`;
  b += person({ ...ALI, ...aliPJ(), pose: "bust", x: 200, y: 222, s: 1.22, eyes: "closed", mouth: "o", brows: "up", ...A.faceWash, held: towelOnShoulder("#ffcc80") });
  b += drops([[176, 118], [228, 112, 3], [170, 140, 2], [232, 138], [214, 94, 2.2], [184, 96, 2]]);
  b += T.sink(200, 226, { mirror: false, water: true });
  b += `<rect x="0" y="282" width="${W}" height="18" fill="#a5d6a7"/>`;
  return b;
});

pic("ali-06", "Ali frühstückt: Bohnen (Ful), Brot und Tee.", () => {
  let b = T.room(W, H, { wall: "#fff3d6", floorY: 250, floor: "tiles", floorColor: "#e9dcc5" });
  b += T.windowView(290, 36, 84, 84, { sky: "noon", curtains: "#ff8a65" });
  b += T.sunRays(70, 60, 16);
  b += person({ ...ALI, ...aliPJ(), pose: "bust", x: 200, y: 212, s: 1.18, eyes: "happy", mouth: "chew", ...A.eatR,
    held: `<path d="M6 -60 L24 -54 L18 -44 Z" fill="#e0a052"/>` });
  b += T.table(200, 214, 300, 86, { cloth: C.checks("#ffffff", "#5dade2", 16) });
  b += `<path d="M132 204 L184 204 C182 218 170 222 158 222 C146 222 134 218 132 204 Z" fill="#8d6e63"/><ellipse cx="158" cy="204" rx="26" ry="5" fill="#a0522d"/><circle cx="152" cy="203" r="2" fill="#5aa469"/>` + T.plate(222, 212, "bread", 1.1) + T.teacup(270, 210, 1.1) + T.plate(108, 214, "salad", 0.8);
  return b;
});

pic("ali-07", "Ali isst zu Mittag.", () => {
  let b = T.room(W, H, { wall: "#f3ead8", floorY: 250, floor: "tiles" });
  b += T.windowView(40, 36, 96, 84, { sky: "noon", curtains: "#c39bd3" });
  b += T.wallClock(330, 58, 28, 2, 0);
  b += person({ ...ALI, ...aliWork(), pose: "bust", x: 208, y: 212, s: 1.18, eyes: "open", mouth: "chew", ...A.eatR, held: T.fork(18, -52, 160) });
  b += T.table(208, 214, 300, 86, { cloth: "#fbeee6" });
  b += T.plate(178, 208, "fish", 1.4) + T.plate(250, 210, "rice", 1.1) + T.glass(300, 208, "#e3f2fd", 1.1) + T.bowl(120, 206, "#f4d03f", 0.9);
  return b;
});

pic("ali-08", "Ali arbeitet: Er ist Tischler und sägt ein Brett.", () => {
  let b = T.room(W, H, { wall: "#efe0c8", floorY: 248, floor: "plain", floorColor: "#cbb594" });
  b += `<rect x="30" y="40" width="160" height="90" rx="4" fill="#a1887f"/>` + [[50, 60, "#ffb74d"], [90, 56, "#90a4ae"], [130, 62, "#e57373"], [166, 58, "#81c784"]].map(([x, y, c]) => `<rect x="${x - 3}" y="${y}" width="6" height="40" rx="2" fill="${c}"/><rect x="${x - 8}" y="${y - 6}" width="16" height="8" rx="2" fill="#546e7a"/>`).join("");
  b += `<rect x="290" y="70" width="20" height="170" fill="#d7a86e"/><rect x="316" y="90" width="20" height="150" fill="#c4925f"/><rect x="342" y="80" width="20" height="160" fill="#deb887"/>`;
  b += person({ ...ALI, ...aliWork(), top: { kind: "shirt", color: "#5d8ac0", apron: "#8d6e63" }, pose: "stand", x: 190, y: 286, s: 1.05, look: 1, lookY: 1, mouth: "flat", brows: "focus",
    armR: [[16, -40], [30, -22], [44, -16]], armL: [[-16, -40], [-20, -18], [-4, -4]] });
  b += `<rect x="150" y="206" width="200" height="12" rx="3" fill="#a5713f"/><rect x="160" y="218" width="10" height="64" fill="#8a5d30"/><rect x="330" y="218" width="10" height="64" fill="#8a5d30"/><rect x="170" y="196" width="150" height="10" fill="#deb887"/>`;
  b += `<g transform="rotate(-20 248 186)"><path d="M232 178 L280 178 L276 194 L236 194 Z" fill="#cfd8dc"/><path d="M236 194 l3 4 l3 -4 l3 4 l3 -4 l3 4 l3 -4 l3 4 l3 -4 l3 4 l3 -4 l3 4 l3 -4" stroke="#90a4ae" stroke-width="1.2" fill="none"/><rect x="216" y="176" width="20" height="14" rx="4" fill="#c0392b"/></g>`;
  b += `<g fill="#e8c890">${[[262, 236], [272, 244], [284, 238], [256, 250], [300, 252]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="1.6"/>`).join("")}</g>`;
  return b;
});

pic("ali-09", "Ali steigt in den Bus.", () => {
  let b = T.street(W, H, 262, { sky: "day", seed: 9 });
  b += T.bus(240, 282, "#f4b400", 1);
  b += `<rect x="30" y="140" width="5" height="122" fill="#607d8b"/><rect x="14" y="126" width="38" height="24" rx="4" fill="#2e86c1"/><rect x="22" y="132" width="22" height="12" rx="2" fill="#ffffff"/>`;
  b += person({ ...ALI, ...aliWork(), pose: "walk", legPts: [[[-7, -2], [-12, 38], [-16, 76]], [[7, -2], [20, 26], [22, 58]]], x: 98, y: 292, s: 0.86, look: 1, mouth: "smile",
    armR: [[16, -40], [26, -56], [24, -78]], armL: [[-16, -40], [-22, -18], [-22, 2]] });
  return b;
});

// ── تدريب (٢): a sentence under each picture, 8 pictures ───────────────────
const LAYLA = { kind: "woman", skin: "fair", hair: null };
pic("t2-1", "Eine Frau trinkt Tee im Sessel.", () => {
  let b = T.room(W, H, { wall: "#f5e6ef", floorY: 238, floorColor: "#b98a5e" });
  b += T.windowView(276, 40, 84, 84, { sky: "day", curtains: "#c39bd3" });
  const ac = T.armchair(176, 198, "#e8a0a8", 1.15);
  b += ac.back;
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.bun("#7a4a2a"), pose: "sitFront", x: 176, y: 198, s: 1.15, top: { kind: "sweater", color: "#f6efe3" }, outer: { color: "#7fb3a3" }, legs: { kind: "jeans", color: "#4a6fa5" }, shoes: "slippers", shoeColor: "#e8a0a8",
    eyes: "happy", mouth: "sip", ...A.drinkR, held: T.teacup(16, -50, 1.1) });
  b += ac.front;
  b += `<rect x="290" y="198" width="60" height="8" rx="3" fill="#8d5a2b"/><rect x="316" y="206" width="8" height="42" fill="#8d5a2b"/>` + T.teapot(320, 198, "#e57373") + T.steam(300, 186, 0.6, "#cfd8dc");
  return b;
});

pic("t2-2", "Eine Frau liest um neun Uhr ein Buch.", () => {
  let b = T.room(W, H, { wall: "#e7f0e3", floorY: 238, floorColor: "#c49a72" });
  b += T.wallClock(330, 58, 28, 9, 0);
  b += `<circle cx="70" cy="176" r="64" fill="${C.glow("#fff1b8")}"/><path d="M70 238 L70 150 M54 150 L86 150 L80 124 L60 124 Z" stroke="#6b4423" stroke-width="4" fill="#ffe0a3" stroke-linejoin="round"/>`;
  const ac = T.armchair(200, 198, "#5b8fcb", 1.15);
  b += ac.back;
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.shoulder("#3a2316"), glasses: true, pose: "sitFront", x: 200, y: 198, s: 1.15, top: { kind: "blouse", color: "#f5b041" }, legs: { kind: "trousers", color: "#6d4c41" }, shoes: "slippers", shoeColor: "#5b8fcb",
    eyes: "down", lookY: 1.2, mouth: "smile", ...A.holdFront, held: T.book(0, -12, 46, 30, "#2e86c1") });
  b += ac.front;
  return b;
});

pic("t2-3", "Ein Mann zieht sich an: Er zieht sein Jackett zurecht.", () => {
  let b = T.room(W, H, { wall: "#e9eef5", floorY: 246, floorColor: "#b38b64" });
  b += T.wardrobe(270, 90, 100, 156, "#a1887f") + `<rect x="324" y="98" width="40" height="140" fill="#6d4c41" opacity=".35"/><path d="M332 106 L360 106 L356 156 L336 156 Z" fill="#f5b7b1"/>`;
  b += person({ skin: "mid", hair: "short", hairColor: "#1b1b1b", facial: "stubble", pose: "stand", x: 170, y: 284, s: 1.2, top: { kind: "suit", color: "#34495e", tie: "#8e44ad", shirt: "#ffffff" }, legs: { kind: "trousers", color: "#2c3e50" },
    look: 1, mouth: "smile", ...A.lapels });
  b += sparkle(226, 120, 1.2, "#f4d03f") + sparkle(112, 150, 0.9, "#f4d03f");
  return b;
});

pic("t2-4", "Ein Mann sieht fern.", () => {
  let b = T.room(W, H, { wall: "#eadfce", floorY: 240, floorColor: "#9c7a58" });
  b += T.tv(318, 130, 108) + `<rect x="272" y="144" width="92" height="52" fill="#ff8a65"/><circle cx="300" cy="166" r="10" fill="#ffe082"/><rect x="316" y="160" width="36" height="24" rx="4" fill="#4fc3f7"/>`;
  const ac = T.armchair(160, 200, "#8d6e63", 1.1);
  b += ac.back;
  b += person({ skin: "light", hair: "buzz", hairColor: "#5d4037", pose: "sitFront", x: 160, y: 200, s: 1.1, top: { kind: "tshirt", color: "#c0392b" }, legs: { kind: "jeans", color: "#34495e" }, shoes: "slippers", shoeColor: "#6d4c41",
    look: 1, mouth: "grin", armR: [[16, -40], [30, -26], [38, -36]], armL: [[-16, -40], [-22, -18], [-10, -8]], held: remote(43, -40, 50) + T.bowl(-8, -6, "#f4d03f", 0.8) });
  b += ac.front;
  return b;
});

pic("t2-5", "Eine Mutter frühstückt mit ihrem kleinen Sohn.", () => {
  let b = T.room(W, H, { wall: "#fff1dc", floorY: 252, floor: "tiles", floorColor: "#eadbc4" });
  b += T.windowView(150, 30, 100, 80, { sky: "noon", curtains: "#f8c471" });
  b += person({ kind: "woman", skin: "mid", hair: WOMEN_HAIR.ponytail("#2b1b12"), pose: "bust", x: 130, y: 206, s: 1.16, top: { kind: "blouse", color: "#e74c3c" },
    eyes: "happy", mouth: "chew", look: 1, armR: [[16, -40], [26, -18], [12, -48]], armL: [[-16, -40], [-26, -16], [-18, 0]], held: `<rect x="4" y="-58" width="18" height="12" rx="3" fill="#e0a052" transform="rotate(-25 13 -52)"/>` });
  b += person({ kind: "boy", skin: "mid", hair: "short", hairColor: "#2b1b12", pose: "bust", x: 272, y: 214, s: 0.78, top: { kind: "tshirt", color: "#2ecc71" },
    eyes: "open", mouth: "grin", look: -1, armR: [[14, -40], [22, -18], [8, -26]], armL: [[-14, -40], [-24, -18], [-14, -2]], held: T.glass(10, -26, "#ffffff", 1.3) });
  b += T.table(200, 214, 330, 86, { cloth: C.checks("#ffffff", "#f5b041", 16) });
  b += T.plate(140, 210, "eggs", 1.1) + T.plate(270, 212, "bread", 1) + T.teacup(190, 208, 1) + T.jug(222, 212, "#ffffff");
  return b;
});

pic("t2-6", "Ein Mann fährt Auto.", () => {
  let b = T.street(W, H, 236, { sky: "day", seed: 11 });
  b += T.cloud(90, 50, 0.9) + T.cloud(300, 40, 0.7);
  const cr = T.car(200, 276, "#16a085", 1);
  b += cr.back;
  b += person({ skin: "dark", hair: "short", hairColor: "#1b1b1b", facial: "beard", facialColor: "#1b1b1b", pose: "bust", x: cr.seat[0], y: cr.seat[1], s: 0.92, top: { kind: "tshirt", color: "#f39c12" }, look: 1, mouth: "smile", ...A.wheel });
  b += cr.front;
  b += `<g stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M34 222 h30 M20 240 h40 M44 258 h26"/></g>`;
  return b;
});

pic("t2-7", "Ein Mann schläft.", () => {
  let b = T.room(W, H, { wall: "#d6dcef", floorY: 242, floorColor: "#8d7a6a" });
  b += `<rect width="${W}" height="${H}" fill="#1d2b53" opacity=".22"/>`;
  b += T.windowView(40, 36, 80, 86, { sky: "night", curtains: "#7d6ba6" });
  const bd = T.bed(150, 196, 224, { blanket: "#e59866" });
  b += bd.back;
  b += sleeper({ skin: "mid", hair: "curly", hairColor: "#2b1b12", x: 178, y: 178, s: 1.05, angle: -18 });
  b += `<path d="M160 206 C176 186 250 180 320 186 C344 188 356 194 360 206 L360 234 L160 234 Z" fill="#e59866"/><path d="M160 206 C176 186 250 180 320 186 C344 188 356 194 360 206 L360 212 C320 200 240 198 160 216 Z" fill="#fdebd0"/>`;
  b += zzz(204, 128, 1, "#e3ecff");
  b += `<g fill="#6d4c41"><ellipse cx="236" cy="274" rx="11" ry="4.6"/><ellipse cx="262" cy="278" rx="11" ry="4.6"/></g>`;
  return b;
});

pic("t2-8", "Ein Mann isst zu Mittag.", () => {
  let b = T.room(W, H, { wall: "#f3e9dc", floorY: 250, floor: "tiles" });
  b += T.wallClock(330, 58, 28, 1, 30);
  b += `<path d="M50 40 L50 250" stroke="#d5c4ad" stroke-width="0"/>` + T.windowView(40, 36, 90, 84, { sky: "noon", curtains: "#a3c4bc" });
  b += person({ skin: "light", hair: "bald", hairColor: "#6d4c41", facial: "mustache", facialColor: "#6d4c41", glasses: true, pose: "bust", x: 208, y: 212, s: 1.16, top: { kind: "shirt", color: "#f5cba7" },
    eyes: "happy", mouth: "chew", ...A.eatR, held: T.fork(18, -52, 160) });
  b += T.table(208, 214, 300, 86, { cloth: "#ffffff" });
  b += T.plate(176, 208, "rice", 1.4) + T.plate(246, 210, "fish", 1.1) + T.jug(296, 212, "#f39c12") + T.glass(126, 210, "#f39c12", 1);
  return b;
});

// ── تدريب (٣): reading, drinking, breakfast ────────────────────────────────
pic("t3-read", "Jemand liest im Bett ein Buch.", () => {
  let b = T.room(W, H, { wall: "#efe6f6", floorY: 244, floorColor: "#a98a6a" });
  b += `<circle cx="300" cy="150" r="90" fill="${C.glow("#fff1b8")}"/>` + T.nightstand(320, 194, { lamp: true });
  const bd = T.bed(80, 196, 230, { blanketPattern: C.dots("#9b59b6", "#c39bd3") });
  b += bd.back;
  b += person({ skin: "light", hair: "side", hairColor: "#4e342e", pose: "bust", x: 132, y: 214, s: 1.12, top: { kind: "pyjama", color: "#e67e22", fill: stripes("#e67e22", "#f5b041") }, eyes: "down", lookY: 1.2, mouth: "smile",
    ...A.holdFront, held: T.book(0, -14, 48, 32, "#16a085") });
  b += bd.front;
  return b;
});
pic("t3-drink", "Jemand trinkt etwas: Kaffee, Tee, Milch oder Saft.", () => {
  let b = T.room(W, H, { wall: "#fbeedc", floorY: 244 });
  b += T.windowView(276, 40, 84, 84, { sky: "day", curtains: "#f8c471" });
  const ch = T.chair(150, 196, "#8d5a2b", 1);
  b += ch.back;
  b += person({ skin: "mid", hair: "short", hairColor: "#1b1b1b", pose: "sit", x: 150, y: 196, s: 1.15, top: { kind: "shirt", color: "#aed6f1" }, legs: { kind: "trousers", color: "#5d4037" }, shoes: "formal",
    eyes: "happy", mouth: "sip", ...A.drinkR, held: T.mug(18, -50, "#ffffff", 1) });
  b += ch.front;
  b += `<ellipse cx="262" cy="214" rx="44" ry="9" fill="#8d5a2b"/><rect x="258" y="216" width="8" height="46" fill="#6b4423"/>` + T.glass(244, 210, "#ffffff", 1) + T.glass(262, 210, "#f39c12", 1) + T.mug(282, 210, "#e74c3c", 0.8, false);
  return b;
});
pic("t3-breakfast", "Jemand frühstückt am Morgen.", () => {
  let b = T.room(W, H, { wall: "#fff6dd", floorY: 250, floor: "tiles" });
  b += T.windowView(40, 30, 110, 90, { sky: "dawn", curtains: "#f5b041" });
  b += person({ skin: "light", hair: "short", hairColor: "#6d4c41", pose: "bust", x: 220, y: 212, s: 1.16, top: { kind: "sweater", color: "#5dade2" }, eyes: "happy", mouth: "chew", ...A.eatR, held: `<rect x="6" y="-58" width="16" height="11" rx="3" fill="#e0a052" transform="rotate(-25 14 -52)"/>` });
  b += T.table(212, 214, 300, 86, { cloth: C.checks("#ffffff", "#82e0aa", 16) });
  b += T.plate(160, 210, "eggs", 1.2) + T.plate(230, 212, "bread", 1) + T.teacup(276, 210, 1.1) + T.glass(306, 208, "#ffffff", 1.1) + T.bowl(118, 206, "#e74c3c", 0.8);
  return b;
});

// ── تدريب (٤): Safaa, the teacher ──────────────────────────────────────────
pic("safaa", "Safaa ist Lehrerin: Sie zeigt den Schülern eine Karte an der Tafel.", () => {
  let b = T.room(W, H, { wall: "#f4ecd8", floorY: 262, floor: "plain", floorColor: "#c9b79a" });
  b += T.blackboard(20, 30, 230, 140, "map");
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.shoulder("#9c6b3f"), glasses: true, pose: "stand", x: 296, y: 286, s: 1.12, top: { kind: "blouse", color: "#f8f9f9" }, legs: { kind: "skirt", color: "#5b6fa6" }, shoes: "heels",
    look: -1, mouth: "open", brows: "up", armL: [[-15, -40], [-38, -48], [-62, -58]], lHand: "point" });
  b += backHead(80, 236, 1.6, "#3b2a20") + backHead(178, 244, 1.5, "#6d4c41", "#f3c9a5");
  return b;
});

// ── تدريب (٧): what is everyone doing in the house? 8 pictures ─────────────
pic("house-magdy", "Magdy duscht.", () => {
  let b = `<rect width="${W}" height="${H}" fill="${C.tiles("#eaf6fb", "#cde7f2", 26)}"/>`;
  b += T.shower(150, 20, 150, 250);
  b += person({ skin: "light", hair: "short", hairColor: "#3b2a20", pose: "bust", x: 222, y: 170, s: 1.05, top: { kind: "tshirt", color: "#f3c9a5" }, eyes: "closed", mouth: "grin",
    armR: [[16, -40], [26, -58], [14, -80]], armL: [[-16, -40], [-28, -50], [-22, -74]], held: `<g fill="#ffffff">${[[12, -88, 5], [20, -84, 4], [4, -90, 4], [-20, -82, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>` });
  b += T.showerCurtain(140, 120, 170, 160, "#e57373");
  b += `<rect x="20" y="170" width="70" height="8" rx="3" fill="#ffffff"/><path d="M30 178 L30 270 M80 178 L80 270" stroke="#bdbdbd" stroke-width="4"/><rect x="26" y="130" width="56" height="40" rx="4" fill="#5dade2"/><rect x="26" y="162" width="56" height="6" fill="#2e86c1"/>`;
  b += `<g fill="#ffffff" opacity=".9">${[[250, 60, 6], [266, 50, 4], [240, 44, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`;
  b += nameTag(340, 36, "مَجْدِي");
  return b;
});

pic("house-samira", "Samira kocht in der Küche.", () => {
  let b = T.room(W, H, { wall: "#e9f5ee", floorY: 256, floor: "checker" });
  b += T.cabinets(140, 40, 200, 50, "#a5d6c4") + T.fridge(320, 104, 152);
  b += person({ kind: "woman", skin: "mid", hijab: { color: "#e67e22", style: "tied" }, pose: "stand", x: 168, y: 292, s: 1.12, top: { kind: "dress", color: "#5b6fa6", apron: "#ffffff" }, shoes: "slippers", shoeColor: "#6d4c41",
    look: 1, lookY: 1, mouth: "smile", armR: [[15.6, -40], [32, -26], [52, -40]], armL: [[-15.6, -40], [-22, -18], [-12, -4]] });
  b += T.stove(200, 172, { pot: true, kettle: true });
  b += `<path d="M216 158 L244 120" stroke="#8d5a2b" stroke-width="4" stroke-linecap="round"/>`;
  b += nameTag(60, 36, "سَمِيرَة");
  return b;
});

pic("house-uday", "Uday schläft.", () => {
  let b = T.room(W, H, { wall: "#dfe6f5", floorY: 242, floorColor: "#9c8570" });
  b += `<rect width="${W}" height="${H}" fill="#1d2b53" opacity=".14"/>`;
  b += T.framePic(250, 50, 70, 50) + T.nightstand(330, 192, { lamp: false, clock: true });
  const bd = T.bed(80, 196, 230, { blanket: "#7fb3d5" });
  b += bd.back;
  b += sleeper({ skin: "fair", hair: "messy", hairColor: "#8d5a3b", x: 108, y: 178, s: 1.05, angle: -18 });
  b += `<path d="M92 206 C106 186 180 180 260 186 C284 188 300 194 304 206 L304 234 L92 234 Z" fill="#7fb3d5"/><path d="M92 206 C106 186 180 180 260 186 C284 188 300 194 304 206 L304 212 C260 200 180 198 92 216 Z" fill="#eaf2f8"/>`;
  b += zzz(130, 132, 1, "#5b7db1");
  b += nameTag(60, 36, "عُدَيّ");
  return b;
});

pic("house-ziyad", "Ziyad frühstückt.", () => {
  let b = T.room(W, H, { wall: "#fff3dd", floorY: 250, floor: "tiles" });
  b += T.windowView(276, 36, 90, 84, { sky: "noon", curtains: "#82e0aa" });
  b += person({ skin: "tan", hair: "side", hairColor: "#1b1b1b", pose: "bust", x: 196, y: 212, s: 1.16, top: { kind: "pyjama", color: "#8e44ad", fill: stripes("#8e44ad", "#c39bd3") }, eyes: "happy", mouth: "chew", ...A.eatR,
    held: `<rect x="6" y="-58" width="16" height="11" rx="3" fill="#e0a052" transform="rotate(-25 14 -52)"/>` });
  b += T.table(200, 214, 300, 86, { cloth: C.checks("#ffffff", "#f1948a", 16) });
  b += T.plate(150, 210, "eggs", 1.1) + T.jug(214, 212, "#ffffff") + T.teacup(252, 210, 1) + T.bowl(290, 206, "#5dade2", 0.9);
  b += nameTag(60, 36, "زِيَاد");
  return b;
});

pic("house-hani", "Hani sieht fern.", () => {
  let b = T.room(W, H, { wall: "#f2e8da", floorY: 240, floorColor: "#a9805a" });
  b += T.tv(334, 136, 96) + `<rect x="294" y="148" width="80" height="46" fill="#4caf50"/><circle cx="334" cy="171" r="8" fill="none" stroke="#ffffff" stroke-width="1.6"/><path d="M334 148 v46" stroke="#ffffff" stroke-width="1.6"/>`;
  const sf = T.sofa(150, 202, 190, "#5b8fcb");
  b += sf.back;
  b += person({ skin: "light", hair: "curly", hairColor: "#4e342e", pose: "sitFront", x: 150, y: 202, s: 1.08, top: { kind: "tshirt", color: "#f4d03f" }, legs: { kind: "trousers", color: "#5d6d7e" }, shoes: "slippers",
    look: 1, mouth: "grin", armR: [[16, -40], [30, -24], [24, -10]], armL: [[-16, -40], [-34, -56], [-20, -66]] });
  b += sf.front;
  b += nameTag(60, 36, "هَانِي");
  return b;
});

pic("house-majida", "Majida zieht sich an.", () => {
  let b = T.room(W, H, { wall: "#f6e6ee", floorY: 246, floorColor: "#bf9369" });
  b += T.wardrobe(20, 90, 100, 156, "#d7b899") + `<rect x="74" y="98" width="40" height="140" fill="#8d6e63" opacity=".3"/><path d="M82 106 L108 106 L104 160 L86 160 Z" fill="#a9cce3"/>`;
  b += `<rect x="290" y="186" width="96" height="60" rx="8" fill="#f5cba7"/><rect x="290" y="170" width="96" height="22" rx="8" fill="#ffffff"/>`;
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.ponytail("#c47c3c"), pose: "stand", x: 206, y: 286, s: 1.15, top: { kind: "blouse", color: "#ffffff" }, outer: { color: "#e74c3c" }, legs: { kind: "jeans", color: "#3f5f8f" },
    look: -1, mouth: "smile", ...A.lapels });
  b += nameTag(340, 36, "مَاجِدَة");
  return b;
});

pic("house-mustafa", "Mustafa lernt am Schreibtisch.", () => {
  let b = T.room(W, H, { wall: "#e8eff5", floorY: 250, floor: "plain", floorColor: "#b0a08a" });
  b += `<rect x="290" y="50" width="90" height="120" fill="#a1887f"/>` + [64, 100, 136].map((y, i) => `<rect x="294" y="${y + 24}" width="82" height="4" fill="#6d4c41"/>` + [0, 1, 2, 3, 4].map((k) => `<rect x="${298 + k * 15}" y="${y - 4 + (k % 2) * 4}" width="11" height="${28 - (k % 2) * 4}" fill="${["#e74c3c", "#3498db", "#f1c40f", "#2ecc71", "#9b59b6"][(k + i) % 5]}"/>`).join("")).join("");
  b += person({ skin: "mid", hair: "side", hairColor: "#1b1b1b", glasses: true, pose: "bust", x: 168, y: 206, s: 1.14, top: { kind: "sweater", color: "#16a085" }, eyes: "down", lookY: 1.4, brows: "focus", mouth: "flat",
    ...A.holdFront, held: T.book(0, -10, 50, 32, "#e67e22") });
  b += T.officeDesk(176, 208, 250, { computer: false, phone: false, papers: true, lamp: true });
  b += C.g("", T.bookClosed(250, 206, 40, 8, "#c0392b") + T.bookClosed(254, 198, 34, 8, "#2980b9") + T.bookClosed(248, 190, 38, 8, "#27ae60"));
  b += nameTag(60, 36, "مُصْطَفَى");
  return b;
});

pic("house-jihad", "Jihad fährt mit dem Auto aus der Garage.", () => {
  let b = `<rect width="${W}" height="${H}" fill="${C.vgrad("#9fd3f5", "#e6f6fd")}"/>`;
  b += `<rect x="0" y="60" width="250" height="200" fill="#e8c49b"/><path d="M-10 64 L125 20 L260 64 Z" fill="#a04030"/><rect x="40" y="110" width="180" height="150" fill="#455a64"/><rect x="40" y="96" width="180" height="16" fill="#90a4ae"/>${[0, 1, 2].map((i) => `<rect x="40" y="${98 + i * 5}" width="180" height="2" fill="#78909c"/>`).join("")}`;
  b += `<rect y="256" width="${W}" height="44" fill="#9e9e9e"/><rect y="252" width="${W}" height="6" fill="#bdbdbd"/>`;
  const cr = T.car(220, 288, "#f39c12", 1);
  b += cr.back;
  b += person({ skin: "light", hair: "short", hairColor: "#1b1b1b", pose: "bust", x: cr.seat[0], y: cr.seat[1], s: 0.92, top: { kind: "polo", color: "#2e86c1" }, look: 1, mouth: "grin", ...A.wheel });
  b += cr.front;
  b += nameTag(340, 36, "جِهَاد");
  return b;
});

// ── تدريب (٨): the three jobs, one wide picture with three panels ───────────
pic("texts", "Bild 1: ein Lehrer an der Tafel. Bild 2: eine Sekretärin am Schreibtisch. Bild 3: eine Ärztin untersucht einen Jungen.", () => {
  const panel = (x, inner) => `<g transform="translate(${x} 0)"><rect x="6" y="6" width="388" height="288" rx="18" fill="#ffffff"/>${C.g("", `<g clip-path="${C.clip(`<rect x="6" y="6" width="388" height="288" rx="18"/>`)}">${inner}</g>`)}<rect x="6" y="6" width="388" height="288" rx="18" fill="none" stroke="#d5c4a1" stroke-width="3"/></g>`;
  // 1 (right): the teacher Mustafa
  let p1 = T.room(400, 300, { wall: "#f4ecd8", floorY: 262, floor: "plain", floorColor: "#c9b79a" }) + T.blackboard(30, 40, 200, 120, "math");
  p1 += person({ skin: "mid", hair: "side", hairColor: "#1b1b1b", facial: "mustache", glasses: true, pose: "stand", x: 290, y: 286, s: 1.1, top: { kind: "suit", color: "#8d6e63", tie: "#2e86c1" }, legs: { kind: "trousers", color: "#5d4037" },
    look: -1, mouth: "open", armL: [[-17, -40], [-38, -46], [-60, -54]], lHand: "point" });
  p1 += backHead(70, 240, 1.5, "#3b2a20") + backHead(160, 248, 1.4, "#6d4c41", "#f3c9a5");
  // 2 (middle): the secretary Nada
  let p2 = T.room(400, 300, { wall: "#eaf0f6", floorY: 256, floor: "plain", floorColor: "#b7c3cc" }) + T.windowView(260, 40, 96, 80, { sky: "day", city: true, frame: "#d5dde3" });
  p2 += T.officeChairBack(170, 196);
  p2 += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.long("#5d4037"), pose: "bust", x: 170, y: 202, s: 1.1, top: { kind: "blouse", color: "#d98880" }, look: 1, mouth: "open",
    armL: [[-15.6, -40], [-26, -26], [-12, -60]], armR: [[15.6, -40], [26, -18], [36, -4]], held: `<path d="M-14 -72 C-22 -66 -22 -52 -14 -46" stroke="#263238" stroke-width="6" fill="none" stroke-linecap="round"/>` });
  p2 += T.officeDesk(200, 204, 300, { computer: true, phone: false, papers: true, facing: 1 });
  p2 += `<rect x="70" y="188" width="34" height="16" rx="4" fill="#263238"/><path d="M76 204 l0 -2" stroke="#000"/>`;
  // 3 (left): the doctor Rajia and a boy
  let p3 = T.room(400, 300, { wall: "#e8f6f3", floorY: 256, floor: "tiles", floorColor: "#dfe9e6" }) + `<rect x="300" y="50" width="70" height="90" rx="4" fill="#ffffff" stroke="#b2dfdb" stroke-width="3"/><path d="M335 70 v40 M315 90 h40" stroke="#e74c3c" stroke-width="10"/>`;
  p3 += `<rect x="160" y="226" width="60" height="10" rx="4" fill="#90a4ae"/><rect x="186" y="236" width="8" height="30" fill="#78909c"/>`;
  p3 += person({ kind: "woman", skin: "mid", hair: WOMEN_HAIR.bun("#2b1b12"), pose: "sitFront", x: 190, y: 228, s: 1.05, top: { kind: "labcoat", color: "#f8fafb", shirt: "#aed6f1" }, legs: { kind: "trousers", color: "#5d6d7e" }, shoes: "formal",
    look: 1, mouth: "smile", armR: [[15.6, -40], [32, -34], [48, -38]], armL: [[-15.6, -40], [-22, -18], [-10, -6]],
    held: `<path d="M-6 -52 C-10 -40 -4 -30 4 -30 C12 -30 14 -40 10 -50" stroke="#37474f" stroke-width="2.4" fill="none"/><path d="M4 -30 C10 -20 30 -30 46 -38" stroke="#37474f" stroke-width="2.4" fill="none"/><circle cx="48" cy="-38" r="4" fill="#90a4ae"/>` });
  p3 += person({ kind: "boy", skin: "light", hair: "messy", hairColor: "#6d4c41", pose: "stand", x: 286, y: 284, s: 0.78, top: { kind: "tshirt", color: "#f4d03f" }, legs: { kind: "shorts", color: "#2e86c1" }, look: -1, mouth: "o", brows: "up" });
  let b = `<rect width="1200" height="300" fill="#f7f1e3"/>` + panel(800, p1) + panel(400, p2) + panel(0, p3);
  b += T.numberBadge(1162, 36, "١") + T.numberBadge(762, 36, "٢") + T.numberBadge(362, 36, "٣");
  return b;
}, [1200, 300]);

// ── build ──────────────────────────────────────────────────────────────────
if (require.main === module) {
  const filter = process.argv[2];
  const out = [];
  for (const p of PICS) {
    if (filter && !p.name.includes(filter)) continue;
    C.begin();
    const body = p.draw();
    const [w, h] = p.size || [W, H];
    out.push(C.save(ROOT, `${DIR}/${p.name}.svg`, C.svg(w, h, p.alt, body, p.view || VIEW[p.name])));
  }
  console.log(out.length + " pictures");
}
module.exports = { PICS, DIR };
