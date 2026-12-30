// Kde je na obloze Slunce a Měsíc. Zkrácené vzorce: P. Schlyter, How to compute planetary positions; Astronomical Almanac (nízká přesnost).
// Slunce sedí na setiny stupně, Měsíc asi na desetinu. Kontrolují to tests/zeme.cjs a tests/mesic.cjs proti kalendářům.
const rad = Math.PI / 180, DEN = 86400000, sin = (x) => Math.sin(x * rad), cos = (x) => Math.cos(x * rad), na360 = (x) => ((x % 360) + 360) % 360, na180 = (x) => na360(x + 180) - 180;
const dni = (cas) => (cas - Date.UTC(2000, 0, 1, 12)) / DEN;
export const SKLON = 23.44; // sklon zemské osy ve stupních

// délka Slunce na obloze (0 = jarní rovnodennost, 90 = letní slunovrat), jak vysoko nad rovníkem stojí, nad kterým poledníkem je a jak je daleko (AU)
export function slunce(cas) {
  const n = dni(cas), L = 280.46 + 0.9856474 * n, g = 357.528 + 0.9856003 * n, delka = na360(L + 1.915 * sin(g) + 0.02 * sin(2 * g)), e = SKLON - 0.0000004 * n;
  const deklinace = Math.asin(sin(e) * sin(delka)) / rad, rekt = Math.atan2(cos(e) * sin(delka), cos(delka)) / rad, rovnice = na180(L - rekt), h = (((cas % DEN) + DEN) % DEN) / 3600000;
  return { delka, deklinace, poledne: na180(-15 * (h - 12) - rovnice), vzdalenost: 1.00014 - 0.01671 * cos(g) - 0.00014 * cos(2 * g), stredniAnomalie: g, stredniDelka: L };
}
// výška Slunce nad obzorem ve stupních
export function vyskaSlunce(sirka, delka, cas) { const s = slunce(cas); return Math.asin(sin(sirka) * sin(s.deklinace) + cos(sirka) * cos(s.deklinace) * cos(delka - s.poledne)) / rad; }
// jak dlouho je Slunce nad obzorem (v hodinách) a jak vysoko vystoupá v poledne; −0,833° = okraj Slunce a lom světla ve vzduchu
export function denSvetla(sirka, cas) { const d = slunce(cas).deklinace, c = (sin(-0.833) - sin(sirka) * sin(d)) / (cos(sirka) * cos(d)); return { hodin: (2 * Math.acos(Math.max(-1, Math.min(1, c)))) / rad / 15, poledne: 90 - Math.abs(sirka - d) }; }

// Měsíc: o kolik stupňů je na obloze za Sluncem (0 = nov, 90 = první čtvrť, 180 = úplněk, 270 = poslední čtvrť) a jak velkou část vidíme osvětlenou
export const MESIC = { faze: 29.530589, obeh: 27.321662 }; // dny
export function mesic(cas) {
  const d = dni(cas), s = slunce(cas), l = 218.316 + 13.17639648 * d, M = 134.963 + 13.06499295 * d, F = 93.272 + 13.2293502 * d, S = s.stredniAnomalie, D = l - s.stredniDelka;
  const delka = l + 6.289 * sin(M) - 1.274 * sin(M - 2 * D) + 0.658 * sin(2 * D) - 0.186 * sin(S) - 0.059 * sin(2 * M - 2 * D) - 0.057 * sin(M - 2 * D + S) + 0.053 * sin(M + 2 * D) + 0.046 * sin(2 * D - S) + 0.041 * sin(M - S) - 0.035 * sin(D) - 0.031 * sin(M + S) - 0.015 * sin(2 * F - 2 * D) + 0.011 * sin(M - 4 * D);
  const uhel = na360(delka - s.delka); return { uhel, osvetleno: (1 - cos(uhel)) / 2, delka: na360(delka) };
}
export const nazevFaze = (uhel) => { const u = na360(uhel), blizko = (c) => Math.abs(na180(u - c)) < 6.1; return blizko(0) ? 'nov' : blizko(90) ? 'první čtvrť' : blizko(180) ? 'úplněk' : blizko(270) ? 'poslední čtvrť' : u < 180 ? 'dorůstá' : 'couvá'; };
