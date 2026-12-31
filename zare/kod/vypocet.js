import { MRIZKA } from './mrizka.js';
export { cislo } from '../../spolecne/kod/cisla.js';

// Čísla k hodině Polární záře. Zdroje jsou v zare/zdroje.md.
export const ZEME = 6371, SLUNCE = 149.6e6, SONDA = 1.5e6; // km
const rad = Math.PI / 180, svazek = (a, b, k) => a + (b - a) * k;

// ---------- kde ve výšce co svítí ----------
export const PASMA = [
  { id: 'dusik', od: 80, po: 100, plyn: 'dusík', barva: 'modře až fialově' },
  { id: 'zelena', od: 100, po: 200, plyn: 'kyslík', barva: 'zeleně' },
  { id: 'cervena', od: 200, po: 400, plyn: 'kyslík', barva: 'červeně' },
];
export const pasmo = (h) => PASMA.find((q) => h >= q.od && h < q.po) || null;
export const CEKA = { zelena: 0.7, cervena: 107 }; // sekundy, za jak dlouho nabuzený kyslík zasvítí
export const stihne = (barva, h) => h >= { zelena: 100, cervena: 200 }[barva];

// ---------- ovál a síla bouře ----------
export const hranice = (kp) => 66 - 2 * kp; // magnetická šířka okraje záře kolem půlnoci, NOAA
export const PULNOC = 124; // magnetická délka, kde je 19. 1. 2026 ve 22 h našeho času půlnoc
export const SLUNCE_NAD = { sirka: -20.4, delka: -132.4 }; // kde je v tu chvíli Slunce v nadhlavníku
export const MISTA = { praha: { sirka: 50.09, delka: 14.42, ms: 46.06, md: 89.06 }, oslo: { sirka: 59.91, delka: 10.75, ms: 57.14, md: 88.52 }, tromso: { sirka: 69.65, delka: 18.96, ms: 67.25, md: 100.11 }, island: { sirka: 64.15, delka: -21.94, ms: 64.21, md: 63.46 }, rim: { sirka: 41.9, delka: 12.5, ms: 36.17, md: 86.02 } };
const smer = (s, d) => [Math.cos(s * rad) * Math.cos(d * rad), Math.cos(s * rad) * Math.sin(d * rad), Math.sin(s * rad)], zpet = ([x, y, z]) => ({ sirka: Math.atan2(z, Math.hypot(x, y)) / rad, delka: Math.atan2(y, x) / rad });
// z magnetických souřadnic na zeměpisné, mezi body mřížky se dopočítává
export function naZem(ms, md, pol = 'sever') {
  const g = MRIZKA[pol], i = Math.max(0, Math.min(g.length - 2, Math.floor((Math.abs(ms) - 40) / 4))), k = (Math.abs(ms) - 40) / 4 - i, l = ((((md % 360) + 360) % 360) / 10), j = Math.floor(l) % 36, m = l - Math.floor(l), bod = (r, c) => smer(g[r][2 * (c % 36)], g[r][2 * (c % 36) + 1]), [a, b, c, d] = [bod(i, j), bod(i, j + 1), bod(i + 1, j), bod(i + 1, j + 1)];
  return zpet([0, 1, 2].map((n) => svazek(svazek(a[n], b[n], m), svazek(c[n], d[n], m), k)));
}
// ovál je kruh posunutý k noční straně: na půlnoční straně sahá níž než na polední (zjednodušení)
const POSUN = 4.5;
export const sirkaPasu = (kp) => 3.5 + 0.6 * kp;
export function okraj(kp, odPulnoci, vnitrni = false) { const s = POSUN, r = 90 - hranice(kp) - s - (vnitrni ? sirkaPasu(kp) : 0), f = odPulnoci * rad; return 90 - (s * Math.cos(f) + Math.sqrt(r * r - (s * Math.sin(f)) ** 2)); }
export const uhel = (a, b) => { const p = smer(a.sirka, a.delka), q = smer(b.sirka, b.delka); return Math.acos(Math.min(1, p[0] * q[0] + p[1] * q[1] + p[2] * q[2])) / rad; };
// jak daleko je od Prahy na sever okraj záře (ve stupních po povrchu Země)
export const daleko = (kp) => { const d = uhel(MISTA.praha, naZem(hranice(kp), MISTA.praha.md)); return hranice(kp) < MISTA.praha.ms ? 0 : d; };
export const vyskaNad = (h, d) => Math.atan2(Math.cos(d * rad) - ZEME / (ZEME + h), Math.sin(d * rad)) / rad; // kolik stupňů nad obzorem je záře ve výšce h, když je d stupňů daleko
export const nejniz = (d) => ZEME * (1 / Math.cos(d * rad) - 1); // co je níž, schová se za obzor
export const BOURE = { 9: '10. května 2024', 8: '19. ledna 2026' };

// ---------- cesta od Slunce ----------
export const hodin = (v) => SLUNCE / v / 3600, varovani = (v) => SONDA / v / 60; // rychlost v km/s
export const RYCHLE = 2360; // rok 1859: 17,6 hodiny

// ---------- magnetické pole ve slunečním větru ----------
// Délky jsou v poloměrech nakreslené Země, Slunce je vlevo (−x), sever nahoře (y).
export const CELO = 5; // kde se vítr zastaví; ve skutečnosti asi 10 poloměrů Země, proto je Země na modelu dvakrát větší
export const obal = (x, y, z) => { const r = Math.hypot(x, y, z), c = -x / r; return r / (CELO / Math.sqrt(Math.max(1e-6, (1 + c) / 2))); }; // 1 = hranice pole
const dipol = (x, y, z, o) => { const r2 = x * x + y * y + z * z, r5 = r2 * r2 * Math.sqrt(r2); o[0] += (-3 * y * x) / r5; o[1] += (r2 - 3 * y * y) / r5; o[2] += (-3 * y * z) / r5; };
// dipól Země, jeho obraz za čelem (přimáčkne denní stranu) a natažený ocas
export function pole(x, y, z, ocas) {
  const o = [0, 0, 0]; dipol(x, y, z, o); dipol(x + 2 * CELO, y, z, o);
  const k = Math.max(0, Math.min(1, (x - 3) / 6)), T = 0.004 + 0.012 * ocas; o[0] -= T * k * k * (3 - 2 * k) * Math.tanh(y / (1.3 - 0.85 * ocas)); return o;
}
// siločára z povrchu: magnetická šířka v půlnoční rovině; odPulnoci 0 = noční strana, 180 = denní
export function silocara(ms, odPulnoci, ocas, krok = 0.12, nejvic = 420) {
  const c = Math.cos(ms * rad), p = [c * Math.cos(odPulnoci * rad), Math.sin(ms * rad), c * Math.sin(odPulnoci * rad)], v = [p.slice()], jih = ms < 0 ? 1 : -1; let otevrena = false;
  for (let i = 0; i < nejvic; i++) {
    const r = Math.hypot(...p), h = krok * Math.min(3, Math.max(0.35, r * 0.4)), f = (a) => { const b = pole(...a, ocas), n = Math.hypot(...b) * jih; return [b[0] / n, b[1] / n, b[2] / n]; }, k1 = f(p), k2 = f([0, 1, 2].map((j) => p[j] + (h / 2) * k1[j]));
    for (let j = 0; j < 3; j++) p[j] += h * k2[j]; if (Math.hypot(...p) < 1) { v.push(p.map((q) => q / Math.hypot(...p))); break; } if (obal(...p) > 0.97 || p[0] > 21) { otevrena = true; break; } v.push(p.slice()); if (i === nejvic - 1) otevrena = true;
  }
  return { body: v, otevrena };
}
// vítr obtéká pole: proudnice kolem tělesa s čelem CELO, body po stejných časech
export function proudnice(b, natoceni, dt = 0.12) {
  let x = -11, y = b; const v = []; const a2 = (CELO * 1.06) ** 2, c = Math.cos(natoceni), s = Math.sin(natoceni);
  for (let i = 0; i < 420 && x < 22; i++) { v.push([x, y * c, y * s]); const r = Math.hypot(x, y), q = a2 / (r * r * r); x += dt * (1 + q * x); y += dt * q * y; } return v;
}
