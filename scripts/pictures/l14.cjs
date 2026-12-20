// Lesson 14 «مَا لَوْنُ هَذَا الْقَلَمِ؟» (book p. 217 and the dialogue of p. 219): the classroom and Sharif's room.
// node scripts/pictures/l14.cjs [name-filter]
const path = require("path");
const C = require("./lib/core.cjs");
const P = require("./lib/people.cjs");
const T = require("./lib/props.cjs");

const ROOT = path.join(__dirname, "..", "..");
const DIR = "images/a1/unit-7";
const { person } = P;

const PICS = [];
const pic = (name, alt, draw, size, view) => PICS.push({ name, alt, draw, size: size || [1200, 640], view });

const TEACHER = { skin: "light", hair: "short", hairColor: "#3a2417", glasses: true, facial: "mustache", facialColor: "#3a2417", top: { kind: "suit", color: "#f4f6f7", shirt: "#ecf0f1", tie: "#34495e" } };
const desk = (x, y, w) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="12" rx="4" fill="#c49a72"/><rect x="${x - w / 2 + 6}" y="${y + 12}" width="${w - 12}" height="56" fill="#a5713f"/>`;
const pupil = (x, y, skin, color, o = {}) => person({ kind: "boy", skin, hair: "short", hairColor: "#1b1b1b", pose: "sitFront", x, y, s: 1.0, top: { kind: "sweater", color }, legs: { kind: "trousers", color: "#34495e" }, look: 1, mouth: "smile", ...o });

// ── the two classroom scenes, side by side (the pen and the bag) ──────────────
function scene(what) {
  let b = `<rect width="560" height="420" fill="#eef3e8"/><rect y="320" width="560" height="100" fill="#d8cdb8"/>`;
  b += T.blackboard(60, 30, 440, 190, "none");
  b += `<rect x="70" y="204" width="420" height="10" fill="#8d6e63"/>`;
  b += person({ ...TEACHER, pose: "stand", x: 360, y: 340, s: 1.35, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: -1, eyes: "open", mouth: "open",
    armL: [[-17, -40], [-34, -64], what === "pen" ? [-30, -102] : [-46, -78]],
    held: what === "pen"
      ? `<g transform="translate(-30 -112) rotate(-16)"><rect x="-5" y="-26" width="10" height="52" rx="4" fill="#212121"/><rect x="-5" y="-26" width="10" height="9" rx="3" fill="#455a64"/><path d="M-3 26 L0 36 L3 26 Z" fill="#212121"/></g>`
      : `<g transform="translate(-48 -84)"><rect x="-30" y="-12" width="60" height="62" rx="12" fill="#212121"/><path d="M-14 -12 q14 -24 28 0" stroke="#000000" stroke-width="6" fill="none"/><rect x="-18" y="18" width="36" height="22" rx="5" fill="#37474f"/></g>`,
    armR: [[17, -40], [26, -20], [24, 0]] });
  b += desk(130, 330, 190) + pupil(100, 328, "light", "#8e5a3a", { armR: [[17, -40], [30, -60], [30, -92]], rHand: "point" });
  b += desk(300, 360, 150) + pupil(272, 360, "tan", "#5d6d7e", { armR: [[17, -40], [28, -22], [10, -10]] });
  return b;
}
pic("teacher-class", "Zwei Bilder aus dem Klassenzimmer: Der Lehrer an der Tafel zeigt einen schwarzen Stift (rechts) und eine schwarze Tasche (links); zwei Schüler sitzen vor ihm.", () => `<rect width="1200" height="440" rx="24" fill="#dfe6ec"/><g transform="translate(24 10)">${scene("bag")}</g><g transform="translate(616 10)">${scene("pen")}</g>`, [1200, 440]);

// ── Sharif's bedroom: Samir asks about its colour ─────────────────────────────
pic("samir-sharif-scene", "In Scharifs Zimmer: Samir fragt Scharif nach den Farben – das Zimmer ist grün, das Bett und der Schreibtisch sind weiß.", () => {
  let b = T.room(1200, 640, { wall: "#cfe8c8", floorY: 470, floor: "wood", floorColor: "#c9a47a" });
  b += T.windowView(80, 80, 240, 220, { sky: "day", curtains: "#f4f6f7" }) + T.framePic(470, 120, 120, 90);
  const bd = T.bed(80, 420, 330, { frame: "#ffffff", blanket: "#fdfefe" });
  b += bd.back + bd.front;
  b += `<rect x="780" y="340" width="360" height="22" rx="6" fill="#ffffff" stroke="#cfd8dc" stroke-width="3"/><rect x="796" y="362" width="14" height="150" fill="#ffffff" stroke="#cfd8dc" stroke-width="3"/><rect x="1108" y="362" width="14" height="150" fill="#ffffff" stroke="#cfd8dc" stroke-width="3"/><rect x="1080" y="290" width="46" height="50" rx="4" fill="#90a4ae"/><rect x="820" y="318" width="60" height="22" rx="3" fill="#ffffff" stroke="#b0bec5" stroke-width="2"/>`;
  b += person({ skin: "light", hair: "short", hairColor: "#2a1a10", pose: "stand", x: 540, y: 620, s: 1.55, top: { kind: "sweater", color: "#27ae60" }, legs: { kind: "jeans", color: "#2e4053" }, shoes: "sneakers", look: 1, eyes: "open", mouth: "open", armR: [[17, -40], [30, -50], [40, -72]], rHand: "open", armL: [[-17, -40], [-24, -18], [-20, 2]] });
  b += person({ skin: "tan", hair: "curly", hairColor: "#1b1b1b", glasses: true, pose: "stand", x: 700, y: 620, s: 1.55, top: { kind: "sweater", color: "#c0392b" }, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: -1, eyes: "happy", mouth: "smile", armL: [[-17, -40], [-30, -30], [-26, -22]], armR: [[17, -40], [24, -18], [20, 2]] });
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
