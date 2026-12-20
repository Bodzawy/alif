// Lesson 20 «حَالَةُ الطَّقْسِ» (book pp. 278–286): the pictures.
// node scripts/pictures/l20.cjs [name-filter]
// The ten weather words and the four seasons are scenes of 400×300 (SC), reused
// in the pairs of تدريب (١) (two scenes side by side, numbered ١ and ٢).
const path = require("path");
const C = require("./lib/core.cjs");
const P = require("./lib/people.cjs");
const T = require("./lib/props.cjs");

const ROOT = path.join(__dirname, "..", "..");
const DIR = "images/a1/unit-10";
const W = 400, H = 300;
const { person, WOMEN_HAIR } = P;
const { tone, f1 } = C;

// ── small things ───────────────────────────────────────────────────────────
function rng(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
const sky = (a, b, w = W, h = H) => `<rect width="${w}" height="${h}" fill="${C.vgrad(a, b)}"/>`;
const nameTag = (x, y, name, s = 1) => C.at(x, y, s, `<rect x="-46" y="-20" width="92" height="30" rx="15" fill="#ffffff" opacity=".95"/><rect x="-46" y="-20" width="92" height="30" rx="15" fill="none" stroke="#1f8a8a" stroke-width="2"/>` + C.arText(0, 3, 19, name, { weight: "bold", fill: "#14595c" }));
const numText = (x, y, size, text, { fill = "#2f2a26", weight = "bold", anchor = "middle" } = {}) => `<text x="${x}" y="${y}" font-family="${C.AR_FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" direction="ltr">${text}</text>`;

/** A fluffy cloud (about 110 wide) with a soft shade under it. */
function puff(x, y, s = 1, c = "#ffffff", { shade, op = 1, flat = 1 } = {}) {
  const sh = shade || tone(c, -0.13);
  const bumps = [[-40, 6, 16], [-20, -6, 22], [4, -14, 26], [28, -6, 21], [46, 6, 14]];
  const shape = (dy) => bumps.map(([bx, by, r]) => `<circle cx="${bx}" cy="${by + dy}" r="${r}"/>`).join("") + `<rect x="-54" y="${6 + dy}" width="108" height="14" rx="7"/>`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)} ${f1(s * flat)})" opacity="${op}"><g fill="${sh}">${shape(5)}</g><g fill="${c}">${shape(0)}</g><ellipse cx="-4" cy="-26" rx="12" ry="5" fill="#ffffff" opacity=".3"/></g>`;
}
/** A sun with long pointed rays. */
function bigSun(x, y, r, { core = "#ffd54f", ray = "#ffb300", glowC = "#fff3c4", n = 14, long = 1.9 } = {}) {
  let s = `<circle cx="${x}" cy="${y}" r="${f1(r * 3)}" fill="${C.glow(glowC)}"/>`;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 2 * Math.PI, a1 = a - 0.1, a2 = a + 0.1;
    const L = r * (i % 2 ? long * 0.8 : long);
    s += `<path d="M${f1(x + r * 1.12 * Math.cos(a1))} ${f1(y + r * 1.12 * Math.sin(a1))} L${f1(x + L * Math.cos(a))} ${f1(y + L * Math.sin(a))} L${f1(x + r * 1.12 * Math.cos(a2))} ${f1(y + r * 1.12 * Math.sin(a2))} Z" fill="${ray}"/>`;
  }
  return s + `<circle cx="${x}" cy="${y}" r="${r}" fill="${core}"/><circle cx="${f1(x - r * 0.28)}" cy="${f1(y - r * 0.28)}" r="${f1(r * 0.42)}" fill="#fff8e1" opacity=".45"/>`;
}
function rain(x0, y0, x1, y1, n, { color = "#e3ecf5", dx = -5, dy = 16, w = 1.8, op = 0.75, seed = 7 } = {}) {
  const r = rng(seed);
  let d = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), k = 0.7 + r() * 0.6;
    d += `M${f1(x)} ${f1(y)} l${f1(dx * k)} ${f1(dy * k)} `;
  }
  return `<path d="${d}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`;
}
const flake = (x, y, r, c = "#ffffff") => `<g stroke="${c}" stroke-width="1.5" stroke-linecap="round">${[0, 60, 120].map((a) => { const t = (a * Math.PI) / 180; return `<path d="M${f1(x - r * Math.cos(t))} ${f1(y - r * Math.sin(t))} L${f1(x + r * Math.cos(t))} ${f1(y + r * Math.sin(t))}"/>`; }).join("")}</g>`;
function snow(x0, y0, x1, y1, n, { seed = 3, color = "#ffffff", big = 0.18 } = {}) {
  const r = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0);
    s += r() < big ? flake(x, y, 3.6 + r() * 3, color) : `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.3 + r() * 2.2)}" fill="${color}"/>`;
  }
  return s;
}
function specks(x0, y0, x1, y1, n, { seed = 5, color = "#a86d34", op = 0.5 } = {}) {
  const r = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) s += `<circle cx="${f1(x0 + r() * (x1 - x0))}" cy="${f1(y0 + r() * (y1 - y0))}" r="${f1(0.8 + r() * 2.2)}"/>`;
  return `<g fill="${color}" opacity="${op}">${s}</g>`;
}
/** A gust of wind from x towards dir (−1 = to the left), curling at its end. */
function gust(x, y, len, { dir = -1, curl = true, c = "#ffffff", w = 3, op = 0.85 } = {}) {
  const p = [[x, y], [x + dir * len * 0.3, y - 5], [x + dir * len * 0.65, y + 4], [x + dir * len, y - 2]];
  let d = C.smooth(p);
  if (curl) {
    const ex = x + dir * len, ey = y - 2;
    d += ` C${f1(ex + dir * 14)} ${f1(ey - 3)} ${f1(ex + dir * 15)} ${f1(ey - 22)} ${f1(ex + dir * 2)} ${f1(ey - 21)} C${f1(ex - dir * 8)} ${f1(ey - 20)} ${f1(ex - dir * 7)} ${f1(ey - 9)} ${f1(ex + dir * 1)} ${f1(ey - 10)}`;
  }
  return `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" opacity="${op}"/>`;
}
const leaf = (x, y, a = 0, c = "#e67e22", s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${s})"><path d="M0 -7 C5 -4 5 3 0 7 C-5 3 -5 -4 0 -7 Z" fill="${c}"/><path d="M0 -6 L0 9" stroke="${tone(c, -0.3)}" stroke-width="1"/></g>`;
const drop = (x, y, s = 1, c = "#5dade2") => `<path transform="translate(${f1(x)} ${f1(y)}) scale(${s})" d="M0 -6 C3 -2 4 1 0 4 C-4 1 -3 -2 0 -6 Z" fill="${c}"/>`;
const breath = (x, y, dir = 1, s = 1) => `<g fill="#ffffff" opacity=".9"><circle cx="${x}" cy="${y}" r="${f1(2.6 * s)}"/><circle cx="${f1(x + dir * 7 * s)}" cy="${f1(y - 3 * s)}" r="${f1(3.8 * s)}"/><circle cx="${f1(x + dir * 15 * s)}" cy="${f1(y - 7 * s)}" r="${f1(4.8 * s)}"/></g>`;
const shiver = (x, y, side = 1, c = "#5d6d7e") => `<path d="M${x} ${y} q${side * 4} 5 0 10 M${x + side * 6} ${y - 4} q${side * 4} 6 0 12" stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
const heatWave = (x, y, h = 42, c = "#ffffff", op = 0.55) => `<path d="M${x} ${y} q7 ${-h / 6} 0 ${-h / 3} q-7 ${-h / 6} 0 ${-h / 3} q7 ${-h / 6} 0 ${-h / 3}" stroke="${c}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity="${op}"/>`;
function puddle(x, y, rx, c = "#8fa7bd") {
  return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${f1(rx * 0.17)}" fill="${c}"/><ellipse cx="${f1(x - rx * 0.25)}" cy="${y}" rx="${f1(rx * 0.36)}" ry="${f1(rx * 0.065)}" fill="none" stroke="#e3ecf5" stroke-width="1.3"/><ellipse cx="${f1(x + rx * 0.4)}" cy="${f1(y + 1)}" rx="${f1(rx * 0.18)}" ry="${f1(rx * 0.04)}" fill="none" stroke="#e3ecf5" stroke-width="1.1"/>`;
}
const splash = (x, y, s = 1, c = "#e3ecf5") => C.at(x, y, s, `<g stroke="${c}" stroke-width="1.8" stroke-linecap="round" fill="none"><path d="M-14 0 Q-18 -8 -22 -10 M-8 -2 Q-9 -12 -12 -16 M8 -2 Q9 -12 12 -16 M14 0 Q18 -8 22 -10"/></g><g fill="${c}"><circle cx="-24" cy="-14" r="1.8"/><circle cx="-13" cy="-20" r="1.6"/><circle cx="13" cy="-20" r="1.6"/><circle cx="24" cy="-14" r="1.8"/></g>`);

/** A city line with an optional mosque (dome and minaret). */
function skyline(y, { c = "#c9b79c", seed = 2, w = W, op = 1, mosque = 0.62, win } = {}) {
  const r = rng(seed);
  let s = "", wins = "", x = -8;
  while (x < w + 10) {
    const bw = 30 + r() * 42, bh = 34 + r() * 64;
    s += `<rect x="${f1(x)}" y="${f1(y - bh)}" width="${f1(bw)}" height="${f1(bh + 2)}"/>`;
    if (win) for (let wy = y - bh + 10; wy < y - 14; wy += 16) for (let wx = x + 7; wx < x + bw - 10; wx += 14) wins += `<rect x="${f1(wx)}" y="${f1(wy)}" width="6" height="8" rx="1"/>`;
    x += bw + 3;
  }
  if (mosque != null) {
    const mx = w * mosque;
    s += `<path d="M${mx - 30} ${y - 48} C${mx - 30} ${y - 82} ${mx - 6} ${y - 86} ${mx} ${y - 98} C${mx + 6} ${y - 86} ${mx + 30} ${y - 82} ${mx + 30} ${y - 48} Z"/><rect x="${mx - 36}" y="${y - 50}" width="72" height="52"/><rect x="${mx + 42}" y="${y - 126}" width="9" height="128"/><rect x="${mx + 39}" y="${y - 102}" width="15" height="5"/><path d="M${mx + 40} ${y - 126} L${mx + 46.5} ${y - 146} L${mx + 53} ${y - 126} Z"/><path d="M${mx} ${y - 98} V${y - 108}" stroke="${c}" stroke-width="2"/>`;
  }
  return `<g fill="${c}" opacity="${op}">${s}${win ? `<g fill="${win}">${wins}</g>` : ""}</g>`;
}
/** A palm; wind −1 blows the fronds to the left, 0 is calm. */
function palm(x, y, bend = -50, s = 1, { wind = 0 } = {}) {
  const pts = [[x, y], [x + bend * 0.1, y - 50 * s], [x + bend * 0.45, y - 100 * s], [x + bend, y - 142 * s]];
  let b = `<path d="${C.smooth(pts)}" stroke="#8d6e43" stroke-width="${f1(12 * s)}" fill="none" stroke-linecap="round"/><path d="${C.smooth(pts)}" stroke="#6d5233" stroke-width="${f1(12 * s)}" fill="none" stroke-dasharray="2 8" opacity=".55"/>`;
  const [cx, cy] = pts[3];
  const angles = wind ? [148, 162, 176, 190, 204, 218, 232] : [200, 232, 270, 308, 340, 160, 20];
  const frond = (a, L, col) => {
    const flipY = Math.cos((a * Math.PI) / 180) < 0 ? -1 : 1;
    const leafs = Array.from({ length: 7 }, (_, i) => { const t = 0.18 + i * 0.11; return `<path d="M${f1(L * t)} ${f1(-L * 0.12 * Math.sin(t * 3))} l${f1(L * 0.08)} ${f1(L * 0.14)}"/>`; }).join("");
    return `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${a}) scale(${s} ${s * flipY})"><path d="M0 0 C${f1(L * 0.3)} ${f1(-L * 0.2)} ${f1(L * 0.72)} ${f1(-L * 0.12)} ${L} ${f1(L * 0.16)} C${f1(L * 0.7)} ${f1(L * 0.08)} ${f1(L * 0.3)} ${f1(L * 0.1)} 0 0 Z" fill="${col}"/><g stroke="${col}" stroke-width="3" stroke-linecap="round">${leafs}</g></g>`;
  };
  angles.forEach((a, i) => { b += frond(a, 62 + (i % 3) * 8, i % 2 ? "#2e7d32" : "#43a047"); });
  b += `<circle cx="${f1(cx)}" cy="${f1(cy + 4)}" r="${f1(5 * s)}" fill="#8d5a2b"/><circle cx="${f1(cx + 6 * s)}" cy="${f1(cy + 7)}" r="${f1(4.4 * s)}" fill="#7b4a22"/>`;
  return b;
}
function tree(x, y, s = 1, { crown = "#5aa469", kind = "round", blossom, trunk = "#7b5230" } = {}) {
  let b = `<path d="M-7 0 C-5 -20 -5 -40 -4 -64 L4 -64 C5 -40 5 -20 7 0 Z" fill="${trunk}"/>`;
  if (kind === "bare") {
    b += `<g stroke="${trunk}" stroke-linecap="round" fill="none"><path d="M0 -50 C-10 -70 -30 -80 -42 -102" stroke-width="5"/><path d="M0 -58 C8 -80 24 -92 36 -114" stroke-width="5"/><path d="M0 -60 L2 -122" stroke-width="4.6"/><path d="M-22 -80 L-36 -78 M-32 -94 L-28 -110 M18 -86 L32 -82 M27 -100 L22 -116 M1 -98 L-10 -110 M2 -106 L12 -118 M-40 -100 L-50 -104 M34 -112 L42 -120" stroke-width="2.4"/></g>`;
    return C.at(x, y, s, b);
  }
  b += `<path d="M-2 -40 L-20 -62 M2 -48 L18 -70" stroke="${trunk}" stroke-width="5" stroke-linecap="round"/>`;
  const cs = [[-28, -80, 26], [0, -100, 32], [28, -82, 26], [-14, -114, 22], [16, -116, 22], [0, -76, 24]];
  b += `<g fill="${tone(crown, -0.18)}">${cs.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy + 5}" r="${r}"/>`).join("")}</g>`;
  b += `<g fill="${crown}">${cs.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`).join("")}</g>`;
  b += `<g fill="${tone(crown, 0.2)}">${[[-12, -120, 9], [14, -108, 8], [-30, -90, 7], [30, -88, 6]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`).join("")}</g>`;
  if (blossom) {
    const r = rng(17);
    b += `<g fill="${blossom}">${Array.from({ length: 34 }, () => { const a = r() * 2 * Math.PI, d = r() * 40; return `<circle cx="${f1(Math.cos(a) * d * 1.2)}" cy="${f1(-96 + Math.sin(a) * d * 0.8)}" r="${f1(2.2 + r() * 1.6)}"/>`; }).join("")}</g>`;
  }
  return C.at(x, y, s, b);
}
const sailboat = (x, y, s = 1, sail = "#ffffff", hull = "#8e44ad") => C.at(x, y, s, `<path d="M-26 0 L26 0 L18 10 L-18 10 Z" fill="${hull}"/><rect x="-1.5" y="-56" width="3" height="56" fill="#5d4037"/><path d="M2 -54 L2 -4 L30 -4 Z" fill="${sail}"/><path d="M-2 -48 L-2 -4 L-22 -4 Z" fill="${tone(sail, -0.08)}"/>`);
const gull = (x, y, s = 1) => `<path d="M${f1(x - 9 * s)} ${y} Q${f1(x - 4 * s)} ${f1(y - 6 * s)} ${x} ${y} Q${f1(x + 4 * s)} ${f1(y - 6 * s)} ${f1(x + 9 * s)} ${y}" stroke="#455a64" stroke-width="${f1(1.7 * s)}" fill="none" stroke-linecap="round"/>`;
const bird = (x, y, s = 1, c = "#e67e22", flip = false) => C.at(x, y, s, `<ellipse cx="0" cy="0" rx="9" ry="6" fill="${c}"/><circle cx="8" cy="-4" r="5" fill="${c}"/><path d="M12 -5 L18 -3.4 L12 -1.6 Z" fill="#f4d03f"/><circle cx="9.4" cy="-5" r="1.1" fill="#222"/><path d="M-2 -2 C-6 -17 -15 -19 -17 -12 C-13 -8 -8 -4 -2 -2 Z" fill="${tone(c, -0.15)}"/><path d="M-8 1 L-17 5 L-15 -1 Z" fill="${tone(c, -0.2)}"/>`, flip);
const butterfly = (x, y, s = 1, c = "#f39c12") => C.at(x, y, s, `<ellipse cx="-5" cy="-3" rx="5" ry="6.4" fill="${c}" transform="rotate(-24 -5 -3)"/><ellipse cx="5" cy="-3" rx="5" ry="6.4" fill="${c}" transform="rotate(24 5 -3)"/><ellipse cx="-4" cy="5" rx="3.4" ry="4" fill="${tone(c, -0.15)}"/><ellipse cx="4" cy="5" rx="3.4" ry="4" fill="${tone(c, -0.15)}"/><rect x="-1" y="-8" width="2" height="16" rx="1" fill="#3e2723"/>`);
const flower = (x, y, s = 1, c = "#e74c3c") => C.at(x, y, s, `<path d="M0 0 L0 -22" stroke="#4caf50" stroke-width="2"/><ellipse cx="-5" cy="-9" rx="5" ry="2.4" fill="#66bb6a" transform="rotate(-30 -5 -9)"/>${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-29" rx="3.4" ry="5.2" fill="${c}" transform="rotate(${a} 0 -24)"/>`).join("")}<circle cx="0" cy="-24" r="2.8" fill="#ffeb3b"/>`);
const iceCream = (x, y, s = 1, c = "#f48fb1", a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M-6 0 L6 0 L0 18 Z" fill="#e0a85b"/><path d="M-4 3 L3 12 M4 3 L-3 12" stroke="#b9803a" stroke-width="1"/><circle cx="0" cy="-5" r="7.5" fill="${c}"/><circle cx="-3" cy="-8" r="2" fill="#ffffff" opacity=".5"/><path d="M5 -1 q1 5 -1 7" stroke="${c}" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
const bench = (x, y, w = 120, c = "#a0522d") => `<path d="M${x + 10} ${y - 4} V${y + 30} M${x + w - 10} ${y - 4} V${y + 30}" stroke="#37474f" stroke-width="4"/><rect x="${x}" y="${y - 44}" width="${w}" height="9" rx="3" fill="${c}"/><rect x="${x}" y="${y - 31}" width="${w}" height="9" rx="3" fill="${c}"/><rect x="${x - 4}" y="${y - 6}" width="${w + 8}" height="9" rx="3" fill="${tone(c, -0.1)}"/>`;
const dog = (x, y, s = 1, c = "#d4a373") => C.at(x, y, s, `<path d="M-24 -12 C-34 -16 -38 -22 -38 -28" stroke="${c}" stroke-width="4.4" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-9" rx="26" ry="10" fill="${c}"/><rect x="10" y="-7" width="24" height="7" rx="3.5" fill="${tone(c, -0.08)}"/><rect x="-22" y="-5" width="18" height="6" rx="3" fill="${tone(c, -0.08)}"/><circle cx="24" cy="-22" r="11" fill="${c}"/><ellipse cx="34" cy="-18" rx="7.6" ry="5.4" fill="${tone(c, 0.2)}"/><circle cx="40.4" cy="-20" r="2.6" fill="#3e2723"/><path d="M17 -30 C10 -30 10 -16 15 -13 Z" fill="${tone(c, -0.3)}"/><path d="M25 -25 q2 -2 4 0" stroke="#3e2723" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M33 -14 C32 -5 38 -4 39 -12 Z" fill="#ef5350"/>`);
const fire = (x, y, s = 1) => C.at(x, y, s, `<circle cx="0" cy="-16" r="40" fill="${C.glow("#ffb74d")}" opacity=".85"/><rect x="-22" y="-4" width="44" height="8" rx="4" fill="#6d4c41" transform="rotate(12)"/><rect x="-22" y="-4" width="44" height="8" rx="4" fill="#8d6e63" transform="rotate(-12)"/><path d="M-15 -2 C-17 -16 -7 -20 -7 -33 C0 -25 4 -27 4 -40 C13 -27 17 -18 15 -2 Z" fill="#f57c00"/><path d="M-9 -2 C-10 -11 -2 -15 -1 -24 C4 -17 9 -12 8 -2 Z" fill="#ffd54f"/>`);
function thermoV(x, y, h, level, { label, hot = "#e53935", s = 1 } = {}) {
  let t = `<rect x="-7" y="${-h - 4}" width="14" height="${h + 8}" rx="7" fill="#ffffff" stroke="#78909c" stroke-width="2"/>`;
  for (let k = 1; k < 6; k++) t += `<path d="M7 ${f1(-h * k / 6)} h5" stroke="#78909c" stroke-width="1.6"/>`;
  t += `<rect x="-3" y="${f1(-h * level)}" width="6" height="${f1(h * level + 6)}" fill="${hot}"/><circle cx="0" cy="8" r="11" fill="${hot}" stroke="#78909c" stroke-width="2"/>`;
  if (label) t += `<rect x="-28" y="${-h - 44}" width="56" height="30" rx="8" fill="#ffffff" stroke="${hot}" stroke-width="2"/>` + numText(0, -h - 21, 21, label, { fill: hot });
  return C.at(x, y, s, t);
}
const igloo = (x, y, s = 1) => C.at(x, y, s, `<path d="M-64 0 C-64 -70 64 -70 64 0 Z" fill="#f7fbfe"/><path d="M-64 0 C-64 -70 64 -70 64 0" fill="none" stroke="#c7dbea" stroke-width="2"/><g stroke="#c7dbea" stroke-width="1.6" fill="none"><path d="M-60 -18 H60 M-50 -36 H50 M-30 -48 H30"/><path d="M-40 0 V-18 M-10 0 V-18 M20 0 V-18 M50 0 V-18 M-26 -18 V-36 M4 -18 V-36 M34 -18 V-36 M-12 -36 V-48 M14 -36 V-48"/></g><path d="M8 0 C8 -34 52 -34 52 0 Z" fill="#e3eef6"/><path d="M16 0 C16 -24 44 -24 44 0 Z" fill="#37475a"/>`);

// ── people's things ────────────────────────────────────────────────────────
/** A woolly hat (head units, for o.cap). */
const beanie = (c = "#c0392b", pom = "#ffffff") => `<path d="M-12.4 -3 C-13.4 -20 13.4 -20 12.4 -3 Z" fill="${c}"/><path d="M-8 -14 L-7 -4 M-2.6 -16.8 L-2.4 -4 M2.6 -16.8 L2.4 -4 M8 -14 L7 -4" stroke="${tone(c, -0.16)}" stroke-width="1"/><rect x="-13.4" y="-6.6" width="26.8" height="5.8" rx="2.4" fill="${tone(c, -0.2)}"/><circle cx="0" cy="-19.4" r="4.2" fill="${pom}"/>`;
/** A sun cap (head units). */
const sunCap = (c = "#ecf0f1") => `<path d="M-11.6 -5 C-12 -18 12 -18 11.6 -5 Z" fill="${c}"/><path d="M-12 -6 C-6 -8 6 -8 12 -6 C14 -4 20 -3 22 -1 C14 0 2 -3 -12 -3 Z" fill="${tone(c, -0.18)}"/><circle cx="0" cy="-15.6" r="1.4" fill="${tone(c, -0.3)}"/>`;
/** A scarf round the neck (hip units, for o.front); tail −1 hangs left. */
const scarf = (c = "#f1c40f", tail = 1) => `<path d="M-9.8 -53 Q0 -46 9.8 -53 L10.6 -45.6 Q0 -38.6 -10.6 -45.6 Z" fill="${c}"/><path d="M${4 * tail} -46 L${10 * tail} -46 L${12 * tail} -21 L${5 * tail} -21 Z" fill="${tone(c, -0.1)}"/><path d="M${5 * tail} -21 v4 M${7.4 * tail} -21 v4 M${10 * tail} -21 v4 M${12 * tail} -21 v4" stroke="${tone(c, -0.1)}" stroke-width="1.3"/><path d="M-6 -48 h12" stroke="${tone(c, 0.3)}" stroke-width="1.4"/>`;
const mitt = (x, y, c = "#2e86c1") => `<ellipse cx="${x}" cy="${y}" rx="5.6" ry="6.2" fill="${c}"/><ellipse cx="${x + 4}" cy="${y - 2}" rx="2.2" ry="3" fill="${c}"/>`;
/** Hair blown to the left by the wind (head units). */
const windHair = (c) => ({
  behind: `<path d="M8 -17 C-4 -23 -18 -20 -30 -27 C-28 -18 -40 -16 -50 -19 C-42 -11 -40 -6 -49 0 C-38 0 -30 3 -24 8 C-32 11 -36 15 -44 15 C-29 22 -17 18 -10 12 C-10 3 -6 -3 -2 -7 Z" fill="${tone(c, -0.1)}"/>`,
  shade: "",
  front: `<path d="M-11 2 C-12.6 -12 -6.6 -17.6 0 -17.6 C6.6 -17.6 12.6 -12 11 2 C10 -4.6 7 -9 0.6 -9.8 C-5.6 -9.6 -9.4 -5.6 -11 2 Z" fill="${c}"/><g stroke="${c}" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M-10 -9 C-18 -13 -26 -11 -35 -17"/><path d="M-10 -3 C-18 -3 -27 0 -36 -4"/></g><path d="M-6 -14.6 C-2 -16.8 3 -16.6 6.6 -14.2" stroke="${tone(c, 0.3)}" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".55"/>`,
});
/** A parka hood with a fur rim (head units, as a hair set). */
const furHood = (c = "#e67e22", fur = "#f5eee6") => ({
  behind: `<ellipse cx="0" cy="-1" rx="20" ry="22" fill="${tone(c, -0.08)}"/>`,
  shade: "",
  front: `<path d="M0 -21 C12.6 -21 19 -12.6 19 0 C19 12.6 12.6 20 0 20 C-12.6 20 -19 12.6 -19 0 C-19 -12.6 -12.6 -21 0 -21 Z M0 -14.6 C-8 -14.6 -12 -8 -12 0 C-12 9 -7 14 0 14 C7 14 12 9 12 0 C12 -8 8 -14.6 0 -14.6 Z" fill="${fur}" fill-rule="evenodd"/>` + `<g fill="${fur}">${Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * 2 * Math.PI; return `<circle cx="${f1(Math.cos(a) * 18.6)}" cy="${f1(Math.sin(a) * 19.6)}" r="2.6"/>`; }).join("")}</g><g fill="${tone(fur, -0.12)}">${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 2 * Math.PI + 0.2; return `<circle cx="${f1(Math.cos(a) * 15.6)}" cy="${f1(Math.sin(a) * 16.8)}" r="1.4"/>`; }).join("")}</g>`,
});

/** Someone lying back in a deck chair: sitting with straight legs, turned by angle round the hip. */
function lounger(x, y, s, o, { angle = -32, ground, canvas = C.stripes("#2e86c1", "#ffffff", 12, 6), wood = "#b07a48" } = {}) {
  const a = (angle * Math.PI) / 180;
  const rp = (px, py) => [x + s * (px * Math.cos(a) - py * Math.sin(a)), y + s * (px * Math.sin(a) + py * Math.cos(a))];
  const rot = (inner) => `<g transform="rotate(${angle} ${x} ${y})">${inner}</g>`;
  let b = "";
  // the wooden legs to the ground (behind)
  const [bx, by] = rp(-22, 14), [tx, ty] = rp(-22, -92), [fx, fy] = rp(86, 16);
  b += `<g stroke="${wood}" stroke-width="${f1(4.4 * s)}" stroke-linecap="round"><path d="M${f1(tx)} ${f1(ty)} L${f1(bx + 30 * s)} ${ground}"/><path d="M${f1(bx)} ${f1(by)} L${f1(bx - 10 * s)} ${ground}"/><path d="M${f1(fx)} ${f1(fy)} L${f1(fx + 4 * s)} ${ground}"/><path d="M${f1(fx - 46 * s)} ${f1(fy + 6 * s)} L${f1(fx - 50 * s)} ${ground}"/></g>`;
  b += rot(C.at(x, y, s, `<rect x="-26" y="-98" width="52" height="114" rx="9" fill="${canvas}"/><rect x="-26" y="-98" width="52" height="114" rx="9" fill="none" stroke="${wood}" stroke-width="3.4"/><path d="M12 4 L90 6 L90 20 L12 20 Z" fill="${canvas}"/><path d="M12 4 L90 6 M12 20 L90 20" stroke="${wood}" stroke-width="3"/>`));
  const k = P.skinOf(o.skin);
  const feet = `<ellipse cx="70" cy="-4" rx="4.4" ry="7.4" fill="${k.base}" transform="rotate(-8 70 -4)"/><ellipse cx="75" cy="-9" rx="4.4" ry="7.4" fill="${k.shade}" transform="rotate(-8 75 -9)"/>`;
  b += rot(person({ ...o, pose: "sit", x, y, s, shoes: "none", legPts: [[[-6, 0], [34, 2], [68, 4]], [[6, 0], [40, -3], [73, -1]]], front: (o.front || "") + feet }));
  return b;
}

const PICS = [];
const pic = (name, alt, draw, size, view) => PICS.push({ name, alt, draw, size, view });
const SC = {};

// ── تقديم (٢) ١): the weather words ─────────────────────────────────────────
SC.mumtir = () => {
  let b = sky("#6b7b8c", "#b9c4ce");
  b += skyline(238, { c: "#8796a4", seed: 4, mosque: 0.14, win: "#a9b6c2" });
  b += puff(60, 40, 1.35, "#5c6b79") + puff(205, 22, 1.7, "#536170") + puff(350, 44, 1.4, "#5f6d7a") + puff(130, 76, 0.9, "#67747f") + puff(292, 82, 0.8, "#6a7783");
  b += `<rect y="238" width="400" height="62" fill="#5f6b75"/><rect y="238" width="400" height="4" fill="#7c8893"/>`;
  b += `<g fill="#8796a4" opacity=".3">${[18, 74, 150, 262, 330].map((x) => `<rect x="${x}" y="244" width="22" height="22"/>`).join("")}</g>`;
  b += puddle(92, 274, 50) + puddle(330, 288, 40);
  b += rain(-10, 60, 420, 300, 160, { dx: -5, dy: 17, seed: 11 });
  const paper = `<g transform="translate(0 -102) rotate(-4)"><path d="M-40 7 Q-20 -8 0 -2 Q20 -8 40 7 L38 13 Q20 1 0 5 Q-20 1 -38 13 Z" fill="#f4f6f7"/><path d="M-28 3 h14 M7 1 h18 M-26 8 h12 M9 6 h16" stroke="#a6b1b8" stroke-width="1.5"/></g>`;
  const pops = `<g stroke="#e3ecf5" stroke-width="1.5" stroke-linecap="round">${[-30, -12, 8, 26].map((x) => `<path d="M${x} -110 l-3 -6 M${x + 4} -110 l2 -7"/>`).join("")}</g>`;
  b += person({ skin: "mid", hair: "short", hairColor: "#2a1a10", pose: "walk", legPts: [[[-7, -2], [-18, 32], [-40, 52]], [[7, -2], [15, 38], [12, 77]]], x: 214, y: 290, s: 1.05, top: { kind: "shirt", color: "#f0a04b" }, legs: { kind: "trousers", color: "#2c3e50" }, shoes: "formal", look: -0.6, eyes: "closed", mouth: "o", brows: "worried",
    armR: [[17, -40], [33, -66], [25, -97]], armL: [[-17, -40], [-33, -66], [-25, -97]], held: paper, front: pops, shadow: false });
  b += splash(228, 286, 1.1);
  b += rain(-10, 110, 420, 300, 40, { dx: -5, dy: 17, seed: 23, w: 2.2, op: 0.85 });
  return b;
};

SC.asif = () => {
  let b = sky("#8aa5bf", "#dfe7ef");
  b += `<g fill="#ffffff" opacity=".5"><ellipse cx="90" cy="46" rx="110" ry="8"/><ellipse cx="280" cy="30" rx="130" ry="7"/><ellipse cx="330" cy="86" rx="90" ry="6"/><ellipse cx="110" cy="104" rx="80" ry="5"/></g>`;
  b += skyline(246, { c: "#a9b6c2", seed: 6, mosque: null, op: 0.6 });
  b += `<rect y="246" width="400" height="54" fill="#d6c29a"/><rect y="246" width="400" height="4" fill="#c2ad83"/>`;
  b += palm(372, 268, -58, 1, { wind: -1 });
  b += `<g stroke="#7cb342" stroke-width="2.4" stroke-linecap="round" fill="none">${[[300, 268], [372, 264], [26, 292], [96, 284]].map(([x, y]) => `<path d="M${x} ${y} q-6 -8 -16 -10 M${x + 4} ${y} q-4 -12 -14 -16 M${x + 8} ${y} q-2 -10 -10 -14"/>`).join("")}</g>`;
  b += gust(410, 62, 170) + gust(396, 140, 120, { w: 2.4 }) + gust(262, 196, 140) + gust(150, 84, 90, { w: 2 }) + gust(400, 232, 110, { w: 2.4 });
  b += `<g transform="translate(66 166) rotate(-24)"><rect x="-13" y="-9" width="26" height="18" fill="#ffffff"/><path d="M-9 -4 h15 M-9 0 h17 M-9 4 h11" stroke="#b0bec5" stroke-width="1.2"/></g><g transform="translate(30 228) rotate(20) scale(.8)"><rect x="-13" y="-9" width="26" height="18" fill="#fffde7"/><path d="M-9 -4 h15 M-9 0 h17" stroke="#b0bec5" stroke-width="1.2"/></g>`;
  b += leaf(40, 120, 30, "#8bc34a") + leaf(250, 110, -50, "#7cb342") + leaf(110, 210, 70, "#9ccc65") + leaf(360, 180, 10, "#7cb342");
  const sc = `<path d="M-9.8 -53 Q0 -46 9.8 -53 L10.6 -45.6 Q0 -38.6 -10.6 -45.6 Z" fill="#f5b041"/><path d="M-8 -49 C-24 -54 -36 -42 -56 -50 C-50 -42 -60 -36 -68 -38 C-52 -28 -34 -40 -8 -42 Z" fill="#f5b041"/><path d="M-30 -46 l-2 6 M-44 -44 l-2 6" stroke="#e59866" stroke-width="2"/>`;
  b += `<g transform="rotate(8 160 290)">` + person({ kind: "woman", skin: "light", hair: windHair("#5b3a22"), pose: "walk", x: 160, y: 290, s: 1.05, top: { kind: "blouse", color: "#fdebd0" }, outer: { color: "#c0392b", long: true, pockets: true }, legs: { kind: "jeans", color: "#34495e" }, shoes: "sneakers", look: 1, eyes: "closed", mouth: "flat", brows: "worried",
    armR: [[15.6, -40], [30, -52], [17, -68]], rHand: "open", armL: [[-15.6, -40], [-9, -20], [3, -30]], front: sc }) + `</g>`;
  b += gust(300, 252, 110, { op: 0.7 }) + gust(120, 150, 60, { w: 2, op: 0.7, curl: false });
  return b;
};

SC.mushmis = () => {
  let b = sky("#36a3ee", "#c7ecff");
  b += bigSun(334, 60, 28);
  b += puff(96, 58, 0.6) + puff(204, 34, 0.4);
  b += skyline(204, { c: "#e3c9a3", seed: 3, mosque: 0.3, win: "#f6e8d4" });
  b += `<rect y="204" width="400" height="96" fill="${C.tiles("#ead8bd", "#d6c1a2", 30)}"/><rect y="192" width="400" height="16" fill="#f5efe6"/><rect y="190" width="400" height="5" fill="#d9cbb8"/>`;
  // laundry drying in the sun
  b += `<path d="M20 114 V194 M170 120 V194" stroke="#8d6e63" stroke-width="3"/><path d="M20 118 Q95 140 170 124" stroke="#6d4c41" stroke-width="1.4" fill="none"/>`;
  b += `<path d="M38 124 L62 128 L64 160 L36 158 Z" fill="#e74c3c"/><path d="M74 130 L100 133 L98 152 L94 152 L92 142 L88 152 L84 152 Z" fill="#3498db"/><path d="M110 133 L138 131 L140 166 L112 168 Z" fill="#f4d03f"/><path d="M146 128 L162 126 L163 146 L147 147 Z" fill="#ffffff"/>`;
  b += `<g fill="#6d4c41">${[[40, 124], [60, 128], [76, 130], [98, 133], [112, 133], [136, 131], [148, 128], [160, 126]].map(([x, y]) => `<rect x="${x - 1.5}" y="${y - 4}" width="3" height="7"/>`).join("")}</g>`;
  b += T.plant(372, 262, 1.25) + T.plant(26, 274, 1.05, "#8e5a3c", "#3f9b5e");
  b += `<rect x="296" y="246" width="40" height="5" rx="2" fill="#ffffff"/><path d="M302 251 L298 280 M330 251 L334 280" stroke="#ffffff" stroke-width="3"/>` + T.glass(316, 245, "#f7dc6f", 1.1) + `<rect x="318" y="220" width="2" height="16" fill="#e74c3c" transform="rotate(14 319 228)"/>`;
  b += lounger(214, 246, 1.02, { skin: "tan", hair: "short", hairColor: "#1b1b1b", facial: "mustache", glasses: "sun", top: { kind: "polo", color: "#1abc9c" }, legs: { kind: "trousers", color: "#34495e" }, mouth: "smile", tilt: 18,
    armR: [[17, -40], [26, -22], [40, -10]], armL: [[-17, -40], [-32, -60], [-18, -82]], held: "" }, { ground: 286 });
  return b;
};

SC.barid = () => {
  let b = sky("#a5b5c4", "#e3e9ef");
  b += `<circle cx="312" cy="62" r="22" fill="#f6f8f9" opacity=".7"/>` + puff(282, 74, 1.2, "#c3ccd5") + puff(110, 44, 1.1, "#cad2da");
  b += skyline(234, { c: "#aab5bf", seed: 15, mosque: 0.52, op: 0.75 });
  b += `<rect y="234" width="400" height="66" fill="#d5dde3"/><g fill="#eef3f6">${[[60, 262, 40], [210, 292, 60], [350, 270, 36]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="5"/>`).join("")}</g>`;
  b += tree(34, 252, 0.95, { kind: "bare" }) + tree(380, 246, 0.8, { kind: "bare" });
  b += fire(262, 276, 1.05);
  b += `<path d="M300 268 C298 248 312 242 334 242 C356 242 366 250 364 268 Z" fill="#8d8f91"/><path d="M306 252 C314 246 330 245 340 248" stroke="#b0b3b5" stroke-width="3" fill="none"/>`;
  // a man crouching by the fire (facing left)
  b += person({ skin: "mid", hair: "short", hairColor: "#2a1a10", facial: "mustache", pose: "sit", flip: true, x: 330, y: 244, s: 1.04, legPts: [[[-6, 0], [22, -14], [22, 26]], [[6, 0], [30, -16], [32, 24]]],
    top: { kind: "sweater", color: "#c0392b" }, outer: { color: "#34495e" }, legs: { kind: "trousers", color: "#5d4037" }, shoes: "formal", shoeColor: "#3e2723", look: 1, eyes: "closed", mouth: "smile", cap: beanie("#f39c12", "#ffffff"),
    armR: [[17, -40], [40, -30], [58, -36]], rHand: "open", armL: [[-17, -40], [14, -26], [52, -26]], lHand: "open", front: scarf("#27ae60", -1) });
  // a woman (with a headscarf, as in the book) blowing on her hands
  b += person({ kind: "woman", skin: "light", hijab: { color: "#8e7cc3" }, pose: "walk", x: 126, y: 292, s: 1.04, top: { kind: "sweater", color: "#a1887f" }, outer: { color: "#6d4c41", long: true, pockets: true }, legs: { kind: "longskirt", color: "#4e342e" }, shoes: "formal", shoeColor: "#3e2723", look: 0.5, eyes: "closed", mouth: "o", brows: "worried",
    armR: [[15.6, -40], [19, -50], [5, -59]], armL: [[-15.6, -40], [-19, -50], [-5, -59]], front: breath(14, -64, 1, 0.9) + shiver(-30, -46, -1) + shiver(30, -46, 1) });
  b += breath(306, 186, -1, 0.9);
  return b;
};

SC.mutrib = () => {
  let b = sky("#cf9455", "#f1cc96");
  b += `<circle cx="306" cy="66" r="24" fill="#fff3dc" opacity=".55"/>`;
  b += skyline(238, { c: "#b98149", seed: 9, op: 0.45, mosque: 0.2 });
  b += `<rect y="238" width="400" height="62" fill="#c89660"/>`;
  b += puff(150, 120, 2.4, "#e2b47c", { op: 0.35 }) + puff(60, 222, 1.8, "#d8a466", { op: 0.75 }) + puff(360, 216, 1.6, "#dcab70", { op: 0.75 });
  b += specks(0, 0, 400, 300, 240, { seed: 5 });
  b += gust(400, 70, 160, { c: "#a86d34", op: 0.55 }) + gust(380, 150, 110, { c: "#a86d34", op: 0.5, w: 2.4 }) + gust(150, 110, 90, { c: "#b07a43", op: 0.5, w: 2.2 }) + gust(120, 250, 100, { c: "#a86d34", op: 0.5 });
  const cloth = `<path d="M-11 -64 L11 -64 L13 -48 L-11 -50 Z" fill="#fdfefe"/><path d="M-11 -50 L-16 -36 L-6 -46 Z" fill="#ecf0f1"/>`;
  const caseB = `<rect x="-38" y="4" width="26" height="20" rx="3" fill="#6d4c41"/><path d="M-30 4 v-4 h10 v4" stroke="#4e342e" stroke-width="2" fill="none"/>`;
  b += person({ skin: "light", hair: "side", hairColor: "#3b2a20", pose: "walk", x: 200, y: 292, s: 1.06, glasses: "sun", top: { kind: "suit", color: "#b9a37e", tie: "#c0392b", shirt: "#ffffff" }, legs: { kind: "trousers", color: "#9c8763" }, shoes: "formal", brows: "worried", mouth: "flat",
    armR: [[17, -40], [26, -48], [8, -56]], held: cloth + caseB, armL: [[-17, -40], [-24, -16], [-25, 4]] });
  b += specks(0, 0, 400, 300, 90, { seed: 19, op: 0.6 }) + `<rect width="400" height="300" fill="#e0b57d" opacity=".16"/>`;
  b += gust(320, 236, 120, { c: "#a86d34", op: 0.45, w: 2.6 });
  return b;
};

SC.harr = () => {
  let b = sky("#ff8f3c", "#ffe0a8");
  b += bigSun(318, 66, 38, { core: "#ffca28", ray: "#ff7043", glowC: "#ffe082", n: 16, long: 2 });
  b += skyline(224, { c: "#e7b072", seed: 8, mosque: 0.66, win: "#f4cf9c" });
  b += `<rect y="224" width="400" height="76" fill="#efc38a"/><rect y="224" width="400" height="4" fill="#d9a86b"/>`;
  b += [40, 120, 180, 270, 350].map((x, i) => heatWave(x, 222 + (i % 2) * 6, 40)).join("");
  b += `<ellipse cx="70" cy="270" rx="64" ry="9" fill="#b57b3f" opacity=".35"/>` + palm(52, 264, 8, 0.95);
  b += dog(54, 276, 0.95);
  b += `<rect x="364" y="200" width="5" height="84" fill="#90a4ae"/>` + thermoV(366, 214, 84, 0.94, { label: "٤٠°", s: 0.9 });
  const kerchief = `<path d="M-4 -92 C4 -98 18 -96 24 -90 L22 -72 C16 -76 6 -75 -2 -70 Z" fill="#ffffff"/><path d="M4 -90 C10 -92 16 -90 20 -86 M2 -80 C8 -82 14 -80 18 -78" stroke="#d6eaf8" stroke-width="1.4" fill="none"/>`;
  const bottle = `<rect x="-31" y="-6" width="11" height="27" rx="3.6" fill="#aed6f1" opacity=".95"/><rect x="-29" y="-11" width="7" height="6" rx="1" fill="#2e86c1"/><rect x="-31" y="4" width="11" height="7" fill="#2e86c1" opacity=".5"/>`;
  b += person({ skin: "tan", hair: "short", hairColor: "#1b1b1b", facial: "stubble", pose: "stand", x: 214, y: 290, s: 1.07, top: { kind: "tshirt", color: "#5dade2" }, legs: { kind: "trousers", color: "#c8b28a" }, shoes: "sneakers", eyes: "closed", mouth: "open", brows: "worried",
    armR: [[17, -40], [35, -58], [14, -84]], rHand: "open", held: kerchief + bottle, armL: [[-17, -40], [-27, -18], [-25, 4]],
    front: `<ellipse cx="-10" cy="-30" rx="5" ry="7" fill="#000" opacity=".08"/>` + drop(-22, -86, 1.1) + drop(-28, -70) + drop(24, -64, 0.9) + drop(-16, -100, 0.8) });
  return b;
};

SC.ghaim = () => {
  let b = sky("#8e9cab", "#d6dde3");
  b += puff(60, 48, 1.7, "#b9c3cc") + puff(240, 38, 2, "#aab5bf") + puff(384, 68, 1.5, "#b5bfc8") + puff(146, 98, 1.2, "#dfe4e8") + puff(320, 112, 1.1, "#e6eaed") + puff(16, 114, 1, "#d4dade");
  b += skyline(234, { c: "#9eabb6", seed: 12, mosque: 0.8, op: 0.8 });
  b += `<rect y="234" width="400" height="66" fill="#8fa77c"/><path d="M120 300 L182 234 L238 234 L330 300 Z" fill="#cbbfa8"/>`;
  b += tree(62, 262, 1.05, { crown: "#5b8c5a" });
  b += bench(300, 262, 84, "#8d6e63");
  const umb = `<path d="M-26 4 L-34 74" stroke="#1f2d3a" stroke-width="3.4" stroke-linecap="round"/><path d="M-27 12 L-19 56 L-33 70 L-35 22 Z" fill="#1f618d"/><path d="M-28 14 L-28 60" stroke="#154360" stroke-width="1.2"/><path d="M-26 4 q-1 -8 6 -8" stroke="#1f2d3a" stroke-width="3" fill="none"/>`;
  b += person({ skin: "light", hair: "side", hairColor: "#5d4037", pose: "walk", x: 214, y: 292, s: 1.05, top: { kind: "sweater", color: "#16a085" }, outer: { color: "#2e4053" }, legs: { kind: "jeans", color: "#34495e" }, shoes: "sneakers", look: -0.6, lookY: -2.2, mouth: "flat", brows: "worried",
    armL: [[-17, -40], [-26, -18], [-26, 4]], held: umb, armR: [[17, -40], [26, -18], [24, 4]] });
  return b;
};

SC["barid-jiddan"] = () => {
  let b = sky("#8fb8dc", "#e6f1fa");
  b += `<path d="M-10 206 L64 114 L114 154 L188 82 L266 160 L330 106 L410 192 L410 230 L-10 230 Z" fill="#b6cde2"/><path d="M64 114 L50 132 L62 128 L72 138 L82 126 L94 136 Z M188 82 L166 108 L180 104 L190 116 L200 102 L214 110 Z M330 106 L312 126 L326 122 L336 132 L346 120 L358 128 Z" fill="#ffffff"/>`;
  b += `<rect y="210" width="400" height="90" fill="#f3f8fc"/><path d="M0 238 Q100 224 200 240 T400 234" stroke="#d6e6f2" stroke-width="10" fill="none"/>`;
  b += igloo(90, 240, 1);
  b += `<path d="M262 300 L280 268 L410 262 L410 300 Z" fill="#4f86b4"/><path d="M262 300 L280 268 L410 262" stroke="#ffffff" stroke-width="5" fill="none"/><path d="M300 290 l30 -4 l10 8 l-36 4 Z" fill="#e3eef6"/>`;
  b += snow(0, 0, 400, 300, 80, { seed: 5 });
  b += `<rect x="358" y="196" width="5" height="70" fill="#78909c"/>` + thermoV(360, 214, 74, 0.08, { label: "-١٥°", hot: "#2e86c1", s: 0.9 });
  const hug = mitt(-12, -30, "#2e86c1") + mitt(12, -28, "#2e86c1");
  b += person({ skin: "light", hair: furHood("#e67e22"), pose: "stand", x: 224, y: 290, s: 1.08, top: { kind: "sweater", color: "#d35400" }, outer: { color: "#e67e22", long: true, pockets: true }, legs: { kind: "trousers", color: "#5d4037" }, shoes: "formal", shoeColor: "#4e342e", eyes: "closed", mouth: "grin", brows: "worried",
    armR: [[17, -40], [9, -26], [-12, -30]], rHand: "none", armL: [[-17, -40], [-9, -24], [12, -28]], lHand: "none",
    front: hug + `<circle cx="0.6" cy="-63" r="2.6" fill="#ef5350"/>` + shiver(-34, -60, -1) + shiver(34, -60, 1) + breath(10, -58, 1, 0.9) });
  b += snow(0, 0, 400, 300, 26, { seed: 9, big: 0.4 });
  return b;
};

SC.dafi = () => {
  let b = sky("#ffc477", "#fff0d4");
  b += bigSun(330, 94, 30, { core: "#ffd54f", ray: "#ffb74d", n: 12, long: 1.7 });
  b += puff(90, 56, 0.6, "#fff6e8") + puff(210, 40, 0.42, "#fff6e8");
  b += `<path d="M0 214 Q100 176 220 204 T400 194 L400 300 L0 300 Z" fill="#b3cf86"/><rect y="238" width="400" height="62" fill="#9cc070"/>`;
  b += tree(52, 250, 1.05, { crown: "#6aa84f" });
  b += [[120, 284, "#e74c3c"], [100, 292, "#f4d03f"], [352, 288, "#ec407a"], [372, 280, "#ffffff"]].map(([x, y, c]) => flower(x, y, 0.8, c)).join("");
  b += bench(150, 252, 150, "#b5651d");
  b += person({ skin: "mid", hair: "short", hairColor: "#1b1b1b", facial: "mustache", pose: "sitFront", x: 192, y: 248, s: 0.98, top: { kind: "polo", color: "#2e86c1" }, legs: { kind: "trousers", color: "#5d6d7e" }, shoes: "formal", look: 0.7, eyes: "happy", mouth: "grin",
    armR: [[17, -40], [28, -20], [26, -34]], held: iceCream(26, -44, 1.1, "#ffffff"), armL: [[-17, -40], [-22, -18], [-10, -6]] });
  b += person({ kind: "girl", skin: "mid", hair: WOMEN_HAIR.ponytail("#3e2723"), pose: "sitFront", x: 262, y: 252, s: 0.82, top: { kind: "tshirt", color: "#f06292" }, legs: { kind: "skirt", color: "#7e57c2" }, shoes: "sneakers", shoeColor: "#ffffff", look: -0.6, eyes: "happy", mouth: "chew",
    armL: [[-15.6, -40], [-20, -24], [-8, -44]], held: iceCream(-8, -54, 1.05, "#f48fb1", -10), armR: [[15.6, -40], [20, -18], [10, -6]] });
  b += gull(120, 60, 1) + gull(150, 74, 0.8);
  return b;
};

SC.mutadil = () => {
  let b = sky("#7cc4ec", "#e2f4fc");
  b += bigSun(64, 58, 21, { n: 12, long: 1.7 }) + puff(176, 50, 0.8) + puff(330, 38, 0.9);
  b += `<rect y="150" width="400" height="76" fill="${C.vgrad("#4aa3d8", "#86c9ea")}"/><path d="M0 150 H400" stroke="#e3f2fd" stroke-width="2"/>`;
  b += `<g stroke="#ffffff" stroke-width="1.6" fill="none" opacity=".7">${[[30, 172], [150, 186], [250, 166], [340, 200], [80, 206]].map(([x, y]) => `<path d="M${x} ${y} q6 -4 12 0 q6 4 12 0"/>`).join("")}</g>`;
  b += sailboat(300, 190, 0.95, "#ffffff", "#c0392b") + sailboat(130, 168, 0.5, "#fdebd0", "#2e86c1");
  b += `<rect y="224" width="400" height="76" fill="#eadcc3"/><rect y="222" width="400" height="5" fill="#7f8c8d"/><rect y="210" width="400" height="3" fill="#95a5a6"/><g fill="#7f8c8d">${Array.from({ length: 14 }, (_, i) => `<rect x="${i * 30 + 4}" y="210" width="3" height="14"/>`).join("")}</g>`;
  b += `<g fill="#d4c4a6">${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 54}" y="262" width="50" height="2"/>`).join("")}</g>`;
  b += palm(356, 266, 8, 0.9) + `<rect x="34" y="150" width="4" height="78" fill="#37474f"/><path d="M36 150 q12 0 14 10" stroke="#37474f" stroke-width="4" fill="none"/><ellipse cx="50" cy="162" rx="6" ry="4" fill="#fff59d"/>`;
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.long("#3e2723"), pose: "walk", x: 180, y: 292, s: 1.05, top: { kind: "tshirt", color: "#f48fb1" }, outer: { color: "#b2dfdb" }, legs: { kind: "jeans", color: "#3f51b5" }, shoes: "sneakers", look: 0.8, eyes: "happy", mouth: "smile", bag: "#a1887f",
    armR: [[15.6, -40], [22, -18], [24, 4]], armL: [[-15.6, -40], [-22, -18], [-22, 4]] });
  b += gull(240, 80, 1.1) + gull(266, 96, 0.8) + gull(110, 108, 0.7);
  return b;
};

// ── تقديم (٢) ٣): the four seasons ──────────────────────────────────────────
SC["season-sayf"] = () => {
  let b = sky("#4fb5f0", "#cdeefe");
  b += bigSun(62, 56, 26) + puff(250, 44, 0.7) + puff(360, 70, 0.45);
  b += `<rect y="150" width="400" height="70" fill="${C.vgrad("#1e88c7", "#5fb8e6")}"/><g stroke="#ffffff" stroke-width="1.6" fill="none" opacity=".7">${[[40, 176], [180, 168], [330, 196], [120, 202]].map(([x, y]) => `<path d="M${x} ${y} q6 -4 12 0 q6 4 12 0"/>`).join("")}</g>`;
  b += sailboat(306, 192, 1.05, "#ffffff", "#e74c3c");
  b += `<path d="M0 212 Q200 198 400 214 L400 300 L0 300 Z" fill="#f3d9a4"/><path d="M0 214 Q200 200 400 216" stroke="#ffffff" stroke-width="4" fill="none" opacity=".7"/>`;
  // the beach umbrella
  b += `<path d="M104 120 L112 270" stroke="#795548" stroke-width="4"/><path d="M40 136 C52 96 156 84 176 118 Z" fill="${C.stripes("#e74c3c", "#ffffff", 22, 11)}"/><path d="M40 136 C52 96 156 84 176 118" stroke="#c0392b" stroke-width="2" fill="none"/>`;
  b += `<ellipse cx="112" cy="276" rx="66" ry="8" fill="#d9b77a" opacity=".6"/>`;
  b += `<g transform="translate(330 270)"><path d="M-24 0 L24 0 L24 -20 L18 -20 L18 -28 L12 -28 L12 -20 L4 -20 L4 -34 L-4 -34 L-4 -20 L-12 -20 L-12 -28 L-18 -28 L-18 -20 L-24 -20 Z" fill="#e0b46c"/><path d="M0 -34 V-46" stroke="#5d4037" stroke-width="1.6"/><path d="M0 -46 L10 -42 L0 -38 Z" fill="#e74c3c"/></g>`;
  b += `<g transform="translate(372 282)"><circle r="11" fill="#f4d03f"/><path d="M-11 0 A11 11 0 0 1 0 -11 L0 0 Z" fill="#e74c3c"/><path d="M0 11 A11 11 0 0 1 -11 0 L0 0 Z" fill="#3498db"/></g>`;
  b += lounger(156, 232, 1.05, { skin: "tan", hair: "curly", hairColor: "#2a1a10", glasses: "sun", top: { kind: "tshirt", color: "#ffffff", fill: C.stripes("#ffffff", "#1abc9c", 8, 4) }, legs: { kind: "shorts", color: "#e67e22" }, mouth: "smile", eyes: "happy", tilt: 16,
    armR: [[17, -40], [30, -62], [10, -84]], armL: [[-17, -40], [-32, -62], [-12, -86]] }, { ground: 280, canvas: C.stripes("#f39c12", "#ffffff", 12, 6) });
  return b;
};

SC["season-kharif"] = () => {
  let b = sky("#e9b98a", "#f9e7d1");
  b += puff(90, 50, 0.9, "#fbefe2") + puff(300, 36, 0.7, "#fbefe2");
  b += `<rect y="238" width="400" height="62" fill="#c99d63"/><g fill="#d35400" opacity=".75">${[[40, 258], [70, 266], [330, 262], [360, 254], [210, 286]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="5"/>`).join("")}</g>`;
  b += tree(300, 252, 1.3, { crown: "#e07b39" }) + tree(48, 244, 0.85, { crown: "#c0592b" });
  const r = rng(31), cols = ["#e67e22", "#d35400", "#f1c40f", "#c0392b", "#a04000"];
  b += Array.from({ length: 34 }, () => leaf(r() * 400, 40 + r() * 230, r() * 360, cols[Math.floor(r() * 5)], 0.9 + r() * 0.5)).join("");
  b += gust(410, 80, 170) + gust(380, 160, 130, { w: 2.4 }) + gust(260, 220, 140) + gust(150, 120, 80, { w: 2, curl: false });
  b += person({ skin: "light", hair: "messy", hairColor: "#6d4c41", pose: "walk", x: 176, y: 292, s: 1.05, top: { kind: "sweater", color: "#2c3e50", fill: C.stripes("#2c3e50", "#34495e", 10, 4) }, legs: { kind: "jeans", color: "#5d6d7e" }, shoes: "sneakers", look: 1, eyes: "wide", mouth: "o", brows: "up",
    armR: [[17, -40], [34, -54], [40, -72]], rHand: "open", armL: [[-17, -40], [-26, -18], [-20, 2]] });
  b += leaf(140, 190, 40, "#e67e22", 1.4) + leaf(232, 150, -20, "#f1c40f", 1.3) + gust(240, 262, 110, { op: 0.7 });
  return b;
};

SC["season-shita"] = () => {
  let b = sky("#74808d", "#b7c1ca");
  b += puff(70, 36, 1.4, "#5f6b77") + puff(230, 26, 1.7, "#58636e") + puff(370, 48, 1.3, "#636e79");
  b += skyline(236, { c: "#8a97a3", seed: 21, mosque: 0.75, win: "#f7dc6f" });
  b += `<rect y="236" width="400" height="64" fill="#5f6b75"/><rect y="236" width="400" height="4" fill="#7c8893"/>`;
  b += tree(36, 250, 0.85, { kind: "bare", trunk: "#4e342e" });
  b += `<rect x="342" y="120" width="5" height="128" fill="#37474f"/><path d="M344 122 q16 -4 18 12" stroke="#37474f" stroke-width="5" fill="none"/><path d="M352 134 L372 134 L368 144 L356 144 Z" fill="#fff59d"/><path d="M354 144 L346 236 L380 236 L370 144 Z" fill="#fff59d" opacity=".18"/>`;
  b += puddle(110, 280, 46) + puddle(300, 290, 36);
  b += rain(-10, 60, 420, 300, 150, { dx: -3, dy: 17, seed: 13 });
  const umbrella = `<path d="M24 -24 L24 -150" stroke="#37474f" stroke-width="2.6"/><path d="M-36 -120 C-30 -182 78 -182 84 -120 Q69 -128 54 -120 Q39 -128 24 -120 Q9 -128 -6 -120 Q-21 -128 -36 -120 Z" fill="#2e86c1"/><path d="M24 -168 L-6 -120 M24 -168 L54 -120" stroke="#1f618d" stroke-width="1.6" fill="none"/><path d="M24 -168 V-176" stroke="#37474f" stroke-width="3"/>`;
  b += person({ skin: "light", hair: "short", hairColor: "#3b2a20", pose: "walk", x: 196, y: 292, s: 1.04, top: { kind: "shirt", color: "#ecf0f1" }, outer: { color: "#c9a66b", long: true, pockets: true }, legs: { kind: "trousers", color: "#4e342e" }, shoes: "formal", shoeColor: "#212121", look: 0.6, mouth: "smile", eyes: "open",
    armR: [[17, -40], [26, -42], [24, -60]], held: umbrella, armL: [[-17, -40], [-26, -18], [-24, 4]], front: scarf("#922b21", 1), shadow: false });
  b += splash(214, 290, 0.9) + rain(-10, 140, 420, 300, 30, { dx: -3, dy: 17, seed: 29, w: 2.2 });
  return b;
};

SC["season-rabi"] = () => {
  let b = sky("#8ed0f5", "#e8f7ff");
  b += bigSun(340, 52, 22, { n: 12, long: 1.7 }) + puff(120, 46, 0.7) + puff(236, 70, 0.5);
  b += `<path d="M0 200 Q120 168 240 196 T400 186 L400 300 L0 300 Z" fill="#a5d6a7"/><rect y="236" width="400" height="64" fill="#81c784"/>`;
  b += tree(96, 246, 1.25, { crown: "#66bb6a", blossom: "#f8bbd0" });
  const fc = ["#e74c3c", "#f4d03f", "#ec407a", "#ffffff", "#ab47bc", "#ff7043"];
  const r = rng(41);
  b += Array.from({ length: 22 }, (_, i) => flower(10 + i * 18 + r() * 8, 268 + r() * 28, 0.7 + r() * 0.3, fc[i % 6])).join("");
  b += bird(170, 92, 1.05, "#e67e22") + bird(60, 70, 0.7, "#3498db") + bird(352, 150, 0.8, "#e74c3c", true);
  b += butterfly(330, 200, 1.1, "#f39c12") + butterfly(46, 214, 0.9, "#ab47bc");
  b += person({ skin: "light", hair: "side", hairColor: "#2a1a10", pose: "walk", x: 262, y: 288, s: 1.04, top: { kind: "shirt", color: "#f5f5f5", fill: C.checks("#f5f5f5", "#c0392b", 10) }, legs: { kind: "trousers", color: "#5d6d7e" }, shoes: "sneakers", look: -0.8, lookY: -1.5, eyes: "happy", mouth: "grin",
    armR: [[17, -40], [26, -18], [26, 4]], armL: [[-17, -40], [-34, -54], [-48, -64]], lHand: "point" });
  return b;
};

const WEATHER_ALT = {
  mumtir: "Regen: Ein Mann läuft mit einer Zeitung über dem Kopf durch den Regen.",
  asif: "Sturm: Eine Frau kämpft gegen den Wind, die Palme biegt sich, Blätter und Papier fliegen.",
  mushmis: "Sonne: Ein Mann liegt mit Sonnenbrille im Liegestuhl auf der Dachterrasse, die Wäsche trocknet.",
  barid: "Kalt: Eine Frau mit Kopftuch und Mantel haucht in ihre Hände, ein Mann wärmt sich am Feuer.",
  mutrib: "Staub: Ein Mann mit Sonnenbrille hält sich ein Tuch vor den Mund, die Luft ist voller Staub.",
  harr: "Heiß: Die Sonne brennt, 40 Grad; ein Mann wischt sich den Schweiß ab, der Hund liegt im Schatten.",
  ghaim: "Bewölkt: Graue Wolken; ein Mann mit Schirm schaut zum Himmel.",
  "barid-jiddan": "Sehr kalt: Schnee und Eis, –15 Grad; ein Mann im Parka zittert vor einem Iglu.",
  dafi: "Warm: Vater und Tochter sitzen auf einer Bank im Park und essen Eis.",
  mutadil: "Mild: Eine junge Frau spaziert an der Strandpromenade, Segelboote auf dem Meer.",
  "season-sayf": "Sommer: Ein Mann liegt am Strand im Liegestuhl, ein Segelboot auf dem Meer.",
  "season-kharif": "Herbst: Der Wind bläst die bunten Blätter von den Bäumen, ein Mann staunt.",
  "season-shita": "Winter: Es regnet, ein Mann im Mantel geht mit Schirm über die nasse Straße.",
  "season-rabi": "Frühling: Blumen, ein blühender Baum und Vögel; ein Mann zeigt auf einen Vogel.",
};
for (const [id, alt] of Object.entries(WEATHER_ALT)) pic(`w-${id}`, alt, SC[id]);

// ── تدريب (١): two weathers in one picture (١ right, ٢ left) ───────────────
const PAIRS = [["mutrib", "harr"], ["ghaim", "mumtir"], ["asif", "barid"], ["mutadil", "harr"]];
PAIRS.forEach(([a, b2], n) => pic(`w-pair-${n + 1}`, `Zwei Bilder: rechts (1) ${WEATHER_ALT[a].split(":")[0]}, links (2) ${WEATHER_ALT[b2].split(":")[0]}.`, () => {
  let s = `<rect width="800" height="300" fill="#ffffff"/>`;
  s += `<g clip-path="${C.clip(`<path d="M0 0 L404 0 L390 300 L0 300 Z"/>`)}">${SC[b2]()}</g>`;
  s += `<g clip-path="${C.clip(`<path d="M410 0 L800 0 L800 300 L396 300 Z"/>`)}"><g transform="translate(400 0)">${SC[a]()}</g></g>`;
  s += `<path d="M407 0 L393 300" stroke="#ffffff" stroke-width="8"/>`;
  s += C.at(768, 34, 1.3, T.numberBadge(0, 0, "١")) + C.at(32, 34, 1.3, T.numberBadge(0, 0, "٢"));
  return s;
}, [800, 300]));

// ── تقديم (٢) ٢): the thermometer ───────────────────────────────────────────
pic("thermometer", "Ein Thermometer von –15 bis 45 Grad: 0 sehr kalt, 10 kalt, 20 mild, 30 warm, 40 heiß. Es zeigt 30 Grad.", () => {
  const X = (t) => 210 + (t + 15) * 15;
  const hg = C.def("hgTemp", (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d6eaf8"/><stop offset=".45" stop-color="#f4f9f4"/><stop offset="1" stop-color="#fde3cf"/></linearGradient>`);
  let b = `<rect width="1200" height="410" rx="28" fill="url(#${hg})"/>`;
  b += C.arText(1164, 58, 34, "كَمْ دَرَجَةُ الْحَرَارَةِ؟", { anchor: "start", weight: "bold", fill: "#14595c" });
  b += C.arText(36, 56, 24, "دَرَجَةٌ مِئَوِيَّةٌ", { anchor: "end", fill: "#5d6d7e" }) + `<text x="36" y="84" font-family="Arial, sans-serif" font-size="22" fill="#5d6d7e">°C</text>`;
  // icons over the zones
  b += flake(X(-5), 108, 20, "#2e86c1") + flake(X(-5) - 40, 120, 10, "#5dade2") + flake(X(-5) + 42, 98, 12, "#5dade2");
  b += puff(X(10), 112, 0.62, "#b0bec5") + rain(X(10) - 26, 126, X(10) + 30, 140, 8, { color: "#5dade2", dx: -3, dy: 9, w: 2.4, op: 1, seed: 3 });
  b += bigSun(X(20) + 14, 96, 16, { n: 10, long: 1.6 }) + puff(X(20) - 8, 116, 0.5, "#ffffff", { shade: "#cfd8dc" });
  b += bigSun(X(30), 106, 20, { n: 12, long: 1.7 });
  b += bigSun(X(40), 106, 24, { core: "#ffca28", ray: "#ff7043", glowC: "#ffe082", n: 14, long: 1.8 });
  // the numbers
  [-15, -10, -5, 0, 10, 20, 30, 40].forEach((t) => {
    const txt = t < 0 ? `-${String(-t).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d])}` : String(t).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
    b += numText(X(t), 176, t % 10 ? 22 : 30, txt, { fill: t % 10 ? "#7f8c8d" : "#2f2a26" });
  });
  // the tube, the bulb and the red line up to 30
  b += `<rect x="${X(-15) - 30}" y="196" width="${X(45) - X(-15) + 50}" height="40" rx="20" fill="#ffffff" stroke="#90a4ae" stroke-width="3"/>`;
  for (let t = -15; t <= 45; t += 5) b += `<path d="M${X(t)} 196 v${t % 10 ? 9 : 15}" stroke="#78909c" stroke-width="${t % 10 ? 2 : 3}"/>`;
  b += `<rect x="${X(-15) - 40}" y="208" width="${X(30) - X(-15) + 40}" height="16" rx="8" fill="#e53935"/><rect x="${X(-15) - 30}" y="210" width="${X(30) - X(-15) + 26}" height="4" rx="2" fill="#ffffff" opacity=".45"/>`;
  b += `<circle cx="${X(-15) - 52}" cy="216" r="34" fill="#e53935" stroke="#90a4ae" stroke-width="3"/><circle cx="${X(-15) - 62}" cy="204" r="9" fill="#ffffff" opacity=".45"/>`;
  b += `<path d="M${X(30)} 186 l-10 -12 h20 Z" fill="#e53935"/>`;
  // the zones
  b += "<!--zones-->";
  const Z = [[-15, 5, "بَارِد جِدًّا", "#2e86c1"], [5, 15, "بَارِد", "#5dade2"], [15, 25, "مُعْتَدِل", "#27ae60"], [25, 35, "دَافِئ", "#f39c12"], [35, 45, "حَارّ", "#e74c3c"]];
  for (const [t0, t1, word, c] of Z) b += `<rect x="${X(t0) + 4}" y="256" width="${X(t1) - X(t0) - 8}" height="54" rx="27" fill="${c}"/>` + C.arText((X(t0) + X(t1)) / 2, 293, 32, word, { weight: "bold", fill: "#ffffff" });
  // the examples: a dashed line from the scale (behind the zones) to a badge and the words
  const ex = (t, badge, word, c) => `<path d="M${X(t)} 238 V318" stroke="${c}" stroke-width="2.4" stroke-dasharray="5 4"/>`;
  const exFront = (t, badge, word, c) => `<circle cx="${X(t)}" cy="${f1(216)}" r="7" fill="#ffffff" stroke="${c}" stroke-width="3"/><circle cx="${X(t)}" cy="336" r="21" fill="${c}"/>` + numText(X(t), 344, 21, badge, { fill: "#ffffff" }) + C.arText(X(t), 386, 25, word, { weight: "bold", fill: c });
  const EX = [[-4, "-٤", "أَرْبَعَةٌ تَحْتَ الصِّفْرِ", "#1f618d"], [30, "٣٠", "ثَلَاثُونَ دَرَجَةً", "#c0392b"]];
  b = b.replace("<!--zones-->", EX.map((e) => ex(...e)).join(""));
  b += EX.map((e) => exFront(...e)).join("");
  b += C.arText(X(0), 146, 22, "صِفْر", { weight: "bold", fill: "#1f618d" });
  return b;
}, [1200, 410]);

// ── تدريب (٥): the weather symbols of the report ────────────────────────────
pic("w-symbols", "Die Wetterzeichen des Wetterberichts: sonnig, bewölkt, Regen, Schnee, Sturm, heiß.", () => {
  let b = `<rect width="960" height="600" rx="28" fill="#eef6fb"/>`;
  const cards = [
    ["مُشْمِس", () => bigSun(0, 0, 42)],
    ["غَائِم", () => puff(-30, 20, 0.9, "#cfd8dc", { shade: "#90a4ae" }) + puff(22, -4, 1.05, "#eceff1", { shade: "#b0bec5" })],
    ["مُمْطِر", () => puff(0, -12, 1.15, "#90a4ae", { shade: "#607d8b" }) + rain(-46, 24, 50, 56, 12, { color: "#2e86c1", dx: -5, dy: 15, w: 3.4, op: 1, seed: 8 })],
    ["ثَلْج", () => puff(0, -12, 1.15, "#cfd8dc", { shade: "#90a4ae" }) + flake(-30, 40, 9, "#5dade2") + flake(4, 52, 9, "#5dade2") + flake(36, 36, 9, "#5dade2")],
    ["عَاصِف", () => gust(60, -20, 110, { c: "#5d6d7e", w: 5, op: 1 }) + gust(70, 12, 130, { c: "#78909c", w: 5, op: 1 }) + gust(40, 44, 80, { c: "#5d6d7e", w: 5, op: 1, curl: false })],
    ["حَارّ", () => bigSun(-12, -4, 34, { core: "#ffca28", ray: "#ff7043", glowC: "#ffe082", n: 14, long: 1.8 }) + thermoV(52, 34, 70, 0.92, { s: 0.8 })],
  ];
  cards.forEach(([word, icon], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const cx = 800 - col * 320, cy = 160 + row * 284;
    b += `<rect x="${cx - 140}" y="${cy - 128}" width="280" height="256" rx="26" fill="#cfdfe9"/><rect x="${cx - 144}" y="${cy - 134}" width="288" height="256" rx="26" fill="#ffffff"/>`;
    b += `<g transform="translate(${cx} ${cy - 30})">${icon()}</g>`;
    b += C.arText(cx, cy + 90, 46, word, { weight: "bold", fill: "#14595c" });
  });
  return b;
}, [960, 600]);

// ── تدريب (٦): Salwa and Emad in the office; Emad thinks of Tokyo ───────────
const EMAD = { skin: "light", hair: "side", hairColor: "#2a1a10", facial: "mustache" };
const SALWA = { kind: "woman", skin: "fair", hair: WOMEN_HAIR.long("#2b1a12") };
pic("salwa-imad", "Im Büro an der Kaffeemaschine: Emad und Salwa trinken Kaffee. Emad denkt an seine Reise: Er steht im Schnee in Tokio, im Mantel, mit Mütze, Schal und Handschuhen.", () => {
  let b = `<rect width="1200" height="640" fill="${C.vgrad("#f4f1ea", "#e7e1d3")}"/>`;
  b += `<rect y="520" width="1200" height="120" fill="#b8a48a"/><rect y="516" width="1200" height="8" fill="#9c886d"/>`;
  // the window and the city
  b += T.windowView(830, 70, 300, 210, { sky: "day", city: true, frame: "#ffffff" });
  // the calendar: December
  b += `<g transform="translate(700 92)"><rect x="-56" y="0" width="112" height="128" rx="6" fill="#ffffff" stroke="#d5d8dc" stroke-width="2"/><rect x="-56" y="0" width="112" height="34" rx="6" fill="#c0392b"/>${C.arText(0, 25, 20, "دِيسَمْبِر", { weight: "bold", fill: "#ffffff" })}<g fill="#bdc3c7">${Array.from({ length: 20 }, (_, i) => `<rect x="${-46 + (i % 5) * 20}" y="${46 + Math.floor(i / 5) * 18}" width="12" height="9" rx="2"/>`).join("")}</g><circle cx="-2" cy="86" r="11" fill="none" stroke="#e74c3c" stroke-width="3"/><circle cx="0" cy="-6" r="5" fill="#7f8c8d"/></g>`;
  // the desk with a computer and a phone (right, behind)
  b += `<rect x="880" y="380" width="300" height="20" rx="4" fill="#8d6e63"/><rect x="896" y="400" width="14" height="120" fill="#6d4c41"/><rect x="1150" y="400" width="14" height="120" fill="#6d4c41"/><rect x="1000" y="400" width="150" height="90" fill="#795548"/><rect x="1030" y="420" width="90" height="6" rx="3" fill="#a1887f"/><rect x="1030" y="450" width="90" height="6" rx="3" fill="#a1887f"/>`;
  b += `<rect x="1010" y="280" width="130" height="90" rx="6" fill="#37474f"/><rect x="1018" y="288" width="114" height="74" rx="3" fill="#80deea"/><rect x="1064" y="370" width="20" height="12" fill="#546e7a"/><rect x="1044" y="378" width="60" height="5" rx="2" fill="#546e7a"/>`;
  b += `<path d="M904 372 h46 l-6 -14 h-34 Z" fill="#263238"/><rect x="910" y="344" width="34" height="10" rx="5" fill="#263238"/>` + `<rect x="956" y="350" width="16" height="30" rx="3" fill="#5dade2"/><path d="M960 350 l-4 -14 M966 350 l2 -16" stroke="#e74c3c" stroke-width="2.4"/>`;
  b += T.plant(1150, 380, 1.1);
  // the coffee corner (left, in front)
  b += `<rect x="0" y="430" width="360" height="22" rx="4" fill="#ecf0f1"/><rect x="0" y="452" width="344" height="188" fill="#d5dbdb"/><path d="M114 452 V640 M228 452 V640" stroke="#bfc6c8" stroke-width="3"/><circle cx="98" cy="546" r="5" fill="#95a5a6"/><circle cx="130" cy="546" r="5" fill="#95a5a6"/><circle cx="244" cy="546" r="5" fill="#95a5a6"/>`;
  b += `<g transform="translate(150 430)"><rect x="-60" y="-120" width="120" height="120" rx="12" fill="#37474f"/><rect x="-48" y="-104" width="96" height="30" rx="6" fill="#263238"/><circle cx="-26" cy="-89" r="6" fill="#e74c3c"/><circle cx="-6" cy="-89" r="6" fill="#2ecc71"/><rect x="12" y="-96" width="28" height="14" rx="3" fill="#4dd0e1"/><rect x="-30" y="-60" width="60" height="14" rx="4" fill="#90a4ae"/><rect x="-12" y="-46" width="24" height="10" fill="#455a64"/><path d="M-14 -2 L-12 -28 L12 -28 L14 -2 Z" fill="#ffffff"/><rect x="-66" y="-2" width="132" height="6" rx="3" fill="#263238"/></g>`;
  b += mugAt(52, 428, "#e74c3c") + `<g transform="translate(286 428)"><path d="M-16 0 L-14 -34 L14 -34 L16 0 Z" fill="#d7ccc8"/><rect x="-16" y="-40" width="32" height="8" rx="3" fill="#8d6e63"/>${C.arText(0, -12, 12, "سُكَّر", { fill: "#5d4037", weight: "bold" })}</g>` + `<ellipse cx="236" cy="430" rx="22" ry="5" fill="#ffffff"/><ellipse cx="236" cy="428" rx="14" ry="3" fill="#ecf0f1"/>`;
  // Emad (left) and Salwa (right) with their cups
  const cup = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M-6 -6 L6 -6 L5 7 L-5 7 Z" fill="${c}"/><path d="M6 -3 q5 0 4 4 q-1 3 -5 2" stroke="${c}" stroke-width="1.6" fill="none"/><ellipse cx="0" cy="-6" rx="6" ry="1.6" fill="#6d4c41"/></g>`;
  b += person({ ...EMAD, pose: "stand", x: 470, y: 600, s: 2.0, top: { kind: "suit", color: "#7f8c8d", tie: "#922b21", shirt: "#ffffff" }, legs: { kind: "trousers", color: "#626567" }, shoes: "formal", look: 0.8, mouth: "grin", eyes: "happy",
    armR: [[17, -40], [28, -22], [20, -30]], held: cup(22, -36, "#ffffff"), armL: [[-17, -40], [-24, -16], [-22, 4]] });
  b += person({ ...SALWA, pose: "stand", x: 760, y: 600, s: 2.0, top: { kind: "blouse", color: "#c0392b" }, outer: { color: "#34495e" }, legs: { kind: "trousers", color: "#2c3e50" }, shoes: "heels", look: -0.8, mouth: "open", eyes: "open", brows: "up",
    armL: [[-15.6, -40], [-26, -22], [-18, -32]], held: cup(-20, -38, "#f5b041"), armR: [[15.6, -40], [22, -18], [22, 2]] });
  b += steamAt(515, 342) + steamAt(720, 338);
  // the thought cloud: Emad in the snow in Tokyo
  b += thought(250, 158, 220, 132, [452, 250]);
  let t = sky("#9fb4c8", "#dfe8f0");
  t += `<path d="M110 190 L200 92 L290 190 Z" fill="#7f97b0"/><path d="M200 92 L176 118 L188 116 L196 126 L206 114 L214 122 L224 118 Z" fill="#ffffff"/>`;
  t += `<g fill="#5d4037"><rect x="318" y="120" width="8" height="70"/><rect x="354" y="120" width="8" height="70"/><path d="M306 112 Q340 104 374 112 L376 120 L304 120 Z"/><rect x="312" y="128" width="56" height="6"/></g>`;
  t += `<g fill="#455a64"><path d="M40 190 L40 150 L28 150 L50 132 L72 150 L60 150 L60 190 Z"/><path d="M30 148 Q50 140 70 148" stroke="#ffffff" stroke-width="3" fill="none"/></g>`;
  t += `<rect y="188" width="400" height="112" fill="#f5f9fc"/><path d="M0 214 Q200 200 400 218" stroke="#dce8f1" stroke-width="8" fill="none"/>`;
  t += snow(0, 0, 400, 300, 70, { seed: 33 });
  t += person({ ...EMAD, pose: "stand", x: 200, y: 252, s: 0.98, top: { kind: "sweater", color: "#7f8c8d" }, outer: { color: "#5d4037", long: true, pockets: true }, legs: { kind: "trousers", color: "#3e2723" }, shoes: "formal", shoeColor: "#212121", eyes: "closed", mouth: "grin", brows: "worried", cap: beanie("#c0392b"),
    armR: [[17, -40], [9, -26], [-12, -30]], rHand: "none", armL: [[-17, -40], [-9, -24], [12, -28]], lHand: "none",
    front: scarf("#f4d03f", 1) + mitt(-12, -30, "#2c3e50") + mitt(12, -28, "#2c3e50") + shiver(-36, -62, -1) + shiver(36, -62, 1) + breath(10, -58, 1, 0.9) });
  t += C.arText(96, 112, 28, "طُوكْيُو", { weight: "bold", fill: "#c0392b" });
  b += `<g clip-path="${C.clip(`<ellipse cx="250" cy="158" rx="190" ry="114"/>`)}"><g transform="translate(40 2) scale(1.05)">${t}</g></g>`;
  b += nameTag(470, 628, "عِمَاد", 1.2) + nameTag(760, 628, "سَلْوَى", 1.2);
  return b;
}, [1200, 640]);

/** A thought cloud with three small bubbles running down to tailTo (as in l18). */
function thought(cx, cy, rx, ry, tailTo, { fill = "#ffffff", line = "#cfdbe3" } = {}) {
  const n = 18, rr = Math.min(rx, ry) * 0.3;
  const bumps = Array.from({ length: n }, (_, i) => { const t = (i / n) * 2 * Math.PI; return [cx + Math.cos(t) * rx * 0.9, cy + Math.sin(t) * ry * 0.88, rr * (i % 2 ? 0.9 : 1.08)]; });
  const [tx, ty] = tailTo;
  const sx = cx + (tx - cx) * 0.5, sy = cy + ry * 0.95;
  const tail = [[0.3, 16], [0.62, 11], [0.92, 7]].map(([t, r]) => [sx + (tx - sx) * t, sy + (ty - sy) * t, r]);
  const shape = (e) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx * 0.92 + e}" ry="${ry * 0.9 + e}"/>` + bumps.map(([x, y, r]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r + e)}"/>`).join("") + tail.map(([x, y, r]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r + e)}"/>`).join("");
  return `<g fill="${line}">${shape(4)}</g><g fill="${fill}">${shape(0)}</g>`;
}
function mugAt(x, y, c) { return `<g transform="translate(${x} ${y})"><path d="M-12 0 L-12 -26 L12 -26 L12 0 Z" fill="${c}"/><path d="M12 -20 q10 0 10 8 q0 8 -10 8" stroke="${c}" stroke-width="4" fill="none"/></g>`; }
function steamAt(x, y) { return `<g fill="none" stroke="#b0bec5" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M${x - 5} ${y} q-5 -8 0 -16 q5 -8 0 -16"/><path d="M${x + 6} ${y - 4} q-5 -8 0 -16 q5 -8 0 -16"/></g>`; }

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
module.exports = { PICS, DIR, ALT, SC, H: { rng, sky, nameTag, numText, puff, bigSun, rain, flake, snow, specks, gust, leaf, drop, breath, shiver, heatWave, puddle, splash, skyline, palm, tree, sailboat, gull, bird, butterfly, flower, iceCream, bench, dog, fire, thermoV, igloo, beanie, sunCap, scarf, mitt, windHair, furHood, lounger, thought } };
