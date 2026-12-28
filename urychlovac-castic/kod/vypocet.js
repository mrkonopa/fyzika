export { NB, cislo } from '../../atom/kod/vypocet.js';

// ---------- částice v poli (náboj doopravdy, zrychlení a poloměr zvolené, aby byl děj vidět) ----------
export const CASTICE = { proton: { q: 1, a: 90, r: 135 }, elektron: { q: -1, a: 340, r: 60 }, neutron: { q: 0, a: 0, r: 0 } };
export const DESKY = 270, VLET = 200; // polovina vzdálenosti desek, rychlost při vletu
export const konecDeje = (pole, c) => (pole === 'elektricke' ? 2.6 : ((CASTICE[c].q ? Math.PI * CASTICE[c].r + 200 : 560) / VLET)); // za kolik sekund děj skončí, aby částice zůstala na obrázku
// mezi deskami: částice čeká uprostřed, pole ji rozjede podle náboje, na desce se zastaví
export const vElektrickem = (c, t) => { const { q, a } = CASTICE[c]; return Math.max(-DESKY, Math.min(DESKY, (q * a * t * t) / 2)); };
// v magnetickém poli, které míří od nás: letí doprava, kladná zatáčí nahoru, záporná dolů, mimo pole letí rovně
export function vMagnetickem(c, t) {
  const { q, r } = CASTICE[c], s = VLET * t; if (!q) return [s, 0];
  if (s <= Math.PI * r) return [r * Math.sin(s / r), q * r * (1 - Math.cos(s / r))];
  return [-(s - Math.PI * r), 2 * q * r];
}

// ---------- lineární: trubice se prodlužují, protože částice je pořád rychlejší ----------
export const TRUBIC = 6, L1 = 0.42; // délka první trubice; energie roste s každým skokem stejně, rychlost jako odmocnina
export const delkaTrubice = (n) => L1 * Math.sqrt(n);
export const zacatek = (n) => { let x = 0; for (let i = 1; i < n; i++) x += delkaTrubice(i); return x; }; // kde začíná trubice n
export function linearni(t) { // t v dobách letu jednou trubicí: každou trubicí letí stejně dlouho
  const n = Math.floor(t) + 1, f = t - Math.floor(t); return n > TRUBIC ? zacatek(TRUBIC + 1) + (t - TRUBIC) * delkaTrubice(TRUBIC + 1) : zacatek(n) + f * delkaTrubice(n);
}
export const kladna = (n, t) => (n + Math.floor(t + 0.5)) % 2 === 0; // napětí se otočí, když je částice uprostřed trubice: trubice, ze které vyletí, je kladná a ta před ní záporná

// ---------- cyklotron: každá půlotáčka trvá stejně, poloměr roste jako odmocnina z počtu skoků ----------
export const SKOKU = 14, R1 = 0.47, MEZERA = 0.26, SKOK = 0.12; // skok přes mezeru zabere 0,12 doby půlotáčky (ve skutečnosti mnohem míň)
export const polomer = (n) => R1 * Math.sqrt(n);
const X = [0]; for (let n = 1; n <= SKOKU; n++) X.push(X[n - 1] + (n % 2 ? -1 : 1) * 2 * polomer(n)); const STRED = (X[SKOKU] + X[SKOKU - 1]) / 2; for (let n = 0; n <= SKOKU; n++) X[n] -= STRED;
export function cyklotron(t) { // [x podél mezery, z napříč], při pohledu shora obíhá po směru hodin
  const n = Math.floor(t) + 1, f = t - Math.floor(t), st = n % 2 ? 1 : -1, r = polomer(Math.min(n, SKOKU));
  if (f < SKOK || n > SKOKU) { const d = n > SKOKU ? (t - SKOKU) * Math.PI * polomer(SKOKU) : (f / SKOK) * MEZERA; return [X[Math.min(n - 1, SKOKU)], st * (d - MEZERA / 2)]; }
  const u = ((f - SKOK) / (1 - SKOK)) * Math.PI; return [X[n - 1] - st * r * (1 - Math.cos(u)), st * (MEZERA / 2 + r * Math.sin(u))];
}
export const predni = (t) => Math.floor(t + 0.5 - SKOK / 2) % 2 === 1; // je přední duant (z > 0) kladný? při skoku dopředu musí být záporný
export const DOBA = SKOKU + 0.75; // pak se vypustí další částice

// ---------- srážka: z energie vzniknou částice, náboj se zachová (dva protony mají dohromady 2) ----------
export function srazka(cislo) {
  let s = 1000 + cislo * 7919; const nah = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const zapornych = 5 + Math.floor(nah() * 4), neutralnich = 3 + Math.floor(nah() * 3), nabite = [...Array(zapornych + 2).fill(1), ...Array(zapornych).fill(-1)], N = nabite.length;
  const stopy = nabite.map((q, i) => ({ q, uhel: ((i * 0.618 * 360) % 360) + nah() * 20, sklon: (nah() - 0.5) * 1.5, r: 1.2 + 1.8 * nah(), mion: false })); stopy[0].mion = true; stopy[zapornych + 2].mion = true; // jeden kladný a jeden záporný mion
  for (let i = 0; i < neutralnich; i++) stopy.push({ q: 0, uhel: (((N + i) * 0.618 * 360) % 360) + nah() * 20, sklon: (nah() - 0.5) * 1.5, r: Infinity, mion: false });
  return stopy;
}

// ---------- LHC ----------
export const LHC = { obvod: 27, pi: 3.14, rychlost: 300000 }; // km, km za sekundu
export const prumer = LHC.obvod / LHC.pi, obehu = LHC.rychlost / LHC.obvod;
