// Lesson 11 «مَا الرَّقْمُ؟» (book pp. 180–191): the pictures.
// node scripts/pictures/l11.cjs [name-filter]
const path = require("path");
const C = require("./lib/core.cjs");
const P = require("./lib/people.cjs");
const T = require("./lib/props.cjs");
const { H } = require("./l20.cjs");

const ROOT = path.join(__dirname, "..", "..");
const DIR = "images/a1/unit-6";
const { person, WOMEN_HAIR } = P;
const { tone } = C;
const { numText } = H;

const PICS = [];
const pic = (name, alt, draw, size, view) => PICS.push({ name, alt, draw, size: size || [400, 300], view });
const AR = (s) => String(s).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);

// The speakers (their round avatars exist: same hair, same clothes).
const MARID = { skin: "light", hair: "short", hairColor: "#2a1a10", top: { kind: "sweater", color: "#5d6d7e" } };
const NURSE = { kind: "woman", skin: "light", hair: WOMEN_HAIR.shoulder("#2a1a10"), cap: `<rect x="-11" y="-21" width="22" height="9" rx="2" fill="#ffffff" stroke="#c0392b" stroke-width="1.2"/><path d="M0 -19 v5 M-2.5 -16.5 h5" stroke="#c0392b" stroke-width="1.6"/>`, top: { kind: "blouse", color: "#ffffff" } };
const ZUBUNA = { kind: "woman", skin: "light", hair: WOMEN_HAIR.long("#5a3825"), top: { kind: "blouse", color: "#8e44ad" } };
const AMIL = { skin: "light", hair: "short", hairColor: "#1b1b1b", facial: "mustache", facialColor: "#1b1b1b", top: { kind: "sweater", color: "#2874a6" } };
const AMILA = { kind: "woman", skin: "light", hair: WOMEN_HAIR.shoulder("#4a2c1a"), top: { kind: "blouse", color: "#d35400" } };
const headset = `<path d="M-12.6 -1 C-13 -22 13 -22 12.6 -1" stroke="#1b1b1b" stroke-width="2.4" fill="none"/><rect x="-15" y="-5" width="5" height="10" rx="2.4" fill="#1b1b1b"/><path d="M-13 5 C-12 11 -8 12 -3 11" stroke="#1b1b1b" stroke-width="1.6" fill="none"/><circle cx="-3" cy="11" r="1.8" fill="#1b1b1b"/>`;
const phone = (x, y, a = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><rect x="-7" y="-16" width="14" height="32" rx="6" fill="#263238"/><rect x="-5" y="-12" width="10" height="8" rx="2" fill="#546e7a"/><circle cx="0" cy="3" r="2" fill="#78909c"/></g>`;

// ── the cards ───────────────────────────────────────────────────────────────
const steth = (x, y, s = 1, c = "#1f8a8a") => C.at(x, y, s, `<path d="M-34 -34 C-34 10 -6 14 0 38 C6 14 34 10 34 -34" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-34" cy="-38" r="8" fill="${c}"/><circle cx="34" cy="-38" r="8" fill="${c}"/><path d="M0 38 C0 64 40 70 46 50" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="48" cy="40" r="16" fill="#ffffff" stroke="${c}" stroke-width="7"/><circle cx="48" cy="40" r="6" fill="${c}"/>`);
function cardBase(w, h, accent, title, sub, icon) {
  let b = `<rect width="${w}" height="${h}" rx="30" fill="#eceff1"/><rect x="26" y="26" width="${w - 52}" height="${h - 52}" rx="22" fill="#ffffff" stroke="#cfd8dc" stroke-width="3"/>`;
  b += `<path d="M26 ${26 + 22} Q26 26 48 26 H${w - 48} Q${w - 26} 26 ${w - 26} 48 V150 H26 Z" fill="${accent}"/>`;
  b += C.arText(w - 64, 92, 52, title, { anchor: "start", weight: "bold", fill: "#ffffff" });
  if (sub) b += C.arText(w - 64, 132, 30, sub, { anchor: "start", fill: "#ffffff" });
  if (icon) b += icon;
  return b;
}
pic("card-saif", "Die Visitenkarte von Dr. Saif Abdullah, Arzt und Chirurg: Adresse Abd-ar-Rahman-ar-Rafii-Straße 12, dritter Stock, Wohnung 3, Gizeh – Kairo; Praxis 79854126, Handy 0186935214.", () => {
  let b = cardBase(1000, 620, "#1f8a8a", "سَيْف عَبْد الله", "طَبِيب – جَرَّاح", steth(120, 70, 0.5, "#ffffff"));
  b += C.arText(950 - 40, 230, 32, "١٢ شَارِع عَبْد الرَّحْمَن الرَّافِعِي", { anchor: "start", weight: "bold", fill: "#2f2a26" });
  b += C.arText(950 - 40, 280, 32, "الدَّوْر الثَّالِث – شَقَّة «٣»", { anchor: "start", fill: "#2f2a26" });
  b += C.arText(950 - 40, 330, 32, "الْجِيزَة – الْقَاهِرَة", { anchor: "start", fill: "#2f2a26" });
  b += `<path d="M60 372 H940" stroke="#b0bec5" stroke-width="2" stroke-dasharray="8 8"/>`;
  b += `<rect x="52" y="400" width="896" height="150" rx="16" fill="#e0f2f1"/>`;
  b += C.arText(900, 456, 32, "تِلِيفُون عِيَادَة:", { anchor: "start", weight: "bold", fill: "#14595c" }) + numText(500, 456, 40, AR("79854126"), { anchor: "end", fill: "#14595c" }).replace("text-anchor=\"end\"", "text-anchor=\"end\"");
  b += C.arText(900, 520, 32, "مَحْمُول:", { anchor: "start", weight: "bold", fill: "#14595c" }) + numText(500, 520, 40, AR("0186935214"), { anchor: "end", fill: "#14595c" });
  b += C.latin(150, 456, 24, "Tel", { fill: "#14595c" }) + C.latin(150, 520, 24, "Mob", { fill: "#14595c" });
  return b;
}, [1000, 620]);

const CARDS = [
  // id, who, job, icon kind, street, floor?, flat?, askPhone label, askMobile
  ["a", "عَبْد الرَّحِيم عَبْد الله", "مُحَامٍ", "law", "١٣ شَارِع مُصْطَفَى كَامِل", true, true, true],
  ["b", "سُعَاد الْمَكْتُوم", "صَحَفِيَّة", "news", "١٦ شَارِع الرِّيَاض", true, true, true],
  ["c", "فَايِز عَبَّاس", "حَلَّاق", "barber", "٢٠ شَارِع الْجَزَائِر", false, false, true],
  ["d", "طَلَال فَاسِي", "طَبِيب", "doctor", "١٢ شَارِع مَكَّة", true, true, true],
  ["e", "مَازِن النَّدِيم", "صَيْدَلِيّ", "pharmacy", "شَارِع دِمَشْق", false, false, false],
  ["f", "حَازِم أَمِين", "مُدَرِّس", "teacher", "٩ شَارِع عَدَن", true, true, true],
  ["g", "رِيَاض حَنَّا", "مُهَنْدِس", "engineer", "١٨ شَارِع النِّيل", true, true, true],
];
const ACC = { law: "#5d4037", news: "#8e44ad", barber: "#c0392b", doctor: "#1f8a8a", pharmacy: "#27ae60", teacher: "#2e86c1", engineer: "#e67e22" };
const jobIcon = (k, x, y) => {
  const c = "#ffffff";
  const g = {
    law: `<path d="M0 -36 V30 M-22 36 H22" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M-34 -22 H34" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M-34 -22 L-46 8 H-22 Z M34 -22 L22 8 H46 Z" fill="${c}"/>`,
    news: `<rect x="-34" y="-30" width="68" height="56" rx="5" fill="${c}"/><path d="M-26 -18 h28 M-26 -8 h52 M-26 2 h52 M-26 12 h36" stroke="#8e44ad" stroke-width="4"/><rect x="8" y="-24" width="18" height="12" fill="#8e44ad" opacity=".4"/>`,
    barber: `<circle cx="-14" cy="22" r="10" fill="none" stroke="${c}" stroke-width="6"/><circle cx="14" cy="22" r="10" fill="none" stroke="${c}" stroke-width="6"/><path d="M-10 14 L22 -32 M10 14 L-22 -32" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
    doctor: `<path d="M-34 -34 C-34 8 -6 12 0 34 C6 12 34 8 34 -34" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="0" cy="38" r="12" fill="none" stroke="${c}" stroke-width="7"/>`,
    pharmacy: `<path d="M-12 -34 H12 V-12 H34 V12 H12 V34 H-12 V12 H-34 V-12 H-12 Z" fill="${c}"/>`,
    teacher: `<rect x="-38" y="-30" width="76" height="52" rx="5" fill="${c}"/><path d="M-26 -14 h20 M-26 -4 h34" stroke="#2e86c1" stroke-width="4"/><path d="M-16 22 L-26 38 M16 22 L26 38" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
    engineer: `<path d="M-30 -2 C-30 -34 30 -34 30 -2 Z" fill="${c}"/><rect x="-38" y="-4" width="76" height="12" rx="5" fill="${c}"/><rect x="-6" y="-36" width="12" height="14" rx="3" fill="${c}"/><path d="M-30 32 L30 12" stroke="${c}" stroke-width="6"/>`,
  }[k];
  return `<g transform="translate(${x} ${y})">${g}</g>`;
};
CARDS.forEach(([id, who, job, kind, street, floor, flat, mobile]) => {
  const letter = { a: "أ", b: "ب", c: "ج", d: "د", e: "هـ", f: "و", g: "ز" }[id];
  pic(`card-${id}`, `Visitenkarte (${letter}): ${who}, ${job}. Telefon${mobile ? ", Handy" : ""}${floor ? ", Stock und Wohnung" : ""} fehlen und sind hier zu hören.`, () => {
    let b = cardBase(1000, 560, ACC[kind], who, job, jobIcon(kind, 130, 92));
    b += C.arText(950 - 40, 214, 32, street, { anchor: "start", weight: "bold", fill: "#2f2a26" });
    const lab = (t, x, y) => C.arText(x, y, 30, t, { anchor: "start", weight: "bold", fill: "#455a64" });
    const box = (x1, x2, y) => `<rect x="${x1}" y="${y - 36}" width="${x2 - x1}" height="50" rx="10" fill="#fffdf2" stroke="#c9a227" stroke-width="3" stroke-dasharray="9 7"/>` + C.arText((x1 + x2) / 2, y + 4, 34, "؟", { weight: "bold", fill: "#c9a227" });
    let y = 296;
    b += lab("تِلِيفُون:", 910, y) + box(470, 790, y);
    if (mobile) { y += 70; b += lab("مَحْمُول:", 910, y) + box(470, 790, y); }
    if (floor) { y += 70; b += lab("الدَّوْر:", 910, y) + box(620, 790, y) + lab("شَقَّة:", 560, y) + box(330, 450, y); }
    return b;
  }, [1000, 560]);
});

pic("card-institute", "Die Karte des Internationalen Sprachinstituts (International Language Institute): 4 Mahmoud-Azmy-Straße, Telefon 33463087 oder 33028358, Fax 33035624.", () => {
  let b = cardBase(1000, 620, "#2e4a8a", "الْمَعْهَد الدَّوْلِيّ لِلُّغَات", "International Language Institute", `<g transform="translate(120 88)"><rect x="-44" y="-44" width="88" height="88" rx="14" fill="#ffffff"/><text x="0" y="12" font-family="Georgia, serif" font-size="40" font-weight="bold" fill="#2e4a8a" text-anchor="middle">ILI</text></g>`);
  b += C.arText(910, 226, 32, "٤ شَارِع مَحْمُود عَزْمِي", { anchor: "start", weight: "bold", fill: "#2f2a26" });
  b += C.arText(910, 276, 32, "الصَّحَفِيِّين – الْقَاهِرَة", { anchor: "start", fill: "#2f2a26" });
  b += `<path d="M60 316 H940" stroke="#b0bec5" stroke-width="2" stroke-dasharray="8 8"/><rect x="52" y="344" width="896" height="226" rx="16" fill="#e8eaf6"/>`;
  b += C.arText(900, 404, 32, "تِلِيفُون:", { anchor: "start", weight: "bold", fill: "#283593" }) + numText(600, 404, 38, AR("33463087") + "  /  " + AR("33028358"), { anchor: "end", fill: "#283593" });
  b += C.arText(900, 470, 32, "فَاكْس:", { anchor: "start", weight: "bold", fill: "#283593" }) + numText(600, 470, 38, AR("33035624"), { anchor: "end", fill: "#283593" });
  b += C.arText(900, 536, 32, "الْمَحْمُول:", { anchor: "start", weight: "bold", fill: "#283593" }) + `<text x="600" y="536" font-family="${C.AR_FONT}" font-size="32" fill="#9fa8da" text-anchor="end">— — —</text>`;
  b += C.latin(96, 404, 24, "Tel", { fill: "#283593" }) + C.latin(96, 470, 24, "Fax", { fill: "#283593" });
  return b;
}, [1000, 620]);

// ── Diana: the registration form, the scene, the four faces ─────────────────
pic("diana-form", "Das Anmeldeformular von Diana (International Language Institute, El Sahafeyeen, Kairo): Familienname James Wood, Vorname Diana, Nationalität Amerikanerin, Beruf Studentin, Adresse in Kairo 22 Syria-Straße, al-Muhandisin, Handynummer, Universität George Washington (Amerika). Ein Feld für das Geburtsdatum gibt es nicht.", () => {
  let b = `<rect width="1000" height="1240" rx="26" fill="#eceff1"/><rect x="30" y="30" width="940" height="1180" rx="12" fill="#ffffff" stroke="#cfd8dc" stroke-width="3"/>`;
  b += `<g transform="translate(110 100)"><rect x="-44" y="-44" width="88" height="88" rx="14" fill="#2e4a8a"/><text x="0" y="14" font-family="Georgia, serif" font-size="42" font-weight="bold" fill="#ffffff" text-anchor="middle">ILI</text></g>`;
  b += `<text x="190" y="90" font-family="Georgia, serif" font-size="34" font-style="italic" font-weight="bold" fill="#263238">International Language Institute</text><text x="190" y="132" font-family="Georgia, serif" font-size="30" font-style="italic" font-weight="bold" fill="#263238">El Sahafeyeen, Cairo</text>`;
  const rows = [
    ["FAMILY NAME", "اسْمُ الْعَائِلَة", "جِيمْس وُود · James Wood"],
    ["FIRST NAME", "الِاسْمُ الْأَوَّل", "دِيَانَا · Diana"],
    ["NATIONALITY", "الْجِنْسِيَّة", "أَمْرِيكِيَّة"],
    ["OCCUPATION", "الْوَظِيفَة", "طَالِبَة"],
    ["SEX : M / F", "الْجِنْس", "F ✓"],
    ["CAIRO ADDRESS", "الْعُنْوَان فِي الْقَاهِرَة", "٢٢ شَارِع سُورِيَا – الْمُهَنْدِسِين – الْقَاهِرَة"],
    ["CAIRO TEL (MOBILE)", "تِلِيفُون الْقَاهِرَة – مَحْمُول", AR("0123550847")],
    ["UNIVERSITY", "الْجَامِعَة", "جُورْج وَاشِنْطُن – أَمْرِيكَا"],
    ["PROFESSOR / HEAD", "اسْمُ الْأُسْتَاذ", "عَبْد الله السُّوَيْفِي"],
  ];
  rows.forEach(([en, ar, val], i) => {
    const y = 190 + i * 110;
    b += `<rect x="60" y="${y}" width="880" height="100" fill="none" stroke="#546e7a" stroke-width="2"/><path d="M500 ${y} V${y + 100}" stroke="#cfd8dc" stroke-width="1" opacity="0"/>`;
    b += `<text x="76" y="${y + 30}" font-family="Georgia, serif" font-size="22" fill="#455a64">${en} :</text>` + C.arText(926, y + 32, 22, ar, { anchor: "start", fill: "#455a64" });
    const isLatin = /^[A-Za-z]/.test(val) || val === "F ✓";
    b += /^[٠-٩]+$/.test(val) ? numText(500, y + 78, 38, val, { fill: "#1a237e" }) : C.arText(500, y + 80, 38, val, { fill: "#1a237e" });
  });
  b += C.arText(926, 1190, 22, "", { anchor: "start" });
  return b;
}, [1000, 1240]);

pic("diana-scene", "Im Sekretariat des Instituts: Eine Mitarbeiterin am Schreibtisch hält Dianas Formular, Diana steht daneben und erklärt etwas.", () => {
  let b = T.room(1200, 640, { wall: "#e9f0f4", floorY: 470, floor: "plain", floorColor: "#c9d3da" });
  b += T.windowView(60, 80, 330, 250, { sky: "day", curtains: "#2e4a8a" }) + T.framePic(700, 90, 140, 100);
  b += T.officeChairBack(380, 440, "#37474f");
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.bun("#6d4c41"), pose: "sitFront", x: 380, y: 440, s: 1.45, top: { kind: "blouse", color: "#e8eaf6" }, outer: { color: "#2e4a8a" }, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: 1, eyes: "open", mouth: "smile",
    armR: [[15.6, -40], [34, -30], [52, -52]], held: `<g transform="translate(58 -60) rotate(-10)"><rect x="-24" y="-30" width="48" height="62" fill="#ffffff" stroke="#b0bec5" stroke-width="2"/><path d="M-16 -20 h32 M-16 -10 h32 M-16 0 h32 M-16 10 h22" stroke="#78909c" stroke-width="2.4"/></g>`, armL: [[-15.6, -40], [-26, -22], [-6, -10]] });
  b += T.officeDesk(430, 400, 620, { computer: false, phone: true, papers: false, color: "#a5713f" });
  b += `<g transform="translate(560 392)"><rect x="-40" y="-52" width="80" height="52" rx="5" fill="#263238"/><rect x="-35" y="-47" width="70" height="42" fill="#90caf9"/><rect x="-48" y="0" width="96" height="8" rx="4" fill="#78909c"/></g><rect x="640" y="380" width="30" height="20" rx="3" fill="#6d4c41"/><rect x="646" y="360" width="5" height="24" fill="#f39c12" transform="rotate(10 648 372)"/>`;
  b += person({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.long("#8d6e4a"), pose: "stand", x: 850, y: 600, s: 1.55, top: { kind: "tshirt", color: "#fdfefe", fill: C.dots("#fdfefe", "#f48fb1", 16, 2.6) }, legs: { kind: "jeans", color: "#2e4053" }, shoes: "sneakers", look: -1, eyes: "happy", mouth: "open",
    armL: [[-15.6, -40], [-34, -52], [-48, -70]], lHand: "open", armR: [[15.6, -40], [22, -18], [20, 2]], bag: "#8e44ad" });
  return b;
}, [1200, 640]);

const FACE = (o) => `<rect width="400" height="400" rx="26" fill="${C.vgrad("#eef3f7", "#d9e4ec")}"/>` + person({ pose: "bust", x: 200, y: 470, s: 4.1, eyes: "open", mouth: "smile", ...o });
pic("face-1", "Gesicht (1): eine ältere Frau mit grauem Haarknoten.", () => FACE({ kind: "woman", skin: "light", hair: WOMEN_HAIR.bun("#b0b0b0"), top: { kind: "blouse", color: "#6d4c41" }, outer: { color: "#8d6e63" }, look: 0.8 }), [400, 400]);
pic("face-2", "Gesicht (2): ein lächelnder Mann im Anzug mit Krawatte.", () => FACE({ skin: "mid", hair: "side", hairColor: "#1b1b1b", top: { kind: "suit", color: "#7f8c8d", shirt: "#ffffff", tie: "#34495e" }, mouth: "grin" }), [400, 400]);
pic("face-3", "Gesicht (3): ein Mädchen mit zwei Zöpfen und Blumenkleid.", () => FACE({ kind: "girl", skin: "light", hair: WOMEN_HAIR.ponytail("#6d4c41"), top: { kind: "dress", color: "#f8bbd0" }, look: 0.5 }), [400, 400]);
pic("face-4", "Gesicht (4): eine junge Frau mit langen Haaren und T-Shirt.", () => FACE({ kind: "woman", skin: "fair", hair: WOMEN_HAIR.long("#8d6e4a"), top: { kind: "tshirt", color: "#fdfefe" }, look: -0.5 }), [400, 400]);

// ── scenes: the telephone company, the hotel, the two calls ─────────────────
pic("company-scene", "Bei der Telefonauskunft: Eine Angestellte mit Headset am Schreibtisch beantwortet den Anruf eines Mannes mit Schnurrbart; hinter ihr die Nummernverzeichnisse.", () => {
  let b = T.room(1200, 640, { wall: "#e3eef4", floorY: 480, floor: "plain", floorColor: "#c4cdd3" });
  b += `<rect x="60" y="70" width="320" height="320" fill="#d7e3ea" stroke="#8d9fac" stroke-width="5"/>` + Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, c) => `<rect x="${78 + c * 60}" y="${88 + r * 76}" width="46" height="62" rx="3" fill="${["#c0392b", "#2e86c1", "#27ae60", "#f39c12", "#8e44ad"][(r + c) % 5]}"/><rect x="${86 + c * 60}" y="${100 + r * 76}" width="30" height="8" fill="#ffffff" opacity=".7"/>`).join("")).join("");
  b += `<rect x="780" y="60" width="330" height="60" rx="12" fill="#1f8a8a"/>` + C.arText(945, 104, 40, "شَرِكَةُ التِّلِيفُونَات", { weight: "bold", fill: "#ffffff" });
  b += T.officeChairBack(520, 470, "#455a64");
  b += person({ ...AMILA, pose: "sitFront", x: 520, y: 470, s: 1.5, cap: headset, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: 0.8, eyes: "happy", mouth: "open", armR: [[15.6, -40], [32, -24], [48, -8]], armL: [[-15.6, -40], [-22, -20], [-8, -8]] });
  b += T.officeDesk(640, 420, 560, { computer: true, phone: true, papers: true, color: "#9c6b3f", facing: 1 });
  b += person({ ...AMIL, pose: "stand", x: 950, y: 630, s: 1.6, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: -1, eyes: "open", mouth: "open", armR: [[17, -40], [34, -58], [20, -88]], held: phone(14, -98, 28, 1.1), armL: [[-17, -40], [-24, -18], [-20, 2]] });
  return b;
}, [1200, 640]);

pic("hotel-scene", "Im Hotel „Die weiße Rose“: Hischam schreibt am Empfang eine Nachricht an seinen Freund; hinter dem Tresen hängen die Zimmerschlüssel, eine weiße Rose ziert das Schild.", () => {
  let b = T.room(1200, 640, { wall: "#f3e8d6", floorY: 470, floor: "plain", floorColor: "#b89a76" });
  b += `<rect x="330" y="50" width="540" height="76" rx="14" fill="#7b1e3a"/>` + C.arText(640, 104, 44, "فُنْدُقُ الْوَرْدَةِ الْبَيْضَاءِ", { weight: "bold", fill: "#ffffff" });
  b += `<g transform="translate(900 88)"><circle r="30" fill="#ffffff"/>${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-14" rx="11" ry="16" fill="#fdfefe" stroke="#e0e0e0" stroke-width="2" transform="rotate(${a})"/>`).join("")}<circle r="8" fill="#f4d03f"/></g>`;
  b += `<rect x="130" y="150" width="400" height="230" rx="8" fill="#6d4c41"/>` + Array.from({ length: 12 }, (_, i) => { const x = 160 + (i % 4) * 90, y = 176 + Math.floor(i / 4) * 66; return `<rect x="${x}" y="${y}" width="70" height="52" rx="5" fill="#8d6e63"/><circle cx="${x + 35}" cy="${y + 14}" r="6" fill="#d9b04a"/>` + numText(x + 35, y + 44, 20, AR(i + 1), { fill: "#fff3e0" }); }).join("");
  b += person({ skin: "tan", hair: "short", hairColor: "#1b1b1b", pose: "stand", x: 880, y: 500, s: 1.55, top: { kind: "suit", color: "#7b1e3a", shirt: "#ffffff", tie: "#f4d03f" }, legs: { kind: "trousers", color: "#2c3e50" }, shoes: "formal", look: -1, eyes: "happy", mouth: "smile" });
  b += `<rect x="640" y="400" width="520" height="30" rx="8" fill="#8d5a2b"/><rect x="652" y="430" width="496" height="210" fill="#6b4423"/>`;
  b += `<rect x="1050" y="372" width="80" height="26" rx="5" fill="#d9b04a"/>` + C.arText(1090, 392, 18, "اسْتِقْبَال", { weight: "bold", fill: "#4e342e" });
  b += person({ skin: "light", hair: "side", hairColor: "#3a2417", facial: "mustache", pose: "stand", x: 400, y: 628, s: 1.55, top: { kind: "shirt", color: "#aed6f1" }, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: 1, eyes: "down", lookY: 2, mouth: "smile", armR: [[17, -40], [30, -30], [50, -50]], armL: [[-17, -40], [-10, -24], [34, -46]],
    held: `<g transform="translate(60 -50) rotate(-6)"><rect x="-44" y="-32" width="88" height="62" rx="3" fill="#ffffff" stroke="#b0bec5" stroke-width="2"/><path d="M-34 -18 h68 M-34 -6 h68 M-34 6 h46" stroke="#78909c" stroke-width="2.4"/></g><rect x="62" y="-96" width="4" height="26" rx="1" fill="#f39c12" transform="rotate(26 64 -84)"/>` });
  b += `<g transform="translate(540 620)"><rect x="-36" y="-52" width="72" height="52" rx="8" fill="#c0392b"/><path d="M-14 -52 q14 -22 28 0" stroke="#7b241c" stroke-width="5" fill="none"/></g>`;
  return b;
}, [1200, 640]);

// the two calls (split scene: the nurse here, the caller in the bubble) – these replace the earlier weak drawings
const deskBase = () => `<rect width="400" height="300" fill="${C.vgrad("#e8f1f6", "#d3e3ec")}"/><rect y="212" width="400" height="88" fill="#cfd8dc"/>`;
function callScene(callerOpts, tone2, label) {
  let b = deskBase();
  b += person({ ...NURSE, pose: "sitFront", x: 110, y: 196, s: 1.3, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: 1, eyes: "happy", mouth: "open", armR: [[15.6, -40], [30, -52], [22, -74]], held: phone(22, -84, 20, 0.9), armL: [[-15.6, -40], [-22, -20], [-6, -8]] });
  b += `<rect x="20" y="196" width="190" height="14" rx="4" fill="#8d6e63"/><rect x="28" y="210" width="174" height="90" fill="#6d4c41"/>`;
  b += `<circle cx="290" cy="116" r="86" fill="#ffffff" stroke="${tone2}" stroke-width="6"/><g clip-path="${C.clip(`<circle cx="290" cy="116" r="80"/>`)}"><rect x="200" y="30" width="180" height="180" fill="${tone(tone2, 0.78)}"/>` + person({ ...callerOpts, pose: "bust", x: 290, y: 200, s: 1.55, look: -1, eyes: "open", mouth: "open", armR: [[17, -40], [34, -50], [24, -78]], held: phone(24, -88, 18, 0.9) }) + `</g>`;
  b += `<path d="M232 156 q-30 20 -36 12 M238 170 q-18 22 -30 18" stroke="${tone2}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>`;
  return b;
}
pic("call-man", "Eine Krankenschwester am Schreibtisch nimmt den Anruf eines Mannes entgegen (Dialog 2).", () => callScene({ ...MARID, hair: "short" }, "#2874a6"), [400, 300]);
pic("call-woman", "Eine Krankenschwester am Schreibtisch nimmt den Anruf einer Frau entgegen (Dialog 1).", () => callScene({ ...ZUBUNA }, "#8e44ad"), [400, 300]);

// ── تدريب (٢): the cards of student (أ) and (ب) – the gaps are dotted, as in the book ──────────
const DOTS = "……………";
const STUDENT = {
  a: [["زَيْدَان عَبَّاس", null, "شَارِع لِيبْيَا ……"], ["هَاشِم فُؤَاد", "0123339306", "١٨ شَارِع نَجِيب مَحْفُوظ"], ["صَفِيَّة عُمْرَان", null, "شَارِع الْمَغْرِب، الدَّوْر ……"], ["يُوسُف لَبِيب", "0169124356", "١١ شَارِع تُونُس، الدَّوْر الْأَوَّل، شَقَّة ١٢"], ["سَيِّد عَبْد الْبَاقِي", null, "شَارِع السُّودَان، الدَّوْر ……، الشَّقَّة ……"],
    ["مَدِيحَة أَبُو سِتَّيْت", "0123198492", "١٨ شَارِع الصُّومَال"], ["زِيَاد شَاهِين", null, "شَارِع الْيَمَن ……"], ["نَهْلَة الْخَرَّاط", "0187510243", "٦ شَارِع الْأُرْدُنّ"], ["أَلْبِير غَسَّان", null, "شَارِع فِلَسْطِين ……"], ["هُيَام تَمَّام", "0122425439", "٨ شَارِع سَيْنَاء"]],
  b: [["أُسْتَاذ / زَيْدَان عَبَّاس", "0127413918", "١٥ شَارِع لِيبْيَا"], ["السَّيِّد / هَاشِم فُؤَاد", null, "شَارِع نَجِيب مَحْفُوظ ……"], ["الْحَاجَّة / صَفِيَّة عُمْرَان", "0189864431 2".replace(" ", ""), "٩ شَارِع الْمَغْرِب، الدَّوْر الْخَامِس"], ["الْأُسْتَاذ / يُوسُف لَبِيب", null, "شَارِع تُونُس، الدَّوْر ……، شَقَّة ……"], ["الْحَاج / سَيِّد عَبْد الْبَاقِي", "0186543487", "١٢ شَارِع السُّودَان، الدَّوْر الثَّالِث، شَقَّة ١٤"],
    ["الْآنِسَة / مَدِيحَة أَبُو سِتَّيْت", null, "شَارِع الصُّومَال ……"], ["زِيَاد شَاهِين", "0163546890", "١٠ شَارِع الْيَمَن"], ["السَّيِّدَة / نَهْلَة الْخَرَّاط", null, "شَارِع الْأُرْدُنّ ……"], ["أَلْبِير غَسَّان", "0161745536", "٣ شَارِع فِلَسْطِين"], ["هُيَام تَمَّام", null, "شَارِع سَيْنَاء ……"]],
};
STUDENT.b[2][1] = "01898644312";
for (const side of ["a", "b"]) pic(`student-${side}`, `Die Karte von Student (${side === "a" ? "أ" : "ب"}): zehn Personen, bei einigen fehlen Telefonnummer oder Hausnummer (gepunktete Stellen); die fehlenden Angaben stehen auf der Karte des Partners.`, () => {
  const W = 1200, rowH = 178, top = 120;
  let b = `<rect width="${W}" height="${top + 5 * rowH + 36}" rx="26" fill="#eef4f8"/><rect x="30" y="24" width="${W - 60}" height="${top + 5 * rowH - 6}" rx="16" fill="#ffffff" stroke="#546e7a" stroke-width="3"/>`;
  b += `<rect x="30" y="24" width="${W - 60}" height="70" rx="16" fill="${side === "a" ? "#1f8a8a" : "#7d3c98"}"/>` + C.arText(W / 2, 74, 44, `طَالِب (${side === "a" ? "أ" : "ب"})`, { weight: "bold", fill: "#ffffff" });
  b += `<path d="M${W / 2} 94 V${top + 5 * rowH - 6 + 24}" stroke="#546e7a" stroke-width="3"/>`;
  STUDENT[side].forEach(([name, tel, addr], i) => {
    const col = i < 5 ? 0 : 1, row = i % 5;
    const xr = col === 0 ? W - 56 : W / 2 - 26, y = top + row * rowH;
    if (row) b += `<path d="M${col === 0 ? W / 2 + 4 : 30} ${y - 6} H${col === 0 ? W - 30 : W / 2 - 4}" stroke="#90a4ae" stroke-width="2"/>`;
    b += C.arText(xr, y + 40, 32, `${AR(i + 1)}) ${name}`, { anchor: "start", weight: "bold", fill: "#263238" });
    b += C.arText(xr, y + 90, 30, "ت: ", { anchor: "start", weight: "bold", fill: "#455a64" }) + (tel ? numText(xr - 54, y + 90, 32, AR(tel), { anchor: "end", fill: "#1a237e" }) : C.arText(xr - 54, y + 90, 30, DOTS + "……", { anchor: "start", fill: "#90a4ae" }));
    b += C.arText(xr, y + 140, 30, addr, { anchor: "start", fill: "#1a237e" });
  });
  return b;
}, [1200, 120 + 5 * 178 + 36]);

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
