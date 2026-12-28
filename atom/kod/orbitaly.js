// Orbitaly atomu vodíku. Délky jsou v Bohrových poloměrech, osa y míří nahoru, z k divákovi.
// Hustota pravděpodobnosti je součin části podle vzdálenosti f(r) a druhé mocniny části podle směru q(směr).
const ORB = {
  s1: { f: (r) => Math.exp(-2 * r), q: () => 1, laloky: [] },
  s2: { f: (r) => (2 - r) ** 2 * Math.exp(-r), q: () => 1, laloky: [] },
  p2x: { f: (r) => r * r * Math.exp(-r), q: ([x]) => x, vrchol: 2, laloky: [[1, 0, 0], [-1, 0, 0]] },
  p2: { f: (r) => r * r * Math.exp(-r), q: ([, y]) => y, vrchol: 2, laloky: [[0, 1, 0], [0, -1, 0]] },
  p2z: { f: (r) => r * r * Math.exp(-r), q: ([, , z]) => z, vrchol: 2, laloky: [[0, 0, 1], [0, 0, -1]] },
  d3: { f: (r) => r ** 4 * Math.exp((-2 * r) / 3), q: ([x, y]) => x * x - y * y, vrchol: 6, laloky: [[1, 0, 0], [0, 1, 0], [-1, 0, 0], [0, -1, 0]] },
};
// co jde na obrazovce vybrat: ze kterých orbitalů se skládá a po kolika elektronech v nich je
export const VYBER = { s1: { z: ['s1'], dosah: 3.4 }, p2: { z: ['p2'], dosah: 9.6 }, d3: { z: ['d3'], dosah: 19 }, neon: { z: ['s1', 's2', 'p2x', 'p2', 'p2z'], dosah: 9.6 } };
export const HLEDANI = [1, 3, 10, 30, 100, 300, 1000, 3000], JISTOTA = 0.9; // kolikrát elektron hledáme; bublina ho obsahuje v 9 případech z 10
const KONEC = 45, DILKU = 4500;

// stálá „náhoda“, aby oblak vypadal pokaždé stejně
const nahoda = (seme) => () => { seme = (seme + 0x6d2b79f5) | 0; let t = Math.imul(seme ^ (seme >>> 15), 1 | seme); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pamet = new Map(), jednou = (klic, f) => { if (!pamet.has(klic)) pamet.set(klic, f()); return pamet.get(klic); };
// podíl případů, kdy je elektron blíž než r
const soucty = (o) => jednou(`soucty ${o}`, () => { const s = new Float64Array(DILKU + 1), h = KONEC / DILKU; for (let i = 1; i <= DILKU; i++) { const r = (i - 0.5) * h; s[i] = s[i - 1] + r * r * ORB[o].f(r); } return s.map((x) => x / s[DILKU]); });
const vzdalenost = (o, u) => { const s = soucty(o); let a = 0, b = DILKU; while (b - a > 1) { const m = (a + b) >> 1; if (s[m] < u) a = m; else b = m; } return ((a + (u - s[a]) / (s[b] - s[a] || 1)) * KONEC) / DILKU; };
export const hustota = (o, [x, y, z]) => { const r = Math.hypot(x, y, z) || 1e-9; return ORB[o].f(r) * ORB[o].q([x / r, y / r, z / r]) ** 2; };
// n náhodně nalezených míst elektronu v orbitalu
const najdi = (o, n, seme) => { const q = nahoda(seme), ven = []; while (ven.length < n) { const z = 2 * q() - 1, u = 2 * Math.PI * q(), s = Math.sqrt(1 - z * z), d = [s * Math.cos(u), s * Math.sin(u), z]; if (q() > ORB[o].q(d) ** 2) continue; const r = vzdalenost(o, q()); ven.push(d.map((x) => x * r)); } return ven; };
// místa pro celý výběr; u neonu se střídají orbitaly, protože v každém jsou 2 elektrony
export const mista = (co) => jednou(`mista ${co}`, () => { const { z } = VYBER[co], n = HLEDANI.at(-1), po = z.map((o, i) => najdi(o, Math.ceil(n / z.length), 11 + 7 * i)); return Array.from({ length: n }, (_, i) => po[i % z.length][Math.floor(i / z.length)]); });

// ---------- bublina: plocha, uvnitř které elektron najdeme v 9 případech z 10 ----------
export const polomer = (o) => vzdalenost(o, JISTOTA); // koule
const hranice = (o) => jednou(`hranice ${o}`, () => najdi(o, 20000, 5).map((p) => hustota(o, p)).sort((a, b) => a - b)[Math.round(20000 * (1 - JISTOTA))]);
const pulenim = (f, a, b) => { for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (f(m)) a = m; else b = m; } return (a + b) / 2; };
// bod na povrchu laloku: t jde od špičky (0) přes okraj (půl) až k jádru (1), beta dokola kolem osy
function naLaloku(o, osa, t, beta) {
  const { f, q, vrchol } = ORB[o], znam = Math.sign(q(osa)), T = hranice(o), [i, j] = osa[0] ? [[0, 1, 0], [0, 0, 1]] : osa[1] ? [[1, 0, 0], [0, 0, 1]] : [[1, 0, 0], [0, 1, 0]];
  const smer = (a) => osa.map((x, k) => x * Math.cos(a) + Math.sin(a) * (i[k] * Math.cos(beta) + j[k] * Math.sin(beta))), okraj = pulenim((a) => { const x = znam * q(smer(a)); return x > 0 && f(vrchol) * x * x > T; }, 0, Math.PI / 2), d = smer(okraj * Math.sin(Math.PI * t)), G = q(d) ** 2; // lalok končí, než vlna změní znaménko
  const r = Math.abs(t - 0.5) < 1e-6 ? vrchol : t < 0.5 ? pulenim((x) => f(x) * G > T, vrchol, KONEC) : pulenim((x) => f(x) * G <= T, 0, vrchol); return d.map((x) => x * r);
}
// síť jednoho laloku pro 3D: body a trojúhelníky
export const sit = (o, k, radku = 36, sloupcu = 48) => jednou(`sit ${o} ${k}`, () => {
  const osa = ORB[o].laloky[k], body = [naLaloku(o, osa, 0, 0)], troj = []; for (let i = 1; i < radku; i++) for (let j = 0; j < sloupcu; j++) body.push(naLaloku(o, osa, i / radku, (2 * Math.PI * j) / sloupcu)); body.push(naLaloku(o, osa, 1, 0));
  const c = (i, j) => 1 + (i - 1) * sloupcu + (j % sloupcu), zad = body.length - 1; for (let j = 0; j < sloupcu; j++) { troj.push(0, c(1, j), c(1, j + 1), zad, c(radku - 1, j + 1), c(radku - 1, j)); for (let i = 1; i < radku - 1; i++) troj.push(c(i, j), c(i + 1, j), c(i + 1, j + 1), c(i, j), c(i + 1, j + 1), c(i, j + 1)); }
  return { body, troj };
});
export const laloku = (o) => ORB[o].laloky.length;
// obrys v rovině obrázku pro kresbu bez 3D
export const obrys = (o) => ORB[o].laloky.filter((a) => !a[2]).map((osa) => [0, Math.PI].flatMap((beta, k) => Array.from({ length: 41 }, (_, i) => naLaloku(o, osa, (k ? 40 - i : i) / 40, beta).slice(0, 2))));
