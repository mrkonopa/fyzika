// Řez horou s přečerpávací elektrárnou. Podle stejných bodů se staví 3D model i kresba. Velikosti nejsou ve správném poměru.
export const DNO_H = 2.75, DNO_D = -0.75, PRUMER = 0.17; // dno horní a dolní nádrže, půlka šířky přivaděče
export const STROJ = [0.3, -1.35]; // turbína
export const HALA = { x0: -0.26, x1: 0.95, y0: -1.0, y1: 0.2 };
export const CESTA = [[-2.0, DNO_H], [-0.55, -1.35], [1.75, -1.35], [3.1, DNO_D]]; // střed přivaděče, turbína a odpad
// posunutí lomené čáry o d kolmo doleva od směru, konce zůstanou ve výšce dna nádrží
function vedle(body, d) {
  const n = body.slice(1).map(([x, y], i) => { const a = x - body[i][0], b = y - body[i][1], l = Math.hypot(a, b); return [-b / l, a / l]; });
  return body.map(([x, y], i) => {
    const p = n[i - 1], q = n[i]; if (!p || !q) { const m = p || q; return [x + d / m[0], y]; } // vodorovný řez koncem
    const k = d / (1 + p[0] * q[0] + p[1] * q[1]); return [x + (p[0] + q[0]) * k, y + (p[1] + q[1]) * k];
  });
}
export const HORNI = vedle(CESTA, PRUMER), SPODNI = vedle(CESTA, -PRUMER);
const TX = [STROJ[0] - 0.52, STROJ[0] + 0.52], TY = [STROJ[1] - 0.34, STROJ[1] + 0.34]; // komora turbíny
export const KOMORA = { x0: TX[0], x1: TX[1], y0: TY[0], y1: TY[1] };
const NH = { rimL: [[-4.0, DNO_H], [-4.35, 3.6], [-4.6, 3.6], [-5.2, 2.9]], rimP: [[-1.6, DNO_H], [-1.25, 3.6], [-1.02, 3.6]] };
export const SVAH = [[-0.62, 3.05], [-0.1, 2.15], [0.7, 1.3], [1.35, 0.55], [1.8, 0.25], [2.25, 0.25]], ND = { l: [2.6, DNO_D], p: [4.4, DNO_D], pr: [4.75, 0.25] }, KRAJ = 7.0, SPODEK = -2.2;
// celý obrys hory (s nádržemi) a obě poloviny předního řezu, mezi kterými je tunel
export const POVRCH = [...NH.rimL].reverse().concat(NH.rimP, SVAH, [ND.l, ND.p, ND.pr, [KRAJ, 0.25]]);
export const OBRYS = [[-5.2, SPODEK], ...POVRCH, [KRAJ, SPODEK]];
export const OBRYS_PLNY = [[-5.2, SPODEK], [-5.2, 2.9], [-4.6, 3.6], [-1.02, 3.6], ...SVAH, [4.75, 0.25], [KRAJ, 0.25], [KRAJ, SPODEK]];
export const REZ_SPODNI = [[-5.2, SPODEK], ...[...NH.rimL].reverse(), SPODNI[0], SPODNI[1], [TX[0], SPODNI[1][1]], [TX[0], TY[0]], [TX[1], TY[0]], [TX[1], SPODNI[2][1]], SPODNI[2], SPODNI[3], ND.p, ND.pr, [KRAJ, 0.25], [KRAJ, SPODEK]];
export const REZ_HORNI = [HORNI[0], ...NH.rimP, ...SVAH, ND.l, HORNI[3], HORNI[2], [TX[1], HORNI[2][1]], [TX[1], TY[1]], [HALA.x1, TY[1]], [HALA.x1, HALA.y1], [HALA.x0, HALA.y1], [HALA.x0, TY[1]], [TX[0], TY[1]], [TX[0], HORNI[1][1]], HORNI[1]];
export const VODA_TUNEL = [HORNI[0], SPODNI[0], SPODNI[1], [TX[0], SPODNI[1][1]], [TX[0], TY[0]], [TX[1], TY[0]], [TX[1], SPODNI[2][1]], SPODNI[2], SPODNI[3], HORNI[3], HORNI[2], [TX[1], HORNI[2][1]], [TX[1], TY[1]], [TX[0], TY[1]], [TX[0], HORNI[1][1]], HORNI[1]];
// hladiny: n = 0 prázdná horní nádrž, 1 plná; co z jedné nádrže ubude, to v druhé přibude
export const hladiny = (n) => ({ horni: DNO_H + 0.08 + 0.66 * n, dolni: DNO_D + 0.12 + 0.66 * (1 - n) });
// kudy vede elektřina: od generátoru šachtou na povrch, přes sloup k domům
export const DRAT = [[STROJ[0], -0.05], [STROJ[0], 1.72], [2.05, 1.62], [5.15, 1.62], [5.75, 0.95]];
