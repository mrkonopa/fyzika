// Čísla a výpočty hodiny Slunce. Zdroje jsou v slunce/zdroje.md.
import { AU } from '../../spolecne/kod/drahy.js';
export { NB, cislo } from '../../spolecne/kod/cisla.js';

export const PRUMER = { slunce: 1391400, jupiter: 142984, zeme: 12756 }; // km
export const POLOMER = PRUMER.slunce / 2, KM_AU = AU * 1e6, RYCHLOST = 299792.458, PODIL = 0.998; // km, km/s; díl hmotnosti celé soustavy
export const letSvetla = (km) => km / RYCHLOST; // sekundy

// ---------- obrázek Slunce za malou dírkou: podobné trojúhelníky ----------
export const obrazek = (metru) => (metru * 1000 * PRUMER.slunce) / KM_AU; // mm

// ---------- Slunce jako fotbalový míč ----------
export const MIC = 0.22, HVEZDA = 4.2465 * 9.4607e12; // průměr míče v m; nejbližší hvězda v km
export const TELESA = [ // vzdálenost od Slunce v AU, průměr v km
  { id: 'merkur', n: 'Merkur', au: 0.387, km: 4879 }, { id: 'venuse', n: 'Venuše', au: 0.723, km: 12104 }, { id: 'zeme', n: 'Země', au: 1, km: 12756 }, { id: 'mars', n: 'Mars', au: 1.524, km: 6792 },
  { id: 'jupiter', n: 'Jupiter', au: 5.203, km: 142984 }, { id: 'saturn', n: 'Saturn', au: 9.54, km: 120536 }, { id: 'uran', n: 'Uran', au: 19.19, km: 51118 }, { id: 'neptun', n: 'Neptun', au: 30.07, km: 49528 },
];
export const doMice = (km) => (km * MIC) / PRUMER.slunce; // skutečné km → metry v modelu

// ---------- fúze: o kolik Slunce každou sekundu zhubne (E = m · c²) ----------
export const VYKON = 3.828e26, zhubne = VYKON / (RYCHLOST * 1000) ** 2 / 1000; // W, tuny za sekundu

// ---------- cesta energie ven ----------
export const LET = 170000; // roky
// náhodné bloudění od středu k 0,7 poloměru: pokaždé stejné, kroky jsou mnohem delší než ve skutečnosti
export const CESTA = (() => {
  let s = 11; const nahoda = () => (s = (s * 16807) % 2147483647) / 2147483647, b = [[0, 0]], k = 0.034;
  for (let i = 0; i < 4000; i++) { const [x, y] = b.at(-1), u = nahoda() * 2 * Math.PI, d = [x + k * Math.cos(u), y + k * Math.sin(u)]; b.push(d); if (Math.hypot(...d) > 0.7) break; }
  return b;
})();

// ---------- vrstvy, poloměry v km; fotosféra je nakreslená tlustší, doopravdy má jen pár set km ----------
export const VRSTVY = [
  { id: 'fotosfera', nazev: 'fotosféra', r: POLOMER, r0: 0.975 * POLOMER, barva: 0xffc23d, povrch: true, jiste: true },
  { id: 'konvektivni', nazev: 'konvektivní vrstva', r: 0.975 * POLOMER, r0: 0.7 * POLOMER, barva: 0xf28a1e, jiste: true, dole: true },
  { id: 'zariva', nazev: 'vrstva v\u00a0zářivé rovnováze', r: 0.7 * POLOMER, r0: 0.25 * POLOMER, barva: 0xe0561c, jiste: true },
  { id: 'jadro', nazev: 'jádro', r: 0.25 * POLOMER, r0: 0, barva: 0xfff0b0, jiste: true },
];

// ---------- skvrna: jak svítí proti okolí (zářivý výkon roste se čtvrtou mocninou teploty) ----------
export const TEPLOTA = { povrch: 5500, skvrna: 3600 }, svit = ((TEPLOTA.skvrna + 273) / (TEPLOTA.povrch + 273)) ** 4;

// ---------- roční průměr čísla slunečních skvrn 1950 až 2026 (z měsíčních čísel NOAA; rok 2026 jen do listopadu) ----------
export const OD_ROKU = 1950, SKVRNY = [118.9, 98.4, 44.9, 20.1, 6.6, 54.1, 200.7, 268.8, 261.4, 224.8, 159, 76.4, 53.6, 40, 15.1, 21.9, 66.6, 132.7, 150, 149.4, 148.2, 94.4, 97.7, 54.3, 49.1, 22.4, 18.3, 39.3, 131.2, 219.9, 219, 198.8, 162.9, 90.8, 60.7, 20.5, 14.8, 33.7, 122.7, 211.2, 191.4, 203.4, 133.3, 76.4, 44.9, 25.2, 11.5, 28.9, 88, 136.2, 173.8, 170.3, 163.6, 99, 65.3, 45.7, 24.6, 12.6, 4.1, 4.8, 24.9, 80.8, 84.4, 93.7, 113.6, 69.8, 39.8, 21.8, 7, 3.6, 8.8, 29.5, 83, 125.3, 154.5, 123.4, 80];
export const DO_ROKU = OD_ROKU + SKVRNY.length - 1, skvrn = (rok) => SKVRNY[Math.round(rok) - OD_ROKU];

// ---------- otáčení: rovník 25 dní, póly 36 dní; tvar přechodu mezi nimi podle Snodgrasse a Ulricha ----------
export const OTOCKA = { rovnik: 25, pol: 36 };
export const stupnuZaDen = (sirka) => { const s = Math.sin((sirka * Math.PI) / 180) ** 2, a = 360 / OTOCKA.rovnik, b = 360 / OTOCKA.pol; return a - ((a - b) * (2.396 * s + 1.787 * s * s)) / (2.396 + 1.787); };
export const dniNaOtocku = (sirka) => 360 / stupnuZaDen(sirka);

// ---------- výron z 31. 8. 2012: na výřezu 1120 × 896 má Slunce poloměr 860,6 bodu ----------
export const BOD_KM = POLOMER / (768.4 * 1.12), ZEME_BODU = PRUMER.zeme / BOD_KM, VYRON = [[22, 640], [120, 622], [250, 566], [380, 508], [500, 432], [610, 362], [716, 300]];
export const delkaVyronu = VYRON.slice(1).reduce((s, b, i) => s + Math.hypot(b[0] - VYRON[i][0], b[1] - VYRON[i][1]), 0) * BOD_KM; // km

// ---------- závod k Zemi, hodiny ----------
export const ZAVOD = [{ id: 'svetlo', n: 'světlo', hodin: letSvetla(KM_AU) / 3600 }, { id: 'vyron', n: 'výron v\u00a0roce 1859', hodin: 17.6 }, { id: 'vitr', n: 'sluneční vítr', hodin: KM_AU / 400 / 3600 }];

// ---------- barva Slunce: kolik které barvy projde vzduchem ----------
const VLNY = [0.61, 0.55, 0.465]; // červená, zelená, modrá v mikrometrech
export const vzduchu = (vyska) => 1 / (Math.sin((vyska * Math.PI) / 180) + 0.50572 * (vyska + 6.07995) ** -1.6364); // kolikrát víc vzduchu než přímo nad hlavou (Kasten a Young)
export const projde = (vyska) => VLNY.map((v) => Math.exp(-(0.008735 * v ** -4.08 + 0.03 * v ** -1.3) * (vyska === null ? 0 : vzduchu(vyska))));
export const barvaSlunce = (vyska) => { const p = projde(vyska), m = Math.max(...p); return p.map((x) => Math.round(255 * (x / m) ** (1 / 2.2))); };

// ---------- život Slunce: poloměr proti dnešku za t miliard let ----------
const ZIVOT = [[0, 1], [5, 1.5], [6.6, 2.6], [7.3, 14], [7.6, 256]];
export const OBR = 7.6, KONEC = 8, TRPASLIK = 0.0092;
export const polomer = (t) => { if (t > OBR) return t >= OBR + 0.12 ? TRPASLIK : 256 * (TRPASLIK / 256) ** ((t - OBR) / 0.12); const i = Math.max(1, ZIVOT.findIndex(([x]) => x >= t)), [a, r] = ZIVOT[i - 1], [b, q] = ZIVOT[i]; return r * (q / r) ** ((t - a) / (b - a)); };
export const DRAHY = [['Merkur', 0.387], ['Venuše', 0.723], ['Země', 1]].map(([n, a]) => ({ n, r: (a * KM_AU) / POLOMER })); // v dnešních poloměrech Slunce
