import { svg, cara, tvar, kruh, text, sipka, rada, f1, INK } from '../../spolecne/kod/kresby.js';
import { draha } from '../../spolecne/kod/drahy.js';
import { cislo, PRUMER, HMOTNOST, KULATE, hrbolatost, PODOBNA, PRVKY, kde, okruh, casRoku, DNES, OBJEV, START, U_JUPITERU, U_PLUTA, sonda, OBRATKA } from './vypocet.js';

const TMA = '#0b1222', TUK = 'font-weight="700"', NB = '\u00a0', ZLUTA = '#ffd23f', MODRA = '#8fd0f0', CERV = '#ff7a5c', ZEL = '#7fd68a', RUZ = '#f0b8a0', SVE = '#c9d6e8', RAD = Math.PI / 180;
const vel = (n, dal = '') => `style="font-size:${n}px" ${dal}`, obrys = (n) => vel(n, `class="obrys-tma" ${TUK}`), hvezdy = (w, h, n = 40, mimo = []) => rada(n, (i) => { const x = (i * i * 53 + i * 197 + 31) % w, y = (i * i * 29 + i * 113 + 17) % h; return mimo.some(([a, b, c, d]) => x > a && x < c && y > b && y < d) ? '' : kruh(x, y, 1.5 + (i % 3) * 0.7, '#c8d4e4'); });
const orez = (id, w, h, o, r = 14) => `<defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${o}</g>`;
const obr = (k, x, y, r) => (k === 'saturn' ? `<image href="data/koule-saturn.webp" x="${f1(x - r * 2.36)}" y="${f1(y - r * 1.463)}" width="${f1(r * 4.72)}" height="${f1(r * 2.926)}"/>` : `<image href="data/koule-${k}.webp" x="${f1(x - r)}" y="${f1(y - r)}" width="${f1(2 * r)}" height="${f1(2 * r)}"/>`);
const pozadi = (b = TMA) => `<rect width="420" height="280" fill="${b}"/>`, platno = (w, h, b = TMA) => `<rect width="${w}" height="${h}" fill="${b}"/>`, usek = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a))), jem = (x) => x * x * (3 - 2 * x), smes = (a, b, t) => `rgb(${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)).join(' ')})`;
// těleso s hrboly: h = 1 brambora, 0 koule
const hrboly = (u) => 0.17 * Math.sin(2 * u + 0.6) + 0.09 * Math.sin(3 * u + 2) + 0.05 * Math.sin(5 * u + 1) + 0.03 * Math.sin(9 * u);
export const obrysTelesa = (x, y, r, h, n = 72) => `M${rada(n, (i) => { const u = (i / n) * 2 * Math.PI, q = r * (1 + h * hrboly(u)); return `${i ? 'L' : ''}${f1(x + q * Math.cos(u))} ${f1(y + q * Math.sin(u))}`; })}Z`;
const kamen = (x, y, r, h = 1, b = '#8f8578') => `${tvar(obrysTelesa(x, y, r, h), b, '#cfc4b4', 4)}${[[-0.35, -0.25, 0.17], [0.3, 0.1, 0.13], [-0.1, 0.42, 0.11], [0.2, -0.45, 0.09]].map(([a, c, q]) => kruh(x + a * r, y + c * r, q * r, 'rgb(20 16 12 / .28)')).join('')}`;
const fajfka = (x, y, ano) => (ano ? cara(`M${x - 24} ${y + 2}l17 18l32 -40`, ZEL, 13) : cara(`M${x - 20} ${y - 20}l40 40m0 -40l-40 40`, CERV, 13));

// ---------- 1 kam zmizela devátá planeta ----------
export function otazka(znam) {
  const P = [['merkur', 64, 13], ['venuse', 124, 21], ['zeme', 194, 23], ['mars', 260, 16], ['jupiter', 396, 82], ['saturn', 634, 62], ['uran', 850, 44], ['neptun', 966, 43]], B = { merkur: '#a59c94', venuse: '#e8c98a', mars: '#d0714a' };
  return svg(1320, 510, znam ? 'Osm planet a vedle nich Pluto jako trpasličí planeta' : 'Devět planet, u poslední je otazník', orez('tr-ot', 1320, 510, `${platno(1320, 510)}${hvezdy(1320, 510, 50, [[20, 90, 1040, 460], [1040, 60, 1310, 480]])}${P.map(([k, x, r]) => (B[k] ? kruh(x, 210, r, B[k]) : obr(k, x, 210, r))).join('')}
    ${cara('M40 336V350H1010V336', znam ? ZEL : '#5d6f8c', 6)}${text(525, 414, znam ? 'osm planet' : 'planety, které znáš', znam ? ZEL : SVE, 'middle', vel(46, TUK))}
    ${obr('pluto', 1180, 210, 60)}${znam ? '' : kruh(1180, 210, 92, 'none', ZLUTA, 7)}${text(1180, 372, 'Pluto', '#fff', 'middle', vel(46, TUK))}${text(1166, 430, znam ? 'trpasličí planeta' : 'a tohle?', ZLUTA, 'middle', vel(32, TUK))}`));
}

// ---------- 3 tři podmínky ----------
export const TELESA = { zeme: ['Země', [1, 1, 1], 'planeta'], mesic: ['Měsíc', [0, 1, 1], 'měsíc, obíhá Zemi'], pluto: ['Pluto', [1, 1, 0], 'trpasličí planeta'], planetka: ['malá planetka', [1, 0, 0], 'planetka'] };
export function podminky(k) {
  const [n, [a, b, c], co] = TELESA[k], R = 150, X = 240, ikony = [(y) => `${kruh(640, y, 44, 'none', '#5d6f8c', 4)}${kruh(640, y, 15, '#ffc93c')}${kruh(684, y, 10, '#fff')}`, (y) => kruh(640, y, 34, '#c9d6e8'), (y) => `${cara(`M588 ${y + 14}A54 30 0 0 1 692 ${y + 14}`, '#5d6f8c', 4)}${kruh(640, y - 14, 17, '#c9d6e8')}`], T = ['obíhá Slunce', 'je kulaté', 'má uklizenou dráhu'], je = [a, b, k === 'mesic' ? null : c];
  return svg(1120, 905, `${n}: ${T.map((t, i) => (je[i] === null ? '' : `${t} ${je[i] ? 'ano' : 'ne'}`)).filter(Boolean).join(', ')}`, orez('tr-po', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 50, [[20, 180, 470, 660], [520, 60, 1110, 890], [40, 700, 560, 890]])}
    ${k === 'planetka' ? kamen(X, 380, 110) : obr(k, X, 380, R)}${text(X, 610, n, '#fff', 'middle', vel(48, TUK))}
    ${T.map((t, i) => { const y = 160 + i * 190; return `<rect x="540" y="${y - 82}" width="550" height="164" rx="14" fill="#1b2944"/>${ikony[i](y)}${text(716, y + 12, t, '#fff', 'start', vel(i === 2 ? 28 : 36, TUK))}${je[i] === null ? '' : fajfka(1046, y, je[i])}`; }).join('')}
    ${text(815, 734, 'je to', SVE, 'middle', vel(36))}${text(815, 806, co, je.every((q) => q) ? ZEL : ZLUTA, 'middle', vel(48, TUK))}`));
}

// ---------- 4 od kdy je těleso kulaté ----------
export function kulata(km) {
  const r = 84 + 176 * (km / 1000), h = hrbolatost(km), X = 440, Y = 420, kul = h < 0.02, pod = PODOBNA.reduce((a, b) => (Math.abs(b[0] - km) < Math.abs(a[0] - km) ? b : a)), blizko = Math.abs(pod[0] - km) <= Math.max(10, pod[0] / 20);
  return svg(1120, 905, `Těleso široké ${km} kilometrů ${kul ? 'je kulaté' : 'je hrbolaté'}`, orez('tr-ku', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 50, [[60, 60, 820, 800], [740, 200, 1120, 700], [60, 760, 1060, 900]])}${kamen(X, Y, r, h, smes('#8f8578', '#a9b8c6', 1 - h))}
    ${rada(8, (i) => { const u = (i * 45 + 22) * RAD, a = r * (1.08 + h * Math.max(0, hrboly(u))) + 66 + 20 * (km / 1000), L = 22 + 54 * (km / 1000); return sipka(X + a * Math.cos(u), Y + a * Math.sin(u), X + (a - L) * Math.cos(u), Y + (a - L) * Math.sin(u), ZLUTA, 5 + 5 * (km / 1000), 0.9 + 0.5 * (km / 1000)); })}
    ${text(945, 330, `${cislo(km)}${NB}km`, '#fff', 'middle', vel(66, TUK))}${text(945, 400, kul ? 'kulaté' : h > 0.9 ? 'brambora' : 'skoro kulaté', kul ? ZEL : ZLUTA, 'middle', vel(44, TUK))}${text(945, 520, 'šipky: jak silně', SVE, 'middle', vel(30))}${text(945, 560, 'táhne gravitace', SVE, 'middle', vel(30))}
    ${blizko ? text(560, 856, `asi tak ${pod[2]} je ${pod[1]}`, SVE, 'middle', vel(38, TUK)) : ''}`));
}

// ---------- 5 a 16 váhy: kladný úhel = vpravo je těžší ----------
const vahy = (u, levy, pravy, y0 = 250, L = 320) => { const c = Math.cos(u * RAD), s = Math.sin(u * RAD), K = [[560 - L * c, y0 - L * s, levy], [560 + L * c, y0 + L * s, pravy]]; return `${tvar(`M540 ${y0}H580L604 806H516Z`, '#3a4a66')}<rect x="430" y="800" width="260" height="26" rx="8" fill="#3a4a66"/>${cara(`M${f1(K[0][0])} ${f1(K[0][1])}L${f1(K[1][0])} ${f1(K[1][1])}`, '#c9d6e8', 14)}${kruh(560, y0, 22, '#c9d6e8')}${K.map(([x, y, o]) => `${cara(`M${f1(x)} ${f1(y)}L${f1(x - 168)} ${f1(y + 330)}M${f1(x)} ${f1(y)}L${f1(x + 168)} ${f1(y + 330)}`, '#7f90ab', 4)}${tvar(`M${f1(x - 184)} ${f1(y + 330)}H${f1(x + 184)}Q${f1(x + 150)} ${f1(y + 366)} ${f1(x)} ${f1(y + 368)}Q${f1(x - 150)} ${f1(y + 366)} ${f1(x - 184)} ${f1(y + 330)}Z`, '#c9d6e8')}${o(x, y + 330)}`).join('')}`; };
export const KRAT_PAS = (HMOTNOST.pas - HMOTNOST.pluto) / HMOTNOST.pluto; // kolikrát víc než Pluto má zbytek pásu
const HROMADA = [[-128, 26], [-74, 30], [-14, 27], [44, 31], [104, 28], [-100, 76, 24], [-44, 80, 28], [16, 79, 26], [72, 82, 25], [-70, 126, 21], [-16, 129, 24], [38, 128, 20], [6, 168, 17]];
export function uklid(k) {
  const z = k === 'zeme', drobky = (x, y) => [[-60, 7], [-34, 5], [-8, 8], [20, 5], [44, 6], [66, 4]].map(([a, r]) => kruh(x + a, y - r, r, '#a59c94')).join(''), hromada = (x, y) => HROMADA.map(([a, b, r = b]) => kruh(x + a, y - (r === b ? r : b), r, b % 2 ? '#8fa3b8' : '#a99f92', '#dfe7f0', 2)).join('');
  return svg(1120, 905, z ? 'Země je mnohem těžší než všechno ostatní na její dráze' : 'Pluto je mnohem lehčí než všechna ostatní tělesa pásu', orez('tr-uk', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 40, [[20, 100, 1110, 900], [380, 20, 740, 120]])}
    ${text(560, 90, z ? 'u Země' : 'u Pluta', ZLUTA, 'middle', vel(50, TUK))}${vahy(z ? -11 : 11, (x, y) => (z ? obr('zeme', x, y - 104, 104) : obr('pluto', x, y - 40, 40)), z ? drobky : hromada)}
    ${text(250, 872, z ? 'Země' : 'Pluto', '#fff', 'middle', vel(40, TUK))}${text(850, 872, z ? 'všechno ostatní' : 'zbytek pásu', '#fff', 'middle', vel(40, TUK))}`));
}

// ---------- 6 kde bydlí: pohled od severu, z = 0 zblízka, 1 zdálky ----------
const JM = { merkur: 'Merkur', venuse: 'Venuše', zeme: 'Země', mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturn', uran: 'Uran', neptun: 'Neptun', pluto: 'Pluto', ceres: 'Ceres', haumea: 'Haumea', makemake: 'Makemake', eris: 'Eris' };
export const zaber = (z) => 4 * 26 ** z; // kolik AU je od Slunce k okraji kresby
export function bydleni(z) {
  const A = zaber(z), K = 420 / A, X = 560, Y = 452, m = (p) => [X + p[0] * K, Y - p[1] * K], cesta = (b) => `M${b.map((p) => m(p).map(f1).join(' ')).join('L')}Z`;
  const prstenec = (a, b, n, barva, r) => rada(n, (i) => { const u = i * 2.39996, q = Math.sqrt(a * a + ((i * 0.7548777) % 1) * (b * b - a * a)) * K; return q > 700 ? '' : kruh(X + q * Math.cos(u), Y - q * Math.sin(u), r, barva); }), plan = ['merkur', 'venuse', 'zeme', 'mars', 'jupiter', 'saturn', 'uran', 'neptun'].filter((k) => { const d = Math.hypot(...kde(k, DNES)) * K; return d > 34 && d < 560; });
  const jmeno = (k, b, n) => { const [x, y] = m(kde(k, DNES)), vlevo = { makemake: x > 250, uran: 1 }[k]; return text(x + (vlevo ? -20 : 20), y + 12, JM[k], b, vlevo ? 'end' : 'start', obrys(n)); };
  const trp = ['ceres', 'pluto', 'haumea', 'makemake', 'eris'].filter((k) => { const d = Math.hypot(...kde(k, DNES)) * K; return d > 50 && d < 500; });
  return svg(1120, 905, `Pohled do vzdálenosti ${Math.round(A)} AU, jsou vidět trpaslíci: ${trp.map((k) => JM[k]).join(', ')}`, orez('tr-by', 1120, 905, `${platno(1120, 905)}${prstenec(2.1, 3.3, K > 14 ? 260 : 60, '#8d8272', K > 14 ? 3 : 1.4)}${K < 13 ? prstenec(30, 50, 420, '#5f7896', 2.6) : ''}
    ${plan.map((k) => cara(cesta(draha(k, DNES, 120)), '#46587a', 3)).join('')}${trp.map((k) => cara(cesta(k === 'pluto' ? draha('pluto', DNES, 160) : okruh(k, 160)), k === 'eris' ? '#c98a6e' : RUZ, 3.5, 'stroke-dasharray="3 11"')).join('')}
    ${kruh(X, Y, Math.max(9, Math.min(26, K * 0.18)), '#ffc93c')}${plan.map((k) => { const [x, y] = m(kde(k, DNES)); return kruh(x, y, 9, '#9fb6d6'); }).join('')}${plan.filter((k) => { const [x, y] = m(kde(k, DNES)); return Math.hypot(x - X, y - Y) > 90 && x < 960 && y > 40 && trp.every((t) => { const [a, b] = m(kde(t, DNES)); return Math.abs(b - y) > 46 || Math.abs(a - x) > 190; }); }).map((k) => jmeno(k, '#9fb6d6', 28)).join('')}
    ${trp.map((k) => { const [x, y] = m(kde(k, DNES)); return `${kruh(x, y, 14, RUZ, '#fff', 3)}${jmeno(k, '#fff', 36)}`; }).join('')}
    ${K > 45 ? text(560, 866, 'pás planetek', '#d5c8b2', 'middle', obrys(38)) : K < 13 ? text(560, 866, 'Kuiperův pás', '#a9c4e4', 'middle', obrys(38)) : ''}`));
}

// ---------- 7 jak našli Pluto: dvě fotky téhož místa ----------
const HV = [[86, 120, 7], [190, 64, 5], [312, 150, 9], [452, 90, 5], [560, 180, 6], [700, 70, 8], [840, 130, 5], [968, 84, 7], [130, 290, 6], [250, 380, 8], [380, 300, 5], [520, 420, 10], [640, 330, 5], [770, 270, 7], [900, 350, 6], [1000, 260, 9], [90, 480, 9], [210, 560, 5], [350, 520, 6], [470, 600, 7], [610, 540, 5], [760, 470, 6], [880, 580, 9], [990, 500, 5], [160, 680, 6], [300, 660, 8], [560, 690, 6], [700, 640, 7], [840, 700, 5], [980, 670, 7]];
export const MISTA_PLUTA = [[668, 420], [604, 432]];
export function hledani(deska, n) {
  const [x, y] = MISTA_PLUTA[deska], [a, b] = MISTA_PLUTA[1 - deska];
  return svg(1120, 905, `Fotka oblohy z ${deska ? '29' : '23'}. ledna 1930${n ? ', Pluto je v kroužku' : ''}`, orez('tr-hl', 1120, 905, `${platno(1120, 905, '#e9e4d8')}<g transform="translate(20 0)">${HV.map(([p, q, r]) => kruh(p, q + 20, r, '#1d2330')).join('')}${kruh(x, y + 20, 5, '#1d2330')}${n ? `${kruh(a, b + 20, 5, 'none', '#b4501a', 3)}${kruh(x, y + 20, 26, 'none', '#b4501a', 6)}${text(x + 36, y - 6, 'Pluto', '#8a3a10', 'start', `style="font-size:38px" ${TUK} paint-order="stroke" stroke="#e9e4d8" stroke-width="9" stroke-linejoin="round"`)}` : ''}</g>
    <rect y="770" width="1120" height="135" fill="${INK}"/>${text(560, 854, `${deska ? '29' : '23'}. ledna 1930`, ZLUTA, 'middle', vel(52, TUK))}`));
}

// ---------- 8 let sondy: mapa je pootočená tak, aby Pluto leželo vpravo ----------
const CIL = kde('pluto', casRoku(U_PLUTA)), OT = Math.atan2(CIL[1], CIL[0]), LX = 90, LY = 372, LK = 880 / Math.hypot(CIL[0], CIL[1]), naMape = ([x, y]) => [LX + (x * Math.cos(OT) + y * Math.sin(OT)) * LK, LY - (-x * Math.sin(OT) + y * Math.cos(OT)) * LK];
export const doba = (rok) => { const m = Math.round((rok - START) * 12), r = Math.floor(m / 12), z = m % 12; return [r ? `${r}${NB}${r === 1 ? 'rok' : r < 5 ? 'roky' : 'let'}` : '', z || !r ? `${z}${NB}${z === 1 ? 'měsíc' : z > 1 && z < 5 ? 'měsíce' : 'měsíců'}` : ''].filter(Boolean).join(' '); };
export function let_(rok) {
  const s = naMape(sonda(rok)), cesta = [START, Math.min(rok, U_JUPITERU), rok].map((r) => naMape(sonda(r)).map(f1).join(' ')).join('L'), C = [['jupiter', 48], ['saturn', 42], ['uran', 30], ['neptun', 20]], p = naMape(kde('pluto', casRoku(rok))), tam = rok >= U_PLUTA - 1e-6;
  return svg(1120, 905, `Sonda letí ${doba(rok)}`, orez('tr-le', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 60, [[0, 690, 1120, 905], [30, 20, 1110, 700]])}${['zeme', 'jupiter', 'saturn', 'uran', 'neptun'].map((k) => cara(`M${draha(k, DNES, 160).map((q) => naMape(q).map(f1).join(' ')).join('L')}Z`, '#46587a', 3)).join('')}
    ${kruh(LX, LY, 16, '#ffc93c')}${text(LX - 58, LY - 46, 'Slunce', ZLUTA, 'start', obrys(32))}${C.map(([k, u]) => { const R = Math.hypot(...naMape(draha(k, DNES, 160)[0]).map((q, i) => q - [LX, LY][i])); return text(LX + R * Math.cos(u * RAD), LY - R * Math.sin(u * RAD) + 10, JM[k], '#9fb6d6', 'middle', obrys(30)); }).join('')}
    ${cara(`M${cesta}`, ZLUTA, 7)}${obr('pluto', p[0], p[1], 24)}${text(Math.min(p[0], 1034), p[1] + (p[1] > 560 ? -40 : 70), 'Pluto', '#fff', 'middle', obrys(36))}${kruh(s[0], s[1], 12, '#fff', ZLUTA, 6)}
    <rect y="700" width="1120" height="205" fill="#1b2944"/>${text(560, 790, doba(rok), '#fff', 'middle', vel(74, TUK))}${text(560, 856, tam ? '14. července 2015: průlet kolem Pluta' : rok < START + 0.02 ? '19. ledna 2006: start' : Math.abs(rok - U_JUPITERU) < 0.12 ? 'únor 2007: Jupiter ji urychlil' : `rok ${Math.floor(rok)}`, ZLUTA, 'middle', vel(38, TUK))}`));
}

// ---------- 9 srdce: nahoře fotka, dole řez ----------
const SIR = 430, STREDY = [130, 560, 990], NAHORE = 600, DOLE = 800;
// kde je kousek ledu: půl smyčky za dobu, za kterou se povrch obnoví
export const kousek = (i, roky) => { const c = STREDY[i % 3], strana = i % 2 ? 1 : -1, a = i * 1.7 + (Math.PI * roky) / OBRATKA, w = SIR / 4 - 16, h = (DOLE - NAHORE) / 2 - 24; return { x: c + strana * (SIR / 4 - w * Math.cos(a)), y: (NAHORE + DOLE) / 2 - h * Math.sin(a), teply: (1 + Math.cos(a)) / 2, stred: c }; };
export function srdce(roky) {
  const km50 = (50 / 318) * 1120;
  return svg(1120, 905, 'Nahoře fotka ledu rozděleného na buňky, dole řez: teplejší led stoupá prostředkem a u kraje klesá', orez('tr-sr', 1120, 905, `<image href="data/foto-bunky.webp" width="1120" height="470"/><rect x="850" y="18" width="252" height="86" rx="10" fill="rgb(11 18 34 / .82)"/>${cara(`M${976 - km50 / 2} 84h${f1(km50)}`, '#fff', 7)}${text(976, 62, `50${NB}km`, '#fff', 'middle', vel(34, TUK))}
    <rect y="470" width="1120" height="435" fill="${TMA}"/>${text(24, 524, 'řez ledem', '#fff', 'start', vel(36, TUK))}<rect y="${NAHORE}" width="1120" height="${DOLE - NAHORE}" fill="#dfe9f2"/>${[-85, 345, 775, 1205].map((x) => cara(`M${x} ${NAHORE - 4}l0 26`, '#6f8299', 12)).join('')}
    ${rada(42, (i) => { const k = kousek(i, roky); return kruh(k.x, k.y, 13, smes('#5f8fd0', '#f0834f', k.teply)); })}
    ${STREDY.map((x) => sipka(x, DOLE - 26, x, NAHORE + 40, '#b03a12', 9, 1.4)).join('')}${[345, 775].map((x) => sipka(x, NAHORE + 44, x, DOLE - 22, '#1f5fa8', 9, 1.4)).join('')}
    <rect y="${DOLE}" width="1120" height="105" fill="#5b5f6b"/>${text(560, DOLE + 66, 'zevnitř hřeje slabé teplo', '#fff', 'middle', vel(36, TUK))}${text(560, 574, 'teplejší nahoru', '#ffb899', 'middle', vel(32, TUK))}${text(870, 574, 'studenější dolů', '#a9cdf5', 'middle', vel(32, TUK))}`));
}

// ---------- 11 modrý opar ----------
export const opar = (n) => svg(1120, 905, 'Pluto zezadu, kolem něj svítí modrý prstenec oparu', orez('tr-op', 1120, 905, `${platno(1120, 905, '#000')}<image href="data/foto-opar.webp" y="60" width="1120" height="630"/>${text(560, 470, 'noční strana Pluta', SVE, 'middle', vel(42, TUK))}${text(560, 790, 'modrý opar', MODRA, 'middle', vel(52, TUK))}${text(560, 850, n > 1 ? 'Slunce je schované za Plutem' : 'opravdová fotka z\u00a0roku 2015', SVE, 'middle', vel(38))}`));

// ---------- 14 sůl na Ceres ----------
export function sul(t) {
  const Z = 640, vzestup = jem(usek(t, 0, 0.35)), kaluz = jem(usek(t, 0.3, 0.5)), pryc = jem(usek(t, 0.55, 0.92)), h = Z + 200 - 200 * vzestup, voda = kaluz * (1 - pryc);
  return svg(1120, 905, t < 0.3 ? 'Slaná voda stoupá puklinou' : t < 0.6 ? 'Slaná voda vytekla na povrch' : 'Voda zmizela, zůstala bílá sůl', orez('tr-su', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 420, 40, [[640, 20, 1110, 440], [40, 60, 620, 420]])}
    <image href="data/foto-occator.webp" x="690" y="26" width="400" height="387"/>${text(890, 456, 'opravdová fotka', SVE, 'middle', vel(30))}${text(330, 150, t < 0.3 ? 'slaná voda stoupá' : t < 0.55 ? 'vytekla ven' : t < 0.92 ? 'voda se vypařuje' : 'zůstala sůl', ZLUTA, 'middle', vel(52, TUK))}
    <path d="M0 ${Z - 60}Q130 ${Z - 66} 190 ${Z - 44}Q250 ${Z} 330 ${Z}H790Q870 ${Z} 930 ${Z - 44}Q990 ${Z - 66} 1120 ${Z - 60}V905H0Z" fill="#57534d"/><rect y="840" width="1120" height="65" fill="#2f77b5"/>${text(560, 886, 'slaná voda hluboko pod povrchem', '#fff', 'middle', vel(34, TUK))}
    ${cara(`M560 842L552 ${Z + 150}L568 ${Z + 80}L560 ${Z + 2}`, '#3b3833', 20)}${t > 0 ? `<g clip-path="inset(0)"><path d="M560 842L552 ${Z + 150}L568 ${Z + 80}L560 ${Z + 2}" fill="none" stroke="#5fa8e0" stroke-width="13" stroke-dasharray="${f1(205 * vzestup * (1 - pryc))} 999"/></g>` : ''}
    ${pryc > 0 || kaluz > 0 ? `<ellipse cx="560" cy="${Z + 2}" rx="${f1(170 * kaluz)}" ry="13" fill="${smes('#5fa8e0', '#ffffff', pryc)}"/>` : ''}
    ${voda > 0.05 ? rada(12, (i) => { const q = (i * 0.37 + t * 5) % 1; return kruh(410 + i * 27 + 8 * Math.sin(i * 3 + t * 20), Z - 24 - 130 * q, 6 * (1 - q) + 2, `rgb(170 215 250 / ${f1(0.9 - 0.7 * q)})`); }) : ''}
    ${t > 0.92 ? text(560, Z - 42, 'sůl', '#fff', 'middle', vel(44, TUK)) : ''}`));
}

// ---------- 16 Eris a Pluto ----------
export function eris(n) {
  const R = 132, r = (R * PRUMER.eris) / PRUMER.pluto;
  return svg(1120, 905, n ? 'Na vahách je Eris těžší než Pluto' : 'Pluto je o kousek širší než Eris', orez('tr-er', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 40, [[20, 100, 1110, 900], [360, 20, 760, 120]])}${n ? `${vahy(6, (x, y) => obr('pluto', x, y - R, R), (x, y) => obr('neznamo', x, y - r, r))}${text(560, 90, 'co je těžší?', ZLUTA, 'middle', vel(50, TUK))}` : `${obr('pluto', 250, 400, R * 1.4)}${obr('neznamo', 850, 400, r * 1.4)}${text(560, 90, 'co je širší?', ZLUTA, 'middle', vel(50, TUK))}${text(250, 680, `${cislo(PRUMER.pluto)}${NB}km`, '#fff', 'middle', vel(48, TUK))}${text(850, 680, `${cislo(PRUMER.eris)}${NB}km`, '#fff', 'middle', vel(48, TUK))}`}
    ${text(250, 872, 'Pluto', '#fff', 'middle', vel(42, TUK))}${text(850, 872, 'Eris', '#fff', 'middle', vel(42, TUK))}`));
}

// ---------- 18 kdo je našel a zkoumal ----------
const sondaObr = (x, y, v = 1, kridla = 0) => `<g transform="translate(${x} ${y}) scale(${v})">${kridla ? [-1, 1].map((s) => `<rect x="${s > 0 ? 30 : -150}" y="-14" width="120" height="28" fill="#3f6fb0" stroke="#dfe7f0" stroke-width="4"/>`).join('') : cara('M-30 14L-86 44', '#8d9aa8', 12)}<rect x="-32" y="-22" width="64" height="48" rx="6" fill="#d8b45a" stroke="#dfe7f0" stroke-width="4"/>${tvar('M-44 -30Q0 -74 44 -30Z', '#f3f6fa', '#8d9aa8', 4)}${cara('M0 -52V-74', '#dfe7f0', 5)}</g>`;
export const SONDY = {
  ceres: svg(420, 280, 'Ceres v kroužku dalekohledu', orez('tr-s1', 420, 280, `${pozadi('#1b2944')}${kruh(210, 140, 118, TMA, '#c9a25a', 14)}${[[150, 90, 4], [262, 78, 5], [128, 176, 5], [280, 190, 4], [232, 224, 3]].map(([x, y, r]) => kruh(x, y, r, '#fff')).join('')}${obr('ceres', 206, 142, 30)}`, 0)),
  pluto: svg(420, 280, 'Dvě fotky oblohy, na druhé se jedna tečka posunula', orez('tr-s2', 420, 280, `${pozadi('#8a6a4a')}${[[22, 0], [218, 1]].map(([x, d]) => `<g transform="translate(${x} 48)"><rect width="180" height="184" fill="#e9e4d8" stroke="${INK}" stroke-width="4"/>${[[30, 34, 6], [90, 24, 4], [146, 52, 7], [40, 104, 5], [150, 128, 5], [62, 156, 7], [122, 160, 4]].map(([a, b, r]) => kruh(a, b, r, '#1d2330')).join('')}${kruh(d ? 76 : 108, d ? 98 : 90, 5, '#1d2330')}${kruh(d ? 76 : 108, d ? 98 : 90, 18, 'none', '#b4501a', 5)}</g>`).join('')}`, 0)),
  charon: svg(420, 280, 'Pluto a vedle něj měsíc Charon', orez('tr-s3', 420, 280, `${pozadi()}${hvezdy(420, 280, 22, [[60, 30, 400, 250]])}${obr('pluto', 150, 150, 76)}${obr('charon', 330, 110, 39)}`, 0)),
  eris: svg(420, 280, 'Neznámý povrch Eris a její měsíček', orez('tr-s4', 420, 280, `${pozadi()}${hvezdy(420, 280, 24, [[90, 30, 350, 250]])}${obr('neznamo', 200, 146, 82)}${kruh(330, 78, 12, '#7f8aa0')}`, 0)),
  dawn: svg(420, 280, 'Sonda Dawn u Ceres', orez('tr-s5', 420, 280, `${pozadi()}${hvezdy(420, 280, 24, [[20, 20, 400, 260]])}${obr('ceres', 116, 160, 86)}${sondaObr(290, 100, 0.72, 1)}`, 0)),
  horizons: svg(420, 280, 'Sonda New Horizons u Pluta', orez('tr-s6', 420, 280, `${pozadi()}${hvezdy(420, 280, 24, [[20, 20, 400, 260]])}<image href="data/koule-pluto.webp" x="20" y="60" width="190" height="190"/>${sondaObr(310, 120, 1)}`, 0)),
};

// ---------- 19 co nevíme ----------
const otaznik = (x, y, v = 90) => text(x, y, '?', '#fff', 'middle', `style="font-size:${v}px;font-weight:700" paint-order="stroke" stroke="${INK}" stroke-width="14" stroke-linejoin="round"`);
export const NEVIME = {
  ocean: svg(420, 280, 'Řez Plutem: led, pod ním možná voda, uprostřed kámen', orez('tr-n1', 420, 280, `${pozadi()}${hvezdy(420, 280, 24, [[80, 10, 340, 270]])}${kruh(210, 140, 122, '#e6dcd0')}${kruh(210, 140, 103, '#2f77b5')}${kruh(210, 140, 87, '#9a6a45')}${otaznik(210, 172)}`, 0)),
  povrch: svg(420, 280, 'Tři tělesa bez mapy, před nimi otazník', orez('tr-n2', 420, 280, `${pozadi()}${hvezdy(420, 280, 24, [[20, 40, 400, 240]])}${obr('neznamo', 92, 150, 62)}<ellipse cx="222" cy="150" rx="62" ry="28" fill="#5c6880"/>${obr('neznamo', 342, 150, 38)}${otaznik(222, 182)}`, 0)),
  kolik: svg(420, 280, 'Mnoho malých těles za Neptunem', orez('tr-n3', 420, 280, `${pozadi()}${hvezdy(420, 280, 18, [[20, 20, 400, 260]])}${[[60, 70, 24], [130, 200, 30], [212, 60, 20], [350, 84, 28], [320, 210, 22], [46, 180, 15], [390, 170, 13], [250, 236, 14], [146, 104, 14], [276, 116, 12]].map(([x, y, r]) => obr('neznamo', x, y, r)).join('')}${otaznik(212, 176)}`, 0)),
};
