// Čísla a vzorce hodiny o Jupiteru. Zdroje jsou v zdroje.md, přepočítává je tests/jupiter.cjs.
import { poloha, vzdalenost, AU, SVETLO } from '../../spolecne/kod/drahy.js';
import { DEN } from '../../spolecne/kod/cisla.js';
export { NB, cislo, datum, DEN } from '../../spolecne/kod/cisla.js';
export { poloha, vzdalenost, AU };

const rad = Math.PI / 180, sin = (x) => Math.sin(x * rad), cos = (x) => Math.cos(x * rad);
export const PRUMER = { jupiter: 142984, zeme: 12756, merkur: 4879, mesic: 3475, io: 3643, europa: 3122, ganymed: 5268, callisto: 4821 }; // km, u Jupiteru na rovníku
export const POLARNI = { jupiter: 133708, zeme: 12714 }, ZPLOSTENI = POLARNI.jupiter / PRUMER.jupiter;
export const zemiPres = PRUMER.jupiter / PRUMER.zeme, zemiDovnitr = (PRUMER.jupiter ** 2 * POLARNI.jupiter) / (PRUMER.zeme ** 2 * POLARNI.zeme);

// ---------- den ----------
export const OTOCKA = { jupiter: 9 + 55.5 / 60, zeme: 23 + 56 / 60 }; // hodiny
export const naRovniku = (kdo) => (Math.PI * PRUMER[kdo]) / OTOCKA[kdo]; // km/h, obvod : čas

// ---------- vítr: šířka podle atlasů (ve stupních), rychlost v m/s, kladná fouká na východ (v obrázku doprava) ----------
export const VETRY = [{ id: 'sever', sirka: 23.5, v: 140 }, { id: 'rovnik', sirka: 0, v: 100 }, { id: 'jih', sirka: -19.5, v: -60 }, { id: 'jih2', sirka: -26.5, v: 48 }];
export const naMape = (sirka) => Math.atan(Math.tan(sirka * rad) * ZPLOSTENI ** 2) / rad; // mapa má šířky měřené od středu planety
export const odneseno = ({ sirka, v }, dny) => ((v * dny * 86.4) / (2 * Math.PI * (PRUMER.jupiter / 2) * cos(naMape(sirka)))) * 360; // o kolik stupňů délky
export const kmh = (v) => Math.round((Math.abs(v) * 3.6) / 10) * 10;

// ---------- Velká rudá skvrna: změřená šířka v km ----------
export const SKVRNA = [[1890, 41000], [1979, 23300], [1995, 20950], [2014, 16500], [2017, 16350]];
export const sirkaSkvrny = (rok) => { const i = Math.max(1, SKVRNA.findIndex(([r]) => r >= rok)), [a, x] = SKVRNA[i - 1], [b, y] = SKVRNA[i]; return x + ((y - x) * (rok - a)) / (b - a); };
export const zemiVeSkvrne = (rok) => sirkaSkvrny(rok) / PRUMER.zeme;

// ---------- vrstvy (poloměry v km) ----------
export const POLOMER = 71492;
export const VRSTVY = [
  { id: 'plyn', nazev: 'mraky a\u00a0plyn', r: 71492, r0: 70492, barva: 0xd8b48a, jiste: true, povrch: true },
  { id: 'kapalny', nazev: 'kapalný vodík', r: 70492, r0: 57000, barva: 0x6fa8dc, jiste: true },
  { id: 'kovovy', nazev: 'kovový vodík', r: 57000, r0: 28600, barva: 0x8d99ab, jiste: true },
  { id: 'jadro', nazev: 'rozředěné jádro', r: 28600, r0: 0, barva: 0xd9743a, jiste: false },
];

// ---------- cesta sondy dolů: konce změřila sonda, mezi nimi teplota roste rovnoměrně a tlak se dopočítá pro suchý plyn, který klesá a ohřívá se ----------
export const SONDA = { hloubka: 133, minut: 58, T0: 166, T1: 429, p1: 22 }; // km pod úrovní, kde je tlak jako u nás; kelviny; násobky tlaku u nás
export const teplotaV = (h) => SONDA.T0 + ((SONDA.T1 - SONDA.T0) * h) / SONDA.hloubka - 273.15; // °C
export const tlakV = (h) => ((teplotaV(h) + 273.15) / SONDA.T0) ** (Math.log(SONDA.p1) / Math.log(SONDA.T1 / SONDA.T0));

// ---------- čtyři velké měsíce: kde je vidíme vedle Jupiteru. Meeus, Astronomical Algorithms, kapitola 44, zjednodušený výpočet ----------
export const MESICE = ['io', 'europa', 'ganymed', 'callisto'], OBEH = { io: 1.769, europa: 3.551, ganymed: 7.155, callisto: 16.689 }; // dny
// vrátí [{ id, x, vzadu }], x v poloměrech Jupiteru: kladné = na západ (při pohledu ze severní polokoule vpravo)
export function mesicky(cas) {
  const d = cas / DEN + 2440587.5 - 2451545, V = 172.74 + 0.00111588 * d, M = 357.529 + 0.9856003 * d, N = 20.02 + 0.0830853 * d + 0.329 * sin(V), J = 66.115 + 0.9025179 * d - 0.329 * sin(V);
  const A = 1.915 * sin(M) + 0.02 * sin(2 * M), B = 5.555 * sin(N) + 0.168 * sin(2 * N), K = J + A - B, Z = 1.00014 - 0.01671 * cos(M) - 0.00014 * cos(2 * M), r = 5.20872 - 0.25208 * cos(N) - 0.00611 * cos(2 * N);
  const D = Math.sqrt(r * r + Z * Z - 2 * r * Z * cos(K)), psi = Math.asin((Z / D) * sin(K)) / rad, t = d - D / 173, k = psi - B;
  let [u1, u2, u3, u4] = [163.8069 + 203.4058646 * t + k, 358.414 + 101.2916335 * t + k, 5.7176 + 50.234518 * t + k, 224.8092 + 21.48798 * t + k]; const G = 331.18 + 50.310482 * t, H = 87.45 + 21.569231 * t;
  const [a, b] = [u1 - u2, u2 - u3], R = [5.9057 - 0.0244 * cos(2 * a), 9.3966 - 0.0882 * cos(2 * b), 14.9883 - 0.0216 * cos(G), 26.3627 - 0.1939 * cos(H)];
  u1 += 0.473 * sin(2 * a); u2 += 1.065 * sin(2 * b); u3 += 0.165 * sin(G); u4 += 0.843 * sin(H);
  return [u1, u2, u3, u4].map((u, i) => ({ id: MESICE[i], x: R[i] * sin(u), vzadu: cos(u) < 0 }));
}
export const videt = (m) => !(m.vzadu && Math.abs(m.x) < 1); // za Jupiterem ho nevidíme
export const GALILEI = Date.UTC(1610, 0, 7, 17); // večer v Padově

// ---------- Io ----------
export const IO = { blizko: 420000, daleko: 423400, hodin: 42.5, sopek: 400, vlna: 100 }; // km od středu Jupiteru, doba oběhu, výška vlny v metrech

// ---------- Europa ----------
export const EUROPA = { led: 20, ocean: 80, prikop: 11 }; // km, prostřední hodnoty odhadů; Mariánský příkop

// ---------- kdy je Jupiter vidět ----------
const minus = (a, b) => a.map((x, i) => x - b[i]), uhel = (a, b) => Math.acos(a.reduce((s, x, i) => s + x * b[i], 0) / Math.hypot(...a) / Math.hypot(...b)) / rad, smer = (a) => Math.atan2(a[1], a[0]) / rad;
export function naObloze(cas) {
  const j = poloha('jupiter', cas), z = poloha('zeme', cas), kSlunci = z.map((x) => -x), k = minus(j, z), d = ((smer(k) - smer(kSlunci) + 540) % 360) - 180;
  return { odSlunce: Math.sign(d) * uhel(kSlunci, k), vzdalenost: Math.hypot(...k) * AU }; // kladné = na východ od Slunce, svítí po západu
}
export const kdy = (u) => (Math.abs(u) < 12 ? 'není vidět' : Math.abs(u) > 150 ? 'celou noc' : u > 60 ? 'večer a\u00a0v\u00a0noci' : u > 0 ? 'jen večer' : u < -60 ? 'v\u00a0noci a\u00a0ráno' : 'jen ráno');
// za kolik dní bude naproti Slunci a za kolik dní se za Sluncem schová
export function nejblizsi(od) { let blizko = 0, m = 1e9, pryc = 0, n = 999; for (let i = 0; i <= 400; i++) { const { odSlunce, vzdalenost: v } = naObloze(od + i * DEN); if (v < m) [m, blizko] = [v, i]; if (Math.abs(odSlunce) < n) [n, pryc] = [Math.abs(odSlunce), i]; } return { blizko, pryc }; }
export const minutSvetla = (mil) => mil / SVETLO / 60;
