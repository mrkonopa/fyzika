// Čísla a výpočty hodiny Trpasličí planety. Zdroje jsou v trpaslici/zdroje.md.
import { poloha, AU } from '../../spolecne/kod/drahy.js';
export { NB, cislo } from '../../spolecne/kod/cisla.js';
export { AU };

export const PRUMER = { mesic: 3475, pluto: 2377, eris: 2326, makemake: 1430, charon: 1212, ceres: 939 }; // km
export const HAUMEA = [2322, 1704, 1026]; // tři různé rozměry v km (měření z roku 2017), poslední je výška podél osy otáčení
export const HMOTNOST = { zeme: 1, neptun: 17.1, pluto: 0.0022, pas: 0.0197 }, ERIS_KRAT = 1.27; // v hmotnostech Země; Eris proti Plutu
export const OTOCKA = { mesic: 27.3, pluto: 6.387, eris: 15.8, haumea: 3.915 / 24, makemake: 11.41 / 24, ceres: 9.074 / 24 }; // dny; mapa Pluta má nahoře ten pól, při pohledu na který se točí proti směru hodinek

// ---------- od jaké velikosti je těleso kulaté ----------
export const KULATE = 400; // km, zhruba platí pro ledová tělesa
// jak moc je těleso hrbolaté: 1 = brambora, 0 = koule
export const hrbolatost = (km) => { const x = Math.max(0, Math.min(1, (km - 150) / (KULATE - 150))); return 1 - x * x * (3 - 2 * x); };
export const PODOBNA = [[11, 'jádro Halleyovy komety', 'velké'], [396, 'Mimas, měsíc Saturnu', 'velký'], [939, 'Ceres', 'velká']];

// ---------- dráhy trpaslíků: poloosa v AU, výstřednost, sklon, uzel, argument perihelia, střední anomálie (stupně), den, ke kterému platí ----------
const JD = (jd) => (jd - 2440587.5) * 86400000, rad = Math.PI / 180;
export const PRVKY = {
  ceres: [2.77, 0.0785, 10.6, 80.3, 73.6, 291.4, JD(2459600.5)],
  haumea: [43.116, 0.19642, 28.2137, 122.167, 239.041, 218.205, JD(2459200.5)],
  makemake: [45.499, 0.1604, 29.002, 79.441, 296.065, 170.497, JD(2461000.5)],
  eris: [67.69, 0.437, 44.18, 36.02, 151.66, 205.11, JD(2461000.5)],
};
export const rokLet = (kdo) => PRVKY[kdo][0] ** 1.5; // třetí Keplerův zákon
const bod = ([a, e, i, n, w], M) => { let E = M + e * Math.sin(M); for (let k = 0; k < 12; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); const x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E), [cw, sw, cu, su, cs, ss] = [w, n, i].flatMap((u) => [Math.cos(u * rad), Math.sin(u * rad)]); return [(cw * cu - sw * su * cs) * x + (-sw * cu - cw * su * cs) * y, (cw * su + sw * cu * cs) * x + (-sw * su + cw * cu * cs) * y, sw * ss * x + cw * ss * y]; };
export const kde = (kdo, cas) => (PRVKY[kdo] ? bod(PRVKY[kdo], (PRVKY[kdo][5] + (360 * (cas - PRVKY[kdo][6])) / (rokLet(kdo) * 365.25 * 86400000)) * rad) : poloha(kdo, cas)); // [x, y, z] v AU
export const okruh = (kdo, n = 120) => Array.from({ length: n + 1 }, (_, i) => bod(PRVKY[kdo], (i / n) * 2 * Math.PI));
export const casRoku = (r) => Date.UTC(Math.floor(r), 0, 1) + (r % 1) * 365.25 * 86400000, DNES = Date.UTC(2027, 0, 1);
export const dalka = (kdo, cas) => Math.hypot(...kde(kdo, cas)); // od Slunce v AU
export const OBJEV = 1930.13, OBEH_PLUTA = 248; // Pluto našli 18. února 1930
export const dilObehu = (rok) => (rok - OBJEV) / OBEH_PLUTA;

// ---------- let sondy New Horizons ----------
export const START = 2006 + 18 / 365.25, U_JUPITERU = 2007 + 58 / 365.25, U_PLUTA = 2015 + 194 / 365.25, LET = U_PLUTA - START; // 19. 1. 2006, 28. 2. 2007, 14. 7. 2015
export const sonda = (rok) => { const [a, b, u] = rok < U_JUPITERU ? [kde('zeme', casRoku(START)), kde('jupiter', casRoku(U_JUPITERU)), (rok - START) / (U_JUPITERU - START)] : [kde('jupiter', casRoku(U_JUPITERU)), kde('pluto', casRoku(U_PLUTA)), (rok - U_JUPITERU) / (U_PLUTA - U_JUPITERU)]; return a.map((x, i) => x + (b[i] - x) * u); };
export const PLUTO_ZEME = (() => { const [a, b] = ['pluto', 'zeme'].map((k) => kde(k, casRoku(U_PLUTA))); return Math.hypot(...a.map((x, i) => x - b[i])) * AU; })(); // miliony km v den průletu
export const autem = (kmh) => (PLUTO_ZEME * 1e6) / kmh / 24 / 365.25; // roky

// ---------- led v srdci Pluta: jedna obrátka trvá asi půl milionu let ----------
export const OBRATKA = 500000;

// ---------- vrstvy Pluta, poloměry v km ----------
export const POLOMER = PRUMER.pluto / 2;
export const VRSTVY = [
  { id: 'led', nazev: 'ledová kůra', r: POLOMER, r0: 1000, barva: 0xcfe0ec, povrch: true, jiste: true },
  { id: 'ocean', nazev: 'možná oceán', r: 1000, r0: 850, barva: 0x2f77b5, jiste: false },
  { id: 'jadro', nazev: 'kamenné jádro', r: 850, r0: 0, barva: 0x9a6a45, jiste: true, dole: true },
];

// ---------- Pluto a Charon ----------
export const DVOJICE = { dalka: 19600, den: 6.387, podil: 0.122 }; // km, dny na oběh i otočku, kolikrát je Charon lehčí
export const STRED = (DVOJICE.dalka * DVOJICE.podil) / (1 + DVOJICE.podil); // společný střed: km od středu Pluta
export const uhelDvojice = (dny) => (360 * dny) / DVOJICE.den;
export const otocekHaumey = (hodin) => hodin / (OTOCKA.haumea * 24);
