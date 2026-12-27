import { KONTAKT } from './vypocet.js';
// Zvonek zepředu, střed desky je [0, 0]. Podle těchto míst se staví 3D model i plošné schéma.
export const CEP = [-0.7, -1.05], KOTVA_Y = 0.95, KLADIVKO_Y = 2.55, PERKO = [[0.02, 1.15], [-0.24, 1.6]]; // čep pružiny; kotva, kladívko a pérko jsou v souřadnicích ramene
export const uhelRamene = (x) => -0.14 + 0.24 * x; // x: 0 = kotva u šroubu, 1 = kladívko na zvonu
export const zRamene = ([x, y], q) => { const a = uhelRamene(q); return [CEP[0] + x * Math.cos(a) + y * Math.sin(a), CEP[1] - x * Math.sin(a) + y * Math.cos(a)]; };
export const HROT = zRamene(PERKO[1], KONTAKT); // sem míří šroub: při x = KONTAKT od něj pérko odskočí
export const konecPerka = (x) => (x < KONTAKT ? HROT : zRamene(PERKO[1], x));
const naZvonu = zRamene([0, KLADIVKO_Y], 1);
export const KLADIVKO_R = 0.15, ZVON_R = 0.95, ZVON = [naZvonu[0] + KLADIVKO_R + ZVON_R, naZvonu[1]];
export const OSA = -0.1, CIVKA = { stred: 0.6, delka: 1.5, R: 0.4, zavity: 12 }, JADRO = [-0.49, 1.85];
export const DRZAK = -1.72, DOLE = -2.0, TLACITKO = [1.2, 2.05], BATERIE = [-2.03, 0.04]; // póly baterie
