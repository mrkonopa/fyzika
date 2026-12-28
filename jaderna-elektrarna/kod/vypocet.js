import { VYROBA, ROK } from '../../elektrarny/kod/data.js';
export { NB, cislo } from '../../atom/kod/vypocet.js';
export { ROK };

// ---------- reaktor VVER 1000 v Temelíně (tabulka ČEZ) ----------
// pohled shora na aktivní zónu: šestiúhelník s osmi místy na hraně, šest rohů chybí; třetí údaj říká, jestli tam v modelu zajíždí tyč
export const HORKA = 10; // od kolika procent výkonu popisujeme vodu z reaktoru jako horkou
export const MISTA = []; for (let q = -7; q <= 7; q++) for (let r = -7; r <= 7; r++) { const s = -q - r, k = [q, r, s].map(Math.abs); if (Math.max(...k) <= 7 && k.filter((x) => x === 7).length < 2) MISTA.push([q + r / 2, (r * Math.sqrt(3)) / 2, (((q - r) % 3) + 3) % 3 === 0]); }

// ---------- řízení reaktoru: zjednodušený model, výkon v procentech, zasunutí tyčí 0 až 1 ----------
// V polovině je rovnováha. Hlouběji tyče pohltí víc neutronů a výkon klesá, výš naopak roste.
export const ROVNOVAHA = 0.5, RYCHLOST = 0.9, MEZ = 110, PAD = 2.5; // mez, při které zasáhne ochrana; doba pádu tyčí v sekundách
export const dalsiVykon = (vykon, zasunuti, dt) => Math.min(130, Math.max(0.5, vykon) * Math.exp(RYCHLOST * (ROVNOVAHA - zasunuti) * 2 * dt));
export const smerVykonu = (z) => (Math.abs(z - ROVNOVAHA) < 0.02 ? 'stejne' : z > ROVNOVAHA ? 'klesa' : 'roste');

// ---------- energie: z tepla reaktoru je elektřiny asi třetina (blok v Temelíně, MW) ----------
export const TEPELNY = 3120, ELEKTRICKY = 1125;

// ---------- teplo po vypnutí: kdy, procenta původního výkonu, rozmezí ve zdrojích ----------
export const PO_VYPNUTI = [['za provozu', 100, ''], ['hned po vypnutí', 6.5, '6 až 7 %'], ['za hodinu', 1.5, '1 až 2 %'], ['za den', 0.5, '0,4 až 1 %']];
export const megawattu = (procent) => { const mw = (TEPELNY * procent) / 100; return procent === 100 ? mw : mw > 100 ? Math.round(mw / 50) * 50 : Math.round(mw / 5) * 5; }; // zaokrouhleno, zdroje se liší

// ---------- CO₂ za celý život elektrárny, gramů na 1 kWh (střední hodnoty IPCC) ----------
export const EMISE = [['uhelná', 820], ['plynová', 490], ['sluneční', 48], ['vodní', 24], ['jaderná', 12], ['větrná', 11]];

// ---------- Česko ----------
const celkem = VYROBA.reduce((a, v) => a + v.gwh, 0);
export const PODIL = Math.round((VYROBA.find((v) => v.co === 'jaderne').gwh / celkem) * 100);
