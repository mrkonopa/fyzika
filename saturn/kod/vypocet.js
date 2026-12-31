// Čísla a vzorce hodiny o Saturnu. Zdroje jsou v zdroje.md, přepočítává je tests/saturn.cjs.
import { poloha } from '../../spolecne/kod/drahy.js';
export { NB, cislo, datum, DEN } from '../../spolecne/kod/cisla.js';

const rad = Math.PI / 180;
export const PRUMER = { saturn: 120536, zeme: 12756, jupiter: 142984, merkur: 4879, mesic: 3475, titan: 5150, enceladus: 504 }; // km, u Saturnu na rovníku
export const POLARNI = 108728, ZPLOSTENI = POLARNI / PRUMER.saturn, POLOMER = PRUMER.saturn / 2;

// ---------- prstence (km od středu planety) ----------
export const PRSTENCE = { c: [74658, 92000], b: [92000, 117580], mezera: [117580, 122170], a: [122170, 136775] };
export const SIRKA = 2 * PRSTENCE.a[1], TLOUSTKA = 0.01; // km
export const tloustkaModelu = (metru) => (metru * 1000 * TLOUSTKA) / SIRKA; // mm, když mají prstence průměr tolik metrů
export const PAPIR = 0.1, VLAS = 0.07; // mm
export const modelPro = (mm) => (mm / 1000 / TLOUSTKA) * SIRKA; // jak široký model (m) by měl prstence tak tlusté

// ---------- obíhání: v = √(GM / r) ----------
export const GM = 37931206; // km³/s²
export const rychlost = (r) => Math.sqrt(GM / r); // km/s
export const obeh = (r) => (2 * Math.PI * r) / rychlost(r) / 3600; // hodiny
export const KUSY = [{ id: 'vnitrni', r: 76000 }, { id: 'stred', r: 105000 }, { id: 'vnejsi', r: 136000 }];
export const OTOCKA = 10 + 33 / 60; // hodiny

// ---------- naklonění prstenců při pohledu ze Země: úhel mezi směrem k Zemi a rovinou prstenců ----------
export const POL = [40.589, 83.537], SKLON_EKLIPTIKY = 23.4393; // osa Saturnu: rektascenze a deklinace ve stupních
const [ra, de] = POL.map((x) => x * rad), e = SKLON_EKLIPTIKY * rad, x = Math.cos(de) * Math.cos(ra), y = Math.cos(de) * Math.sin(ra), z = Math.sin(de);
export const OSA = [x, y * Math.cos(e) + z * Math.sin(e), z * Math.cos(e) - y * Math.sin(e)]; // totéž v souřadnicích dráhy Země
export const naklon = (cas) => { const s = poloha('saturn', cas), k = poloha('zeme', cas).map((q, i) => q - s[i]); return Math.asin(k.reduce((a, q, i) => a + q * OSA[i], 0) / Math.hypot(...k)) / rad; };
export const ROK = 29.4; // pozemských let
export const casRoku = (r) => Date.UTC(Math.floor(r), 0, 1) + (r % 1) * 365.25 * 86400000;

// ---------- vrstvy (poloměry v km) ----------
export const VRSTVY = [
  { id: 'plyn', nazev: 'mraky a\u00a0plyn', r: 60268, r0: 59268, barva: 0xe0c88a, jiste: true, povrch: true },
  { id: 'kapalny', nazev: 'kapalný vodík', r: 59268, r0: 36200, barva: 0x6fa8dc, jiste: true },
  { id: 'jadro', nazev: 'rozmazané jádro', r: 36200, r0: 0, barva: 0xd9743a, jiste: false },
];

// ---------- plavání: ponořená část objemu = hustota tělesa : hustota vody ----------
export const HUSTOTA = { saturn: 0.69, led: 0.92, jupiter: 1.33, zeme: 5.51 }; // g/cm³, voda má 1
export const ponoreno = (ro) => Math.min(1, ro);
// jak hluboko je spodek koule o poloměru 1, když je pod hladinou část objemu f: h² (3 − h) / 4 = f
export const ponor = (f) => { let a = 0, b = 2; for (let i = 0; i < 50; i++) { const h = (a + b) / 2; if ((h * h * (3 - h)) / 4 < f) a = h; else b = h; } return (a + b) / 2; };

// ---------- šestiúhelník ----------
export const SEST = { sirka: 30000, strana: 14500, vitr: [320, 500], sirkaPolu: 77 }; // km, km/h, stupně

// ---------- Titan: skupenství metanu a vody ----------
export const METAN = { taje: -182.5, vre: -161.5 }, TITAN = -179;
export const metan = (t) => (t < METAN.taje ? 'pevný' : t < METAN.vre ? 'kapalný' : 'plyn');

// ---------- Enceladus ----------
export const GEJZIR = { litru: 300, bazen: 2500 }; // litrů za sekundu; olympijský bazén v m³
export const napusteno = (hodin) => Math.min(1, (GEJZIR.litru * hodin * 3600) / 1000 / GEJZIR.bazen);

// ---------- saturnské roky ----------
export const letText = (n) => `${n}\u00a0${n === 1 ? 'rok' : n > 1 && n < 5 ? 'roky' : 'let'}`;
export const saturnskych = (let_) => let_ / ROK;

// ---------- snímek Země od Saturnu 19. 7. 2013 ----------
export const FOTO = { cas: Date.UTC(2013, 6, 19, 21), km: 1.44e9 };
export const minutSvetla = (km) => km / 299792.458 / 60;
