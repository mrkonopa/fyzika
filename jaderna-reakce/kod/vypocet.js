import { NB, cislo } from '../../atom/kod/vypocet.js';
export { shluk, protony, NB, cislo } from '../../atom/kod/vypocet.js';

// ---------- tři typy jaderných reakcí: [značka, název, protony, neutrony, kolikrát] ----------
export const REAKCE = {
  stepeni: { jmeno: 'štěpení', pred: [['n', 'neutron', 0, 1, 1], ['U', 'uran 235', 92, 143, 1]], po: [['Ba', 'baryum 141', 56, 85, 1], ['Kr', 'krypton 92', 36, 56, 1], ['n', '3 neutrony', 0, 1, 3]] },
  fuze: { jmeno: 'fúze', pred: [['H', 'deuterium', 1, 1, 1], ['H', 'tritium', 1, 2, 1]], po: [['He', 'helium 4', 2, 2, 1], ['n', 'neutron', 0, 1, 1]] },
  premena: { jmeno: 'přeměna', pred: [['Ra', 'radium 226', 88, 138, 1]], po: [['Rn', 'radon 222', 86, 136, 1], ['He', 'částice alfa', 2, 2, 1]] },
};
export const soucet = (strana) => strana.reduce(([z, a], [, , p, n, k]) => [z + k * p, a + k * (p + n)], [0, 0]); // protony a nukleony dohromady

// ---------- hmotnost před štěpením a po něm, v atomových hmotnostních jednotkách ----------
export const HMOTNOSTI = { n: 1.00866, U: 235.04393, Ba: 140.91440, Kr: 91.92617 };
export const PREDTIM = HMOTNOSTI.n + HMOTNOSTI.U, POTOM = HMOTNOSTI.Ba + HMOTNOSTI.Kr + 3 * HMOTNOSTI.n;
// 1 kg uranu 235: jedno štěpení uvolní asi 200 MeV, tuna měrného uhlí je 29,3 GJ
const AVOGADRO = 6.02214e23, MEV = 1.602177e-13, SVETLO = 2.998e8;
export const ENERGIE_KG = ((1000 / HMOTNOSTI.U) * AVOGADRO * 200 * MEV), UHLI_TUN = Math.round(ENERGIE_KG / 29.3e9 / 100) * 100, ZMIZI_GRAMU = (ENERGIE_KG / SVETLO ** 2) * 1000;

// ---------- řetězová reakce: jádra v mřížce, každé má čas, kdy se rozštěpí ----------
export const KROKU = 6, KONEC = KROKU + 0.9, TYCE = [[-2, -0.5], [0, 0.5], [2, -0.5], [-1, -1.5], [1, 1.5], [-1, 1.5], [1, -1.5]];
let s = 11; const nahoda = () => { s = (s * 48271) % 2147483647; return s / 2147483647; };
export const JADRA = []; for (let x = 0; x < 6; x++) for (let y = 0; y < 5; y++) for (let z = 0; z < 5; z++) JADRA.push([x - 2.5, y - 2, z - 2].map((q) => q + (nahoda() - 0.5) * 0.3));
const dal = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
// rezim 'volna': dva neutrony ze tří trefí další jádro; 'rizena': trefí jen jeden, dva pohltí tyče
export function strom(rezim) {
  const kdy = JADRA.map(() => Infinity), neutrony = [], stred = JADRA.reduce((m, j, i) => (dal(j, [0.3, 0, 0]) < dal(JADRA[m], [0.3, 0, 0]) ? i : m), 0), volna = rezim === 'volna';
  kdy[stred] = 1; neutrony.push({ od: 0, do: 1, z: [-4.6, 0.3, 0.6], kam: JADRA[stred], cil: stred }); let ted = [stred];
  for (let g = 1; g <= KROKU; g++) {
    const dalsi = [];
    for (const i of ted) {
      const z = JADRA[i], volne = JADRA.map((j, k) => k).filter((k) => kdy[k] === Infinity).sort((a, b) => dal(JADRA[a], z) - dal(JADRA[b], z)), trefi = g < KROKU ? volne.slice(0, volna ? 2 : 1) : [];
      for (const k of trefi) { kdy[k] = g + 1; dalsi.push(k); neutrony.push({ od: g, do: g + 1, z, kam: JADRA[k], cil: k }); }
      if (g === KROKU) continue;
      const tyce = [...TYCE].sort((a, b) => Math.hypot(a[0] - z[0], a[1] - z[2]) - Math.hypot(b[0] - z[0], b[1] - z[2]));
      if (volna) { const u = i * 2.39996, w = Math.sin(i * 1.7) * 0.8, c = Math.cos(w); neutrony.push({ od: g, do: g + 1.6, z, kam: [z[0] + 5 * c * Math.cos(u), z[1] + 5 * Math.sin(w), z[2] + 5 * c * Math.sin(u)], cil: 'ven' }); }
      else for (const [t, dy] of [[tyce[0], 0.45], [tyce[1], -0.35]]) neutrony.push({ od: g, do: g + 0.8, z, kam: [t[0], z[1] + dy, t[1]], cil: 'tyc' });
    }
    ted = dalsi;
  }
  return { kdy, neutrony };
}
export const STROMY = { volna: strom('volna'), rizena: strom('rizena') };
export const vlna = (rezim, t) => { const g = Math.min(KROKU, Math.floor(t + 1e-9)); return g < 1 ? 0 : rezim === 'volna' ? 2 ** (g - 1) : 1; }; // kolik jader se štěpí v právě probíhající vlně
export const celkem = (rezim, t) => STROMY[rezim].kdy.filter((k) => k <= t + 1e-9).length;

// ---------- řízení: kolik neutronů z každého štěpení způsobí další ----------
export const ZACATEK = 100, VLN = 8, NAHORU = 1000;
export const pocty = (k) => Array.from({ length: VLN + 1 }, (_, g) => ZACATEK * k ** g);
export const verdikt = (k) => (Math.abs(k - 1) < 0.01 ? 'stejne' : k < 1 ? 'hasne' : 'roste');

// ---------- zpomalování neutronu srážkami s vodíkem ve vodě: každá srážka sebere v průměru tolik, že z energie zbyde e-tina ----------
export const SRAZEK = 18, RYCHLY = 19560, POMALY = 2.2; // km/s: neutron 2 MeV a neutron 0,025 eV
export const rychlost = (n) => Math.max(POMALY, RYCHLY * Math.exp(-n / 2));
export const rychlostSlovy = (v) => `${v >= 1000 ? cislo(Math.round(v / 100) * 100, 0) : v >= 100 ? cislo(Math.round(v / 10) * 10, 0) : v >= 10 ? cislo(v, 0) : cislo(v, 1)}${NB}km/s`;

// ---------- jaderné hlavice na začátku roku 2026 (odhad SIPRI a FAS) ----------
export const HLAVIC = 12200, VELMOCI = 0.86, OSTATNI = ['Čína', 'Francie', 'Velká Británie', 'Indie', 'Pákistán', 'Izrael', 'Severní Korea'];
