// Čísla a výpočty hodiny Neptun. Zdroje jsou v neptun/zdroje.md.
import { poloha, SVETLO, AU } from '../../spolecne/kod/drahy.js';
export { NB, cislo } from '../../spolecne/kod/cisla.js';

export const PRUMER = { neptun: 49528, uran: 51118, zeme: 12756, triton: 2707 }; // km, u planet na rovníku
export const POLOMER = PRUMER.neptun / 2, ZPLOSTENI = 24341 / 24764;
export const SKLON = { zeme: 23.4, uran: 98, neptun: 28.3 }, OTOCKA = { uran: 17.2, neptun: 16.1 }; // stupně, hodiny

// ---------- jak Neptun tahá za Uran ----------
export const casRoku = (r) => Date.UTC(Math.floor(r), 0, 1) + (r % 1) * 365.25 * 86400000;
export const misto = (kdo, rok) => poloha(kdo, casRoku(rok)); // [x, y, z] v AU
// o kolik stupňů je Neptun na své dráze před Uranem (záporné číslo = za ním)
export const naskok = (rok) => { const [u, n] = [misto('uran', rok), misto('neptun', rok)], d = ((Math.atan2(n[1], n[0]) - Math.atan2(u[1], u[0])) * 180) / Math.PI; return ((d + 540) % 360) - 180; };
export const vzdal = (rok) => { const [u, n] = [misto('uran', rok), misto('neptun', rok)]; return Math.hypot(...u.map((x, i) => x - n[i])); }; // v AU
// kolikrát silněji Neptun táhne než v roce 1781 (gravitace slábne s druhou mocninou vzdálenosti)
export const tah = (rok) => (vzdal(1781) / vzdal(rok)) ** 2;
// rok, kdy byly planety nejblíž u sebe
export const SETKANI = (() => { let a = 1800, b = 1840; for (let i = 0; i < 40; i++) { const s = (a + b) / 2; if (naskok(s) > 0) a = s; else b = s; } return a; })();

// ---------- světlo a Slunce ----------
export const OD_SLUNCE = { zeme: 150, jupiter: 778, saturn: 1427, uran: 2867, neptun: 4500 }; // miliony km
export const minut = (mil) => mil / SVETLO / 60, uleti = (min) => min * 60 * SVETLO; // SVETLO = 0,2998 mil. km za sekundu
export const DAL = 30; // kolikrát je Neptun od Slunce dál než Země
export const velikostSlunce = (krat) => 1 / krat, svetla = (krat) => 1 / krat ** 2;

// ---------- vítr, km/h ----------
export const RYCHLOSTI = [{ id: 'hurikan', n: 'hurikán 5.\u00a0stupně na Zemi', v: 252 }, { id: 'letadlo', n: 'dopravní letadlo', v: 900 }, { id: 'zvuk', n: 'zvuk ve vzduchu na Zemi', v: 1235 }, { id: 'neptun', n: 'vítr na Neptunu', v: 2000 }];

// ---------- tmavé skvrny ----------
export const SKVRNY = { 1989: { sirka: -20, a: 13000, b: 6600 }, 1994: { sirka: 30, a: 11000, b: 5500 }, 2018: { sirka: 23, a: 10700, b: 5200 } };

// ---------- vrstvy, poloměry v km ----------
export const VRSTVY = [
  { id: 'plyn', nazev: 'mraky a\u00a0plyn', r: POLOMER, r0: 0.8 * POLOMER, barva: 0x8cc3dc, povrch: true, jiste: true },
  { id: 'plast', nazev: 'horký „led“', r: 0.8 * POLOMER, r0: 0.25 * POLOMER, barva: 0x3a7fc4, jiste: false },
  { id: 'jadro', nazev: 'kamenné jádro', r: 0.25 * POLOMER, r0: 0, barva: 0x9a6a45, jiste: false },
];

// ---------- Triton a Proteus: dny na jeden oběh, záporné pozpátku ----------
export const OBEH = { triton: -5.877, proteus: 1.122 }, SKLON_TRITONU = 23; // 157° = o 23° vedle rovníku a pozpátku
export const uhelObehu = (kdo, dny) => (360 * dny) / OBEH[kdo], uhelPlanety = (dny) => (360 * dny * 24) / OTOCKA.neptun;

// ---------- gejzír ----------
export const GEJZIR = 8, EVEREST = 8.8; // km

// ---------- Pluto a Neptun: vzdálenost od Slunce v milionech km ----------
export const odSlunce = (kdo, rok) => Math.hypot(...misto(kdo, rok)) * AU;
export const PLUTO_BLIZ = (() => { const r = []; for (let y = 1960; y < 2020; y += 0.05) if ((odSlunce('pluto', y) < odSlunce('neptun', y)) !== (odSlunce('pluto', y + 0.05) < odSlunce('neptun', y + 0.05))) r.push(y + 0.05); return r; })();
