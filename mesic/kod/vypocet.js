// Čísla a vzorce hodiny o Měsíci. Zdroje jsou v zdroje.md, přepočítává je tests/mesic.cjs.
import { mesic, nazevFaze, MESIC } from '../../spolecne/kod/nebe.js';
import { DEN } from '../../spolecne/kod/cisla.js';
export { NB, cislo, DEN } from '../../spolecne/kod/cisla.js';
export { mesic, nazevFaze, MESIC };

export const PRUMER = { zeme: 12756, mesic: 3475, merkur: 4879 }; // km
export const DALKA = 384400; // km od středu ke středu
export const zemiMezi = DALKA / PRUMER.zeme;

// ---------- vrstvy (poloměry v km) ----------
export const POLOMER = 1737;
export const VRSTVY = [
  { id: 'kura', nazev: 'kůra', r: 1737, r0: 1697, barva: 0x9c968c, jiste: true, povrch: true },
  { id: 'plast', nazev: 'plášť', r: 1697, r0: 480, barva: 0x7c5a48, jiste: true },
  { id: 'tavena', nazev: 'zčásti roztavená vrstva', r: 480, r0: 330, barva: 0xc8502c, jiste: false },
  { id: 'vnejsi', nazev: 'vnější jádro', r: 330, r0: 240, barva: 0xf0932b, jiste: false },
  { id: 'vnitrni', nazev: 'vnitřní jádro', r: 240, r0: 0, barva: 0xffdf6b, jiste: false },
];

// ---------- fáze: stáří ve dnech od novu ↔ úhel mezi Sluncem a Měsícem na obloze ----------
export const uhelPo = (dny) => ((dny / MESIC.faze) % 1) * 360, dnyPri = (uhel) => (uhel / 360) * MESIC.faze;
export const osvetleno = (uhel) => (1 - Math.cos((uhel * Math.PI) / 180)) / 2;

// ---------- oběh ----------
export const ROK = 365.25;
export const smerZeme = (dny) => (dny / ROK) * 360, smerMesice = (dny) => (dny / MESIC.obeh) * 360; // o kolik stupňů se posunuly od začátku

// ---------- tíha a výskok ----------
export const G = { zeme: 10, mesic: 1.6 }, PRESNE = { zeme: 9.81, mesic: 1.62 }, SKOK = 40; // N/kg; stejný odraz vynese na Zemi 40 cm
export const tiha = (m, kde) => m * G[kde];
export const vyskok = (kde) => (SKOK * PRESNE.zeme) / PRESNE[kde]; // cm
const v0 = Math.sqrt(2 * PRESNE.zeme * SKOK / 100);
export const dobaLetu = (kde) => (2 * v0) / PRESNE[kde]; // s
export const vyskaV = (kde, t) => (t < 0 || t > dobaLetu(kde) ? 0 : (v0 * t - (PRESNE[kde] * t * t) / 2) * 100); // cm

// ---------- příliv ----------
export const MESICNI_DEN = 24 + 50 / 60; // hodin, než se místo zase dostane pod Měsíc
export const hladina = (h) => Math.cos((4 * Math.PI * h) / MESICNI_DEN); // 1 = nejvyšší, −1 = nejnižší; v čase 0 je Měsíc nad námi
export const nazevHladiny = (h) => { const x = hladina(h), dal = hladina(h + 0.05); return x > 0.93 ? 'nejvyšší' : x < -0.93 ? 'nejnižší' : dal > x ? 'stoupá' : 'klesá'; };

// ---------- kráter Tycho ----------
export const TYCHO = { km: 130, dno: -3.4, sirka: 85, hloubka: 4.7, hora: 2 }; // km; dno podle výškové mapy
export const SVETLO = 300000; // km/s
