// Rooms, furniture and things for the lesson pictures.
const { f1, tone, vgrad, glow, stripes, dots, checks, tiles, clip, smooth } = require("./core.cjs");

// ── rooms ──────────────────────────────────────────────────────────────────
/** A room: wall (gradient), baseboard, floor (wood or tiles). */
function room(w, h, { wall = "#fbeed6", floorY = 236, floor = "wood", floorColor } = {}) {
  let s = `<rect width="${w}" height="${floorY}" fill="${vgrad(tone(wall, 0.25), tone(wall, -0.04))}"/>`;
  if (floor === "wood") {
    const c = floorColor || "#c99a6b";
    s += `<rect y="${floorY}" width="${w}" height="${h - floorY}" fill="${c}"/>`;
    for (let i = 0, y = floorY + 12; y < h; i++, y += 14) {
      s += `<path d="M0 ${y} H${w}" stroke="${tone(c, -0.1)}" stroke-width="1.2"/>`;
      for (let x = (i * 47) % 90; x < w; x += 90) s += `<path d="M${x} ${y - 12} v12" stroke="${tone(c, -0.1)}" stroke-width="1.2"/>`;
    }
  } else if (floor === "tiles") {
    const c = floorColor || "#e8e2d6";
    s += `<rect y="${floorY}" width="${w}" height="${h - floorY}" fill="${tiles(c, tone(c, -0.12), 26)}"/>`;
  } else if (floor === "checker") {
    const c = floorColor || "#eeeeee";
    s += `<rect y="${floorY}" width="${w}" height="${h - floorY}" fill="${checks(c, "#7f8c8d", 24)}"/>`;
  } else {
    s += `<rect y="${floorY}" width="${w}" height="${h - floorY}" fill="${floorColor || "#d9c7a8"}"/>`;
  }
  s += `<rect y="${floorY - 6}" width="${w}" height="7" fill="${tone(wall, -0.22)}"/>`;
  return s;
}

const SKIES = {
  day: ["#8fcbf0", "#d4eefc"],
  dawn: ["#9fc9ea", "#ffc98a"],
  noon: ["#7cc3f0", "#c9ecff"],
  dusk: ["#f6a96b", "#ffd9a0"],
  night: ["#1d2b53", "#3b4f8a"],
};
/** A window with a sky (day/dawn/dusk/night), an optional sun or moon and curtains. */
function windowView(x, y, w, h, { sky = "day", curtains, frame = "#ffffff", sun = true, city = false } = {}) {
  const [a, b] = SKIES[sky] || SKIES.day;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${vgrad(a, b)}"/>`;
  const cl = clip(`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`);
  s += `<g clip-path="${cl}">`;
  if (sky === "night") s += `<circle cx="${x + w * 0.72}" cy="${y + h * 0.3}" r="${f1(Math.min(w, h) * 0.12)}" fill="#fdf5c9"/>` + [[0.2, 0.2], [0.4, 0.45], [0.15, 0.6], [0.55, 0.15], [0.85, 0.6]].map(([u, v]) => `<circle cx="${f1(x + w * u)}" cy="${f1(y + h * v)}" r="1.2" fill="#fff"/>`).join("");
  else if (sun) {
    const sy = sky === "dawn" || sky === "dusk" ? y + h * 0.92 : y + h * 0.28;
    s += `<circle cx="${f1(x + w * 0.5)}" cy="${f1(sy)}" r="${f1(Math.min(w, h) * 0.22)}" fill="${glow("#fff6c4")}"/><circle cx="${f1(x + w * 0.5)}" cy="${f1(sy)}" r="${f1(Math.min(w, h) * 0.13)}" fill="#ffe27a"/>`;
  }
  if (city) s += `<path d="M${x} ${y + h} L${x} ${y + h * 0.72} L${x + w * 0.18} ${y + h * 0.72} L${x + w * 0.18} ${y + h * 0.6} L${x + w * 0.36} ${y + h * 0.6} L${x + w * 0.36} ${y + h * 0.78} L${x + w * 0.56} ${y + h * 0.78} L${x + w * 0.56} ${y + h * 0.66} L${x + w * 0.78} ${y + h * 0.66} L${x + w * 0.78} ${y + h * 0.75} L${x + w} ${y + h * 0.75} L${x + w} ${y + h} Z" fill="${sky === "night" ? "#2c3a66" : "#c9b79c"}" opacity=".8"/>`;
  else if (sky !== "night") s += `<path d="M${x} ${y + h} L${x} ${y + h * 0.86} Q${x + w * 0.3} ${y + h * 0.74} ${x + w * 0.55} ${y + h * 0.84} T${x + w} ${y + h * 0.8} L${x + w} ${y + h} Z" fill="#9ccf8f" opacity=".85"/>`;
  s += `</g>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="none" stroke="${frame}" stroke-width="5"/><path d="M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}" stroke="${frame}" stroke-width="3.4"/>`;
  s += `<rect x="${x - 5}" y="${y + h - 1}" width="${w + 10}" height="6" rx="2" fill="${tone(frame === "#ffffff" ? "#e8d3b5" : frame, 0)}"/>`;
  if (curtains) {
    const c = curtains;
    s += `<path d="M${x - 14} ${y - 10} H${x + w + 14}" stroke="#7b5230" stroke-width="4" stroke-linecap="round"/>`;
    s += `<path d="M${x - 10} ${y - 9} C${x - 4} ${y + h * 0.4} ${x - 4} ${y + h * 0.8} ${x - 12} ${y + h + 14} L${x + 10} ${y + h + 14} C${x + 14} ${y + h * 0.7} ${x + 12} ${y + h * 0.3} ${x + 8} ${y - 9} Z" fill="${c}"/>`;
    s += `<path d="M${x + w + 10} ${y - 9} C${x + w + 4} ${y + h * 0.4} ${x + w + 4} ${y + h * 0.8} ${x + w + 12} ${y + h + 14} L${x + w - 10} ${y + h + 14} C${x + w - 14} ${y + h * 0.7} ${x + w - 12} ${y + h * 0.3} ${x + w - 8} ${y - 9} Z" fill="${c}"/>`;
    s += `<path d="M${x - 2} ${y} C${x + 2} ${y + h * 0.5} ${x} ${y + h * 0.8} ${x - 4} ${y + h + 10} M${x + w + 2} ${y} C${x + w - 2} ${y + h * 0.5} ${x + w} ${y + h * 0.8} ${x + w + 4} ${y + h + 10}" stroke="${tone(c, -0.15)}" stroke-width="1.4" fill="none"/>`;
  }
  return s;
}
/** Morning light falling from a window onto the floor. */
const lightBeam = (x1, x2, yTop, x3, x4, yBottom, color = "#fff6d6", op = 0.3) => `<path d="M${x1} ${yTop} L${x2} ${yTop} L${x4} ${yBottom} L${x3} ${yBottom} Z" fill="${color}" opacity="${op}"/>`;

/** A wall clock showing h:m. */
function wallClock(cx, cy, r, h, m, frame = "#6d4c41") {
  let s = `<circle cx="${cx + 2}" cy="${cy + 3}" r="${r}" fill="#000" opacity=".08"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="${frame}" stroke-width="${f1(r * 0.13)}"/>`;
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const r1 = r * (i % 3 ? 0.76 : 0.66), r2 = r * 0.84;
    s += `<path d="M${f1(cx + r1 * Math.sin(a))} ${f1(cy - r1 * Math.cos(a))} L${f1(cx + r2 * Math.sin(a))} ${f1(cy - r2 * Math.cos(a))}" stroke="#4e342e" stroke-width="${i % 3 ? f1(r * 0.045) : f1(r * 0.085)}" stroke-linecap="round"/>`;
  }
  const am = (m * Math.PI) / 30, ah = (((h % 12) + m / 60) * Math.PI) / 6;
  s += `<path d="M${cx} ${cy} L${f1(cx + r * 0.48 * Math.sin(ah))} ${f1(cy - r * 0.48 * Math.cos(ah))}" stroke="#263238" stroke-width="${f1(r * 0.11)}" stroke-linecap="round"/>`;
  s += `<path d="M${cx} ${cy} L${f1(cx + r * 0.72 * Math.sin(am))} ${f1(cy - r * 0.72 * Math.cos(am))}" stroke="#263238" stroke-width="${f1(r * 0.065)}" stroke-linecap="round"/>`;
  return s + `<circle cx="${cx}" cy="${cy}" r="${f1(r * 0.08)}" fill="#c0392b"/>`;
}

/** A small framed picture (landscape). */
const framePic = (x, y, w, h, frame = "#8d6e63") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${frame}"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" fill="#cfe8f5"/><path d="M${x + 5} ${y + h - 5} L${x + w * 0.32} ${y + h * 0.45} L${x + w * 0.5} ${y + h * 0.66} L${x + w * 0.68} ${y + h * 0.38} L${x + w - 5} ${y + h - 5} Z" fill="#7cb57f"/><circle cx="${x + w * 0.76}" cy="${y + h * 0.3}" r="${f1(h * 0.09)}" fill="#ffd45c"/>`;

/** A potted plant (bottom centre x,y). */
function plant(x, y, s = 1, pot = "#c0703c", leaf = "#5aa469") {
  const L = (a, l) => `<path d="M0 0 C${f1(l * 0.3 * Math.cos(a - 0.4))} ${f1(-l * 0.5)} ${f1(l * Math.cos(a))} ${f1(-l * Math.sin(a) - 4)} ${f1(l * Math.cos(a))} ${f1(-l * Math.sin(a))} C${f1(l * 0.6 * Math.cos(a))} ${f1(-l * 0.4)} ${f1(l * 0.2 * Math.cos(a + 0.4))} ${f1(-l * 0.1)} 0 0 Z"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><g transform="translate(0 -22)" fill="${leaf}">${[[0.5, 34], [1.1, 40], [1.6, 44], [2.1, 38], [2.7, 32], [1.35, 28]].map(([a, l]) => L(a, l)).join("")}</g><path d="M-13 -24 L13 -24 L10 0 L-10 0 Z" fill="${pot}"/><rect x="-14.5" y="-27" width="29" height="5" rx="2" fill="${tone(pot, -0.12)}"/></g>`;
}

// ── furniture ──────────────────────────────────────────────────────────────
/** An armchair seen from the front; the sitter's hip goes at (x,y). Returns { back, front }. */
function armchair(x, y, color = "#c0573e", s = 1) {
  const d = tone(color, -0.15), l = tone(color, 0.12);
  const T = (inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
  return {
    back: T(`<rect x="-38" y="-72" width="76" height="80" rx="18" fill="${d}"/><rect x="-30" y="-66" width="60" height="64" rx="14" fill="${color}"/><rect x="-36" y="-2" width="72" height="22" rx="8" fill="${l}"/><rect x="-36" y="18" width="72" height="22" rx="6" fill="${d}"/><rect x="-32" y="38" width="7" height="10" rx="2" fill="#6b4423"/><rect x="25" y="38" width="7" height="10" rx="2" fill="#6b4423"/>`),
    front: T(`<rect x="-46" y="-22" width="16" height="60" rx="8" fill="${color}"/><rect x="30" y="-22" width="16" height="60" rx="8" fill="${tone(color, -0.06)}"/><rect x="-46" y="-22" width="16" height="9" rx="4.5" fill="${l}"/><rect x="30" y="-22" width="16" height="9" rx="4.5" fill="${l}"/>`),
  };
}

/** A sofa from the front; returns { back, front } (seat top at y). */
function sofa(x, y, w = 150, color = "#5b8fcb") {
  const d = tone(color, -0.15), l = tone(color, 0.12);
  return {
    back: `<rect x="${x - w / 2}" y="${y - 70}" width="${w}" height="78" rx="16" fill="${d}"/><rect x="${x - w / 2 + 8}" y="${y - 62}" width="${w / 2 - 12}" height="60" rx="12" fill="${color}"/><rect x="${x + 4}" y="${y - 62}" width="${w / 2 - 12}" height="60" rx="12" fill="${color}"/><rect x="${x - w / 2 + 4}" y="${y - 2}" width="${w - 8}" height="22" rx="8" fill="${l}"/><rect x="${x - w / 2 + 2}" y="${y + 18}" width="${w - 4}" height="22" rx="6" fill="${d}"/>`,
    front: `<rect x="${x - w / 2 - 12}" y="${y - 26}" width="20" height="64" rx="9" fill="${color}"/><rect x="${x + w / 2 - 8}" y="${y - 26}" width="20" height="64" rx="9" fill="${tone(color, -0.06)}"/>`,
  };
}

/** A dining/office chair seen from the side (the sitter faces dir); hip at (x,y). Returns { back, front }. */
function chair(x, y, color = "#a5713f", dir = 1) {
  const bx = x - 26 * dir;
  return {
    back: `<rect x="${bx - 4}" y="${y - 52}" width="8" height="96" rx="3" fill="${tone(color, -0.15)}"/><rect x="${dir > 0 ? bx - 4 : bx - 16}" y="${y - 50}" width="20" height="30" rx="6" fill="${color}"/>`,
    front: `<rect x="${x - 18}" y="${y + 6}" width="44" height="7" rx="3" fill="${color}" transform="${dir < 0 ? `translate(${2 * x - 8} 0) scale(-1 1)` : ""}"/><rect x="${x + 20 * dir - 3}" y="${y + 12}" width="6" height="32" fill="${tone(color, -0.15)}"/><rect x="${bx - 3}" y="${y + 12}" width="6" height="32" fill="${tone(color, -0.15)}"/>`,
  };
}

/** A table seen from the front: top surface at y, centred at x. */
function table(x, y, w, h = 70, { color = "#b07a48", cloth } = {}) {
  let s = "";
  if (cloth) {
    s += `<path d="M${x - w / 2 - 4} ${y} L${x + w / 2 + 4} ${y} L${x + w / 2 + 10} ${y + 34} L${x - w / 2 - 10} ${y + 34} Z" fill="${cloth}"/>`;
    s += `<rect x="${x - w / 2 + 10}" y="${y + 34}" width="8" height="${h - 34}" fill="${tone(color, -0.2)}"/><rect x="${x + w / 2 - 18}" y="${y + 34}" width="8" height="${h - 34}" fill="${tone(color, -0.2)}"/>`;
    s += `<rect x="${x - w / 2 - 4}" y="${y - 6}" width="${w + 8}" height="8" rx="3" fill="${typeof cloth === "string" && cloth.startsWith("#") ? tone(cloth, 0.1) : cloth}"/>`;
  } else {
    s += `<rect x="${x - w / 2 + 8}" y="${y + 6}" width="8" height="${h - 6}" fill="${tone(color, -0.2)}"/><rect x="${x + w / 2 - 16}" y="${y + 6}" width="8" height="${h - 6}" fill="${tone(color, -0.2)}"/>`;
    s += `<rect x="${x - w / 2}" y="${y - 6}" width="${w}" height="14" rx="3" fill="${color}"/><rect x="${x - w / 2}" y="${y + 4}" width="${w}" height="4" fill="${tone(color, -0.15)}"/>`;
  }
  return s;
}

/** A bed seen from the side, headboard on the left (or right with dir -1). Returns { back, front }. */
function bed(x, y, w = 250, { frame = "#8d5a2b", blanket = "#48a999", blanketPattern, dir = 1 } = {}) {
  // x,y: top of the mattress at the head end
  const hx = dir > 0 ? x - 26 : x + w;
  const bk = blanketPattern || blanket;
  const back = `<path d="M${hx} ${y + 50} L${hx} ${y - 56} C${hx} ${y - 72} ${hx + 26} ${y - 72} ${hx + 26} ${y - 56} L${hx + 26} ${y + 50} Z" fill="${frame}"/><path d="M${hx + 5} ${y + 44} L${hx + 5} ${y - 50} C${hx + 5} ${y - 60} ${hx + 21} ${y - 60} ${hx + 21} ${y - 50} L${hx + 21} ${y + 44} Z" fill="${tone(frame, 0.12)}"/>`
    + `<rect x="${x - 10}" y="${y + 12}" width="${w + 10}" height="32" rx="6" fill="${tone(frame, 0.12)}"/><rect x="${dir > 0 ? x + w - 12 : x - 26}" y="${y + 6}" width="16" height="42" rx="4" fill="${frame}"/>`
    + `<rect x="${x - 6}" y="${y}" width="${w}" height="16" rx="7" fill="#fdfdfd"/>`
    + `<path d="${dir > 0 ? `M${x + 2} ${y - 18} C${x} ${y - 30} ${x + 58} ${y - 32} ${x + 60} ${y - 18} L${x + 60} ${y + 6} L${x + 2} ${y + 6} Z` : `M${x + w - 2} ${y - 18} C${x + w} ${y - 30} ${x + w - 58} ${y - 32} ${x + w - 60} ${y - 18} L${x + w - 60} ${y + 6} L${x + w - 2} ${y + 6} Z`}" fill="#ffffff" stroke="#e3e6e8" stroke-width="2"/>`;
  const fx = dir > 0 ? x + 36 : x - 6, fw = w - 30;
  const front = `<path d="M${fx} ${y + 10} C${fx + 10} ${y - 6} ${fx + fw * 0.4} ${y - 10} ${fx + fw * 0.8} ${y - 6} C${fx + fw - 6} ${y - 4} ${fx + fw} ${y + 2} ${fx + fw} ${y + 12} L${fx + fw} ${y + 38} L${fx} ${y + 38} Z" fill="${bk}"/>`
    + `<path d="M${fx} ${y + 10} C${fx + 10} ${y - 6} ${fx + fw * 0.4} ${y - 10} ${fx + fw * 0.8} ${y - 6} C${fx + fw - 6} ${y - 4} ${fx + fw} ${y + 2} ${fx + fw} ${y + 12} L${fx + fw} ${y + 16} C${fx + fw * 0.6} ${y + 6} ${fx + fw * 0.3} ${y + 6} ${fx} ${y + 18} Z" fill="#eef8f5" opacity=".9"/>`;
  return { back, front };
}

function nightstand(x, y, { lamp = true, clock: alarm } = {}) {
  let s = `<rect x="${x}" y="${y}" width="52" height="50" rx="3" fill="#a5713f"/><rect x="${x}" y="${y}" width="52" height="7" rx="2" fill="#8a5d30"/><rect x="${x + 6}" y="${y + 14}" width="40" height="14" rx="2" fill="#b98250"/><circle cx="${x + 26}" cy="${y + 21}" r="2.2" fill="#6b4423"/>`;
  if (lamp) s += `<rect x="${x + 12}" y="${y - 22}" width="6" height="22" fill="#6b4423"/><path d="M${x + 2} ${y - 22} L${x + 28} ${y - 22} L${x + 23} ${y - 44} L${x + 7} ${y - 44} Z" fill="#f7d9b3"/>`;
  if (alarm) s += `<circle cx="${x + 40}" cy="${y - 9}" r="8" fill="#e74c3c"/><circle cx="${x + 40}" cy="${y - 9}" r="6" fill="#fff"/><path d="M${x + 40} ${y - 9} v-4 M${x + 40} ${y - 9} h3" stroke="#333" stroke-width="1.2"/><path d="M${x + 34} ${y - 16} l-2 -2 M${x + 46} ${y - 16} l2 -2" stroke="#e74c3c" stroke-width="2.4" stroke-linecap="round"/>`;
  return s;
}

/** A wardrobe (front). */
const wardrobe = (x, y, w = 90, h = 150, c = "#b98250") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}"/><rect x="${x + 6}" y="${y + 8}" width="${w / 2 - 9}" height="${h - 16}" rx="3" fill="${tone(c, 0.08)}"/><rect x="${x + w / 2 + 3}" y="${y + 8}" width="${w / 2 - 9}" height="${h - 16}" rx="3" fill="${tone(c, 0.08)}"/><circle cx="${x + w / 2 - 6}" cy="${y + h / 2}" r="2.4" fill="#6b4423"/><circle cx="${x + w / 2 + 6}" cy="${y + h / 2}" r="2.4" fill="#6b4423"/><rect x="${x - 3}" y="${y - 6}" width="${w + 6}" height="8" rx="2" fill="${tone(c, -0.15)}"/>`;

/** A bathroom sink with a mirror above it. */
function sink(x, y, { mirror = true, water = false } = {}) {
  let s = "";
  if (mirror) s += `<rect x="${x - 40}" y="${y - 112}" width="80" height="78" rx="38" fill="#cfe7f2" stroke="#b0bec5" stroke-width="4"/><path d="M${x - 22} ${y - 92} L${x - 6} ${y - 108} M${x - 18} ${y - 80} L${x + 6} ${y - 104}" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`;
  s += `<rect x="${x - 9}" y="${y + 18}" width="18" height="${80}" rx="5" fill="#eceff1"/>`;
  s += `<path d="M${x - 50} ${y} L${x + 50} ${y} C${x + 48} ${y + 24} ${x + 30} ${y + 30} ${x} ${y + 30} C${x - 30} ${y + 30} ${x - 48} ${y + 24} ${x - 50} ${y} Z" fill="#ffffff"/><rect x="${x - 54}" y="${y - 6}" width="108" height="9" rx="4" fill="#f4f6f7"/>`;
  s += `<path d="M${x + 6} ${y - 6} L${x + 6} ${y - 22} Q${x + 6} ${y - 28} ${x} ${y - 28} L${x - 12} ${y - 28}" stroke="#b0bec5" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if (water) s += `<path d="M${x - 12} ${y - 25} Q${x - 14} ${y - 12} ${x - 12} ${y - 4}" stroke="#7fc8f0" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  return s;
}

/** A television on a low cabinet; screen colourful. */
function tv(x, y, w = 110, { on = true } = {}) {
  const h = w * 0.6;
  let s = `<rect x="${x - w / 2 - 14}" y="${y + h + 4}" width="${w + 28}" height="36" rx="4" fill="#8d6e63"/><rect x="${x - w / 2 - 8}" y="${y + h + 12}" width="${(w + 16) / 2 - 4}" height="22" rx="2" fill="#a1887f"/><rect x="${x + 4}" y="${y + h + 12}" width="${(w + 16) / 2 - 4}" height="22" rx="2" fill="#a1887f"/>`;
  s += `<rect x="${x - 6}" y="${y + h - 2}" width="12" height="8" fill="#37474f"/><rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="5" fill="#263238"/>`;
  if (on) s += `<rect x="${x - w / 2 + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" rx="2" fill="${vgrad("#7ec8f2", "#c8ecff")}"/><path d="M${x - w / 2 + 5} ${y + h - 5} L${x - w * 0.2} ${y + h * 0.45} L${x} ${y + h * 0.7} L${x + w * 0.2} ${y + h * 0.35} L${x + w / 2 - 5} ${y + h - 5} Z" fill="#4caf7d"/><circle cx="${x + w * 0.28}" cy="${y + h * 0.28}" r="${f1(h * 0.1)}" fill="#ffe27a"/>`;
  else s += `<rect x="${x - w / 2 + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" rx="2" fill="#37474f"/>`;
  return s;
}

/** An office desk with a computer, a phone and papers (top at y). */
function officeDesk(x, y, w = 200, { computer = true, phone = true, papers = true, lamp = false, color = "#9c6b3f", facing = 0 } = {}) {
  let s = "";
  if (computer) {
    const cx = facing ? x + facing * w * 0.22 : x + w * 0.24;
    s += `<rect x="${cx - 4}" y="${y - 20}" width="8" height="20" fill="#455a64"/><rect x="${cx - 14}" y="${y - 4}" width="28" height="5" rx="2" fill="#455a64"/><rect x="${cx - 32}" y="${y - 62}" width="64" height="44" rx="4" fill="#37474f"/><rect x="${cx - 28}" y="${y - 58}" width="56" height="36" rx="2" fill="${vgrad("#9fd3f5", "#e3f4ff")}"/><rect x="${cx - 22}" y="${y - 52}" width="26" height="4" rx="2" fill="#5b8fcb"/><rect x="${cx - 22}" y="${y - 44}" width="40" height="3" rx="1.5" fill="#90a4ae"/><rect x="${cx - 22}" y="${y - 38}" width="34" height="3" rx="1.5" fill="#90a4ae"/>`;
  }
  if (phone) s += `<rect x="${x - w * 0.42}" y="${y - 12}" width="30" height="14" rx="4" fill="#c0392b"/><path d="M${x - w * 0.42 - 2} ${y - 14} C${x - w * 0.42 + 4} ${y - 22} ${x - w * 0.42 + 26} ${y - 22} ${x - w * 0.42 + 32} ${y - 14}" stroke="#a93226" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if (papers) s += `<rect x="${x - w * 0.12}" y="${y - 5}" width="34" height="6" fill="#ffffff" transform="rotate(-4 ${x} ${y})"/><rect x="${x - w * 0.1}" y="${y - 9}" width="32" height="5" fill="#f2f2f2" transform="rotate(3 ${x} ${y})"/>`;
  if (lamp) s += `<path d="M${x - w * 0.3} ${y} L${x - w * 0.3} ${y - 40} L${x - w * 0.18} ${y - 56}" stroke="#37474f" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M${x - w * 0.2} ${y - 64} L${x - w * 0.08} ${y - 50} L${x - w * 0.2} ${y - 44} Z" fill="#37474f"/>`;
  s += `<rect x="${x - w / 2}" y="${y}" width="${w}" height="12" rx="3" fill="${color}"/><rect x="${x - w / 2 + 6}" y="${y + 12}" width="${w - 12}" height="${46}" fill="${tone(color, -0.12)}"/><rect x="${x + w / 2 - 70}" y="${y + 18}" width="58" height="14" rx="2" fill="${tone(color, 0.06)}"/><rect x="${x + w / 2 - 70}" y="${y + 36}" width="58" height="14" rx="2" fill="${tone(color, 0.06)}"/><circle cx="${x + w / 2 - 41}" cy="${y + 25}" r="2" fill="#5d4037"/><circle cx="${x + w / 2 - 41}" cy="${y + 43}" r="2" fill="#5d4037"/>`;
  return s;
}

/** An office chair back (behind the sitter at hip x,y). */
const officeChairBack = (x, y, color = "#37474f") => `<rect x="${x - 26}" y="${y - 62}" width="52" height="64" rx="14" fill="${color}"/><rect x="${x - 20}" y="${y - 56}" width="40" height="52" rx="11" fill="${tone(color, 0.12)}"/>`;

/** A car seen from the side (facing dir), the driver's upper body shows in the window.
 *  Returns { back, front, seat:[x,y] } – draw back, the driver (bust) at seat, then front. */
function car(x, y, color = "#e74c3c", dir = 1, { open = false } = {}) {
  // x,y: centre of the car body bottom line (ground)
  const L = 250, d = dir;
  const X = (u) => f1(x + d * u);
  const body = `M${X(-125)} ${y - 26} C${X(-127)} ${y - 46} ${X(-120)} ${y - 52} ${X(-100)} ${y - 56} L${X(-62)} ${y - 60} C${X(-46)} ${y - 92} ${X(-34)} ${y - 98} ${X(0)} ${y - 98} L${X(40)} ${y - 98} C${X(60)} ${y - 98} ${X(70)} ${y - 86} ${X(84)} ${y - 62} L${X(110)} ${y - 56} C${X(124)} ${y - 52} ${X(128)} ${y - 40} ${X(126)} ${y - 26} L${X(126)} ${y - 18} L${X(-125)} ${y - 18} Z`;
  const win = `M${X(-52)} ${y - 62} C${X(-40)} ${y - 86} ${X(-30)} ${y - 90} ${X(-4)} ${y - 90} L${X(36)} ${y - 90} C${X(52)} ${y - 90} ${X(62)} ${y - 80} ${X(72)} ${y - 62} Z`;
  const back = `<path d="${win}" fill="#cfe7f2"/><rect x="${Math.min(+X(-20), +X(30))}" y="${y - 90}" width="50" height="34" fill="#8d6e63" opacity=".55"/>`;
  const cl = clip(`<path clip-rule="evenodd" d="${body} ${win}"/>`);
  let front = `<g clip-path="${cl}"><path d="${body}" fill="${color}"/><path d="M${X(-125)} ${y - 40} L${X(126)} ${y - 40}" stroke="${tone(color, 0.25)}" stroke-width="3"/><path d="M${X(-126)} ${y - 22} L${X(126)} ${y - 22} L${X(126)} ${y - 18} L${X(-126)} ${y - 18} Z" fill="${tone(color, -0.25)}"/></g>`;
  front += `<path d="${win}" fill="none" stroke="${tone(color, -0.2)}" stroke-width="4"/><path d="M${X(14)} ${y - 92} L${X(14)} ${y - 60}" stroke="${tone(color, -0.2)}" stroke-width="5"/>`;
  front += `<path d="M${X(-62)} ${y - 58} L${X(-60)} ${y - 26} M${X(16)} ${y - 58} L${X(16)} ${y - 26}" stroke="${tone(color, -0.22)}" stroke-width="1.6"/><rect x="${Math.min(+X(-8), +X(4))}" y="${y - 50}" width="12" height="3" rx="1.5" fill="${tone(color, -0.3)}"/>`;
  front += `<path d="M${X(116)} ${y - 46} l${8 * d} 2 l0 6 l${-8 * d} 0 Z" fill="#ffe27a"/><path d="M${X(-122)} ${y - 46} l${-4 * d} 0 l0 8 l${4 * d} 0 Z" fill="#e57373"/>`;
  for (const wx of [-82, 82]) front += `<circle cx="${X(wx)}" cy="${y - 14}" r="22" fill="#263238"/><circle cx="${X(wx)}" cy="${y - 14}" r="11" fill="#b0bec5"/><circle cx="${X(wx)}" cy="${y - 14}" r="4" fill="#78909c"/>`;
  front = `<ellipse cx="${x}" cy="${y + 6}" rx="${L * 0.55}" ry="7" fill="#000" opacity=".13"/>` + front;
  return { back, front, seat: [+X(-6), y - 16] };
}

/** A city bus from the side, its door open (door at the left end when dir = 1). */
function bus(x, y, color = "#f4b400", dir = 1) {
  const d = dir, X = (u) => f1(x + d * u);
  let s = `<ellipse cx="${x}" cy="${y + 4}" rx="190" ry="7" fill="#000" opacity=".13"/>`;
  s += `<path d="M${X(-170)} ${y - 16} L${X(-170)} ${y - 150} Q${X(-170)} ${y - 164} ${X(-156)} ${y - 164} L${X(170)} ${y - 164} Q${X(184)} ${y - 164} ${X(184)} ${y - 150} L${X(184)} ${y - 16} Z" fill="${color}"/>`;
  s += `<rect x="${Math.min(+X(-170), +X(184))}" y="${y - 70}" width="354" height="10" fill="${tone(color, -0.18)}"/>`;
  for (let i = 0; i < 4; i++) s += `<rect x="${Math.min(+X(-86 + i * 66), +X(-86 + i * 66 + 56))}" y="${y - 150}" width="56" height="56" rx="6" fill="#bfe2f5"/><path d="M${X(-80 + i * 66)} ${y - 104} L${X(-60 + i * 66)} ${y - 144}" stroke="#ffffff" stroke-width="4" opacity=".6"/>`;
  // the open door
  s += `<rect x="${Math.min(+X(-158), +X(-112))}" y="${y - 150}" width="46" height="134" rx="4" fill="#37474f"/><rect x="${Math.min(+X(-154), +X(-138))}" y="${y - 146}" width="16" height="126" rx="3" fill="#90a4ae" opacity=".7"/>`;
  s += `<rect x="${Math.min(+X(-160), +X(-110))}" y="${y - 22}" width="50" height="8" fill="#546e7a"/>`;
  for (const wx of [-60, 120]) s += `<circle cx="${X(wx)}" cy="${y - 14}" r="22" fill="#263238"/><circle cx="${X(wx)}" cy="${y - 14}" r="10" fill="#b0bec5"/>`;
  s += `<rect x="${Math.min(+X(-170), +X(-150))}" y="${y - 160}" width="20" height="10" fill="${tone(color, -0.25)}"/>`;
  return s;
}

/** A blackboard. content: "map" | "math" | "letters" | "none". */
function blackboard(x, y, w, h, content = "none") {
  let s = `<rect x="${x - 6}" y="${y - 6}" width="${w + 12}" height="${h + 12}" rx="4" fill="#8d5a2b"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#2f5d50"/><rect x="${x + 6}" y="${y + h + 2}" width="${w - 12}" height="5" fill="#a5713f"/><rect x="${x + w * 0.7}" y="${y + h}" width="12" height="4" fill="#ffffff"/>`;
  if (content === "map") s += `<path d="${smooth([[x + w * 0.3, y + h * 0.18], [x + w * 0.52, y + h * 0.16], [x + w * 0.62, y + h * 0.34], [x + w * 0.58, y + h * 0.55], [x + w * 0.5, y + h * 0.82], [x + w * 0.44, y + h * 0.62], [x + w * 0.28, y + h * 0.45]], true)}" fill="none" stroke="#e8f5e9" stroke-width="2.4" stroke-dasharray="1 0"/><path d="M${x + w * 0.7} ${y + h * 0.3} q8 -6 14 2 q-4 8 -12 6 z" fill="none" stroke="#e8f5e9" stroke-width="2"/>`;
  if (content === "math") s += `<g fill="none" stroke="#e8f5e9" stroke-width="2.4" stroke-linecap="round"><path d="M${x + 20} ${y + 24} l10 0 M${x + 25} ${y + 19} l0 10 M${x + 40} ${y + 22} l10 0 M${x + 40} ${y + 27} l10 0"/><path d="M${x + 20} ${y + 50} q14 -14 28 0 q14 14 28 0"/><path d="M${x + w - 70} ${y + 22} l30 26 M${x + w - 40} ${y + 22} l-30 26"/></g>`;
  if (content === "letters") s += `<text x="${x + w / 2}" y="${y + h * 0.62}" font-family="'Noto Naskh Arabic','Geeza Pro',serif" font-size="${f1(h * 0.42)}" fill="#e8f5e9" text-anchor="middle" direction="rtl">أ ب ت</text>`;
  return s;
}

// ── kitchen and bathroom ───────────────────────────────────────────────────
function stove(x, y, { pot = true, kettle = false } = {}) {
  let s = `<rect x="${x}" y="${y}" width="90" height="84" rx="3" fill="#eceff1"/><rect x="${x + 8}" y="${y + 26}" width="74" height="48" rx="4" fill="#37474f"/><rect x="${x + 14}" y="${y + 32}" width="62" height="30" rx="3" fill="#ff8a65" opacity=".35"/><rect x="${x}" y="${y}" width="90" height="10" fill="#cfd8dc"/>${[18, 36, 54, 72].map((u) => `<circle cx="${x + u}" cy="${y + 17}" r="3" fill="#546e7a"/>`).join("")}`;
  if (pot) s += `<path d="M${x + 12} ${y - 26} L${x + 48} ${y - 26} L${x + 46} ${y} L${x + 14} ${y} Z" fill="#b0bec5"/><rect x="${x + 9}" y="${y - 30}" width="42" height="6" rx="3" fill="#90a4ae"/><rect x="${x + 25}" y="${y - 35}" width="10" height="5" rx="2" fill="#546e7a"/>` + steam(x + 30, y - 40, 0.9);
  if (kettle) s += `<path d="M${x + 58} ${y} C${x + 56} ${y - 22} ${x + 84} ${y - 22} ${x + 82} ${y} Z" fill="#e74c3c"/><path d="M${x + 82} ${y - 10} l8 -8" stroke="#e74c3c" stroke-width="4" stroke-linecap="round"/><path d="M${x + 62} ${y - 18} Q${x + 70} ${y - 28} ${x + 78} ${y - 18}" stroke="#37474f" stroke-width="2.4" fill="none"/>`;
  return s;
}
const fridge = (x, y, h = 150) => `<rect x="${x}" y="${y}" width="66" height="${h}" rx="6" fill="#f4f6f7" stroke="#d5dbdb" stroke-width="2"/><path d="M${x} ${y + h * 0.36} H${x + 66}" stroke="#d5dbdb" stroke-width="2"/><rect x="${x + 54}" y="${y + 14}" width="5" height="22" rx="2" fill="#b0bec5"/><rect x="${x + 54}" y="${y + h * 0.42}" width="5" height="30" rx="2" fill="#b0bec5"/><rect x="${x + 12}" y="${y + 20}" width="10" height="12" rx="2" fill="#f4b400"/><circle cx="${x + 32}" cy="${y + 26}" r="5" fill="#e74c3c"/>`;
const cabinets = (x, y, w, h = 50, c = "#a5d6c4") => { let s = ""; for (let u = 0; u < w; u += 50) s += `<rect x="${x + u}" y="${y}" width="46" height="${h}" rx="3" fill="${c}"/><circle cx="${x + u + 38}" cy="${y + h / 2}" r="2" fill="${tone(c, -0.35)}"/>`; return s; };

/** A shower corner: tiles, shower head, water drops and a curtain. */
function shower(x, y, w = 130, h = 200) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${tiles("#d6eef8", "#b3d9ea", 20)}"/>`;
  s += `<path d="M${x + w * 0.5} ${y + 8} L${x + w * 0.5} ${y + 22} Q${x + w * 0.5} ${y + 30} ${x + w * 0.58} ${y + 30}" stroke="#90a4ae" stroke-width="4" fill="none"/><path d="M${x + w * 0.52} ${y + 30} L${x + w * 0.72} ${y + 30} L${x + w * 0.68} ${y + 38} L${x + w * 0.56} ${y + 38} Z" fill="#90a4ae"/>`;
  for (let i = 0; i < 18; i++) {
    const dx = x + w * 0.5 + (i % 6) * 6 - 6, dy = y + 46 + Math.floor(i / 6) * 34 + (i % 2) * 12;
    s += `<path d="M${dx} ${dy} l${(i % 6 - 2.5) * 1.6} 12" stroke="#5dade2" stroke-width="2" stroke-linecap="round" opacity=".8"/>`;
  }
  return s;
}
const showerCurtain = (x, y, w, h, c = "#e57373") => `<path d="M${x - 4} ${y} H${x + w + 4}" stroke="#90a4ae" stroke-width="4" stroke-linecap="round"/><path d="M${x} ${y} ${Array.from({ length: Math.round(w / 12) }, (_, i) => `Q${x + i * 12 + 6} ${y + h * 0.5} ${x + (i + 1) * 12} ${y}`).join(" ")} L${x + w} ${y + h} L${x} ${y + h} Z" fill="${dots(c, tone(c, 0.35), 14, 3)}"/>`;

// ── small things ───────────────────────────────────────────────────────────
const steam = (x, y, s = 1, c = "#ffffff") => `<g fill="none" stroke="${c}" stroke-width="${f1(2.2 * s)}" stroke-linecap="round" opacity=".85"><path d="M${x - 6 * s} ${y} q${-4 * s} ${-6 * s} 0 ${-12 * s} q${4 * s} ${-6 * s} 0 ${-12 * s}"/><path d="M${x + 4 * s} ${y - 2 * s} q${-4 * s} ${-6 * s} 0 ${-12 * s} q${4 * s} ${-6 * s} 0 ${-12 * s}"/></g>`;
const mug = (x, y, c = "#ffffff", s = 1, hot = true) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M5 -10 q8 0 8 6 q0 6 -8 6" stroke="${tone(c, -0.15)}" stroke-width="2.4" fill="none"/><path d="M-7 -14 L7 -14 L6 3 Q6 5 4 5 L-4 5 Q-6 5 -6 3 Z" fill="${c}"/><ellipse cx="0" cy="-14" rx="7" ry="2" fill="#6d4c41"/>${hot ? steam(0, -18, 0.6, "#cfd8dc") : ""}</g>`;
const teacup = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="4" rx="11" ry="2.6" fill="#ecf0f1"/><path d="M-8 -6 L8 -6 C8 1 5 4 0 4 C-5 4 -8 1 -8 -6 Z" fill="#ffffff"/><path d="M8 -4 q5 0 4 4 q-1 3 -5 2" stroke="#ecf0f1" stroke-width="2" fill="none"/><ellipse cx="0" cy="-6" rx="8" ry="1.8" fill="#c0703c"/></g>`;
const glass = (x, y, juice = "#f39c12", s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 -18 L6 -18 L5 2 L-5 2 Z" fill="#e3f2fd" opacity=".9"/><path d="M-5.4 -10 L5.4 -10 L5 2 L-5 2 Z" fill="${juice}"/></g>`;
function plate(x, y, food = "eggs", s = 1) {
  let f = "";
  if (food === "eggs") f = `<ellipse cx="-4" cy="-2" rx="7" ry="4" fill="#fff"/><circle cx="-4" cy="-2.6" r="2.6" fill="#f4b400"/><ellipse cx="7" cy="-1" rx="6" ry="3.6" fill="#fff"/><circle cx="7" cy="-1.6" r="2.3" fill="#f4b400"/>`;
  if (food === "rice") f = `<ellipse cx="-3" cy="-3" rx="9" ry="4.4" fill="#fdf6e3"/><ellipse cx="8" cy="-2" rx="5" ry="3" fill="#c0703c"/><circle cx="-6" cy="-5" r="1.4" fill="#5aa469"/><circle cx="1" cy="-5" r="1.4" fill="#5aa469"/>`;
  if (food === "salad") f = `<g fill="#5aa469"><ellipse cx="-5" cy="-3" rx="6" ry="3.4"/><ellipse cx="4" cy="-3.6" rx="6" ry="3.4"/></g><circle cx="-2" cy="-4" r="2.4" fill="#e74c3c"/><circle cx="7" cy="-3" r="2" fill="#e74c3c"/>`;
  if (food === "bread") f = `<ellipse cx="0" cy="-3" rx="11" ry="4.6" fill="#e0a052"/><path d="M-6 -6 l3 4 M0 -6.4 l3 4 M6 -6 l3 4" stroke="#b5762e" stroke-width="1.2"/>`;
  if (food === "fish") f = `<path d="M-10 -3 C-4 -9 6 -9 9 -3 C6 3 -4 3 -10 -3 Z M9 -3 l5 -4 l0 8 Z" fill="#e59866"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="17" ry="5" fill="#ffffff" stroke="#e0e0e0" stroke-width="1"/>${f}</g>`;
}
const bowl = (x, y, c = "#e74c3c", s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-4" cy="-8" r="5" fill="#e74c3c"/><circle cx="4" cy="-8" r="5" fill="#f39c12"/><circle cx="0" cy="-12" r="5" fill="#8bc34a"/><path d="M-13 -6 L13 -6 C12 3 6 6 0 6 C-6 6 -12 3 -13 -6 Z" fill="${c}"/></g>`;
const teapot = (x, y, c = "#5b8fcb") => `<g transform="translate(${x} ${y})"><path d="M-12 0 C-16 -18 16 -18 12 0 Z" fill="${c}"/><path d="M12 -8 l9 -7" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/><path d="M-12 -10 q-8 2 -4 9" stroke="${c}" stroke-width="2.6" fill="none"/><circle cx="0" cy="-15" r="2.6" fill="${tone(c, -0.2)}"/></g>`;
const jug = (x, y, c = "#f39c12") => `<g transform="translate(${x} ${y})"><path d="M-9 0 L-10 -24 L8 -24 L9 0 Z" fill="#e3f2fd"/><path d="M-9.6 -14 L8.6 -14 L9 0 L-9 0 Z" fill="${c}"/><path d="M8 -20 q8 2 1 12" stroke="#cfe3ef" stroke-width="2.6" fill="none"/></g>`;
const fork = (x, y, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-1" y="-2" width="2" height="16" fill="#b0bec5"/><path d="M-3 -2 L-3 -8 M0 -2 L0 -8 M3 -2 L3 -8" stroke="#b0bec5" stroke-width="1.2"/></g>`;
const spoon = (x, y, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-1" y="-2" width="2" height="16" fill="#b0bec5"/><ellipse cx="0" cy="-5" rx="3" ry="4" fill="#b0bec5"/></g>`;

/** An open newspaper held in front (centre x,y). */
function newspaper(x, y, w = 56, h = 40, a = 0) {
  let s = `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M${-w / 2} ${-h / 2} L0 ${-h / 2 + 3} L${w / 2} ${-h / 2} L${w / 2} ${h / 2} L0 ${h / 2 + 3} L${-w / 2} ${h / 2} Z" fill="#f5f5f0"/><path d="M0 ${-h / 2 + 3} L0 ${h / 2 + 3}" stroke="#cfcfc8" stroke-width="1.2"/>`;
  s += `<rect x="${-w / 2 + 4}" y="${-h / 2 + 4}" width="${w / 2 - 8}" height="5" fill="#455a64"/><rect x="4" y="${-h / 2 + 6}" width="${w / 2 - 8}" height="9" fill="#90caf9"/>`;
  for (let i = 0; i < 4; i++) s += `<rect x="${-w / 2 + 4}" y="${-h / 2 + 13 + i * 5}" width="${w / 2 - 8}" height="2" fill="#b0bec5"/><rect x="4" y="${-h / 2 + 18 + i * 4.4}" width="${w / 2 - 8}" height="2" fill="#b0bec5"/>`;
  return s + `</g>`;
}
/** An open book held or lying (centre x,y). */
const book = (x, y, w = 40, h = 28, c = "#c0392b", a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M${-w / 2 - 2} ${-h / 2 + 2} L0 ${-h / 2 + 4} L${w / 2 + 2} ${-h / 2 + 2} L${w / 2 + 2} ${h / 2 + 2} L0 ${h / 2 + 4} L${-w / 2 - 2} ${h / 2 + 2} Z" fill="${c}"/><path d="M${-w / 2} ${-h / 2} Q${-w / 4} ${-h / 2 - 3} 0 ${-h / 2 + 2} Q${w / 4} ${-h / 2 - 3} ${w / 2} ${-h / 2} L${w / 2} ${h / 2} Q${w / 4} ${h / 2 - 3} 0 ${h / 2 + 2} Q${-w / 4} ${h / 2 - 3} ${-w / 2} ${h / 2} Z" fill="#fffdf6"/><path d="M0 ${-h / 2 + 2} L0 ${h / 2 + 2}" stroke="#e0d6c0" stroke-width="1.2"/>${[0, 1, 2, 3].map((i) => `<path d="M${-w / 2 + 4} ${-h / 2 + 6 + i * 5} H-4 M4 ${-h / 2 + 6 + i * 5} H${w / 2 - 4}" stroke="#cfc6b0" stroke-width="1.4"/>`).join("")}</g>`;
/** A closed book (side view, lying). */
const bookClosed = (x, y, w = 34, h = 7, c = "#2e86c1") => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="1.5" fill="${c}"/><rect x="${x + 2}" y="${y - h + 1.6}" width="${w - 4}" height="${h - 3.2}" fill="#fffdf6"/><rect x="${x}" y="${y - h}" width="4" height="${h}" fill="${tone(c, -0.15)}"/>`;

/** A sun with rays (for outdoor scenes). */
function sunRays(x, y, r = 22) {
  let s = `<circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="${glow("#fff6c4")}"/>`;
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    s += `<path d="M${f1(x + r * 1.3 * Math.cos(a))} ${f1(y + r * 1.3 * Math.sin(a))} L${f1(x + r * 1.7 * Math.cos(a))} ${f1(y + r * 1.7 * Math.sin(a))}" stroke="#ffc93c" stroke-width="${f1(r * 0.18)}" stroke-linecap="round"/>`;
  }
  return s + `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd45c"/>`;
}
const cloud = (x, y, s = 1, c = "#ffffff", op = 0.92) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity="${op}"><ellipse cx="0" cy="0" rx="26" ry="10"/><ellipse cx="-10" cy="-6" rx="13" ry="10"/><ellipse cx="9" cy="-9" rx="15" ry="12"/></g>`;

/** A street background: sky, buildings, pavement and road (road top at y). */
function street(w, h, y, { sky = "day", seed = 1 } = {}) {
  const [a, b] = SKIES[sky] || SKIES.day;
  let s = `<rect width="${w}" height="${y}" fill="${vgrad(a, b)}"/>`;
  const cols = ["#e8c49b", "#f0d5b2", "#d9b48a", "#ecc8a6", "#f3e3c8"];
  let x = -10, i = seed;
  while (x < w) {
    const bw = 60 + ((i * 37) % 50), bh = 70 + ((i * 53) % 80);
    const c = cols[i % cols.length];
    s += `<rect x="${x}" y="${y - 20 - bh}" width="${bw}" height="${bh + 20}" fill="${c}"/><rect x="${x}" y="${y - 20 - bh}" width="${bw}" height="6" fill="${tone(c, -0.18)}"/>`;
    for (let wy = y - bh; wy < y - 40; wy += 30) for (let wx = x + 10; wx < x + bw - 16; wx += 24) s += `<rect x="${wx}" y="${wy}" width="12" height="16" rx="2" fill="${sky === "night" ? "#ffe9a8" : "#9cc6e4"}"/>`;
    x += bw + 4;
    i++;
  }
  s += `<rect y="${y - 20}" width="${w}" height="20" fill="#d9c7a8"/><rect y="${y - 3}" width="${w}" height="5" fill="#bfae8e"/>`;
  s += `<rect y="${y}" width="${w}" height="${h - y}" fill="#8f9498"/>${Array.from({ length: Math.ceil(w / 60) }, (_, k) => `<rect x="${k * 60 + 10}" y="${y + (h - y) * 0.55}" width="34" height="4" fill="#ffffff" opacity=".8"/>`).join("")}`;
  return s;
}

/** A sticker-like label with a number (for panels). */
const numberBadge = (x, y, text, c = "#1f8a8a") => `<circle cx="${x}" cy="${y}" r="15" fill="${c}"/><circle cx="${x}" cy="${y}" r="15" fill="none" stroke="#ffffff" stroke-width="3"/><text x="${x}" y="${y + 6.5}" font-family="'Noto Naskh Arabic','Geeza Pro',serif" font-size="19" font-weight="bold" fill="#ffffff" text-anchor="middle">${text}</text>`;

module.exports = { room, windowView, lightBeam, wallClock, framePic, plant, armchair, sofa, chair, table, bed, nightstand, wardrobe, sink, tv, officeDesk, officeChairBack, car, bus, blackboard, stove, fridge, cabinets, shower, showerCurtain, steam, mug, teacup, glass, plate, bowl, teapot, jug, fork, spoon, newspaper, book, bookClosed, sunRays, cloud, street, numberBadge, stripes, dots, checks };
