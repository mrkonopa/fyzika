// Jediné místo, kde je fyzika hodiny o galaxiích. Model, kresby i test berou čísla odsud. Zdroje jsou v zdroje.md.
import { cislo } from '../../spolecne/kod/cisla.js';
export { cislo };
export const C = 299792.458; // rychlost světla v km/s
export const KPC = 3261.56; // kolik světelných let má kiloparsek
export const DRAHA = { prumer: 100000, tloustka: 1000, slunce: 26000, obeh: 230 }; // Mléčná dráha: světelné roky, oběh Slunce v milionech let
export const R0 = DRAHA.slunce / KPC, OKRAJ = DRAHA.prumer / 2 / KPC; // v kiloparsecích

// ---------- otáčení Galaxie ----------
// Hvězdy mimo střed letí všechny zhruba stejně rychle, takže blíž ke středu oběhnou dřív. Ramena a příčka se točí jako celek, pomaleji než Slunce.
export const VZOR = 0.75; // kolikrát je vzor ramen pomalejší než Slunce; za dva oběhy Slunce udělá 1,5 otočky, a je tedy zase stejný
export const otocka = (r, t) => (2 * Math.PI * t * R0) / (DRAHA.obeh * Math.max(r, 2)); // úhel v radiánech za t milionů let
export const vzor = (t) => (2 * Math.PI * t * VZOR) / DRAHA.obeh;
export const SKLON = Math.tan((12 * Math.PI) / 180), RAMENO0 = 5; // jak moc se ramena rozvíjejí; kde Slunci v zákrytu leží rameno Štít–Kentaur (kpc)
export const PRICKA = (28 * Math.PI) / 180; // o kolik je příčka natočená od spojnice Slunce–střed
export const fazeRamene = (r, b, t = 0) => 4 * (b - vzor(t) + Math.log(r / RAMENO0) / SKLON); // 0 = střed ramene
export const rameno = (r, b, t = 0) => { const f = fazeRamene(r, b, t); return (0.5 + 0.5 * Math.cos(f)) * (0.74 + 0.26 * Math.cos(f / 2)); };
export const poloha = (r, b) => [-r * Math.sin(b), r * Math.cos(b)]; // x, z při pohledu od severu; Slunce je na začátku na kladné ose z, točí se po směru hodin

// ---------- rychlost oběhu: co svítí, a co se naměřilo ----------
const G = 4.301e-6; // kpc · (km/s)² / hmotnost Slunce
export const viditelna = (r) => 1.0e10 * (r / (r + 0.3)) ** 2 + 5.5e10 * (1 - (1 + r / 2.6) * Math.exp(-r / 2.6)); // hmota hvězd a plynu do vzdálenosti r
export const zVidet = (r) => Math.sqrt((G * viditelna(r)) / r);
export const namereno = (r) => 229 - 1.7 * (r - 8.1); // měření hvězd družicí Gaia, 5 až 25 kpc od středu
export const obezna = (r, k) => { const a = zVidet(r) ** 2, q = Math.max(r, 5), m = Math.max(0, namereno(q) ** 2 - zVidet(q) ** 2) * Math.min(1, r / 5) ** 2; return Math.sqrt(a + k * m); }; // k = kolik temné hmoty přidáme (1 = sedí s měřením)
export const temnaHmota = (r, k) => (k * Math.max(0, obezna(r, 1) ** 2 - zVidet(r) ** 2) * r) / G;

// ---------- jak dlouho letí světlo (v sekundách) ----------
const ROK = 365.25 * 86400;
export const KROKY_SVETLA = [
  ['zeme', 40075 / C], ['mesic', 384400 / C], ['slunce', 149597871 / C], ['neptun', (30.07 * 149597871) / C], ['voyager', 86400],
  ['hvezda', 4.246 * ROK], ['stred', DRAHA.slunce * ROK], ['andromeda', 2.5e6 * ROK],
];
export const SVETLO = Object.fromEntries(KROKY_SVETLA);

// ---------- blikající hvězda v Andromedě ----------
export const CEFEIDA = { perioda: 31.4, dalka: 2.5e6 };
export const jas = (d) => (CEFEIDA.dalka / d) ** 2; // kolikrát by svítila víc než na snímku, kdyby byla d světelných let daleko
export const blika = (t) => { const f = ((t / CEFEIDA.perioda) % 1 + 1) % 1; return f < 0.25 ? 0.4 + 0.6 * (0.5 - 0.5 * Math.cos((Math.PI * f) / 0.25)) : 0.4 + 0.6 * (1 - (f - 0.25) / 0.75) ** 1.3; }; // rychle zjasní, pomalu slábne

// ---------- sousedé: vzdálenost a průměr ve světelných letech ----------
export const SOUSEDE = { velky: { d: 160000, p: 32000 }, maly: { d: 200000, p: 19000 }, andromeda: { d: 2.5e6, p: 152000 }, trojuhelnik: { d: 2.73e6, p: 61000 } };
export const TALIR = 25; // průměr talíře v cm, který zastupuje Mléčnou dráhu
export const naTaliri = (d) => (d / DRAHA.prumer) * TALIR; // cm

// ---------- políčko oblohy na snímku dalekohledu Hubble ----------
export const POLE = { sirka: 2.4, galaxii: 10000, mesic: 31 }; // úhlové minuty

// ---------- srážka dvou galaxií ----------
// Středy obou galaxií se přitahují a brzdí o sebe, hvězdy letí v jejich společné gravitaci. Hvězdy se navzájem nepřitahují, to je zjednodušení.
const nahoda = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
export const GAL = [{ m: 1, a: 0.24, r: 1.0, smer: [0.25, 0.94, 0.22], barva: 0 }, { m: 1.15, a: 0.27, r: 1.15, smer: [-0.62, 0.72, 0.3], barva: 1 }];
export const SNIMKU = 121;
export function srazka(n = 5200, KROKU = 5) {
  const nah = nahoda(77), N = n * 2, x = new Float64Array(N * 3), v = new Float64Array(N * 3), snimky = [], stredy = [];
  // dva středy: začátek daleko od sebe, míří těsně vedle sebe
  const s = [[-2.45, 0.1, -0.42], [2.13, -0.08, 0.37]], u = [[0.3, 0, 0.16], [-0.3 / 1.15, 0, -0.16 / 1.15]];
  GAL.forEach((g, j) => {
    const [a, b, c] = g.smer, d = Math.hypot(a, b, c), o = [a / d, b / d, c / d], e = Math.hypot(o[1], o[0]), p = [o[1] / e, -o[0] / e, 0], q = [o[1] * p[2] - o[2] * p[1], o[2] * p[0] - o[0] * p[2], o[0] * p[1] - o[1] * p[0]];
    for (let i = 0; i < n; i++) {
      let r, f; do { r = (nah() < 0.3 ? -0.09 * Math.log(1 - nah()) : g.r * Math.sqrt(nah())) + 0.02; f = 2 * Math.PI * nah(); } while (r > g.r || (r > 0.2 && nah() > 0.25 + 0.75 * (0.5 + 0.5 * Math.cos(2 * f + 5.5 * Math.log(r))) ** 2)); const h = (nah() - 0.5) * 0.05, w = Math.sqrt((g.m * r * r) / (r * r + g.a * g.a) ** 1.5), k = (j * n + i) * 3;
      for (let y = 0; y < 3; y++) { x[k + y] = s[j][y] + r * (Math.cos(f) * p[y] + Math.sin(f) * q[y]) + h * o[y]; v[k + y] = u[j][y] + w * (-Math.sin(f) * p[y] + Math.cos(f) * q[y]); }
    }
  });
  const dt = 0.125 / KROKU, sily = (z, jen, o) => { o[0] = o[1] = o[2] = 0; for (let j = 0; j < 2; j++) { if (j === jen) continue; const g = GAL[j], a = s[j][0] - z[0], b = s[j][1] - z[1], c = s[j][2] - z[2], d = a * a + b * b + c * c + g.a * g.a, k = g.m / (d * Math.sqrt(d)); o[0] += a * k; o[1] += b * k; o[2] += c * k; } return o; };
  const f = [0, 0, 0], uloz = () => { snimky.push(Float32Array.from(x)); stredy.push(s.map((q) => [...q])); };
  uloz();
  for (let i = 1; i < SNIMKU; i++) {
    for (let k = 0; k < KROKU; k++) {
      const a = [0, 1].map((j) => { const p = GAL[1 - j], d = s[1 - j].map((y, c) => y - s[j][c]), l = d.reduce((y, c) => y + c * c, 0) + 0.12, w = p.m / (l * Math.sqrt(l)), rel = u[j].map((y, c) => y - u[1 - j][c]), br = 0.16 * Math.exp(-l / 0.75) * (p.m / 2.15); return d.map((y, c) => y * w - rel[c] * br * 2); });
      for (let j = 0; j < 2; j++) for (let c = 0; c < 3; c++) { u[j][c] += a[j][c] * dt; s[j][c] += u[j][c] * dt; }
      for (let q = 0; q < N * 3; q += 3) { const X = [x[q], x[q + 1], x[q + 2]]; sily(X, -1, f); for (let c = 0; c < 3; c++) { v[q + c] += f[c] * dt; x[q + c] += v[q + c] * dt; } }
    }
    uloz();
  }
  return { n, snimky, stredy, rozestup: stredy.map(([a, b]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])) };
}
