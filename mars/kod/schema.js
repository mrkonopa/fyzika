import { svg, cara, tvar, kruh, text, sipka, hrot, rada, f1, INK } from '../../spolecne/kod/kresby.js';
import { poloha, draha } from '../../spolecne/kod/drahy.js';
import { cislo, vyskok, vyskaV, dobaLetu, tiha, G, POLOMER, UHEL, JADRO, casPrima, casOdraz, odrazDraha, primaDraha, RYCHLOST } from './vypocet.js';

const ZEME = '#1d5fae', MARS = '#b4481c', PIS = '#d98a52', TUK = 'font-weight="700"', LED = '#eef4f8';
const vel = (n, dal = '') => `style="font-size:${n}px" ${dal}`;

// Kosmonaut zepředu, (x, y) = paty, k = velikost, ruce: 0 dole, 1 zvednuté
export const kosmonaut = (x, y, k = 1, ruce = 0, barva = '#f4f6f9') => {
  const O = '#33475f', kon = (d, w = 26) => `${cara(d, O, w + 7)}${cara(d, barva, w)}`, r = ruce ? ['M-26 -112L-54 -134L-64 -168', 'M26 -112L54 -134L64 -168'] : ['M-28 -112L-46 -84L-44 -54', 'M28 -112L46 -84L44 -54'];
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k})"><rect x="-38" y="-126" width="76" height="66" rx="12" fill="#aeb8c2" stroke="${O}" stroke-width="4"/>${kon('M-14 -58L-17 -12')}${kon('M14 -58L17 -12')}${cara('M-26 -6H-10M10 -6H26', O, 14)}<rect x="-29" y="-126" width="58" height="76" rx="16" fill="${barva}" stroke="${O}" stroke-width="4"/>${r.map((d) => kon(d, 20)).join('')}<rect x="-15" y="-98" width="30" height="20" rx="4" fill="#c9d3de" stroke="${O}" stroke-width="3"/>${kruh(0, -152, 30, barva, O, 4)}<rect x="-21" y="-167" width="42" height="29" rx="13" fill="#22344f"/>${cara('M-12 -158Q-8 -162 -2 -162', '#8fb0d8', 4)}</g>`;
};

// ---------- 1 výskok ----------
// t = čas od odrazu v sekundách, null = oba nahoře v nejvyšším bodě, -1 = stojí
export function skok(t) {
  const K = 1.5, Y = 440, sloupec = (x, kde, nebe, zem, nazev, b) => {
    const h = t === null ? vyskok(kde) : t < 0 ? 0 : vyskaV(kde, t), nahore = t === null || t >= dobaLetu(kde) / 2;
    return `<g transform="translate(${x} 0)"><rect width="640" height="${Y}" fill="${nebe}"/><rect y="${Y}" width="640" height="70" fill="${zem}"/>
      ${rada(4, (i) => `${cara(`M70 ${Y - i * 40 * K}h${i ? 26 : 0}`, INK, 4)}${i ? text(60, Y - i * 40 * K + 9, i * 40, INK, 'end') : ''}`)}${cara(`M70 ${Y}V${Y - 130 * K}`, INK, 4)}${text(70, Y - 130 * K - 16, 'cm')}
      ${nahore ? `${cara(`M110 ${Y - vyskok(kde) * K}H560`, b, 5, 'stroke-dasharray="14 12"')}${text(575, Y - vyskok(kde) * K + 11, `${Math.round(vyskok(kde))} cm`, b, 'end', vel(34, TUK)).replace(/x="[\d.]+" y="([\d.]+)"/, (_, y) => `x="620" y="${+y - 24}"`)}` : ''}
      <ellipse cx="310" cy="${Y + 8}" rx="${f1(56 - h * 0.22)}" ry="8" fill="rgb(0 0 0 / .22)"/>${kosmonaut(310, Y - h * K, K * 0.9, h > 3 ? 1 : 0)}${text(320, Y + 50, nazev, '#fff', 'middle', vel(34, TUK))}</g>`;
  };
  return svg(1320, 510, 'Stejný odraz na Zemi a na Marsu: na Zemi 40 centimetrů, na Marsu asi metr', sloupec(0, 'zeme', '#d9ebfa', '#3f7d3a', 'Země', ZEME) + sloupec(680, 'mars', '#f3dcc3', '#a4512a', 'Mars', MARS));
}

// ---------- 5 ozvěna ----------
const E = { x: 560, y: 640, k: 0.166 }, naKruhu = (r, stupne) => [E.x + r * E.k * Math.sin((stupne * Math.PI) / 180), E.y - r * E.k * Math.cos((stupne * Math.PI) / 180)];
const [OX, OY] = naKruhu(POLOMER, -UHEL / 2), [SX, SY] = naKruhu(POLOMER, UHEL / 2);
export const OSA = { x: 150, w: 900, max: 1000 }, naOse = (s) => OSA.x + (s / OSA.max) * OSA.w;
// rj = zkoušený poloměr jádra, t = čas od otřesu v sekundách (null = vlny neběží), sedi = zkoušená ozvěna se kryje se zachycenou
export function ozvena(rj, t, zkouska, sedi) {
  const [CX, CY] = naKruhu(rj, 0), kus = (body, s) => { let z = s; for (let i = 1; i < body.length; i++) { const [a, b] = [body[i - 1], body[i]], d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (z <= d) return [a[0] + ((b[0] - a[0]) * z) / d, a[1] + ((b[1] - a[1]) * z) / d]; z -= d; } return null; };
  const urazeno = t === null ? 1e9 : t * RYCHLOST * E.k, p1 = [[OX, OY], [SX, SY]], p2 = [[OX, OY], [CX, CY], [SX, SY]], b1 = kus(p1, urazeno), b2 = kus(p2, urazeno), hotovo = t === null ? 1e9 : t;
  const pik = (s, b, v, y) => cara(`M${f1(naOse(s) - 26)} ${y}l8 ${-v * 0.35}l8 ${v * 0.8}l8 ${-v * 1.45}l8 ${v * 1.5}l8 ${-v * 0.75}l8 ${v * 0.25}`, b, 5), radek = (y, nazev) => `${cara(`M${OSA.x} ${y}H${OSA.x + OSA.w}`, '#aab6c4', 4)}${text(OSA.x - 12, y + 9, nazev, INK, 'end')}`;
  return svg(1120, 935, 'Řez Marsem: vlny z otřesu běží k sondě přímo a odrazem od jádra. Dole záznam otřesů.', `<defs><clipPath id="ozv-orez"><rect width="1120" height="600"/></clipPath></defs>
    <g clip-path="url(#ozv-orez)">${kruh(E.x, E.y, POLOMER * E.k, '#e8a35e', '#b5623a', 9)}${kruh(E.x, E.y, rj * E.k, '#f0b429', sedi ? '#0b7048' : INK, sedi ? 8 : 5)}</g>
    ${text(E.x, 585, 'jádro', INK, 'middle', vel(32, TUK))}${((q) => text(q[0], q[1] + 11, 'plášť', INK, 'middle', vel(32)))(naKruhu((POLOMER + rj) / 2, -62))}
    ${cara(`M${f1(OX)} ${f1(OY)}L${f1(SX)} ${f1(SY)}`, ZEME, 5)}${cara(`M${f1(OX)} ${f1(OY)}L${f1(CX)} ${f1(CY)}L${f1(SX)} ${f1(SY)}`, '#8a1c1c', 5, 'stroke-dasharray="4 13"')}
    ${b1 && t !== null ? kruh(b1[0], b1[1], 15, ZEME, '#fff', 4) : ''}${b2 && t !== null ? kruh(b2[0], b2[1], 15, '#c62828', '#fff', 4) : ''}
    <g transform="translate(${f1(OX)} ${f1(OY)}) rotate(${-UHEL / 2})">${tvar('M0 -34L10 -12L32 -16L16 0L32 16L10 12L0 34L-10 12L-32 16L-16 0L-32 -16L-10 -12Z', '#ffc93c', INK, 4)}</g>${text(OX - 44, OY - 14, 'otřes', INK, 'end', vel(32, TUK))}
    <g transform="translate(${f1(SX)} ${f1(SY)}) rotate(${UHEL / 2})">${cara('M-22 -2L-14 -24M22 -2L14 -24', INK, 5)}<rect x="-20" y="-38" width="40" height="17" rx="4" fill="#dfe6ee" stroke="${INK}" stroke-width="4"/>${kruh(-38, -34, 14, '#3b6ea8', INK, 4)}${kruh(38, -34, 14, '#3b6ea8', INK, 4)}</g>${text(SX + 66, SY - 22, 'sonda InSight', INK, 'start', vel(32, TUK))}
    <rect x="0" y="640" width="1120" height="295" fill="#f3f7fb"/>${radek(735, 'sonda')}${zkouska ? radek(835, 'výpočet') : ''}
    ${text(naOse(casPrima), 678, 'přímá vlna', ZEME)}${text(naOse(casOdraz(JADRO)), 678, 'ozvěna od jádra', '#8a1c1c')}
    ${hotovo >= casPrima ? pik(casPrima, ZEME, 34, 735) : ''}${hotovo >= casOdraz(JADRO) ? pik(casOdraz(JADRO), '#8a1c1c', 24, 735) : ''}
    ${zkouska ? `${pik(casPrima, ZEME, 26, 835)}${pik(casOdraz(rj), sedi ? '#0b7048' : '#c62828', 24, 835)}` : ''}${t !== null && t < OSA.max ? cara(`M${f1(naOse(t))} 700V${zkouska ? 870 : 770}`, '#d98200', 5) : ''}
    ${rada(6, (i) => `${cara(`M${naOse(i * 180)} 888v12`, INK, 4)}${text(naOse(i * 180), 926, i * 3, INK)}`)}${cara(`M${OSA.x} 888H${OSA.x + OSA.w}`, INK, 4)}${text(1108, 926, 'min', INK, 'end')}`);
}

// ---------- 6 proč je červený ----------
export const CERVENY = {
  rez: svg(420, 280, 'Rezavý hřebík a kámen z Marsu mají stejnou barvu', `<rect width="420" height="280" fill="#f6ede4"/>
    <g transform="translate(110 40) rotate(9)">${tvar('M-34 0H34V16H-34ZM-11 16H11V176L0 206L-11 176Z', '#9aa6b2', INK, 4)}${tvar('M-34 0H6L-2 16H-34ZM-11 50L11 62V120L-3 132L-11 118ZM-11 150L6 158L4 190L0 206L-11 176Z', '#b4481c')}</g>
    ${tvar('M214 236L230 172L276 132L336 128L382 168L398 236Z', '#b4481c', '#5e2410', 5)}${tvar('M276 132L300 178L262 236H214L230 172Z', '#8f3714')}${tvar('M336 128L300 178L346 196L382 168Z', '#cf6a38')}${text(108, 268, 'rez')}${text(306, 268, 'kámen')}`),
  vzduch: svg(420, 280, 'Ve stejně velké krabici je na Zemi 160krát víc částic vzduchu než na Marsu', (() => {
    let s = 11; const n = () => (s = (s * 16807) % 2147483647) / 2147483647, tecky = rada(160, (i) => kruh(30 + (i % 10) * 17 + n() * 9 - 4, 28 + Math.floor(i / 10) * 12.6 + n() * 7 - 3, 4, ZEME));
    return `<rect x="16" y="14" width="180" height="212" rx="8" fill="#eef5fc" stroke="${INK}" stroke-width="5"/><g class="castice">${tecky}</g><rect x="224" y="14" width="180" height="212" rx="8" fill="#fbf0e6" stroke="${INK}" stroke-width="5"/>${kruh(322, 128, 4, MARS)}${text(106, 262, 'Země', ZEME, 'middle', TUK)}${text(314, 262, 'Mars', MARS, 'middle', TUK)}`;
  })()),
  voda: svg(420, 280, 'Suché koryto řeky na Marsu a led pod povrchem', `<rect width="420" height="280" fill="#f3dcc3"/>${tvar('M0 92L60 60L110 84L176 44L240 80L310 52L420 90V280H0Z', '#c8693a')}${tvar('M0 118Q120 100 420 124V280H0Z', '#b4562b')}
    ${tvar('M236 116C250 132 180 136 168 150C152 168 262 168 250 186C240 200 130 192 96 214H190C230 206 316 206 318 184C320 166 226 166 236 152C246 138 292 134 262 116Z', '#7f3514')}${cara('M120 208C170 196 270 202 284 184C292 170 198 168 204 152', '#a34b22', 5)}
    <rect y="214" width="420" height="66" fill="#8f4423"/>${tvar('M0 236Q80 228 150 238T300 234T420 240V268H0Z', LED, '#9fc0d6', 4)}${text(210, 262, 'led', '#1d4f73', 'middle', TUK)}`),
};

// ---------- 8 tíhová síla ----------
export function sila(m) {
  const Y = 640, K = 0.21, strana = (x, kde, nebe, zem, nazev, b) => { const F = tiha(m, kde); return `<g transform="translate(${x} 0)"><rect width="530" height="${Y}" fill="${nebe}"/><rect y="${Y}" width="530" height="260" fill="${zem}"/>${text(265, 60, nazev, b, 'middle', vel(44, TUK))}${kosmonaut(265, Y, 2.7)}
    ${kruh(265, Y - 235, 15, '#c62828', '#fff', 5)}${sipka(265, Y - 235, 265, Y - 235 + F * K + 34, '#fff', 30, 2.7)}${sipka(265, Y - 235, 265, Y - 235 + F * K + 27, '#c62828', 18, 2.3)}<rect x="318" y="${Y + 60}" width="190" height="62" rx="10" fill="#fff"/>${text(413, Y + 103, `${cislo(F)} N`, '#c62828', 'middle', vel(40, TUK))}</g>`; };
  return svg(1120, 900, `Astronaut o hmotnosti ${m} kilogramů: Země ho přitahuje silou ${tiha(m, 'zeme')} newtonů, Mars silou ${tiha(m, 'mars')} newtonů`, strana(0, 'zeme', '#d9ebfa', '#4c7f45', 'Země', ZEME) + strana(590, 'mars', '#f3dcc3', '#a4512a', 'Mars', MARS));
}

// ---------- 9 signál ----------
const Q = 262, naPapir = ([x, y]) => [560 + x * Q, 452 - y * Q], cesta = (b) => b.map((q, i) => `${i ? 'L' : 'M'}${naPapir(q).map(f1).join(' ')}`).join('');
let drahyKres = '';
export function signal(cas, faze) { // faze 0 až 1 = kde je zpráva
  drahyKres ||= `${cara(cesta(draha('zeme', cas)), ZEME, 4, 'opacity=".55"')}${cara(cesta(draha('mars', cas)), MARS, 4, 'opacity=".55"')}`;
  const [zx, zy] = naPapir(poloha('zeme', cas)), [mx, my] = naPapir(poloha('mars', cas)), u = Math.atan2(my - zy, mx - zx), stranou = (x, y, k) => [x + k * Math.cos(u) * 76, y + k * Math.sin(u) * 50 + 10], [zt, zu] = stranou(zx, zy, -1), [mt, mu] = stranou(mx, my, 1); // popisky leží na opačné straně než spojnice
  const uSlunce = (zx - 560) * (mx - 560) < 0 ? zy + ((my - zy) * (560 - zx)) / (mx - zx) : 0, popisek = uSlunce > 452 ? 398 : 524; // popisek Slunce uhne spojnici
  return svg(1120, 905, 'Dráhy Země a Marsu kolem Slunce s polohou planet ve zvolený den', `${drahyKres}${kruh(560, 452, 34, '#ffc93c', '#d98200', 5)}${text(560, popisek, 'Slunce', INK, 'middle', 'class="obrys"')}
    ${cara(`M${f1(zx)} ${f1(zy)}L${f1(mx)} ${f1(my)}`, INK, 4, 'stroke-dasharray="4 13"')}${faze === null ? '' : `<g transform="translate(${f1(zx + (mx - zx) * faze)} ${f1(zy + (my - zy) * faze)})">${tvar('M-19 -13H19V13H-19Z', '#fff', INK, 4)}${cara('M-18 -11L0 4L18 -11', INK, 4)}</g>`}
    ${kruh(zx, zy, 21, ZEME, '#fff', 4)}${kruh(mx, my, 15, MARS, '#fff', 4)}${text(zt, zu, 'Země', ZEME, 'middle', vel(32, 'class="obrys" font-weight="700"'))}${text(mt, mu, 'Mars', MARS, 'middle', vel(32, 'class="obrys" font-weight="700"'))}`);
}

// ---------- 11 vozítka na mapě ----------
export const MISE = [
  { rok: 1997, sirka: 19.1, delka: -33.2, nazev: 'Sojourner', dx: 0, dy: -30, krok: 1 }, { rok: 2004, sirka: -14.6, delka: 175.5, nazev: 'Spirit', dx: -30, dy: 58, a: 'end', krok: 2 }, { rok: 2004, sirka: -1.9, delka: -5.5, nazev: 'Opportunity', dx: 0, dy: 60, krok: 2 },
  { rok: 2012, sirka: -4.6, delka: 137.4, nazev: 'Curiosity', dx: -28, dy: 40, a: 'end', krok: 3 }, { rok: 2021, sirka: 18.4, delka: 77.5, nazev: 'Perseverance', dx: 0, dy: -30, krok: 4 }, { rok: 2021, sirka: 25.1, delka: 109.9, nazev: 'Ču-žung', dx: 24, dy: -26, a: 'start', krok: 5 },
];
export const pruzkum = (n) => svg(1800, 632, 'Mapa Marsu s místy, kde přistála vozítka', `<image href="data/mars.webp" x="0" y="-134" width="1800" height="900" preserveAspectRatio="none"/>${text(24, 610, 'Mapa celého Marsu, sestavená ze snímků sond Viking. Barvy jsou přibližné.', '#fff', 'start', `${vel(26)} paint-order="stroke" stroke="#3a1a0c" stroke-width="7" stroke-linejoin="round"`)}
  ${MISE.filter((q) => q.krok <= n).map((q) => { const x = (q.delka + 180) * 5, y = (90 - q.sirka) * 5 - 134, w = q.nazev.length * 19 + 34, a = q.a || 'middle', X = a === 'middle' ? x - w / 2 : a === 'end' ? x + q.dx - w : x + q.dx, Y = y + q.dy - 34; return `<g class="misto-mise">${kruh(x, y, 15, q.krok === n ? '#ffc93c' : '#fff', INK, 6)}<rect x="${f1(X)}" y="${f1(Y)}" width="${w}" height="46" rx="8" fill="${q.krok === n ? '#ffc93c' : '#fff'}" stroke="${INK}" stroke-width="4"/>${text(X + w / 2, Y + 34, q.nazev, INK, 'middle', vel(31, TUK))}</g>`; }).join('')}`);

// ---------- 12 co nevíme ----------
const otaznik = (x, y, v = 90) => text(x, y, '?', '#fff', 'middle', `style="font-size:${v}px;font-weight:700" paint-order="stroke" stroke="${INK}" stroke-width="14" stroke-linejoin="round"`);
export const NEVIME = {
  zivot: svg(420, 280, 'Uzavřená zkumavka s horninou, kterou odebralo vozítko', `<rect width="420" height="280" fill="#f3dcc3"/>${tvar('M0 214Q120 196 230 212T420 208V280H0Z', '#a4512a')}<g transform="translate(210 132) rotate(-68)"><rect x="-26" y="-118" width="52" height="236" rx="24" fill="#c9d3de" stroke="${INK}" stroke-width="6"/><rect x="-14" y="-52" width="28" height="142" rx="8" fill="#fff" stroke="${INK}" stroke-width="4"/>${tvar('M-12 -20H12V80Q12 88 4 88H-4Q-12 88 -12 80Z', '#b4481c')}<rect x="-30" y="-122" width="60" height="38" rx="8" fill="#5d6873" stroke="${INK}" stroke-width="5"/></g>${otaznik(330, 92)}`),
  mesice: svg(420, 280, 'Mars a jeho malý měsíc s otazníkem', `<defs><clipPath id="mes-orez"><rect width="420" height="280"/></clipPath></defs><g clip-path="url(#mes-orez)"><rect width="420" height="280" fill="#0b1222"/>${rada(26, (i) => kruh((i * 97) % 420, (i * 61) % 280, 1.6 + (i % 3) * 0.6, '#c8d4e4'))}${kruh(110, 300, 150, '#c9693a')}${tvar('M0 214Q60 190 130 206T250 246V280H0Z', '#a8502a')}${tvar('M262 92Q270 58 312 58Q356 52 372 84Q384 116 352 134Q316 148 286 136Q256 126 262 92Z', '#9c9086', '#d8cfc4', 4)}${kruh(300, 96, 17, '#776b62')}${kruh(342, 88, 9, '#776b62')}${kruh(330, 118, 7, '#776b62')}${otaznik(226, 84)}</g>`),
  stred: svg(420, 280, 'Řez Marsem, uprostřed otazník', `${kruh(210, 140, 134, '#e8a35e', '#b5623a', 7)}${kruh(210, 140, 70, '#f0b429', '#b8820f', 4)}<circle cx="210" cy="140" r="30" fill="#c9d3de" stroke="${INK}" stroke-width="4" stroke-dasharray="7 6"/>${text(210, 158, '?', INK, 'middle', 'style="font-size:50px;font-weight:700"')}`),
};
