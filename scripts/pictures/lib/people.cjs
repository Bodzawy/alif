// People for the lesson pictures. A person is drawn around the hip (0,0):
// the torso goes up to the shoulders (y ≈ -50), the head centre is at y = -67,
// standing feet are at y = +84. person() places them by the feet (stand/walk)
// or by the hip (sit/bust/lie).
const { f1, tone, stripes, clip, path_, at } = require("./core.cjs");

const SKIN = {
  light: { base: "#f3c9a5", shade: "#e3ad87", line: "#b97a58" },
  fair: { base: "#f7d7bd", shade: "#e9bd9d", line: "#c08a6a" },
  mid: { base: "#dca47c", shade: "#c98d66", line: "#9c6343" },
  tan: { base: "#c98b5e", shade: "#b47649", line: "#8a5233" },
  dark: { base: "#9c6440", shade: "#875232", line: "#5f3720" },
};
const skinOf = (s) => SKIN[s] || s || SKIN.light;
const HEAD_Y = -67;

// ── the head ───────────────────────────────────────────────────────────────
function eyesSvg(kind, dx, dy, lashes) {
  let s = "";
  for (const ex0 of [-4.1, 4.1]) {
    const ex = ex0 + dx, ey = dy;
    if (kind === "open" || kind === "wide") {
      const big = kind === "wide" ? 1.2 : 1;
      s += `<ellipse cx="${f1(ex)}" cy="${f1(ey)}" rx="${f1(1.5 * big)}" ry="${f1(2 * big)}" fill="#2b211c"/><circle cx="${f1(ex + 0.5)}" cy="${f1(ey - 0.7)}" r="0.55" fill="#fff"/>`;
      if (lashes) s += `<path d="M${f1(ex - 1.9)} ${f1(ey - 1.2)} Q${f1(ex)} ${f1(ey - 3)} ${f1(ex + 1.9)} ${f1(ey - 1.2)}" stroke="#2b211c" stroke-width=".8" fill="none"/><path d="M${f1(ex + (ex0 < 0 ? -1.8 : 1.8))} ${f1(ey - 1.4)} l${ex0 < 0 ? -1.1 : 1.1} -0.7" stroke="#2b211c" stroke-width=".7" stroke-linecap="round"/>`;
    } else if (kind === "happy") {
      s += `<path d="M${f1(ex - 2)} ${f1(ey + 0.8)} Q${f1(ex)} ${f1(ey - 1.8)} ${f1(ex + 2)} ${f1(ey + 0.8)}" stroke="#2b211c" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
    } else if (kind === "closed") {
      s += `<path d="M${f1(ex - 2)} ${f1(ey)} Q${f1(ex)} ${f1(ey + 1.7)} ${f1(ex + 2)} ${f1(ey)}" stroke="#2b211c" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;
      if (lashes) s += `<path d="M${f1(ex + (ex0 < 0 ? -2 : 2))} ${f1(ey)} l${ex0 < 0 ? -0.9 : 0.9} 0.5" stroke="#2b211c" stroke-width=".7"/>`;
    } else if (kind === "down") {
      s += `<path d="M${f1(ex - 1.8)} ${f1(ey)} Q${f1(ex)} ${f1(ey + 2.6)} ${f1(ex + 1.8)} ${f1(ey)} Z" fill="#2b211c"/><path d="M${f1(ex - 2)} ${f1(ey)} L${f1(ex + 2)} ${f1(ey)}" stroke="#2b211c" stroke-width=".9" stroke-linecap="round"/>`;
    }
  }
  return s;
}

function browsSvg(kind, dx, color) {
  const y = kind === "up" ? -5.6 : kind === "soft" ? -4 : -4.6;
  const inner = kind === "focus" ? 0.7 : kind === "worried" ? -0.8 : 0;
  return `<g stroke="${color}" stroke-width="1.15" stroke-linecap="round" fill="none"><path d="M${f1(-6.2 + dx)} ${f1(y + 0.4)} Q${f1(-4.2 + dx)} ${f1(y - 0.9)} ${f1(-2.2 + dx)} ${f1(y + 0.2 + inner)}"/><path d="M${f1(2.2 + dx)} ${f1(y + 0.2 + inner)} Q${f1(4.2 + dx)} ${f1(y - 0.9)} ${f1(6.2 + dx)} ${f1(y + 0.4)}"/></g>`;
}

function mouthSvg(kind, mx) {
  switch (kind) {
    case "grin": return `<path d="M${f1(mx - 3.6)} 6.4 Q${f1(mx)} 12 ${f1(mx + 3.6)} 6.4 Z" fill="#7a2f22"/><path d="M${f1(mx - 3)} 6.8 L${f1(mx + 3)} 6.8 L${f1(mx + 2.6)} 7.9 L${f1(mx - 2.6)} 7.9 Z" fill="#fff"/>`;
    case "open": return `<path d="M${f1(mx - 2.8)} 6.6 Q${f1(mx)} 11 ${f1(mx + 2.8)} 6.6 Z" fill="#7a2f22"/><path d="M${f1(mx - 1.5)} 9.1 Q${f1(mx)} 8.2 ${f1(mx + 1.5)} 9.1" stroke="#e57373" stroke-width="1" fill="none"/>`;
    case "o": return `<ellipse cx="${f1(mx)}" cy="8" rx="1.6" ry="2" fill="#7a2f22"/>`;
    case "yawn": return `<ellipse cx="${f1(mx)}" cy="8" rx="2.5" ry="3.5" fill="#7a2f22"/><ellipse cx="${f1(mx)}" cy="9.9" rx="1.4" ry="1" fill="#e57373"/>`;
    case "chew": return `<path d="M${f1(mx - 3)} 7.6 Q${f1(mx - 1.5)} 6.6 ${f1(mx)} 7.6 Q${f1(mx + 1.5)} 8.6 ${f1(mx + 3)} 7.6" stroke="#8a3b2b" stroke-width="1.2" fill="none" stroke-linecap="round"/><ellipse cx="${f1(mx + 5.6)}" cy="5.6" rx="2.2" ry="1.8" fill="#ff8f8f" opacity=".35"/>`;
    case "flat": return `<path d="M${f1(mx - 2.4)} 7.6 L${f1(mx + 2.4)} 7.6" stroke="#8a3b2b" stroke-width="1.2" stroke-linecap="round"/>`;
    case "sleep": return `<path d="M${f1(mx - 1.6)} 7.8 Q${f1(mx)} 8.8 ${f1(mx + 1.6)} 7.8" stroke="#8a3b2b" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;
    case "sip": return `<ellipse cx="${f1(mx)}" cy="7.8" rx="1.3" ry="1.1" fill="#8a3b2b"/>`;
    default: return `<path d="M${f1(mx - 3.2)} 6.8 Q${f1(mx)} 9.8 ${f1(mx + 3.2)} 6.8" stroke="#8a3b2b" stroke-width="1.25" fill="none" stroke-linecap="round"/>`;
  }
}

/** The face, centred at (0,0) (head units: the face is 21 wide, 25 high). */
function face(o) {
  const k = skinOf(o.skin);
  const dx = (o.look || 0) * 1.7, dy = o.lookY || 0;
  let s = "";
  if (o.ears !== false) s += `<ellipse cx="-10.3" cy="1" rx="2.2" ry="3.2" fill="${k.shade}"/><ellipse cx="10.3" cy="1" rx="2.2" ry="3.2" fill="${k.shade}"/>`;
  const rx = o.narrow ? 9.6 : 10.5;
  s += `<path d="M${-rx} -1.5 C${-rx} -9.5 -6 -12.5 0 -12.5 C6 -12.5 ${rx} -9.5 ${rx} -1.5 C${rx} 6 5.6 12.3 0 12.3 C-5.6 12.3 ${-rx} 6 ${-rx} -1.5 Z" fill="${k.base}"/>`;
  s += `<path d="M3 -12.2 C8.6 -11 ${rx} -6 ${rx} -1.5 C${rx} 6 5.6 12.3 0 12.3 C4.2 10 7.2 4.4 7.2 -1.6 C7.2 -6.6 5.6 -10.2 3 -12.2 Z" fill="${k.shade}" opacity=".45"/>`;
  s += eyesSvg(o.eyes || "open", dx, dy, o.lashes);
  s += browsSvg(o.brows || (o.eyes === "closed" ? "soft" : "normal"), dx, o.browColor || "#4a3426");
  s += `<path d="M${f1(0.3 + dx * 1.2)} ${f1(1.6 + dy)} Q${f1(1.6 + dx * 1.2)} ${f1(4 + dy)} ${f1(-0.3 + dx * 1.2)} ${f1(4.6 + dy)}" stroke="${k.line}" stroke-width=".9" fill="none" stroke-linecap="round"/>`;
  s += `<ellipse cx="${f1(-6.2 + dx)}" cy="${f1(4.8 + dy)}" rx="2.1" ry="1.3" fill="#ff8a80" opacity=".38"/><ellipse cx="${f1(6.2 + dx)}" cy="${f1(4.8 + dy)}" rx="2.1" ry="1.3" fill="#ff8a80" opacity=".38"/>`;
  if (o.facial === "stubble" || o.facial === "beard") s += `<path d="M-10 1 C-10 9 -5.6 12.6 0 12.6 C5.6 12.6 10 9 10 1 C8 6 5 7.6 0 7.8 C-5 7.6 -8 6 -10 1 Z" fill="${o.facialColor || "#3b2a20"}" opacity="${o.facial === "beard" ? 1 : 0.2}"/>`;
  const mx = dx * 0.9;
  s += `<g transform="translate(0 ${f1(dy * 0.6)})">${mouthSvg(o.mouth, mx)}</g>`;
  if (o.facial === "mustache" || o.facial === "beard") s += `<path d="M${f1(mx - 4.4)} 6.6 C${f1(mx - 3.4)} 4.6 ${f1(mx - 1)} 4.8 ${f1(mx)} 5.6 C${f1(mx + 1)} 4.8 ${f1(mx + 3.4)} 4.6 ${f1(mx + 4.4)} 6.6 C${f1(mx + 2.4)} 6 ${f1(mx + 1)} 6.4 ${f1(mx)} 6.6 C${f1(mx - 1)} 6.4 ${f1(mx - 2.4)} 6 ${f1(mx - 4.4)} 6.6 Z" fill="${o.facialColor || "#3b2a20"}"/>`;
  if (o.glasses) s += `<g stroke="${o.glassesColor || "#3b2f2a"}" stroke-width=".95" fill="${o.glasses === "sun" ? "#263238" : "#ffffff"}" fill-opacity="${o.glasses === "sun" ? 0.9 : 0.15}"><rect x="${f1(-7.5 + dx)}" y="${f1(-3 + dy)}" width="6.6" height="5.5" rx="2.2"/><rect x="${f1(0.9 + dx)}" y="${f1(-3 + dy)}" width="6.6" height="5.5" rx="2.2"/></g><path d="M${f1(-0.9 + dx)} ${f1(-0.8 + dy)} L${f1(0.9 + dx)} ${f1(-0.8 + dy)}" stroke="${o.glassesColor || "#3b2f2a"}" stroke-width=".95"/>`;
  return s;
}

// ── hair ───────────────────────────────────────────────────────────────────
/** Men's hair (over the head). */
const MEN_HAIR = {
  short: (c) => `<path d="M-11 -1 C-12.4 -13 -5.5 -16.5 0.5 -16 C7.5 -15.6 12.6 -11.5 11 -1 C10.2 -6.5 7.8 -9.2 4 -9.8 C0 -7.6 -6.6 -8.2 -11 -1 Z" fill="${c}"/><path d="M-4 -14 C0 -15.2 4 -14.6 7 -12.6" stroke="${tone(c, 0.25)}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`,
  side: (c) => `<path d="M-11.2 0 C-13 -13 -6 -18.4 1 -17.8 C8.4 -17.4 13.2 -12.4 11.2 0 C10.6 -5.6 9 -8.6 6.6 -10 C2 -11.6 -4 -10.4 -8 -8.6 C-9.6 -6 -10.6 -3.4 -11.2 0 Z" fill="${c}"/><path d="M-2 -16.6 C-4 -13 -6.4 -10.6 -9.6 -9" stroke="${tone(c, -0.25)}" stroke-width="1" fill="none"/><path d="M1 -16.2 C5 -16 8.6 -14 10 -11" stroke="${tone(c, 0.28)}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`,
  curly: (c) => `<g fill="${c}">${[[-9.6, -6.4, 3.8], [-7.8, -11, 4.2], [-3.6, -14, 4.4], [1.4, -14.6, 4.4], [6, -12.6, 4.2], [9.4, -8.4, 3.8], [10.6, -3.6, 2.8], [-10.8, -2.4, 2.8], [0, -10.4, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g><g fill="${tone(c, 0.22)}">${[[-4, -15, 1.3], [2, -15.6, 1.2], [7, -13.4, 1.1]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`,
  messy: (c) => `<path d="M-11.4 -0.5 C-13 -9 -10.4 -14 -6.6 -14.6 L-5.4 -18.8 L-2 -15.4 L1.4 -19.6 L3.6 -15.2 L8 -17.8 L8.6 -13.2 C12 -10.6 13 -6.4 11.4 -0.5 C10 -6.6 6 -9.4 2 -9 C-2 -6.6 -7 -7.8 -11.4 -0.5 Z" fill="${c}"/><path d="M-11.6 -3 L-14.2 -5.6 M11.6 -3.4 L14 -6.4" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`,
  bald: (c) => `<path d="M-11.2 2 C-11.8 -3 -11.2 -6 -9.6 -7.6 C-9.4 -4 -9.6 -1 -9.2 2 Z M11.2 2 C11.8 -3 11.2 -6 9.6 -7.6 C9.4 -4 9.6 -1 9.2 2 Z" fill="${c}"/><ellipse cx="-3.6" cy="-9.6" rx="3" ry="1.4" fill="#fff" opacity=".3"/>`,
  buzz: (c) => `<path d="M-10.8 -1.6 C-11.6 -12 -5.6 -14.8 0 -14.8 C5.6 -14.8 11.6 -12 10.8 -1.6 C9.6 -7.4 6 -9.6 0 -9.8 C-6 -9.6 -9.6 -7.4 -10.8 -1.6 Z" fill="${c}"/>`,
};

const lock = (c, d) => `<path d="${d}" fill="${c}"/>`;
/** Women's hair: behind (behind the body), front (over the face), shade (fringe shadow). */
const WOMEN_HAIR = {
  long: (c) => {
    const crown = "M-11.8 3 C-13.6 -12 -6.4 -19.4 3 -19 C9.6 -18.6 14 -12.6 12.4 1 C11 -6 7.6 -10.4 3 -11.8 C-2.4 -9.6 -8.2 -5.4 -11.8 3 Z";
    return {
      behind: `<path d="M0 -19.4 C12.4 -19.4 17.6 -10 17 2 C16.6 12 19.6 22 18.6 34 C18 42 12.4 46.4 6 44.4 L-6 44.4 C-12.4 46.4 -18 42 -18.6 34 C-19.6 22 -16.6 12 -17 2 C-17.6 -10 -12.4 -19.4 0 -19.4 Z" fill="${tone(c, -0.18)}"/>`,
      shade: `<path d="${crown}" transform="translate(0.4 1.8)" fill="#000" opacity=".12"/>`,
      front: lock(c, crown) + lock(c, "M-11.8 -1 C-14.8 9 -14.4 19 -16.4 29 C-17.4 35 -15.4 41.4 -10.8 43.4 C-12 37 -10 31 -9.6 25 C-9.2 15 -9.8 7 -9 0.4 Z")
        + lock(tone(c, -0.08), "M12.4 -1 C15.4 9 15 19 17 29 C18 35 16 41.4 11.4 43.4 C12.6 37 10.6 31 10.2 25 C9.8 15 10.4 7 9.6 0.4 Z")
        + `<path d="M-6.4 -14.6 C-2 -17.4 4 -17.6 8.6 -14.4" stroke="${tone(c, 0.3)}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".55"/>`,
    };
  },
  shoulder: (c) => {
    const crown = "M-11.2 3 C-13 -11.6 -7 -18.6 0 -18.6 C7 -18.6 13 -11.6 11.2 3 C10.6 -3 8.6 -8.4 4 -10.4 C2 -9.4 0.8 -8.2 0 -6.6 C-0.8 -8.2 -2 -9.4 -4 -10.4 C-8.6 -8.4 -10.6 -3 -11.2 3 Z";
    return {
      behind: `<path d="M0 -18.8 C11.8 -18.8 16.4 -10 15.8 1 C15.8 10 17.4 16 16.6 22.4 C12.4 25 -12.4 25 -16.6 22.4 C-17.4 16 -15.8 10 -15.8 1 C-16.4 -10 -11.8 -18.8 0 -18.8 Z" fill="${tone(c, -0.18)}"/>`,
      shade: `<path d="${crown}" transform="translate(0 1.8)" fill="#000" opacity=".12"/>`,
      front: lock(c, crown) + lock(c, "M-11.2 -0.4 C-12.8 8 -13.6 15 -16.8 21.6 C-13.4 23.4 -10.8 21.4 -10 17.6 C-9.4 11 -9.6 5.6 -9 0 Z")
        + lock(tone(c, -0.08), "M11.2 -0.4 C12.8 8 13.6 15 16.8 21.6 C13.4 23.4 10.8 21.4 10 17.6 C9.4 11 9.6 5.6 9 0 Z")
        + `<g fill="none" stroke="${tone(c, 0.3)}" stroke-linecap="round" opacity=".55"><path d="M-8.4 -12.6 C-5 -16.4 -1.6 -17.2 -0.6 -17" stroke-width="1.5"/><path d="M2.4 -16.8 C5.6 -16.4 8.4 -14.4 9.6 -11.8" stroke-width="1.5"/></g>`,
    };
  },
  bun: (c) => {
    const crown = "M-11 2 C-12.6 -12 -6.6 -17.6 0 -17.6 C6.6 -17.6 12.6 -12 11 2 C10 -4.6 7 -9 0.6 -9.8 C-5.6 -9.6 -9.4 -5.6 -11 2 Z";
    return {
      behind: `<circle cx="0" cy="-20.5" r="6.6" fill="${tone(c, -0.1)}"/><path d="M-4.6 -20 C-2 -23.6 2 -23.6 4.6 -20" stroke="${tone(c, 0.25)}" stroke-width="1.2" fill="none"/>`,
      shade: `<path d="${crown}" transform="translate(0 1.6)" fill="#000" opacity=".12"/>`,
      front: lock(c, crown) + `<path d="M-6 -14.6 C-2 -16.8 3 -16.6 6.6 -14.2" stroke="${tone(c, 0.3)}" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".55"/>`,
    };
  },
  ponytail: (c) => {
    const crown = "M-11 2 C-12.6 -12 -6.6 -17.6 0 -17.6 C6.6 -17.6 12.6 -12 11 2 C9.6 -5 5.6 -9.6 -1 -10 C-6 -9 -9.6 -5 -11 2 Z";
    return {
      behind: `<path d="M8 -15 C18 -16 21 -6 19.6 6 C18.6 16 21 24 17.4 30 C14 22 12.6 12 12.6 2 C12.6 -6 10.6 -10 8 -12 Z" fill="${tone(c, -0.12)}"/>`,
      shade: `<path d="${crown}" transform="translate(0 1.6)" fill="#000" opacity=".12"/>`,
      front: lock(c, crown) + `<rect x="9" y="-15.4" width="4.6" height="3.4" rx="1.4" transform="rotate(-30 11.3 -13.7)" fill="#e74c3c"/>` + `<path d="M-6 -14.6 C-2 -16.8 3 -16.6 6.6 -14.2" stroke="${tone(c, 0.3)}" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".55"/>`,
    };
  },
  curly: (c) => {
    const cl = (pts, col) => `<g fill="${col}">${pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`;
    return {
      behind: cl([[-15, 4, 6], [15, 4, 6], [-15, 14, 5.6], [15, 14, 5.6], [-12, 21, 5], [12, 21, 5], [0, -14, 10]], tone(c, -0.15)),
      shade: "",
      front: cl([[-10.6, -6, 4.4], [-7.4, -12, 4.8], [-2, -15.4, 5], [3.6, -15, 5], [8.4, -11.6, 4.6], [11, -5.6, 4.2], [-12.6, 0, 3.6], [12.6, 0, 3.6]], c)
        + cl([[-6, -14.6, 1.3], [2, -17, 1.2], [8, -14, 1.2]], tone(c, 0.25)),
    };
  },
};

/** A headscarf: back (behind the face) and front (forehead fold, drape over the shoulders). */
function hijab(color, style = "wrap") {
  const sd = tone(color, -0.16);
  const back = `<path d="M-13.5 -2 C-14.6 -14.6 -7.6 -18.4 0 -18.4 C7.6 -18.4 14.6 -14.6 13.5 -2 C13.5 7 11 13.6 6 16.4 L-6 16.4 C-11 13.6 -13.5 7 -13.5 -2 Z" fill="${color}"/>`;
  let front = `<path d="M-10 -3.6 C-9.6 -12.6 9.6 -12.6 10 -3.6 C7 -8.6 -7 -8.6 -10 -3.6 Z" fill="${sd}"/>`;
  if (style === "tied") {
    // a kitchen scarf tied at the back: hair covered, neck free
    return {
      back: `<path d="M-12.4 0 C-13.6 -14 -7 -18 0 -18 C7 -18 13.6 -14 12.4 0 C11.6 4 10.6 6 9.6 7 C9.6 0 9 -6 0 -8.6 C-9 -6 -9.6 0 -9.6 7 C-10.6 6 -11.6 4 -12.4 0 Z" fill="${color}"/>`,
      front: `<path d="M-10.6 -2.4 C-10 -12.6 10 -12.6 10.6 -2.4 C7 -8 -7 -8 -10.6 -2.4 Z" fill="${sd}"/><path d="M11 -6 L17 -10 L16 -3 Z M11.4 -4.6 L17.6 -1 L13 1.6 Z" fill="${color}"/>`,
      noEars: true,
    };
  }
  front += `<path d="M-11.6 8 C-7.6 15.6 7.6 15.6 11.6 8 L17.4 20.4 C10.6 28.4 -10.6 28.4 -17.4 20.4 Z" fill="${color}"/>`;
  front += `<path d="M8.4 11 C15.6 18 18.6 30 15.6 44 L9.6 43 C11.6 31 9.6 21 4.6 15 Z" fill="${sd}"/>`;
  front += `<path d="M-9 19 C-3 23 3 23 9 19" stroke="${sd}" stroke-width="1.2" fill="none"/>`;
  return { back, front, noEars: true, narrow: true };
}

// ── arms, legs, shoes ──────────────────────────────────────────────────────
function hand(hx, hy, angle, kind, k) {
  if (kind === "none") return "";
  const t = `translate(${f1(hx)} ${f1(hy)}) rotate(${f1(angle - 90)})`;
  if (kind === "open") {
    let s = `<g transform="${t}"><ellipse cx="0" cy="1.6" rx="3.9" ry="4.2" fill="${k.base}"/>`;
    for (const [fx, l] of [[-2.7, 4], [-0.9, 4.9], [0.9, 4.9], [2.7, 4]]) s += `<path d="M${fx} 4 L${f1(fx * 1.15)} ${f1(4 + l)}" stroke="${k.base}" stroke-width="1.8" stroke-linecap="round"/>`;
    return s + `<path d="M-3.4 1.6 L-6.2 4.4" stroke="${k.base}" stroke-width="2" stroke-linecap="round"/></g>`;
  }
  if (kind === "point") return `<g transform="${t}"><ellipse cx="0" cy="2" rx="3.8" ry="3.4" fill="${k.base}"/><path d="M0.6 3 L1 10" stroke="${k.base}" stroke-width="2" stroke-linecap="round"/></g>`;
  return `<g transform="${t}"><ellipse cx="0" cy="2.4" rx="3.7" ry="4.3" fill="${k.base}"/><path d="M-3 2 L-3.2 4.8" stroke="${k.shade}" stroke-width=".8" stroke-linecap="round"/></g>`;
}

/** An arm (sleeve and hand) through the given points, from the shoulder. */
function armSvg(pts, { sleeve, short = false, skin, w = 8.8 }) {
  const k = skinOf(skin);
  let s;
  if (short && pts.length >= 3) {
    const [a, b] = pts;
    const mid = [a[0] + (b[0] - a[0]) * 0.7, a[1] + (b[1] - a[1]) * 0.7];
    s = `<path d="${path_(pts)}" stroke="${k.base}" stroke-width="${w - 2}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${path_([a, mid])}" stroke="${sleeve}" stroke-width="${w + 0.6}" fill="none" stroke-linecap="round"/>`;
  } else s = `<path d="${path_(pts)}" stroke="${sleeve}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  return s;
}
function handOf(pts, kind, skin) {
  const [hx, hy] = pts[pts.length - 1], [px, py] = pts[pts.length - 2];
  const a = (Math.atan2(hy - py, hx - px) * 180) / Math.PI;
  return hand(hx, hy, a, kind, skinOf(skin));
}

const LEGS = {
  stand: [[[-7.5, -2], [-7.8, 40], [-8, 77]], [[7.5, -2], [7.8, 40], [8, 77]]],
  apart: [[[-7.5, -2], [-11, 40], [-14, 77]], [[7.5, -2], [11, 40], [14, 77]]],
  walk: [[[-7, -2], [-11, 38], [-18, 75]], [[7, -2], [11, 39], [15, 77]]],
  sit: [[[-6, 0], [26, 1], [26, 38]], [[6, 0], [34, -1], [34, 37]]],
  sitFront: [[[-7.5, 0], [-9, 12], [-9, 42]], [[7.5, 0], [9, 12], [9, 42]]],
  cross: [[[-6, 0], [28, 0], [28, 38]], [[6, -2], [30, -8], [44, 22]]],
};

function shoeSvg(ax, ay, dir, kind, color) {
  if (kind === "none") return "";
  const c = color || (kind === "formal" ? "#2b2420" : kind === "slippers" ? "#5b8fcb" : kind === "heels" ? "#8e2c3a" : "#ffffff");
  const sole = kind === "sneakers" ? "#d0d4d8" : tone(c, -0.25);
  if (dir === 0) {
    return `<path d="M${f1(ax - 7)} ${f1(ay + 7)} C${f1(ax - 8.2)} ${f1(ay + 0.6)} ${f1(ax - 4)} ${f1(ay - 1.4)} ${f1(ax)} ${f1(ay - 1.4)} C${f1(ax + 4)} ${f1(ay - 1.4)} ${f1(ax + 8.2)} ${f1(ay + 0.6)} ${f1(ax + 7)} ${f1(ay + 7)} Z" fill="${c}"/><rect x="${f1(ax - 7.6)}" y="${f1(ay + 5)}" width="15.2" height="2.6" rx="1.2" fill="${sole}"/>`;
  }
  const d = dir;
  return `<path d="M${f1(ax - 5 * d)} ${f1(ay - 2)} L${f1(ax + 3 * d)} ${f1(ay - 2)} C${f1(ax + 10 * d)} ${f1(ay - 1)} ${f1(ax + 13 * d)} ${f1(ay + 2.6)} ${f1(ax + 13 * d)} ${f1(ay + 5.4)} L${f1(ax - 5.4 * d)} ${f1(ay + 5.4)} Z" fill="${c}"/><path d="M${f1(ax - 5.4 * d)} ${f1(ay + 5.6)} L${f1(ax + 13 * d)} ${f1(ay + 5.6)}" stroke="${sole}" stroke-width="2.2" stroke-linecap="round"/>`;
}

// ── the person ─────────────────────────────────────────────────────────────
/**
 * o.pose: "stand" | "apart" | "walk" | "sit" | "sitFront" | "cross" | "bust" (no legs).
 * o.x, o.y: the feet (stand/apart/walk) or the hip (others). o.s: scale. o.flip: mirror.
 * o.top: { kind: "tshirt"|"shirt"|"polo"|"sweater"|"pyjama"|"suit"|"blouse"|"dress"|"labcoat"|"galabeya", color, fill, tie, pattern }
 * o.outer: { color, long, pockets } – an open jacket or cardigan over the top.
 * o.legs: { kind: "trousers"|"jeans"|"skirt"|"longskirt"|"shorts"|"pyjama", color, fill }
 * o.armR / o.armL: points from the shoulder (right = +x); o.rHand / o.lHand: "fist"|"open"|"point"|"none".
 * o.held: SVG drawn over the sleeves and under the hands (hip units). o.front: SVG over everything.
 * Face: eyes, mouth, brows, look, lookY, glasses, facial ("mustache"|"beard"|"stubble"), facialColor, tilt.
 * Hair: o.hair = a MEN_HAIR name (+ o.hairColor) or a WOMEN_HAIR object; o.hijab = { color, style }.
 */
function person(o) {
  const pose = o.pose || "stand";
  const s = o.s || 1;
  const female = o.kind === "woman" || o.kind === "girl";
  const k = skinOf(o.skin);
  const top = o.top || { kind: "tshirt", color: "#5d6d7e" };
  const legs = o.legs || { kind: "trousers", color: "#34495e" };
  const hs = o.headScale || (o.kind === "girl" || o.kind === "boy" ? 1.32 : 1.2);
  const sh = female ? 15.6 : 17;
  const armR = o.armR || [[sh - 1, -40], [sh + 2, -16], [sh + 3, 6]];
  const armL = o.armL || [[-sh + 1, -40], [-sh - 2, -16], [-sh - 3, 6]];
  const shortSleeves = ["tshirt", "polo", "blouseShort"].includes(top.kind) && !o.outer;
  const sleeveCol = o.outer ? o.outer.color : top.kind === "labcoat" ? "#f8fafb" : top.color;
  const wSleeve = o.kind === "girl" || o.kind === "boy" ? 7.6 : 8.8;
  const hairSet = o.hair && typeof o.hair === "object" ? o.hair : null;
  const hj = o.hijab ? hijab(o.hijab.color, o.hijab.style) : null;
  let b = "";

  if (o.shadow !== false && pose !== "bust" && ["stand", "apart", "walk"].includes(pose)) b += `<ellipse cx="0" cy="${84 + 1}" rx="${o.shadowRx || 26}" ry="4.6" fill="#3b2a1a" opacity=".14"/>`;
  // hair behind the body
  const head = (inner) => `<g transform="translate(0 ${HEAD_Y}) rotate(${o.tilt || 0}) scale(${hs})">${inner}</g>`;
  if (hairSet && hairSet.behind) b += head(hairSet.behind);

  // legs
  const legPts = pose === "bust" ? null : (o.legPts || LEGS[pose] || LEGS.stand);
  const ldir = ["sit", "cross"].includes(pose) ? 1 : 0;
  const shoeKind = o.shoes || (top.kind === "suit" ? "formal" : "sneakers");
  if (legPts) {
    const lc = legs.fill || legs.color || "#34495e";
    const lw = 13;
    const longCover = legs.kind === "longskirt" || top.kind === "galabeya" || top.kind === "dress";
    const legColor = legs.kind === "skirt" || legs.kind === "longskirt" || top.kind === "dress" ? (o.tights || k.base) : legs.kind === "shorts" ? k.base : lc;
    const lw2 = legs.kind === "skirt" || legs.kind === "shorts" || top.kind === "dress" ? 7.6 : lw;
    legPts.forEach((pts, i) => {
      const col = i === 1 ? legColor : (typeof legColor === "string" && legColor.startsWith("#") ? tone(legColor, -0.12) : legColor);
      b += `<path d="${path_(pts)}" stroke="${col}" stroke-width="${lw2}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      if (legs.kind === "shorts") b += `<path d="${path_(pts.slice(0, 2).map((p, j) => j ? [pts[0][0] + (p[0] - pts[0][0]) * 0.55, pts[0][1] + (p[1] - pts[0][1]) * 0.55] : p))}" stroke="${lc}" stroke-width="${lw + 1}" fill="none" stroke-linecap="round"/>`;
      if (legs.kind === "jeans") b += `<path d="${path_(pts)}" stroke="${tone(legs.color, 0.25)}" stroke-width=".7" stroke-dasharray="2 1.6" fill="none" transform="translate(3 0)" opacity=".7"/>`;
      const [ax, ay] = pts[pts.length - 1];
      b += shoeSvg(ax, ay + 1, ldir, shoeKind, o.shoeColor);
    });
    if (legs.kind === "skirt" || legs.kind === "longskirt" || top.kind === "dress" || top.kind === "galabeya") {
      const len = legs.kind === "skirt" ? 42 : 74;
      const col = top.kind === "dress" || top.kind === "galabeya" ? (top.fill || top.color) : (legs.fill || legs.color);
      if (ldir) {
        // a seated skirt: over the thighs and down to the knees/shins
        b += `<path d="M-16 -4 L14 -4 C26 -6 36 -6 40 -2 L${longCover ? 42 : 40} ${longCover ? 30 : 10} L${longCover ? 20 : 22} ${longCover ? 30 : 10} L16 8 L-16 8 Z" fill="${col}"/>`;
      } else {
        b += `<path d="M-15.5 -4 L15.5 -4 L${f1(17 + len * 0.1)} ${len} L${f1(-17 - len * 0.1)} ${len} Z" fill="${col}"/><path d="M5 0 L7 ${len - 2} M-6 2 L-8 ${len - 2}" stroke="${tone(col, -0.12)}" stroke-width="1.3"/>`;
      }
    } else {
      // trousers waist
      b += `<path d="M-14.6 -6 L14.6 -6 L14.6 3 L-14.6 3 Z" fill="${legs.kind === "shorts" ? legs.color : (legs.fill || tone(legs.color, -0.1))}"/>`;
    }
  }

  // torso
  const torso = female
    ? "M-15.6 -39 C-15.6 -46 -9 -49 -5.6 -49.5 L5.6 -49.5 C9 -49 15.6 -46 15.6 -39 L13 -19 L14.8 1 L-14.8 1 L-13 -19 Z"
    : "M-17 -39 C-17 -46 -10 -49 -6 -49.5 L6 -49.5 C10 -49 17 -46 17 -39 L15.6 1 L-15.6 1 Z";
  const topFill = top.fill || top.color || "#5d6d7e";
  const long = top.kind === "labcoat" || top.kind === "galabeya";
  b += `<path d="${torso}" fill="${topFill}"/>`;
  b += `<g clip-path="${clip(`<path d="${torso}"/>`)}"><rect x="7" y="-52" width="14" height="56" fill="#000" opacity=".07"/></g>`;
  const neckSkin = `<path d="M-5.4 -49.6 Q0 -42.6 5.4 -49.6 Z" fill="${k.base}"/>`;
  switch (top.kind) {
    case "tshirt": b += neckSkin + `<path d="M-5.6 -49.6 Q0 -42 5.6 -49.6" stroke="${tone(top.color, -0.18)}" stroke-width="1.6" fill="none"/>`; break;
    case "sweater": b += neckSkin + `<path d="M-6 -49.4 Q0 -42.6 6 -49.4" stroke="${tone(top.color, -0.15)}" stroke-width="2.6" fill="none"/><path d="M-15.4 -2 L15.4 -2" stroke="${tone(top.color, -0.15)}" stroke-width="3.2"/>`; break;
    case "pyjama": b += `<path d="M-6 -49.6 L0 -38 L6 -49.6" fill="${k.base}"/><path d="M-6.6 -49.6 L0 -37 L6.6 -49.6" stroke="${top.color ? tone(top.color, -0.3) : "#2c3e50"}" stroke-width="2.2" fill="none" stroke-linejoin="round"/><path d="M0 -37 L0 0" stroke="${tone(top.color || "#5b8fcb", -0.3)}" stroke-width="1"/>${[-28, -18, -8].map((y) => `<circle cx="2.2" cy="${y}" r="1" fill="#fff"/>`).join("")}`; break;
    case "shirt": case "suit": case "labcoat": {
      const shirt = top.kind === "shirt" ? topFill : top.shirt || "#f4f6f7";
      if (top.kind !== "shirt") b += `<path d="M-6 -49.5 L6 -49.5 L4 -6 L-4 -6 Z" fill="${shirt}"/>`;
      b += `<path d="M-5.6 -49.6 L0 -43.6 L5.6 -49.6 L4.6 -51 L0 -47.4 L-4.6 -51 Z" fill="${top.kind === "shirt" ? tone(top.color || "#ffffff", -0.08) : "#ffffff"}"/>`;
      b += `<path d="M-6 -50 L-1 -43 L-6.4 -42 Z M6 -50 L1 -43 L6.4 -42 Z" fill="${top.kind === "shirt" ? tone(top.color || "#ffffff", 0.2) : "#ffffff"}"/>`;
      if (top.tie) b += `<path d="M0 -44.6 L-2.2 -41.6 L0 -22 L2.2 -41.6 Z" fill="${top.tie}"/><path d="M-1.6 -45 L1.6 -45 L1 -42.4 L-1 -42.4 Z" fill="${tone(top.tie, -0.2)}"/>`;
      else if (top.kind === "shirt") b += [-38, -28, -18, -8].map((y) => `<circle cx="0" cy="${y}" r=".9" fill="${tone(top.color || "#ffffff", -0.25)}"/>`).join("");
      if (top.kind === "suit" || top.kind === "labcoat") {
        const jc = top.kind === "labcoat" ? "#f8fafb" : top.color;
        const bottom = top.kind === "labcoat" ? 30 : 4;
        b += `<path d="M-17 -39 C-17 -46 -10 -49 -6 -49.5 L-4 -49.5 L-1.4 -26 L-4 ${bottom} L-18 ${bottom} Z" fill="${jc}"/><path d="M17 -39 C17 -46 10 -49 6 -49.5 L4 -49.5 L1.4 -26 L4 ${bottom} L18 ${bottom} Z" fill="${tone(jc, -0.06)}"/>`;
        b += `<path d="M-6 -49.5 L-3.6 -36 L-8.4 -40 Z M6 -49.5 L3.6 -36 L8.4 -40 Z" fill="${tone(jc, -0.14)}"/>`;
        if (top.kind === "labcoat") b += `<rect x="-15" y="0" width="9" height="8" rx="1.5" fill="${tone(jc, -0.08)}"/><rect x="6" y="0" width="9" height="8" rx="1.5" fill="${tone(jc, -0.12)}"/><rect x="7" y="-32" width="7" height="6" rx="1" fill="${tone(jc, -0.1)}"/><path d="M9 -34 L9 -28 M11.6 -34 L11.6 -29" stroke="#2e86c1" stroke-width="1.2"/>`;
        else b += `<circle cx="-2.6" cy="-14" r="1" fill="${tone(jc, -0.35)}"/><circle cx="-2.6" cy="-6" r="1" fill="${tone(jc, -0.35)}"/>`;
      }
      break;
    }
    case "polo": b += neckSkin + `<path d="M-5.6 -49.6 L0 -45 L5.6 -49.6 L6.6 -45 L1.2 -43 L-1.2 -43 L-6.6 -45 Z" fill="${tone(top.color, 0.15)}"/><circle cx="0" cy="-40" r=".9" fill="#fff"/><circle cx="0" cy="-35" r=".9" fill="#fff"/>`; break;
    case "blouse": b += neckSkin + `<path d="M-5.6 -49.6 Q0 -40 5.6 -49.6" stroke="${tone(top.color, -0.14)}" stroke-width="1.4" fill="none"/>`; break;
    case "dress": b += neckSkin + `<path d="M-14 -16 L14 -16" stroke="${tone(top.color, -0.16)}" stroke-width="2.4"/>`; break;
    case "galabeya": b += `<path d="M-5 -49.6 L0 -40 L5 -49.6 Z" fill="${k.base}"/><path d="M0 -40 L0 -22" stroke="${tone(top.color, -0.18)}" stroke-width="1.4"/>`; break;
    default: break;
  }
  if (top.apron) b += `<path d="M-11 -30 L11 -30 L13 ${long ? 30 : 40} L-13 ${long ? 30 : 40} Z" fill="${top.apron}"/><path d="M-11 -30 L-6 -48 M11 -30 L6 -48" stroke="${top.apron}" stroke-width="2"/><rect x="-6" y="-14" width="12" height="9" rx="2" fill="${tone(top.apron, -0.1)}"/>`;
  if (o.outer) {
    const oc = o.outer.color, bottom = o.outer.long ? 34 : 2;
    b += `<path d="M-17 -39 C-17 -46 -10 -49 -6 -49.5 L-4 -49.5 L-5 ${bottom} L-19 ${bottom} Z" fill="${oc}"/><path d="M17 -39 C17 -46 10 -49 6 -49.5 L4 -49.5 L5 ${bottom} L19 ${bottom} Z" fill="${tone(oc, -0.08)}"/>`;
    b += `<path d="M-4.5 -49 L-5 ${bottom} M4.5 -49 L5 ${bottom}" stroke="${tone(oc, -0.22)}" stroke-width="1.2"/>`;
    if (o.outer.pockets) b += `<rect x="-16.5" y="${bottom - 16}" width="9" height="8" rx="1.5" fill="${tone(oc, -0.12)}"/><rect x="7.5" y="${bottom - 16}" width="9" height="8" rx="1.5" fill="${tone(oc, -0.18)}"/>`;
  }
  if (o.bag) b += `<path d="M-13 -46 L15 4" stroke="${tone(o.bag, -0.2)}" stroke-width="2"/><rect x="9" y="0" width="15" height="12" rx="3" fill="${o.bag}"/><rect x="9" y="0" width="15" height="4" rx="2" fill="${tone(o.bag, -0.15)}"/>`;

  // neck and head
  b += `<rect x="-3.7" y="-58" width="7.4" height="10" fill="${k.base}"/><rect x="-3.7" y="-58" width="7.4" height="3.4" fill="${k.shade}"/>`;
  let h = "";
  if (hj) h += hj.back;
  h += face({ skin: o.skin, look: o.look, lookY: o.lookY, eyes: o.eyes, mouth: o.mouth, brows: o.brows, glasses: o.glasses, glassesColor: o.glassesColor, lashes: female, facial: o.facial, facialColor: o.facialColor, ears: !(hairSet || (hj && hj.noEars)), narrow: hj && hj.narrow, browColor: o.browColor });
  if (hairSet && hairSet.shade) h += hairSet.shade;
  if (!hj && !hairSet && o.hair !== "none") h += (MEN_HAIR[o.hair || "short"] || MEN_HAIR.short)(o.hairColor || "#2a1a10");
  if (hairSet && hairSet.front) h += hairSet.front;
  if (hj) h += hj.front;
  if (o.cap) h += o.cap;
  b += head(h);

  // arms in front, the held thing, the hands
  b += armSvg(armL, { sleeve: sleeveCol, short: shortSleeves, skin: o.skin, w: wSleeve });
  b += armSvg(armR, { sleeve: sleeveCol, short: shortSleeves, skin: o.skin, w: wSleeve });
  if (o.held) b += o.held;
  b += handOf(armL, o.lHand || "fist", o.skin) + handOf(armR, o.rHand || "fist", o.skin);
  if (o.front) b += o.front;

  const byFeet = ["stand", "apart", "walk"].includes(pose);
  return at(o.x, o.y - (byFeet ? 84 * s : 0), s, b, o.flip);
}

/** Someone lying in bed: only the head on the pillow and the arm over the blanket (drawn by the caller). */
function sleeper(o) {
  const hs = o.headScale || 1.2;
  const hairSet = o.hair && typeof o.hair === "object" ? o.hair : null;
  let h = "";
  if (hairSet && hairSet.behind) h += hairSet.behind;
  h += face({ skin: o.skin, eyes: "closed", mouth: o.mouth || "sleep", lashes: o.kind === "woman", facial: o.facial, facialColor: o.facialColor, ears: !hairSet });
  if (!hairSet) h += (MEN_HAIR[o.hair || "short"] || MEN_HAIR.short)(o.hairColor || "#2a1a10");
  else h += hairSet.front;
  return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${o.angle ?? -70}) scale(${f1((o.s || 1) * hs)})">${h}</g>`;
}

/** "Zz" over a sleeper. */
const zzz = (x, y, s = 1, color = "#5b7db1") => `<g fill="${color}" font-family="Arial, sans-serif" font-weight="bold"><text x="${x}" y="${y}" font-size="${f1(14 * s)}">z</text><text x="${f1(x + 10 * s)}" y="${f1(y - 10 * s)}" font-size="${f1(18 * s)}">z</text><text x="${f1(x + 24 * s)}" y="${f1(y - 24 * s)}" font-size="${f1(22 * s)}">Z</text></g>`;

module.exports = { SKIN, HEAD_Y, skinOf, face, MEN_HAIR, WOMEN_HAIR, hijab, person, sleeper, zzz, LEGS, stripes };
