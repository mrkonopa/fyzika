// Výpočty k hodině Rozdělení planet. Prameny čísel jsou v zdroje.md.
import { VRSTVY as ZEME } from '../../zeme/kod/vypocet.js';
import { VRSTVY as JUPITER } from '../../jupiter/kod/vypocet.js';
import { VRSTVY as NEPTUN } from '../../neptun/kod/vypocet.js';
export { cislo } from '../../spolecne/kod/cisla.js';

// vzdálenost od Slunce v milionech km a průměr na rovníku v km (list 3), střední poloměr v km, hustota v g/cm³, otočka ve dnech (záporná = pozpátku, Uran se otáčí pozpátku kvůli sklonu 98°), známé měsíce (konec roku 2026)
export const PLANETY = [
  { id: 'merkur', nazev: 'Merkur', sk: 'kamenne', dalka: 58, prumer: 4879, r: 2439.7, hustota: 5.43, den: 58.65, mesicu: 0, slovo: 'Moje' },
  { id: 'venuse', nazev: 'Venuše', sk: 'kamenne', dalka: 108, prumer: 12104, r: 6051.8, hustota: 5.24, den: -243, mesicu: 0, slovo: 'Velká' },
  { id: 'zeme', nazev: 'Země', sk: 'kamenne', dalka: 150, prumer: 12756, r: 6371, hustota: 5.51, den: 0.997, mesicu: 1, slovo: 'Zebra' },
  { id: 'mars', nazev: 'Mars', sk: 'kamenne', dalka: 228, prumer: 6792, r: 3389.5, hustota: 3.93, den: 1.026, mesicu: 2, slovo: 'Má' },
  { id: 'jupiter', nazev: 'Jupiter', sk: 'plynni', dalka: 779, prumer: 142984, r: 69911, hustota: 1.33, den: 0.414, mesicu: 115, slovo: 'Jen' },
  { id: 'saturn', nazev: 'Saturn', sk: 'plynni', dalka: 1432, prumer: 120536, r: 58232, hustota: 0.69, den: 0.44, mesicu: 293, slovo: 'Sedm' },
  { id: 'uran', nazev: 'Uran', sk: 'ledovi', dalka: 2867, prumer: 51118, r: 25362, hustota: 1.27, den: 0.718, mesicu: 29, slovo: 'Úzkých' },
  { id: 'neptun', nazev: 'Neptun', sk: 'ledovi', dalka: 4515, prumer: 49528, r: 24622, hustota: 1.64, den: 0.671, mesicu: 16, slovo: 'Nohou' },
];
export const podle = Object.fromEntries(PLANETY.map((p) => [p.id, p])), SKUPINY = { kamenne: { nazev: 'kamenné', barva: '#ff9a62' }, plynni: { nazev: 'plynní obři', barva: '#ffd23f' }, ledovi: { nazev: 'ledoví obři', barva: '#6fd6f2' } };
export const zeSkupiny = (sk) => PLANETY.filter((p) => p.sk === sk), mesicu = (sk) => zeSkupiny(sk).reduce((s, p) => s + p.mesicu, 0);

// ---------- cesta od Slunce: t = s : v ----------
export const KONEC = podle.neptun.dalka, ROK = 365.25 * 24; // hodin v roce
export const VOZY = { auto: { nazev: 'autem', v: 130 }, letadlo: { nazev: 'letadlem', v: 900 }, svetlo: { nazev: 'světlem', v: 299792 * 3600 } }; // km/h
export const hodin = (dalka, vuz) => (dalka * 1e6) / VOZY[vuz].v;
export const minuta = (dalka) => PLANETY.filter((p) => p.dalka <= dalka + 1e-6).at(-1) || null; // kterou planetu jsi minul naposled

// ---------- co by se vešlo do Jupiteru: podíl objemu ----------
export const dil = (id) => (podle[id].r / podle.jupiter.r) ** 3;
export const NAPLN = [['saturn'], ['uran', 'neptun'], ['merkur', 'venuse', 'zeme', 'mars']];
export const napln = (n) => NAPLN.slice(0, n).flat().reduce((s, id) => s + dil(id), 0);

// ---------- sněžná čára: teplota v rané mlhovině kolem Slunce, d v AU ----------
export const CARA = 2.7, teplota = (d) => 280 / Math.sqrt(d) - 273.15; // °C
export const AU = 149.6, vAU = (id) => podle[id].dalka / AU;

// ---------- pás planetek: průměrná vzdálenost sousedů v km a zmenšenina 1 km = 1 mm ----------
export const ROZESTUP = 1e6, zrnko = (km) => km / 1e6; // km ve skutečnosti → km ve zmenšenině

// ---------- co musí planeta splnit ----------
export const PRAVIDLA = ['obíhá Slunce', 'je kulatá', 'uklidila si dráhu'];
export const TELESA = [['Země', [1, 1, 1]], ['Pluto', [1, 1, 0]], ['Ceres', [1, 1, 0]], ['Měsíc', [0, 1, 0]]];

// ---------- planety u jiných hvězd: poloměr v poloměrech Země nebo Jupiteru, hustota v g/cm³ ----------
export const CIZI = [
  { id: 'trappist', nazev: 'TRAPPIST-1 e', prumer: 0.92 * 12742, hustota: 4.9, sk: 'kamenne' },
  { id: 'hd', nazev: 'HD 209458 b', prumer: 1.36 * 142984, hustota: 0.33, sk: 'plynni' },
  { id: 'gj', nazev: 'GJ 1214 b', prumer: 2.73 * 12742, hustota: 2.2, sk: null },
];

// ---------- řezy: vrstvy převzaté z hodin o Zemi, Jupiteru a Neptunu, barva podle látky ----------
const LATKY = { kamen: 0xb8623a, kov: 0x9aa5b4, plyn: 0xe2c593, vodik: 0x7fb2e6, kovovy: 0x4f78b8, smes: 0x2f9aa8, jadro: 0xd9743a };
const obarvi = (vrstvy, latky) => vrstvy.map((q, i) => ({ id: q.id, r: q.r / vrstvy[0].r, r0: q.r0 / vrstvy[0].r, jiste: q.jiste, povrch: !!q.povrch, latka: latky[i], barva: LATKY[latky[i]] }));
export const REZY = { zeme: obarvi(ZEME, ['kamen', 'kamen', 'kov', 'kov']), jupiter: obarvi(JUPITER, ['plyn', 'vodik', 'kovovy', 'jadro']), neptun: obarvi(NEPTUN, ['plyn', 'smes', 'jadro', 'jadro']) };
export const vPomeru = (id) => podle[id].prumer / podle.jupiter.prumer;
