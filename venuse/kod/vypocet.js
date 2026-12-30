// Čísla a vzorce hodiny o Venuši. Zdroje jsou v zdroje.md, přepočítává je tests/venuse.cjs.
import { poloha, vzdalenost, AU } from '../../spolecne/kod/drahy.js';
import { DEN } from '../../spolecne/kod/cisla.js';
export { NB, cislo, datum, DEN } from '../../spolecne/kod/cisla.js';

export const TEPLOTA = { merkur: 430, venuse: 460, zeme: 15 }; // °C, Merkur ve dne, jako v pracovních listech
export const BEZ = { venuse: -47, zeme: -18 }; // °C, jaké by to bylo bez skleníkového efektu
export const PRUMER = { zeme: 12756, venuse: 12104 }; // km

// ---------- vrstvy (poloměry v km) ----------
export const POLOMER = 6052;
export const VRSTVY = [
  { id: 'kura', nazev: 'kůra', r: 6052, r0: 6012, barva: 0xa85f2c, jiste: false, povrch: true },
  { id: 'plast', nazev: 'plášť', r: 6012, r0: 3200, barva: 0xc8502c, jiste: true },
  { id: 'jadro', nazev: 'jádro', r: 3200, r0: 0, barva: 0xf0b429, jiste: false },
];

// ---------- sopka Maat Mons: výřez mapy ----------
export const SOPKA = { km: 444, okoli: 3.1, vyska: 5, snezka: 1.6 };

// ---------- ovzduší: výška v km, teplota ve °C, tlak v násobcích tlaku u nás ----------
export const OVZDUSI = [[0, 462, 92.1], [5, 424, 66.65], [10, 385, 47.39], [15, 348, 33.04], [20, 306, 22.52], [25, 264, 14.93], [30, 222, 9.851], [35, 180, 5.917], [40, 143, 3.501], [45, 110, 1.979], [50, 75, 1.066], [55, 27, 0.5314], [60, -10, 0.2357], [65, -30, 0.09765], [70, -43, 0.0369], [80, -76, 0.00476]];
export const MRAKY = [48, 70]; // km
// mezi řádky tabulky: teplota rovnoměrně, tlak o stejný násobek na každý kilometr
export function vzduch(h) {
  const i = Math.min(OVZDUSI.length - 2, OVZDUSI.findLastIndex((r) => r[0] <= h)), [a, t, p] = OVZDUSI[i], [b, u, q] = OVZDUSI[i + 1], x = (h - a) / (b - a);
  return { teplota: t + (u - t) * x, tlak: p * (q / p) ** x };
}

// ---------- tlaková síla ----------
export const TLAK = { venuse: 9200000, zeme: 100000 }; // Pa
export const sila = (p, plocha) => p * plocha; // N
export const tun = (F) => F / 10 / 1000; // kolik tun by na plochu tlačilo stejně, g = 10 N/kg
export const AUTO = 10; // tun, náklaďák v kresbě
export const hloubka = (p) => p / (1000 * 10); // m vody se stejným tlakem

// ---------- kdy ji uvidíš ----------
const uhel = (a, b) => (Math.acos((a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / Math.hypot(...a) / Math.hypot(...b)) * 180) / Math.PI, minus = (a, b) => a.map((x, i) => x - b[i]), smer = (a) => (Math.atan2(a[1], a[0]) * 180) / Math.PI;
// jak daleko je Venuše na obloze od Slunce (záporně západně = ráno), jak velkou část vidíme osvětlenou a jak je daleko
export function naObloze(cas) {
  const v = poloha('venuse', cas), z = poloha('zeme', cas), kSlunci = z.map((x) => -x), kVenusi = minus(v, z), d = ((smer(kVenusi) - smer(kSlunci) + 540) % 360) - 180;
  return { odSlunce: Math.sign(d) * uhel(kSlunci, kVenusi), osvetleno: (1 + Math.cos((uhel(minus([0, 0, 0], v), minus(z, v)) * Math.PI) / 180)) / 2, vzdalenost: Math.hypot(...kVenusi) * AU };
}
export const VIDET = 10; // blíž ke Slunci než 10° ji v kresbě bereme jako schovanou v jeho záři
export const nazevNaObloze = (odSlunce) => (Math.abs(odSlunce) < VIDET ? '' : odSlunce < 0 ? 'Jitřenka' : 'Večernice');
// za kolik dní bude jako Večernice nejdál od Slunce a za kolik dní bude nejblíž Zemi
export function pristi(cas, dni = 584) {
  const r = Array.from({ length: dni + 1 }, (_, i) => cas + i * DEN); let vecer = 0, blizko = 0, e = -1, m = Infinity;
  r.forEach((t, i) => { const q = naObloze(t).odSlunce, d = vzdalenost('zeme', 'venuse', t); if (q > e) [e, vecer] = [q, i]; if (d < m) [m, blizko] = [d, i]; });
  return { vecer, blizko };
}
