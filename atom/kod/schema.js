// Kresby hodiny: půlení drátku, objevy, let kolem jádra, přirovnání velikostí, síly, zápis prvku, izotopy, vývoj modelů a náhrady 3D modelů.
import { VYBER, mista, obrys, laloku, polomer } from './orbitaly.js';
import { NB, cislo, delkaText, kousek, atomu, draha, ATOM_ZLATA, JADRO_ZLATA, PRIROVNANI, zvetsenyAtom, shluk, sirka, protony, vrstvy, odpor, drzi, ATOMY, SMERY, jak } from './vypocet.js';
const ink = 'var(--inkoust)', tl = 'var(--tlum)', ZAP = 'var(--zaporny)', KLAD = 'var(--kladny)', NEU = '#8b97a3', ZLA = '#e6ac1f', TMAVY = '#59636e', SILA = '#0b7048';
const f1 = (x) => (+x).toFixed(1), rada = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const text = (x, y, t, { b = ink, a = 'middle', v = '', c = '', w = '', o = '' } = {}) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" fill="${b}"${v || w || o ? ` style="${v ? `font-size:${v}px;` : ''}${w ? `font-weight:${w};` : ''}${o ? 'paint-order:stroke;stroke:#fff;stroke-width:9px;stroke-linejoin:round' : ''}"` : ''}${c ? ` class="${c}"` : ''}>${t}</text>`;
const cara = (d, b = ink, w = 6, dalsi = '') => `<path d="${d}" fill="none" stroke="${b}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${dalsi}/>`;
const svg = (w, h, popis, obsah, trida = '') => `<svg class="schema ${trida}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${popis}" style="overflow:hidden">${obsah}</svg>`;
const hrot = (x, y, u, b, v = 1) => `<path d="M-15 -14L15 0L-15 14Z" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(u)}) scale(${v})" fill="${b}"/>`;
const sipka = (x1, y1, x2, y2, b, w = 8, v = 1) => { const u = Math.atan2(y2 - y1, x2 - x1), k = 16 * v; return `${cara(`M${f1(x1)} ${f1(y1)}L${f1(x2 - k * Math.cos(u))} ${f1(y2 - k * Math.sin(u))}`, b, w)}${hrot(x2 - 15 * v * Math.cos(u), y2 - 15 * v * Math.sin(u), (u * 180) / Math.PI, b, v)}`; };
// kulička se znaménkem: '+' proton, '−' elektron, '' neutron
const kulka = (x, y, r, b, z = '') => `<g><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${b}" stroke="#fff" stroke-width="${f1(Math.max(0.6, r * 0.07))}"/><circle cx="${f1(x - r * 0.32)}" cy="${f1(y - r * 0.36)}" r="${f1(r * 0.22)}" fill="#fff" opacity=".35"/>${z ? `<path d="M${f1(x - r * 0.5)} ${f1(y)}h${f1(r)}${z === '+' ? `M${f1(x)} ${f1(y - r * 0.5)}v${f1(r)}` : ''}" stroke="#fff" stroke-width="${f1(r * 0.24)}" stroke-linecap="round"/>` : ''}</g>`;
const elektron = (x, y, r = 15) => kulka(x, y, r, ZAP, '−'), proton = (x, y, r) => kulka(x, y, r, KLAD, r > 5 ? '+' : ''), neutron = (x, y, r) => kulka(x, y, r, NEU);
// jádro z kuliček o poloměru r; vzadu ležící se kreslí první
export const jadro2d = (x, y, p, n, r) => { const kde = protony(p, n); return `<g class="jadro">${shluk(p + n).map((q, i) => [q, kde[i]]).sort((a, b) => a[0][2] - b[0][2]).map(([q, je]) => (je ? proton : neutron)(x + q[0] * 2 * r, y - q[1] * 2 * r, r)).join('')}</g>`; };
const drahy2d = (x, y, e, R, r, od = -90) => { const v = vrstvy(e); return v.map((k, i) => (k ? `<circle cx="${x}" cy="${y}" r="${R[i]}" fill="none" stroke="#9aabbe" stroke-width="3" stroke-dasharray="9 8"/>${rada(k, (j) => { const u = ((od + i * 38 + (360 * j) / k) * Math.PI) / 180; return elektron(x + R[i] * Math.cos(u), y + R[i] * Math.sin(u), r); })}` : '')).join(''); };
const alfa = (x, y, r) => `<g>${[[-0.5, -0.5, 1], [0.5, 0.5, 1], [0.5, -0.5, 0], [-0.5, 0.5, 0]].map(([a, b, p]) => (p ? proton : neutron)(x + a * r, y + b * r, r * 0.62)).join('')}</g>`;

// ---------- 1 půlení drátku ----------
export function drat2d(n) {
  const k = Math.round(atomu(n)), S = 470, Y = 176, L = 780, d = Math.min(150, L / k), sir = k < 40 ? d * k : L, v = 92, kota = `${cara(`M${S - sir / 2} 52v34M${S + sir / 2} 52v34`, tl, 3)}${cara(`M${S - sir / 2 + 8} 69H${S + sir / 2 - 8}`, tl, 4)}${hrot(S - sir / 2 + 12, 69, 180, tl, 0.8)}${hrot(S + sir / 2 - 12, 69, 0, tl, 0.8)}${text(S, 44, delkaText(kousek(n)), { v: 38, w: 700 })}`;
  if (k >= 40) return svg(940, 270, `Kousek zlatého drátku dlouhý ${delkaText(kousek(n))}`, `<defs><linearGradient id="zl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f7d368"/><stop offset=".35" stop-color="#e6ac1f"/><stop offset="1" stop-color="#a87508"/></linearGradient></defs>${kota}<rect x="${S - L / 2}" y="${Y - v / 2}" width="${L}" height="${v}" rx="10" fill="url(#zl)"/>${cara(`M${S} ${Y - 74}V${Y + 74}`, ink, 4, 'stroke-dasharray="11 10"')}`);
  const rad = Math.max(1, Math.round(v / d)), vyska = d * 0.87;
  return svg(940, 270, `Kousek zlatého drátku, ${k === 1 ? 'jeden atom' : `v jedné řadě ${k} atomů`}`, `<defs><radialGradient id="zk" cx=".36" cy=".32"><stop offset="0" stop-color="#fbe08a"/><stop offset=".5" stop-color="#e6ac1f"/><stop offset="1" stop-color="#a87508"/></radialGradient></defs>${kota}<g class="atomy">${rada(rad, (j) => { const po = j % 2 ? k - 1 : k; return rada(po, (i) => `<circle cx="${f1(S - sir / 2 + d * (i + 0.5 + (j % 2) / 2))}" cy="${f1(Y + (j - (rad - 1) / 2) * vyska)}" r="${f1(d / 2)}" fill="url(#zk)"/>`); })}</g>${k > 1 ? cara(`M${S} ${Y - 80}V${Y + 80}`, ink, 4, 'stroke-dasharray="11 10"') : ''}`);
}

// ---------- 2 kdo na atomy přišel ----------
export const OBJEVY = {
  recko: svg(360, 250, 'Kostka se dělí na menší a menší kousky, až zbyde jedna kulička', `<g transform="translate(24 0) scale(.86)">${[0, 1, 2, 3].map((i) => `<g transform="translate(${36 + i * 78} 34)"><rect width="16" height="96" x="-8" y="14" fill="#e3e8ee"/><rect width="34" height="10" x="-17" y="4" rx="2" fill="#cdd6e0"/><rect width="34" height="10" x="-17" y="110" rx="2" fill="#cdd6e0"/></g>`).join('')}<path d="M6 36L153 4L300 36Z" fill="#cdd6e0"/><rect x="0" y="154" width="306" height="10" fill="#cdd6e0"/></g>${[[24, 84], [126, 56], [200, 36], [254, 22]].map(([x, a]) => `<rect x="${x}" y="${232 - a}" width="${a}" height="${a}" rx="4" fill="#b8763a" stroke="#fff" stroke-width="3"/><path d="M${x + a / 2} ${232 - a + 5}v${a - 10}" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/>`).join('')}<circle cx="306" cy="222" r="11" fill="#b8763a"/>`),
  dalton: svg(360, 250, 'Kuličky tří různých prvků a jejich sloučenina', `${[[56, 64, 26, '#5b6b7c'], [116, 64, 26, '#5b6b7c'], [56, 132, 38, '#c9722c'], [140, 134, 38, '#c9722c'], [54, 206, 19, '#3b86b8'], [100, 206, 19, '#3b86b8'], [146, 206, 19, '#3b86b8']].map(([x, y, r, b]) => kulka(x, y, r, b)).join('')}${sipka(196, 130, 238, 130, ink, 8)}${kulka(296, 106, 38, '#c9722c')}${kulka(262, 144, 19, '#3b86b8')}${kulka(330, 144, 19, '#3b86b8')}`),
  thomson: svg(360, 250, 'Skleněná trubice, paprsek elektronů se ohýbá ke kladné desce', `<path d="M16 100H96V82H236Q250 46 296 40H338Q350 40 350 52V198Q350 210 338 210H296Q250 204 236 168H96V150H16Q8 150 8 142V108Q8 100 16 100Z" fill="#eaf3fa" stroke="#8fa6bd" stroke-width="5"/><rect x="22" y="110" width="12" height="30" fill="${TMAVY}"/><rect x="76" y="104" width="12" height="16" fill="${TMAVY}"/><rect x="76" y="130" width="12" height="16" fill="${TMAVY}"/><rect x="128" y="90" width="84" height="11" fill="${KLAD}"/><rect x="128" y="149" width="84" height="11" fill="${ZAP}"/>${text(170, 74, '+', { b: KLAD, v: 40 })}${text(170, 196, '−', { b: ZAP, v: 40 })}${cara('M34 125H128Q190 124 232 106L344 62', '#2f8f5b', 6)}${elektron(66 + 44, 125, 13)}${elektron(196, 118, 13)}${elektron(290, 83, 13)}`),
  zareni: svg(360, 250, 'Záření alfa zastaví papír, záření beta papírem projde', `<rect x="8" y="84" width="70" height="92" rx="8" fill="${TMAVY}"/><circle cx="60" cy="130" r="14" fill="#6fe07a"/>${sipka(82, 104, 176, 104, KLAD, 9)}${sipka(82, 156, 316, 156, ZAP, 7)}<rect x="184" y="40" width="9" height="176" fill="#f4ecd8" stroke="#a8956a" stroke-width="3"/><rect x="322" y="40" width="26" height="176" fill="#b9c3cc" stroke="#7d8a97" stroke-width="3"/>${text(116, 80, 'alfa', { b: KLAD })}${text(246, 134, 'beta', { b: ZAP })}${text(190, 244, 'papír', { v: 26 })}${text(356, 244, 'hliník', { a: 'end', v: 26 })}`),
};

// ---------- 4 let kolem jádra: 2,1 dílku = 1 fm ----------
const MER = 2.1, JX = 460, JY = 500, VYS = 730; export const OKNO = 880 / MER, KRAT = Math.round(ATOM_ZLATA / OKNO / 100) * 100;
const cesta = (body) => body.map(([x, y], i) => `${i ? 'L' : 'M'}${f1(JX + x * MER)} ${f1(JY - y * MER)}`).join('');
export const drahaVedle = (kolik, rezim) => (rezim === 'pudink' ? Array.from({ length: 241 }, (_, i) => [-290 + (580 * i) / 240, kolik * JADRO_ZLATA]) : draha(kolik * JADRO_ZLATA, 300));
export const alfaPosun = ([x, y]) => `translate(${f1(JX + x * MER)} ${f1(JY - y * MER)})`;
export function rozptyl2d({ rezim, kolik, svazek }) {
  const jad = rezim === 'jadro', y = JY - kolik * JADRO_ZLATA * MER, telo = drahaVedle(kolik, rezim);
  const naboj = jad ? '' : `<rect width="880" height="730" fill="#fbdcd8"/>${rada(35, (i) => { const x = 70 + (i % 7) * 124 + (Math.floor(i / 7) % 2) * 50, yy = 60 + Math.floor(i / 7) * 128; return cara(`M${x - 13} ${yy}h26M${x} ${yy - 13}v26`, '#e8a49c', 6); })}`;
  const dalsi = svazek && jad ? [8, 7, 6, 5, 4, 3, 2, 1, -1, -2, -3, -4, -5, -6, -7, -8].map((k) => { const b = drahaVedle(Math.abs(k), 'jadro'); return cara(cesta(k < 0 ? b.map(([x, yy]) => [x, -yy]) : b), '#c9a3a0', 3); }).join('') : '';
  return svg(880, VYS, jad ? 'Částice alfa letí kolem jádra zlata' : 'Částice alfa letí rozmazaným kladným nábojem', `<defs><clipPath id="roz-ram"><rect width="880" height="${VYS}"/></clipPath></defs><g clip-path="url(#roz-ram)">${jad ? `<rect width="880" height="${VYS}" fill="#f6f9fc"/>` : ''}${naboj}${dalsi}${cara(`M0 ${JY}H880`, '#9fb0c2', 3, 'stroke-dasharray="4 12"')}${cara(cesta(telo), KLAD, 6)}
    ${jad ? `<g class="zlate-jadro">${jadro2d(JX, JY, 79, 118, (JADRO_ZLATA * MER) / 2 / 3.75)}</g>${cara(`M${JX + 12} ${JY + 18}L${JX + 58} ${JY + 92}`, ink, 3)}${text(JX + 66, JY + 122, 'jádro atomu zlata', { a: 'start', v: 30, o: 1 })}` : `<rect x="80" y="640" width="720" height="58" rx="8" fill="#fff"/>${text(440, 678, 'kladný náboj je rozmazaný po celém atomu', { v: 30, b: '#8c2a20' })}`}
    ${kolik ? `${cara(`M74 ${f1(y)}V${JY}`, ink, 3)}${hrot(74, y + 9, -90, ink, 0.6)}${hrot(74, JY - 9, 90, ink, 0.6)}` : ''}<g id="roz-alfa">${alfa(0, 0, 13)}</g></g>`);
}

// ---------- 5 kdyby jádro mělo velikost hrášku ----------
export function velikost2d(id) {
  const [co, d] = PRIROVNANI[id], D = zvetsenyAtom(d), PR = 600, m = PR / D, X = 440, Y = 365, strom = (x, y, r, b = '#3f8a4f') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${b}"/>`, W = 105 * m, H = 68 * m, L = Math.max(1, 0.9 * m);
  const hriste = `<g class="hriste"><rect x="${f1(X - W / 2)}" y="${f1(Y - H / 2)}" width="${f1(W)}" height="${f1(H)}" fill="#58b368" stroke="#fff" stroke-width="${f1(L)}"/>${m > 0.5 ? `<path d="M${X} ${f1(Y - H / 2)}v${f1(H)}M${f1(X - W / 2)} ${f1(Y - 20 * m)}h${f1(16.5 * m)}v${f1(40 * m)}h${f1(-16.5 * m)}M${f1(X + W / 2)} ${f1(Y - 20 * m)}h${f1(-16.5 * m)}v${f1(40 * m)}h${f1(16.5 * m)}" fill="none" stroke="#fff" stroke-width="${f1(L)}"/><circle cx="${X}" cy="${Y}" r="${f1(9.15 * m)}" fill="none" stroke="#fff" stroke-width="${f1(L)}"/>` : ''}</g>`;
  let okoli = '';
  if (id === 'mak') okoli = `${rada(18, (i) => strom(28 + i * 49, i % 2 ? 26 : 44, 25, i % 3 ? '#3f8a4f' : '#4f9a5a'))}${rada(18, (i) => strom(28 + i * 49, i % 2 ? 618 : 600, 25, i % 3 ? '#3f8a4f' : '#4f9a5a'))}`;
  if (id === 'hrasek') {
    const dum = (x, y, u = 0) => `<g transform="translate(${x} ${y}) rotate(${u})"><rect x="-13" y="-9" width="26" height="18" fill="#b5482a"/><path d="M-13 0h26" stroke="#8d3319" stroke-width="2"/></g>`;
    okoli = `${cara('M-10 470Q220 430 440 452T890 420', '#fff', 15)}${cara('M640 -10Q610 200 640 436L668 650', '#fff', 13)}${rada(13, (i) => dum(40 + i * 66, 494 - 24 * Math.sin(i / 2.6) + (i % 2) * 6, i % 2 ? 6 : -5))}${rada(12, (i) => (i > 7 && i < 11 ? '' : dum(50 + i * 70, 414 + (i % 3) * 4, i % 2 ? -4 : 4)))}${rada(7, (i) => dum(690 + (i % 3) * 62, 50 + Math.floor(i / 3) * 62 + (i % 2) * 8, i % 2 ? 90 : 0))}${rada(6, (i) => dum(596 - (i % 2) * 46, 40 + Math.floor(i / 2) * 58))}${rada(70, (i) => strom(20 + ((i * 53) % 330), 14 + ((i * 37) % 150) * (1 - ((i * 53) % 330) / 700), 12, i % 3 ? '#3f8a4f' : '#4f9a5a'))}${rada(26, (i) => strom(60 + ((i * 97) % 520), 556 + ((i * 41) % 76), 10, i % 2 ? '#3f8a4f' : '#4f9a5a'))}`;
  }
  if (id === 'mic') okoli = `${[['#d9c987', 'M30 40L190 20L230 150L70 190Z'], ['#c3d58c', 'M210 14L380 6L390 120L250 146Z'], ['#d9c987', 'M620 460L800 430L850 560L660 610Z'], ['#c3d58c', 'M40 470L210 500L190 620L20 600Z'], ['#d9c987', 'M700 40L860 60L850 190L730 170Z'], ['#c3d58c', 'M420 520L590 500L620 620L440 630Z'], ['#d9c987', 'M20 250L130 240L150 350L30 380Z']].map(([b, t]) => `<path d="${t}" fill="${b}"/>`).join('')}<path d="M560 10Q690 60 660 170T740 330Q800 420 890 380V200Q820 60 700 -10Z" fill="#4f9a5a"/>${cara('M-10 430Q130 400 240 430T470 420T660 330T900 270', '#7db7e0', 12)}${cara('M-10 220Q200 260 440 306T890 470', '#fff', 6)}${cara('M330 -10Q400 180 440 306T380 650', '#fff', 6)}${[[440, 322, 118, 84], [232, 268, 46, 26], [388, 516, 34, 30], [676, 408, 40, 24]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#e0a184"/>${rada(Math.round(a / 3), (i) => { const u = i * 2.4, q = Math.sqrt((i + 0.5) / (a / 3)) * 0.86; return `<rect x="${f1(x + a * q * Math.cos(u) - 4)}" y="${f1(y + b * q * Math.sin(u) - 3)}" width="8" height="6" fill="#a8482c"/>`; })}`).join('')}`;
  const sm = -52 * (Math.PI / 180), kx = X + (PR / 2) * Math.cos(sm), ky = Y + (PR / 2) * Math.sin(sm);
  const stitek = (x, y, t, a = 'middle') => { const w = t.replace(/&nbsp;/g, ' ').length * 15.4 + 30, x0 = a === 'start' ? x : a === 'end' ? x - w : x - w / 2; return `<rect x="${f1(x0)}" y="${y - 32}" width="${f1(w)}" height="46" rx="8" fill="#fff" stroke="${ink}" stroke-width="3"/>${text(x0 + w / 2, y, t, { v: 28 })}`; };
  return svg(880, 730, `Kdyby jádro bylo velké jako ${co}, měl by atom průměr ${delkaText(D)}`, `<rect width="880" height="730" fill="${id === 'mic' ? '#a9cf8b' : '#8fcb8a'}"/><g transform="translate(440 365) scale(1.14) translate(-440 -322)">${okoli}</g>${hriste}<circle class="atom-kruh" cx="${X}" cy="${Y}" r="${PR / 2}" fill="#fff" fill-opacity=".16" stroke="${ink}" stroke-width="6" stroke-dasharray="20 14"/><circle cx="${X}" cy="${Y}" r="5" fill="${KLAD}"/>${cara(`M${X - 6} ${Y + 6}L${X - 92} ${Y + 92}`, ink, 4)}${stitek(X - 100, Y + 122, `jádro: ${co}`)}${cara(`M${f1(kx)} ${f1(ky)}L${f1(kx + 34)} ${f1(ky - 24)}`, ink, 4)}${stitek(kx + 30, ky - 30, `okraj atomu`, 'start')}${m < 0.5 ? `${cara(`M${f1(X + W / 2 + 4)} ${f1(Y - 5)}L${X + 60} ${Y - 78}`, ink, 4)}${stitek(X + 64, Y - 92, 'fotbalové hřiště')}` : stitek(X + (id === 'mak' ? 0 : 0), Y - Math.min(H / 2, 190) - (id === 'mak' ? -44 : 26), 'fotbalové hřiště')}`);
}

// ---------- 8 síly ----------
export function sily2d({ co, x }) {
  if (co === 'obal') { const X = 330, Y = 365, R = 262, u = -24 * (Math.PI / 180), ex = X + R * Math.cos(u), ey = Y + R * Math.sin(u), bod = (k) => [X + k * Math.cos(u), Y + k * Math.sin(u)], [a, b] = bod(228), [c, d] = bod(162), [e, f] = bod(84), [g, h] = bod(150);
    return svg(880, 730, 'Kladné jádro a záporný elektron se přitahují', `<circle cx="${X}" cy="${Y}" r="${R}" fill="none" stroke="#9aabbe" stroke-width="4" stroke-dasharray="10 9"/>${jadro2d(X, Y, 2, 2, 33)}${elektron(ex, ey, 24)}${elektron(X - R, Y, 24)}${sipka(a, b, c, d, SILA, 11, 1.2)}${sipka(e, f, g, h, SILA, 11, 1.2)}${text(596, 208, 'elektron, záporný', { a: 'start', b: ZAP, v: 30 })}${text(X, Y + 140, 'jádro, kladné', { b: KLAD, v: 30 })}${text(620, 420, 'přitahují se', { a: 'start', b: SILA, v: 34, w: 700 })}${text(620, 460, 'elektrickou silou', { a: 'start', b: SILA, v: 30 })}`); }
  // jádro helia: protony vlevo a vpravo, neutrony nahoře a dole
  const r = 52, X = 440, Y = 350, a = X - x * r, b = X + x * r, dy = Math.sqrt(3) * x * r, l = 40 + 92 * odpor(x), je = drzi(x), k = r + 14;
  return svg(880, 730, je ? 'Jádro helia: jaderná síla přemůže odpuzování protonů' : 'Protony se odpuzují a jaderná síla sem nedosáhne', `${je ? `<g class="jaderna">${sipka(a - k - 176, Y + 24, a - k, Y + 24, SILA, 18, 1.6)}${sipka(b + k + 176, Y + 24, b + k, Y + 24, SILA, 18, 1.6)}${sipka(X, Y - dy - k - 130, X, Y - dy - k, SILA, 18, 1.6)}${sipka(X, Y + dy + k + 130, X, Y + dy + k, SILA, 18, 1.6)}</g>` : ''}${neutron(X, Y - dy, r)}${neutron(X, Y + dy, r)}${proton(a, Y, r)}${proton(b, Y, r)}
    <g class="odpor">${sipka(a - k, Y - 24, a - k - l, Y - 24, KLAD, 11, 1.2)}${sipka(b + k, Y - 24, b + k + l, Y - 24, KLAD, 11, 1.2)}</g>${text(24, 50, 'elektrická síla', { a: 'start', b: KLAD, v: 32, w: 700 })}${text(24, 88, 'protony se odpuzují', { a: 'start', b: KLAD, v: 28 })}
    ${text(856, 50, 'silná jaderná síla', { a: 'end', b: je ? SILA : tl, v: 32, w: 700 })}${text(856, 88, je ? 'všechny se přitahují' : 'sem nedosáhne', { a: 'end', b: je ? SILA : tl, v: 28 })}${text(24, 700, je ? 'Jádro drží.' : 'Jádro nedrží.', { a: 'start', v: 36, w: 700 })}`);
}

// ---------- 9 zápis prvku ----------
export function znacka2d({ id, krok }) {
  const [zn, jmeno, p, A] = ATOMY[id], r = Math.min(52, 94 / sirka(A)), X = 212, x0 = zn.length > 1 ? 592 : 580, stred = (c) => x0 - 14 - 26 * String(c).length;
  return svg(880, 730, `Zápis prvku ${jmeno}: nukleonové číslo ${A}, protonové číslo ${p}`, `${jadro2d(X, 350, p, A - p, r)}${text(X, 640, `jádro: ${jmeno} ${A}`, { v: 32 })}
    <g>${text(x0 - 14, 312, A, { a: 'end', v: 86, w: 700, b: krok > 1 ? ink : '#7b8794' })}${text(x0 - 14, 458, p, { a: 'end', v: 86, w: 700, b: krok > 0 ? KLAD : '#7b8794' })}${text(x0, zn.length > 1 ? 416 : 422, zn, { a: 'start', v: zn.length > 1 ? 200 : 230, w: 700 })}</g>
    ${krok > 1 ? `${text(x0 - 60, 160, 'nukleonové číslo', { v: 32, w: 700 })}${cara(`M${stred(A)} 178V222`, ink, 4)}${hrot(stred(A), 226, 90, ink, 0.8)}` : ''}${krok > 0 ? `${text(x0 - 60, 576, 'protonové číslo', { v: 32, w: 700, b: KLAD })}${cara(`M${stred(p)} 538V494`, KLAD, 4)}${hrot(stred(p), 490, -90, KLAD, 0.8)}` : ''}`);
}

// ---------- 10 izotopy ----------
export function izotop2d(p, A) {
  const n = A - p, X = 180, Y = 150, velke = p > 10;
  return svg(360, 300, `Jádro: ${p} protonů a ${n} neutronů`, velke ? jadro2d(X, Y, p, n, 17.5) : `${drahy2d(X, Y, p, p > 2 ? [98, 134] : [128, 0], 13, -40)}${jadro2d(X, Y, p, n, p > 2 ? 19 : 32)}`);
}

// ---------- 11 vývoj představ ----------
const mraz = (i) => { const u = i * 2.39996, r = 118 * Math.sqrt(-Math.log(1 - (i + 0.5) / 262)) * 0.52; return [150 + r * Math.cos(u), 150 + r * Math.sin(u), r]; };
export const MODELY = {
  dalton: svg(300, 300, 'Plná kulička', `<defs><radialGradient id="m1" cx=".36" cy=".32"><stop offset="0" stop-color="#d9e2ec"/><stop offset=".5" stop-color="#8b9bad"/><stop offset="1" stop-color="#4c5c6e"/></radialGradient></defs><circle cx="150" cy="150" r="104" fill="url(#m1)"/>`),
  thomson: svg(300, 300, 'Kladná koule a v ní elektrony jako rozinky', `<circle cx="150" cy="150" r="118" fill="#f6bdb5" stroke="#d98579" stroke-width="4"/>${[[104, 92], [186, 82], [232, 146], [80, 168], [148, 150], [206, 214], [122, 224]].map(([x, y]) => elektron(x, y, 17)).join('')}`),
  rutherford: svg(300, 300, 'Malé kladné jádro a kolem něj elektrony', `${[0, 60, 120].map((u) => `<ellipse cx="150" cy="150" rx="128" ry="42" transform="rotate(${u} 150 150)" fill="none" stroke="#9aabbe" stroke-width="3"/>`).join('')}${[[0, 0], [60, 100], [120, 215]].map(([u, kde]) => { const a = (u * Math.PI) / 180, k = (kde * Math.PI) / 180, x = 128 * Math.cos(k), y = 42 * Math.sin(k); return `${elektron(150 + x * Math.cos(a) - y * Math.sin(a), 150 + x * Math.sin(a) + y * Math.cos(a), 14)}`; }).join('')}${kulka(150, 150, 17, KLAD, '+')}`),
  bohr: svg(300, 300, 'Elektrony obíhají ve vrstvách', `${drahy2d(150, 150, 8, [68, 122], 14)}${kulka(150, 150, 17, KLAD, '+')}`),
  dnes: svg(300, 300, 'Kolem jádra je oblak, kde se elektrony vyskytují', `<defs><radialGradient id="m5"><stop offset="0" stop-color="#1d55b0" stop-opacity=".55"/><stop offset=".45" stop-color="#1d55b0" stop-opacity=".24"/><stop offset="1" stop-color="#1d55b0" stop-opacity="0"/></radialGradient></defs><circle cx="150" cy="150" r="146" fill="url(#m5)"/>${rada(260, (i) => { const [x, y] = mraz(i); return `<circle cx="${f1(x)}" cy="${f1(y)}" r="2.6" fill="${ZAP}" opacity=".7"/>`; })}${kulka(150, 150, 11, KLAD, '+')}`),
};

// ---------- 12 zápis: Bohrův model lithia ----------
export const bohr2d = ({ popisky = true, w = 440, h = 560 } = {}) => svg(w, h, 'Bohrův model atomu lithia: v jádře 3 protony a 4 neutrony, v obalu 3 elektrony ve dvou vrstvách', `${drahy2d(220, 226, 3, [118, 196], 17, -90)}${jadro2d(220, 226, 3, 4, 25)}${popisky ? `${text(220, 462, 'atom lithia 7', { v: 32, w: 700 })}${proton(24, 510, 14)}${text(44, 519, 'proton', { a: 'start', v: 26 })}${neutron(158, 510, 14)}${text(178, 519, 'neutron', { a: 'start', v: 26 })}${elektron(306, 510, 13)}${text(325, 519, 'elektron', { a: 'start', v: 26 })}` : ''}`);

// ---------- náhrady 3D modelů ----------
export function pokus2d({ strili }) {
  const X = 460, Y = 210, R = 180, U = (u) => (u * Math.PI) / 180, konec = (u, r = R) => [X + r * Math.cos(U(u)), Y - r * Math.sin(U(u))], [a, b] = konec(163), [c, d] = konec(-163);
  return svg(800, 420, 'Zářič, zlatá fólie a stínítko pohledem shora', `<path d="M${f1(a)} ${f1(b)}A${R} ${R} 0 1 1 ${f1(c)} ${f1(d)}" fill="none" stroke="#b9c9c0" stroke-width="16"/><rect x="60" y="150" width="130" height="120" rx="8" fill="${TMAVY}"/><rect x="130" y="201" width="60" height="18" fill="#cdd5dd"/><circle cx="136" cy="210" r="11" fill="#6fe07a"/><rect x="${X - 4}" y="146" width="8" height="128" fill="${ZLA}"/>
    ${strili ? `${cara(`M150 ${Y}H${X}`, KLAD, 5)}${SMERY.slice(0, 21).filter((u, i, p) => p.indexOf(u) === i).map((u) => { const [x, y] = konec(u, R - 24); return sipka(X, Y, x, y, KLAD, jak(u) === 'rovne' ? 4 : 3, 0.7); }).join('')}` : ''}${text(125, 310, 'zářič v olovu')}${text(X, 318, 'zlatá fólie')}${text(646, 44, 'stínítko', { a: 'start' })}`);
}
export const atom2d = ({ p, n, e, obal = true }) => svg(800, 420, `Model atomu: protony ${p}, neutrony ${n}, elektrony ${obal ? e : 0}`, `${obal ? drahy2d(400, 210, e, [118, 188], 15) : ''}${p + n ? jadro2d(400, 210, p, n, Math.min(24, 47 / sirka(p + n))) : ''}`);

// orbital bez 3D: tečky a obrys bubliny v rovině obrázku
const BUBLINY = { s1: '#d98a00', s2: '#6d7f93', p2x: '#0b7048', p2: '#1d55b0', p2z: '#8a3fb3' };
export function orbital2d({ co, hledani, bublina }) {
  const X = 330, Y = 240, m = 205 / VYBER[co].dosah, bod = ([x, y]) => `${f1(X + m * x)} ${f1(Y - m * y)}`, styl = (o) => { const b = co === 'neon' ? BUBLINY[o] : ZAP; return `fill="${b}" fill-opacity=".16" stroke="${b}" stroke-width="4"`; };
  const tecky = mista(co).slice(0, hledani).map((q) => `M${bod(q)}h0`).join('');
  const obaly = bublina ? VYBER[co].z.filter((o) => o !== 'p2z').map((o) => (laloku(o) ? obrys(o).map((b) => `<path d="M${b.map(bod).join('L')}Z" ${styl(o)}/>`).join('') : `<circle cx="${X}" cy="${Y}" r="${f1(m * polomer(o))}" ${styl(o)}/>`)).join('') : '';
  return svg(660, 480, 'Místa, kde jsme elektron našli', `<path class="tecky" d="${tecky}" stroke="${ZAP}" stroke-width="${hledani > 300 ? 3.6 : hledani > 30 ? 6 : 12}" stroke-linecap="round" opacity=".7"/><g class="bubliny">${obaly}</g>${kulka(X, Y, 8, KLAD)}`);
}
