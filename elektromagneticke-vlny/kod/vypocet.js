// Vlny, spektrum, teplotní záření, štěrbiny, hranol a termokamera. Všechna čísla na obrazovkách se počítají tady, zdroje jsou v zdroje.md.
export const NB = '\u00a0';
export const cislo = (x, mist = 1) => { const [c, d] = Math.abs(x).toFixed(mist).split('.'), z = (d || '').replace(/0+$/, ''); return `${x < 0 && +Math.abs(x).toFixed(mist) ? '−' : ''}${c.replace(/\B(?=(\d{3})+(?!\d))/g, NB)}${z ? `,${z}` : ''}`; };
const mez = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), platne = (x, n = 2) => +x.toPrecision(n), mist = (x) => (x >= 10 ? 0 : x >= 1 ? 1 : 2);

// ---------- vlna: λ v metrech ----------
export const C = 299792458, HC = 1.23984198e-6; // rychlost světla v m/s, h·c v eV·m
export const frekvence = (lam) => C / lam, energie = (lam) => HC / lam;
export function delkaText(lam) {
  const x = platne(lam), [q, j] = x >= 1000 ? [1e3, 'km'] : x >= 1 ? [1, 'm'] : x >= 0.01 ? [1e-2, 'cm'] : x >= 1e-3 ? [1e-3, 'mm'] : x >= 1e-6 ? [1e-6, 'µm'] : x >= 1e-9 ? [1e-9, 'nm'] : [1e-12, 'pm'], y = platne(x / q);
  return `${cislo(y, mist(y))}${NB}${j}`;
}
export function frekvenceText(f) {
  const x = platne(f); if (x >= 1e15) { const e = Math.floor(Math.log10(x) + 1e-9), m = platne(x / 10 ** e); return `${cislo(m)}${NB}·${NB}10<sup>${e}</sup>${NB}Hz`; }
  const [q, j] = x >= 1e12 ? [1e12, 'THz'] : x >= 1e9 ? [1e9, 'GHz'] : x >= 1e6 ? [1e6, 'MHz'] : [1e3, 'kHz'], y = platne(x / q); return `${cislo(y, mist(y))}${NB}${j}`;
}
// model vlny v prostoru: 1 dílek je 1 metr, vlna v něm ujede RYCHLOST metrů za sekundu
export const VLNA = { min: 1.5, max: 4, krok: 0.5, start: 3 }, RYCHLOST = 1.5;
export const zpomaleni = Math.round(C / RYCHLOST / 1e8) * 100; // v milionech

// ---------- spektrum ----------
export const OD = 4, DO = -13, DILKU = 20; // posuvník: vlevo 10 km, vpravo 0,1 pm, dvacet dílků na řád
export const zPosuvniku = (v) => 10 ** (OD - v / DILKU), naPosuvnik = (lam) => Math.round((OD - Math.log10(lam)) * DILKU);
export const misto = (lam) => (OD - Math.log10(lam)) / (OD - DO); // 0 vlevo, 1 vpravo
export const DRUHY = [ // od nejdelších vln, `od` je horní hranice vlnové délky v metrech, `typ` příklad, na kterém se posuvník zastaví
  { id: 'radio', od: Infinity, typ: 3 }, { id: 'mikro', od: 1, typ: 0.12 }, { id: 'infra', od: 1e-3, typ: 1e-5 }, { id: 'svetlo', od: 7.5e-7, typ: 5.5e-7 }, { id: 'uv', od: 3.8e-7, typ: 3e-7 }, { id: 'rtg', od: 1e-8, typ: 5e-11 }, { id: 'gama', od: 1e-11, typ: 1e-12 },
];
export const druh = (lam) => { let i = 0; while (i < DRUHY.length - 1 && lam <= DRUHY[i + 1].od * (1 + 1e-9)) i++; return i; };
const PRIROVNANI = [[3000, 'celé město'], [300, 'velký kopec'], [40, 'fotbalové hřiště'], [6, 'dům'], [2.5, 'auto'], [0.8, 'člověk'], [0.2, 'školní pravítko'], [0.05, 'dlaň'], [8e-3, 'nehet'], [2e-3, 'zrnko rýže'], [2e-4, 'zrnko písku'], [3e-5, 'tloušťka vlasu'], [4e-6, 'červená krvinka'], [3.5e-7, 'bakterie'], [3e-8, 'virus'], [3e-9, 'velká molekula'], [3e-10, 'malá molekula'], [5e-11, 'atom'], [0, 'zlomek atomu']];
export const prirovnani = (lam) => PRIROVNANI.find(([od]) => lam >= od * (1 - 1e-9))[1];

// ---------- barvy: vlnová délka v nanometrech ----------
export const VIDET = [380, 750];
const BARVY = [[450, 'fialová'], [485, 'modrá'], [500, 'azurová'], [565, 'zelená'], [590, 'žlutá'], [625, 'oranžová'], [Infinity, 'červená']];
export const jmenoBarvy = (nm) => BARVY.find(([d]) => nm < d)[1];
// přibližná barva na monitoru, na krajích viditelného pásma tmavne
export function rgb(nm) {
  const [r, g, b] = nm < 440 ? [(440 - nm) / 60, 0, 1] : nm < 490 ? [0, (nm - 440) / 50, 1] : nm < 510 ? [0, 1, (510 - nm) / 20] : nm < 580 ? [(nm - 510) / 70, 1, 0] : nm < 645 ? [1, (645 - nm) / 65, 0] : [1, 0, 0];
  const s = nm < 420 ? 0.45 + (0.55 * (nm - 380)) / 40 : nm > 700 ? 0.45 + (0.55 * (750 - nm)) / 50 : 1; return [r, g, b].map((x) => Math.round(255 * (mez(x) * mez(s, 0.45, 1)) ** 0.8));
}
export const barvaVlny = (nm) => `rgb(${rgb(mez(nm, ...VIDET)).join(', ')})`;
// tentýž odstín na bílém pozadí: světlé barvy ztmavené, aby byly vidět i zezadu třídy
export const naBilem = (nm) => { const q = rgb(mez(nm, ...VIDET)), svit = 0.2126 * q[0] + 0.7152 * q[1] + 0.0722 * q[2], k = Math.min(1, 125 / svit); return `rgb(${q.map((x) => Math.round(x * k)).join(', ')})`; };

// ---------- hranol: rovnostranný, lom podle Snellova zákona, rozdíl indexů je schválně zvětšený ----------
export const HRANOL = { strana: 2.6, vstup: 0.46, uhel: 0.33, n: [1.58, 1.46] }; // kde na levé stěně paprsek vstoupí (díl od spodku), sklon paprsku nahoru, index pro 380 a 750 nm
export const index = (nm) => HRANOL.n[0] + ((HRANOL.n[1] - HRANOL.n[0]) * (nm - VIDET[0])) / (VIDET[1] - VIDET[0]);
const lom = ([dx, dy], [nx, ny], q) => { const c = -(dx * nx + dy * ny), k = 1 - q * q * (1 - c * c); if (k < 0) return null; const s = q * c - Math.sqrt(k); return [q * dx + s * nx, q * dy + s * ny]; };
export function paprsek(nm) { // body: vstup, výstup a směry; počátek je uprostřed základny
  const a = HRANOL.strana, h = (a * Math.sqrt(3)) / 2, n = index(nm), vstup = [-a / 2 + (a / 2) * HRANOL.vstup, h * HRANOL.vstup], pred = [Math.cos(HRANOL.uhel), Math.sin(HRANOL.uhel)], uvnitr = lom(pred, [-Math.sqrt(3) / 2, 0.5], 1 / n);
  // pravá stěna: x·√3/2 + y/2 = a·√3/4
  const N = [Math.sqrt(3) / 2, 0.5], t = ((a * Math.sqrt(3)) / 4 - vstup[0] * N[0] - vstup[1] * N[1]) / (uvnitr[0] * N[0] + uvnitr[1] * N[1]), vystup = [vstup[0] + uvnitr[0] * t, vstup[1] + uvnitr[1] * t];
  return { vstup, pred, uvnitr, vystup, po: lom(uvnitr, [-N[0], -N[1]], n) };
}

// ---------- teplotní záření: Planckův zákon ----------
const C2 = 0.0143877688, SIGMA_C1 = 15 / Math.PI ** 4; // druhá vyzařovací konstanta v m·K
export const KELVIN = 273.15, VLAKNO = 2400, SLUNCE = 5500, WOLFRAM = 3422; // °C
export const planck = (nm, c) => { const x = C2 / (nm * 1e-9 * (c + KELVIN)); return 1 / (nm ** 5 * Math.expm1(x)); };
export const vrchol = (c) => 2897.771955e3 / (c + KELVIN); // vlnová délka v nm, na které těleso září nejvíc (Wienův zákon)
// jaký díl energie připadne na viditelné světlo 400 až 700 nm
export function podil(c, od = 400, doo = 700) { const T = c + KELVIN, x1 = C2 / (doo * 1e-9 * T), x2 = C2 / (od * 1e-9 * T), n = 400, k = (x2 - x1) / n; let s = 0; for (let i = 0; i <= n; i++) { const x = x1 + i * k; s += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * (x ** 3 / Math.expm1(x)); } return (SIGMA_C1 * s * k) / 3; }
export const zar = (c) => (c < 600 ? 'nesvítí' : c < 1100 ? 'rudě' : c < 1800 ? 'oranžově' : c < 3000 ? 'žlutobíle' : 'bíle');

// ---------- žárovka a LED se stejným světlem 800 lm ----------
export const ZAROVKA = { klasicka: 60, led: 9 };

// ---------- štěrbiny: rozměry v dílcích kresby, vlnová délka v kresbě je úměrná skutečné ----------
export const POKUS = { d: 130, a: 34, L: 340, pul: 225, lam: (nm) => nm / 32 }; // rozestup středů, šířka štěrbiny, vzdálenost stínítka, půlka výšky stínítka
const sinc2 = (x) => (Math.abs(x) < 1e-9 ? 1 : (Math.sin(Math.PI * x) / (Math.PI * x)) ** 2);
export function jas(y, sterbin, nm) { // 0 až 1 podle místa na stínítku
  const { d, a, L } = POKUS, l = POKUS.lam(nm), obalka = (s) => sinc2((a * (y - s)) / Math.hypot(L, y - s) / l); if (sterbin === 1) return obalka(0);
  return sinc2((a * y) / Math.hypot(L, y) / l) * Math.cos((Math.PI * (Math.hypot(L, y + d / 2) - Math.hypot(L, y - d / 2))) / l) ** 2;
}
// kam dopadne i-tý foton: náhodně, ale častěji tam, kde je jas větší
const nahoda = (n) => { let t = (n * 0x6d2b79f5 + 0x9e3779b9) | 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export function dopady(kolik, sterbin, nm) { const v = []; for (let i = 0, k = 0; v.length < kolik; i++, k += 3) { const y = (2 * nahoda(k) - 1) * POKUS.pul; if (nahoda(k + 1) < jas(y, sterbin, nm)) v.push([nahoda(k + 2), y]); } return v; }

// ---------- fotoefekt na zinku ----------
export const ZINEK = 4.3; // výstupní práce v eV
export const SVETLA = { cervene: 650, modre: 450, uv: 254 }; // nm
export const fotonu = (s) => energie(SVETLA[s] * 1e-9), vyrazi = (s) => fotonu(s) > ZINEK;

// ---------- termokamera: barva podle teploty ve °C, rozsah 0 až 90 ----------
const PALETA = [[0, 12, 8, 60], [0.22, 92, 18, 128], [0.42, 196, 38, 92], [0.62, 240, 104, 24], [0.82, 252, 200, 40], [1, 255, 252, 214]];
export const ROZSAH = [0, 90];
export function termo(c) { const u = mez((c - ROZSAH[0]) / (ROZSAH[1] - ROZSAH[0])), i = Math.max(1, PALETA.findIndex(([x]) => u <= x)), a = PALETA[i - 1], b = PALETA[i], t = (u - a[0]) / (b[0] - a[0]); return `rgb(${[1, 2, 3].map((k) => Math.round(a[k] + (b[k] - a[k]) * t)).join(' ')})`; }
export const POKOJ = { zed: 20, okno: 8, kuze: 33, obleceni: 27, vlasy: 25, stul: 21, napoj: 4 }; // °C
