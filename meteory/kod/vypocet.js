// Výpočty k hodině Meteory. Odkud čísla jsou: ../zdroje.md
import { AU } from '../../spolecne/kod/drahy.js';
export { cislo } from '../../spolecne/kod/cisla.js';
const rad = Math.PI / 180;

// ---------- jak rychle meteoroid vletí do vzduchu (km/s) ----------
export const ZEME = 29.78, UNIK = 11.19, naDraze = (r, a) => ZEME * Math.sqrt(2 / r - 1 / a), KOMETARNI = naDraze(1, 10.3); // zrnko na dráze jako kometa Tempel-Tuttle (a = 10,3 AU)
// uhel = odkud přilétá: 0 zepředu, 180 zezadu. Rychlosti se sečtou jako šipky, Země ho pak ještě přitáhne.
export const srazka = (uhel, v = KOMETARNI) => Math.sqrt(ZEME ** 2 + v ** 2 + 2 * ZEME * v * Math.cos(uhel * rad) + UNIK ** 2);
export const vHodinu = (h) => srazka((6 - h) * 15); // h = hodiny od půlnoci, −6 je 18 h večer, 6 je 6 h ráno
export const hodiny = (h) => { const m = Math.round((((h + 24) % 24) * 60) / 10) * 10, q = Math.floor(m / 60) % 24; return `${q}:${String(m % 60).padStart(2, '0')}`; };

// ---------- jak velké těleso co udělá ----------
export const TELESA = [ // velikost v metrech
  { m: 0.001, jak: '1\u00a0mm', co: 'zrnko písku', dej: 'krátká padající hvězda' },
  { m: 0.01, jak: '1\u00a0cm', co: 'oblázek', dej: 'velmi jasná padající hvězda' },
  { m: 1, jak: '1\u00a0m', co: 'velký balvan', dej: 'ohnivá koule, mohou spadnout kousky' },
  { m: 4, jak: '4\u00a0m', co: 'jako auto', dej: 'oslnivý výbuch vysoko ve vzduchu' },
  { m: 19, jak: '19\u00a0m', co: 'jako dům', dej: 'tlaková vlna vysklí okna' },
  { m: 50, jak: '50\u00a0m', co: 'jako věž', dej: 'kráter nebo polehlý les' },
  { m: 10000, jak: '10\u00a0km', co: 'jako velehora', dej: 'katastrofa pro celou Zemi' },
];

// ---------- Čeljabinsk ----------
export const ZVUK = 0.33, VYBUCH = 30, MESTO = 26, zaZvukem = Math.hypot(VYBUCH, MESTO) / ZVUK; // km/s, km, km a kolik sekund letí rána

// ---------- krátery a mapa ----------
export const BARRINGER = { kamen: 50, sirka: 1200, hloubka: 170 }, CHICXULUB = { planetka: 10, krater: 180 }, RIES = 24;
export const naMape = (sirka, delka) => [(delka - 15.3) * 111.3 * Math.cos(49.8 * rad), (sirka - 49.8) * 111.3]; // km od středu obrysu Česka (východ, sever)
export const vzdalenost = ([a, b], [c, d]) => { const s = Math.sin(((c - a) * rad) / 2) ** 2 + Math.cos(a * rad) * Math.cos(c * rad) * Math.sin(((d - b) * rad) / 2) ** 2; return 2 * 6371 * Math.asin(Math.sqrt(s)); };
export const BODY = { praha: [50.09, 14.42], ries: [48.88, 10.57], tyn: [49.22, 14.42] };

// ---------- Příbram: výška ze dvou fotek ----------
export const ZAKLADNA = 41, OD = 90, DO = 13; // km mezi Ondřejovem a Prčicí, odkud a kam bolid svítil
export const bolid = (u) => [8 + 25 * u, OD + (DO - OD) * u]; // místo na dráze (u = 0 až 1): km od Ondřejova směrem k Prčici, výška
export const uhly = ([x, h]) => [Math.atan2(h, x) / rad, Math.atan2(h, ZAKLADNA - x) / rad], zUhlu = ([a, b]) => ZAKLADNA / (1 / Math.tan(a * rad) + 1 / Math.tan(b * rad));

// ---------- dráha meteoritu Příbram kolem Slunce ----------
export const PRIBRAM = { a: 2.401, e: 0.6711, i: 10.48, w: 241.75, uzel: 17.79 }, SRAZKA = Date.UTC(1959, 3, 7, 19, 30), OBEH = 365.25 * PRIBRAM.a ** 1.5; // dny
const { a, e } = PRIBRAM, natoc = (x, y) => { const w = PRIBRAM.w * rad, u = PRIBRAM.uzel * rad, s = PRIBRAM.i * rad, p = x * Math.cos(w) - y * Math.sin(w), q = x * Math.sin(w) + y * Math.cos(w); return [p * Math.cos(u) - q * Math.cos(s) * Math.sin(u), p * Math.sin(u) + q * Math.cos(s) * Math.cos(u), q * Math.sin(s)]; };
const naElipse = (E) => natoc(a * (Math.cos(E) - e), a * Math.sqrt(1 - e * e) * Math.sin(E)), M0 = (() => { const v = (180 - PRIBRAM.w) * rad, E = 2 * Math.atan(Math.sqrt((1 - e) / (1 + e)) * Math.tan(v / 2)); return E - e * Math.sin(E); })(); // srážka je v uzlu, kde dráha protíná rovinu dráhy Země
export const meteoroid = (dni) => { const M = M0 + (2 * Math.PI * dni) / OBEH; let E = M + e * Math.sin(M); for (let k = 0; k < 40; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return naElipse(E); };
export const obrysDrahy = (n = 240) => Array.from({ length: n + 1 }, (_, k) => naElipse((k / n) * 2 * Math.PI)), NEJBLIZ = a * (1 - e), NEJDAL = a * (1 + e);
export { AU };

// ---------- stáří v miliardách let ----------
export const STARI = { meteorit: 4.6, zeme: 4.0, dinosauri: 0.066 };

// ---------- DART: oběh měsíčku v minutách ----------
export const DART = { pred: 11 * 60 + 55, zkraceni: 33 };

// ---------- planetka Vesta: vrstvy, poloměry v km ----------
export const POLOMER = 262.5, VRSTVY = [
  { id: 'kura', nazev: 'kamenná kůra', r: POLOMER, r0: 240, barva: 0x8f8a80, povrch: true, jiste: true },
  { id: 'plast', nazev: 'kamenný plášť', r: 240, r0: 110, barva: 0x7f9a5a, jiste: false },
  { id: 'jadro', nazev: 'železné jádro', r: 110, r0: 0, barva: 0xb9c1cb, jiste: false },
];
