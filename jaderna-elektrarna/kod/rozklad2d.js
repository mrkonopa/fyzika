// Reaktor na díly, kresba pro počítač bez 3D: tatáž dráha jako v modelu.
import { DILY, NADOBA, KROKU, poloha, zvetseni } from './dily.js';
import { f1, rada, INK, JAD, svg } from '../../spolecne/kod/kresby.js';
import { cislo } from './vypocet.js';
import { VODA, KOV } from './schema.js';

export function rozklad2d({ rozebrano = 0, dil = '' } = {}) {
  const M = 74, X = (x) => 606 + x * M, Y = (y) => 716 - y * M, z = zvetseni(rozebrano), R = (x, y, w, h, b, r = 0) => `<rect x="${f1(X((x - w / 2) * z))}" y="${f1(Y((y + h) * z))}" width="${f1(w * z * M)}" height="${f1(h * z * M)}" rx="${r}" fill="${b}" stroke="${INK}" stroke-width="4"/>`;
  const RADY = { tyce: 7, palivo: 11, trubky: 7 }, tycky = (d, x, y, b, w) => rada(RADY[d.id], (i) => R(x + ((i - (RADY[d.id] - 1) / 2) * 2 * (d.r - w)) / (RADY[d.id] - 1), y, w, d.h, b)), T = {
    viko: (d, x, y) => `${rada(5, (i) => R(x + (i - 2) * 0.55, y + 0.7, 0.22, d.h - 0.7, KOV))}${R(x, y, 2 * d.r, 0.24, KOV)}${R(x, y + 0.24, 3.8, 0.55, '#dfe6ee', 26)}`,
    trubky: (d, x, y) => `${tycky(d, x, y, KOV, 0.2)}${R(x, y, 2 * d.r, 0.16, '#74869a')}${R(x, y + d.h - 0.16, 2 * d.r, 0.16, '#74869a')}`,
    tyce: (d, x, y) => tycky(d, x, y, '#2b3a4b', 0.12), palivo: (d, x, y) => tycky(d, x, y, JAD, 0.26),
    sachta: (d, x, y) => `${R(x, y, 2 * d.r, 0.16, '#8996a3')}${R(x - d.r + 0.05, y, 0.1, d.h, '#8996a3')}${R(x + d.r - 0.05, y, 0.1, d.h, '#8996a3')}`,
  };
  const obal = (id, x) => `<g data-dil="${id}" opacity="${dil && dil !== id ? 0.2 : 1}">${x}</g>`, N = NADOBA, B = (x, y) => `${f1(X(x * z))} ${f1(Y(y * z))}`, stena = `<path d="M${B(-N.r, N.h)}V${f1(Y(z))}Q${B(-N.r, 0)} ${B(0, 0)}Q${B(N.r, 0)} ${B(N.r, 1)}V${f1(Y(N.h * z))}" fill="${VODA}" stroke="${INK}" stroke-width="10"/>`, dilek = (id) => { const d = DILY.find((q) => q.id === id), [x, y] = poloha(d, rozebrano); return obal(id, T[id](d, x, d.y + y)); };
  return svg(1200, 730, `Reaktor na díly, rozebráno ${cislo((rozebrano / KROKU) * 100, 0)} %`, `${dilek('viko')}${obal('nadoba', `${stena}${R(-N.r - 0.3, 3.2, 0.6, 0.6, KOV)}${R(N.r + 0.3, 4, 0.6, 0.6, KOV)}`)}${['sachta', 'tyce', 'palivo', 'trubky'].map(dilek).join('')}`, 'rozklad');
}
