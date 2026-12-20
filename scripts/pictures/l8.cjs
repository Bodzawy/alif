// Lesson 8 «هَذِهِ حُجْرَتِي» (book pp. 146–147): the shop «كُلُّ شَيْءٍ لِلْبَيْتِ» and the office «مَا الْهِجَاءُ؟».
// node scripts/pictures/l8.cjs [name-filter]
const path = require("path");
const C = require("./lib/core.cjs");
const P = require("./lib/people.cjs");
const T = require("./lib/props.cjs");

const ROOT = path.join(__dirname, "..", "..");
const DIR = "images/a1/unit-4";
const { person, WOMEN_HAIR } = P;
const { tone } = C;

const PICS = [];
const pic = (name, alt, draw, size, view) => PICS.push({ name, alt, draw, size: size || [1200, 640], view });

// the speakers (their round avatars exist: same hair, same clothes)
const ZABUN = { skin: "light", hair: "short", hairColor: "#1b1b1b", top: { kind: "sweater", color: "#d5d8dc" } };
const BAI = { skin: "light", hair: "bald", hairColor: "#1b1b1b", facial: "mustache", facialColor: "#1b1b1b", top: { kind: "sweater", color: "#5d6d7e" } };
const AMIL = { skin: "light", hair: "short", hairColor: "#3b2417", top: { kind: "shirt", color: "#ffffff" } };
const MUWAZZAFA = { kind: "woman", skin: "light", hair: WOMEN_HAIR.long("#3b2417"), glasses: true, top: { kind: "blouse", color: "#5b2c6f" } };

// ── the shop «Everything for the house» ────────────────────────────────────────
pic("shop-scene", "Im Laden „Alles für das Haus“: Ein junger Kunde fragt den Verkäufer hinter der Theke nach dem Herkunftsland eines Fahrrads; im Laden stehen ein Fahrrad, ein Schrank, ein Teddybär, ein Ball, Fernseher, Telefon und Bücher.", () => {
  let b = T.room(1200, 640, { wall: "#f4ead8", floorY: 480, floor: "wood", floorColor: "#c9a577" });
  // shelves at the back with books, TV, teddy and ball
  b += `<rect x="480" y="150" width="680" height="12" fill="#8d6e63"/><rect x="480" y="300" width="680" height="12" fill="#8d6e63"/>`;
  b += `<g transform="translate(560 150)"><rect x="-50" y="-54" width="100" height="54" fill="#ecf0f1" stroke="#cfd8dc" stroke-width="3"/><rect x="-50" y="-54" width="100" height="12" fill="#cfd8dc"/></g><g transform="translate(700 150)"><rect x="-60" y="-70" width="120" height="70" fill="#d5dbdb" stroke="#b2babb" stroke-width="3"/><rect x="-52" y="-62" width="104" height="54" fill="#b2babb"/></g>`;
  b += `<g transform="translate(900 300)"><ellipse cx="0" cy="-30" rx="36" ry="32" fill="#a1704a"/><circle cx="-22" cy="-62" r="12" fill="#a1704a"/><circle cx="22" cy="-62" r="12" fill="#a1704a"/><circle cx="0" cy="-60" r="22" fill="#b07d54"/><circle cx="-8" cy="-62" r="3" fill="#263238"/><circle cx="8" cy="-62" r="3" fill="#263238"/><ellipse cx="0" cy="-52" rx="8" ry="6" fill="#d9b48f"/><ellipse cx="0" cy="-26" rx="20" ry="22" fill="#d9b48f"/></g>`;
  b += `<g transform="translate(1050 300)"><circle r="34" cy="-34" fill="#ffffff" stroke="#37474f" stroke-width="3"/><path d="M-34 -34 H34 M0 -68 V0 M-24 -58 Q0 -34 -24 -10 M24 -58 Q0 -34 24 -10" stroke="#37474f" stroke-width="2.6" fill="none"/></g>`;
  // a wardrobe at the left, a bicycle in front of it
  b += `<rect x="40" y="110" width="220" height="360" rx="8" fill="#a5713f" stroke="#7b4f26" stroke-width="5"/><rect x="56" y="126" width="90" height="326" rx="5" fill="#b98250"/><rect x="154" y="126" width="90" height="326" rx="5" fill="#b98250"/><circle cx="138" cy="300" r="6" fill="#6b4423"/><circle cx="162" cy="300" r="6" fill="#6b4423"/>`;
  b += `<g transform="translate(300 460)"><circle cx="-74" cy="0" r="62" fill="none" stroke="#37474f" stroke-width="9"/><circle cx="94" cy="0" r="62" fill="none" stroke="#37474f" stroke-width="9"/><path d="M-74 0 L-10 -90 H60 L94 0 M-10 -90 L10 0 H-74 M60 -90 L52 -112 H86" stroke="#c0392b" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M-20 -96 H-4" stroke="#263238" stroke-width="9" stroke-linecap="round"/></g>`;
  // the counter with the picture frame, key, telephone, pens
  b += person({ ...BAI, pose: "stand", x: 880, y: 650, s: 1.6, legs: { kind: "trousers", color: "#34495e" }, look: -1, eyes: "open", mouth: "smile", armL: [[-17, -40], [-34, -34], [-52, -44]], armR: [[17, -40], [28, -26], [24, -12]] });
  b += `<rect x="560" y="500" width="600" height="26" rx="8" fill="#8d6e63"/><rect x="572" y="526" width="576" height="114" fill="#a1887f"/>`;
  b += `<g transform="translate(620 500)"><path d="M-30 0 L-12 -64 L40 -64 L52 0 Z" fill="#8d6e63"/><path d="M-20 -6 L-6 -56 L32 -56 L42 -6 Z" fill="#cfe8f5"/><path d="M-4 -12 L10 -36 L20 -22 L30 -44" stroke="#4caf7d" stroke-width="4" fill="none"/></g>`;
  b += `<g transform="translate(760 500)"><rect x="-38" y="-34" width="76" height="34" rx="8" fill="#263238"/><path d="M-30 -34 C-24 -52 24 -52 30 -34" stroke="#263238" stroke-width="8" fill="none"/><circle cx="0" cy="-16" r="10" fill="#90a4ae"/></g>`;
  b += `<g transform="translate(900 500)"><circle cx="0" cy="-12" r="10" fill="none" stroke="#b0bec5" stroke-width="5"/><rect x="8" y="-16" width="40" height="8" rx="2" fill="#cfd8dc"/><rect x="36" y="-20" width="6" height="12" fill="#cfd8dc"/></g>`;
  b += `<g transform="translate(1040 500)"><rect x="-44" y="-30" width="88" height="30" rx="4" fill="#fdfefe" stroke="#cfd8dc" stroke-width="3"/><rect x="-44" y="-44" width="88" height="16" rx="3" fill="#e74c3c"/></g>`;
  b += person({ ...ZABUN, pose: "stand", x: 480, y: 625, s: 1.6, legs: { kind: "jeans", color: "#2e4053" }, shoes: "sneakers", look: 1, eyes: "open", mouth: "open", armR: [[17, -40], [34, -52], [48, -72]], rHand: "point", armL: [[-17, -40], [-24, -18], [-20, 2]] });
  return b;
});

// ── the office: «How do you spell it?» ─────────────────────────────────────────
pic("office-scene", "Im Büro: Eine Angestellte mit Brille telefoniert an ihrem Schreibtisch (Laptop, Kopfhörer, Lampe); ein Kunde zeigt ihr einen Hefter und fragt, wie das heißt und wie man es schreibt.", () => {
  let b = T.room(1200, 640, { wall: "#e9eef2", floorY: 480, floor: "plain", floorColor: "#c4ccd2" });
  b += T.windowView(60, 80, 300, 230, { sky: "day", curtains: "#34495e" }) + T.framePic(430, 100, 150, 110);
  b += person({ ...MUWAZZAFA, pose: "sitFront", x: 760, y: 470, s: 1.6, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: -1, eyes: "open", mouth: "open", armR: [[15.6, -40], [30, -54], [24, -86]], held: `<g transform="translate(26 -96) rotate(14)"><rect x="-6" y="-14" width="12" height="40" rx="5" fill="#263238"/><circle cx="0" cy="-16" r="6" fill="#263238"/></g>`, armL: [[-15.6, -40], [-30, -26], [-20, -14]] });
  b += T.officeChairBack(760, 500, "#37474f").replace(/<rect/g, "<rect");
  b += T.officeDesk(740, 540, 640, { computer: false, phone: false, papers: false, color: "#a5713f" });
  b += `<g transform="translate(560 540)"><path d="M-70 0 L70 0 L60 -90 L-60 -90 Z" fill="#cfd8dc" stroke="#90a4ae" stroke-width="3"/><circle cx="0" cy="-46" r="8" fill="#eceff1"/><rect x="-82" y="0" width="164" height="8" rx="4" fill="#78909c"/></g>`;
  b += `<g transform="translate(680 536)"><path d="M-32 0 q0 -28 32 -28 q32 0 32 28" fill="none" stroke="#263238" stroke-width="8"/><rect x="-40" y="-8" width="14" height="20" rx="5" fill="#263238"/><rect x="26" y="-8" width="14" height="20" rx="5" fill="#263238"/></g>`;
  b += `<g transform="translate(1020 540)"><path d="M0 0 L40 -90 L96 -96" stroke="#37474f" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M70 -112 L118 -108 L108 -84 L76 -86 Z" fill="#f7dc6f"/><rect x="-26" y="-6" width="52" height="8" rx="4" fill="#37474f"/></g>`;
  b += `<g transform="translate(870 536)"><rect x="-36" y="-16" width="72" height="16" rx="4" fill="#1b2631"/><rect x="-24" y="-26" width="48" height="12" rx="3" fill="#455a64"/></g>`;
  b += person({ ...AMIL, pose: "stand", x: 330, y: 635, s: 1.65, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: 1, eyes: "open", mouth: "open",
    armR: [[17, -40], [36, -44], [58, -58]], rHand: "open",
    held: `<g transform="translate(70 -70)"><rect x="-36" y="-8" width="72" height="16" rx="4" fill="#c0392b"/><rect x="-30" y="-16" width="60" height="10" rx="3" fill="#7f8c8d"/><rect x="-36" y="6" width="24" height="6" fill="#37474f"/></g>`,
    armL: [[-17, -40], [-26, -50], [-20, -66]], lHand: "point" });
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
