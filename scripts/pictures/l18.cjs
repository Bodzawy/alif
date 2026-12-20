// Lesson 18 «الْإِجَازَةُ الْأُسْبُوعِيَّةُ» (book pp. 258–263): the pictures.
// node scripts/pictures/l18.cjs [name-filter]
const path = require("path");
const C = require("./lib/core.cjs");
const P = require("./lib/people.cjs");
const T = require("./lib/props.cjs");

const ROOT = path.join(__dirname, "..", "..");
const DIR = "images/a1/unit-9/ijaza";
const W = 400, H = 300;
const { person, WOMEN_HAIR, sleeper } = P;
const { stripes, tone, f1 } = C;

// ── small things ───────────────────────────────────────────────────────────
const nameTag = (x, y, name, s = 1) => C.at(x, y, s, `<rect x="-44" y="-20" width="88" height="30" rx="15" fill="#ffffff" opacity=".94"/><rect x="-44" y="-20" width="88" height="30" rx="15" fill="none" stroke="#1f8a8a" stroke-width="2"/>` + C.arText(0, 3, 19, name, { weight: "bold", fill: "#14595c" }));
const pill = (x, y, text, c = "#1f8a8a", s = 1) => C.at(x, y, s, `<rect x="-46" y="-17" width="92" height="30" rx="15" fill="${c}"/>` + C.arText(0, 4, 17, text, { weight: "bold", fill: "#ffffff" }));
const cross = (x, y, r = 22) => `<path d="M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}" stroke="#ffffff" stroke-width="13" stroke-linecap="round"/><path d="M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}" stroke="#e53935" stroke-width="8" stroke-linecap="round"/>`;
const broom = (x, y, s = 1, a = -18) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><rect x="-2.6" y="-62" width="5.2" height="64" rx="2.4" fill="#a0522d"/><path d="M-15 0 L15 0 L22 26 L-22 26 Z" fill="#f4d03f"/><path d="M-13 5 L-18 24 M-6 5 L-8 24 M1 5 L1 24 M8 5 L10 24 M14 5 L18 23" stroke="#c9a227" stroke-width="1.6"/><rect x="-16" y="-5" width="32" height="8" rx="2" fill="#e74c3c"/></g>`;
const notebook = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-22" y="-28" width="44" height="56" rx="3" fill="#ffffff" stroke="#90a4ae" stroke-width="1.6"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M-14 ${-18 + i * 8} H15" stroke="#aed6f1" stroke-width="1.4"/>`).join("")}<path d="M-12 -18 h14 M-12 -10 h20 M-12 -2 h10" stroke="#5d6d7e" stroke-width="1.6"/><path d="M-22 -28 V28" stroke="#e74c3c" stroke-width="3"/><g transform="rotate(32 14 0)"><rect x="10" y="-30" width="7" height="42" rx="2" fill="#f39c12"/><path d="M10 12 L13.5 21 L17 12 Z" fill="#f5cba7"/><path d="M12.7 19 L13.5 21 L14.3 19 Z" fill="#333"/></g></g>`;
const racket = (x, y, s = 1, a = 0, c = "#e74c3c") => {
  const v = [-10, -5, 0, 5, 10].map((d) => { const k = 19 * Math.sqrt(1 - (d / 15) ** 2); return `<path d="M${d} ${f1(-14 - k)} V${f1(-14 + k)}"/>`; }).join("");
  const hz = [-12, -6, 0, 6, 12].map((d) => { const k = 15 * Math.sqrt(1 - (d / 19) ** 2); return `<path d="M${f1(-k)} ${-14 + d} H${f1(k)}"/>`; }).join("");
  return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><rect x="-2.6" y="6" width="5.2" height="30" rx="2.4" fill="#37474f"/><path d="M-2.6 8 L-7 1 M2.6 8 L7 1" stroke="${c}" stroke-width="3"/><ellipse cx="0" cy="-14" rx="15" ry="19" fill="#ffffff" fill-opacity=".35"/><g stroke="#b0bec5" stroke-width=".9">${v}${hz}</g><ellipse cx="0" cy="-14" rx="15" ry="19" fill="none" stroke="${c}" stroke-width="3.6"/></g>`;
};
const ball = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d4e157"/><path d="M${x - r * 0.8} ${y - r * 0.5} Q${x} ${y} ${x - r * 0.4} ${y + r * 0.9} M${x + r * 0.4} ${y - r * 0.9} Q${x} ${y} ${x + r * 0.8} ${y + r * 0.5}" stroke="#ffffff" stroke-width="${f1(r * 0.22)}" fill="none"/>`;
const radio = (x, y, s = 1, c = "#455a64") => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 -24 Q0 -38 22 -24" stroke="#90a4ae" stroke-width="3.4" fill="none"/><rect x="-34" y="-24" width="68" height="36" rx="7" fill="${c}"/><circle cx="-19" cy="-5" r="10.5" fill="#263238"/><circle cx="-19" cy="-5" r="4.2" fill="#78909c"/><circle cx="19" cy="-5" r="10.5" fill="#263238"/><circle cx="19" cy="-5" r="4.2" fill="#78909c"/><rect x="-6" y="-19" width="12" height="7" rx="1.5" fill="#80deea"/><circle cx="0" cy="3" r="2.2" fill="#ef5350"/></g>`;
const notes = (x, y, s = 1, c = "#8e44ad") => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><ellipse cx="0" cy="0" rx="5" ry="3.6" transform="rotate(-20)"/><rect x="3.4" y="-20" width="2" height="20"/><path d="M5.4 -20 q8 4 6 12" stroke="${c}" stroke-width="2" fill="none"/><ellipse cx="20" cy="-8" rx="5" ry="3.6" transform="rotate(-20 20 -8)"/><ellipse cx="34" cy="-12" rx="5" ry="3.6" transform="rotate(-20 34 -12)"/><rect x="23.4" y="-28" width="2" height="20"/><rect x="37.4" y="-32" width="2" height="20"/><path d="M23.4 -28 L39.4 -32 L39.4 -27 L23.4 -23 Z"/></g>`;
const cinema = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-54" y="-44" width="108" height="64" rx="4" fill="#263238"/><rect x="-46" y="-37" width="92" height="48" fill="#fff59d"/><path d="M-46 11 L-22 -12 L-4 4 L16 -18 L46 11 Z" fill="#81c784"/><circle cx="28" cy="-24" r="6" fill="#ffb74d"/><path d="M-60 -48 H60" stroke="#922b21" stroke-width="6" stroke-linecap="round"/><path d="M-60 -48 Q-52 -14 -62 22 L-48 22 Q-50 -14 -46 -45 Z" fill="#c0392b"/><path d="M60 -48 Q52 -14 62 22 L48 22 Q50 -14 46 -45 Z" fill="#c0392b"/><g fill="#4a235a">${[-40, -20, 0, 20, 40].map((cx) => `<path d="M${cx - 9} 40 Q${cx - 9} 26 ${cx} 26 Q${cx + 9} 26 ${cx + 9} 40 Z"/><circle cx="${cx}" cy="22" r="6.5"/>`).join("")}</g><g transform="translate(46 30)"><path d="M-8 -12 L8 -12 L6 10 L-6 10 Z" fill="#e74c3c"/><path d="M-4 -12 V10 M0 -12 V10 M4 -12 V10" stroke="#ffffff" stroke-width="1.6"/><g fill="#fff8e1"><circle cx="-5" cy="-14" r="4"/><circle cx="1" cy="-16" r="4.4"/><circle cx="6" cy="-13" r="3.6"/></g></g></g>`;
const dinner = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="8" rx="58" ry="14" fill="#f8f9f9"/>${T.plate(0, 4, "fish", 1.5)}${T.fork(-48, -2, 0)}<g transform="translate(48 -2)"><rect x="-1.4" y="-10" width="2.8" height="24" rx="1" fill="#b0bec5"/><path d="M-1.4 -10 Q4 -4 1.4 4" fill="#cfd8dc"/></g><g transform="translate(-30 -26)"><rect x="-3" y="-14" width="6" height="18" fill="#fdfefe"/><path d="M0 -14 q-4 -6 0 -12 q4 6 0 12" fill="#f39c12"/></g><g transform="translate(30 -24)">${T.glass(0, 0, "#e74c3c", 0.9)}</g></g>`;
const smallTv = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-44" y="-30" width="88" height="56" rx="6" fill="#263238"/><rect x="-38" y="-24" width="76" height="44" rx="2" fill="#ff8a65"/><circle cx="-18" cy="-6" r="9" fill="#ffe082"/><rect x="0" y="-12" width="30" height="22" rx="4" fill="#4fc3f7"/><path d="M-14 26 L-22 38 M14 26 L22 38" stroke="#37474f" stroke-width="4" stroke-linecap="round"/><path d="M-10 -30 L-22 -48 M10 -30 L22 -48" stroke="#90a4ae" stroke-width="2.4"/></g>`;
const bookIcon = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${T.book(0, 0, 56, 38, "#2e86c1")}</g>`;
const giftBox = (x, y, s = 1, c = "#e74c3c", r = "#f4d03f") => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="-12" width="28" height="22" rx="2" fill="${c}"/><rect x="-16" y="-17" width="32" height="7" rx="2" fill="${tone(c, -0.1)}"/><rect x="-2.5" y="-17" width="5" height="27" fill="${r}"/><path d="M0 -17 C-10 -28 -16 -20 -6 -17 M0 -17 C10 -28 16 -20 6 -17" stroke="${r}" stroke-width="3" fill="none"/></g>`;
const bucket = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 -22 Q0 -38 14 -22" stroke="#78909c" stroke-width="2" fill="none"/><path d="M-16 -22 L16 -22 L12 6 L-12 6 Z" fill="#5dade2"/><ellipse cx="0" cy="-22" rx="16" ry="4" fill="#d6eaf8"/><rect x="-15" y="-14" width="30" height="3" fill="#2e86c1"/></g>`;
const bubbles = (pts) => `<g fill="#ffffff" stroke="#bbdefb" stroke-width="1">${pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`;
const flowers = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 0 L8 0 L6 -16 L-6 -16 Z" fill="#5dade2"/><path d="M0 -16 L-8 -34 M0 -16 L0 -38 M0 -16 L8 -32" stroke="#27ae60" stroke-width="2"/>${[[-8, -36, "#e74c3c"], [0, -41, "#f4d03f"], [9, -34, "#ec7063"]].map(([cx, cy, c]) => `<circle cx="${cx}" cy="${cy}" r="4.6" fill="${c}"/><circle cx="${cx}" cy="${cy}" r="1.6" fill="#fff8e1"/>`).join("")}</g>`;
const phone = (x, y, a = 0) => `<rect x="${x - 3.4}" y="${y - 7}" width="6.8" height="14" rx="1.8" fill="#263238" transform="rotate(${a} ${x} ${y})"/>`;

/** A thought cloud with three small bubbles running down to tailTo. */
function thought(cx, cy, rx, ry, tailTo, { fill = "#ffffff", line = "#cfdbe3" } = {}) {
  const n = 16, rr = Math.min(rx, ry) * 0.3;
  const bumps = Array.from({ length: n }, (_, i) => { const t = (i / n) * 2 * Math.PI; return [cx + Math.cos(t) * rx * 0.88, cy + Math.sin(t) * ry * 0.86, rr * (i % 2 ? 0.9 : 1.08)]; });
  const [tx, ty] = tailTo;
  const sx = cx + (tx - cx) * 0.4, sy = cy + ry * 0.92;
  const tail = [[0.3, 15], [0.62, 10.5], [0.9, 7]].map(([t, r]) => [sx + (tx - sx) * t, sy + (ty - sy) * t, r]);
  const shape = (e) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx * 0.9 + e}" ry="${ry * 0.88 + e}"/>` + bumps.map(([x, y, r]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r + e)}"/>`).join("") + tail.map(([x, y, r]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r + e)}"/>`).join("");
  return `<g fill="${line}">${shape(4)}</g><g fill="${fill}">${shape(0)}</g>`;
}

/** A plain wall-and-floor room box (absolute coordinates), clipped. */
function roomBox(x0, y0, x1, y1, inner, { wall = "#fbeed6", floor = "#c49a72", floorH = 34, tiles = false } = {}) {
  const r = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}"/>`;
  const wallFill = tiles ? C.tiles(wall, tone(wall, -0.06), 22) : wall;
  return `<g clip-path="${C.clip(r)}"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="${wallFill}"/><rect x="${x0}" y="${y1 - floorH}" width="${x1 - x0}" height="${floorH}" fill="${floor}"/><rect x="${x0}" y="${y1 - floorH}" width="${x1 - x0}" height="3" fill="${tone(floor, -0.15)}"/>${inner}</g>`;
}

const PICS = [];
const pic = (name, alt, draw, size, view) => PICS.push({ name, alt, draw, size, view });
const VIEW = {};

// ── the people ─────────────────────────────────────────────────────────────
const HALA = { kind: "woman", skin: "light", hair: WOMEN_HAIR.long("#5a3825") };
const HUSAIN = { skin: "light", hair: "short", hairColor: "#2b1b12" };
const ALIYA = { kind: "woman", skin: "mid", hair: WOMEN_HAIR.shoulder("#1b1b1b"), glasses: true };
const ASMAA = { kind: "woman", skin: "fair", hair: WOMEN_HAIR.bun("#7a4a2a") };

// ── تقديم (٢): Hala and Husain think of their weekend ──────────────────────
pic("hala-husain", "Hala und Husain denken an ihr Wochenende. Hala: putzen, lesen, lernen, Tennis – am Samstag besucht sie ihre Eltern. Husain: nicht putzen, nicht lernen, sondern Kino und Musik – am Samstag Restaurant und Fernsehen.", () => {
  let b = `<rect width="1200" height="640" fill="${C.vgrad("#fdf2e3", "#fbe3c8")}"/><rect x="600" width="600" height="640" fill="${C.vgrad("#e8f3fb", "#cfe6f6")}"/>`;
  b += `<g opacity=".5">${[[80, 520, "#f5b041"], [140, 600, "#ec7063"], [460, 560, "#58d68d"], [520, 610, "#f4d03f"], [700, 560, "#5dade2"], [760, 610, "#af7ac5"], [1120, 540, "#48c9b0"], [1160, 610, "#f5b041"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`).join("")}</g>`;
  // Hala (left)
  b += thought(310, 226, 268, 190, [226, 452]);
  b += `<path d="M232 70 V396" stroke="#e5d3bd" stroke-width="3" stroke-dasharray="8 8"/>`;
  b += pill(412, 74, "الْجُمْعَةُ", "#e67e22") + pill(140, 74, "السَّبْتُ", "#8e44ad");
  b += broom(330, 160, 1.05) + bookIcon(476, 156, 1) + notebook(338, 300, 1.05) + racket(470, 310, 1.15, 24) + ball(502, 352, 7);
  b += `<path d="M96 300 L96 214 L150 166 L204 214 L204 300 Z" fill="#f5cba7"/><path d="M86 220 L150 158 L214 220" stroke="#c0392b" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="112" y="226" width="26" height="24" fill="#aed6f1" stroke="#ffffff" stroke-width="3"/><rect x="164" y="226" width="26" height="24" fill="#aed6f1" stroke="#ffffff" stroke-width="3"/>`;
  b += person({ skin: "light", hair: "bald", hairColor: "#bdbdbd", facial: "mustache", facialColor: "#e0e0e0", glasses: true, pose: "bust", x: 116, y: 376, s: 0.95, top: { kind: "shirt", color: "#a9cce3" }, eyes: "happy", mouth: "grin", shadow: false });
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.bun("#d5d8dc"), pose: "bust", x: 186, y: 376, s: 0.95, top: { kind: "blouse", color: "#d7bde2" }, eyes: "happy", mouth: "smile", shadow: false });
  b += `<path d="M150 120 c-6 -10 -20 -4 -12 8 l12 10 l12 -10 c8 -12 -6 -18 -12 -8 Z" fill="#e74c3c"/>`;
  // Husain (right)
  b += thought(890, 226, 268, 190, [978, 452], { line: "#c5d9e8" });
  b += `<path d="M774 70 V396" stroke="#c9dceb" stroke-width="3" stroke-dasharray="8 8"/>`;
  b += pill(990, 74, "الْجُمْعَةُ", "#e67e22") + pill(694, 74, "السَّبْتُ", "#8e44ad");
  b += broom(860, 166, 0.85) + cross(860, 160, 26) + notebook(960, 160, 0.9) + cross(960, 160, 26);
  b += cinema(870, 306, 0.95) + radio(1030, 300, 1.1) + notes(1004, 250, 1.1);
  b += dinner(694, 186, 1.25) + smallTv(694, 316, 0.95);
  // the two of them
  b += person({ ...HALA, pose: "bust", x: 214, y: 730, s: 2.95, top: { kind: "blouse", color: "#c0392b" }, look: 1, lookY: -1, eyes: "open", mouth: "smile", brows: "up",
    armR: [[15.6, -40], [30, -18], [10, -54]], rHand: "fist" });
  b += person({ ...HUSAIN, pose: "bust", x: 990, y: 730, s: 2.95, top: { kind: "shirt", color: "#2471a3" }, look: -1, lookY: -1, eyes: "open", mouth: "grin",
    armL: [[-17, -40], [-34, -56], [-14, -84]], lHand: "open" });
  b += nameTag(400, 596, "هَالَة", 1.4) + nameTag(804, 596, "حُسَيْن", 1.4);
  return b;
}, [1200, 640]);

// ── تدريب (٤): Saturday – Emad in bed, Fawwaz at the club ──────────────────
pic("emad-fawwaz", "Samstag: Emad sitzt noch im Bett, liest und hört Musik. Fawwaz steht auf dem Tennisplatz und ruft ihn an.", () => {
  const S = 2.14;
  // Emad (left), drawn in 300×300 and scaled
  let e = T.room(320, 300, { wall: "#f7ecd9", floorY: 246, floorColor: "#b38b64" });
  e += T.windowView(176, 34, 84, 92, { sky: "noon", curtains: "#a569bd" });
  e += T.wallClock(122, 48, 22, 11, 0) + T.framePic(14, 30, 58, 42);
  e += T.nightstand(4, 198, { lamp: false }) + radio(30, 186, 0.62) + notes(10, 150, 0.7);
  const bd = T.bed(84, 200, 210, { blanketPattern: C.dots("#a569bd", "#d2b4de") });
  e += bd.back;
  e += person({ skin: "mid", hair: "messy", hairColor: "#2b1b12", pose: "bust", x: 132, y: 216, s: 1.1, top: { kind: "pyjama", color: "#7d3c98", fill: stripes("#7d3c98", "#a569bd") }, look: 1, eyes: "happy", mouth: "grin",
    armL: [[-17, -40], [-26, -50], [-12, -64]], lHand: "fist", held: phone(-13, -70, -10), armR: [[17, -40], [28, -20], [26, -10]] });
  e += bd.front + T.book(178, 204, 40, 26, "#16a085", 10);
  e += `<g fill="#6d4c41"><ellipse cx="170" cy="278" rx="11" ry="4.6"/><ellipse cx="196" cy="282" rx="11" ry="4.6"/></g>`;
  // Fawwaz (right)
  let f = `<rect width="320" height="300" fill="${C.vgrad("#8ecdf4", "#e3f4fd")}"/>` + T.cloud(220, 40, 0.8) + T.cloud(80, 30, 0.6);
  f += `<rect y="96" width="320" height="70" fill="#5d8a5e"/><g stroke="#3e6b40" stroke-width="1.2" opacity=".7">${Array.from({ length: 22 }, (_, i) => `<path d="M${i * 16} 96 l16 70 M${i * 16 + 16} 96 l-16 70"/>`).join("")}</g><rect y="92" width="320" height="6" fill="#455a64"/>`;
  f += `<path d="M-20 300 L60 150 L320 150 L320 300 Z" fill="#c8693f"/><path d="M40 300 L96 162 L320 162" stroke="#ffffff" stroke-width="3" fill="none"/><path d="M150 300 L178 162" stroke="#ffffff" stroke-width="3"/>`;
  f += `<rect x="60" y="138" width="260" height="30" fill="${C.checks("#ffffff00", "#37474f", 5)}" opacity=".6"/><rect x="60" y="136" width="260" height="4" fill="#ffffff"/><rect x="58" y="136" width="5" height="34" fill="#37474f"/>`;
  f += ball(110, 262, 5) + ball(260, 280, 5);
  f += person({ skin: "light", hair: "short", hairColor: "#3b2a20", pose: "stand", x: 190, y: 284, s: 1.15, top: { kind: "polo", color: "#fdfefe" }, legs: { kind: "shorts", color: "#ecf0f1" }, shoes: "sneakers", look: -1, mouth: "open", eyes: "happy",
    armL: [[-17, -40], [-30, -52], [-13, -64]], lHand: "fist", held: phone(-14, -70, 10) + `<rect x="-14" y="-18" width="8" height="5" rx="2" fill="#e74c3c"/>`, armR: [[17, -40], [22, -14], [30, 6]],
    front: racket(36, 22, 0.9, 160) });
  let b = `<rect width="1200" height="640" fill="#ffffff"/>`;
  b += `<g clip-path="${C.clip(`<path d="M0 0 L652 0 L548 640 L0 640 Z"/>`)}"><g transform="translate(8 0) scale(${S})">${e}</g></g>`;
  b += `<g clip-path="${C.clip(`<path d="M664 0 L1200 0 L1200 640 L560 640 Z"/>`)}"><g transform="translate(520 0) scale(${S})">${f}</g></g>`;
  b += `<path d="M658 0 L554 640" stroke="#ffffff" stroke-width="12"/><path d="M658 0 L554 640" stroke="#d5c4a1" stroke-width="2"/>`;
  b += nameTag(110, 52, "عِمَاد", 1.5) + nameTag(1080, 52, "فَوَّاز", 1.5);
  return b;
}, [1200, 640]);

// ── تدريب (١): Aliya – what is she doing now? ──────────────────────────────
pic("aliya-1", "Aliya ist Lehrerin: Sie arbeitet in der Schule und zeigt an der Tafel.", () => {
  let b = T.room(W, H, { wall: "#eef4e6", floorY: 262, floor: "plain", floorColor: "#c9b79a" });
  b += T.blackboard(150, 34, 230, 138, "letters");
  b += person({ ...ALIYA, pose: "stand", x: 104, y: 286, s: 1.12, top: { kind: "blouse", color: "#f5b7b1" }, outer: { color: "#5b6fa6" }, legs: { kind: "trousers", color: "#34495e" }, shoes: "heels",
    look: 1, mouth: "open", brows: "up", armR: [[15.6, -40], [40, -50], [62, -60]], rHand: "point" });
  b += `<path d="M0 0" />` + `<g>${[[214, 246, "#3b2a20", 1.6], [312, 252, "#6d4c41", 1.5]].map(([x, y, h, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-16" y="14" width="32" height="20" rx="10" fill="#f39c12"/><ellipse cx="-11" cy="2" rx="2.6" ry="3.6" fill="#e3ad87"/><ellipse cx="11" cy="2" rx="2.6" ry="3.6" fill="#e3ad87"/><ellipse cx="0" cy="0" rx="11.5" ry="13" fill="${h}"/></g>`).join("")}</g>`;
  return b;
}, null, [20, 40, 360, 270]);

pic("aliya-2", "Aliya sitzt gemütlich im Sessel und hört Radio.", () => {
  let b = T.room(W, H, { wall: "#f5eef8", floorY: 240, floorColor: "#b98a5e" });
  b += T.windowView(40, 36, 80, 84, { sky: "day", curtains: "#f1948a" });
  b += `<rect x="290" y="196" width="80" height="8" rx="3" fill="#8d5a2b"/><rect x="326" y="204" width="8" height="40" fill="#8d5a2b"/>` + radio(330, 182, 0.75, "#c0392b") + notes(300, 150, 0.9, "#8e44ad") + notes(356, 126, 0.7, "#e67e22");
  const ac = T.armchair(200, 198, "#48a999", 1.15);
  b += ac.back;
  b += person({ ...ALIYA, pose: "sitFront", x: 200, y: 198, s: 1.15, top: { kind: "sweater", color: "#f4d03f" }, legs: { kind: "jeans", color: "#4a6fa5" }, shoes: "slippers", shoeColor: "#e74c3c",
    eyes: "happy", mouth: "smile", tilt: 8, armR: [[15.6, -40], [34, -50], [22, -74]], armL: [[-15.6, -40], [-30, -50], [-20, -76]], rHand: "open", lHand: "open" });
  b += ac.front;
  return b;
}, null, [40, 40, 340, 255]);

pic("aliya-3", "Aliya besucht ihre Freundin: Sie steht mit einem Geschenk an der Tür.", () => {
  let b = `<rect width="${W}" height="${H}" fill="#f6e7d3"/><rect y="262" width="${W}" height="38" fill="#c9b79a"/>`;
  b += `<rect x="176" y="40" width="130" height="226" fill="#8d5a2b"/><rect x="186" y="50" width="110" height="216" fill="#fff4e0"/><path d="M296 50 L340 66 L340 280 L296 266 Z" fill="#a0522d"/><circle cx="330" cy="170" r="4" fill="#f4d03f"/>`;
  b += `<rect x="196" y="60" width="90" height="70" fill="#fdebd0"/>` + T.framePic(214, 72, 50, 40);
  b += T.plant(360, 262, 1.1);
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.ponytail("#a04000"), pose: "stand", x: 246, y: 282, s: 1.05, top: { kind: "tshirt", color: "#58d68d" }, legs: { kind: "trousers", color: "#5d6d7e" }, shoes: "slippers",
    look: -1, eyes: "happy", mouth: "grin", armL: [[-15.6, -40], [-34, -46], [-44, -60]], lHand: "open" });
  b += person({ ...ALIYA, pose: "stand", x: 112, y: 286, s: 1.1, top: { kind: "dress", color: "#5b6fa6" }, outer: { color: "#f5b7b1" }, shoes: "heels", bag: true,
    look: 1, eyes: "open", mouth: "grin", armR: [[15.6, -40], [30, -26], [40, -34]], armL: [[-15.6, -40], [-20, -16], [-14, 4]], held: giftBox(44, -36, 1.1) });
  return b;
}, null, [20, 30, 360, 270]);

// ── تدريب (٢): في الإجازة – six pictures ───────────────────────────────────
pic("ijaza-1", "Ein Mann sitzt im Sessel und hört Musik – er schläft nicht.", () => {
  let b = T.room(W, H, { wall: "#eaf2f8", floorY: 240, floorColor: "#a98a6a" });
  b += `<rect x="270" y="188" width="104" height="54" rx="4" fill="#8d6e63"/><rect x="276" y="198" width="92" height="12" fill="#a1887f"/>` + radio(322, 176, 0.9) + notes(258, 118, 1, "#2e86c1") + notes(318, 92, 0.8, "#e67e22");
  const ac = T.armchair(166, 198, "#d35400", 1.15);
  b += ac.back;
  b += person({ skin: "tan", hair: "side", hairColor: "#1b1b1b", facial: "stubble", pose: "sitFront", x: 166, y: 198, s: 1.15, top: { kind: "shirt", color: "#f5cba7" }, legs: { kind: "trousers", color: "#5d6d7e" }, shoes: "slippers",
    eyes: "happy", mouth: "smile", tilt: -8, armR: [[17, -40], [34, -36], [42, -54]], rHand: "point", armL: [[-17, -40], [-24, -18], [-12, -6]] });
  b += ac.front;
  return b;
}, null, [40, 50, 330, 248]);

pic("ijaza-2", "Midhat sitzt zu Hause im Sessel und sieht fern.", () => {
  let b = T.room(W, H, { wall: "#f2e6d8", floorY: 240, floorColor: "#9c7a58" });
  b += T.tv(310, 120, 112) + `<rect x="260" y="130" width="100" height="58" fill="#5dade2"/><path d="M260 188 L290 160 L310 174 L336 150 L360 188 Z" fill="#58d68d"/><circle cx="340" cy="146" r="7" fill="#fdfefe"/>`;
  b += T.framePic(60, 40, 64, 46);
  const ac = T.armchair(150, 200, "#5d6d7e", 1.12);
  b += ac.back;
  b += person({ skin: "mid", hair: "short", hairColor: "#2b1b12", facial: "mustache", facialColor: "#2b1b12", pose: "sitFront", x: 150, y: 200, s: 1.12, top: { kind: "polo", color: "#27ae60" }, legs: { kind: "trousers", color: "#34495e" }, shoes: "slippers", shoeColor: "#6d4c41",
    look: 1, mouth: "grin", armR: [[17, -40], [30, -26], [38, -36]], armL: [[-17, -40], [-22, -18], [-10, -8]], held: `<rect x="34" y="-50" width="6" height="16" rx="2" fill="#263238" transform="rotate(40 37 -42)"/>` + T.mug(-8, -6, "#e74c3c", 0.8) });
  b += ac.front;
  return b;
}, null, [40, 40, 340, 255]);

pic("ijaza-3", "Nabila spielt Tennis.", () => {
  let b = `<rect width="${W}" height="${H}" fill="${C.vgrad("#8ecdf4", "#e3f4fd")}"/>` + T.cloud(300, 44, 0.8);
  b += `<rect y="96" width="${W}" height="60" fill="#5d8a5e"/><rect y="92" width="${W}" height="6" fill="#455a64"/>`;
  b += `<path d="M-20 300 L40 150 L420 150 L420 300 Z" fill="#3f8fc0"/><path d="M30 300 L80 160 L420 160" stroke="#ffffff" stroke-width="3" fill="none"/>`;
  b += `<rect x="40" y="140" width="380" height="26" fill="${C.checks("#ffffff00", "#263238", 5)}" opacity=".55"/><rect x="40" y="138" width="380" height="4" fill="#ffffff"/>`;
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.ponytail("#3a2316"), pose: "walk", x: 196, y: 286, s: 1.12, top: { kind: "polo", color: "#ec407a" }, legs: { kind: "skirt", color: "#ffffff" }, shoes: "sneakers",
    look: 1, eyes: "wide", mouth: "grin", brows: "focus", armR: [[15.6, -40], [34, -48], [50, -56]], armL: [[-15.6, -40], [-30, -24], [-36, -10]], front: racket(58, -66, 0.85, 40) });
  b += ball(300, 96, 7) + `<path d="M268 104 q12 -4 22 -6" stroke="#ffffff" stroke-width="2" stroke-dasharray="4 4" opacity=".8"/>`;
  return b;
}, null, [40, 30, 340, 255]);

pic("ijaza-4", "Eine Frau sitzt am Tisch und schreibt einen Brief.", () => {
  let b = T.room(W, H, { wall: "#fdf2e9", floorY: 250, floorColor: "#b98a5e" });
  b += T.windowView(276, 36, 86, 90, { sky: "day", curtains: "#76d7c4" });
  b += `<circle cx="70" cy="110" r="70" fill="${C.glow("#fff1b8")}"/>`;
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.long("#8d5a3b"), pose: "bust", x: 190, y: 214, s: 1.18, top: { kind: "sweater", color: "#a569bd" },
    eyes: "down", lookY: 1.4, mouth: "smile", armR: [[15.6, -40], [28, -18], [14, -4]], armL: [[-15.6, -40], [-30, -16], [-20, -2]], held: `<g transform="translate(12 -12) rotate(30)"><rect x="-2" y="-16" width="4" height="18" fill="#2e86c1"/><path d="M-2 2 L0 6 L2 2 Z" fill="#333"/></g>` });
  b += T.table(196, 218, 300, 82, { color: "#a5713f" });
  b += `<g transform="translate(196 210) rotate(-4)"><rect x="-34" y="-12" width="68" height="20" fill="#ffffff"/><path d="M-28 -6 h40 M-28 0 h52 M-28 5 h30" stroke="#5d6d7e" stroke-width="1.4"/></g>` + `<rect x="84" y="200" width="30" height="16" rx="2" fill="#f5cba7"/><path d="M84 200 L99 210 L114 200" stroke="#d68910" stroke-width="1.4" fill="none"/>`;
  return b;
}, null, [50, 40, 300, 225]);

pic("ijaza-5", "Majida sitzt im Sessel und liest ein Buch.", () => {
  let b = T.room(W, H, { wall: "#e8f6f3", floorY: 240, floorColor: "#c49a72" });
  b += `<circle cx="318" cy="150" r="80" fill="${C.glow("#fff1b8")}"/><path d="M318 240 L318 140 M300 140 L336 140 L330 112 L306 112 Z" stroke="#6b4423" stroke-width="4" fill="#ffe0a3" stroke-linejoin="round"/>`;
  b += T.plant(50, 240, 1.3);
  const ac = T.armchair(196, 198, "#7d3c98", 1.15);
  b += ac.back;
  b += person({ kind: "woman", skin: "mid", hair: WOMEN_HAIR.curly("#2b1b12"), pose: "sitFront", x: 196, y: 198, s: 1.15, top: { kind: "blouse", color: "#f8c471" }, legs: { kind: "longskirt", color: "#1f618d" }, shoes: "slippers", shoeColor: "#7d3c98",
    eyes: "down", lookY: 1.2, mouth: "smile", armR: [[15.6, -40], [24, -18], [14, -10]], armL: [[-15.6, -40], [-24, -18], [-14, -10]], held: T.book(0, -12, 46, 30, "#c0392b") });
  b += ac.front + `<g transform="translate(232 230)"><ellipse cx="0" cy="0" rx="18" ry="9" fill="#d5d8dc"/><path d="M14 -4 q8 -6 12 -2" stroke="#d5d8dc" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-14" cy="-6" r="7" fill="#d5d8dc"/><path d="M-19 -11 l2 -6 l3 5 M-12 -12 l2 -6 l2 6" fill="#d5d8dc"/><path d="M-17 -6 q1.5 1 3 0" stroke="#5d6d7e" stroke-width="1" fill="none"/></g>`;
  return b;
}, null, [50, 40, 320, 240]);

pic("ijaza-6", "Eine Frau putzt den Boden mit Bürste und Eimer.", () => {
  let b = T.room(W, H, { wall: "#fef9e7", floorY: 226, floor: "tiles", floorColor: "#e5e8e8" });
  b += T.windowView(40, 34, 84, 84, { sky: "day", curtains: "#f5b041" });
  b += `<path d="M150 276 q40 10 90 -4 q30 -8 60 6" stroke="#aed6f1" stroke-width="12" fill="none" opacity=".7" stroke-linecap="round"/>`;
  b += bucket(306, 262, 1.4) + bubbles([[150, 266, 5], [162, 256, 3.6], [176, 268, 4.4], [140, 252, 3], [194, 262, 3]]);
  b += person({ kind: "woman", skin: "tan", hair: WOMEN_HAIR.ponytail("#1b1b1b"), pose: "stand", x: 212, y: 284, s: 1.12, top: { kind: "tshirt", color: "#5dade2" }, outer: undefined, legs: { kind: "jeans", color: "#2e4053" }, shoes: "sneakers", shoeColor: "#f5b7b1",
    look: -1, lookY: 1.2, mouth: "smile", brows: "focus", tilt: -10,
    armR: [[15.6, -40], [6, -16], [-18, 4]], armL: [[-15.6, -40], [-30, -18], [-40, 4]],
    held: `<path d="M-14 4 L-72 76" stroke="#a0522d" stroke-width="4.4" stroke-linecap="round"/><rect x="-96" y="72" width="44" height="10" rx="3" fill="#e74c3c" transform="rotate(-8 -74 77)"/><path d="M-94 82 h40" stroke="#f4d03f" stroke-width="4" transform="rotate(-8 -74 77)"/>` });
  b += `<path d="M70 70 l10 -10 M84 60 l-4 -10" stroke="#f4d03f" stroke-width="3" stroke-linecap="round"/>`;
  return b;
}, null, [40, 40, 340, 255]);

// ── تدريب (٥): Asmaa – which picture? ──────────────────────────────────────
pic("asmaa-run", "Eine Frau läuft auf der Laufbahn.", () => {
  let b = `<rect width="${W}" height="${H}" fill="${C.vgrad("#a9dcf7", "#eaf7fe")}"/>` + T.cloud(80, 50, 0.8) + T.cloud(330, 36, 0.6);
  b += `<rect y="120" width="${W}" height="40" fill="#7dcea0"/>`;
  b += `<path d="M-20 300 C40 200 200 150 420 150 L420 300 Z" fill="#d35400"/>`;
  b += [0, 1, 2, 3].map((i) => `<path d="M${-20 + i * 70} 300 C${40 + i * 40} ${210 + i * 4} ${200 + i * 20} ${166 + i * 8} 420 ${160 + i * 22}" stroke="#ffffff" stroke-width="2.4" fill="none"/>`).join("");
  b += person({ ...ASMAA, pose: "walk", x: 200, y: 280, s: 1.12, legPts: [[[-7, -2], [-20, 30], [-36, 56]], [[7, -2], [22, 30], [18, 70]]], top: { kind: "tshirt", color: "#e74c3c" }, legs: { kind: "trousers", color: "#2c3e50" }, shoes: "sneakers", shoeColor: "#ffffff",
    look: 1, eyes: "open", mouth: "open", brows: "focus", armR: [[15.6, -40], [30, -22], [40, -44]], armL: [[-15.6, -40], [-30, -30], [-40, -10]], rHand: "fist", lHand: "fist" });
  b += `<g stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".9"><path d="M110 170 h-30 M104 190 h-40 M116 210 h-26"/></g>` + `<g fill="#85c1e9">${[[248, 108], [258, 120]].map(([x, y]) => `<path d="M${x} ${y - 5} Q${x + 3} ${y} ${x} ${y + 3} Q${x - 3} ${y} ${x} ${y - 5} Z"/>`).join("")}</g>`;
  return b;
}, null, [80, 60, 240, 180]);

pic("asmaa-tv", "Eine Frau sitzt bequem im Sessel vor dem Fernseher.", () => {
  let b = T.room(W, H, { wall: "#f5eef8", floorY: 240, floorColor: "#9c7a58" });
  b += T.tv(322, 120, 104) + `<rect x="276" y="130" width="92" height="52" fill="#f1948a"/><circle cx="300" cy="150" r="9" fill="#fdfefe"/><rect x="314" y="146" width="40" height="24" rx="4" fill="#f4d03f"/>`;
  const ac = T.armchair(156, 198, "#e59866", 1.15);
  b += ac.back;
  b += person({ ...ASMAA, pose: "sitFront", x: 156, y: 198, s: 1.15, top: { kind: "pyjama", color: "#f8c471", fill: C.dots("#f8c471", "#fdebd0") }, legs: { kind: "trousers", color: "#f8c471", fill: C.dots("#f8c471", "#fdebd0") }, shoes: "slippers", shoeColor: "#ec7063",
    look: 1, eyes: "happy", mouth: "smile", tilt: -6, armR: [[15.6, -40], [30, -24], [24, -40]], armL: [[-15.6, -40], [-24, -18], [-12, -8]], held: T.mug(26, -48, "#ffffff", 0.9) + `<rect x="-16" y="-14" width="6" height="15" rx="2" fill="#263238" transform="rotate(-50 -13 -6)"/>` });
  b += ac.front + T.bowl(226, 236, "#5dade2", 0.9);
  return b;
}, null, [70, 60, 300, 225]);

// ── المحادثة: the as-Sabahi family house ───────────────────────────────────
const FH = { w: 1200, h: 840 };
pic("family-house", "Das Haus der Familie as-Sabahi: oben Hassan in der Dusche, Khalid steht aus dem Bett auf, Karima wäscht sich das Gesicht, Fatima zieht sich an; unten frühstücken Mazin und Majida in der Küche, Alaa spielt mit Bauklötzen, Nabila sitzt im Wohnzimmer.", () => {
  let b = `<rect width="1200" height="840" fill="${C.vgrad("#9fd3f5", "#e6f6fd")}"/>` + T.cloud(140, 40, 1.2) + T.cloud(1040, 36, 1);
  b += `<rect y="796" width="1200" height="44" fill="#7dcea0"/><rect y="796" width="1200" height="6" fill="#58b27a"/>`;
  b += `<g>${[[18, 640], [1182, 660]].map(([x, y]) => `<rect x="${x - 6}" y="${y}" width="12" height="160" fill="#8d5a2b"/><circle cx="${x}" cy="${y - 10}" r="44" fill="#58d68d"/><circle cx="${x - 20}" cy="${y + 20}" r="30" fill="#45b39d"/>`).join("")}</g>`;
  // the shell (a flat roof with a parapet)
  b += `<rect x="34" y="78" width="1132" height="722" fill="#e9d3ae"/>`;
  b += `<rect x="26" y="54" width="1148" height="34" rx="4" fill="#d4b483"/>${Array.from({ length: 28 }, (_, i) => `<path d="M${46 + i * 40} 78 l10 -14 l10 14 Z" fill="#c19a62"/>`).join("")}<rect x="26" y="84" width="1148" height="6" fill="#b08d57"/>`;
  b += `<rect x="34" y="428" width="1132" height="18" fill="#cbb08a"/>`;
  // ── upstairs ──
  // Hassan in the shower
  b += roomBox(46, 96, 300, 428, (() => {
    let r = `<rect x="66" y="340" width="214" height="70" rx="14" fill="#ffffff"/><rect x="66" y="340" width="214" height="10" rx="5" fill="#eceff1"/>`;
    r += `<path d="M240 120 L240 150 Q240 158 232 158 L206 158" stroke="#90a4ae" stroke-width="5" fill="none"/><path d="M196 154 h22 l-4 10 h-14 Z" fill="#b0bec5"/>`;
    r += `<g stroke="#81d4fa" stroke-width="2" stroke-linecap="round" opacity=".9">${[-8, -2, 4, 10, 16].map((d) => `<path d="M${207 + d} 170 l${d * 0.6} 30"/>`).join("")}</g>`;
    r += person({ skin: "light", hair: "short", hairColor: "#3b2a20", pose: "bust", x: 196, y: 300, s: 1.05, top: { kind: "tshirt", color: "#f3c9a5" }, eyes: "closed", mouth: "grin",
      armR: [[16, -40], [26, -58], [14, -80]], armL: [[-16, -40], [-28, -50], [-22, -74]], held: bubbles([[12, -88, 5], [20, -84, 4], [4, -90, 4], [-20, -82, 4]]) });
    r += T.showerCurtain(80, 262, 190, 120, "#5dade2");
    r += `<rect x="60" y="356" width="20" height="8" fill="#eceff1"/>` + bubbles([[244, 200, 5], [256, 190, 3.4], [232, 186, 2.6]]);
    return r;
  })(), { wall: "#d6eaf8", floor: C.checks("#ffffff", "#2c3e50", 14), tiles: true, floorH: 22 });
  // Khalid gets out of bed
  b += roomBox(310, 96, 596, 428, (() => {
    let r = T.windowView(330, 120, 80, 86, { sky: "dawn", curtains: "#5dade2" }) + T.framePic(440, 176, 60, 42);
    const bd = T.bed(350, 352, 200, { blanket: "#85c1e9" });
    r += bd.back + bd.front;
    r += person({ skin: "tan", hair: "messy", hairColor: "#1b1b1b", pose: "sit", x: 520, y: 354, s: 1, top: { kind: "pyjama", color: "#27ae60", fill: stripes("#27ae60", "#82e0aa") }, legs: { kind: "trousers", color: "#27ae60", fill: stripes("#27ae60", "#82e0aa") }, shoes: "none",
      legPts: [[[-6, 0], [24, 2], [26, 40]], [[6, 0], [30, 8], [44, 30]]], eyes: "closed", mouth: "yawn", brows: "up", ...{ armR: [[17, -40], [30, -58], [22, -84]], armL: [[-17, -40], [-30, -58], [-22, -84]] } });
    r += `<g fill="#1f618d"><ellipse cx="560" cy="404" rx="11" ry="4.6"/><ellipse cx="584" cy="408" rx="11" ry="4.6"/></g>`;
    return r;
  })(), { wall: "#fdf2e9", floor: "#c49a72" });
  // the landing
  b += roomBox(606, 96, 710, 428, `<path d="M630 260 L630 170 Q658 130 686 170 L686 260 Z" fill="#cfe8f5" stroke="#ffffff" stroke-width="6"/><path d="M658 136 L658 260 M630 214 L686 214" stroke="#ffffff" stroke-width="4"/>` + T.plant(640, 394, 0.9), { wall: "#f9e79f", floor: "#c49a72" });
  // Karima washes her face
  b += roomBox(720, 96, 940, 428, (() => {
    let r = `<rect x="780" y="140" width="80" height="8" rx="3" fill="#ffffff"/><rect x="790" y="116" width="14" height="24" rx="3" fill="#80cbc4"/><circle cx="840" cy="130" r="9" fill="#f8bbd0"/>`;
    r += `<rect x="886" y="170" width="8" height="70" fill="#b0bec5"/><rect x="878" y="186" width="34" height="70" rx="4" fill="#f5b7b1"/>`;
    r += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.curly("#6e2c00"), pose: "bust", x: 820, y: 330, s: 1.08, top: { kind: "pyjama", color: "#f1948a", fill: C.dots("#f1948a", "#fadbd8") }, eyes: "closed", mouth: "o", brows: "up",
      armR: [[15.6, -40], [24, -30], [7, -58]], armL: [[-15.6, -40], [-24, -30], [-7, -58]], rHand: "open", lHand: "open" });
    r += drops([[798, 236], [846, 230, 3], [792, 258, 2], [850, 256]]);
    r += T.sink(820, 336, { mirror: false, water: true });
    return r;
  })(), { wall: "#e8f8f5", floor: C.checks("#ffffff", "#5dade2", 14), tiles: true, floorH: 22 });
  // Fatima gets dressed
  b += roomBox(950, 96, 1154, 428, (() => {
    let r = T.wardrobe(964, 236, 80, 160, "#d7b899") + `<path d="M1180 120" />`;
    r += `<path d="M1090 150 L1090 172" stroke="#5d6d7e" stroke-width="2"/><path d="M1076 172 L1104 172 L1098 184 L1082 184 Z" fill="#f9e79f"/>`;
    r += person({ kind: "woman", skin: "mid", hair: WOMEN_HAIR.shoulder("#2b1b12"), pose: "stand", x: 1090, y: 404, s: 1.0, top: { kind: "blouse", color: "#ffffff" }, outer: { color: "#af7ac5" }, legs: { kind: "skirt", color: "#1f618d" }, shoes: "heels",
      look: -1, mouth: "smile", armR: [[15.6, -40], [22, -28], [7, -42]], armL: [[-15.6, -40], [-38, -52], [-30, -70]], lHand: "open" });
    return r;
  })(), { wall: "#f6e6ee", floor: "#bf9369" });
  // ── downstairs ──
  // the kitchen: Mazin and Majida at breakfast, Alaa plays
  b += roomBox(46, 446, 562, 792, (() => {
    let r = T.cabinets(56, 470, 200, 50, "#a9cce3") + T.fridge(480, 638, 150) + T.windowView(300, 470, 110, 80, { sky: "noon", curtains: "#f5b041" });
    r += `<rect x="56" y="690" width="90" height="102" fill="#a9cce3"/><rect x="52" y="684" width="98" height="10" rx="3" fill="#eaeded"/>` + T.stove(96, 600, { pot: true, kettle: true });
    r += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.bun("#5a3825"), pose: "bust", x: 300, y: 690, s: 1.0, top: { kind: "blouse", color: "#e74c3c" }, look: 1, eyes: "happy", mouth: "chew", armR: [[15.6, -40], [26, -18], [12, -48]], armL: [[-15.6, -40], [-26, -16], [-18, 0]], held: T.teacup(14, -50, 0.9) });
    r += person({ skin: "mid", hair: "short", hairColor: "#1b1b1b", facial: "beard", facialColor: "#1b1b1b", pose: "bust", x: 414, y: 690, s: 1.0, top: { kind: "galabeya", color: "#fdfefe" }, look: -1, mouth: "grin", armR: [[17, -40], [28, -18], [18, -4]], armL: [[-17, -40], [-28, -18], [-12, -50]], held: `<rect x="-24" y="-60" width="16" height="11" rx="3" fill="#e0a052" transform="rotate(25 -16 -54)"/>` });
    r += T.table(356, 696, 230, 96, { cloth: C.checks("#ffffff", "#f5b041", 14) });
    r += T.plate(310, 692, "eggs", 1) + T.plate(400, 694, "bread", 0.9) + T.teapot(356, 690, "#5dade2") + T.glass(436, 690, "#f39c12", 0.9);
    r += person({ kind: "boy", skin: "light", hair: "short", hairColor: "#5d4037", pose: "cross", x: 196, y: 756, s: 0.85, top: { kind: "tshirt", color: "#f4d03f" }, legs: { kind: "shorts", color: "#2e86c1" }, shoes: "sneakers",
      look: 1, lookY: 1, eyes: "open", mouth: "grin", armR: [[14, -40], [26, -22], [40, -12]], armL: [[-14, -40], [-12, -18], [4, -10]] });
    r += [[250, 776, "#e74c3c", "أ"], [278, 776, "#2e86c1", "ب"], [264, 752, "#27ae60", "ت"], [306, 778, "#f39c12", "ث"]].map(([x, y, c, l]) => `<rect x="${x - 12}" y="${y - 12}" width="24" height="24" rx="3" fill="${c}"/>` + C.arText(x, y + 6, 16, l, { weight: "bold", fill: "#ffffff" })).join("");
    return r;
  })(), { wall: "#fef5e7", floor: C.checks("#ffffff", "#d5d8dc", 16), floorH: 40 });
  // the stairs
  b += roomBox(572, 446, 728, 792, "", { wall: "#f9e79f", floor: "#c49a72" });
  const steps = 18;
  let st = `<path d="M592 792 L708 792 L688 430 L626 430 Z" fill="#d5a46a"/>`;
  for (let i = 0; i <= steps; i++) { const t = i / steps; const y = 792 - t * 362, xl = 592 + t * 34, xr = 708 - t * 20; st += `<path d="M${f1(xl)} ${f1(y)} H${f1(xr)}" stroke="#a0703c" stroke-width="3"/>`; }
  st += `<path d="M586 792 L620 430 M714 792 L694 430" stroke="#6e4b2a" stroke-width="6" stroke-linecap="round"/><circle cx="586" cy="780" r="9" fill="#6e4b2a"/><circle cx="714" cy="780" r="9" fill="#6e4b2a"/>`;
  b += st;
  // the living room: Nabila
  b += roomBox(738, 446, 1154, 792, (() => {
    let r = T.framePic(820, 476, 100, 62, "#b7950b");
    const sf = T.sofa(870, 700, 190, "#d5d8dc");
    r += sf.back + sf.front;
    r += T.tv(1090, 610, 88);
    const ac = T.armchair(992, 712, "#7d3c98", 1.0);
    r += ac.back;
    r += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.long("#c47c3c"), pose: "sitFront", x: 992, y: 712, s: 1.0, top: { kind: "sweater", color: "#48c9b0" }, legs: { kind: "jeans", color: "#4a6fa5" }, shoes: "slippers", shoeColor: "#ec7063",
      look: -1, eyes: "happy", mouth: "smile", armR: [[15.6, -40], [24, -18], [10, -10]], armL: [[-15.6, -40], [-24, -18], [-10, -10]] });
    r += ac.front;
    r += `<rect x="850" y="748" width="110" height="10" rx="4" fill="#8d5a2b"/><rect x="862" y="756" width="8" height="30" fill="#6b4423"/><rect x="940" y="756" width="8" height="30" fill="#6b4423"/>` + flowers(900, 748, 1.1);
    return r;
  })(), { wall: "#eaf2f8", floor: "#b98a5e", floorH: 40 });
  // walls between the rooms
  b += [300, 596, 710, 940].map((x) => `<rect x="${x}" y="88" width="10" height="342" fill="#e9d3ae"/>`).join("") + [562, 728].map((x) => `<rect x="${x}" y="446" width="10" height="350" fill="#e9d3ae"/>`).join("");
  b += `<rect x="34" y="88" width="12" height="712" fill="#e9d3ae"/><rect x="1154" y="88" width="12" height="712" fill="#e9d3ae"/>`;
  // the names
  b += nameTag(110, 128, "حَسَّان") + nameTag(530, 128, "خَالِد") + nameTag(780, 186, "كَرِيمَة") + nameTag(1100, 128, "فَاطِمَة");
  b += nameTag(260, 590, "مَاجِدَة") + nameTag(470, 590, "مَازِن") + nameTag(196, 640, "عَلَاء") + nameTag(1040, 590, "نَبِيلَة");
  return b;
}, [1200, 840]);

// crops of the house for each question (shown small)
const CROPS = {
  "fam-hassan": [46, 110, 254, 190.5, "Hassan duscht im Bad."],
  "fam-khalid": [330, 196, 266, 200, "Khalid steht aus dem Bett auf."],
  "fam-karima": [716, 180, 228, 171, "Karima wäscht sich im Bad das Gesicht."],
  "fam-fatima": [934, 214, 267, 200, "Fatima zieht sich im Schlafzimmer an."],
  "fam-kitchen": [74, 450, 460, 345, "Mazin und Majida frühstücken in der Küche, der kleine Alaa spielt."],
  "fam-nabila": [790, 520, 360, 270, "Nabila sitzt im Wohnzimmer."],
};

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
    if (p.name === "family-house") {
      for (const [name, [x, y, cw, ch, alt]] of Object.entries(CROPS)) out.push(C.save(ROOT, `${DIR}/${name}.svg`, C.svg(FH.w, FH.h, alt, body, [x, y, cw, ch])));
    }
  }
  console.log(out.length + " pictures");
}
const ALT = Object.fromEntries([...PICS.map((p) => [p.name, p.alt]), ...Object.entries(CROPS).map(([n, v]) => [n, v[4]])]);
module.exports = { PICS, DIR, ALT };

function drops(pts, c = "#7fc8f0") { return pts.map(([x, y, r = 2.6]) => `<path d="M${x} ${y - r * 1.8} Q${x + r} ${y} ${x} ${y + r} Q${x - r} ${y} ${x} ${y - r * 1.8} Z" fill="${c}"/>`).join(""); }
