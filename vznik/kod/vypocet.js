// Výpočty k hodině Vznik vesmíru. Prameny čísel jsou v zdroje.md.
export { cislo } from '../../spolecne/kod/cisla.js';

export const STARI = 13.8, HMOTA = 0.315, ENERGIE = 0.685; // miliardy let a podíly z měření sondy Planck
export const C = 299792, HUBBLE = 70, SVETELNY = 3.2616; // km/s, km/s na megaparsek, milionů světelných let v megaparseku

// Kolikrát byly vzdálenosti galaxií menší, když vesmíru bylo t miliard let (dnes 1)
const K = Math.asinh(Math.sqrt(ENERGIE / HMOTA));
export const meritko = (t) => Math.cbrt(HMOTA / ENERGIE) * Math.sinh((K * t) / STARI) ** (2 / 3);

// Galaxie v modelu: vzdálenosti dnes v miliardách světelných let
export const GALAXIE = { my: [0, 0, 0], blizka: [1.05, 0.55, 0.3], daleka: [-2.7, 1.1, 0.6] };
export const daleko = (kdo, t, odkud = 'my') => Math.hypot(...GALAXIE[kdo].map((x, i) => x - GALAXIE[odkud][i])) * meritko(t);

// Hubbleův zákon: d v milionech světelných let, rychlost v km/s
export const rychlost = (d) => (HUBBLE / SVETELNY) * d;
export const posunute = (vlna, d) => vlna * (1 + rychlost(d) / C);
export const CARY = [434, 486, 656]; // vodík, nm

// První minuty: na 2 neutrony připadlo 14 protonů
export const PROTONY = 14, NEUTRONY = 2;
export const helium = () => (2 * NEUTRONY) / (PROTONY + NEUTRONY);

// První atomy: stáří vesmíru v tisících let, kdy si jádro chytí elektron, a kdy se světlo rozletí
export const ATOMY = 380, OD = 200, DO = 500;
export const chyceny = (i, t) => Math.max(0, Math.min(1, (t - 300 - 5 * i) / 10)); // 0 = volný, 1 = obíhá u jádra

// Slupky „dívám se daleko“: jen pořadí, velikosti nejsou ve správném poměru. r = vnější, r0 = vnitřní okraj.
export const POLOMER = 100;
export const VRSTVY = [
  { id: 'zareni', nazev: 'nejstarší světlo', r: 100, r0: 93, barva: 0x4aa3d8, jiste: true, povrch: true },
  { id: 'prvni', nazev: 'první galaxie', r: 93, r0: 73, barva: 0xc2502e, jiste: true, dole: true },
  { id: 'galaxie', nazev: 'Andromeda', r: 73, r0: 52, barva: 0x6d5bd0, jiste: true },
  { id: 'hvezdy', nazev: 'nejbližší hvězda', r: 52, r0: 30, barva: 0x3f8f8a, jiste: true, dole: true },
  { id: 'slunce', nazev: 'Slunce', r: 30, r0: 0, barva: 0xffc23d, jiste: true },
];

// Z čeho je tělo: podíly hmotnosti v procentech, zbytek jsou ostatní prvky
export const TELO = [['kyslík', 65], ['uhlík', 18.5], ['vodík', 9.5]];
export function telo(kg) { // celé kilogramy tak, aby součet seděl
  const p = [...TELO.map(([, x]) => x), 100 - TELO.reduce((a, [, x]) => a + x, 0)].map((x) => (x * kg) / 100), d = p.map(Math.floor); let zbyva = Math.round(kg) - d.reduce((a, b) => a + b, 0);
  for (const i of p.map((x, k) => [x - d[k], k]).sort((a, b) => b[0] - a[0]).map(([, k]) => k)) if (zbyva-- > 0) d[i]++;
  return d;
}

// Celá historie vesmíru za jednu vyučovací hodinu
export const MINUT = 45, naMinuty = (miliardOdZacatku) => (miliardOdZacatku / STARI) * MINUT, predLety = (miliard) => naMinuty(STARI - miliard);
export const UDALOSTI = [
  { id: 'tresk', m: 0, jmeno: 'velký třesk' }, { id: 'hvezdy', m: naMinuty(0.15), jmeno: 'první hvězdy' }, { id: 'zeme', m: predLety(4.6), jmeno: 'Slunce a Země' },
  { id: 'zivot', m: predLety(3.5), jmeno: 'první život' }, { id: 'dino', m: predLety(0.066), jmeno: 'konec dinosaurů' }, { id: 'lide', m: predLety(0.0003), jmeno: 'lidé' },
];
export const hodiny = (m) => { const s = Math.min(MINUT * 60, Math.round(m * 60)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
export const zaMinutu = () => (STARI * 1000) / MINUT, zaVterinu = () => zaMinutu() / 60; // miliony let

export const SLOZENI = [['obyčejná hmota', 5], ['temná hmota', 27], ['temná energie', 68]];
