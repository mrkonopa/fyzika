// Kde jsou planety v daný den. Dráhové prvky pro roky 1800 až 2050: JPL, Approximate Positions of the Planets (Standish).
// [velká poloosa v AU, výstřednost, sklon, střední délka, délka perihelia, délka uzlu], druhý řádek je změna za sto let; úhly ve stupních
const PRVKY = {
  merkur: [[0.38709927, 0.20563593, 7.00497902, 252.2503235, 77.45779628, 48.33076593], [0.00000037, 0.00001906, -0.00594749, 149472.67411175, 0.16047689, -0.12534081]],
  venuse: [[0.72333566, 0.00677672, 3.39467605, 181.9790995, 131.60246718, 76.67984255], [0.0000039, -0.00004107, -0.0007889, 58517.81538729, 0.00268329, -0.27769418]],
  zeme: [[1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0], [0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0]],
  mars: [[1.52371034, 0.0933941, 1.84969142, -4.55343205, -23.94362959, 49.55953891], [0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343]],
  jupiter: [[5.202887, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909], [-0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106]],
  saturn: [[9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448], [-0.0012506, -0.00050991, 0.00193609, 1222.49362201, -0.41897216, -0.28867794]],
  uran: [[19.18916464, 0.04725744, 0.77263783, 313.23810451, 170.9542763, 74.01692503], [-0.00196176, -0.00004397, -0.00242939, 428.48202785, 0.40805281, 0.04240589]],
  neptun: [[30.06992276, 0.00859048, 1.77004347, -55.12002969, 44.96476227, 131.78422574], [0.00026291, 0.00005105, 0.00035372, 218.45945325, -0.32241464, -0.00508664]],
};
export const PLANETY = Object.keys(PRVKY);
// Pluto není planeta, ale jeho dráhu počítáme stejně (tatáž tabulka)
PRVKY.pluto = [[39.48211675, 0.2488273, 17.14001206, 238.92903833, 224.06891629, 110.30393684], [-0.00031596, 0.0000517, 0.00004818, 145.20780515, -0.04062942, -0.01183482]];
export const AU = 149.5978707; // miliony km
export const SVETLO = 0.299792458; // miliony km za sekundu
const DEN = 86400000, rad = Math.PI / 180;

export const poloosa = (kdo) => PRVKY[kdo][0][0], vystrednost = (kdo) => PRVKY[kdo][0][1];
// doba oběhu ve dnech: za jak dlouho naroste střední délka o 360°
export const rok = (kdo) => (360 / (PRVKY[kdo][1][3] - PRVKY[kdo][1][4])) * 36525;
// bod dráhy [x, y, z] v AU: osa x míří k jarnímu bodu, z kolmo k rovině dráhy Země; anomálie v radiánech
function bod([a, e, i, , p, n], stredni) {
  let E = stredni + e * Math.sin(stredni);
  for (let k = 0; k < 8; k++) E -= (E - e * Math.sin(E) - stredni) / (1 - e * Math.cos(E));
  const x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E), w = (p - n) * rad, u = n * rad, s = i * rad;
  const cw = Math.cos(w), sw = Math.sin(w), cu = Math.cos(u), su = Math.sin(u), cs = Math.cos(s), ss = Math.sin(s);
  return [(cw * cu - sw * su * cs) * x + (-sw * cu - cw * su * cs) * y, (cw * su + sw * cu * cs) * x + (-sw * su + cw * cu * cs) * y, sw * ss * x + cw * ss * y];
}
const kDatu = (kdo, cas) => { const T = (cas - Date.UTC(2000, 0, 1, 12)) / DEN / 36525; return PRVKY[kdo][0].map((v, j) => v + PRVKY[kdo][1][j] * T); };
export function poloha(kdo, cas) { const p = kDatu(kdo, cas); return bod(p, ((((p[3] - p[4]) % 360) + 540) % 360 - 180) * rad); }
// celá dráha jako seznam bodů
export function draha(kdo, cas, n = 180) { const p = kDatu(kdo, cas); return Array.from({ length: n + 1 }, (_, i) => bod(p, (i / n) * 2 * Math.PI)); }
// vzdálenost dvou planet v milionech km a jak dlouho mezi nimi letí světlo nebo rádiový signál (v sekundách)
export const vzdalenost = (a, b, cas) => { const p = poloha(a, cas), q = poloha(b, cas); return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) * AU; };
export const letSignalu = (mil) => mil / SVETLO;
