export { NB, cislo } from '../../atom/kod/vypocet.js';

// ---------- co se slučuje: počty protonů a neutronů ----------
export const JADRA = { deuterium: [1, 1], tritium: [1, 2], helium: [2, 2], neutron: [0, 1] };
export const NEUTRONU = 14.1 / 17.6; // jakou část energie odnese neutron

// ---------- teploty v milionech °C ----------
export const TEPLOTY = [['povrch Slunce', 0.0055, 'asi 5 500 °C'], ['střed Slunce', 15, '15 milionů °C'], ['plazma v tokamaku', 150, '150 milionů °C']];

// ---------- dvě kladná jádra letí proti sobě (zjednodušeno na odpuzování podle vzdálenosti) ----------
// r je vzdálenost středů, v rychlost přibližování; odpuzování K / r², když se jádra dotknou, sloučí se
export const START = 10, DOTYK = 1, K = 2.5;
export const potrebna = Math.sqrt(2 * K * (1 / DOTYK - 1 / START)); // nejmenší rychlost, při které se dotknou
export const nejbliz = (v) => Math.max(DOTYK, 1 / (1 / START + (v * v) / (2 * K))); // kam nejblíž doletí
export function krokSrazky({ r, v, stav }, dt) { // stav: leti, slouceno, odraz
  if (stav === 'slouceno' || (stav === 'odraz' && r >= START)) return { r, v, stav };
  const N = Math.max(1, Math.ceil(dt / 0.0005)), h = dt / N;
  for (let i = 0; i < N; i++) { v -= ((K / (r * r)) * h) / 2; r -= v * h; if (r <= DOTYK) return { r: DOTYK, v, stav: 'slouceno' }; v -= ((K / (r * r)) * h) / 2; if (v < 0) stav = 'odraz'; if (stav === 'odraz' && r >= START) return { r: START, v, stav }; }
  return { r, v, stav };
}
export const RYCHLOST = (x) => 0.6 + (x / 100) * 2.4; // posuvník 0 až 100

// ---------- ITER a JET ----------
export const ITER = { dovnitr: 50, ven: 500 }; // MW tepla
export const JET = 69; // MJ za pět sekund
export const kWh = (MJ) => MJ / 3.6;
