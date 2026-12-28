import { NB, cislo } from '../../atom/kod/vypocet.js';
export { shluk, protony, NB, cislo } from '../../atom/kod/vypocet.js';

// ---------- přeměny jader: kolik protonů a neutronů je v jádře před přeměnou a po ní ----------
export const PREMENY = {
  alfa: { jmeno: 'alfa', pred: ['U', 'uran 238', 92, 146], po: [['Th', 'thorium 234', 90, 144]], ven: { p: 2, n: 2, e: 0 } },
  beta: { jmeno: 'beta', pred: ['C', 'uhlík 14', 6, 8], po: [['N', 'dusík 14', 7, 7]], ven: { p: 0, n: 0, e: 1 } },
  gama: { jmeno: 'gama', pred: ['Ba', 'baryum 137', 56, 81], po: [['Ba', 'baryum 137', 56, 81]], ven: { p: 0, n: 0, e: 0 } },
  neutrony: { jmeno: 'neutrony', pred: ['U', 'uran 236', 92, 144], po: [['Ba', 'baryum 141', 56, 85], ['Kr', 'krypton 92', 36, 56]], ven: { p: 0, n: 3, e: 0 } },
};

// ---------- poločas přeměny ----------
const MILION = 1e6, MILIARDA = 1e9;
export const NUKLIDY = {
  radon: { jmeno: 'radon 222', zn: 'Rn', A: 222, Z: 86, T: 3.8, cas: 'den', kde: 'Uniká ze země do domů.' },
  jod: { jmeno: 'jod 131', zn: 'I', A: 131, Z: 53, T: 8, cas: 'den', kde: 'Léčí se jím štítná žláza.' },
  cesium: { jmeno: 'cesium 137', zn: 'Cs', A: 137, Z: 55, T: 30, cas: 'rok', kde: 'Uniklo při havárii v Černobylu.' },
  radium: { jmeno: 'radium 226', zn: 'Ra', A: 226, Z: 88, T: 1600, cas: 'rok', kde: 'Našli ho Curieovi ve smolinci.' },
  uhlik: { jmeno: 'uhlík 14', zn: 'C', A: 14, Z: 6, T: 5700, cas: 'rok', kde: 'Je ve všem živém.' },
  uran235: { jmeno: 'uran 235', zn: 'U', A: 235, Z: 92, T: 700 * MILION, cas: 'rok', kde: 'Je v palivu jaderných elektráren.' },
  uran238: { jmeno: 'uran 238', zn: 'U', A: 238, Z: 92, T: 4.5 * MILIARDA, cas: 'rok', kde: 'Je v horninách, třeba v žule.' },
};
const TVARY = { den: ['den', 'dny', 'dní', 'dne'], rok: ['rok', 'roky', 'let', 'roku'] };
// doba se správným skloňováním: 1 den, 3 dny, 8 dní, 3,8 dne, 700 milionů let
export function doba(x, cas) {
  const t = TVARY[cas]; if (x >= MILIARDA) return `${cislo(x / MILIARDA, 1)}${NB}miliardy${NB}let`; if (x >= MILION) return `${cislo(x / MILION, 0)}${NB}milionů${NB}let`;
  const z = Math.round(x * 10) / 10, cele = Number.isInteger(z); return `${cislo(z, cele ? 0 : 1)}${NB}${cele ? (z === 1 ? t[0] : z > 1 && z < 5 ? t[1] : t[2]) : t[3]}`;
}
export const podil = (kolikPolocasu) => 2 ** -kolikPolocasu; // jaká část jader zbývá
export const JADER = 512, STRANA = 8, KONEC = 6; // kostka 8 × 8 × 8 jader, sledujeme 6 poločasů
export const zbyva = (x) => Math.round(JADER * podil(x));
export const KDY = Array.from({ length: JADER }, (_, k) => (k === JADER - 1 ? Infinity : -Math.log2((JADER - 0.5 - k) / JADER))); // kdy se přemění k-té jádro v pořadí
// které jádro je kolikáté na řadě: stálá „náhoda“
export const PORADI = (() => { let s = 7; const q = () => { s = (s * 48271) % 2147483647; return s / 2147483647; }, a = Array.from({ length: JADER }, (_, i) => i); for (let i = JADER - 1; i > 0; i--) { const j = Math.floor(q() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();

// ---------- záření gama a tloušťka stínění ----------
export const LATKY = { olovo: { jmeno: 'olovo', pul: 0.7, barva: '#5d6873' }, ocel: { jmeno: 'ocel', pul: 1.6, barva: '#9aa6b2' }, beton: { jmeno: 'beton', pul: 4.8, barva: '#cbbfa8' } }; // tloušťka v cm, za kterou je záření cesia 137 poloviční
export const projde = (latka, cm) => 100 * 2 ** (-cm / LATKY[latka].pul); // kolik ze sta

// ---------- stáří podle uhlíku 14 ----------
export const OTZI = 5300, STARI_MAX = 30000;
export const zbylyUhlik = (let_) => 100 * podil(let_ / NUKLIDY.uhlik.T); // v procentech

// ---------- odkud máme záření (odhad SÚRO z let 1998 až 2003, v procentech) ----------
export const DAVKY = [['radon v domech', 49], ['záření gama ze země', 17], ['kosmické záření', 14], ['lékařství', 11], ['látky v našem těle', 9], ['všechno ostatní', 0.5]];

// ---------- příklady: kolik poločasů uplynulo a co zbylo ----------
export const PRIKLADY = [
  { nuklid: 'jod', otazka: 'V nemocnici mají 800 mg jodu\u00a0131. Kolik ho zbude za 24 dní?', polocasu: 3, od: 800, jednotka: 'mg', postup: '24 : 8 = 3 poločasy', vysledek: 'Zbude 100 mg.' },
  { nuklid: 'cesium', otazka: 'Cesium\u00a0137 uniklo z Černobylu v roce 1986. Kdy ho zbude osmina?', polocasu: 3, postup: '3 · 30 = 90 let', vysledek: 'V roce 2076.' },
  { nuklid: 'uhlik', otazka: 'V kosti zbyla jen čtvrtina uhlíku\u00a014. Jak je stará?', polocasu: 2, postup: '2 · 5 700 = 11 400', vysledek: 'Asi 11 400 let.' },
];
