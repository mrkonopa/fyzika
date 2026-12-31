import { svg, cara, tvar, kruh, text, sipka, rada, f1, INK } from '../../spolecne/kod/kresby.js';
import { CESKO } from '../../mars/kod/cesko.js';
import { cislo, srazka, vHodinu, KOMETARNI, ZEME, TELESA, ZVUK, VYBUCH, MESTO, zaZvukem, BARRINGER, CHICXULUB, RIES, naMape, BODY, vzdalenost, ZAKLADNA, bolid, uhly, zUhlu, STARI } from './vypocet.js';

const TMA = '#0b1222', TUK = 'font-weight="700"', NB = '\u00a0', ZLUTA = '#ffd23f', MODRA = '#8fd0f0', CERV = '#ff7a5c', ZEL = '#7fd68a', SVE = '#c9d6e8', OHEN = '#ffb347', RAD = Math.PI / 180;
const vel = (n, dal = '') => `style="font-size:${n}px" ${dal}`, obrysTma = (n) => vel(n, `class="obrys-tma" ${TUK}`), obrysBila = (n) => vel(n, `class="obrys-bily" ${TUK}`), hvezdy = (w, h, n = 40, mimo = []) => rada(n, (i) => { const x = (i * i * 53 + i * 197 + 31) % w, y = (i * i * 29 + i * 113 + 17) % h; return mimo.some(([a, b, c, d]) => x > a && x < c && y > b && y < d) ? '' : kruh(x, y, 1.5 + (i % 3) * 0.7, '#c8d4e4'); });
const orez = (id, w, h, o, r = 14) => `<defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${o}</g>`, obraz = (k, x, y, w, h, dal = '') => `<image href="data/${k}.webp" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" ${dal}/>`;
const platno = (w, h, b = TMA) => `<rect width="${w}" height="${h}" fill="${b}"/>`, usek = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a))), nah = (i) => { const q = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return q - Math.floor(q); };
const kamen = (x, y, r, fix = 0, b = '#6b6157', o = '#a2978a', w = 4) => `${tvar(`M${rada(11, (i) => { const u = (i / 11) * 2 * Math.PI, q = r * (0.86 + 0.22 * nah(i + fix)); return `${i ? 'L' : ''}${f1(x + q * Math.cos(u))} ${f1(y + q * Math.sin(u))}`; })}Z`, b, o, w)}${r > 16 ? rada(4, (i) => kruh(x + r * 0.5 * Math.cos(i * 1.7 + fix), y + r * 0.45 * Math.sin(i * 1.9 + fix), r * (0.09 + 0.05 * nah(i + fix + 40)), 'rgb(0 0 0 / .22)')) : ''}`;
// Svítící stopa: hlava v (x, y), ohon se táhne k (x2, y2)
const stopa = (id, x, y, x2, y2, w = 16, b = '#fff', k = OHEN) => { const d = Math.hypot(x2 - x, y2 - y) || 1, nx = (-(y2 - y) / d) * w, ny = ((x2 - x) / d) * w; return `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x2)}" y2="${f1(y2)}"><stop offset="0" stop-color="${b}"/><stop offset=".3" stop-color="${k}" stop-opacity=".85"/><stop offset="1" stop-color="${k}" stop-opacity="0"/></linearGradient></defs><path d="M${f1(x + nx)} ${f1(y + ny)}L${f1(x2)} ${f1(y2)}L${f1(x - nx)} ${f1(y - ny)}Z" fill="url(#${id})"/>${kruh(x, y, w, b)}`; };
const obloha = (id, w, h, body) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${body.map(([o, b]) => `<stop offset="${o}" stop-color="${b}"/>`).join('')}</linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${id})"/>`;
const NOC = [[0, '#070b16'], [0.45, '#101d3a'], [1, '#2a4570']];
const clovek = (x, y, k = 1, b = '#e0b070') => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k})">${cara('M-9 0L-6 -34M9 0L6 -34', '#46618c', 11)}${tvar('M-15 -34Q-15 -76 0 -76T15 -34Z', b, INK, 3)}${kruh(0, -92, 15, '#f1c9a5', INK, 3)}</g>`;
const strom = (x, y, k = 1, b = '#24513b') => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k})"><rect x="-4" y="-16" width="8" height="18" fill="#4a3527"/>${tvar('M-24 -14L0 -74L24 -14Z', b)}</g>`;
const otaznik = (x, y, k = 90) => text(x, y, '?', ZLUTA, 'middle', obrysTma(k));

// ---------- 1 padá tohle hvězda ----------
export const otazka = (znam) => svg(1320, 510, 'Noční obloha se svítící čárou a obrysy stromů', orez('me-ot', 1320, 510, `${obraz('foto-perseida', 0, 0, 1320, 510)}
  ${znam ? `${kruh(300, 330, 128, '#101a30', '#fff', 6)}${kamen(300, 330, 74, 3, '#8a7a66', '#c9b89f', 5)}${cara('M414 272L530 226', '#fff', 5)}${text(300, 494, 'zrnko prachu, hodně zvětšené', '#fff', 'middle', obrysTma(32))}` : `${sipka(700, 330, 700, 196, ZLUTA, 9, 1.7)}${text(700, 376, 'co je tohle?', '#fff', 'middle', obrysTma(40))}`}${text(1300, 492, 'foto: NASA/Bill Ingalls', '#fff', 'end', obrysTma(24))}`));

// ---------- 2 tři jména ----------
const faze = (n, pismena) => `${obloha('me-fg', 1120, 905, [[0, '#060a14'], [0.34, '#0d1730'], [0.62, '#28508a'], [0.86, '#7fb3dc'], [1, '#a9cfe8']])}${hvezdy(1120, 300, 46, [[80, 60, 720, 250]])}
    ${tvar('M0 812Q280 770 620 800T1120 782V905H0Z', '#5e8a4e')}${strom(120, 806, 1.5)}${strom(196, 800, 1.1, '#2c6047')}${strom(1064, 794, 1.5)}${cara('M150 150L890 772', 'rgb(255 255 255 / .3)', 4, 'stroke-dasharray="4 16"')}
    ${n > 0 ? kamen(210, 200, 46, 7) : ''}${n > 1 ? stopa('me-fs', 640, 562, 400, 360, 17) : ''}${n > 2 ? `${tvar('M806 806Q896 756 990 804Q896 838 806 806Z', '#6f5a41', '#4b3b29', 4)}${kamen(896, 790, 32, 2, '#2b2724', '#5d554d')}` : ''}
    ${pismena ? [[210, 200, 330, 130, 'A'], [560, 494, 660, 420, 'B'], [896, 780, 896, 660, 'C']].map(([a, b, c, d, p]) => `${cara(`M${a} ${b}L${c} ${d}`, '#fff', 5)}${kruh(c, d, 42, '#fff')}${text(c, d + 19, p, INK, 'middle', vel(56, TUK))}`).join('') : `${n > 0 ? text(276, 172, 'meteoroid', '#fff', 'start', obrysTma(48)) : ''}${n > 1 ? text(676, 520, 'meteor', ZLUTA, 'start', obrysTma(48)) : ''}${n > 2 ? text(896, 720, 'meteorit', '#fff', 'middle', obrysTma(48)) : ''}`}`;
export const jmena = (n) => svg(1120, 905, `Kámen ${['', 'letí vesmírem', 'svítí ve vzduchu', 'leží na zemi'][Math.min(n, 3)]}`, orez('me-fa', 1120, 905, `${faze(n)}${text(40, 66, 'vesmír', SVE, 'start', vel(32))}${text(40, 520, 'vzduch', '#dbe9f7', 'start', vel(32))}`));
export const fazeList = () => svg(1120, 905, 'Tři fáze cesty kamene označené písmeny A, B a C', orez('me-fl', 1120, 905, faze(3, true))).replace('<svg', '<svg class="stavba"');

// ---------- 3 proč září ----------
export const HORE = 140, DOLE = 76, zbyva = (v) => Math.max(0, 1 - usek(v, 112, 80) ** 1.6), hustota = (v) => 2 ** ((HORE - v) / 9); // výška v km; kolik kamene zbývá; kolikrát je vzduch hustší než nahoře (jen pro kresbu)
export function zar(v) {
  const X = 560, Y = 420, r = 96 * Math.cbrt(zbyva(v)), sila = usek(v, 124, 98) * (v > 80 ? 1 : usek(v, 76, 80)), n = Math.round(24 + 210 * usek(v, HORE, 82)), posun = (HORE - v) * 46;
  return svg(1120, 905, `Kámen ve výšce ${Math.round(v)} km${r < 4 ? ' se celý vypařil' : sila > 0.1 ? ' svítí, vzduch před ním je stlačený' : ''}`, orez('me-za', 1120, 905, `${obloha('me-zg', 1120, 905, [[0, '#070b16'], [1, `rgb(${f1(12 + 20 * usek(v, HORE, 80))} ${f1(22 + 40 * usek(v, HORE, 80))} ${f1(46 + 66 * usek(v, HORE, 80))})`]])}
    <defs><radialGradient id="me-zz"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${ZLUTA}" stop-opacity=".9"/><stop offset=".7" stop-color="#ff7a2c" stop-opacity=".5"/><stop offset="1" stop-color="#ff7a2c" stop-opacity="0"/></radialGradient></defs>
    ${sila ? `<path d="M${X - r - 30} ${Y}Q${X - 70} 160 ${X - 16} -40H${X + 16}Q${X + 70} 160 ${X + r + 30} ${Y}A${r + 30} ${r + 30} 0 0 1 ${X - r - 30} ${Y}Z" fill="#ff9d3c" opacity="${f1(0.55 * sila)}"/><ellipse cx="${X}" cy="${f1(Y + r * 0.7)}" rx="${f1((r + 74) * sila)}" ry="${f1((r * 0.7 + 70) * sila)}" fill="url(#me-zz)"/>` : ''}
    ${rada(n, (i) => { const x = nah(i) * 1120, y = 905 - ((nah(i + 500) * 905 + posun) % 905), dx = x - X, dy = y - Y; if (Math.abs(dx) < r + 60 && dy < r + 60 && dy > -420) return ''; if ((x < 420 && y < 100) || (Math.abs(dx) < 260 && dy > 120 && dy < 330)) return ''; return kruh(x, y, 6, '#9cc4ea'); })}
    ${sila ? rada(Math.round(64 * sila), (i) => { const u = (18 + 144 * nah(i + 90)) * RAD, q = r + 18 + 40 * nah(i + 170) ** 1.4; return kruh(X + q * 1.08 * Math.cos(u), Y + q * Math.sin(u), 6, nah(i + 9) > 0.45 ? '#fff' : ZLUTA); }) : ''}
    ${r > 3 ? kamen(X, Y, r, 5, sila > 0.5 ? '#8a4a2c' : '#6b6157', sila > 0.5 ? '#ffb27a' : '#a2978a', 5) : ''}${sila && r > 3 ? rada(12, (i) => { const u = nah(i + 33), y = Y - r - 20 - ((u * 330 + posun * 1.4) % 330); return kamen(X + (nah(i + 60) - 0.5) * (60 + r), y, 5 + 5 * nah(i), i, '#ffcf8a', 'none', 0); }) : ''}
    ${v > 126 ? `${sipka(X + 190, 330, X + 190, 520, '#fff', 8, 1.5)}${text(X + 222, 436, 'letí dolů', '#fff', 'start', obrysTma(36))}` : ''}${sila > 0.6 && r > 20 ? `${text(X, Y + r + 118, 'stlačený žhavý vzduch', ZLUTA, 'middle', obrysTma(38))}` : ''}${r <= 3 ? text(X, 600, 'nic z něj nezbylo', '#fff', 'middle', obrysTma(42)) : ''}
    ${text(40, 74, `výška ${Math.round(v)}${NB}km`, '#fff', 'start', obrysTma(44))}`));
}

// ---------- 4 jak velké těleso co udělá ----------
export function teleso(i) {
  const t = TELESA[i], M = [11, 11, 120, 60, 17, 7, 0.034][i], px = t.m * (i < 2 ? 1000 : 1) * M, G = 800; // px = průměr na obrázku
  const okno = (x, y, r) => `<rect x="${x}" y="${y}" width="24" height="26" fill="${r ? '#101a2c' : '#ffe08a'}" stroke="${INK}" stroke-width="2"/>`, dum = (x, r) => `<rect x="${x}" y="${G - 190}" width="150" height="190" fill="#8d9aa8" stroke="${INK}" stroke-width="4"/>${rada(12, (k) => okno(x + 18 + (k % 3) * 44, G - 172 + Math.floor(k / 3) * 44, r))}`;
  const S = [60, 130], K = [470, 420 + (i > 2 ? 40 : 0)], jas = [4, 8, 18, 34, 46, 40, 0][i];
  return svg(1120, 905, `Těleso o velikosti ${t.jak}: ${t.dej}`, orez('me-te', 1120, 905, `${obloha('me-tg', 1120, 905, i === 6 ? [[0, '#2a0f0c'], [0.6, '#8a3a1c'], [1, '#d9782f']] : NOC)}${i < 6 ? hvezdy(1120, 560, 40, [[600, 60, 1120, 560], [40, 60, 520, 480]]) : ''}
    ${i < 6 ? stopa('me-ts', K[0] - (i > 4 ? 60 : 0), K[1] + (i > 4 ? 150 : 0), S[0], S[1], jas * 0.62) : ''}${i > 2 && i < 6 ? `<defs><radialGradient id="me-tz"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#ffe9a8" stop-opacity=".7"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs><circle cx="${K[0] - (i > 4 ? 60 : 0)}" cy="${K[1] + (i > 4 ? 150 : 0)}" r="${jas * 4}" fill="url(#me-tz)"/>` : ''}
    ${tvar(`M0 ${G - 6}Q300 ${G - 26} 640 ${G}T1120 ${G - 10}V905H0Z`, i === 6 ? '#3a1c12' : '#24402f')}
    ${i < 2 ? clovek(330, G + 6, 1.15) : ''}${i === 2 ? `${kamen(180, G - 4, 14, 3, '#6b6157', '#d8cdbd', 3)}${kamen(236, G + 4, 10, 6, '#6b6157', '#d8cdbd', 3)}${kamen(300, G - 6, 8, 9, '#6b6157', '#d8cdbd', 3)}` : ''}${i === 3 || i === 4 ? `${dum(110, i === 4)}${dum(300, i === 4)}${i === 4 ? rada(22, (k) => tvar(`M${f1(100 + 370 * nah(k))} ${f1(G - 10 - 60 * nah(k + 30))}l10 -14l6 16Z`, '#bfe3f7')) : ''}` : ''}
    ${i === 5 ? [[190, 8, -86], [310, 6, -83], [430, 12, -87], [556, 12, 87], [676, 8, 84], [796, 6, 86]].map(([x, y, u]) => `<g transform="translate(${x} ${G + y}) rotate(${u})" stroke="#16301f" stroke-width="2.5">${strom(0, 0, 1.2, '#5b9a72')}</g>`).join('') : ''}
    ${i === 6 ? `${rada(26, (k) => cara(`M${f1(nah(k) * 1120)} ${f1(120 + nah(k + 40) * 480)}l-26 60`, '#ffc27a', 5, 'opacity=".7"'))}` : ''}
    <rect x="606" y="150" width="474" height="560" rx="18" fill="#f7f1e3" stroke="${INK}" stroke-width="5"/>${text(843, 210, `${t.jak}, ${t.co}`, INK, 'middle', vel(36, TUK))}
    ${i < 2 ? `${kamen(700, 460, px / 2, 4, '#6b6157', INK, i ? 4 : 1.5)}${kruh(910, 460, 10 * M, '#cfd4da', INK, 4)}${kruh(910, 460, 8.6 * M, 'none', '#8d9aa8', 3)}${text(910, 482, `1${NB}Kč`, INK, 'middle', vel(62, TUK))}${text(843, 684, 'vedle koruny', INK, 'middle', vel(30))}` : ''}
    ${i > 1 && i < 6 ? `${kamen([0, 0, 760, 880, 880, 872][i], 628 - px * 0.53, px / 2, 4, '#6b6157', INK, 4)}${cara('M630 632H1056', INK, 5)}${clovek([0, 0, 950, 680, 660, 654][i], 630, (1.8 * M) / 107)}${i > 3 ? sipka(654 + (i === 4 ? 6 : 0), 520, 654 + (i === 4 ? 6 : 0), 606 - (i === 4 ? 14 : 0), '#c0392b', 6, 1.1) : ''}${text(843, 684, 'vedle člověka', INK, 'middle', vel(30))}` : ''}
    ${i === 6 ? `${kamen(800, 628 - px * 0.53, px / 2, 4, '#6b6157', INK, 4)}${tvar(`M880 632L970 ${632 - 8849 * M}L1062 632Z`, '#c9d2dc', INK, 4)}${tvar(`M950 ${632 - 8849 * M + 66}L970 ${632 - 8849 * M}L990 ${632 - 8849 * M + 66}Z`, '#fff', INK, 3)}${cara('M622 632H1066', INK, 5)}${text(843, 684, 'vedle hory Everest', INK, 'middle', vel(30))}` : ''}
    ${text(560, 878, t.dej, '#fff', 'middle', obrysTma(42))}`));
}

// ---------- 5 ráno je jich víc ----------
export function smer(h) {
  const X = 560, Y = 480, R = 150, f = h * 15 * RAD, p = [X + R * Math.cos(f), Y - R * Math.sin(f)], ven = [Math.cos(f), -Math.sin(f)], v = vHodinu(h), L = v * 3.4, z = [p[0] + ven[0] * 46, p[1] + ven[1] * 46];
  // zrnka letí ze všech stran stejně rychle, ale Země jim letí naproti (na obrázku nahoru)
  const zrnka = rada(54, (i) => { const u = nah(i) * 2 * Math.PI, a = [KOMETARNI * Math.cos(u), KOMETARNI * Math.sin(u) + ZEME], w = Math.hypot(...a), s = a.map((c) => c / w), b = 1.15 + 1.6 * nah(i + 70), bok = (nah(i + 140) - 0.5) * 1.5 * R; const q = [X - s[0] * R * b - s[1] * bok, Y - s[1] * R * b + s[0] * bok]; if (nah(i + 210) > w / (KOMETARNI + ZEME) || Math.hypot(q[0] - X, q[1] - Y) < R + 34 || (q[0] < 330 && q[1] < 400)) return ''; const d = w * 1.05; return `${cara(`M${f1(q[0] - s[0] * d)} ${f1(q[1] - s[1] * d)}L${f1(q[0])} ${f1(q[1])}`, '#d9b26a', 4, 'opacity=".75"')}${kruh(q[0], q[1], 5, '#ffe6b0')}`; });
  return svg(1120, 905, `Země shora, člověk stojí v místě, kde je ${Math.round((h + 24) % 24)} hodin, zrnka přilétají rychlostí ${Math.round(v)} km/s`, orez('me-sm', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 34, [[200, 120, 920, 850]])}
    ${rada(4, (i) => sipka(24, 560 + i * 70, 150, 560 + i * 70, '#ffc93c', 6, 1.2))}${text(24, 512, 'světlo od Slunce', ZLUTA, 'start', obrysTma(32))}${zrnka}
    ${kruh(X, Y, R, '#3f83c4')}${tvar(`M${X} ${Y - R}A${R} ${R} 0 0 1 ${X} ${Y + R}Z`, '#0d2440')}${kruh(X, Y, R, 'none', '#8fc4ef', 4)}
    ${sipka(120, 270, 120, 110, ZEL, 11, 2)}${text(24, 326, 'tudy letí Země', ZEL, 'start', obrysTma(34))}
    <g transform="translate(${f1(p[0])} ${f1(p[1])}) rotate(${f1(90 - h * 15)})">${clovek(0, 0, 0.72)}</g>
    ${sipka(z[0] + ven[0] * (L + 40), z[1] + ven[1] * (L + 40), z[0] + ven[0] * 40, z[1] + ven[1] * 40, '#fff', 9, 1.6)}
    ${text(1080, 850, `letí na něj ${Math.round(v)}${NB}km/s`, '#fff', 'end', obrysTma(44))}`));
}

// ---------- 7 tři roje ----------
const roj = (id, popis, X, Y, barva, n, dal) => svg(420, 280, popis, orez(id, 420, 280, `${obloha(`${id}g`, 420, 280, NOC)}${hvezdy(420, 280, 16, [[210, 130, 420, 280]])}${rada(n, (i) => { const u = (i / n) * 2 * Math.PI + nah(i) * 0.6, a = 40 + 60 * nah(i + 20), b = a + 40 + 70 * nah(i + 50); return stopa(`${id}s${i}`, X + b * Math.cos(u), Y + b * Math.sin(u), X + a * Math.cos(u), Y + a * Math.sin(u), 3.4, '#fff', barva); })}${dal}`));
const hlavaKomety = (id, x, y) => `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#8fd0f0" stop-opacity="0"/></radialGradient><linearGradient id="${id}o" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#bfe6fb" stop-opacity=".9"/><stop offset="1" stop-color="#bfe6fb" stop-opacity="0"/></linearGradient></defs><path d="M${x} ${y - 13}L${x + 130} ${y - 34}V${y + 24}L${x} ${y + 13}Z" fill="url(#${id}o)"/><circle cx="${x}" cy="${y}" r="26" fill="url(#${id})"/>`;
export const ROJE = {
  perseidy: roj('me-r1', 'Padající hvězdy z jednoho místa a kometa', 150, 110, OHEN, 9, hlavaKomety('me-k1', 268, 226)),
  leonidy: roj('me-r2', 'Spousta padajících hvězd z jednoho místa a kometa', 150, 110, '#9fd8ff', 16, hlavaKomety('me-k2', 268, 226)),
  geminidy: roj('me-r3', 'Padající hvězdy z jednoho místa a kamenná planetka', 150, 110, '#ffe08a', 11, kamen(330, 218, 40, 12, '#5a6a80', '#9fb2cc')),
};

// ---------- 9 Čeljabinsk ----------
const KM = 15, PX = 760, PY = 790; // měřítko: 15 px na kilometr; PX, PY = pod místem výbuchu
export const KONEC = 150;
export function celjabinsk(t) {
  const V = [PX, PY - VYBUCH * KM], M = PX - MESTO * KM, r = ZVUK * t * KM, rana = t >= zaZvukem, blesk = 1 - usek(t, 0, 14), dum = (x, h, k) => `<rect x="${x}" y="${PY - h}" width="66" height="${h}" fill="#9aa6b4" stroke="${INK}" stroke-width="4"/>${rada(Math.floor(h / 34) * 2, (i) => `<rect x="${x + 11 + (i % 2) * 26}" y="${PY - h + 12 + Math.floor(i / 2) * 32}" width="18" height="18" fill="${rana ? '#101a2c' : '#cfe8f7'}" stroke="${INK}" stroke-width="2"/>`)}`;
  return svg(1120, 905, `Čas ${Math.round(t)} s po záblesku, ${rana ? 'rána dorazila do města a okna praskla' : 'zvuk je teprve na cestě'}`, orez('me-ce', 1120, 905, `${obloha('me-cg', 1120, 905, [[0, '#8db6dc'], [0.7, '#d5e5f2'], [1, '#eef4f8']])}
    ${cara(`M1120 ${V[1] - 118}L${V[0]} ${V[1]}`, '#fff', 26)}${cara(`M1120 ${V[1] - 118}L${V[0]} ${V[1]}`, '#dfe7ee', 12)}${blesk > 0 ? `${kruh(V[0], V[1], 60 + 200 * blesk, `rgb(255 244 190 / ${(0.75 * blesk).toFixed(2)})`)}${kruh(V[0], V[1], 26, '#fff')}` : kruh(V[0], V[1], 9, '#fff', INK, 3)}
    ${t > 1 ? `<circle cx="${V[0]}" cy="${V[1]}" r="${f1(r)}" fill="none" stroke="#c0392b" stroke-width="9"/><circle cx="${V[0]}" cy="${V[1]}" r="${f1(Math.max(0, r - 22))}" fill="none" stroke="#c0392b" stroke-width="4" opacity=".45"/>` : ''}
    <rect y="${PY}" width="1120" height="${905 - PY}" fill="#e9eef3"/>${cara(`M0 ${PY}H1120`, INK, 5)}${dum(M - 130, 118)}${dum(M - 50, 186)}${dum(M + 30, 84)}
    ${rana ? rada(16, (i) => tvar(`M${f1(M - 140 + 250 * nah(i))} ${f1(PY - 6 - 90 * nah(i + 30) * (1 - usek(t, zaZvukem, KONEC)))}l12 -16l6 18Z`, '#5fa8d3', INK, 1.5)) : ''}
    ${cara(`M${PX + 170} ${V[1]}V${PY}M${PX + 154} ${V[1]}h32M${PX + 154} ${PY - 4}h32`, INK, 5)}${text(PX + 190, PY - 200, `${VYBUCH}${NB}km`, INK, 'start', obrysBila(40))}
    ${text(M, 868, 'Čeljabinsk', INK, 'middle', vel(38, TUK))}${text(40, 76, `${Math.round(t)}${NB}s po záblesku`, INK, 'start', obrysBila(46))}${rana ? text(M + 130, PY - 150, 'PRÁSK!', '#a5281b', 'start', obrysBila(66)) : t > 38 ? text(PX, V[1] + 84, 'zvuk se šíří', '#a5281b', 'middle', obrysBila(34)) : ''}`));
}

// ---------- 10 kráter Barringer ----------
export function krater(n) {
  const k = 0.72, X = 560, Y = 520, w = (BARRINGER.sirka * k) / 2, d = BARRINGER.hloubka * k, r = (BARRINGER.kamen * k) / 2;
  const jama = `M0 ${Y}H${X - w - 130}Q${X - w - 40} ${Y - 6} ${X - w} ${Y - 34}Q${X - w * 0.72} ${Y + d * 0.55} ${X - w * 0.42} ${Y + d}H${X + w * 0.42}Q${X + w * 0.72} ${Y + d * 0.55} ${X + w} ${Y - 34}Q${X + w + 40} ${Y - 6} ${X + w + 130} ${Y}H1120V905H0Z`, zem = n < 3 ? `M0 ${Y}H1120V905H0Z` : jama;
  return svg(1120, 905, ['Rovná poušť', 'Ze šikma přilétá železný kámen široký 50 metrů', 'Kámen narazil a vybuchl', 'Kráter široký 1 200 metrů a hluboký 170 metrů'][Math.min(n, 3)], orez('me-kr', 1120, 905, `${obloha('me-kg', 1120, 905, [[0, '#6fa8dc'], [0.57, '#cfe3f2'], [1, '#cfe3f2']])}
    ${tvar(zem, '#c98d5a')}<clipPath id="me-kz"><path d="${zem}"/></clipPath><g clip-path="url(#me-kz)">${[60, 128, 210, 300].map((q, i) => `<rect y="${Y + q}" width="1120" height="${[24, 30, 34, 40][i]}" fill="${['#b5764a', '#a9683f', '#9c5e3a', '#8f5534'][i]}"/>`).join('')}</g>${cara(n < 3 ? `M0 ${Y}H1120` : jama.replace('V905H0Z', ''), '#5b3a22', 6)}
    ${n === 1 ? `${stopa('me-ks', 470, 330, 130, 60, 22)}${kamen(470, 330, r, 4, '#5d5651', INK, 3)}${text(530, 340, `${BARRINGER.kamen}${NB}m`, INK, 'start', obrysBila(46))}` : ''}
    ${n === 2 ? `<circle cx="${X}" cy="${Y}" r="250" fill="rgb(255 210 120 / .55)"/><circle cx="${X}" cy="${Y}" r="150" fill="rgb(255 240 190 / .9)"/>${rada(46, (i) => { const u = (18 + 144 * nah(i)) * RAD, q = 190 + 230 * nah(i + 60); return kamen(X + q * Math.cos(u), Y - q * Math.sin(u), 8 + 15 * nah(i + 9), i, '#a8683e', '#5b3a22', 3); })}` : ''}
    ${n > 2 ? `${sipka(X - 40, Y - 96, X - w, Y - 96, INK, 6, 1.2)}${sipka(X + 40, Y - 96, X + w, Y - 96, INK, 6, 1.2)}${text(X, Y - 124, `${cislo(BARRINGER.sirka)}${NB}m`, INK, 'middle', obrysBila(48))}${cara(`M${X} ${Y - 30}V${Y + d - 6}`, INK, 5, 'stroke-dasharray="4 12"')}${text(X + 26, Y + 62, `${BARRINGER.hloubka}${NB}m`, INK, 'start', obrysBila(44))}${kamen(130, 200, r, 4, '#5d5651', INK, 3)}${text(170, 214, 'takhle velký byl kámen', INK, 'start', obrysBila(36))}` : ''}`));
}

// ---------- 11 kráter přes Česko, 12 vltavíny ----------
const mapa = (k, X, Y, b = '#f3e4bd') => { const p = []; for (let i = 0; i < CESKO.length; i += 2) p.push(`${f1(X + CESKO[i] * k)} ${f1(Y - CESKO[i + 1] * k)}`); return tvar(`M${p.join('L')}Z`, b, '#7a6236', 5); }, bod = (m, k, X, Y) => { const [a, b] = naMape(...m); return [X + a * k, Y - b * k]; };
export function dino(n) {
  const k = 2.05, X = 575, Y = 480, [x, y] = bod(BODY.praha, k, X, Y), r = (CHICXULUB.krater / 2) * k;
  return svg(1120, 905, `Mapa Česka${n > 0 ? ', u Prahy planetka 10 km' : ''}${n > 1 ? ' a kolem ní kráter široký 180 km' : ''}`, orez('me-di', 1120, 905, `${platno(1120, 905, '#cfe0ea')}${mapa(k, X, Y)}
    ${n > 1 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="rgb(150 50 20 / .5)" stroke="#8a2f14" stroke-width="7"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.55)}" fill="rgb(90 25 10 / .35)"/>${sipka(x - 60, y + 78, x - r * 0.93, y + 78 - 0, '#fff', 6, 1.2)}${sipka(x + 60, y + 78, x + r * 0.93, y + 78, '#fff', 6, 1.2)}${text(x, y + 136, `kráter ${CHICXULUB.krater}${NB}km`, '#fff', 'middle', obrysTma(42))}` : ''}
    ${n > 0 ? `${kamen(x, y, (CHICXULUB.planetka / 2) * k * 1.06, 4, '#3a332d', '#fff', 2.5)}${text(n > 1 ? x : x + 30, n > 1 ? y - 34 : y + 12, `planetka ${CHICXULUB.planetka}${NB}km`, n > 1 ? '#fff' : INK, n > 1 ? 'middle' : 'start', n > 1 ? obrysTma(34) : obrysBila(36))}` : `${kruh(x, y, 9, INK)}${text(x + 22, y + 12, 'Praha', INK, 'start', obrysBila(38))}`}
    ${cara('M790 838h205M790 824v28M995 824v28', INK, 5)}${text(892, 808, `100${NB}km`, INK, 'middle', vel(34, TUK))}`));
}
export function vltaviny(n) {
  const k = 1.62, X = 640, Y = 420, R = bod(BODY.ries, k, X, Y), T = bod(BODY.tyn, k, X, Y), let_ = (u, v = 0) => [R[0] + (T[0] - R[0]) * u + v * 40, R[1] + (T[1] - R[1]) * u - Math.sin(Math.PI * u) * (250 + v * 60)];
  return svg(1120, 905, `Mapa Česka a kousku Německa${n > 0 ? ', u Nördlingenu dopadl kámen' : ''}${n > 1 ? ', roztavené kapky letí do jižních Čech' : ''}`, orez('me-vl', 1120, 905, `${platno(1120, 905, '#dfe6d3')}${mapa(k, X, Y)}
    ${n > 1 ? rada(3, (j) => cara(`M${rada(21, (i) => `${i ? 'L' : ''}${let_(i / 20, j - 1).map(f1).join(' ')}`)}`, '#4e7f45', 4, 'stroke-dasharray="3 14"')) + rada(15, (i) => { const [x, y] = let_(0.15 + 0.7 * nah(i), 2.2 * (nah(i + 40) - 0.5)); return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="8" ry="12" fill="#5c9150" stroke="#24452a" stroke-width="2.5"/>`; }) : ''}
    ${n > 2 ? rada(16, (i) => kruh(T[0] - 40 + 90 * nah(i), T[1] + 4 + 60 * nah(i + 50), 7, '#3f7a3a', '#1f3d22', 2)) : ''}
    ${n > 0 ? `${kruh(R[0], R[1], (RIES / 2) * k, '#8a4a2c', '#3a1c12', 5)}` : kruh(R[0], R[1], 8, INK)}${text(R[0] - 20, R[1] + 66, 'Nördlingen', INK, 'start', obrysBila(34))}${text(R[0] - 20, R[1] + 104, 'Německo', INK, 'start', obrysBila(30))}
    ${n > 2 ? text(T[0] + 66, T[1] + 24, 'jižní Čechy', INK, 'start', obrysBila(36)) : ''}
    <g transform="translate(560 690)">${n > 2 ? `<rect width="520" height="180" rx="16" fill="#fff" stroke="${INK}" stroke-width="4"/>${tvar('M58 96Q50 40 104 34Q150 24 172 62Q196 104 160 132Q112 158 78 138Q60 124 58 96Z', '#5f9a4e', '#2b4f2a', 5)}${cara('M78 78Q104 62 128 74M92 112Q120 96 152 108M118 46Q134 52 150 70', '#9ccc86', 6)}${text(216, 84, 'vltavín', INK, 'start', vel(44, TUK))}${text(216, 130, 'zelené přírodní sklo', INK, 'start', vel(29))}` : ''}</g>
    ${n > 0 ? '' : text(560, 800, 'mapa Česka a kousku Německa', INK, 'middle', vel(34))}`));
}
export const DALKA = vzdalenost(BODY.ries, BODY.tyn);

// ---------- 14 jak poznat meteorit ----------
const svetla = (b = '#eaf1f7') => platno(420, 280, b);
export const POZNEJ = {
  kurka: svg(420, 280, 'Rozlomený kámen, zvenku černý, uvnitř světlý', orez('me-p1', 420, 280, `${svetla()}${tvar('M52 172Q46 84 128 62Q196 40 252 58L226 116L252 158L214 226Q150 246 100 230Q58 214 52 172Z', '#2a2623', INK, 5)}${tvar('M252 58L226 116L252 158L214 226Q236 220 262 206Q318 176 306 118Q298 76 252 58Z', '#b9ad9a', INK, 5)}${rada(16, (i) => kruh(246 + 48 * nah(i), 100 + 96 * nah(i + 30), 3.4 + 3 * nah(i + 9), i % 3 ? '#8d8272' : '#dfe4ea'))}`)),
  magnet: svg(420, 280, 'Magnet na provázku se přitahuje ke kameni', orez('me-p2', 420, 280, `${svetla()}${cara('M130 -10V196', '#8d9aa8', 5, 'stroke-dasharray="4 13"')}${cara('M130 -10L202 112', INK, 6)}${kamen(306, 186, 74, 5, '#35302c', INK, 5)}<g transform="translate(202 112) rotate(-31)"><rect x="-19" y="-4" width="38" height="44" fill="#c0392b" stroke="${INK}" stroke-width="4"/><rect x="-19" y="40" width="38" height="30" fill="#e9edf2" stroke="${INK}" stroke-width="4"/></g>`)),
  tiha: svg(420, 280, 'Váha: železný meteorit převáží stejně velký kámen', orez('me-p3', 420, 280, `${svetla()}${cara('M210 84V244M150 246H270', INK, 9)}${cara('M84 44L336 124', INK, 9)}${kruh(210, 84, 11, ZLUTA, INK, 4)}${cara('M84 44L52 128M84 44L116 128M336 124L304 204M336 124L368 204', INK, 4)}${cara('M40 130H128M292 206H380', INK, 9)}${kamen(84, 100, 29, 4, '#b7a68c', INK, 4)}${kamen(336, 176, 29, 4, '#6f7782', INK, 4)}`)),
};

// ---------- 15 Příbram: dvě kamery ----------
export function kamery(u) {
  const k = 8.2, X0 = 330, Y0 = 800, [x, h] = bolid(u), B = [X0 + x * k, Y0 - h * k], O = [X0, Y0], P = [X0 + ZAKLADNA * k, Y0], [a, b] = uhly([x, h]), z = bolid(0), kam = ([cx, cy], s) => `<g transform="translate(${f1(cx)} ${cy})">${tvar('M-34 0A34 34 0 0 1 34 0Z', '#dfe6ee', INK, 4)}${tvar(`M0 0L${f1(34 * Math.cos((s - 9) * RAD))} ${f1(-34 * Math.sin((s - 9) * RAD))}L${f1(34 * Math.cos((s + 9) * RAD))} ${f1(-34 * Math.sin((s + 9) * RAD))}Z`, '#3b4f6b')}</g>`, oblouk = ([cx, cy], uh, s, r = 92) => cara(`M${f1(cx + s * r)} ${cy}A${r} ${r} 0 0 ${s > 0 ? 0 : 1} ${f1(cx + s * r * Math.cos(uh * RAD))} ${f1(cy - r * Math.sin(uh * RAD))}`, ZLUTA, 5);
  return svg(1120, 905, `Dvě kamery míří na jeden bolid, spočítaná výška ${Math.round(zUhlu([a, b]) + 1e-6)} km`, orez('me-ka', 1120, 905, `${obloha('me-kn', 1120, 905, NOC)}${hvezdy(1120, 620, 34, [[250, 30, 1120, 620]])}${tvar(`M0 ${Y0}H1120V905H0Z`, '#1c3324')}
    ${stopa('me-kb', B[0], B[1], X0 + z[0] * k - 20, Y0 - z[1] * k - 40, 13)}${cara(`M${O[0]} ${O[1]}L${f1(B[0])} ${f1(B[1])}`, MODRA, 5, 'stroke-dasharray="14 9"')}${cara(`M${P[0]} ${P[1]}L${f1(B[0])} ${f1(B[1])}`, ZEL, 5, 'stroke-dasharray="14 9"')}
    ${oblouk(O, a, 1)}${oblouk(P, b, -1)}${kam(O, a)}${kam(P, 180 - b)}${text(O[0] - 60, Y0 - 62, `${Math.round(a)}°`, MODRA, 'end', obrysTma(42))}${text(P[0] + 60, Y0 - 62, `${Math.round(b)}°`, ZEL, 'start', obrysTma(42))}
    ${text(O[0], 850, 'Ondřejov', '#fff', 'middle', vel(36, TUK))}${text(P[0], 850, 'Prčice', '#fff', 'middle', vel(36, TUK))}${text((O[0] + P[0]) / 2, 888, `asi 40${NB}km`, SVE, 'middle', vel(29))}
    ${cara(`M870 ${Y0}V${f1(B[1])}M854 ${f1(B[1])}h32`, '#fff', 5)}${text(896, Math.min(Y0 - 40, (Y0 + B[1]) / 2 + 14), `${Math.round(zUhlu([a, b]) + 1e-6)}${NB}km`, '#fff', 'start', obrysTma(54))}`));
}

// ---------- 17 stáří ----------
export function stari(n) {
  const x0 = 90, L = 940, X = (m) => x0 + (1 - m / 5) * L, radek = (y, m, b, t, sv = '#fff') => `<rect x="${f1(X(m))}" y="${y}" width="${f1((m / 5) * L)}" height="74" rx="8" fill="${b}"/>${text(X(m) + 24, y + 51, t, sv, 'start', vel(36, TUK))}`;
  return svg(1120, 905, 'Pruhy ukazují, jak jsou staré meteority, horniny na Zemi a dinosauři', orez('me-st', 1120, 905, `${platno(1120, 905, '#f7f1e3')}
    ${rada(6, (i) => `${cara(`M${f1(X(i))} 150V760`, '#cdbf9f', 4)}${text(X(i), 806, i ? cislo(i) : 'dnes', INK, 'middle', vel(34, TUK))}`)}${text(560, 862, 'před kolika miliardami let', INK, 'middle', vel(34))}
    ${n > 0 ? radek(200, STARI.meteorit, '#4a3f36', 'většina meteoritů, 4,6 miliardy let') : ''}${n > 1 ? radek(370, STARI.zeme, '#2f6f9e', 'nejstarší horniny Země, asi 4 miliardy') : ''}
    ${n > 2 ? `<rect x="${f1(X(STARI.dinosauri))}" y="540" width="${f1((STARI.dinosauri / 5) * L)}" height="74" fill="#c0392b"/>${sipka(900, 577, X(STARI.dinosauri) - 10, 577, '#c0392b', 7, 1.4)}${text(886, 590, 'konec dinosaurů, 0,066 miliardy', INK, 'end', obrysBila(36))}` : ''}${text(90, 96, 'délka pruhu = stáří', INK, 'start', vel(34))}`));
}

// ---------- 18 odkud ještě ----------
export const ODKUD = {
  mars: svg(420, 280, 'Tmavý kámen z Marsu na pravítku', orez('me-o1', 420, 280, `${obraz('foto-mars', 0, 0, 420, 280)}${text(12, 266, 'foto: NASA/JSC/Stanford', '#fff', 'start', obrysTma(19))}`)),
  mesic: svg(420, 280, 'Náraz na Měsíci vyhodí kameny směrem k Zemi', orez('me-o2', 420, 280, `${platno(420, 280)}${hvezdy(420, 280, 18, [[0, 120, 260, 280]])}${kruh(70, 300, 160, '#a9adb3', '#d6d9dd', 4)}${[[30, 220, 20], [120, 250, 15], [60, 268, 12]].map(([x, y, r]) => kruh(x, y, r, '#8d9197')).join('')}${kruh(352, 58, 34, '#3f83c4', '#8fc4ef', 4)}${tvar('M332 52q14 -16 26 -4t14 18q-16 6 -24 -2z', '#6fae5e')}<circle cx="150" cy="166" r="26" fill="rgb(255 210 120 / .8)"/>${[[196, 128, 11], [232, 118, 8], [252, 98, 9], [196, 92, 7], [288, 88, 7]].map(([x, y, r], i) => kamen(x, y, r, i, '#c3c7cc', '#eef0f2', 2)).join('')}`)),
  okap: svg(420, 280, 'Okap domu a lupa s kulatým zrnkem', orez('me-o3', 420, 280, `${svetla('#cfe3f2')}${tvar('M-10 20L190 96V130H-10Z', '#b5482a', INK, 5)}<rect x="-10" y="128" width="150" height="160" fill="#f3e4bd" stroke="${INK}" stroke-width="5"/>${tvar('M176 98H214V124H176Z', '#8d9aa8', INK, 4)}<rect x="184" y="122" width="22" height="170" fill="#8d9aa8" stroke="${INK}" stroke-width="4"/>${cara('M206 262L250 226', INK, 4)}${kruh(318, 158, 78, '#fff', INK, 7)}${kruh(318, 158, 44, '#3d4147', INK, 4)}${cara('M286 142Q316 158 344 134M284 170Q318 184 354 166M304 122Q312 156 304 196', '#7f8791', 4)}`)),
};

// ---------- 19 DART ----------
export function dart(n) {
  const X = 470, Y = 450, u = n > 1 ? -8 : 0, A = 330 - (n > 1 ? 12 : 0), ob = [X + A, Y];
  return svg(1120, 905, ['Planetka Didymos a její měsíček', 'Sonda letí k měsíčku', 'Sonda narazila, z měsíčku tryská prach', 'Oběh měsíčku se zkrátil'][Math.min(n, 3)], orez('me-da', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 44, [[80, 60, 1120, 160], [560, 330, 1120, 600], [560, 740, 1120, 880]])}
    <ellipse cx="${X}" cy="${Y}" rx="330" ry="206" fill="none" stroke="${n > 2 ? '#5d6f8c' : '#c9d6e8'}" stroke-width="5" stroke-dasharray="6 14"/>${n > 2 ? `<ellipse cx="${X}" cy="${Y}" rx="296" ry="184" fill="none" stroke="${ZEL}" stroke-width="6"/>` : ''}
    ${kamen(X, Y, 118, 2, '#7d746a', '#b3a99c', 5)}${text(X, Y + 160, 'Didymos', '#fff', 'middle', obrysTma(36))}
    ${n === 2 ? `${rada(40, (i) => { const f = (nah(i) - 0.5) * 1.5, q = 34 + 210 * nah(i + 50); return kruh(ob[0] + 12 + q * Math.cos(f), ob[1] - q * Math.sin(f), 3 + 5 * nah(i + 9), '#e6d3b0'); })}<circle cx="${ob[0] + 30}" cy="${ob[1]}" r="38" fill="rgb(255 230 160 / .85)"/>` : ''}
    ${kamen(n > 2 ? X + 296 : ob[0], ob[1], 27, 8, '#8f8579', '#cfc6b8', 4)}${n > 2 ? text(X + 352, Y + 12, 'Dimorphos', '#fff', 'start', obrysTma(34)) : n !== 2 ? text(ob[0] + 16, ob[1] + 76, 'Dimorphos', '#fff', n ? 'end' : 'middle', obrysTma(34)) : ''}
    ${n === 1 ? `<g transform="translate(985 450)"><rect x="-14" y="-70" width="28" height="48" fill="#3f6fa8" stroke="#fff" stroke-width="3"/><rect x="-14" y="22" width="28" height="48" fill="#3f6fa8" stroke="#fff" stroke-width="3"/><rect x="-22" y="-22" width="44" height="44" fill="#d9b14a" stroke="#fff" stroke-width="3"/></g>${sipka(946, 450, 852, 450, ZLUTA, 8, 1.5)}${text(985, 350, 'sonda DART', ZLUTA, 'middle', obrysTma(36))}` : ''}
    ${text(60, 96, n > 2 ? `po nárazu: 11${NB}h 22${NB}min` : `jeden oběh: 11${NB}h 55${NB}min`, n > 2 ? ZEL : '#fff', 'start', obrysTma(44))}`));
}

// ---------- 20 co nevíme ----------
export const NEVIME = {
  tunguska: svg(420, 280, 'Polehlé stromy na všechny strany a otazník', orez('me-n1', 420, 280, `${platno(420, 280, '#cfd8c4')}${rada(46, (i) => { const u = (i / 46) * 2 * Math.PI * 3, q = 60 + (i / 46) * 150, x = 210 + q * Math.cos(u) * 1.1, y = 140 + q * Math.sin(u) * 0.8; return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1((Math.atan2(y - 140, x - 210) * 180) / Math.PI)})">${cara('M0 0H40', '#5a4230', 5)}${tvar('M26 -7L46 0L26 7Z', '#3d6b4a')}</g>`; })}${kruh(210, 140, 44, '#cfd8c4')}${text(210, 168, '?', INK, 'middle', vel(80, TUK))}`)),
  dalsi: svg(420, 280, 'Země a planetky, u kterých nevíme, kudy poletí', orez('me-n2', 420, 280, `${platno(420, 280)}${hvezdy(420, 280, 22, [[130, 30, 330, 250]])}${kruh(80, 210, 52, '#3f83c4', '#8fc4ef', 4)}${[[330, 62, 17, 1], [366, 170, 12, 5], [236, 44, 10, 9]].map(([x, y, r, f]) => `${kamen(x, y, r, f)}${cara(`M${x - r - 8} ${y + 8}L${x - r - 84} ${y + 44}`, SVE, 4, 'stroke-dasharray="4 11"')}`).join('')}${otaznik(214, 176, 84)}`)),
  zivot: svg(420, 280, 'Rozlomený meteorit s řetízkem molekul a otazník', orez('me-n3', 420, 280, `${platno(420, 280)}${hvezdy(420, 280, 16, [[20, 20, 400, 260]])}${kamen(172, 144, 116, 4, '#3b3632', '#8a7f72', 5)}${cara('M104 168L146 132L190 164L232 124M146 132V92M190 164V206', '#fff', 6)}${[[104, 168, MODRA], [146, 132, '#9aa6b4'], [190, 164, '#9aa6b4'], [232, 124, CERV], [146, 92, '#fff'], [190, 206, CERV]].map(([x, y, b]) => kruh(x, y, 14, b, INK, 3)).join('')}${otaznik(346, 170, 96)}`)),
};
