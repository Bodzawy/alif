// Lesson 15 «أَيْنَ الْحَقِيبَةُ؟» (book pp. 226–236): the pictures.
// node scripts/pictures/l15.cjs [name-filter]
const path = require("path");
const C = require("./lib/core.cjs");
const P = require("./lib/people.cjs");
const T = require("./lib/props.cjs");
const { H } = require("./l20.cjs");

const ROOT = path.join(__dirname, "..", "..");
const DIR = "images/a1/unit-8";
const { person, WOMEN_HAIR, MEN_HAIR } = P;
const { tone, f1 } = C;
const { nameTag } = H;

const PICS = [];
const pic = (name, alt, draw, size, view) => PICS.push({ name, alt, draw, size: size || [400, 300], view });

// The speakers of the lesson (their round avatars exist: same hair, same clothes).
const BAI = { skin: "light", hair: "short", hairColor: "#1b1b1b", facial: "mustache", facialColor: "#1b1b1b" };
const ZABUNA = { kind: "woman", skin: "light", hijab: { color: "#1f5f7e" } };
const RAKIBA = { kind: "woman", skin: "light", hair: WOMEN_HAIR.long("#2b1a12") };
const MUWAZZAF = { skin: "light", hair: "short", hairColor: "#2a1a10" };
const HAMID = { skin: "tan", hair: "curly", hairColor: "#1b1b1b" };
const SALIM = { skin: "light", hair: "side", hairColor: "#3a2417" };

// ── the living room (تقديم ١: Mustafa looks for his things) ─────────────────
pic("living-room", "Ein Wohnzimmer: Ahmad liest Zeitung auf dem Sofa, Mustafa kniet und sucht auf dem Boden. Die Schuhe liegen unter dem Sessel, die Socken auf dem Sofa, das Hemd auf dem Fernseher, die Hose unter dem Telefon, die Tasche hinter der Tür, die Brieftasche vor dem Fernseher, die Brille zwischen Fernseher und Lampe, die Schlüssel vor Mustafa, die Zeitung in der Tasche.", () => {
  let b = T.room(1200, 760, { wall: "#f8ead3", floorY: 470, floor: "wood", floorColor: "#c79a6a" });
  b += `<rect y="458" width="1200" height="12" fill="#b4875a"/>`;
  b += T.windowView(70, 90, 250, 220, { sky: "day", curtains: "#c0573e" }) + T.framePic(440, 110, 120, 90);
  // the door (right, open), the bag behind it with the newspaper
  b += `<rect x="1080" y="120" width="120" height="352" fill="#ead3ad"/><rect x="1080" y="120" width="120" height="352" fill="none" stroke="#a5713f" stroke-width="8"/>`;
  b += `<g transform="translate(1160 540)"><rect x="-42" y="-66" width="84" height="66" rx="10" fill="#5d4037"/><rect x="-42" y="-66" width="84" height="18" rx="8" fill="#4e342e"/><path d="M-20 -66 q20 -26 40 0" stroke="#3e2723" stroke-width="6" fill="none"/><g transform="translate(-6 -70) rotate(-8)"><rect x="-18" y="-22" width="40" height="26" fill="#fdfdfd" stroke="#cfd8dc"/><path d="M-12 -14 h28 M-12 -8 h22" stroke="#90a4ae" stroke-width="2"/><rect x="-12" y="-19" width="14" height="4" fill="#546e7a"/></g></g>`;
  b += `<path d="M1090 126 L1040 160 L1040 492 L1090 470 Z" fill="#c89868"/><path d="M1090 126 L1040 160 L1040 492 L1090 470 Z" fill="none" stroke="#8d5a2b" stroke-width="5"/><rect x="1050" y="300" width="9" height="16" rx="4" fill="#d9b04a"/><path d="M1048 190 L1080 170 L1080 270 L1048 282 Z" fill="#b98658"/>`;
  // the sofa with the socks and Ahmad
  const sf = T.sofa(260, 570, 380, "#6f8fa8");
  b += sf.back;
  b += person({ ...MEN_HAIRPERSON("#2a1a10", "side"), pose: "sitFront", x: 260, y: 572, s: 1.45, top: { kind: "shirt", color: "#ecf0f1" }, outer: { color: "#7f8c8d" }, legs: { kind: "trousers", color: "#4e342e" }, shoes: "formal", eyes: "down", lookY: 2, mouth: "flat",
    armR: [[17, -40], [30, -24], [20, -50]], armL: [[-17, -40], [-30, -24], [-20, -50]], held: T.newspaper(0, -56, 84, 56, 0) });
  b += sf.front;
  b += `<g transform="translate(372 558) rotate(-8)"><path d="M0 0 L22 0 L22 -22 L8 -22 L8 -8 Z" fill="#e74c3c"/><path d="M0 0 L22 0 L22 -4 L0 -4 Z" fill="#fdfefe"/><g transform="translate(26 4)"><path d="M0 0 L22 0 L22 -22 L8 -22 L8 -8 Z" fill="#f4d03f"/><path d="M0 0 L22 0 L22 -4 L0 -4 Z" fill="#fdfefe"/></g></g>`;
  // the phone table: the trousers lie under the telephone
  b += `<rect x="470" y="496" width="100" height="12" rx="4" fill="#8d5a2b"/><rect x="478" y="508" width="8" height="96" fill="#6b4423"/><rect x="554" y="508" width="8" height="96" fill="#6b4423"/>`;
  b += `<rect x="494" y="478" width="52" height="20" rx="6" fill="#263238"/><path d="M490 477 C500 462 540 462 550 477" stroke="#263238" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="520" cy="490" r="6" fill="#90a4ae"/><path d="M548 486 c20 6 6 24 20 30" stroke="#263238" stroke-width="2" fill="none"/>`;
  b += `<g transform="translate(486 600)"><path d="M0 0 L26 -10 L54 -2 L72 -12 L74 -2 L54 8 L26 8 L0 10 Z" fill="#34495e"/><path d="M26 -10 L26 8" stroke="#233342" stroke-width="2"/></g>`;
  // the armchair with the shoes under it
  const ac = T.armchair(0, 0, "#c0573e", 1.35);
  b += `<g transform="translate(720 575)">${ac.back}${ac.front}</g>`;
  b += `<g transform="translate(690 640)"><path d="M0 0 L40 0 Q50 0 50 -8 L50 -14 Q30 -16 18 -10 L6 -10 Q0 -8 0 0 Z" fill="#37474f"/><path d="M0 0 H50" stroke="#1c262b" stroke-width="3"/><g transform="translate(46 4)"><path d="M0 0 L40 0 Q50 0 50 -8 L50 -14 Q30 -16 18 -10 L6 -10 Q0 -8 0 0 Z" fill="#37474f"/><path d="M0 0 H50" stroke="#1c262b" stroke-width="3"/></g></g>`;
  // the TV with the shirt, the glasses between TV and lamp, the wallet in front
  b += T.tv(900, 290, 210) + `<g transform="translate(862 286)"><path d="M-34 0 C-40 -6 -44 -26 -34 -32 L-14 -34 Q0 -22 14 -34 L34 -32 C44 -26 40 -6 34 0 Z" fill="#fdfefe" stroke="#d5dbdb" stroke-width="2"/><path d="M-14 -34 Q0 -22 14 -34" stroke="#d5dbdb" stroke-width="2" fill="none"/><circle cx="0" cy="-12" r="2" fill="#aeb6bf"/><circle cx="0" cy="-4" r="2" fill="#aeb6bf"/><path d="M-36 -8 L-62 -4 L-60 -18 L-38 -24 Z" fill="#fdfefe" stroke="#d5dbdb" stroke-width="2"/></g>`;
  b += `<rect x="1006" y="428" width="70" height="12" rx="4" fill="#8d5a2b"/><rect x="1014" y="440" width="7" height="30" fill="#6b4423"/><rect x="1062" y="440" width="7" height="30" fill="#6b4423"/><rect x="1038" y="364" width="5" height="64" fill="#6b4423"/><path d="M1020 366 L1062 366 L1054 328 L1028 328 Z" fill="#f7d9b3"/><path d="M1021 366 L1061 366" stroke="#e8c797" stroke-width="3"/>`;
  b += `<g transform="translate(984 428)" stroke="#263238" stroke-width="3" fill="#cfe7f2" fill-opacity=".35"><ellipse cx="-12" cy="-6" rx="9" ry="6"/><ellipse cx="12" cy="-6" rx="9" ry="6"/><path d="M-3 -7 h6" fill="none"/></g>`;
  b += `<g transform="translate(900 536)"><rect x="-20" y="-6" width="40" height="22" rx="4" fill="#6d4c41"/><rect x="-20" y="-6" width="40" height="7" rx="3" fill="#5d4037"/><rect x="-3" y="2" width="6" height="7" rx="2" fill="#d9b04a"/></g>`;
  // Mustafa kneels on the floor, the keys in front of him
  b += person({ ...MEN_HAIRPERSON("#1b1b1b", "short"), skin: "tan", pose: "sitFront", legPts: [[[-7, 0], [22, 34], [-8, 52]], [[7, 0], [38, 34], [10, 52]]], x: 560, y: 668, s: 1.25, top: { kind: "tshirt", color: "#16a085" }, legs: { kind: "trousers", color: "#2c3e50" }, shoes: "formal", look: 1, lookY: 2.4, eyes: "open", brows: "worried", mouth: "o",
    armR: [[17, -40], [32, -18], [50, 4]], rHand: "open", armL: [[-17, -40], [-26, -18], [-20, 6]] });
  b += `<g transform="translate(640 690)"><circle cx="0" cy="0" r="10" fill="none" stroke="#b0bec5" stroke-width="4"/><rect x="8" y="-5" width="30" height="8" rx="2" fill="#cfd8dc" transform="rotate(8)"/><rect x="26" y="-1" width="8" height="12" fill="#cfd8dc" transform="rotate(8)"/><rect x="14" y="4" width="24" height="7" rx="2" fill="#aab4bb" transform="rotate(-14)"/></g>`;
  return b;
}, [1200, 760]);
// person() takes a hair option; a small helper that turns a colour + MEN_HAIR name into the fields it needs
function MEN_HAIRPERSON(c, name) { return { skin: "light", hair: name, hairColor: c }; }

// ── تدريب (٣): the department store ───────────────────────────────────────────
pic("store-scene", "Im Kaufhaus: Eine Kundin mit Kopftuch fragt den Verkäufer hinter dem Tresen, wo die Abteilungen sind; hinten der Aufzug und die Rolltreppe.", () => {
  let b = `<rect width="1200" height="640" fill="${C.vgrad("#f3efe8", "#e4ddd0")}"/><rect y="430" width="1200" height="210" fill="#d9cdb8"/>`;
  b += C.tiles ? "" : "";
  for (let x = -40; x < 1240; x += 120) b += `<path d="M${x} 430 L${x - 90} 640 M${x + 60} 430 L${x + 20} 640" stroke="#c9bca3" stroke-width="2"/>`;
  b += `<path d="M0 430 H1200" stroke="#bcae92" stroke-width="3"/>`;
  // lift doors and an escalator, the signs
  b += `<rect x="70" y="120" width="190" height="310" rx="6" fill="#b0bec5"/><rect x="84" y="134" width="78" height="296" fill="#cfd8dc"/><rect x="168" y="134" width="78" height="296" fill="#cfd8dc"/><path d="M162 134 V430" stroke="#90a4ae" stroke-width="4"/><rect x="266" y="270" width="16" height="30" rx="4" fill="#455a64"/><circle cx="274" cy="282" r="3" fill="#ffd54f"/><rect x="110" y="70" width="110" height="38" rx="8" fill="#1f8a8a"/>` + C.arText(165, 98, 26, "مِصْعَد", { weight: "bold", fill: "#ffffff" });
  b += `<path d="M330 430 L560 220 L630 220 L630 250 L575 250 L360 430 Z" fill="#78909c"/><path d="M345 430 L568 228" stroke="#cfd8dc" stroke-width="10"/><path d="M570 220 L630 220" stroke="#37474f" stroke-width="8"/>` + `<rect x="420" y="70" width="140" height="38" rx="8" fill="#1f8a8a"/>` + C.arText(490, 98, 26, "سَلَالِم", { weight: "bold", fill: "#ffffff" });
  b += `<g stroke="#546e7a" stroke-width="4"><path d="M345 410 L568 208"/></g>`;
  // the camera department behind the seller
  b += `<rect x="690" y="110" width="440" height="40" rx="8" fill="#1f8a8a"/>` + C.arText(910, 140, 28, "قِسْمُ الْكَامِيرَات", { weight: "bold", fill: "#ffffff" });
  b += `<rect x="700" y="170" width="420" height="250" fill="#f6f1e8" stroke="#bcae92" stroke-width="4"/><path d="M700 252 H1120 M700 336 H1120" stroke="#bcae92" stroke-width="5"/>`;
  const cam = (x, y, c) => `<g transform="translate(${x} ${y})"><rect x="-30" y="-20" width="60" height="38" rx="7" fill="${c}"/><rect x="-30" y="-20" width="60" height="9" rx="5" fill="${tone(c, -0.18)}"/><circle cx="0" cy="0" r="12" fill="#263238"/><circle cx="0" cy="0" r="7" fill="#546e7a"/><circle cx="-3" cy="-3" r="2.4" fill="#cfd8dc"/><rect x="18" y="-26" width="12" height="7" rx="2" fill="${tone(c, -0.3)}"/></g>`;
  [[750, 238, "#263238"], [840, 238, "#c0392b"], [930, 238, "#263238"], [1020, 238, "#2e86c1"], [750, 322, "#2e86c1"], [840, 322, "#263238"], [930, 322, "#7f8c8d"], [1020, 322, "#263238"], [790, 408, "#263238"], [900, 408, "#c0392b"], [1010, 408, "#263238"]].forEach(([x, y, c]) => { b += cam(x, y, c); });
  // the seller behind the counter, the customer in front
  b += person({ ...BAI, pose: "stand", x: 900, y: 530, s: 1.55, top: { kind: "sweater", color: "#5d6d7e" }, legs: { kind: "trousers", color: "#34495e" }, look: -1, eyes: "happy", mouth: "smile",
    armL: [[-17, -40], [-34, -34], [-52, -46]], armR: [[17, -40], [28, -20], [26, -4]] });
  b += `<rect x="700" y="500" width="470" height="24" rx="6" fill="#8d6e63"/><rect x="712" y="524" width="446" height="116" fill="#a1887f"/><path d="M860 524 V640 M1010 524 V640" stroke="#8d6e63" stroke-width="4"/><rect x="1060" y="470" width="80" height="32" rx="6" fill="#455a64"/><rect x="1068" y="450" width="44" height="22" rx="3" fill="#90a4ae"/>`;
  b += person({ ...ZABUNA, pose: "stand", x: 480, y: 560, s: 1.6, top: { kind: "blouse", color: "#7d3c98" }, outer: { color: "#d5d8dc", long: false }, legs: { kind: "longskirt", color: "#4a235a" }, shoes: "formal", look: 1, eyes: "open", mouth: "open",
    armR: [[15.6, -40], [34, -50], [54, -66]], rHand: "point", armL: [[-15.6, -40], [-22, -18], [-20, 2]], bag: "#6d4c41" });
  return b;
}, [1200, 640]);

// the plan: boxes round the escalator – the names are written in by the learner
pic("store-plan", "Der Plan des Kaufhaus-Stockwerks: In der Mitte die Rolltreppe; Damentoilette oben links, Kasse oben rechts, Aufzug rechts, Herrentoilette unten links, Cafeteria unten. Die leeren Kästchen sind die Abteilungen.", () => {
  let b = `<rect width="1000" height="680" rx="30" fill="#eef2f5"/><rect x="14" y="14" width="972" height="652" rx="24" fill="#ffffff" stroke="#90a4ae" stroke-width="5"/>`;
  const X = [40, 280, 520, 760], Y = [40, 245, 450], BW = 200, BH = 190;
  const cell = (c, r, inner, fill = "#fafafa") => `<rect x="${X[c]}" y="${Y[r]}" width="${BW}" height="${BH}" rx="14" fill="${fill}" stroke="#78909c" stroke-width="4"/>` + inner;
  const blank = (c, r, n) => `<rect x="${X[c]}" y="${Y[r]}" width="${BW}" height="${BH}" rx="14" fill="#fffdf2" stroke="#c9a227" stroke-width="4" stroke-dasharray="12 9"/>` + C.arText(X[c] + BW / 2, Y[r] + 120, 80, "؟", { weight: "bold", fill: "#e0c35a" }) + T.numberBadge(X[c] + 30, Y[r] + 30, String.fromCharCode(0x0660 + n), "#c9a227");
  const door = (c, r, label, icon) => cell(c, r, `<rect x="${X[c] + 50}" y="${Y[r] + 18}" width="100" height="154" rx="8" fill="#e3edf2" stroke="#90a4ae" stroke-width="4"/><rect x="${X[c] + 58}" y="${Y[r] + 26}" width="84" height="138" rx="5" fill="#f4f8fa"/>` + icon + `<rect x="${X[c] + 62}" y="${Y[r] + 140}" width="76" height="22" rx="6" fill="#1f8a8a"/>` + C.arText(X[c] + 100, Y[r] + 157, 18, label, { weight: "bold", fill: "#ffffff" }));
  const fig = (x, y, c, skirt) => `<circle cx="${x}" cy="${y - 28}" r="10" fill="${c}"/><path d="M${x - 12} ${y - 14} H${x + 12} L${x + (skirt ? 18 : 10)} ${y + 28} H${x - (skirt ? 18 : 10)} Z" fill="${c}"/>`;
  b += door(0, 0, "سَيِّدَات", fig(X[0] + 100, Y[0] + 90, "#37474f", true));
  b += blank(1, 0, 1) + blank(2, 0, 2);
  b += cell(3, 0, `<rect x="${X[3] + 20}" y="${Y[3 - 3] + 80}" width="160" height="80" rx="8" fill="#b0a08a"/><rect x="${X[3] + 30}" y="${Y[0] + 50}" width="56" height="44" rx="4" fill="#78909c"/><rect x="${X[3] + 36}" y="${Y[0] + 56}" width="44" height="26" rx="2" fill="#cfd8dc"/><circle cx="${X[3] + 134}" cy="${Y[0] + 66}" r="16" fill="#546e7a"/><rect x="${X[3] + 30}" y="${Y[0] + 20}" width="140" height="26" rx="8" fill="#1f8a8a"/>` + C.arText(X[3] + 100, Y[0] + 40, 20, "خَزِينَة", { weight: "bold", fill: "#ffffff" }));
  b += blank(0, 1, 3) + blank(1, 1, 4);
  b += cell(3, 1, `<rect x="${X[3] + 40}" y="${Y[1] + 28}" width="120" height="140" rx="6" fill="#b0bec5"/><rect x="${X[3] + 48}" y="${Y[1] + 36}" width="50" height="132" fill="#cfd8dc"/><rect x="${X[3] + 102}" y="${Y[1] + 36}" width="50" height="132" fill="#cfd8dc"/><rect x="${X[3] + 50}" y="${Y[1] + 4}" width="100" height="26" rx="8" fill="#1f8a8a"/>` + C.arText(X[3] + 100, Y[1] + 24, 18, "مِصْعَد", { weight: "bold", fill: "#ffffff" }));
  b += door(0, 2, "رِجَال", fig(X[0] + 100, Y[2] + 90, "#37474f", false));
  b += blank(1, 2, 5);
  b += cell(2, 2, `<rect x="${X[2] + 20}" y="${Y[2] + 22}" width="160" height="30" rx="8" fill="#1f8a8a"/>` + C.arText(X[2] + 100, Y[2] + 44, 20, "كَافِتِيرْيَا", { weight: "bold", fill: "#ffffff" }) + `<g fill="#a1887f"><rect x="${X[2] + 28}" y="${Y[2] + 96}" width="52" height="8" rx="3"/><rect x="${X[2] + 38}" y="${Y[2] + 104}" width="6" height="40"/><rect x="${X[2] + 64}" y="${Y[2] + 104}" width="6" height="40"/><rect x="${X[2] + 116}" y="${Y[2] + 96}" width="52" height="8" rx="3"/><rect x="${X[2] + 126}" y="${Y[2] + 104}" width="6" height="40"/><rect x="${X[2] + 152}" y="${Y[2] + 104}" width="6" height="40"/></g><g><rect x="${X[2] + 40}" y="${Y[2] + 80}" width="26" height="16" rx="3" fill="#e74c3c"/><circle cx="${X[2] + 142}" cy="${Y[2] + 88}" r="9" fill="#f39c12"/></g>`);
  b += blank(3, 2, 6);
  // the escalator in the free middle cell
  b += `<rect x="520" y="245" width="200" height="190" rx="14" fill="#f4f6f7" stroke="#78909c" stroke-width="4"/><path d="M540 410 L672 290 L706 290 L706 316 L680 316 L566 416 Z" fill="#78909c"/><path d="M552 408 L678 296" stroke="#cfd8dc" stroke-width="8"/><path d="M672 290 L706 290" stroke="#37474f" stroke-width="7"/>`;
  b += `<g transform="translate(590 380)">${person({ ...ZABUNA, pose: "stand", x: 0, y: 0, s: 0.26, top: { kind: "blouse", color: "#7d3c98" }, legs: { kind: "longskirt", color: "#4a235a" }, shadow: false })}</g><g transform="translate(634 346)">${person({ ...BAI, pose: "stand", x: 0, y: 0, s: 0.26, top: { kind: "sweater", color: "#5d6d7e" }, shadow: false })}</g>`;
  b += `<rect x="560" y="258" width="120" height="26" rx="8" fill="#1f8a8a"/>` + C.arText(620, 278, 17, "سُلَّم مُتَحَرِّك", { weight: "bold", fill: "#ffffff" });
  return b;
}, [1000, 680]);

// ── تدريب (٤): Nada's kitchen, the seven numbered things ─────────────────────
pic("kitchen", "Nadas Küche: Hischam fragt, wo die nummerierten Sachen sind – 1 Messer, 2 Teetasse, 3 Brot, 4 Mülleimer, 5 Besen, 6 Milchpackung, 7 Kühlschrank. Nada steht am Herd.", () => {
  let b = `<rect width="1200" height="800" fill="${C.vgrad("#f9f3e7", "#efe4d0")}"/>`;
  b += `<rect y="540" width="1200" height="260" fill="#c9b9a0"/>`;
  for (let x = -40; x < 1240; x += 100) b += `<path d="M${x} 540 L${x - 120} 800 M${x + 50} 540 L${x - 30} 800" stroke="#b9a98f" stroke-width="2"/>`;
  b += `<path d="M0 540 H1200" stroke="#a89877" stroke-width="3"/>`;
  // the window with the sink under it
  b += `<rect x="440" y="90" width="120" height="150" rx="6" fill="#8d6e63"/><rect x="450" y="100" width="100" height="130" fill="${C.vgrad("#a9dcf7", "#e3f6ff")}"/><path d="M500 100 V230 M450 165 H550" stroke="#8d6e63" stroke-width="6"/>`;
  b += `<rect x="330" y="360" width="180" height="22" rx="6" fill="#cfd8dc"/><rect x="340" y="382" width="160" height="160" rx="6" fill="#a5d6c4"/><circle cx="420" cy="450" r="6" fill="#4a7c6b"/><path d="M390 336 q-8 -18 12 -22 h28" stroke="#90a4ae" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M360 366 H480" stroke="#90a4ae" stroke-width="4"/>`;
  // the wall cupboard (open) with the tea cup
  b += `<rect x="40" y="70" width="320" height="230" rx="10" fill="#d9b88f" stroke="#8d6e63" stroke-width="6"/><rect x="52" y="82" width="296" height="206" fill="#f2e4cc"/><path d="M52 186 H348" stroke="#8d6e63" stroke-width="6"/><path d="M40 70 L8 96 L8 280 L40 300 Z" fill="#c9a77c" stroke="#8d6e63" stroke-width="5"/><path d="M360 70 L392 96 L392 280 L360 300 Z" fill="#c9a77c" stroke="#8d6e63" stroke-width="5"/>`;
  b += `<g transform="translate(130 184)"><ellipse cx="0" cy="2" rx="34" ry="8" fill="#ecf0f1"/><path d="M-22 -26 L22 -26 C22 -6 12 2 0 2 C-12 2 -22 -6 -22 -26 Z" fill="#ffffff" stroke="#cfd8dc" stroke-width="2"/><path d="M22 -20 q18 0 14 14 q-3 8 -14 6" stroke="#cfd8dc" stroke-width="5" fill="none"/><ellipse cx="0" cy="-26" rx="22" ry="5" fill="#c0703c"/></g>`;
  b += `<g transform="translate(240 184)"><rect x="-18" y="-60" width="36" height="62" rx="6" fill="#6d4c41"/><rect x="-18" y="-60" width="36" height="14" rx="5" fill="#4e342e"/><rect x="-12" y="-34" width="24" height="18" rx="3" fill="#fff3c4"/></g><g transform="translate(300 184)"><rect x="-22" y="-34" width="44" height="36" rx="5" fill="#e74c3c"/><rect x="-22" y="-34" width="44" height="9" rx="4" fill="#c0392b"/></g>`;
  // the upper cabinets (right of the window) and the fridge + the stove
  b += `<rect x="580" y="90" width="210" height="120" rx="8" fill="#cfae83" stroke="#8d6e63" stroke-width="5"/><path d="M685 90 V210" stroke="#8d6e63" stroke-width="4"/><circle cx="670" cy="150" r="5" fill="#6b4423"/><circle cx="700" cy="150" r="5" fill="#6b4423"/>`;
  b += `<rect x="840" y="180" width="170" height="380" rx="10" fill="#f4f6f7" stroke="#cfd8dc" stroke-width="5"/><path d="M840 292 H1010" stroke="#cfd8dc" stroke-width="5"/><rect x="982" y="210" width="12" height="60" rx="5" fill="#b0bec5"/><rect x="982" y="316" width="12" height="90" rx="5" fill="#b0bec5"/><rect x="866" y="212" width="28" height="30" rx="4" fill="#f4b400"/><circle cx="930" cy="228" r="12" fill="#e74c3c"/>`;
  b += `<rect x="560" y="400" width="250" height="150" rx="10" fill="#eceff1" stroke="#cfd8dc" stroke-width="5"/><rect x="578" y="440" width="214" height="96" rx="8" fill="#37474f"/><rect x="590" y="452" width="190" height="60" rx="5" fill="#ff8a65" opacity=".3"/><g fill="#90a4ae">${[0, 1, 2, 3].map((i) => `<circle cx="${610 + i * 52}" cy="420" r="10"/>`).join("")}</g><rect x="590" y="372" width="190" height="14" rx="4" fill="#b0bec5"/>`;
  // Nada at the stove, Hisham with the cup
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.bun("#6d4c41"), pose: "stand", x: 640, y: 610, s: 1.55, top: { kind: "blouse", color: "#f7dc6f", apron: "#fdfefe" }, legs: { kind: "longskirt", color: "#5d6d7e" }, shoes: "formal", look: -1, eyes: "happy", mouth: "smile",
    armL: [[-15.6, -40], [-30, -30], [-34, -60]], armR: [[15.6, -40], [24, -20], [20, 0]] });
  // the table with the knife, the bread, the milk and the tea; the chair and the bin under it
  b += `<path d="M120 470 L520 470 L600 580 L40 580 Z" fill="#c49a6c" stroke="#8d5a2b" stroke-width="4"/><rect x="60" y="580" width="12" height="150" fill="#8d5a2b"/><rect x="568" y="580" width="12" height="150" fill="#8d5a2b"/>`;
  b += `<g transform="translate(210 520)"><ellipse cx="0" cy="0" rx="68" ry="20" fill="#ffffff" stroke="#d5dbdb" stroke-width="3"/><ellipse cx="0" cy="-2" rx="46" ry="12" fill="#f5eee4"/><g transform="translate(-16 -10)"><ellipse cx="0" cy="0" rx="26" ry="9" fill="#e0a052"/><ellipse cx="22" cy="-4" rx="24" ry="9" fill="#d4943f"/></g></g>`;
  b += `<g transform="translate(330 540) rotate(-12)"><rect x="-4" y="-5" width="70" height="10" rx="3" fill="#cfd8dc"/><path d="M-4 -5 L-4 5 L-40 5 Q-52 0 -40 -8 Z" fill="#eceff1"/><rect x="62" y="-7" width="34" height="14" rx="5" fill="#5d4037"/></g>`;
  b += `<g transform="translate(430 500)"><rect x="-26" y="-92" width="52" height="94" rx="6" fill="#ffffff" stroke="#d5dbdb" stroke-width="3"/><path d="M-26 -92 L-14 -112 H14 L26 -92 Z" fill="#e8eef2" stroke="#d5dbdb" stroke-width="3"/><rect x="-20" y="-70" width="40" height="34" rx="4" fill="#5dade2"/></g>`;
  b += `<g transform="translate(500 510)"><path d="M-16 0 L-14 -90 L14 -90 L16 0 Z" fill="#e3f2fd" stroke="#bbdefb" stroke-width="2"/><rect x="-14" y="-110" width="28" height="22" rx="4" fill="#e3f2fd"/><path d="M-15 -34 L15 -34 L16 0 L-16 0 Z" fill="#7fc8f0"/></g>`;
  b += `<g transform="translate(130 530)"><rect x="-10" y="-72" width="44" height="64" rx="4" fill="#f5cd79"/><path d="M-10 -72 L12 -90 L34 -72 Z" fill="#f2b84b"/><rect x="2" y="-52" width="20" height="14" fill="#c0392b"/></g>`;
  b += `<rect x="310" y="620" width="90" height="120" rx="6" fill="#455a64" stroke="#37474f" stroke-width="4"/><path d="M322 640 H388 M322 662 H388 M322 684 H388 M322 706 H388" stroke="#37474f" stroke-width="3"/><rect x="298" y="606" width="114" height="18" rx="6" fill="#546e7a"/>`;
  b += `<rect x="190" y="590" width="26" height="150" fill="#8d5a2b"/><rect x="170" y="590" width="110" height="18" rx="5" fill="#a5713f"/><rect x="176" y="720" width="14" height="30" fill="#8d5a2b"/><rect x="262" y="720" width="14" height="30" fill="#8d5a2b"/>`;
  // Hisham
  b += person({ skin: "light", hair: "side", hairColor: "#2a1a10", facial: "mustache", pose: "stand", x: 940, y: 700, s: 1.5, top: { kind: "shirt", color: "#aed6f1" }, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: -1, eyes: "open", brows: "up", mouth: "open",
    armL: [[-17, -40], [-34, -36], [-52, -52]], lHand: "point", armR: [[17, -40], [28, -20], [26, 0]] });
  // the door with the broom behind it
  b += `<rect x="1060" y="40" width="140" height="500" fill="#ead3ad"/><path d="M1060 40 L1060 540" stroke="#a5713f" stroke-width="8"/><g transform="translate(1100 700)"><rect x="-3" y="-250" width="6" height="250" fill="#a5713f" transform="rotate(8)"/><path d="M-38 -10 L38 -10 L50 36 L-50 36 Z" fill="#d4a24c" transform="rotate(8)"/><path d="M-30 4 V36 M-14 4 V36 M2 4 V36 M18 4 V36 M34 4 V36" stroke="#a97c2b" stroke-width="3" transform="rotate(8)"/></g>`;
  b += `<path d="M1060 60 L1180 40 L1180 520 L1060 540 Z" fill="#c89868" stroke="#8d5a2b" stroke-width="5"/><rect x="1072" y="290" width="12" height="20" rx="5" fill="#d9b04a"/>`;
  // numbers of the seven things
  const N = (x, y, t) => T.numberBadge(x, y, t, "#c0392b");
  b += N(360, 508, "١") + N(130, 150, "٢") + N(210, 476, "٣") + N(356, 610, "٤") + N(1100, 520, "٥") + N(430, 380, "٦") + N(925, 150, "٧");
  b += C.arText(350, 40, 28, "فِي الْمَطْبَخِ", { weight: "bold", fill: "#8d5a2b" });
  return b;
}, [1200, 800]);

// ── تدريب (٥): the airport – twelve places, in four sheets of three ─────────
const cap = (c = "#1c2833") => `<path d="M-12.4 -3 C-12.6 -22 12.6 -22 12.4 -3 Z" fill="${c}"/><rect x="-13.4" y="-5.6" width="26.8" height="4.4" rx="2" fill="${tone(c, -0.3)}"/><circle cx="0" cy="-11.6" r="2.2" fill="#f4d03f"/>`;
const OFFICER = (o = {}) => ({ skin: "light", hair: "short", hairColor: "#2a1a10", cap: cap(), top: { kind: "suit", color: "#2c3e50", shirt: "#ecf0f1", tie: "#1c2833" }, legs: { kind: "trousers", color: "#1c2833" }, shoes: "formal", ...o });
const PAX = [
  (o) => ({ skin: "mid", hair: "short", hairColor: "#1b1b1b", top: { kind: "shirt", color: "#aed6f1" }, legs: { kind: "trousers", color: "#34495e" }, ...o }),
  (o) => ({ kind: "woman", skin: "light", hair: WOMEN_HAIR.shoulder("#4a2c1a"), top: { kind: "blouse", color: "#f5b7b1" }, legs: { kind: "trousers", color: "#5d6d7e" }, ...o }),
  (o) => ({ skin: "tan", hair: "curly", hairColor: "#1b1b1b", facial: "mustache", top: { kind: "tshirt", color: "#58d68d" }, legs: { kind: "jeans", color: "#2e4053" }, ...o }),
  (o) => ({ kind: "woman", skin: "light", hijab: { color: "#8e7cc3" }, top: { kind: "blouse", color: "#d6eaf8" }, legs: { kind: "longskirt", color: "#4a235a" }, ...o }),
  (o) => ({ skin: "light", hair: "side", hairColor: "#6d4c41", glasses: true, top: { kind: "sweater", color: "#e59866" }, legs: { kind: "trousers", color: "#4e342e" }, ...o }),
  (o) => ({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.ponytail("#3e2723"), top: { kind: "tshirt", color: "#f7dc6f" }, legs: { kind: "jeans", color: "#2e4053" }, ...o }),
];
const pax = (i, o) => person(PAX[i % PAX.length]({ pose: "stand", shoes: "sneakers", mouth: "smile", ...o }));
const suitcase = (x, y, c = "#c0392b", s = 1) => C.at(x, y, s, `<rect x="-24" y="-44" width="48" height="44" rx="6" fill="${c}"/><rect x="-24" y="-44" width="48" height="9" rx="5" fill="${tone(c, -0.2)}"/><path d="M-9 -44 v-8 h18 v8" stroke="${tone(c, -0.35)}" stroke-width="4" fill="none"/><path d="M-12 -34 v32 M12 -34 v32" stroke="${tone(c, -0.2)}" stroke-width="3"/><circle cx="-14" cy="2" r="3.4" fill="#37474f"/><circle cx="14" cy="2" r="3.4" fill="#37474f"/>`);
const sign = (x, y, w, text, c = "#1f8a8a", size = 22) => `<rect x="${x - w / 2}" y="${y - 18}" width="${w}" height="36" rx="9" fill="${c}"/>` + C.arText(x, y + 8, size, text, { weight: "bold", fill: "#ffffff" });
const hall = (wall = "#e8edf1", floor = "#cfd5da") => `<rect width="400" height="300" fill="${C.vgrad(tone(wall, 0.3), wall)}"/><rect y="214" width="400" height="86" fill="${floor}"/><path d="M0 214 H400" stroke="${tone(floor, -0.15)}" stroke-width="3"/>${Array.from({ length: 8 }, (_, k) => `<path d="M${k * 56} 214 L${k * 56 - 40} 300" stroke="${tone(floor, -0.07)}" stroke-width="2"/>`).join("")}`;
const counter = (x, y, w, h = 44, c = "#8d6e63") => `<rect x="${x}" y="${y}" width="${w}" height="10" rx="3" fill="${tone(c, 0.15)}"/><rect x="${x + 4}" y="${y + 10}" width="${w - 8}" height="${h}" fill="${c}"/>`;
const AIRP = {};
const air = (id, de, draw) => { AIRP[id] = draw; pic("air-" + id, de, draw); };

air("bags", "Gepäckausgabe: Koffer fahren auf dem Band, Reisende warten, ein Polizist steht dabei.", () => {
  let b = hall() + sign(200, 40, 190, "اِسْتِلَامُ الْحَقَائِبِ");
  b += `<path d="M20 238 H380 L396 268 H4 Z" fill="#455a64"/><rect x="20" y="224" width="360" height="16" rx="8" fill="#78909c"/><path d="M30 230 H370" stroke="#37474f" stroke-width="3" stroke-dasharray="14 10"/>`;
  b += suitcase(110, 226, "#c0392b", 0.85) + suitcase(190, 226, "#2e86c1", 0.8) + suitcase(280, 226, "#27ae60", 0.85);
  b += pax(0, { x: 70, y: 290, s: 0.9, look: 1 }) + pax(1, { x: 140, y: 292, s: 0.9, look: 1 }) + pax(3, { x: 330, y: 290, s: 0.9, look: -1 });
  b += person(OFFICER({ pose: "stand", x: 250, y: 288, s: 0.92, look: -0.5 }));
  return b;
});
air("customs", "Zoll: Ein Beamter öffnet am Tisch einen Koffer, der Reisende schaut zu.", () => {
  let b = hall() + sign(200, 40, 120, "الْجَمَارِك");
  b += counter(60, 190, 280, 50, "#7f8c8d");
  b += `<g transform="translate(190 190)"><rect x="-50" y="-34" width="100" height="34" rx="6" fill="#8e5b3a"/><path d="M-50 -34 L-42 -62 L42 -62 L50 -34 Z" fill="#a97550"/><path d="M-30 -30 h24 v22 h-24 Z" fill="#f4d03f"/><path d="M0 -26 h30 v14 h-30 Z" fill="#e74c3c"/></g>`;
  b += person(OFFICER({ pose: "stand", x: 190, y: 292, s: 0.98, look: 0, eyes: "open", armR: [[17, -40], [28, -22], [18, -44]], armL: [[-17, -40], [-28, -22], [-22, -46]] }));
  b += pax(2, { x: 320, y: 294, s: 0.96, look: -1 }) + suitcase(78, 296, "#2e86c1", 0.9);
  b += counter(60, 190, 280, 50, "#7f8c8d").replace(/<rect x="60" y="190"[^>]*\/>/, "");
  return b;
});
air("passports", "Passkontrolle: Drei Reisende warten vor dem Schalter, hinter dem Glas sitzt der Beamte.", () => {
  let b = hall("#e3e9ee") + `<rect x="30" y="70" width="340" height="160" rx="6" fill="#b0bec5"/><rect x="42" y="82" width="316" height="100" fill="${C.vgrad("#cfe7f2", "#e8f6fc")}"/>` + sign(200, 46, 230, "جَوَازَات · PASSPORTS", "#1f8a8a", 20);
  b += person(OFFICER({ pose: "stand", x: 200, y: 254, s: 0.72, look: 0.6, shadow: false }));
  b += `<rect x="30" y="182" width="340" height="14" rx="4" fill="#78909c"/><rect x="30" y="196" width="340" height="44" fill="#607d8b"/>`;
  b += pax(0, { x: 70, y: 296, s: 0.95, look: 0.5, armR: [[17, -40], [30, -52], [34, -66]] }) + pax(4, { x: 300, y: 298, s: 0.98, look: -0.2 }) + pax(1, { x: 352, y: 296, s: 0.95, look: -0.3 });
  return b;
});
air("toilets", "Toiletten: zwei Türen nebeneinander, links Männer, rechts Frauen.", () => {
  let b = hall("#e3ecef") + sign(200, 40, 180, "دَوْرَةُ مِيَاه", "#1f8a8a", 24);
  for (const [x, t, f, sk] of [[110, "رِجَال", "#37474f", 0], [290, "سَيِّدَات", "#37474f", 1]]) {
    b += `<rect x="${x - 60}" y="70" width="120" height="190" rx="6" fill="#b0bec5"/><rect x="${x - 50}" y="80" width="100" height="180" fill="#eef4f7"/><circle cx="${x + (x < 200 ? 38 : -38)}" cy="176" r="5" fill="#90a4ae"/>`;
    b += `<circle cx="${x}" cy="130" r="14" fill="${f}"/><path d="M${x - 16} 150 H${x + 16} L${x + (sk ? 26 : 16)} 214 H${x - (sk ? 26 : 16)} Z" fill="${f}"/>`;
    b += `<rect x="${x - 40}" y="226" width="80" height="24" rx="6" fill="#1f8a8a"/>` + C.arText(x, 245, 18, t, { weight: "bold", fill: "#ffffff" });
  }
  return b;
});
air("arrivals", "Ankunftshalle: Reisende strömen mit Koffern heraus, ein Polizist steht am Rand.", () => {
  let b = hall("#e9eef2") + sign(200, 40, 150, "صَالَةُ الْوُصُولِ");
  b += `<rect x="0" y="80" width="400" height="12" fill="#cfd8dc"/>`;
  b += pax(1, { x: 80, y: 262, s: 0.7, look: 1 }) + pax(2, { x: 130, y: 258, s: 0.72, look: 0.5, pose: "walk" }) + pax(3, { x: 230, y: 266, s: 0.78, pose: "walk", look: 0.4 }) + pax(0, { x: 190, y: 292, s: 1.0, pose: "walk", look: 0.3 }) + pax(5, { x: 300, y: 290, s: 1.0, pose: "walk", look: -0.2 });
  b += suitcase(240, 296, "#2e86c1", 0.8) + suitcase(150, 296, "#c0392b", 0.7);
  b += person(OFFICER({ pose: "stand", x: 366, y: 270, s: 0.8, look: -1 }));
  return b;
});
air("dutyfree", "Duty-free: Ein Laden mit Regalen, eine Kassiererin, ein Kunde trägt eine Tüte.", () => {
  let b = hall("#efe9dc") + `<rect x="40" y="60" width="320" height="170" rx="6" fill="#fbf6ea" stroke="#bcae92" stroke-width="4"/>` + sign(200, 40, 200, "السُّوقُ الْحُرَّةُ", "#c0392b", 24);
  b += `<path d="M50 120 H350 M50 170 H350" stroke="#bcae92" stroke-width="5"/>`;
  [[80, 112, "#8e44ad"], [130, 112, "#e67e22"], [180, 112, "#2e86c1"], [80, 162, "#27ae60"], [130, 162, "#c0392b"], [230, 162, "#f4d03f"]].forEach(([x, y, c]) => { b += `<rect x="${x - 12}" y="${y - 40}" width="24" height="40" rx="5" fill="${c}"/><rect x="${x - 5}" y="${y - 50}" width="10" height="12" fill="${tone(c, -0.3)}"/>`; });
  b += counter(240, 210, 130, 40, "#a1887f") + `<rect x="262" y="190" width="40" height="22" rx="3" fill="#455a64"/>`;
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.bun("#3e2723"), pose: "stand", x: 306, y: 280, s: 0.9, top: { kind: "blouse", color: "#c0392b" }, look: -1, mouth: "smile" });
  b += `<rect x="236" y="214" width="140" height="50" fill="#a1887f"/>`;
  b += person(PAX[0]({ pose: "stand", x: 130, y: 294, s: 0.98, look: 1, armR: [[17, -40], [28, -22], [26, -2]], held: "", front: "" })) + `<g transform="translate(166 266)"><path d="M-14 0 L14 0 L11 -34 L-11 -34 Z" fill="#e74c3c"/><path d="M-7 -34 q7 -14 14 0" stroke="#922b21" stroke-width="3" fill="none"/></g>`;
  b += pax(3, { x: 62, y: 292, s: 0.9, look: 1 });
  return b;
});
air("gate", "Gate 1: Reisende mit Gepäck gehen an der Sperre vorbei, ein Beamter kontrolliert.", () => {
  let b = hall("#e6ecf1") + sign(200, 40, 130, "بَوَّابَة ١", "#1f8a8a", 26);
  b += `<rect x="20" y="100" width="360" height="110" fill="${C.vgrad("#cde8f6", "#eaf6fd")}" stroke="#90a4ae" stroke-width="5"/>`;
  b += `<g transform="translate(300 160)" fill="#fdfefe"><path d="M-30 0 L30 0 L24 -8 L-20 -8 Z"/><path d="M-4 -4 L-18 -26 L-8 -26 L10 -4 Z"/><ellipse cx="0" cy="-2" rx="34" ry="7"/></g>`;
  b += `<g stroke="#455a64" stroke-width="5"><path d="M210 232 H390 M210 250 H390"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${216 + i * 30} 228 V262"/>`).join("")}</g>`;
  b += pax(2, { x: 80, y: 292, s: 1.0, pose: "walk", look: 1 }) + suitcase(120, 296, "#2e86c1", 0.8) + pax(1, { x: 168, y: 292, s: 0.98, pose: "walk", look: 1 });
  b += person(OFFICER({ pose: "stand", x: 330, y: 286, s: 0.95, look: -1 }));
  return b;
});
air("transit", "Transitbereich: Viele Reisende sitzen auf Stuhlreihen und warten.", () => {
  let b = hall("#eef1f4") + sign(200, 40, 190, "صَالَةُ التَّرَانْزِيت");
  b += `<rect x="20" y="86" width="360" height="90" fill="${C.vgrad("#cde8f6", "#eaf6fd")}" stroke="#90a4ae" stroke-width="4"/><path d="M200 86 V176" stroke="#90a4ae" stroke-width="4"/>`;
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const x = 66 + c * 90, y = 220 + r * 56; b += `<rect x="${x - 30}" y="${y + 10}" width="60" height="10" rx="4" fill="#546e7a"/><rect x="${x - 26}" y="${y - 22}" width="52" height="30" rx="6" fill="#607d8b"/>`; }
  [[66, 0], [156, 3], [246, 1], [336, 4]].forEach(([x, i]) => { b += person(PAX[i]({ pose: "sitFront", x, y: 232, s: 0.52, shoes: "sneakers", look: 0.3, mouth: "smile" })); });
  [[66, 2], [246, 5], [336, 0]].forEach(([x, i]) => { b += person(PAX[i]({ pose: "sitFront", x, y: 288, s: 0.56, shoes: "sneakers", look: -0.3 })); });
  return b;
});
air("weigh", "Gepäckabfertigung: Am Schalter wird der Koffer auf die Waage gestellt, der Angestellte tippt.", () => {
  let b = hall() + sign(200, 40, 170, "وَزْنُ الْحَقَائِبِ");
  b += `<rect x="30" y="70" width="340" height="40" rx="6" fill="#b0bec5"/>` + counter(120, 176, 260, 70, "#78909c");
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.ponytail("#3e2723"), pose: "stand", x: 300, y: 214, s: 0.8, top: { kind: "suit", color: "#c0392b", shirt: "#ffffff" }, cap: "", look: -1, mouth: "smile", armL: [[-15.6, -40], [-30, -30], [-40, -22]] });
  b += `<g transform="translate(180 178)"><rect x="-44" y="-8" width="88" height="10" rx="3" fill="#455a64"/><rect x="26" y="-30" width="40" height="22" rx="3" fill="#263238"/><rect x="31" y="-26" width="30" height="12" fill="#27ae60"/>${numTextSmall(46, -16, "٢٢")}</g>`;
  b += suitcase(172, 170, "#2e86c1", 0.9);
  b += pax(0, { x: 80, y: 292, s: 1.0, look: 1 }) + suitcase(40, 296, "#c0392b", 0.8) + suitcase(120, 296, "#27ae60", 0.8);
  return b;
});
function numTextSmall(x, y, text) { return `<text x="${x}" y="${y}" font-family="${C.AR_FONT}" font-size="12" font-weight="bold" fill="#ecf0f1" text-anchor="middle" direction="ltr">${text}</text>`; }
air("security", "Sicherheitsbüro: Ein Beamter prüft am Tisch die Tasche eines Reisenden.", () => {
  let b = hall("#e8ecef") + sign(200, 40, 160, "مَكْتَبُ الْأَمْنِ");
  b += `<rect x="40" y="86" width="150" height="100" rx="5" fill="#b0bec5"/><rect x="50" y="96" width="130" height="80" fill="#263238"/><rect x="60" y="104" width="110" height="58" fill="#37474f"/><rect x="82" y="116" width="46" height="34" rx="4" fill="#e74c3c" opacity=".7"/><rect x="132" y="126" width="26" height="22" rx="3" fill="#27ae60" opacity=".7"/>`;
  b += counter(180, 190, 200, 50, "#8d6e63");
  b += person(OFFICER({ pose: "stand", x: 250, y: 290, s: 0.98, look: 0.6, armL: [[-17, -40], [-30, -26], [-30, -44]] }));
  b += `<g transform="translate(180 196)"><rect x="-26" y="-34" width="52" height="34" rx="6" fill="#5d4037"/><path d="M-10 -34 q10 -14 20 0" stroke="#3e2723" stroke-width="4" fill="none"/></g>`;
  b += pax(0, { x: 330, y: 292, s: 0.98, look: -1, mouth: "flat" });
  return b;
});
air("tourism", "Touristenbüro: Reisende stehen am Schalter, hinter dem ein Mitarbeiter Auskunft gibt.", () => {
  let b = hall("#eef0e8") + sign(200, 40, 170, "مَكْتَبُ السِّيَاحَةِ", "#8e44ad");
  b += `<rect x="60" y="76" width="280" height="130" rx="6" fill="#d7dee3"/><rect x="72" y="86" width="256" height="84" fill="${C.vgrad("#cfe7f2", "#e8f6fc")}"/>`;
  b += person({ skin: "mid", hair: "short", hairColor: "#1b1b1b", facial: "mustache", pose: "bust", x: 200, y: 172, s: 0.58, top: { kind: "shirt", color: "#8e44ad" }, look: 0.4, mouth: "smile" });
  b += counter(60, 176, 280, 46, "#9575cd");
  b += pax(1, { x: 120, y: 294, s: 1.0, look: 0.5 }) + pax(4, { x: 200, y: 296, s: 1.02, look: 0.2 }) + pax(2, { x: 290, y: 294, s: 1.0, look: -0.4 });
  b += suitcase(160, 298, "#c0392b", 0.8) + suitcase(244, 298, "#27ae60", 0.8);
  return b;
});
air("info", "Flughafen-Information: Ein Angestellter in Uniform hinter dem Schalter spricht mit Reisenden.", () => {
  let b = hall("#e6edf2") + sign(200, 40, 200, "اِسْتِعْلَامَاتُ الْمَطَارِ", "#2e86c1", 20);
  b += `<rect x="20" y="70" width="360" height="12" fill="#cfd8dc"/>`;
  b += person(OFFICER({ pose: "stand", x: 130, y: 244, s: 0.82, look: 0.7, mouth: "smile" })) + person(OFFICER({ pose: "stand", x: 260, y: 244, s: 0.82, look: -0.4, hairColor: "#1b1b1b" }));
  b += counter(60, 190, 280, 50, "#5d8aa8") + `<rect x="170" y="170" width="60" height="22" rx="4" fill="#fdfefe"/><circle cx="200" cy="181" r="6" fill="#2e86c1"/>`;
  b += pax(0, { x: 80, y: 296, s: 1.0, look: 1 }) + pax(3, { x: 330, y: 296, s: 0.98, look: -1 }) + pax(1, { x: 28, y: 298, s: 0.9, look: 1 });
  b += suitcase(120, 300, "#2e86c1", 0.75);
  return b;
});
const SHEETS = [["places-1", ["bags", "customs", "passports"], ["الْحَقَائِب", "الْجَمَارِك", "الْجَوَازَات"]], ["places-2", ["toilets", "arrivals", "dutyfree"], ["دَوْرَة مِيَاه", "صَالَة وُصُول", "السُّوق الْحُرَّة"]], ["places-3", ["gate", "transit", "weigh"], ["بَوَّابَة", "صَالَة التَّرَانْزِيت", "وَزْن الْحَقَائِب"]], ["places-4", ["security", "tourism", "info"], ["مَكْتَب الْأَمْن", "مَكْتَب السِّيَاحَة", "اسْتِعْلَامَات الْمَطَار"]]];
for (const [name, ids, caps] of SHEETS) pic(name, "Drei Orte am Flughafen, von rechts nach links: " + caps.join(" – "), () => {
  let b = `<rect width="1260" height="400" rx="26" fill="#eef4f8"/>`;
  ids.forEach((id, i) => {
    const x = 1260 - 20 - (i + 1) * 400 - i * 10;
    b += `<g transform="translate(${x} 20)"><rect x="-4" y="-4" width="408" height="308" rx="16" fill="#ffffff" stroke="#9fb8cc" stroke-width="3"/><g clip-path="${C.clip(`<rect width="400" height="300" rx="12"/>`)}">${AIRP[id]()}</g></g>`;
    b += C.arText(x + 200, 366, 30, caps[i], { weight: "bold", fill: "#2f2a26" });
  });
  return b;
}, [1260, 400]);

// the information board of the airport (reading practice)
const BOARD = [
  ["صَالَةُ التَّرَانْزِيت", "الدَّوْرُ الثَّانِي بِجَانِبِ الْكَافِتِيرْيَا رَقْم (١)"], ["صَالَةُ السَّفَرِ", "الدَّوْرُ الْأَرْضِيُّ أَمَامَ الْجَوَازَاتِ"], ["صَالَةُ الْوُصُولِ", "أَمَامَ بَوَّابَةِ ١٤"], ["مَكْتَبُ السِّيَاحَةِ", "الدَّوْرُ الثَّالِثُ"],
  ["دَوْرَاتُ الْمِيَاهِ", "الدَّوْرُ الْأَوَّلُ وَالثَّانِي وَالثَّالِثُ"], ["الْحَقَائِبُ", "الدَّوْرُ الْأَرْضِيُّ خَلْفَ صَالَةِ الْوُصُولِ"], ["الْجَرَاجُ", "تَحْتَ الدَّوْرِ الْأَرْضِيِّ"], ["مَكْتَبُ الْأَمْنِ", "الدَّوْرُ الرَّابِعُ بِجَانِبِ الْكَافِتِيرْيَا رَقْم (٢)"],
  ["اسْتِعْلَامَاتُ الْمَطَارِ", "الدَّوْرُ الْأَرْضِيُّ وَالْأَوَّلُ أَمَامَ الْبَوَّابَاتِ"], ["وَزْنُ الْحَقَائِبِ", "الدَّوْرُ الْأَرْضِيُّ بَعْدَ الْجَوَازَاتِ وَصَالَةِ السَّفَرِ"], ["السُّوقُ الْحُرَّةُ", "الدَّوْرُ الثَّالِثُ أَمَامَ مَكْتَبِ السِّيَاحَةِ"],
];
const AR_D = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
pic("airport-board", "Die Hinweistafel des Flughafens: elf Orte mit ihrer Lage (Stockwerk und Nachbarschaft).", () => {
  let b = `<rect width="1200" height="860" rx="30" fill="#dfe6ec"/><rect x="24" y="24" width="1152" height="812" rx="28" fill="#162232"/><rect x="38" y="38" width="1124" height="784" rx="20" fill="#1f3048"/>`;
  b += `<path d="M38 58 Q38 38 58 38 L1142 38 Q1162 38 1162 58 L1162 124 L38 124 Z" fill="#f4b400"/>` + C.arText(1130, 94, 42, "لَوْحَةُ إِرْشَادَاتِ الْمَطَارِ", { anchor: "start", weight: "bold", fill: "#162232" });
  b += `<g transform="translate(120 82) rotate(20) scale(1.5)" fill="#162232"><ellipse rx="26" ry="4.8"/><path d="M-4 -2 L-13 -24 L-6 -24 L9 -2 Z M-4 2 L-13 24 L-6 24 L9 2 Z"/></g>`;
  b += C.arText(1060, 168, 28, "الِاسْمُ", { weight: "bold", fill: "#90caf9" }) + C.arText(420, 168, 28, "الْمَكَانُ", { weight: "bold", fill: "#90caf9" }) + `<path d="M56 182 H1144" stroke="#3d5a80" stroke-width="2"/>`;
  BOARD.forEach(([n, w], i) => {
    const y = 226 + i * 56;
    b += `<rect x="56" y="${y - 28}" width="1088" height="48" rx="10" fill="${i % 2 ? "#1a2a40" : "#223652"}"/>`;
    b += `<text x="1130" y="${y + 8}" font-family="${C.AR_FONT}" font-size="26" font-weight="bold" fill="#ffd54f" text-anchor="middle" direction="ltr">${AR_D(i + 1)}</text>`;
    b += C.arText(1096, y + 8, 28, "– " + n, { anchor: "start", weight: "bold", fill: "#ffffff" });
    b += C.arText(660, y + 8, 26, w, { anchor: "start", fill: "#e3f2fd" });
  });
  return b;
}, [1200, 860]);

// ── تدريب (٦): Salim's birthday party ──────────────────────────────────────────
pic("party", "Salims Geburtstagsfeier: Majid steht zwischen Salwa und Abla; Muhab steht vor Samih; Duaa steht auf einem Stuhl; Hadia steht hinter Ziyad; Schaimaa sitzt auf dem Sofa. Namensschilder tragen nur Ziyad, Abla, Salwa und Samih.", () => {
  let b = `<rect width="1200" height="720" fill="${C.vgrad("#fbeedd", "#f1dcc1")}"/><rect y="470" width="1200" height="250" fill="#c9a37a"/><path d="M0 470 H1200" stroke="#b68a5e" stroke-width="4"/>`;
  b += `<path d="M120 20 Q600 110 1080 20" stroke="#e74c3c" stroke-width="6" fill="none"/>` + [[160, 44, "#e74c3c"], [270, 66, "#f4d03f"], [390, 84, "#27ae60"], [510, 94, "#2e86c1"], [630, 94, "#e74c3c"], [750, 84, "#f4d03f"], [870, 66, "#27ae60"], [980, 44, "#2e86c1"]].map(([x, y, c]) => `<path d="M${x - 14} ${y} L${x + 14} ${y} L${x} ${y + 34} Z" fill="${c}"/>`).join("");
  b += `<rect x="60" y="120" width="170" height="220" fill="${C.vgrad("#b3e0f7", "#e8f6ff")}" stroke="#8d6e63" stroke-width="8"/><rect x="960" y="120" width="170" height="220" fill="${C.vgrad("#b3e0f7", "#e8f6ff")}" stroke="#8d6e63" stroke-width="8"/>`;
  b += [[300, 160, "#e74c3c"], [330, 140, "#f4d03f"], [900, 150, "#2e86c1"], [930, 170, "#27ae60"], [850, 130, "#e74c3c"]].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="28" fill="${c}"/><path d="M${x} ${y + 28} q-6 30 4 54" stroke="#90a4ae" stroke-width="2" fill="none"/>`).join("");
  // the sofa (left): Schaimaa sits on it; Ziyad sits in front, Hadia stands behind him
  const sf = T.sofa(190, 600, 300, "#7e57c2");
  b += sf.back;
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.long("#d4a76a"), pose: "sitFront", x: 130, y: 600, s: 1.4, top: { kind: "blouse", color: "#f8bbd0" }, legs: { kind: "jeans", color: "#2e4053" }, shoes: "sneakers", look: 1, eyes: "happy", mouth: "smile" });
  b += sf.front;
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.shoulder("#1b1b1b"), pose: "stand", x: 345, y: 560, s: 1.3, top: { kind: "blouse", color: "#27ae60" }, legs: { kind: "trousers", color: "#34495e" }, look: 0.3, eyes: "happy", mouth: "smile", held: `<rect x="14" y="-34" width="10" height="16" rx="3" fill="#e3f2fd"/><rect x="14" y="-26" width="10" height="8" rx="2" fill="#f39c12"/>`, armR: [[15.6, -40], [26, -30], [20, -22]] });
  b += person({ skin: "mid", hair: "short", hairColor: "#1b1b1b", pose: "sitFront", x: 420, y: 650, s: 1.4, top: { kind: "shirt", color: "#f5b041" }, legs: { kind: "trousers", color: "#2c3e50" }, shoes: "formal", look: 1, mouth: "smile" });
  b += `<rect x="360" y="652" width="120" height="14" rx="5" fill="#a5713f"/><rect x="370" y="666" width="10" height="46" fill="#8d5a2b"/><rect x="458" y="666" width="10" height="46" fill="#8d5a2b"/>`;
  // the middle: Abla, Majid, Salwa (left to right)
  const plate = `<ellipse cx="0" cy="0" rx="24" ry="7" fill="#ffffff" stroke="#d5dbdb" stroke-width="2"/><ellipse cx="0" cy="-5" rx="16" ry="6" fill="#d98e44"/><circle cx="-6" cy="-9" r="5" fill="#e74c3c"/>`;
  b += person({ kind: "woman", skin: "mid", hair: WOMEN_HAIR.long("#2b1a12"), pose: "stand", x: 565, y: 660, s: 1.42, top: { kind: "blouse", color: "#e84393" }, legs: { kind: "trousers", color: "#4e342e" }, look: 0.4, eyes: "happy", mouth: "grin", armL: [[-15.6, -40], [-30, -30], [-26, -28]], armR: [[15.6, -40], [30, -30], [28, -28]], held: `<g transform="translate(0 -26)">${plate}</g>` });
  b += person({ skin: "tan", hair: "short", hairColor: "#1b1b1b", pose: "stand", x: 685, y: 664, s: 1.48, top: { kind: "shirt", color: "#ecf0f1" }, outer: { color: "#6b8e5a" }, legs: { kind: "jeans", color: "#2e4053" }, look: 0.2, eyes: "happy", mouth: "grin", armL: [[-17, -40], [-30, -30], [-28, -28]], armR: [[17, -40], [30, -30], [28, -28]], held: `<g transform="translate(0 -26)">${plate}</g>` });
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.bun("#c9a26b"), pose: "stand", x: 805, y: 660, s: 1.42, top: { kind: "blouse", color: "#f7dc6f" }, outer: { color: "#fdfefe" }, legs: { kind: "trousers", color: "#34495e" }, look: -0.5, eyes: "happy", mouth: "smile" });
  // Samih behind, Muhab in front of him
  b += person({ skin: "light", hair: "side", hairColor: "#3a2417", pose: "stand", x: 945, y: 590, s: 1.3, top: { kind: "sweater", color: "#34495e" }, legs: { kind: "trousers", color: "#4e342e" }, look: -0.4, mouth: "smile" });
  b += person({ skin: "light", hair: "curly", hairColor: "#2a1a10", glasses: true, pose: "stand", x: 925, y: 700, s: 1.45, top: { kind: "tshirt", color: "#c0392b" }, legs: { kind: "jeans", color: "#2e4053" }, look: -0.7, mouth: "smile" });
  // Duaa stands on a chair and waves
  b += `<g stroke="#8d5a2b" stroke-width="9" stroke-linecap="round"><path d="M1040 575 L1040 700 M1135 575 L1135 700"/></g><rect x="1026" y="560" width="124" height="16" rx="5" fill="#a5713f"/>`;
  b += person({ kind: "girl", skin: "light", hair: WOMEN_HAIR.ponytail("#6d4c41"), pose: "stand", x: 1088, y: 560, s: 1.15, top: { kind: "dress", color: "#ab47bc" }, shoes: "sneakers", look: -0.5, eyes: "happy", mouth: "grin", armR: [[15.6, -40], [30, -60], [34, -88]], rHand: "open", armL: [[-15.6, -40], [-22, -18], [-20, 2]], shadow: false });
  // names (only four, as in the book)
  b += nameTag(420, 506, "زِيَاد", 1.3) + nameTag(565, 392, "عَبْلَة", 1.3) + nameTag(805, 392, "سَلْوَى", 1.3) + nameTag(965, 336, "سَمِيح", 1.3);
  return b;
}, [1200, 720]);

// ── المحادثة: at the airport information desk ──────────────────────────────────
pic("airport-info-scene", "An der Flughafen-Information: Ein Angestellter in Uniform hinter dem Schalter erklärt einer Reisenden mit Koffer, wo der Duty-free ist.", () => {
  let b = `<rect width="1200" height="640" fill="${C.vgrad("#edf2f6", "#dde5ec")}"/><rect y="450" width="1200" height="190" fill="#c9d1d8"/>`;
  for (let x = -40; x < 1240; x += 130) b += `<path d="M${x} 450 L${x - 100} 640 M${x + 65} 450 L${x + 25} 640" stroke="#b9c2ca" stroke-width="2"/>`;
  b += `<rect x="60" y="90" width="720" height="260" fill="${C.vgrad("#bfe3f7", "#eaf7ff")}" stroke="#90a4ae" stroke-width="8"/><path d="M420 90 V350" stroke="#90a4ae" stroke-width="8"/>`;
  b += `<g transform="translate(250 220) rotate(-8)" fill="#fdfefe" stroke="#cfd8dc" stroke-width="3"><ellipse rx="96" ry="18"/><path d="M-10 -4 L-70 -62 L-40 -62 L40 -4 Z M-10 4 L-70 62 L-40 62 L40 4 Z"/><path d="M-90 -6 L-110 -40 L-92 -40 L-70 -6 Z"/></g>`;
  b += `<rect x="860" y="70" width="280" height="46" rx="10" fill="#2e86c1"/>` + C.arText(1000, 105, 30, "اِسْتِعْلَامَات", { weight: "bold", fill: "#ffffff" });
  b += `<rect x="900" y="130" width="200" height="14" fill="#90a4ae"/>`;
  b += person({ ...MUWAZZAF, cap: cap(), top: { kind: "suit", color: "#2c3e50", shirt: "#ecf0f1", tie: "#1c2833" }, pose: "stand", x: 1010, y: 640, s: 1.5, legs: { kind: "trousers", color: "#1c2833" }, shoes: "formal", look: -1, eyes: "open", mouth: "open", armL: [[-17, -40], [-34, -40], [-58, -58]], lHand: "point", armR: [[17, -40], [26, -20], [22, 0]] });
  b += `<rect x="860" y="540" width="300" height="26" rx="7" fill="#5d8aa8"/><rect x="872" y="566" width="276" height="74" fill="#4a7390"/><rect x="1090" y="496" width="60" height="38" rx="5" fill="#fdfefe"/><circle cx="1120" cy="515" r="9" fill="#2e86c1"/>`;
  b += person({ ...RAKIBA, pose: "stand", x: 560, y: 590, s: 1.65, top: { kind: "blouse", color: "#922b21" }, outer: { color: "#d5d8dc" }, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: 1, eyes: "open", mouth: "open", armR: [[15.6, -40], [30, -50], [44, -66]], armL: [[-15.6, -40], [-26, -26], [-30, -6]], held: "" });
  b += suitcase(470, 596, "#1f6f8b", 1.5);
  return b;
}, [1200, 640]);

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
module.exports = { PICS, DIR, ALT, CAST15: { BAI, ZABUNA, RAKIBA, MUWAZZAF, HAMID, SALIM } };
