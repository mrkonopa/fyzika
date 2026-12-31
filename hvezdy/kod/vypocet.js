// Hvězdy: jediný zdroj čísel pro modely, kresby i výklad. Odkud jsou, píše zdroje.md.
export { cislo } from '../../spolecne/kod/cisla.js';

// t = teplota povrchu ve °C, r = poloměr v poloměrech Slunce, ly = vzdálenost ve světelných rocích
export const HVEZDY = {
  proxima: { jm: 'Proxima Centauri', t: 2700, r: 0.15, ly: 4.2 }, slunce: { jm: 'Slunce', t: 5500, r: 1 }, sirius: { jm: 'Sirius', t: 9700, r: 1.7, ly: 8.6 },
  vega: { jm: 'Vega', t: 9300, r: 2.7, ly: 25 }, arktur: { jm: 'Arktur', t: 4000, r: 25, ly: 37 }, polarka: { jm: 'Polárka', t: 5700, r: 46, ly: 448 },
  rigel: { jm: 'Rigel', t: 11800, r: 74, ly: 860 }, betelgeuze: { jm: 'Betelgeuze', t: 3200, r: 700 }, bellatrix: { jm: 'Bellatrix', t: 21500 },
};
export const ODKAZ = ['betelgeuze', 'arktur', 'slunce', 'sirius', 'rigel', 'bellatrix']; // kterou hvězdu posuvník teploty připomene
export const RADA = ['proxima', 'slunce', 'sirius', 'arktur', 'rigel', 'betelgeuze']; // od nejmenší po největší
export const DRAHY = { zeme: 215, mars: 328, jupiter: 1118 }; // poloměry drah planet v poloměrech Slunce (149,6; 227,9 a 778,5 mil. km / 695 700 km)

// ---------- barva podle teploty ----------
export const slovo = (t) => (t >= 20000 ? 'modrá' : t > 9727 ? 'modrobílá' : t >= 7000 ? 'bílá' : t > 5700 ? 'žlutobílá' : t >= 5000 ? 'žlutá' : t >= 3600 ? 'oranžová' : 'červená');
export const nejbliz = (t) => ODKAZ.find((k) => Math.abs(Math.log(t / HVEZDY[k].t)) < 0.06) || null;
// barvy zesílené tak, jak je kreslí atlasy hvězd; skutečné jsou bledší
const PALETA = [[2500, 255, 62, 32], [3200, 255, 88, 44], [4000, 255, 148, 62], [5500, 255, 221, 98], [6500, 255, 242, 200], [8200, 248, 250, 255], [9700, 226, 236, 255], [12000, 184, 209, 255], [20000, 122, 168, 255], [30000, 92, 142, 255]];
export function barva(t) { const x = Math.log(Math.max(2500, Math.min(30000, t))); let i = 1; while (i < PALETA.length - 1 && Math.log(PALETA[i][0]) < x) i++; const [a, b] = [PALETA[i - 1], PALETA[i]], k = (x - Math.log(a[0])) / (Math.log(b[0]) - Math.log(a[0])); return [1, 2, 3].map((j) => Math.round(a[j] + (b[j] - a[j]) * k)); }
export const rgb = (t) => `rgb(${barva(t)})`;

// ---------- rovnováha: koule plynu, kterou stlačíš nebo roztáhneš x krát ----------
export const tiha = (x) => 1 / x ** 2, tlak = (x) => 1 / x ** 3; // zrychlení dovnitř a ven, v rovnováze obojí 1
// jeden krok kmitání zpátky do rovnováhy; u = rychlost, tlumení je jen odhad
export function kmit(x, u, dt) { const n = Math.max(1, Math.ceil(dt / 0.01)); for (let i = 0; i < n; i++) { u += (12 * (tlak(x) - tiha(x)) - 1.5 * u) * (dt / n); x += u * (dt / n); } return [x, u]; }

// ---------- hmotnost rozhoduje o životě ----------
export const vykon = (m) => m ** 3.5, doba = (m) => 1e10 * m ** -2.5 + 3e6; // hrubý odhad v letech; ani nejtěžší nežijí míň než pár milionů let
export const polomer = (m) => (m < 1 ? m ** 0.8 : m ** 0.57), teplota = (m) => 5772 * (vykon(m) / polomer(m) ** 2) ** 0.25 - 273;
export const konec = (m) => (m < 8 ? 'trpaslik' : m < 20 ? 'neutronova' : 'dira');
export const HMOTY = [0.1, 0.2, 0.3, 0.5, 0.7, 1, 1.5, 2, 3, 5, 7, 10, 15, 20, 25, 30, 40], VESMIR = 13.8e9;

// ---------- jádro se smrští a roztočí (moment hybnosti zůstává) ----------
export const JADRO = 6000, MESTO = 12, HODINY2 = 7200; // poloměr jádra před zhroucením a neutronové hvězdy v km; příklad: jádro se dřív otočilo jednou za 2 hodiny
export const polomerJadra = (s) => JADRO * (MESTO / JADRO) ** s, perioda = (r) => HODINY2 * (r / JADRO) ** 2;
export const lzicka = () => ((1.4 * 1.989e30) / ((4 / 3) * Math.PI * (MESTO * 1000) ** 3)) * 5e-6 / 1000; // tuny v 5 ml

// ---------- světlo z minulosti ----------
export const SVETLO = ['proxima', 'sirius', 'vega', 'polarka', 'rigel'], rok = (k, ted) => Math.round(ted - HVEZDY[k].ly);

// ---------- blikání: každý bod kotoučku se třese sám, dohromady se to vyrovná ----------
const nah = (i) => { const q = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return q - Math.floor(q); };
export const chveni = (i, cas) => [1.7, 2.9, 4.3, 6.1].reduce((s, f, j) => s + Math.sin(cas * f * (0.8 + 0.4 * nah(i * 7 + j)) * 2 + nah(i * 11 + j * 3) * 6.283) / (1 + j * 0.25), 0) / 2;
export const BODU = { hvezda: 1, planeta: 36, vesmir: 1 };
export function jas(co, neklid, cas) { if (co === 'vesmir') return 1; let s = 0; for (let i = 0; i < BODU[co]; i++) s += chveni(i + 1, cas); return Math.max(0.05, 1 + (0.55 * neklid * s) / BODU[co]); }
