// Čísla a výpočty hodiny Uran. Zdroje jsou v uran/zdroje.md.
import { poloha } from '../../spolecne/kod/drahy.js';
export { NB, cislo } from '../../spolecne/kod/cisla.js';

export const PRUMER = { uran: 51118, zeme: 12756, miranda: 472, ariel: 1158, umbriel: 1169, titania: 1578, oberon: 1523 }; // km, u Uranu na rovníku
export const POLOMER = PRUMER.uran / 2, ZPLOSTENI = 24973 / 25559;
export const SKLON = { zeme: 23.4, uran: 98 }, OTOCKA = 17.2; // stupně, hodiny

// ---------- metan pohlcuje hlavně červenou (síla je zjednodušená, pořadí barev odpovídá skutečnosti) ----------
export const BARVY = [{ id: 'cervena', n: 'červená', b: '#e8402a', k: 2.2 }, { id: 'oranzova', n: 'oranžová', b: '#f58b1f', k: 1.1 }, { id: 'zluta', n: 'žlutá', b: '#f7cf2d', k: 0.45 }, { id: 'zelena', n: 'zelená', b: '#3fae5a', k: 0.12 }, { id: 'modra', n: 'modrá', b: '#2f7fd4', k: 0.04 }, { id: 'fialova', n: 'fialová', b: '#7a55c7', k: 0.03 }];
export const projde = (k, metan) => Math.exp(-k * metan); // metan 0 až 1
export const URAN_RGB = [190, 229, 232]; // barva ze snímku sondy Voyager 2
export const vysledna = (metan) => `rgb(${URAN_RGB.map((c) => Math.round(255 + (c - 255) * metan)).join(' ')})`;

// ---------- roční období: jak vysoko stojí Slunce nad severním pólem ----------
export const POL = [257.311, -15.175], SKLON_EKLIPTIKY = 23.4393; // osa Uranu: rektascenze a deklinace ve stupních
const rad = Math.PI / 180, [a, d, e] = [POL[0] * rad, POL[1] * rad, SKLON_EKLIPTIKY * rad], [x, y, z] = [Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)];
export const OSA = [x, y * Math.cos(e) + z * Math.sin(e), z * Math.cos(e) - y * Math.sin(e)]; // totéž v souřadnicích dráhy Země
export const misto = (cas) => poloha('uran', cas);
export const vyskaSlunce = (cas) => { const p = misto(cas); return Math.asin(-p.reduce((s, q, i) => s + q * OSA[i], 0) / Math.hypot(...p)) / rad; };
export const casRoku = (r) => Date.UTC(Math.floor(r), 0, 1) + (r % 1) * 365.25 * 86400000;
// za kolik let Slunce nad pólem vyjde nebo zapadne
export const doZmeny = (r) => { const s = Math.sign(vyskaSlunce(casRoku(r))); let k = 0; while (Math.sign(vyskaSlunce(casRoku(r + k))) === s && k < 50) k += 0.1; return k; };
export const ROKY = [1986, 2007.95, 2030.3, 2050.1]; // slunovraty a rovnodennosti

// ---------- vrstvy, poloměry v km ----------
export const VRSTVY = [
  { id: 'plyn', nazev: 'mraky a\u00a0plyn', r: POLOMER, r0: 0.8 * POLOMER, barva: 0xa9dde2, povrch: true, jiste: true },
  { id: 'plast', nazev: 'horký „led“', r: 0.8 * POLOMER, r0: 0.2 * POLOMER, barva: 0x3f8fc9, jiste: false },
  { id: 'jadro', nazev: 'kamenné jádro', r: 0.2 * POLOMER, r0: 0, barva: 0x9a6a45, jiste: false },
];

// ---------- teplo ----------
export const TEPLO = { uran: 1.13, neptun: 2.6 }, dilku = (k) => Math.round(TEPLO[k] * 10); // kolikrát víc tepla vydá, než dostane od Slunce

// ---------- hvězda za prstenci ----------
export const PRSTENCE = [['6', 41837], ['5', 42234], ['4', 42570], ['alfa', 44718], ['beta', 45661], ['eta', 47176], ['gama', 47627], ['delta', 48300], ['epsilon', 51149]].map(([id, r]) => ({ id, r }));
export const PET = ['alfa', 'beta', 'gama', 'delta', 'epsilon'], TETIVA = 9000, SIRKA = 190; // km; hvězda mine střed o 9 000 km, prstence jsou v grafu rozšířené, aby byly vidět
export const jas = (km) => { const r = Math.hypot(km, TETIVA); if (r < POLOMER) return 0; return PRSTENCE.some((p) => PET.includes(p.id) && Math.abs(r - p.r) < SIRKA) ? 0.35 : 1; };
export const poklesy = (km, od = -56000) => { let n = 0, m = false; for (let q = od; q <= km; q += 40) { const j = jas(q), t = j > 0 && j < 1; if (t && !m) n++; m = t; } return n; };

// ---------- útes na Mirandě ----------
export const G = 0.074; // m/s², tíhové zrychlení na Mirandě
export const doba = (km) => Math.sqrt((2 * km * 1000) / G), narazi = (km) => Math.sqrt(2 * G * km * 1000) * 3.6, vyskaPoCase = (km, s) => Math.max(0, km - (G * s * s) / 2000);

// ---------- oběhy od objevu ----------
export const ROK = 84, OBJEV = 1781, obehu = (r) => (r - OBJEV) / ROK;
