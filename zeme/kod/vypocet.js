// Čísla a vzorce hodiny o Zemi. Zdroje jsou v zdroje.md, přepočítává je tests/zeme.cjs.
import { slunce, denSvetla, vyskaSlunce, SKLON } from '../../spolecne/kod/nebe.js';
import { AU } from '../../spolecne/kod/drahy.js';
import { DEN } from '../../spolecne/kod/cisla.js';
export { NB, cislo, DEN } from '../../spolecne/kod/cisla.js';
export { slunce, denSvetla, vyskaSlunce, SKLON };

export const PRUMER = { zeme: 12756, venuse: 12104, mars: 6792, merkur: 4879 }; // km
export const TADY = { sirka: 50, delka: 15 }; // střed Česka, zaokrouhleně

// ---------- vrstvy (poloměry v km) ----------
export const POLOMER = 6371;
export const VRSTVY = [
  { id: 'kura', nazev: 'kůra', r: 6371, r0: 6336, barva: 0x8a6a4a, jiste: true, povrch: true },
  { id: 'plast', nazev: 'plášť', r: 6336, r0: 3481, barva: 0xc8502c, jiste: true },
  { id: 'vnejsi', nazev: 'vnější jádro', r: 3481, r0: 1221, barva: 0xf0932b, jiste: true },
  { id: 'vnitrni', nazev: 'vnitřní jádro', r: 1221, r0: 0, barva: 0xffdf6b, jiste: true },
];

// ---------- oceány: kolik procent povrchu je pod vodou, když hladina klesne o 0, 500, 1 000 … m (vlastní výpočet z výškové mapy) ----------
// a u hladiny podrobněji: o 100, 200 a 300 m
const KRAJ = [[0, 70.6], [100, 67], [200, 65.7], [300, 65.1], [500, 64.1]];
export const VODA = [70.6, 64.1, 62.7, 61.3, 59.5, 57.2, 53.4, 46.9, 37.4, 26, 14.8, 5, 0.7, 0.2, 0.1, 0, 0, 0, 0, 0, 0, 0, 0];
export const zalito = (pokles) => { if (pokles < 500) { const j = KRAJ.findIndex((r) => r[0] > pokles), [a, p] = KRAJ[j - 1], [b, q] = KRAJ[j]; return p + ((q - p) * (pokles - a)) / (b - a); } const i = Math.min(21, Math.floor(pokles / 500)), x = pokles / 500 - i; return VODA[i] + (VODA[i + 1] - VODA[i]) * x; };
export const NEJ = { prikop: 10935, everest: 8849, prumer: 3700 }; // m

// ---------- čas: letní čas platí od poslední neděle v březnu do poslední neděle v říjnu, mění se v 1:00 světového času ----------
const posledniNedele = (rok, m) => { const d = new Date(Date.UTC(rok, m + 1, 0, 1)); return d.getTime() - d.getUTCDay() * DEN; };
export const posunCasu = (cas) => { const r = new Date(cas).getUTCFullYear(); return cas >= posledniNedele(r, 2) && cas < posledniNedele(r, 9) ? 2 : 1; };
// den v roce (0 = 1. ledna) a hodina na našich hodinkách → čas; a zpátky
export function kdy(rok, den, hodina) { const t = Date.UTC(rok, 0, 1 + den) + hodina * 3600000; return t - posunCasu(t - 3600000) * 3600000; }
export function nahodinky(cas) { const t = cas + posunCasu(cas) * 3600000, d = new Date(t), rok = d.getUTCFullYear(); return { rok, den: Math.floor((t - Date.UTC(rok, 0, 1)) / DEN), hodina: ((t % DEN) + DEN) % DEN / 3600000 }; }
export const denVRoce = (rok, mesic, den) => Math.round((Date.UTC(rok, mesic - 1, den) - Date.UTC(rok, 0, 1)) / DEN);
const MESICE = ['ledna', 'února', 'března', 'dubna', 'května', 'června', 'července', 'srpna', 'září', 'října', 'listopadu', 'prosince'];
export const datumDne = (rok, den) => { const d = new Date(Date.UTC(rok, 0, 1 + den)); return `${d.getUTCDate()}.\u00a0${MESICE[d.getUTCMonth()]}`; };
export const hodiny = (h) => { const m = Math.round(h * 60) % 1440; return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
export const doba = (h) => { const m = Math.round(h * 60); return `${Math.floor(m / 60)}\u00a0h ${m % 60}\u00a0min`; };
export const odSlunce = (cas) => slunce(cas).vzdalenost * AU; // miliony km
// na kolikrát větší plochu se rozprostře stejný svazek paprsků, když Slunce stojí takhle vysoko
export const rozprostre = (vyska) => 1 / Math.sin((vyska * Math.PI) / 180);

// ---------- rychlost otáčení ----------
export const OBVOD = 40000; // km na rovníku
export const obvod = (sirka) => OBVOD * Math.cos((sirka * Math.PI) / 180);
export const rychlost = (sirka) => obvod(sirka) / 24; // km/h
export const LETADLO = 900; // km/h
export const KOLEM_SLUNCE = 30; // km/s

// ---------- vzduch: výška v km, teplota ve °C, tlak v hPa (Standardní atmosféra USA 1976) ----------
export const OVZDUSI = [[0, 15, 1013], [5, -17.5, 540.5], [10, -49.9, 265], [11, -56.4, 227], [15, -56.5, 121.1], [20, -56.5, 55.29], [25, -51.6, 25.49], [32, -44.7, 8.891], [35, -36.6, 5.746], [40, -22.8, 2.871], [47.4, -2.5, 1.102], [51.4, -2.5, 0.6704], [55, -12.4, 0.4253], [60, -26.1, 0.2196], [65, -39.9, 0.1093], [71.8, -58.5, 0.03958], [75, -64.8, 0.02388], [80, -74.5, 0.01052], [86, -86.3, 0.003734], [90, -86.3, 0.001836], [100, -78.1, 0.0003201]];
export function vzduch(h) { const i = Math.min(OVZDUSI.length - 2, OVZDUSI.findLastIndex((r) => r[0] <= h)), [a, t, p] = OVZDUSI[i], [b, u, q] = OVZDUSI[i + 1], x = (h - a) / (b - a); return { teplota: t + (u - t) * x, tlak: p * (q / p) ** x }; }
export const OZON = [15, 35], POCASI = 12, HRANICE = 100; // km

// ---------- stáří Země na jednom dni ----------
export const STARI = 4540; // milionů let
export const DEJINY = [
  { id: 'zivot', pred: 3500, nazev: 'první život' }, { id: 'kyslik', pred: 2400, nazev: 'kyslík ve vzduchu' }, { id: 'dino', pred: 230, nazev: 'první dinosauři' }, { id: 'konec', pred: 66, nazev: 'konec dinosaurů' }, { id: 'lide', pred: 0.3, nazev: 'lidé' },
];
export const naHodinach = (pred) => 24 * (1 - pred / STARI); // hodina dne
export const predLety = (hodina) => STARI * (1 - hodina / 24);
export const cas3 = (h) => { const s = Math.round(h * 3600), z = (x) => String(x).padStart(2, '0'); return `${Math.floor(s / 3600)}:${z(Math.floor(s / 60) % 60)}:${z(s % 60)}`; };
