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
// Chladicí věž (0, 0 je střed paty): plášť nestojí na zemi, nesou ho dvojice šikmých stojek. Nahoře se sbíhají pod plášť, dole se rozcházejí a patky jsou dál od osy než okraj pláště.
export const STOJKY = Array.from({ length: 7 }, (_, i) => { const u = (i * 24 - 72) * Math.PI / 180, d = 0.17; return [-d, d].map((k) => [[88 * Math.sin(u), -30], [100 * Math.sin(Math.max(-1.5, Math.min(1.5, u + k))), -4]]); }).flat();
export const vez2d = (x, y, v, b = '#e9edf2', o = INK) => `<g transform="translate(${x} ${y}) scale(${v})">${tvar('M-88 -30H88L100 -4H-100Z', '#8d9aa8')}<path class="stojky" d="${STOJKY.map(([a, c]) => `M${f1(a[0])} ${a[1]}L${f1(c[0])} ${c[1]}`).join('')}" fill="none" stroke="${o}" stroke-width="6" stroke-linecap="round"/><rect x="-108" y="-6" width="216" height="10" rx="4" fill="${o}"/>${tvar('M-91 -30C-64 -112 -60 -190 -66 -250H66C60 -190 64 -112 91 -30Z', b, o, 7)}<ellipse cx="0" cy="-250" rx="66" ry="13" fill="#b9c4d0" stroke="${o}" stroke-width="6"/></g>`;
export const mrak = (x, y, v = 1, b = '#fff', o = '#b9c4d0') => `<g transform="translate(${x} ${y}) scale(${v})">${tvar('M-70 30a34 34 0 0 1 4 -66a48 48 0 0 1 88 -10a46 46 0 0 1 44 76z', b, o, 5)}</g>`;
// Kosmonaut zepředu, (x, y) = paty, k = velikost, ruce: 0 dole, 1 zvednuté
export const kosmonaut = (x, y, k = 1, ruce = 0, barva = '#f4f6f9') => {
  const O = '#33475f', kon = (d, w = 26) => `${cara(d, O, w + 7)}${cara(d, barva, w)}`, r = ruce ? ['M-26 -112L-54 -134L-64 -168', 'M26 -112L54 -134L64 -168'] : ['M-28 -112L-46 -84L-44 -54', 'M28 -112L46 -84L44 -54'];
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k})"><rect x="-38" y="-126" width="76" height="66" rx="12" fill="#aeb8c2" stroke="${O}" stroke-width="4"/>${kon('M-14 -58L-17 -12')}${kon('M14 -58L17 -12')}${cara('M-26 -6H-10M10 -6H26', O, 14)}<rect x="-29" y="-126" width="58" height="76" rx="16" fill="${barva}" stroke="${O}" stroke-width="4"/>${r.map((d) => kon(d, 20)).join('')}<rect x="-15" y="-98" width="30" height="20" rx="4" fill="#c9d3de" stroke="${O}" stroke-width="3"/>${kruh(0, -152, 30, barva, O, 4)}<rect x="-21" y="-167" width="42" height="29" rx="13" fill="#22344f"/>${cara('M-12 -158Q-8 -162 -2 -162', '#8fb0d8', 4)}</g>`;
};
