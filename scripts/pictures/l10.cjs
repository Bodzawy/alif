// Lesson 10 «هَلْ هَذِهِ حَقِيبَةٌ؟» (book pp. 160–171) and the review 1–5 (pp. 172–177): the classroom, the beach, Mahmud's and Suad's desks.
// node scripts/pictures/l10.cjs [name-filter]
const path = require("path");
const C = require("./lib/core.cjs");
const P = require("./lib/people.cjs");
const T = require("./lib/props.cjs");
const { H } = require("./l20.cjs");

const ROOT = path.join(__dirname, "..", "..");
const DIR = "images/a1/unit-5";
const { person, WOMEN_HAIR } = P;
const { tone } = C;

const PICS = [];
const pic = (name, alt, draw, size, view) => PICS.push({ name, alt, draw, size: size || [1200, 640], view });

// the speakers (their round avatars exist: same hair, same clothes)
const TEACHER = { skin: "light", hair: "short", hairColor: "#1b1b1b", facial: "mustache", facialColor: "#1b1b1b", top: { kind: "shirt", color: "#7f8c8d", tie: "#1b4f72" } };
const BOY = { kind: "boy", skin: "light", hair: "short", hairColor: "#c68642", top: { kind: "sweater", color: "#d4ac0d" } };
const GIRL = { kind: "girl", skin: "light", hair: WOMEN_HAIR.ponytail("#2a1a10"), top: { kind: "blouse", color: "#f4f4f4" } };
const NADIM = { kind: "boy", skin: "tan", hair: "curly", hairColor: "#2a1a10" };
const ALIYA = { kind: "girl", skin: "light", hair: WOMEN_HAIR.ponytail("#5d4037") };

// ── the teacher holds things up (تقديم ٢ أ and ٢ ب) ──────────────────────────
function classroom(what) {
  let b = `<rect width="1200" height="640" fill="#eef3e8"/><rect y="470" width="1200" height="170" fill="#d9ceb9"/>`;
  b += T.blackboard(120, 40, 520, 250, "none") + `<rect x="130" y="266" width="500" height="10" fill="#8d6e63"/>`;
  const desk = (x, y, w) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="14" rx="4" fill="#c49a72"/><rect x="${x - w / 2 + 8}" y="${y + 14}" width="${w - 16}" height="70" fill="#a5713f"/>`;
  b += person({ ...TEACHER, pose: "stand", x: 880, y: 470, s: 1.7, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: -1, eyes: "open", mouth: "open",
    armL: [[-17, -40], [-36, -66], what === "bag" ? [-52, -90] : [-40, -118]],
    held: what === "bag"
      ? `<g transform="translate(-58 -100)"><rect x="-34" y="-14" width="68" height="62" rx="10" fill="#6d4c41"/><path d="M-14 -14 q14 -24 28 0" stroke="#4e342e" stroke-width="6" fill="none"/><rect x="-8" y="10" width="16" height="12" rx="3" fill="#d9b04a"/></g>`
      : `<g transform="translate(-44 -132) rotate(-14)"><rect x="-5" y="-30" width="10" height="60" rx="4" fill="#1565c0"/><rect x="-5" y="-30" width="10" height="10" rx="3" fill="#0d47a1"/><path d="M-3 30 L0 40 L3 30 Z" fill="#1565c0"/></g>`,
    armR: [[17, -40], [26, -20], [24, 0]] });
  b += desk(260, 480, 250) + person({ ...BOY, pose: "sitFront", x: 230, y: 478, s: 1.35, legs: { kind: "trousers", color: "#34495e" }, look: 1, mouth: "smile", armR: [[17, -40], [30, -62], [30, -96]], rHand: "point" });
  b += desk(560, 540, 250) + person({ ...GIRL, pose: "sitFront", x: 530, y: 540, s: 1.35, legs: { kind: "trousers", color: "#5d6d7e" }, look: 1, mouth: "smile", armR: [[15.6, -40], [28, -22], [10, -10]] });
  b += `<g transform="translate(700 480)"><rect x="0" y="0" width="210" height="14" fill="#8d6e63"/><g transform="translate(40 -4)"><rect x="-20" y="-10" width="40" height="12" rx="2" fill="#2e86c1"/><rect x="-18" y="-17" width="36" height="8" rx="2" fill="#c0392b"/></g></g>`;
  return b;
}
pic("class-a", "Im Klassenzimmer: Der Lehrer mit Schnurrbart hält eine Tasche hoch und fragt, was das ist; ein Schüler zeigt auf und antwortet, eine Schülerin sitzt daneben.", () => classroom("bag"));
pic("class-b", "Im Klassenzimmer: Der Lehrer hält einen Stift hoch und fragt die beiden Schüler, wem er gehört.", () => classroom("pen"));

// ── on the beach (تدريب ٦): Nadim, Aliya and their families ─────────────────────
function beach(withFamilies) {
  let b = H.sky("#6ec1f2", "#d9f1ff", 1200, 640) + H.bigSun(1080, 90, 36) + H.puff(300, 80, 1.1) + H.puff(700, 60, 0.8);
  b += `<rect y="220" width="1200" height="120" fill="${C.vgrad("#1e88c7", "#6cc0ea")}"/><path d="M0 220 H1200" stroke="#e3f2fd" stroke-width="2"/>`;
  b += `<path d="M0 336 Q300 312 600 340 T1200 322 L1200 640 L0 640 Z" fill="#f3d9a4"/><path d="M0 336 Q300 312 600 340 T1200 322" stroke="#ffffff" stroke-width="5" fill="none" opacity=".75"/>`;
  b += `<path d="M700 600 L690 300" stroke="#6d4c41" stroke-width="8"/><path d="M520 340 C540 230 840 220 880 330 Z" fill="${C.stripes("#e74c3c", "#fdfefe", 36, 18)}"/><path d="M520 340 C540 230 840 220 880 330" stroke="#922b21" stroke-width="3" fill="none"/>`;
  b += `<path d="M300 560 L470 540 L490 600 L320 620 Z" fill="${C.stripes("#16a085", "#e8f8f5", 16, 8)}"/>`;
  b += person({ ...NADIM, pose: "stand", x: 260, y: 600, s: 1.35, top: { kind: "bare", color: "#e0b184" }, legs: { kind: "shorts", color: "#e67e22" }, shoes: "none", look: 1, eyes: "happy", mouth: "grin", armR: [[17, -40], [30, -26], [20, -10]] });
  b += person({ ...ALIYA, pose: "stand", x: 420, y: 590, s: 1.3, top: { kind: "tshirt", color: "#1abc9c" }, legs: { kind: "shorts", color: "#f4d03f" }, shoes: "none", look: -1, eyes: "happy", mouth: "smile", armL: [[-15.6, -40], [-26, -22], [-22, -4]] });
  b += `<g transform="translate(590 600)"><path d="M-22 -34 L22 -34 L16 0 L-16 0 Z" fill="#e74c3c"/><path d="M-22 -34 L22 -34" stroke="#c0392b" stroke-width="4"/><path d="M-12 -34 q12 -22 24 0" stroke="#7f8c8d" stroke-width="3" fill="none"/></g>`;
  if (withFamilies) {
    b += person({ kind: "woman", skin: "tan", hair: WOMEN_HAIR.long("#2a1a10"), pose: "stand", x: 880, y: 600, s: 1.5, top: { kind: "dress", color: "#f48fb1" }, shoes: "none", look: -1, eyes: "happy", mouth: "smile" });
    b += person({ skin: "tan", hair: "curly", hairColor: "#2a1a10", pose: "stand", x: 990, y: 604, s: 1.55, top: { kind: "shirt", color: "#f9e79f" }, legs: { kind: "shorts", color: "#2874a6" }, shoes: "none", look: -1, eyes: "happy", mouth: "smile" });
    b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.bun("#6d4c41"), pose: "stand", x: 1090, y: 600, s: 1.45, top: { kind: "blouse", color: "#a9dfbf" }, legs: { kind: "longskirt", color: "#5d6d7e" }, shoes: "none", look: -1, eyes: "happy", mouth: "smile" });
  }
  return b;
}
pic("beach-nadim", "Am Strand in Beirut: Nadim und seine Freundin Aliya vor dem Sonnenschirm, daneben Nadims Eltern und Aliyas Mutter; ein Eimerchen steht im Sand.", () => beach(true));
pic("nadim-aliya-scene", "Am Strand: Nadim zeigt auf den Sonnenschirm und das Spielzeug und fragt Aliya, wem sie gehören.", () => beach(false));

// ── review (تدريب ٩): Mahmud's and Suad's desks ────────────────────────────────
function panel(who) {
  let b = `<rect width="590" height="420" rx="18" fill="#f1f4f2"/><rect y="270" width="590" height="150" fill="#d9ceb9"/>`;
  if (who === "mahmud") {
    b += person({ skin: "mid", hair: "side", hairColor: "#1b1b1b", pose: "stand", x: 300, y: 420, s: 1.8, top: { kind: "shirt", color: "#aed6f1" }, look: 0.4, eyes: "happy", mouth: "grin", armR: [[17, -40], [28, -26], [14, -12]], armL: [[-17, -40], [-30, -26], [-20, -12]] });
    b += `<rect x="30" y="280" width="530" height="16" rx="5" fill="#8d6e63"/><rect x="40" y="296" width="510" height="124" fill="#a1887f"/>`;
    b += `<g transform="translate(450 280)"><rect x="-56" y="-44" width="112" height="44" rx="6" fill="#5d4037"/><path d="M-20 -44 q20 -22 40 0" stroke="#3e2723" stroke-width="7" fill="none"/><rect x="-10" y="-22" width="20" height="12" rx="3" fill="#d9b04a"/></g>`;
    b += `<g transform="translate(120 280)"><rect x="-34" y="-12" width="68" height="12" rx="3" fill="#6d4c41"/><rect x="-34" y="-16" width="40" height="6" fill="#8d6e63"/></g>`;
    b += `<g transform="translate(215 276) rotate(-10)"><rect x="-8" y="-4" width="64" height="7" rx="3" fill="#212121"/></g><g transform="translate(300 284)"><rect x="-26" y="-16" width="52" height="16" rx="2" fill="#fdfefe" stroke="#b0bec5" stroke-width="2"/><path d="M-20 -8 H20" stroke="#90a4ae" stroke-width="2"/></g>`;
    b += `<g transform="translate(528 280)"><rect x="-28" y="-26" width="56" height="26" rx="5" fill="#263238"/><path d="M-26 -26 q26 -22 52 0" stroke="#263238" stroke-width="7" fill="none"/></g>`;
  } else {
    b += `<g transform="translate(60 110)"><rect x="-30" y="-10" width="60" height="14" fill="#8d6e63"/><path d="M-6 4 H6 L12 100 H-12 Z" fill="#f48fb1"/><circle cx="0" cy="106" r="3" fill="#7f8c8d"/><path d="M-4 20 h8 M-6 44 h12 M-7 68 h14" stroke="#fdfefe" stroke-width="2"/></g>`;
    b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.shoulder("#4a2c1a"), pose: "stand", x: 300, y: 420, s: 1.8, top: { kind: "blouse", color: "#fdf2e9" }, look: -0.4, eyes: "happy", mouth: "smile", armR: [[15.6, -40], [26, -26], [14, -12]], armL: [[-15.6, -40], [-26, -26], [-14, -12]] });
    b += `<rect x="30" y="280" width="530" height="16" rx="5" fill="#8d6e63"/><rect x="40" y="296" width="510" height="124" fill="#a1887f"/>`;
    b += `<g transform="translate(110 280)"><rect x="-44" y="-22" width="88" height="22" rx="3" fill="#6d4c41"/><rect x="-40" y="-18" width="80" height="14" fill="#fffdf6"/><path d="M0 -18 V-4" stroke="#cfc6b0" stroke-width="2"/></g>`;
    b += `<g transform="translate(230 280)" stroke="#263238" stroke-width="3" fill="#cfe7f2" fill-opacity=".5"><ellipse cx="-14" cy="-8" rx="11" ry="8"/><ellipse cx="14" cy="-8" rx="11" ry="8"/><path d="M-3 -9 h6 M-25 -9 l-6 6 M25 -9 l6 6" fill="none"/></g>`;
    b += `<g transform="translate(470 282)"><circle cx="-14" cy="-6" r="10" fill="none" stroke="#b0bec5" stroke-width="4"/><circle cx="12" cy="-4" r="9" fill="none" stroke="#b0bec5" stroke-width="4"/><rect x="-8" y="-10" width="40" height="8" rx="2" fill="#cfd8dc"/><rect x="14" y="-14" width="6" height="12" fill="#cfd8dc"/><rect x="20" y="-10" width="7" height="10" fill="#cfd8dc"/></g>`;
  }
  return b;
}
pic("desks-mahmud-suad", "Zwei Schreibtische: Rechts sitzt Mahmud – auf seinem Tisch Aktentasche, Brieftasche, Stift, Notizbuch und Telefon. Links Suad – bei ihr Buch, Brille, Schlüssel und ein zusammengeklappter Regenschirm an der Garderobe.", () => `<rect width="1200" height="440" rx="22" fill="#dfe6ec"/><g transform="translate(610 10)">${panel("mahmud")}</g><g transform="translate(0 10)">${panel("suad")}</g>`, [1200, 440]);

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
