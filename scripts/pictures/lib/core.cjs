// Core helpers for the code-drawn lesson pictures (flat vector style).
// Every picture is built as an SVG string; patterns, gradients and clip paths
// are collected per picture with def() and written into <defs> by svg().
const fs = require("fs");
const path = require("path");

const f1 = (n) => (Math.round(n * 10) / 10).toString();
const AR_FONT = "'Noto Naskh Arabic','Geeza Pro',serif";

/** Darken (amt < 0) or lighten (amt > 0) a #rrggbb colour. */
function tone(hex, amt) {
  if (!hex || hex[0] !== "#") return hex;
  const n = parseInt(hex.slice(1), 16);
  const ch = [n >> 16, (n >> 8) & 255, n & 255].map((c) => Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt))));
  return "#" + ch.map((c) => c.toString(16).padStart(2, "0")).join("");
}

// ── per-picture definitions ────────────────────────────────────────────────
let DEFS = new Map();
let UID = 0;
function begin() {
  DEFS = new Map();
  UID = 0;
}
/** Register a definition once (by id) and return the id. */
function def(id, markup) {
  if (!DEFS.has(id)) DEFS.set(id, markup(id));
  return id;
}
const uid = (p = "u") => `${p}${++UID}`;

/** view: an optional crop [x, y, w, h] of the drawing (a zoom on the action). */
function svg(w, h, label, body, view) {
  const defs = [...DEFS.values()].join("");
  const vb = view ? view.join(" ") : `0 0 ${w} ${h}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${label}">\n<defs>${defs}</defs>\n${body}\n</svg>\n`;
}

// ── paints ─────────────────────────────────────────────────────────────────
const key = (s) => s.replace(/[^a-z0-9]/gi, "");
function vgrad(top, bottom) {
  return `url(#${def(`vg${key(top)}${key(bottom)}`, (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>`)})`;
}
function radial(inner, outer) {
  return `url(#${def(`rg${key(inner)}${key(outer)}`, (id) => `<radialGradient id="${id}" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="${inner}"/><stop offset="1" stop-color="${outer}"/></radialGradient>`)})`;
}
function glow(color) {
  return `url(#${def(`gl${key(color)}`, (id) => `<radialGradient id="${id}"><stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`)})`;
}
/** Vertical stripes (pyjamas, shirts). */
function stripes(base, line, w = 7, lw = 2.4) {
  return `url(#${def(`st${key(base)}${key(line)}${w}`, (id) => `<pattern id="${id}" width="${w}" height="10" patternUnits="userSpaceOnUse"><rect width="${w}" height="10" fill="${base}"/><rect width="${lw}" height="10" fill="${line}"/></pattern>`)})`;
}
function dots(base, dot, w = 12, r = 1.6) {
  return `url(#${def(`dt${key(base)}${key(dot)}${w}`, (id) => `<pattern id="${id}" width="${w}" height="${w}" patternUnits="userSpaceOnUse"><rect width="${w}" height="${w}" fill="${base}"/><circle cx="${w / 2}" cy="${w / 2}" r="${r}" fill="${dot}"/></pattern>`)})`;
}
function checks(base, line, w = 14) {
  return `url(#${def(`ck${key(base)}${key(line)}${w}`, (id) => `<pattern id="${id}" width="${w}" height="${w}" patternUnits="userSpaceOnUse"><rect width="${w}" height="${w}" fill="${base}"/><rect width="${w / 2}" height="${w / 2}" fill="${line}" opacity=".55"/><rect x="${w / 2}" y="${w / 2}" width="${w / 2}" height="${w / 2}" fill="${line}" opacity=".55"/></pattern>`)})`;
}
function tiles(base, line, w = 22) {
  return `url(#${def(`tl${key(base)}${key(line)}${w}`, (id) => `<pattern id="${id}" width="${w}" height="${w}" patternUnits="userSpaceOnUse"><rect width="${w}" height="${w}" fill="${base}"/><path d="M0 0 H${w} M0 0 V${w}" stroke="${line}" stroke-width="1.4"/></pattern>`)})`;
}
/** A clip path from a shape; returns the clip-path attribute value. */
function clip(shape) {
  const id = uid("c");
  DEFS.set(id, `<clipPath id="${id}">${shape}</clipPath>`);
  return `url(#${id})`;
}

const path_ = (pts) => pts.map((p, i) => `${i ? "L" : "M"}${f1(p[0])} ${f1(p[1])}`).join(" ");
/** A smooth path through points (Catmull-Rom → Bézier). */
function smooth(pts, closed = false) {
  const p = closed ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${f1(p[1][0])} ${f1(p[1][1])}`;
  for (let i = 1; i < p.length - 2; i++) {
    const [x0, y0] = p[i - 1], [x1, y1] = p[i], [x2, y2] = p[i + 1], [x3, y3] = p[i + 2];
    d += ` C${f1(x1 + (x2 - x0) / 6)} ${f1(y1 + (y2 - y0) / 6)} ${f1(x2 - (x3 - x1) / 6)} ${f1(y2 - (y3 - y1) / 6)} ${f1(x2)} ${f1(y2)}`;
  }
  return closed ? d + " Z" : d;
}

const g = (transform, inner) => `<g transform="${transform}">${inner}</g>`;
const at = (x, y, s, inner, flip = false) => g(`translate(${f1(x)} ${f1(y)}) scale(${flip ? -s : s} ${s})`, inner);

function arText(x, y, size, text, { anchor = "middle", weight = "normal", fill = "#2f2a26" } = {}) {
  return `<text x="${x}" y="${y}" font-family="${AR_FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" direction="rtl">${text}</text>`;
}
function latin(x, y, size, text, { anchor = "middle", weight = "bold", fill = "#2f2a26" } = {}) {
  return `<text x="${x}" y="${y}" font-family="Arial, Helvetica, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${text}</text>`;
}

/** Write a picture to public/images/…; returns the public path. */
function save(root, rel, content) {
  const file = path.join(root, "public", rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  return "/" + rel.replace(/\\/g, "/");
}

module.exports = { f1, AR_FONT, tone, begin, def, uid, svg, vgrad, radial, glow, stripes, dots, checks, tiles, clip, path_, smooth, g, at, arText, latin, save };
