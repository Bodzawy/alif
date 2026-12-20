// Lesson 12 «مَا الْيَوْمُ؟» (book pp. 196–203): the calendar, the ticket, the diary, the station.
// node scripts/pictures/l12.cjs [name-filter]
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
const pic = (name, alt, draw, size, view) => PICS.push({ name, alt, draw, size: size || [1000, 760], view });
const AR = (s) => String(s).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
const DAYS_AR = ["الْأَحَد", "الِاثْنَيْن", "الثُّلَاثَاء", "الْأَرْبِعَاء", "الْخَمِيس", "الْجُمْعَة", "السَّبْت"];

// ── the month: March 2026 starts on a Sunday and has 31 days (so the 24th is a Tuesday) ────────
const SPELLED = { 20: "عِشْرُون", 21: "وَاحِد وَعِشْرُون", 22: "اثْنَان وَعِشْرُون", 30: "ثَلَاثُون", 31: "وَاحِد وَثَلَاثُون" };
pic("calendar", "Der Kalender eines Monats (31 Tage, der 1. ist ein Sonntag): oben die Wochentage von Sonntag bis Samstag, jede Zeile eine Woche; der 24. ist umrahmt, unter einigen Daten (20, 21, 22, 30, 31) steht das Zahlwort. Beschriftet: Tag, Woche, Monat, Jahr.", () => {
  let b = `<rect width="1000" height="860" rx="26" fill="#eef4f8"/>`;
  b += `<rect x="40" y="30" width="920" height="84" rx="18" fill="#1f8a8a"/>` + C.arText(920, 88, 44, "شَهْر مَارِس · سَنَة ٢٠٢٦", { anchor: "start", weight: "bold", fill: "#ffffff" });
  b += `<rect x="60" y="60" width="270" height="40" rx="20" fill="#ffffff" opacity=".18"/>` + C.arText(195, 90, 24, "يَوْم الثُّلَاثَاء ٢٤", { weight: "bold", fill: "#ffffff" });
  const X0 = 80, CW = 124, Y0 = 150, RH = 118;
  b += `<rect x="${X0 - 10}" y="${Y0 - 10}" width="${CW * 7 + 20}" height="${RH * 5 + 66}" rx="14" fill="#ffffff" stroke="#9fb8cc" stroke-width="3"/>`;
  DAYS_AR.forEach((d, i) => { const x = X0 + (6 - i) * CW; b += `<rect x="${x}" y="${Y0}" width="${CW}" height="52" fill="${i === 5 ? "#fde8d0" : "#e3eef5"}" stroke="#9fb8cc" stroke-width="2"/>` + C.arText(x + CW / 2, Y0 + 36, 24, d, { weight: "bold", fill: "#2f2a26" }); });
  for (let n = 1; n <= 31; n++) {
    const i = n - 1, col = i % 7, row = Math.floor(i / 7);
    const x = X0 + (6 - col) * CW, y = Y0 + 52 + row * RH;
    const sel = n === 24;
    b += `<rect x="${x}" y="${y}" width="${CW}" height="${RH}" fill="${sel ? "#fff3c4" : col === 5 ? "#fff8ef" : "#ffffff"}" stroke="#9fb8cc" stroke-width="2"/>`;
    if (sel) b += `<rect x="${x + 6}" y="${y + 6}" width="${CW - 12}" height="${RH - 12}" rx="8" fill="none" stroke="#e53935" stroke-width="5"/>`;
    b += numText(x + CW - 18, y + 46, 38, AR(n), { anchor: "end", fill: sel ? "#c62828" : "#263238" });
    if (SPELLED[n]) b += C.arText(x + CW / 2, y + 92, n === 21 || n === 22 || n === 31 ? 17 : 22, SPELLED[n], { fill: "#546e7a" });
  }
  // the labels: day, week, month, year
  b += `<g transform="translate(20 ${Y0 + 52 + RH * 1.5})"><rect x="-6" y="-16" width="52" height="30" rx="8" fill="#e53935"/><text x="20" y="6" font-family="${C.AR_FONT}" font-size="20" font-weight="bold" fill="#ffffff" text-anchor="middle">أُسْبُوع</text></g>`;
  return b;
}, [1000, 860]);

// ── the train ticket Alexandria → Cairo ─────────────────────────────────────
pic("ticket-b", "Eine Zugfahrkarte der ägyptischen Eisenbahn: von Alexandria nach Kairo, Zug 926, Wagen 6, Sitz 55, 19:00 Uhr, erste Klasse klimatisiert, Preis 46 Pfund, Ausgabedatum 6.9.2008, Seriennummer 1398456113.", () => {
  let b = `<rect width="1000" height="640" rx="26" fill="#e7ebee"/>`;
  b += `<rect x="40" y="30" width="920" height="580" rx="20" fill="#fdfaf0" stroke="#8a9a8a" stroke-width="4"/>`;
  b += `<rect x="40" y="30" width="920" height="90" rx="20" fill="#2e5e4a"/>` + C.arText(920, 92, 46, "سِكَكُ حَدِيدِ مِصْر", { anchor: "start", weight: "bold", fill: "#ffffff" }) + `<g transform="translate(130 76)"><circle r="34" fill="#ffffff" opacity=".9"/><text x="0" y="8" font-family="Georgia, serif" font-size="20" font-weight="bold" fill="#2e5e4a" text-anchor="middle">ENR</text></g>`;
  const cell = (x, y, w, h, small, val, latin) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#ffffff" stroke="#9aa89a" stroke-width="2"/>` + C.arText(x + w - 10, y + 24, 17, small, { anchor: "start", fill: "#5f6f5f" }) + (latin ? `<text x="${x + 10}" y="${y + 24}" font-family="Georgia, serif" font-size="14" fill="#5f6f5f">${latin}</text>` : "") + val;
  b += cell(560, 140, 380, 76, "مُسَلْسَل التَّذْكِرَة", numText(750, 200, 36, AR("1398456113"), { fill: "#1a237e" }));
  b += cell(60, 140, 480, 76, "تَارِيخ الْإِصْدَار", numText(300, 200, 36, AR("6/9/2008"), { fill: "#1a237e" }));
  b += cell(560, 230, 380, 84, "الدَّرَجَة", C.arText(750, 296, 36, "أُولَى مُكَيَّفَة", { weight: "bold", fill: "#1a237e" }));
  b += cell(60, 230, 480, 84, "السِّعْر", `<text x="360" y="298" font-family="Georgia, serif" font-size="22" fill="#5f6f5f" text-anchor="middle">PRICE</text>` + numText(250, 298, 42, AR("46.00"), { fill: "#c62828" }) + C.arText(120, 298, 30, "جُنَيْه", { weight: "bold", fill: "#c62828" }) + `<text x="480" y="300" font-family="Georgia, serif" font-size="20" fill="#5f6f5f" text-anchor="end">L.E.</text>`);
  b += cell(60, 330, 880, 92, "مِن · إِلَى", C.arText(900, 402, 34, "مِنْ  الْإِسْكَنْدَرِيَّة", { anchor: "start", weight: "bold", fill: "#1a237e" }) + C.arText(480, 402, 34, "إِلَى  الْقَاهِرَة", { anchor: "start", weight: "bold", fill: "#1a237e" }));
  const small = [["رَقْم الْقِطَار", "٩٢٦", 800], ["رَقْم الْعَرَبَة", "٦", 600], ["رَقْم الْمَقْعَد", "٥٥", 400], ["وَقْت الْقِيَام", "١٩,٠٠", 200]];
  small.forEach(([l, v], i) => { const x = 740 - i * 220; b += `<rect x="${x}" y="438" width="200" height="104" rx="8" fill="#ffffff" stroke="#9aa89a" stroke-width="2"/>` + C.arText(x + 190, 466, 18, l, { anchor: "start", fill: "#5f6f5f" }) + numText(x + 100, 522, 44, v, { fill: "#1a237e" }); });
  b += `<text x="500" y="566" font-family="Georgia, serif" font-size="20" fill="#6a7a6a" text-anchor="middle" letter-spacing="2">WWW.EGYPTRAIL.GOV.EG</text>`;
  b += `<g transform="translate(500 600)">${Array.from({ length: 46 }, (_, i) => `<rect x="${-230 + i * 10}" y="-12" width="${i % 3 ? 4 : 7}" height="16" fill="#263238"/>`).join("")}</g>`;
  return b;
}, [1000, 640]);

// ── the diary of Mr Majid Ziyad (student A's page: his own appointments; the gaps are student B's) ─
const DIARY_A = { 2: ["دَرْس إِنْجْلِيزِي", "٧ مَسَاءً"], 3: ["الْبَنْك", "٩,٣٠ صَبَاحًا"], 6: ["النَّادِي", "٦ مَسَاءً"], 17: ["الْمَسْرَح", "٦ مَسَاءً"], 22: ["النَّادِي", "٦ مَسَاءً"], 23: ["الْإِسْكَنْدَرِيَّة", "٩,٣٠ صَبَاحًا"], 26: ["مَكْتَب الْمُحَامِي", "٤ مَسَاءً"], 28: ["الْبَنْك", "١٢,٣٠ ظُهْرًا"] };
pic("diary-a", "Die Terminseite von Student (أ): „Agenda von Herrn Majid Ziyad“, ein Monat mit 31 Tagen; einige Tage tragen schon einen Termin (Englischkurs, Bank, Klub, Theater, Alexandria, Anwaltsbüro), die übrigen Felder sind leer.", () => {
  let b = `<rect width="1200" height="860" rx="26" fill="#eef2f6"/><rect x="30" y="24" width="1140" height="812" rx="14" fill="#fffef8" stroke="#8a97a3" stroke-width="3"/>`;
  b += `<rect x="30" y="24" width="1140" height="80" rx="14" fill="#7a4e2d"/>` + C.arText(1130, 78, 44, "أَجِنْدَة السَّيِّد مَاجِد زِيَاد", { anchor: "start", weight: "bold", fill: "#ffffff" }) + `<rect x="50" y="42" width="180" height="44" rx="22" fill="#ffffff" opacity=".2"/>` + C.arText(140, 74, 26, "طَالِب (أ)", { weight: "bold", fill: "#ffffff" });
  const X0 = 52, CW = 140, Y0 = 130, RH = 118;
  DAYS_AR.forEach((d, i) => { const x = X0 + (6 - i) * CW + 40; b += `<rect x="${x}" y="${Y0}" width="${CW}" height="46" fill="#efe3d3" stroke="#8a97a3" stroke-width="2"/>` + C.arText(x + CW / 2, Y0 + 32, 24, d, { weight: "bold", fill: "#3e2f1c" }); });
  for (let n = 1; n <= 31; n++) {
    const i = n - 1, col = i % 7, row = Math.floor(i / 7);
    const x = X0 + (6 - col) * CW + 40, y = Y0 + 46 + row * RH;
    b += `<rect x="${x}" y="${y}" width="${CW}" height="${RH}" fill="#ffffff" stroke="#8a97a3" stroke-width="2"/>` + numText(x + CW - 14, y + 30, 26, AR(n), { anchor: "end", fill: "#7a4e2d" });
    const e = DIARY_A[n];
    if (e) b += C.arText(x + CW / 2, y + 68, 22, e[0], { weight: "bold", fill: "#1a237e" }) + C.arText(x + CW / 2, y + 98, 19, e[1], { fill: "#37474f" });
  }
  return b;
}, [1200, 860]);

// ── the station ───────────────────────────────────────────────────────────────
pic("station-scene", "Am Bahnhof: Herr Raif mit Brille steht am Schalter und fragt Fräulein Muna, wann der Zug fährt; hinter ihr die Abfahrtstafel und eine Bahnhofsuhr.", () => {
  let b = T.room(1200, 640, { wall: "#e9eef0", floorY: 480, floor: "plain", floorColor: "#c4ccd2" });
  b += `<rect x="60" y="60" width="520" height="150" rx="10" fill="#1f2d3a"/>` + C.arText(320, 112, 36, "مَوَاعِيدُ الْقِطَارَات", { weight: "bold", fill: "#ffd54f" });
  [["الْقَاهِرَة", "٧,٠٠", 150], ["الْإِسْكَنْدَرِيَّة", "٩,٠٠", 190]].forEach(([c, t, y]) => { b += C.arText(540, y, 26, c, { anchor: "start", fill: "#ffffff" }) + numText(120, y, 26, t, { anchor: "start", fill: "#90caf9" }); });
  b += T.wallClock(800, 120, 56, 7, 0) + `<rect x="640" y="48" width="320" height="0" fill="none"/>`;
  b += `<rect x="760" y="230" width="380" height="14" fill="#8d6e63"/><rect x="760" y="230" width="380" height="250" fill="#b8c7d0"/><rect x="780" y="250" width="340" height="150" fill="${C.vgrad("#cfe7f2", "#e8f6fc")}"/>`;
  b += person({ kind: "woman", skin: "light", hair: WOMEN_HAIR.curly("#3b2417"), pose: "stand", x: 950, y: 520, s: 1.35, top: { kind: "blouse", color: "#c0392b" }, look: -1, eyes: "happy", mouth: "open", armL: [[-15.6, -40], [-30, -30], [-26, -22]] });
  b += `<rect x="740" y="400" width="420" height="30" rx="8" fill="#6d7f8b"/><rect x="752" y="430" width="396" height="210" fill="#546670"/><rect x="900" y="372" width="120" height="30" rx="5" fill="#fdfefe"/>`;
  b += person({ skin: "light", hair: "short", hairColor: "#5a3a22", glasses: true, pose: "stand", x: 460, y: 630, s: 1.6, top: { kind: "sweater", color: "#7f8c8d" }, legs: { kind: "trousers", color: "#34495e" }, shoes: "formal", look: 1, eyes: "open", mouth: "open",
    armR: [[17, -40], [30, -30], [50, -20]], armL: [[-17, -40], [-24, -18], [-20, 2]] });
  b += `<g transform="translate(330 626)"><rect x="-30" y="-56" width="60" height="56" rx="8" fill="#6d4c41"/><path d="M-12 -56 q12 -22 24 0" stroke="#3e2723" stroke-width="5" fill="none"/></g>`;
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
module.exports = { PICS, DIR, ALT };
