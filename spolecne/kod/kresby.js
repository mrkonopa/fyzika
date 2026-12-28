import { shluk, protony } from '../../atom/kod/vypocet.js';

// Společné kreslicí pomůcky pro hodiny o jádře: každá vrátí kus SVG jako text.
export const f1 = (x) => (+x).toFixed(1), rada = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
export const INK = '#15233b', KLAD = 'var(--kladny)', ZAP = 'var(--zaporny)', NEU = '#97a3af', GAMA = 'var(--gama)', NEUT = 'var(--neutron)', JAD = 'var(--jadro)', SED = '#5d6873';
export const svg = (w, h, popis, obsah, trida = '') => `<svg class="schema ${trida}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${popis}" style="overflow:hidden">${obsah}</svg>`;
export const cara = (d, b = INK, w = 6, dal = '') => `<path d="${d}" fill="none" stroke="${b}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${dal}/>`;
export const tvar = (d, vypln, obrys = 'none', w = 4) => `<path d="${d}" fill="${vypln}" stroke="${obrys}" stroke-width="${w}" stroke-linejoin="round"/>`;
export const kruh = (x, y, r, b, obrys = 'none', w = 3) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${b}" stroke="${obrys}" stroke-width="${w}"/>`;
export const text = (x, y, t, b = INK, a = 'middle', dal = '') => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" fill="${b}" ${dal}>${t}</text>`;
export const kulka = (x, y, r, b, zn = '') => `<g>${kruh(x, y, r, b, '#fff', Math.max(0.8, r * 0.07))}${kruh(x - r * 0.32, y - r * 0.34, r * 0.3, 'rgb(255 255 255 / .35)')}${zn ? cara(`M${f1(x - r * 0.42)} ${f1(y)}h${f1(r * 0.84)}${zn === '+' ? `M${f1(x)} ${f1(y - r * 0.42)}v${f1(r * 0.84)}` : ''}`, '#fff', r * 0.2) : ''}</g>`;
export const vlnka = (x, y, L, a, n, b, w = 5) => { let d = `M${x} ${y}`; for (let i = 0; i < n * 2; i++) d += `q${f1(L / n / 4)} ${i % 2 ? a : -a} ${f1(L / n / 2)} 0`; return cara(d, b, w); };
export const hrot = (x, y, u, b, v = 1) => `<path d="M0 0L${-18 * v} ${-10 * v}V${10 * v}Z" fill="${b}" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(u)})"/>`;
export const sipka = (x1, y1, x2, y2, b = INK, w = 5, v = 1) => { const u = Math.atan2(y2 - y1, x2 - x1); return `${cara(`M${f1(x1)} ${f1(y1)}L${f1(x2 - 15 * v * Math.cos(u))} ${f1(y2 - 15 * v * Math.sin(u))}`, b, w)}${hrot(x2, y2, (u * 180) / Math.PI, b, v)}`; };
// jádro z kuliček, dál od nás kreslené dřív
export function jadro2d(x, y, p, n, r, znaky = r > 12) { const b = shluk(p + n), je = protony(p, n); return b.map((q, i) => [q, je[i]]).sort((a, c) => a[0][2] - c[0][2]).map(([q, pr]) => kulka(x + 2 * r * q[0], y - 2 * r * q[1], r, pr ? KLAD : NEU, pr && znaky ? '+' : '')).join(''); }
// trojlístek: střed a tři listy po 60°, jeden míří dolů
export const trojlist = (x, y, r, b = INK) => `${kruh(x, y, r, b)}${rada(3, (i) => { const a = ((90 + i * 120 - 30) * Math.PI) / 180, c = ((90 + i * 120 + 30) * Math.PI) / 180, m = 1.5 * r, R = 5 * r, bod = (q, u) => `${f1(x + q * Math.cos(u))} ${f1(y + q * Math.sin(u))}`; return `<path d="M${bod(m, a)}L${bod(R, a)}A${f1(R)} ${f1(R)} 0 0 1 ${bod(R, c)}L${bod(m, c)}A${f1(m)} ${f1(m)} 0 0 0 ${bod(m, a)}Z" fill="${b}"/>`; })}`;
// zápis nuklidu: značka, nukleonové a protonové číslo
export const zn = (z, A, Z) => `<span class="znak"><span class="cis">${A}</span><span>${z}</span><span class="cis">${Z}</span></span>`;
