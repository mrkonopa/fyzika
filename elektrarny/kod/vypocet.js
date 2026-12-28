// Energie vody v horní nádrži, setrvačník a podíly elektráren. Všechna čísla na obrazovkách se počítají tady.
import { VYROBA } from './data.js';
export const NB = '\u00a0', G = 10; // N/kg, jak se počítá ve škole
export const cislo = (x, mist = 1) => { const [c, d] = Math.abs(x).toFixed(mist).split('.'), z = (d || '').replace(/0+$/, ''); return `${x < 0 ? '−' : ''}${c.replace(/\B(?=(\d{3})+(?!\d))/g, NB)}${z ? `,${z}` : ''}`; };

export const DLOUHE_STRANE = { spad: 510, objem: 2.7e6, vykon: 650e6 }; // m, m³, W (zdroj ČEZ, zaokrouhleno)
export const polohova = (objem, vyska) => objem * 1000 * G * vyska; // J, 1 m³ vody má 1 000 kg
export const naKWh = (j) => j / 3.6e6;
export const MOBIL = 15; // Wh na jedno nabití
export const mobilu = (j) => j / 3600 / MOBIL;
export const doba = (j, vykon) => j / vykon / 3600; // hodiny

// Ocelový setrvačník 1,5 t: při 3 000 otáčkách za minutu 9,15 kWh, energie roste s druhou mocninou otáček
export const SETRVACNIK = { otacky: 3000, energie: 9.15 };
export const pohybova = (otacky) => SETRVACNIK.energie * (otacky / SETRVACNIK.otacky) ** 2;

// podíly v celých procentech, dohromady vyjde 100
const celkem = VYROBA.reduce((a, v) => a + v.gwh, 0);
export const PODILY = VYROBA.map((v) => ({ ...v, podil: Math.round((v.gwh / celkem) * 100) }));
export const PRVNI_DVA = PODILY.filter((v) => ['tepelne', 'jaderne'].includes(v.co)).reduce((a, v) => a + v.podil, 0);

// Kolik procent vložené elektřiny úložiště vrátí (od, do), zdroje v zdroje.md
export const UCINNOST = { voda: [75, 75], baterie: [80, 90], setrvacnik: [85, 90], vzduch: [42, 71] };
