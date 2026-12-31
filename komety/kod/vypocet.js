// Výpočty k hodině Komety: tvar jádra, dráha Halleyovy komety, prachový ohon, skok na kometě. Zdroje čísel jsou v zdroje.md.
import { AU } from '../../spolecne/kod/drahy.js';
export { cislo } from '../../spolecne/kod/cisla.js';
const RAD = Math.PI / 180;

// ---------- jádro komety 67P: dva kusy, poloosy v km (ESA: 4,1 × 3,3 × 1,8 a 2,6 × 2,3 × 1,8) ----------
export const KUSY = { telo: { x: -0.75, poloosy: [0.9, 1.65, 2.05] }, hlava: { x: 1, poloosy: [1.15, 0.9, 1.3] } }, POLOMER = 2.05; // POLOMER = nejdelší poloosa, k ní se vztahuje model
// kudy vyletí paprsek ze středu krku ven z elipsoidu
const ven = ({ x, poloosy: [a, b, c] }, [u, v, w]) => { const A = (u / a) ** 2 + (v / b) ** 2 + (w / c) ** 2, B = (-u * x) / a ** 2, C = (x / a) ** 2 - 1; return (-B + Math.sqrt(B * B - A * C)) / A; };
// nepravidelné hrboly: hladce spojená náhodná čísla v krychličkách prostoru, od −1 do 1
const nahoda = (i, j, k) => { const q = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return q - Math.floor(q); }, hladce = (x) => x * x * (3 - 2 * x);
function hrbol(d, n) { const p = d.map((x) => x * n + 40), c = p.map(Math.floor), f = p.map((x, i) => hladce(x - c[i])); let s = 0; for (let i = 0; i < 8; i++) { const b = [i & 1, (i >> 1) & 1, i >> 2]; s += nahoda(c[0] + b[0], c[1] + b[1], c[2] + b[2]) * b.reduce((q, x, o) => q * (x ? f[o] : 1 - f[o]), 1); } return 2 * s - 1; }
// vzdálenost povrchu od středu krku ve směru d (jednotkový vektor), km; bez = hladký tvar bez hrbolů
export function povrch(d, bez = false) { const a = ven(KUSY.telo, d), b = ven(KUSY.hlava, d), r = (a ** 7 + b ** 7) ** (1 / 7); return bez ? r : r * (1 + 0.09 * hrbol(d, 2.6) + 0.05 * hrbol(d, 6) + 0.026 * hrbol(d, 13)); }

// vrstvy: poměrná velikost ve stejném tvaru, tloušťky jsou jen naznačené
export const VRSTVY = [
  { id: 'prach', nazev: 'tmavý prach', r: 1, r0: 0.9, barva: 0x5b5148, povrch: true, jiste: true },
  { id: 'led', nazev: 'tvrdý led', r: 0.9, r0: 0.78, barva: 0xa9c9de, jiste: false },
  { id: 'nitro', nazev: 'nadýchaný vnitřek', r: 0.78, r0: 0, barva: 0x86909c, jiste: false },
].map((q) => ({ ...q, r: q.r * POLOMER, r0: q.r0 * POLOMER }));
export const PRUMERNA = 0.533, SMES = [1.5, 2]; // hustota jádra 67P a směsi ledu s prachem bez dutin, g/cm³
export const dutiny = SMES.map((q) => 1 - 0.47 / q); // ESA počítala s hustotou 0,47 g/cm³

// ---------- dráha Halleyovy komety kolem Slunce ----------
export const MU = 0.01720209895 ** 2; // přitažlivost Slunce v AU³/den²
export const HALLEY = { a: 17.834, e: 0.96714, sklon: 162.26, uzel: 58.42, arg: 111.33, posledni: 1986 + 39 / 365, pristi: 2061 + 208 / 365 };
const VKMS = (AU * 1e6) / 86400; // AU za den → km za sekundu
export const rychlost = (r, a = HALLEY.a) => Math.sqrt(MU * (2 / r - 1 / a)) * VKMS;
// výstředná anomálie ze střední (Keplerova rovnice půlením, u tak protáhlé dráhy je to jistota)
function vystredna(M, e) { const s = Math.sign(M) || 1; let m = Math.abs(M) % (2 * Math.PI), z = 1; if (m > Math.PI) { m = 2 * Math.PI - m; z = -1; } let a = 0, b = Math.PI; for (let i = 0; i < 48; i++) { const E = (a + b) / 2; if (E - e * Math.sin(E) < m) a = E; else b = E; } return s * z * ((a + b) / 2); }
// poloha a rychlost v rovině dráhy, osa x míří od Slunce k nejbližšímu bodu dráhy
function stav({ a, e }, M) { const E = vystredna(M, e), n = Math.sqrt(MU / a ** 3), c = Math.cos(E), s = Math.sin(E), b = Math.sqrt(1 - e * e), k = (n * a) / (1 - e * c); return { p: [a * (c - e), a * b * s], v: [-k * s, k * b * c], r: a * (1 - e * c) }; }
export const poloha = (den) => stav(HALLEY, Math.sqrt(MU / HALLEY.a ** 3) * den); // dny od průletu kolem Slunce
export const vRoce = (rok) => stav(HALLEY, (2 * Math.PI * (rok - HALLEY.posledni)) / (HALLEY.pristi - HALLEY.posledni));
export const obrys = (n = 400) => Array.from({ length: n + 1 }, (_, i) => { const E = (i / n) * 2 * Math.PI; return [HALLEY.a * (Math.cos(E) - HALLEY.e), HALLEY.a * Math.sqrt(1 - HALLEY.e ** 2) * Math.sin(E)]; });
// z roviny dráhy do prostoru [x, y, z] v AU, z je kolmo k rovině dráhy Země
const [cO, sO, cw, sw, ci, si] = [HALLEY.uzel, HALLEY.arg, HALLEY.sklon].flatMap((u) => [Math.cos(u * RAD), Math.sin(u * RAD)]);
export const vProstoru = ([x, y]) => [x * (cO * cw - sO * sw * ci) + y * (-cO * sw - sO * cw * ci), x * (sO * cw + cO * sw * ci) + y * (-sO * sw + cO * cw * ci), x * sw * si + y * cw * si];

// ---------- ohony ----------
// Prach odletí s kometou a pak na něj světlo tlačí: jako by ho Slunce přitahovalo jen (1 − tlak)krát. Dál letí podle téhož zákona jako kometa.
export function let2([x, y], [vx, vy], mu, dt) {
  const r0 = Math.hypot(x, y), w = (x * vx + y * vy) / Math.sqrt(mu), al = 2 / r0 - (vx * vx + vy * vy) / mu, q = Math.sqrt(mu); let X = (q * dt) / r0, C, S, r;
  for (let i = 0; i < 60; i++) {
    const z = al * X * X, s = Math.sqrt(Math.abs(z)); if (z > 1e-6) { C = (1 - Math.cos(s)) / z; S = (s - Math.sin(s)) / s ** 3; } else if (z < -1e-6) { C = (Math.cosh(s) - 1) / -z; S = (Math.sinh(s) - s) / s ** 3; } else { C = 1 / 2; S = 1 / 6; }
    r = X * X * C + w * X * (1 - z * S) + r0 * (1 - z * C); const d = (q * dt - (X ** 3 * S + w * X * X * C + r0 * X * (1 - z * S))) / r; X += d; if (Math.abs(d) < 1e-10) break;
  }
  const f = 1 - (X * X * C) / r0, g = dt - (X ** 3 * S) / q; return [f * x + g * vx, f * y + g * vy];
}
export const TLAKY = Array.from({ length: 14 }, (_, i) => 0.06 + i * 0.058), STARI = 60; // síla světla proti přitažlivosti a nejstarší kreslený prach ve dnech
export const zrnko = (den, stari, tlak) => { const q = poloha(den - stari); return let2(q.p, q.v, MU * (1 - tlak), stari); };
export const svetlo = (r) => 1 / (r * r); // kolikrát víc světla než u Země
export const VODA = 3; // AU: zhruba odsud se voda z ledu vypařuje naplno
export const cinnost = (r) => (r > 4 ? 0 : Math.min(1, svetlo(r) / svetlo(1)) * Math.min(1, 4 - r)); // jen pro kresbu
export const plyn = (r) => 1.05 * Math.sqrt(Math.min(1, cinnost(r))); // délka plynného ohonu v modelu, AU; jen naznačená

// ---------- skok ----------
export const TIHA = { zeme: 9.81, mesic: 1.62 }, HMOTNOST = 9.98e12, STRED = 2000, G = 6.674e-11; // kometa 67P jako koule, skáče se 2 km od středu
export const vyskok = (v, g) => (v * v) / (2 * g);
export const uniknout = Math.sqrt((2 * G * HMOTNOST) / STRED), tihaKomety = (G * HMOTNOST) / STRED ** 2;
export function naKomete(v) { const m = G * HMOTNOST, k = m / STRED - (v * v) / 2; if (k <= 0) return null; const R = m / k, x = STRED / R; return { vyska: R - STRED, cas: 2 * Math.sqrt(R ** 3 / (2 * m)) * (Math.acos(Math.sqrt(x)) + Math.sqrt(x * (1 - x))) }; }

// ---------- ostatní ----------
export const ODRAZI = { snih: 0.85, mesic: 0.12, uhli: 0.04, kometa: 0.04 };
export const sediva = (x) => { const y = Math.max(0, Math.min(1, x)); return y <= 0.0031308 ? 12.92 * y : 1.055 * y ** (1 / 2.4) - 0.055; }; // jas → hodnota na obrazovce
export const MERITKO = { jadro: 10, koma: 100000, ohon: 100000000 }; // km; dohromady s jádrem velkým 1 cm
export const NAVRATY = [1531, 1607, 1682, 1759, 1835, 1910, 1986, 2061];
export const JADRA = { halley: ['Halleyova', 15], borrelly: ['Borrelly', 8], tempel: ['Tempel 1', 7.6], wild: ['Wild 2', 5], '67p': ['67P', 4.3], hartley: ['Hartley 2', 2.3] };
export const VODY = { more: 1, stare: 5.3 / 1.56, nove: 1.4 }; // kolikrát víc těžkého vodíku než v moři; nové číslo je střed rozmezí 1,2 až 1,6 a kreslí se šrafovaně
export const OORT = [2000, 100000], KUIPER = [30, 50], SVETLO_AU = 0.0057755; // AU; dny, za které světlo urazí 1 AU
