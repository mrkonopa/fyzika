// Čísla a vzorce hodiny o Merkuru. Zdroje jsou v zdroje.md, přepočítává je tests/merkur.cjs.
export { NB, cislo, datum, DEN } from '../../spolecne/kod/cisla.js';

export const TEPLOTA = { den: 430, noc: -180 }; // °C, jako v pracovním listu
export const PRUMER = { zeme: 12756, merkur: 4879, mesic: 3475 }; // km

// ---------- vrstvy (poloměry v km) ----------
export const POLOMER = 2440;
export const VRSTVY = [
  { id: 'kura', nazev: 'kůra', r: 2440, r0: 2405, barva: 0x8d8378, jiste: true, povrch: true },
  { id: 'plast', nazev: 'plášť', r: 2405, r0: 2020, barva: 0xc77a3c, jiste: true },
  { id: 'jadro', nazev: 'tekuté jádro', r: 2020, r0: 1000, barva: 0xf0b429, jiste: true, dole: true },
  { id: 'vnitrni', nazev: 'pevný střed', r: 1000, r0: 0, barva: 0x8d99a6, jiste: false },
];

// ---------- útes Carnegie: výřez mapy ----------
export const UTES = { km: 164, dno: -3.6, vyska: 2, delka: 270, snezka: 1.6 };

// ---------- Slunce v kráteru u pólu ----------
// Osa Merkuru je skoro kolmá k dráze, v poledne proto Slunce stojí 90° − zeměpisná šířka nad obzorem.
export const KRATER = { hloubka: 1, prumer: 5 }; // poměr zvolený pro kresbu
export const vyskaSlunce = (sirka) => 90 - sirka;
export const stin = (sirka) => Math.min(KRATER.prumer, KRATER.hloubka * Math.tan((sirka * Math.PI) / 180)); // kam v poledne dosáhne stín okraje
export const VECNY_STIN = (Math.atan(KRATER.prumer / KRATER.hloubka) * 180) / Math.PI;

// ---------- merkurské roky ----------
export const ROK = { zeme: 365, merkur: 88 }; // dny
export const merkurskych = (roku) => (roku * ROK.zeme) / ROK.merkur;
