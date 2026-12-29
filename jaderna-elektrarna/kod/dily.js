// Díly rozkládacího reaktoru v pořadí, v jakém se vyndávají. r = poloměr, y = dno dílu ve složeném reaktoru, h = výška.
// cesta = kudy díl projede, posuny [x, y, z] proti složenému reaktoru; jako jeřáb: nahoru, do strany (víko dozadu), dolů
import { MISTA as ZONA } from './vypocet.js';

// svazků tyčí je 61 jako v Temelíně: 55 v pravidelné síti a šest u kraje, vždy pootočených o 60°; skutečné rozmístění je jiné
const U_KRAJE = [0, 1, 2, 3, 4, 5].map((i) => Math.atan2(Math.sqrt(3) / 2, 6.5) + (i * Math.PI) / 3).map((u) => [Math.sqrt(43) * Math.cos(u), Math.sqrt(43) * Math.sin(u)]);
export const MISTA = ZONA.map(([x, y, tyc]) => [x, y, tyc || U_KRAJE.some(([a, b]) => Math.hypot(a - x, b - y) < 0.01)]);
export const NADOBA = { r: 2.11, vnitrni: 1.93, h: 4.9 };
export const NAD = 5.05; // tak vysoko musí být dno dílu, aby minulo okraj nádoby
const ven = (y, x, dno) => [[0, 0, 0], [0, NAD - y, 0], [x, NAD - y, 0], [x, dno - y, 0]];
export const DILY = [
  { id: 'viko', r: 2.25, y: 4.92, h: 1.9, cesta: [[0, 0, 0], [0, 0.6, 0], [0, 1.35, -4.4]] },
  { id: 'trubky', r: 1.6, y: 3.2, h: 1.7, cesta: ven(3.2, -4.9, 0.1) },
  { id: 'palivo', r: 1.68, y: 0.9, h: 2.2, cesta: ven(0.9, 4.8, 0.1) },
  { id: 'tyce', r: 1.52, y: 0.9, h: 3.95, cesta: [[4.8, -0.8, 0], [4.8, 1.8, 0]], v: 'palivo' }, // tyče zůstávají v článcích, vyjedou s nimi a vytáhnou se až potom
  { id: 'sachta', r: 1.76, y: 0.4, h: 3.45, cesta: ven(0.4, -4.9, 2.5) },
];
export const KROKU = DILY.length;

const zjemni = (s) => s * s * (3 - 2 * s), mez = (x) => Math.min(1, Math.max(0, x)), delka = (a, b) => Math.hypot(...a.map((q, i) => q - b[i]));
export const hotovo = (i, t) => mez(t - i); // jak daleko je i-tý díl, 0 = uvnitř, 1 = na svém místě
export function poloha(d, t) {
  const i = DILY.indexOf(d), s = hotovo(i, t); if (d.v && !s) return poloha(DILY.find((q) => q.id === d.v), t);
  const C = d.cesta, useky = C.slice(1).map((q, j) => delka(q, C[j])); let u = zjemni(s) * useky.reduce((a, b) => a + b, 0);
  for (let j = 0; j < useky.length; j++) { if (u <= useky[j]) { const f = useky[j] ? u / useky[j] : 0; return C[j].map((q, k) => q + f * (C[j + 1][k] - q)); } u -= useky[j]; }
  return [...C.at(-1)];
}
export const zvetseni = (t) => 1.28 - 0.28 * zjemni(mez(t)); // složený reaktor je blíž, při vyjíždění víka se obraz oddálí
