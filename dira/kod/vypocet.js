// Výpočty k hodině o černé díře. Velikosti v metrech, hmotnosti v násobcích Slunce, u světla v násobcích poloměru díry (horizontu).
export { cislo } from '../../spolecne/kod/cisla.js';

export const GM = 1.32712440018e20, C = 299792458, AU = 1.495978707e11, ROK = 365.25 * 86400, G0 = 9.80665, rad = Math.PI / 180;
// poloměr horizontu nerotující díry (Schwarzschild 1916)
export const polomer = (m) => (2 * GM * m) / C ** 2;
export const unik = (m, r) => Math.sqrt((2 * GM * m) / r);
export const TELESA = { zeme: { jm: 'Země', m: 3.0034896e-6, r: 6.371e6 }, slunce: { jm: 'Slunce', m: 1, r: 6.957e8 } };
// stlačení 0 až 1: poloměr klesá pokaždé na stejný díl, na konci je přesně na hranici
export const stlacene = (k, s) => { const t = TELESA[k]; return t.r * (polomer(t.m) / t.r) ** s; };

// ---------- světlo u nerotující díry, poloměr horizontu = 1 ----------
export const KRUH = 1.5, KRIT = Math.sqrt(27) / 2; // kde světlo krouží a jak daleko vedle musí mířit, aby se zachytilo (stín)
// zrychlení, se kterým má rovinná dráha přesně tvar dráhy světla: −1,5 h² r / r⁵ (h = zacílení); k = 0 ohyb vypne
const zrych = (x, y, hh, k) => { const r2 = x * x + y * y, a = (-1.5 * k * hh) / (r2 * r2 * Math.sqrt(r2)); return [a * x, a * y]; };
export function paprsek(b, { k = 1, od = 12, po = 14.5, krok = 0.02 } = {}) {
  const Z = 400; let x = -Z, y = b, u = 1, v = 0; const hh = b * b, body = []; // letí z velké dálky, zapisuje se až od začátku obrázku
  let uhel = 0, minule = Math.atan2(y, x), nejbliz = Infinity;
  for (let i = 0; i < 40000; i++) {
    const r = Math.hypot(x, y), h = krok * (r > od ? (r / od) ** 2 : Math.min(1, Math.max(0.12, (r - 1) * 0.5))); if (r < nejbliz) nejbliz = r;
    if (r <= 1) return { body, konec: 'pohlti', nejbliz: 1, obehu: Math.abs(uhel) / (2 * Math.PI) };
    if (i && r > Math.max(po, Math.abs(b) + 1) && x * u + y * v > 0) return { body, konec: 'leti', nejbliz, odklon: Math.abs(uhel) - Math.PI + Math.atan2(Math.abs(b), Z) + doKonce(x, y, u, v), obehu: Math.abs(uhel) / (2 * Math.PI) };
    const a = zrych(x, y, hh, k), b1 = zrych(x + (h / 2) * u, y + (h / 2) * v, hh, k), c1 = zrych(x + (h / 2) * (u + (h / 2) * a[0]), y + (h / 2) * (v + (h / 2) * a[1]), hh, k), d1 = zrych(x + h * (u + (h / 2) * b1[0]), y + h * (v + (h / 2) * b1[1]), hh, k);
    x += h * u + ((h * h) / 6) * (a[0] + b1[0] + c1[0]); y += h * v + ((h * h) / 6) * (a[1] + b1[1] + c1[1]); u += (h / 6) * (a[0] + 2 * b1[0] + 2 * c1[0] + d1[0]); v += (h / 6) * (a[1] + 2 * b1[1] + 2 * c1[1] + d1[1]);
    const t = Math.atan2(y, x); let d = t - minule; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; uhel += d; minule = t;
    const p = body[body.length - 1]; if (x > -od - 0.3 && (!p || Math.hypot(x - p[0], y - p[1]) > 0.08)) body.push([x, y]);
  }
  return { body, konec: 'krouzi', nejbliz, obehu: Math.abs(uhel) / (2 * Math.PI) };
}
// kolik úhlu ještě zbývá, než paprsek doletí do nekonečna
const doKonce = (x, y, u, v) => Math.acos(Math.min(1, (x * u + y * v) / (Math.hypot(x, y) * Math.hypot(u, v))));

// ---------- tabulka pro 3D model ----------
// Pro oko ve vzdálenosti D a pro každý úhel od středu díry: převrácená vzdálenost u = 1/r v každém místě dráhy a celkový odklon.
export const SLOUPCU = 256, UVNITR = 134, VENKU = 250, RADKU = UVNITR + VENKU, FI = 3 * Math.PI, NEJ = 1.25;
export const uhelStinu = (D, k) => { const b = 1.5 * k > 1 ? k * KRIT : 1 / Math.sqrt(1 - k); return Math.asin((b * Math.sqrt(1 - k / D)) / D); };
// řádky tabulky jsou nejhustší u okraje stínu, kde se dráhy mění nejrychleji
export const uhelRadku = (i, a) => (i < UVNITR ? a * (1 - (1 - i / (UVNITR - 1)) ** 3) : a + (NEJ - a) * ((i - UVNITR) / (VENKU - 1)) ** 3);
export function draha(alfa, D, k, zapis) { // jedna dráha od oka; vrátí úhel, ve kterém odletí do nekonečna, nebo 0 (pohlcená)
  const h = FI / (SLOUPCU - 1), P = 2, dh = h / P, f = (u) => -u + 1.5 * k * u * u; let u = 1 / D, w = (u * Math.sqrt(1 - k * u)) / Math.tan(Math.max(1e-4, alfa)), ven = 0, dovnitr = false;
  for (let j = 0; j < SLOUPCU; j++) {
    zapis?.(j, u);
    for (let q = 0; q < P; q++) {
      if (dovnitr) { u = Math.min(4, u * (1 + 2 * dh)); continue; } if (ven) { u = Math.max(-2, u + dh * w); continue; }
      const k1 = f(u), k2 = f(u + (dh / 2) * w), k3 = f(u + (dh / 2) * w + (dh * dh / 4) * k1), k4 = f(u + dh * w + (dh * dh / 2) * k2), u0 = u;
      u += dh * w + ((dh * dh) / 6) * (k1 + k2 + k3); w += (dh / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
      if (u >= 1) dovnitr = true; else if (u <= 0) ven = (j + (q + u0 / (u0 - u)) / P) * h;
    }
  }
  return dovnitr ? 0 : ven || FI;
}
// barva a jas plynu: teplota podle vzdálenosti, u středu největší
export const DISK = [3, 11];

// ---------- hvězdy kolem středu Galaxie ----------
// [velká poloosa v obloukových vteřinách, výstřednost, sklon, uzel, pericentrum, rok průletu, doba oběhu]; S2 GRAVITY 2019, ostatní Gillessen 2017
export const HVEZDY = {
  s2: [0.1251, 0.8843, 133.91, 228.07, 66.25, 2018.379, 16.0518], s38: [0.1416, 0.8201, 171.1, 101.06, 17.99, 2003.19, 19.2], s55: [0.1078, 0.7209, 150.1, 325.5, 331.5, 2009.34, 12.8],
  s9: [0.2724, 0.644, 82.41, 156.6, 150.6, 1976.71, 51.3], s12: [0.2987, 0.8883, 33.56, 230.1, 317.9, 1995.59, 58.9], s13: [0.2641, 0.425, 24.7, 74.5, 245.2, 2004.86, 49], s14: [0.2863, 0.9761, 100.59, 226.38, 334.59, 2000.12, 55.3],
};
export const DALKA = 8178; // parseků ke středu Galaxie (GRAVITY 2019)
export const poloosa = (k) => HVEZDY[k][0] * DALKA; // v AU, protože 1″ ve vzdálenosti 1 pc je 1 AU
export const zvaz = (k) => poloosa(k) ** 3 / HVEZDY[k][6] ** 2; // třetí Keplerův zákon: hmotnost středu ve Sluncích
// poloha na obloze: x na východ, y na sever, z od nás; všechno v obloukových vteřinách
export function misto(k, rok, E0) {
  const [a, e, i, uz, pe, T, P] = HVEZDY[k], M = ((((rok - T) / P) % 1) + 1) % 1 * 2 * Math.PI; let E = E0 ?? M + e * Math.sin(M); if (E0 === undefined) { if (e > 0.8) E = Math.PI; for (let n = 0; n < 30; n++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); }
  const X = a * (Math.cos(E) - e), Y = a * Math.sqrt(1 - e * e) * Math.sin(E), w = pe * rad, u = uz * rad, s = i * rad, cw = Math.cos(w), sw = Math.sin(w), cu = Math.cos(u), su = Math.sin(u), cs = Math.cos(s), ss = Math.sin(s);
  const sever = (cw * cu - sw * su * cs) * X + (-sw * cu - cw * su * cs) * Y, vychod = (cw * su + sw * cu * cs) * X + (-sw * su + cw * cu * cs) * Y, od = sw * ss * X + cw * ss * Y;
  return { x: vychod, y: sever, z: od, r: a * (1 - e * Math.cos(E)) };
}
export const rychlost = (k, rok) => { const m = zvaz(k), r = misto(k, rok).r * DALKA * AU; return Math.sqrt(GM * m * (2 / r - 1 / (poloosa(k) * AU))); };

// ---------- dalekohled: jak drobnou věc rozliší ----------
export const VLNA = 0.0013, MIKRO = (rad / 3600) * 1e-6, PRSTENEC = 42; // vlna 1,3 mm, prstenec M87* měří 42 miliontin vteřiny
export const rozliseni = (d) => VLNA / d / MIKRO;

// ---------- čas a natahování ----------
export const tempo = (r) => Math.sqrt(1 - 1 / r); // kolik času uplyne visícím hodinám za jednu hodinu daleko od díry
export const VYSKA = 2; // metry od hlavy k patám
export const natah = (m, r) => (2 * GM * m * VYSKA) / r ** 3 / G0; // o kolik násobků tíže na Zemi táhne nohy víc než hlavu
export const kdeNatah = (m, g) => Math.cbrt((2 * GM * m * VYSKA) / (g * G0));

// ---------- srážka dvou děr (GW150914), první přiblížení ----------
export const SRAZKA = { m1: 36, m2: 29, zbude: 62, mily: 1.3 };
export const cvrkot = (() => { const { m1, m2 } = SRAZKA, z = 0.09, mc = ((m1 * m2) ** 0.6 / (m1 + m2) ** 0.2) * (1 + z), T = (GM * mc) / C ** 3; return { mc, kmitocet: (zbyva) => (1 / Math.PI) * (5 / (256 * zbyva)) ** 0.375 * T ** -0.625, zbyva: (f) => (5 / 256) * (Math.PI * f) ** (-8 / 3) * T ** (-5 / 3) }; })();
