// Magnetické pole cívky s proudem. Délky v metrech, proud v ampérech, pole v teslách.
const MI0 = 4e-7 * Math.PI;
export const CIVKA = { delka: 0.08, polomer: 0.025 }; // závity jsou navinuté rovnoměrně po celé délce
export const MAGNETKA = 0.09; // vzdálenost kompasu od středu cívky, leží na její ose
export const ZEME = 20e-6; // vodorovná složka zemského pole v Česku, tahle část otáčí střelkou kompasu
export const ZAVITY = [10, 20, 30], NEJVIC = 3; // výběr počtu závitů a největší proud
export const JADRO = 5; // kolikrát silnější pole počítáme s jádrem (odhad je v zdroje.md)

// Úplný eliptický integrál v Bulirschově tvaru, počítá se opakovaným průměrem
function cel(kc, p, c, s) {
  let k = Math.abs(kc), pp = Math.sqrt(p), cc = c, ss = s / pp, em = 1, f = cc;
  cc += ss / pp; let g = k / pp; ss = 2 * (ss + f * g); pp += g; g = em; em += k; let kk = k;
  while (Math.abs(g - k) > g * 1e-7) { k = 2 * Math.sqrt(kk); kk = k * em; f = cc; cc += ss / pp; g = kk / pp; ss = 2 * (ss + f * g); pp += g; g = em; em += k; }
  return ((Math.PI / 2) * (ss + cc * em)) / (em * (em + pp));
}

// Pole cívky v místě x podél osy (střed cívky = 0) a r kolmo od osy: [složka podél osy, složka od osy].
// `az` = proud krát počet závitů, kladný, když má cívka severní pól vpravo. Stejné pole má vně i stejně velký tyčový magnet.
export function pole(x, r, az = 1) {
  const a = CIVKA.polomer, b = CIVKA.delka / 2, y = Math.abs(r), g = (a - y) / (a + y) || 1e-9;
  let podel = 0, od = 0;
  for (const s of [1, -1]) {
    const z = x + s * b, d = Math.hypot(z, y + a), k = Math.hypot(z, a - y) / d;
    od += (s * a * cel(k, 1, 1, -1)) / d;
    podel += (s * z * cel(k, g * g, 1, g)) / d;
  }
  const b0 = (MI0 * az) / CIVKA.delka / Math.PI;
  return [(b0 * podel * a) / (a + y), b0 * od * Math.sign(r)];
}

// O kolik stupňů se střelka kompasu odkloní od severu: skládá se zemské pole a na ně kolmé pole cívky
export const poleUKompasu = ({ zavity, proud, jadro }) => pole(MAGNETKA, 0, zavity * proud)[0] * (jadro ? JADRO : 1);
export const vychylka = (stav) => (Math.atan2(poleUKompasu(stav), ZEME) * 180) / Math.PI;

// Kde začínají čáry uprostřed cívky: mezi sousedními je vždy stejný díl pole, proto hustší čáry = silnější pole
function zacatky(pocet) {
  const n = 400, a = CIVKA.polomer, tok = [0];
  for (let i = 0; i < n; i++) { const r = ((i + 0.5) * a) / n; tok.push(tok[i] + pole(0, r)[0] * r); }
  return Array.from({ length: pocet }, (_, k) => { const cil = (tok[n] * 0.94 * (k + 0.5)) / pocet, i = tok.findIndex((t) => t >= cil); return ((i - 1 + (cil - tok[i - 1]) / (tok[i] - tok[i - 1])) * a) / n; });
}

// Indukční čáry v jedné polorovině nad osou, body [x, r] ve směru pole. Uzavřené, nebo končí na okraji { x, r }.
export function cary(pocet, okraj, krok = 0.0008) {
  return zacatky(pocet).map((r0) => {
    const body = [[0, r0]]; let cela = false;
    for (let i = 0; i < 6000; i++) {
      const [x, r] = body[body.length - 1], smer = (p, q) => { const [u, v] = pole(p, q), d = Math.hypot(u, v); return [u / d, v / d]; };
      const [u, v] = smer(x, r), [u2, v2] = smer(x + (krok * u) / 2, r + (krok * v) / 2), dalsi = [x + krok * u2, r + krok * v2];
      if (dalsi[0] <= 0) { cela = true; body.push([0, r + ((dalsi[1] - r) * x) / (x - dalsi[0])]); break; }
      if (dalsi[0] > okraj.x || dalsi[1] > okraj.r) break;
      body.push(dalsi);
    }
    // druhá polovina je zrcadlová, čára do ní vchází zleva
    return { cela, body: [...body.slice(1).reverse().map(([x, r]) => [-x, r]), ...body] };
  });
}
