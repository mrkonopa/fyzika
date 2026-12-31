// Výpočty k hodině Zatmění. Prameny čísel jsou v zdroje.md, kontroluje je tests/zatmeni.cjs.
export { cislo } from '../../spolecne/kod/cisla.js';
const rad = Math.PI / 180, vektor = (sirka, delka, r = 1) => [r * Math.cos(sirka * rad) * Math.cos(delka * rad), r * Math.cos(sirka * rad) * Math.sin(delka * rad), r * Math.sin(sirka * rad)];
const minus = (a, b) => a.map((x, i) => x - b[i]), krat = (a, k) => a.map((x) => x * k), dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0), vel = (a) => Math.sqrt(dot(a, a)), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], jedn = (a) => krat(a, 1 / vel(a));

// ---------- velikosti ----------
export const ZEME = 6378.137, KM = { mesic: 1737.4, slunce: 696000 }, RM = KM.mesic / ZEME, RS = KM.slunce / ZEME; // poloměr Země na rovníku v km; poloměry v km a v poloměrech Země
export const SLUNCE = 149.6e6, ZEME_STR = 6371; // střední vzdálenost Slunce a střední poloměr Země v km

// ---------- 12. srpna 2026: kde nad Zemí stálo Slunce a Měsíc, po hodinách od 15 h světového času ----------
// Vypočteno z efemerid JPL DE421: [zeměpisná délka a šířka místa pod Sluncem, vzdálenost v poloměrech Země, totéž pro Měsíc]. Mezi hodinami se dopočítává.
const UZLY = [[-43.74083, 14.83613, 23767.0006, -44.8512, 16.28152, 57.4793], [-58.74262, 14.82353, 23766.8343, -59.31421, 16.04219, 57.4996], [-73.74441, 14.81092, 23766.6678, -73.77901, 15.80148, 57.5202], [-88.74621, 14.7983, 23766.501, -88.2456, 15.55943, 57.5412], [-103.748, 14.78568, 23766.334, -102.71397, 15.31607, 57.5626], [-118.74981, 14.77305, 23766.1668, -117.1841, 15.07144, 57.5843]];
const mezi = (uzly, od, t) => { const x = t - od, n = uzly.length; return uzly[0].map((_, k) => { let s = 0; for (let i = 0; i < n; i++) { let l = 1; for (let j = 0; j < n; j++) if (j !== i) l *= (x - j) / (i - j); s += l * uzly[i][k]; } return s; }); };
export const LETNI = 2; // letní čas je o 2 hodiny napřed před světovým
export function nebe(t) { const [sd, ss, sr, md, ms, mr] = mezi(UZLY, 15 + LETNI, t); return { slunce: { delka: sd, sirka: ss, r: sr }, mesic: { delka: md, sirka: ms, r: mr } }; } // t = hodiny letního času
const poloha = (t) => { const { slunce: s, mesic: m } = nebe(t); return { S: vektor(s.sirka, s.delka, s.r), M: vektor(m.sirka, m.delka, m.r) }; };

// jak velkou část plochy Slunce (poloměr r) zakryje Měsíc (poloměr R), když jsou středy d od sebe
export function zakryto(d, r, R) {
  if (d >= r + R) return 0; if (d <= Math.abs(R - r)) return R >= r ? 1 : (R / r) ** 2;
  const x = (d * d + r * r - R * R) / (2 * d * r), y = (d * d + R * R - r * r) / (2 * d * R);
  return (r * r * Math.acos(x) + R * R * Math.acos(y) - 0.5 * Math.sqrt((-d + r + R) * (d + r - R) * (d - r + R) * (d + r + R))) / (Math.PI * r * r);
}
// co je vidět z místa na Zemi: výška Slunce nad obzorem, zakrytá část a poloha Měsíce proti Slunci (v poloměrech Slunce, x doprava, y nahoru)
const F = 1 / 298.257, E2 = F * (2 - F);
export function pohled({ sirka, delka }, t) {
  const { S, M } = poloha(t), n = 1 / Math.sqrt(1 - E2 * Math.sin(sirka * rad) ** 2), P = [n * Math.cos(sirka * rad) * Math.cos(delka * rad), n * Math.cos(sirka * rad) * Math.sin(delka * rad), n * (1 - E2) * Math.sin(sirka * rad)], zenit = vektor(sirka, delka);
  const s = minus(S, P), m = minus(M, P), us = jedn(s), um = jedn(m), rs = Math.asin(RS / vel(s)), rm = Math.asin(RM / vel(m)), vyska = Math.asin(dot(us, zenit)) / rad;
  const nahoru = jedn(minus(zenit, krat(us, dot(zenit, us)))), vpravo = cross(us, nahoru), d = minus(um, us), x = dot(d, vpravo) / rs, y = dot(d, nahoru) / rs, R = rm / rs;
  return { vyska, x, y, R, cast: zakryto(Math.hypot(x, y), 1, R), uplne: Math.hypot(x, y) <= R - 1 };
}
// kde se osa stínu dotkne Země (šířka, délka), nebo nic, když ji mine
export function stred(t) {
  const { S, M } = poloha(t), u = jedn(minus(M, S)), k = 1 / (1 - F), m = [M[0], M[1], M[2] * k], v = [u[0], u[1], u[2] * k], a = dot(v, v), b = dot(m, v), c = dot(m, m) - 1, D = b * b - a * c; if (D < 0) return null;
  const l = (-b - Math.sqrt(D)) / a, p = M.map((x, i) => x + l * u[i]); return { sirka: Math.atan2(p[2] * k * k, Math.hypot(p[0], p[1])) / rad, delka: Math.atan2(p[1], p[0]) / rad };
}
export const OD = 19.05, DO = 20.5; // stín Měsíce je na Zemi od 19:02 do 20:32
export const MISTA = { praha: { nazev: 'Praha', sirka: 50.08, delka: 14.43 }, londyn: { nazev: 'Londýn', sirka: 51.5, delka: -0.12 }, island: { nazev: 'Reykjavík', sirka: 64.15, delka: -21.94 }, burgos: { nazev: 'Burgos', sirka: 42.34, delka: -3.7 } };
export const hodiny = (t) => { const m = Math.round(t * 60); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };

// ---------- zmenšenina: Měsíc jako kulička 1 cm, stejným poměrem Slunce a jeho vzdálenost ----------
export const KULICKA = 1, ZMENSENI = (2 * KM.mesic) / KULICKA; // km na 1 cm
export const MIC = Math.round((2 * KM.slunce) / ZMENSENI / 100), MIC_DAL = Math.round(SLUNCE / ZMENSENI / 100 / 10) * 10; // m
export const zdaVelka = (cm) => (KULICKA / cm) / (MIC / MIC_DAL); // kolikrát větší než míč se kulička zdá

// ---------- úplné, nebo prstenec: Měsíc v nadhlavníku, Slunce ve střední vzdálenosti ----------
export const BLIZKO = 356400, DALEKO = 406700, pomer = (km) => (KM.mesic / (km - ZEME_STR)) / (KM.slunce / SLUNCE);
export const HRANICE = (KM.mesic * SLUNCE) / KM.slunce + ZEME_STR; // dál už Měsíc Slunce celé nezakryje

// ---------- Silvestr 2028: Měsíc projde stínem Země (v poloměrech Země, x k východu, y k severu, po hodinách od 15 h světového času) ----------
const PRUCHOD = [[-0.9482, 0.4987], [-0.4102, 0.4037], [0.1278, 0.3082], [0.6657, 0.2124], [1.2035, 0.1162]];
export const STIN = 0.7325, POLOSTIN = 1.2926, silvestr = (t) => { const [x, y] = mezi(PRUCHOD, 16, t); return { x, y, r: Math.hypot(x, y) }; }; // t = hodiny středoevropského času
export const ponoreno = (t) => zakryto(silvestr(t).r, RM, STIN), stavMesice = (t) => { const { r } = silvestr(t); return r <= STIN - RM ? 'celý ve stínu' : r < STIN + RM ? 'zčásti ve stínu' : r < POLOSTIN + RM ? 'v\u00a0polostínu' : 'mimo stín'; };

// ---------- všechny novy roku 2026: o kolik poloměrů Země minula osa stínu střed Země (kladné = severně) ----------
export const NOVY = [['18. ledna', -3.64], ['17. února', -0.97], ['19. března', 1.79], ['17. dubna', 3.88], ['16. května', 4.85], ['15. června', 4.58], ['14. července', 3.16], ['12. srpna', 0.9], ['11. září', -1.73], ['10. října', -4.06], ['9. listopadu', -5.37], ['9. prosince', -5.09]].map(([den, g]) => ({ den, g, trefil: Math.abs(g) < 1.55 })); // do 1,55 zasáhne Zemi aspoň polostín
export const mimo = (x) => { const i = Math.max(0, Math.min(NOVY.length - 2, Math.floor(x))), k = x - i; return NOVY[i].g * (1 - k) + NOVY[i + 1].g * k; }; // plynule mezi dvěma novy
export const SKLON = 5.1; // o kolik stupňů je dráha Měsíce nakloněná

// ---------- kdy příště: co uvidíme z Česka; část Slunce podle plochy, spočteno pro Prahu z efemerid JPL DE421 ----------
export const PRISTE = [
  { den: '2. 8. 2027', rok: 2027, co: 'slunce', cast: 0.42, text: 'dopoledne částečné' },
  { den: '31. 12. 2028', rok: 2028, co: 'mesic', cast: 1, text: 'na Silvestra večer' },
  { den: '20. 12. 2029', rok: 2029, co: 'mesic', cast: 1, text: 'před půlnocí' },
  { den: '1. 6. 2030', rok: 2030, co: 'slunce', cast: 0.62, text: 'ráno částečné' },
  { den: '21. 6. 2039', rok: 2039, co: 'slunce', cast: 0.73, text: 'večer částečné' },
  { den: '3. 9. 2081', rok: 2081, co: 'slunce', cast: 1, text: 'úplné v Rakousku' },
  { den: '7. 10. 2135', rok: 2135, co: 'slunce', cast: 1, text: 'úplné u hranic s Polskem' },
];
