import { podil, NUKLIDY } from '../../radioaktivita/kod/vypocet.js';
export { NB, cislo } from '../../atom/kod/vypocet.js';

// ---------- stárnutí použitého paliva: čtyři látky a jejich poločasy v letech ----------
export const LATKY = [['stroncium 90', 29], ['cesium 137', NUKLIDY.cesium.T], ['americium 241', 432], ['plutonium 239', 24100]];
export const ROKY = [0, 10, 30, 100, 300, 1000, 3000, 10000, 30000, 100000, 300000]; // zastávky posuvníku
export const zbyde = (T, let_) => 100 * podil(let_ / T); // kolik procent atomů ještě zbývá

// ---------- havárie na časové ose: rok, místo, stupeň INES ----------
export const HAVARIE = [
  { rok: 1977, kde: 'Jaslovské Bohunice', zeme: 'Československo', ines: 4 }, { rok: 1979, kde: 'Three Mile Island', zeme: 'USA', ines: 5 },
  { rok: 1986, kde: 'Černobyl', zeme: 'Sovětský svaz', ines: 7 }, { rok: 2011, kde: 'Fukušima', zeme: 'Japonsko', ines: 7 },
];

// ---------- dva reaktory: co se stane, když výkon trochu stoupne (zjednodušený model) ----------
// Víc tepla udělá z vody víc páry. Změna výkonu je úměrná výkonu a tomu, o kolik je nad rovnováhou: P′ = a · P · (P − 100) / 100.
export const ZACATEK = 110, STROP = 1000, SKLON = { vver: -0.9, rbmk: 0.6 }; // a za sekundu
export const vykonPo = (typ, t) => { const j = 1 / 100 + (1 / ZACATEK - 1 / 100) * Math.exp(SKLON[typ] * t); return j <= 1 / STROP ? STROP : 1 / j; };
export const KONEC = 5; // sekund

// ---------- dávka z Černobylu u nás a oběti na vyrobenou elektřinu ----------
export const DAVKA = { cernobyl: [0.26, 0.4], priroda: 3 }; // mSv za první rok, mSv každý rok
export const OBETI = [['uhlí', 25, '25 až 29'], ['zemní plyn', 3, 'asi 3'], ['jádro', 0.05, 'méně než 0,1']]; // lidí na 1 TWh
