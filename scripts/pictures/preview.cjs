// Render SVG pictures to a contact sheet PNG (for checking the drawings).
// node scripts/pictures/preview.cjs <out.png> <file.svg>... [--cols 4] [--w 400]
const path = require("path");
const sharp = require(path.join(__dirname, "..", "..", "node_modules", "sharp"));

(async () => {
  const args = process.argv.slice(2);
  const opt = (name, d) => { const i = args.indexOf(name); if (i < 0) return d; const v = args[i + 1]; args.splice(i, 2); return Number(v); };
  const cols = opt("--cols", 4), W = opt("--w", 400);
  const [out, ...files] = args;
  const tiles = [];
  for (const f of files) {
    const buf = await sharp(f, { density: 144 }).resize({ width: W }).png().toBuffer();
    const m = await sharp(buf).metadata();
    tiles.push({ buf, w: m.width, h: m.height });
  }
  const gap = 12, rowH = [];
  for (let r = 0; r * cols < tiles.length; r++) rowH.push(Math.max(...tiles.slice(r * cols, r * cols + cols).map((t) => t.h)));
  const width = cols * W + (cols + 1) * gap, height = rowH.reduce((a, b) => a + b + gap, gap);
  const comp = [];
  let y = gap;
  rowH.forEach((h, r) => {
    tiles.slice(r * cols, r * cols + cols).forEach((t, c) => comp.push({ input: t.buf, left: gap + c * (W + gap), top: y }));
    y += h + gap;
  });
  await sharp({ create: { width, height, channels: 3, background: "#dddddd" } }).composite(comp).png().toFile(out);
  console.log(out, tiles.length);
})();
