// Lesson 13 «مَا السِّعْرُ؟» (book pp. 206–216): the shops, the shop window, the cheques.
// node scripts/pictures/l13.cjs [name-filter]
const path = require("path");
const C = require("./lib/core.cjs");
const P = require("./lib/people.cjs");
const T = require("./lib/props.cjs");
const { H } = require("./l20.cjs");

const ROOT = path.join(__dirname, "..", "..");
const DIR = "images/a1/unit-7";
const { person } = P;
const { tone } = C;
const { numText } = H;

const PICS = [];
const pic = (name, alt, draw, size, view) => PICS.push({ name, alt, draw, size: size || [1200, 640], view });
const AR = (s) => String(s).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);

// the speakers (their round avatars exist: same hair, same clothes)
const ZABUN = { skin: "light", hair: "short", hairColor: "#1b1b1b", top: { kind: "sweater", color: "#2874a6" } };
const BAI = { skin: "light", hair: "short", hairColor: "#1b1b1b", facial: "mustache", facialColor: "#1b1b1b", top: { kind: "sweater", color: "#5d6d7e" } };
const BAIA = { kind: "woman", skin: "light", hijab: { color: "#5d6d7e" }, top: { kind: "blouse", color: "#ffffff" } };
const MUSHTARI = { skin: "light", hair: "short", hairColor: "#2a1a10", top: { kind: "sweater", color: "#34495e" } };

const tag = (x, y, text, c = "#fff176") => `<g transform="translate(${x} ${y}) rotate(-6)"><rect x="-46" y="-18" width="92" height="36" rx="6" fill="${c}" stroke="#c9a227" stroke-width="2"/><circle cx="-36" cy="0" r="4" fill="#ffffff" stroke="#c9a227" stroke-width="1.6"/>${numText(8, 9, 24, text, { fill: "#b71c1c" })}</g>`;
const hanger = (x, y, s = 1) => C.at(x, y, s, `<path d="M0 -16 q0 -12 10 -12 q10 0 10 10" stroke="#8d6e63" stroke-width="3" fill="none"/><path d="M0 -14 L-40 6 H40 Z" stroke="#8d6e63" stroke-width="3" fill="none"/>`);

// ── Dialogue 1: a shop with a suit, pens and a toy ───────────────────────────
pic("shop-scene", "Im Laden: Ein junger Kunde fragt den Verkäufer mit Schnurrbart nach den Preisen – Anzug, Stift und Spielzeug.", () => {
  let b = T.room(1200, 640, { wall: "#f6ead4", floorY: 470, floor: "wood", floorColor: "#c9a577" });
  b += `<rect x="40" y="60" width="480" height="40" rx="10" fill="#1f8a8a"/>` + C.arText(280, 90, 28, "كُلُّ شَيْءٍ بِسِعْرٍ مُنَاسِب", { weight: "bold", fill: "#ffffff" });
  // the suit on a hanger
  b += `<path d="M120 130 H380" stroke="#8d6e63" stroke-width="8"/>` + hanger(180, 130, 1.3) + `<g transform="translate(180 150)"><path d="M-44 0 L-60 40 L-60 190 L60 190 L60 40 L44 0 Z" fill="#2c3e50"/><path d="M0 0 L-14 80 L0 190 L14 80 Z" fill="#ffffff"/><path d="M0 8 L-6 30 L0 120 L6 30 Z" fill="#922b21"/><path d="M-44 0 L0 70 L-20 0 Z M44 0 L0 70 L20 0 Z" fill="#1f2d3a"/></g>`;
  b += `<g transform="translate(300 150)"><path d="M-44 0 L-60 40 L-60 190 L60 190 L60 40 L44 0 Z" fill="#7f8c8d"/><path d="M0 0 L-14 80 L0 190 L14 80 Z" fill="#ffffff"/><path d="M-44 0 L0 70 L-20 0 Z M44 0 L0 70 L20 0 Z" fill="#5f6a6a"/></g>`;
  // the counter with a pen cup and a toy
  b += `<rect x="560" y="520" width="600" height="26" rx="8" fill="#8d6e63"/><rect x="572" y="546" width="576" height="94" fill="#a1887f"/><path d="M860 546 V640" stroke="#8d6e63" stroke-width="4"/>`;
  b += `<g transform="translate(640 520)"><rect x="-26" y="-60" width="52" height="60" rx="8" fill="#2e86c1"/>${[-14, -2, 10].map((x, i) => `<rect x="${x}" y="${-92 + i * 4}" width="6" height="40" rx="2" fill="${["#c0392b", "#27ae60", "#f39c12"][i]}" transform="rotate(${-8 + i * 8} ${x} -50)"/>`).join("")}</g>`;
  b += `<g transform="translate(1040 520)"><rect x="-34" y="-40" width="68" height="40" rx="6" fill="#e74c3c"/><circle cx="-18" cy="0" r="12" fill="#37474f"/><circle cx="18" cy="0" r="12" fill="#37474f"/><rect x="-14" y="-62" width="28" height="24" rx="6" fill="#f4d03f"/><circle cx="-5" cy="-52" r="2.4" fill="#263238"/><circle cx="5" cy="-52" r="2.4" fill="#263238"/></g>`;
  b += person({ ...BAI, pose: "stand", x: 820, y: 650, s: 1.6, legs: { kind: "trousers", color: "#34495e" }, look: -1, eyes: "happy", mouth: "smile", armR: [[17, -40], [30, -30], [24, -22]], armL: [[-17, -40], [-30, -30], [-26, -22]] });
  b += `<rect x="560" y="520" width="600" height="26" rx="8" fill="#8d6e63"/><rect x="572" y="546" width="576" height="94" fill="#a1887f"/><path d="M860 546 V640" stroke="#8d6e63" stroke-width="4"/>`;
  b += person({ ...ZABUN, pose: "stand", x: 430, y: 620, s: 1.6, legs: { kind: "jeans", color: "#2e4053" }, shoes: "sneakers", look: 1, eyes: "open", mouth: "open", armR: [[17, -40], [34, -52], [48, -74]], rHand: "point", armL: [[-17, -40], [-24, -18], [-20, 2]] });
  return b;
});

// ── Dialogue 2: the clothes shop ─────────────────────────────────────────────
pic("clothes-shop-scene", "Im Kleidergeschäft: Eine Verkäuferin mit Kopftuch steht hinter dem Tresen, ein Käufer fragt nach dem Preis eines Hemdes und der Socken.", () => {
  let b = T.room(1200, 640, { wall: "#efe7f4", floorY: 480, floor: "plain", floorColor: "#cbbfae" });
  b += `<rect x="60" y="50" width="520" height="46" rx="12" fill="#7d3c98"/>` + C.arText(320, 86, 30, "مَلَابِس رِجَالِي", { weight: "bold", fill: "#ffffff" });
  b += `<path d="M60 150 H560" stroke="#8d6e63" stroke-width="8"/>`;
  [["#ecf0f1", 110], ["#85c1e9", 190], ["#f5b7b1", 270], ["#82e0aa", 350], ["#f7dc6f", 430], ["#bb8fce", 510]].forEach(([c, x]) => { b += hanger(x, 152, 1) + `<g transform="translate(${x} 168)"><path d="M-30 0 L-44 26 L-30 34 L-30 86 L30 86 L30 34 L44 26 L30 0 L12 -2 Q0 12 -12 -2 Z" fill="${c}" stroke="${tone(c, -0.2)}" stroke-width="2"/></g>`; });
  b += `<rect x="60" y="300" width="500" height="14" fill="#8d6e63"/><rect x="60" y="314" width="500" height="164" fill="#a1887f"/>` + [["#c0392b", 100], ["#2e86c1", 160], ["#27ae60", 220], ["#f39c12", 280]].map(([c, x]) => `<g transform="translate(${x} 300)"><rect x="-22" y="-54" width="44" height="54" rx="4" fill="${c}"/><rect x="-22" y="-54" width="44" height="12" fill="${tone(c, -0.2)}"/><path d="M-8 -30 v22 M8 -30 v22" stroke="#ffffff" stroke-width="3" opacity=".7"/></g>`).join("");
  b += `<rect x="680" y="520" width="460" height="26" rx="8" fill="#8d5a2b"/><rect x="692" y="546" width="436" height="94" fill="#6b4423"/><rect x="740" y="482" width="110" height="38" rx="5" fill="#455a64"/><rect x="748" y="462" width="60" height="24" rx="3" fill="#90a4ae"/>`;
  b += person({ ...BAIA, pose: "stand", x: 960, y: 650, s: 1.6, legs: { kind: "longskirt", color: "#4e342e" }, look: -1, eyes: "happy", mouth: "smile", armR: [[15.6, -40], [30, -30], [26, -20]], armL: [[-15.6, -40], [-30, -30], [-26, -20]] });
  b += `<rect x="680" y="520" width="460" height="26" rx="8" fill="#8d5a2b"/><rect x="692" y="546" width="436" height="94" fill="#6b4423"/><g transform="translate(880 520)"><rect x="-70" y="-30" width="140" height="30" rx="6" fill="#ffffff" stroke="#b0bec5" stroke-width="2"/><path d="M-50 -14 h100" stroke="#90a4ae" stroke-width="3"/></g>`;
  b += person({ ...MUSHTARI, pose: "stand", x: 480, y: 625, s: 1.6, legs: { kind: "trousers", color: "#2c3e50" }, shoes: "formal", look: 1, eyes: "open", mouth: "open", armR: [[17, -40], [34, -52], [46, -70]], rHand: "point", armL: [[-17, -40], [-24, -18], [-20, 2]] });
  return b;
});

// ── تدريب (٣): the price list in the shop window ──────────────────────────────
const LIST = [["بَدْلَة", "680.00", "badla"], ["قَمِيص", "120.00", "qamis"], ["جَوْرَب", "15.60", "jawrab"], ["حِذَاء", "170.60", "hidha"], ["جَاكِت", "650.00", "jaket"], ["حَقِيبَة", "120.00", "bag"], ["فُسْتَان", "570.20", "fustan"]];
const goodIcon = (k) => ({
  badla: `<path d="M-26 -30 L-34 -6 V34 H34 V-6 L26 -30 L12 -30 L0 -6 L-12 -30 Z" fill="#2c3e50"/><path d="M0 -6 L-8 20 L0 34 L8 20 Z" fill="#ffffff"/>`,
  qamis: `<path d="M-30 -30 L-44 -8 L-32 0 L-32 34 H32 V0 L44 -8 L30 -30 L12 -30 L0 -16 L-12 -30 Z" fill="#fdfefe" stroke="#90a4ae" stroke-width="3"/>`,
  jawrab: `<path d="M-14 -34 H6 V8 L24 24 Q32 34 20 36 L-10 34 Q-18 30 -14 18 Z" fill="#c0392b"/><path d="M-14 -34 H6 V-26 H-14 Z" fill="#fdfefe"/>`,
  hidha: `<path d="M-34 6 Q-34 -14 -14 -16 L-4 -30 H12 V-12 Q34 -8 34 10 V20 H-34 Z" fill="#2e86c1"/><rect x="-34" y="16" width="68" height="10" rx="4" fill="#ecf0f1"/>`,
  jaket: `<path d="M-26 -32 L-40 -8 V34 H-12 V-6 L0 8 L12 -6 V34 H40 V-8 L26 -32 L12 -32 L0 -14 L-12 -32 Z" fill="#8e5a3a"/>`,
  bag: `<rect x="-32" y="-14" width="64" height="48" rx="8" fill="#6d4c41"/><path d="M-16 -14 q16 -26 32 0" stroke="#4e342e" stroke-width="6" fill="none"/><rect x="-6" y="4" width="12" height="9" rx="2" fill="#d9b04a"/>`,
  fustan: `<path d="M-14 -34 L-24 -10 L-40 36 H40 L24 -10 L14 -34 L6 -34 L0 -22 L-6 -34 Z" fill="#c0392b"/><path d="M-24 -10 H24" stroke="#7b241c" stroke-width="3"/>`,
}[k]);
pic("shop-window", "Das Schaufenster eines Geschäfts mit einer Preisliste: Anzug 680, Hemd 120, Socken 15,60, Schuhe 170,60, Jacke 650, Tasche 120, Kleid 570,20.", () => {
  let b = `<rect width="1000" height="760" rx="26" fill="#cfd8dc"/><rect x="40" y="40" width="920" height="680" rx="16" fill="#8d6e63"/><rect x="62" y="62" width="876" height="636" rx="8" fill="${C.vgrad("#d6edf7", "#eef9ff")}"/>`;
  b += `<path d="M120 62 L300 698 M560 62 L720 698" stroke="#ffffff" stroke-width="30" opacity=".35"/>`;
  b += `<rect x="260" y="82" width="480" height="62" rx="14" fill="#1f8a8a"/>` + C.arText(500, 128, 40, "لَائِحَةُ الْأَسْعَارِ", { weight: "bold", fill: "#ffffff" });
  LIST.forEach(([n, price, k], i) => {
    const y = 190 + i * 70;
    b += `<rect x="120" y="${y - 30}" width="760" height="60" rx="12" fill="#ffffff" stroke="#9fb8cc" stroke-width="2"/>`;
    b += `<g transform="translate(180 ${y}) scale(.72)">${goodIcon(k)}</g>`;
    b += C.arText(840, y + 10, 34, n, { anchor: "start", weight: "bold", fill: "#263238" });
    b += numText(420, y + 12, 38, AR(price).replace(".", ","), { fill: "#c62828" });
    b += `<path d="M470 ${y} H700" stroke="#b0bec5" stroke-width="3" stroke-dasharray="3 8"/>`;
  });
  return b;
}, [1000, 760]);

// ── تدريب (٨): the cheques ─────────────────────────────────────────────────────
function cheque(amountDigits, words) {
  let b = `<rect width="1000" height="460" rx="24" fill="#e7ece9"/><rect x="30" y="30" width="940" height="400" rx="14" fill="#f4fbf2" stroke="#6b8f71" stroke-width="4"/>`;
  b += `<rect x="30" y="30" width="940" height="76" rx="14" fill="#3e7d57"/>` + C.arText(930, 82, 42, "بَنْكُ الْأُسْرَةِ · شِيك", { anchor: "start", weight: "bold", fill: "#ffffff" });
  b += C.arText(930, 150, 26, "التَّارِيخ:", { anchor: "start", weight: "bold", fill: "#3e5a46" }) + `<path d="M600 156 H800" stroke="#6b8f71" stroke-width="2"/>`;
  b += C.arText(930, 210, 26, "ادْفَعُوا لِأَمْرِ:", { anchor: "start", weight: "bold", fill: "#3e5a46" }) + `<path d="M450 216 H760" stroke="#6b8f71" stroke-width="2"/>`;
  b += C.arText(930, 270, 26, "مَبْلَغ:", { anchor: "start", weight: "bold", fill: "#3e5a46" });
  b += words ? C.arText(800, 272, 30, words, { anchor: "start", weight: "bold", fill: "#1a237e" }) : `<path d="M100 276 H800" stroke="#6b8f71" stroke-width="2" stroke-dasharray="6 8"/>`;
  b += `<rect x="70" y="312" width="270" height="70" rx="10" fill="#ffffff" stroke="#3e7d57" stroke-width="3"/>` + numText(205, 362, 38, AR(amountDigits), { fill: "#1a237e" }) + C.arText(90, 354, 20, "جُنَيْه", { fill: "#3e5a46" });
  b += `<path d="M560 380 q40 -50 80 -14 q40 36 80 -14" stroke="#1a237e" stroke-width="3" fill="none"/>` + C.arText(930, 384, 22, "التَّوْقِيع:", { anchor: "start", fill: "#3e5a46" });
  return b;
}
pic("cheque-example", "Ein Scheck mit dem Betrag 346 Pfund, ausgeschrieben: dreihundertsechsundvierzig Pfund, nur und nicht mehr.", () => cheque("346", "ثَلَاثُمِائَةٍ وَسِتَّةٌ وَأَرْبَعُونَ جُنَيْهًا فَقَطْ لَا غَيْرَ"), [1000, 460]);
pic("cheque-blank", "Ein Scheck mit dem Betrag 394,40 Pfund; die Zeile für den Betrag in Worten ist leer.", () => cheque("394,40", ""), [1000, 460]);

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
