import { svg, cara, tvar, kruh, text, sipka, rada, f1, INK } from '../../spolecne/kod/kresby.js';
import { draha } from '../../spolecne/kod/drahy.js';
import { cislo, PRUMER, casRoku, misto, naskok, tah, OD_SLUNCE, minut, uleti, svetla, RYCHLOSTI, SKVRNY, GEJZIR, EVEREST, odSlunce } from './vypocet.js';

const TMA = '#0b1222', TUK = 'font-weight="700"', NB = '\u00a0', ZLUTA = '#ffd23f', MODRA = '#8fd0f0', CERV = '#ff7a5c', ZEL = '#7fd68a', RUZ = '#f0b8a0', RAD = Math.PI / 180;
const vel = (n, dal = '') => `style="font-size:${n}px" ${dal}`, obrys = (n) => vel(n, `class="obrys-tma" ${TUK}`), hvezdy = (w, h, n = 40, mimo = []) => rada(n, (i) => { const x = (i * i * 53 + i * 197 + 31) % w, y = (i * i * 29 + i * 113 + 17) % h; return mimo.some(([a, b, c, d]) => x > a && x < c && y > b && y < d) ? '' : kruh(x, y, 1.5 + (i % 3) * 0.7, '#c8d4e4'); });
const orez = (id, w, h, o, r = 14) => `<defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${o}</g>`;
const obrazek = (k) => (x, y, r) => `<image href="data/${k}.webp" x="${f1(x - r)}" y="${f1(y - r)}" width="${f1(2 * r)}" height="${f1(2 * r)}"/>`, neptunK = obrazek('koule-neptun'), hladky = obrazek('koule-neptun-bez'), uranK = obrazek('koule-uran'), zemekoule = obrazek('koule-zeme'), jupiter = obrazek('koule-jupiter'), tritonK = obrazek('koule-triton'), saturn = (x, y, r) => `<image href="data/koule-saturn.webp" x="${f1(x - r * 2.36)}" y="${f1(y - r * 1.463)}" width="${f1(r * 4.72)}" height="${f1(r * 2.926)}"/>`;
const pozadi = (b = TMA) => `<rect width="420" height="280" fill="${b}"/>`, platno = (w, h) => `<rect width="${w}" height="${h}" fill="${TMA}"/>`, jem = (x) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); }, usek = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a)));

// ---------- 1 která planeta byla dřív na papíře ----------
const tuzka = (x, y, v = 1) => `<g transform="translate(${x} ${y}) rotate(38) scale(${v})">${tvar('M-14 -120H14V-22L0 8L-14 -22Z', '#f2b632', INK, 5)}${tvar('M-14 -22L0 8L14 -22Z', '#f6e0bd', INK, 5)}${tvar('M-5 -3L0 8L5 -3Z', INK)}<rect x="-14" y="-140" width="28" height="22" rx="5" fill="#e88a8a" stroke="${INK}" stroke-width="5"/></g>`;
export function otazka(znam) {
  const P = [['Saturn', saturn, 230, 80, 'pouhým okem'], ['Uran', uranK, 660, 116, 'dalekohledem'], ['Neptun', neptunK, 1090, 116, 'tužkou na papíře']];
  return svg(1320, 510, znam ? 'Saturn našli pouhým okem, Uran dalekohledem, Neptun tužkou na papíře' : 'Saturn, Uran a Neptun', orez('ne-ot', 1320, 510, `${platno(1320, 510)}${hvezdy(1320, 510, 60, P.map(([, , x]) => [x - 205, 40, x + 205, 500]))}${P.map(([n, f, x, r, jak]) => `${f(x, 180, r)}${text(x, 372, n, '#fff', 'middle', vel(48, TUK))}${znam ? text(x, 446, jak, ZLUTA, 'middle', vel(42, TUK)) : ''}`).join('')}${znam ? tuzka(1226, 250, 0.8) : ''}`));
}

// ---------- 3 jak modrý je doopravdy (1 = zesílené barvy z roku 1989, 0 = přibližně skutečné) ----------
export function barva(z) {
  return svg(1120, 905, z > 0.5 ? 'Neptun na slavné fotce je tmavě modrý, Uran světlý' : 'Neptun bez zesílených barev je skoro stejně světlý jako Uran', orez('ne-ba', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 50, [[40, 60, 720, 880], [740, 240, 1110, 880]])}
    ${obrazek('foto-prava')(375, 400, 315)}<g opacity="${f1(z)}">${obrazek('foto-modra')(375, 400, 315)}</g>${uranK(915, 480, 165)}
    ${text(375, 790, 'Neptun', '#fff', 'middle', vel(48, TUK))}${text(375, 844, z > 0.7 ? 'jak ho známe z\u00a0fotek' : z < 0.3 ? 'jaký asi doopravdy je' : 'barvy se vracejí zpátky', ZLUTA, 'middle', vel(36, TUK))}${text(915, 720, 'Uran', '#fff', 'middle', vel(48, TUK))}`));
}

// ---------- 4 Neptun tahá za Uran: pohled od severu, planety obíhají proti směru hodinek ----------
const CX = 560, CY = 432, AU = 12.2, plan = (p) => [CX + p[0] * AU, CY - p[1] * AU], okruh = (kdo, c = CX, d = CY, k = AU) => `M${draha(kdo, Date.UTC(1820, 0, 1), 90).map((p) => `${f1(c + p[0] * k)} ${f1(d - p[1] * k)}`).join('L')}Z`;
export function poruchy(rok) {
  const [u, n] = ['uran', 'neptun'].map((k) => plan(misto(k, rok))), vpred = naskok(rok) > 0, b = vpred ? ZEL : CERV, d = Math.hypot(n[0] - u[0], n[1] - u[1]), L = Math.min(d - 72, 28 + 2.5 * tah(rok)), s = [(n[0] - u[0]) / d, (n[1] - u[1]) / d];
  let stopa = ''; for (let r = 1781; r < rok; r += 1) { const [a, c] = [r, Math.min(rok, r + 1)].map((q) => plan(misto('uran', q))); stopa += cara(`M${f1(a[0])} ${f1(a[1])}L${f1(c[0])} ${f1(c[1])}`, naskok(r + 0.5) > 0 ? ZEL : CERV, 9); }
  const popis = ([x, y], t, b2, k) => { const w = Math.hypot(x - CX, y - CY), kk = k + Math.sign(k) * 44 * Math.abs((x - CX) / w), q = [CX + ((x - CX) * (w + kk)) / w, CY + ((y - CY) * (w + kk)) / w]; return text(q[0], q[1] + 12, t, b2, 'middle', obrys(38)); };
  return svg(1120, 905, `Rok ${Math.floor(rok)}: Neptun Uran ${vpred ? 'popohání' : 'brzdí'}`, orez('ne-po', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 46, [[150, 30, 970, 870], [0, 0, 300, 160], [840, 0, 1120, 120]])}
    ${cara(okruh('uran'), '#4c5d7a', 3)}${cara(okruh('neptun'), '#4c5d7a', 3)}${kruh(CX, CY, 34, '#ffc93c')}${stopa}
    ${uranK(...u, 30)}${neptunK(...n, 30)}${sipka(u[0] + s[0] * 34, u[1] + s[1] * 34, u[0] + s[0] * (34 + L), u[1] + s[1] * (34 + L), b, 11, 1.7)}
    ${popis(u, 'Uran', '#d5f3f4', -74)}${popis(n, 'Neptun', MODRA, 58)}
    ${text(1084, 76, Math.floor(rok), '#fff', 'end', vel(56, TUK))}${text(36, 70, 'Neptun', '#fff', 'start', vel(38, TUK))}${text(36, 116, vpred ? 'Uran popohání' : 'Uran brzdí', b, 'start', vel(38, TUK))}`));
}

// ---------- 5 najdi tečku navíc ----------
const PV = 520, PH = 660, HVEZDY = [[62, 88, 9], [168, 150, 6], [250, 70, 7], [402, 60, 11], [470, 168, 6], [330, 190, 8], [96, 262, 7], [212, 300, 11], [430, 330, 7], [60, 404, 6], [156, 470, 8], [452, 470, 9], [360, 540, 6], [250, 590, 7], [84, 598, 10], [470, 606, 6]], NAVIC = [318, 402, 8], PREDP = [226, 420];
export const STUPEN = Math.hypot(NAVIC[0] - PREDP[0], NAVIC[1] - PREDP[1]); // tolik bodů kresby je jeden stupeň
export function hledani(n) {
  const ram = (x, nazev, obsah, b) => `<g transform="translate(${x} 96)"><rect width="${PV}" height="${PH}" rx="12" fill="${b}"/>${obsah}</g>${text(x + PV / 2, 70, nazev, '#fff', 'middle', vel(38, TUK))}`, tecky = (b) => HVEZDY.map(([x, y, r]) => kruh(x, y, r, b)).join('');
  const [x, y, r] = NAVIC, [a, c] = PREDP;
  return svg(1120, 905, n ? 'Na obloze je jedna tečka navíc, na mapě chybí' : 'Vlevo hvězdná mapa, vpravo obloha v dalekohledu', orez('ne-hl', 1120, 905, `<rect width="1120" height="905" fill="#24324d"/>${ram(26, 'hvězdná mapa', tecky('#23304a'), '#f4ecd8')}
    ${ram(574, 'obloha v\u00a0dalekohledu', `${tecky('#fff')}${kruh(x, y, r, n ? MODRA : '#fff')}${n > 1 ? `${kruh((a + x) / 2 - STUPEN / 4, (c + y) / 2, STUPEN / 4, 'rgb(255 255 255 / .16)', '#aab6c9', 3)}${kruh((a + x) / 2 + STUPEN / 4, (c + y) / 2, STUPEN / 4, 'rgb(255 255 255 / .16)', '#aab6c9', 3)}${cara(`M${a - 15} ${c}h30M${a} ${c - 15}v30`, ZLUTA, 6)}${text(a - 14, c + 62, 'tady měl být', ZLUTA, 'middle', obrys(32))}` : ''}${n ? `${kruh(x, y, 30, 'none', ZLUTA, 6)}${text(x + 42, y + 13, 'Neptun', '#fff', 'start', obrys(36))}` : ''}`, '#0b1222')}
    ${text(560, 834, n > 1 ? 'Dva kroužky = dva Měsíce v\u00a0úplňku vedle sebe.' : n ? 'Tahle tečka na mapě chybí.' : 'Na obloze je jedna tečka navíc. Najdeš ji?', n ? ZLUTA : '#fff', 'middle', vel(38, TUK))}`));
}

// ---------- 6 let světla ----------
const X0 = 66, DILEK = 950 / OD_SLUNCE.neptun, cas = (m) => { const q = Math.round(m); return q < 60 ? `${q}${NB}min` : `${Math.floor(q / 60)}${NB}h${q % 60 ? ` ${q % 60}${NB}min` : ''}`; };
export { cas };
export function svetlo(min) {
  const km = Math.min(OD_SLUNCE.neptun, uleti(min)), konec = X0 + km * DILEK, P = [['zeme', 'Země', zemekoule, 34, 330], ['jupiter', 'Jupiter', jupiter, 62, 210], ['saturn', 'Saturn', saturn, 40, 330], ['uran', 'Uran', uranK, 50, 210], ['neptun', 'Neptun', neptunK, 50, 210]];
  return svg(1120, 905, `Světlo letí ${cas(min)} a uletělo ${Math.round(km)} milionů kilometrů`, orez('ne-sv', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 44, [[0, 60, 1120, 880]])}
    ${cara(`M${X0} 480H1016`, '#33435e', 8)}${cara(`M${X0} 480H${f1(Math.max(X0 + 0.1, konec))}`, ZLUTA, 14)}${kruh(X0 - 40, 480, 46, '#ffc93c')}${text(30, 618, 'Slunce', ZLUTA, 'start', vel(34, TUK))}
    ${P.map(([k, n, f, r, y]) => { const x = X0 + OD_SLUNCE[k] * DILEK, tam = min >= minut(OD_SLUNCE[k]) - 0.5; return `${cara(`M${f1(x)} ${y + r + 8}V466`, tam ? ZLUTA : '#5d6f8c', 4)}${kruh(x, 480, 12, tam ? ZLUTA : '#8ba0bf')}${f(Math.min(x, 1056), y, r)}${text(Math.min(x, 1050), y - r - 22, n, '#fff', 'middle', vel(34, TUK))}${tam ? text(Math.max(x, 112) + (k === 'saturn' ? 18 : 0), 552, cas(minut(OD_SLUNCE[k])), ZLUTA, 'middle', vel(32, TUK)) : ''}`; }).join('')}
    ${text(560, 736, cas(min), '#fff', 'middle', vel(96, TUK))}${text(560, 806, `světlo uletělo ${cislo(km < 100 ? Math.round(km) : Math.round(km / 10) * 10)} milionů km`, '#c9d6e8', 'middle', vel(38))}`));
}

// ---------- 7 jak velké je odtud Slunce ----------
const NAZVY = [[1, 'ze Země'], [5.2, 'od Jupiteru'], [9.5, 'od Saturnu'], [19.2, 'od Uranu'], [30, 'od Neptunu']];
export const odkud = (k) => NAZVY.find(([q]) => Math.abs(q - k) < 0.3)?.[1] || `${cislo(k, k < 10 ? 1 : 0)}krát dál`;
export function slunce(krat) {
  const R = 290, r = R / krat, n = Math.max(1, Math.round(900 * svetla(krat))), d = 12.6;
  return svg(1120, 905, `Slunce vypadá ${cislo(krat, 1)}krát menší než od nás`, orez('ne-sl', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 60, [[20, 60, 1120, 880]])}
    <circle cx="340" cy="420" r="${R}" fill="none" stroke="#5d6f8c" stroke-width="4" stroke-dasharray="4 14" stroke-linecap="round"/>${kruh(340, 420, r + 12, 'rgb(255 236 170 / .28)')}${kruh(340, 420, r, '#fff3c4')}
    ${text(340, 786, 'jak velké je Slunce', '#fff', 'middle', vel(36, TUK))}${text(340, 832, odkud(krat), ZLUTA, 'middle', vel(36, TUK))}
    ${rada(900, (i) => `<rect x="${f1(698 + (i % 30) * d)}" y="${f1(232 + Math.floor(i / 30) * d)}" width="10.4" height="10.4" fill="${i < n ? '#ffd23f' : '#22304a'}"/>`)}${text(887, 786, 'kolik světla přijde', '#fff', 'middle', vel(36, TUK))}${text(887, 832, n === 900 ? 'všech 900 dílků' : `${n} z${NB}900 dílků`, ZLUTA, 'middle', vel(36, TUK))}`));
}

// ---------- 8 závod: kdo dál doletí za hodinu ----------
const znacky = {
  hurikan: (x, y) => `<g transform="translate(${x} ${y}) scale(.8)">${cara('M-4 -34A34 34 0 0 1 34 4M4 34A34 34 0 0 1 -34 -4M-40 -20Q-24 -46 6 -44M40 20Q24 46 -6 44', '#cfe0f2', 11)}${kruh(0, 0, 15, '#cfe0f2')}</g>`,
  letadlo: (x, y) => `<g transform="translate(${x} ${y})">${tvar('M-46 -26L-34 -26L-16 -6H22Q42 -6 48 4Q42 12 22 12H-34Q-44 8 -46 -26Z', '#f3f6fa', INK, 3)}${tvar('M-4 4L-26 34H-10L20 4Z', '#aab8c8', INK, 3)}</g>`,
  zvuk: (x, y) => cara([12, 26, 40].map((r) => `M${x - 24 + r * 0.7} ${y - r * 0.75}A${r} ${r} 0 0 1 ${x - 24 + r * 0.7} ${y + r * 0.75}`).join(''), '#f0d68c', 8),
  neptun: (x, y) => neptunK(x, y, 42),
};
export function vitr(hod) {
  const L = 940 / 2000, B = { hurikan: '#7f9cc0', letadlo: '#c3ccd8', zvuk: '#d8b34a', neptun: '#4fa3dc' };
  return svg(1120, 905, `Za ${Math.round(hod * 60)} minut uletí vítr na Neptunu ${Math.round(2000 * hod)} kilometrů`, orez('ne-vi', 1120, 905, `${platno(1120, 905)}${RYCHLOSTI.map(({ id, n, v }, i) => { const y = 124 + i * 210, km = v * hod, x = 50 + km * L; return `${cara(`M50 ${y}H990`, '#22304a', 16)}${cara(`M50 ${y}H${f1(Math.max(50.1, x))}`, B[id], 16)}${znacky[id](+f1(x + 48), y)}${text(50, y - 58, n, '#fff', 'start', vel(36, TUK))}${text(1070, y - 58, `${cislo(Math.round(km))}${NB}km`, B[id], 'end', vel(38, TUK))}`; }).join('')}`));
}

// ---------- 9 skvrny přicházejí a mizí ----------
export function skvrna(rok) {
  const R = 330, X = 390, Y = 440, k = R / (PRUMER.neptun / 2), s = SKVRNY[rok], y = Y - R * Math.sin(s.sirka * RAD), a = (s.a / 2) * k, b = (s.b / 2) * k * Math.cos(s.sirka * RAD), rz = (PRUMER.zeme / 2) * k, oblak = (dx, dy, w, h) => `<ellipse cx="${f1(X + dx)}" cy="${f1(y + dy)}" rx="${w}" ry="${h}" fill="#fff" opacity=".9"/>`;
  return svg(1120, 905, `Rok ${rok}: tmavá skvrna je na ${s.sirka < 0 ? 'jižní' : 'severní'} polokouli`, orez('ne-sk', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 40, [[40, 60, 740, 890], [760, 160, 1110, 640]])}${hladky(X, Y, R)}
    ${cara(`M${X - R} ${Y}H${X + R}`, 'rgb(11 18 34 / .35)', 4, 'stroke-dasharray="10 14"')}<ellipse cx="${X}" cy="${f1(y)}" rx="${f1(a)}" ry="${f1(b)}" fill="#4d84a8"/>${rok === 1989 ? oblak(-14, b + 9, 62, 9) + oblak(46, -b - 6, 40, 5) : oblak(10, -b - 6, 46, 6)}
    ${s.sirka > 0 ? `<ellipse cx="${X}" cy="${f1(Y - R * Math.sin(-20 * RAD))}" rx="${f1(6500 * k)}" ry="${f1(3300 * k * Math.cos(20 * RAD))}" fill="none" stroke="#1c4560" stroke-width="5" stroke-dasharray="6 11"/>${text(X, Y - R * Math.sin(-20 * RAD) + 12, 'pryč', '#fff', 'middle', obrys(34))}` : ''}
    ${text(X, 838, 'Neptun', '#fff', 'middle', vel(44, TUK))}${zemekoule(930, 440, rz)}${text(930, 440 + rz + 56, 'Země', '#fff', 'middle', vel(44, TUK))}${text(930, 200, rok, ZLUTA, 'middle', vel(88, TUK))}${text(930, 252, s.sirka < 0 ? 'skvrna na jihu' : 'skvrna na severu', '#fff', 'middle', vel(34, TUK))}`));
}

// ---------- 13 gejzír na Tritonu ----------
export function gejzir(t) {
  const v0 = GEJZIR * jem(usek(t, 0.35, 0.68)), Z = 610, K = 44, X = 600, w = Math.min(1, v0 / 2), ohrev = jem(usek(t, 0, 0.35)), v = v0, vlek = jem(usek(t, 0.66, 1)), h = Z - v * K, teplo = `rgb(${Math.round(70 + 150 * ohrev)} ${Math.round(62 + 30 * ohrev)} ${Math.round(66 - 10 * ohrev)})`;
  const hora = `M40 ${Z}L120 ${Z - 180}L158 ${Z - 150}L206 ${f1(Z - EVEREST * K)}L252 ${Z - 210}L282 ${Z - 226}L352 ${Z}Z`;
  return svg(1120, 905, t < 0.35 ? 'Slunce ohřívá tmavou vrstvu pod ledem' : 'Z ledu tryská plyn s tmavým prachem', orez('ne-ge', 1120, 905, `<rect width="1120" height="905" fill="#0d1526"/>${hvezdy(1120, 560, 60, [[30, 110, 380, 600], [380, 190, 1120, 470], [800, 0, 1120, 160]])}${kruh(1040, 80, 9, '#fff3c4')}${kruh(1040, 80, 20, 'rgb(255 243 196 / .3)')}${text(1010, 92, 'Slunce', ZLUTA, 'end', vel(32, TUK))}
    ${tvar(hora, 'rgb(255 255 255 / .09)', '#7f90ab', 4)}${text(196, Z - EVEREST * K - 60, 'Mount Everest', '#c9d6e8', 'middle', vel(30, TUK))}${text(196, Z - EVEREST * K - 22, `${cislo(EVEREST, 1)}${NB}km`, '#c9d6e8', 'middle', vel(30, TUK))}
    ${v > 0.05 ? `${tvar(`M${X - 9} ${Z + 90}L${f1(X - 6 - 7 * w)} ${f1(h + 10)}H${f1(X + 6 + 7 * w)}L${X + 9} ${Z + 90}Z`, '#6b625e')}${v < 1.2 ? '' : tvar(`M${X - 22} ${f1(h + 20)}Q${f1(X - 28)} ${f1(h - 14 * w)} ${X + 10} ${f1(h - 18 * w)}Q${f1(X + 40 + 330 * vlek)} ${f1(h - 22)} ${f1(X + 40 + 640 * vlek)} ${f1(h - 6 + 22 * vlek)}Q${f1(X + 40 + 330 * vlek)} ${f1(h + 26 + 18 * vlek)} ${X + 14} ${f1(h + 22)}Z`, '#6b625e')}` : ''}
    ${v > 7.9 ? `${cara(`M${X + 60} ${Z - 6}V${f1(Z - GEJZIR * K + 44)}`, '#fff', 4)}${text(X + 80, Z - 130, `${GEJZIR}${NB}km`, '#fff', 'start', vel(44, TUK))}` : ''}${vlek > 0.5 ? text(890, h - 52, 'vítr ho unáší', '#c9d6e8', 'middle', vel(34, TUK)) : ''}
    <rect y="${Z}" width="1120" height="110" fill="#b9cfdc" opacity=".55"/><rect y="${Z + 110}" width="1120" height="190" fill="#8d8a86"/><rect y="${Z + 88}" width="1120" height="26" fill="${teplo}"/>
    ${ohrev > 0 && t < 0.99 ? rada(5, (i) => cara(`M${540 + i * 62} ${Z - 60}l-34 74`, `rgb(255 210 63 / ${f1(0.9 - i * 0.05)})`, 6)) : ''}${rada(7, (i) => (ohrev > 0.15 + i * 0.11 ? kruh(X - 90 + i * 30, Z + 74 - (i % 3) * 8, 6 + (i % 3) * 2, '#fff') : ''))}
    ${text(34, Z + 66, 'průhledný led z\u00a0dusíku', '#10243a', 'start', vel(34, TUK))}${text(34, Z + 170, 'tmavá vrstva, která se ohřívá', '#fff', 'start', obrys(34))}
    <g transform="translate(776 ${Z + 26})"><rect x="-6" y="-6" width="332" height="252" rx="8" fill="#fff"/><image href="data/foto-pruhy.webp" width="320" height="240"/></g>`));
}

// ---------- 14 Pluto a Neptun ----------
const PX = 560, PY = 296, PK = 5.6, bok = ([x, y, z]) => [PX - (x * Math.cos(200.3 * RAD) + y * Math.sin(200.3 * RAD)) * 10.4, 290 - z * 10.4], shora = ([x, y]) => [PX + 40 + x * PK * -1, PY + 20 + y * PK];
const ROKY = [1960, 2020], gx = (r) => 150 + ((r - 1960) / 60) * 930, gy = (mil) => 870 - ((mil - 4300) / 900) * 232;
export function pluto(rok, zBoku) {
  const kde = zBoku ? bok : shora, dr = (k) => `M${draha(k, casRoku(1990), 120).map((p) => kde(p).map(f1).join(' ')).join('L')}Z`, n = kde(misto('neptun', rok)), p = kde(misto('pluto', rok)), bliz = odSlunce('pluto', rok) < odSlunce('neptun', rok), krivka = (k) => `M${rada(61, (i) => `${i ? 'L' : ''}${f1(gx(1960 + i))} ${f1(gy(odSlunce(k, 1960 + i)))}`)}`;
  const s = kde([0, 0, 0]), slovo = ([x, y], t, b, dy) => text(Math.max(80, Math.min(1040, x)), y + dy, t, b, 'middle', obrys(34));
  return svg(1120, 905, `Rok ${Math.floor(rok)}: dál od Slunce je ${bliz ? 'Neptun' : 'Pluto'}`, orez('ne-pl', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 580, 40, [[0, 0, 1120, 90], [180, 20, 1000, 590]])}
    ${cara(dr('neptun'), '#3f86bd', 4)}${cara(dr('pluto'), '#b5806c', 4)}${kruh(...s, 20, '#ffc93c')}${neptunK(...n, 26)}${kruh(...p, 13, RUZ)}${slovo(n, 'Neptun', MODRA, zBoku ? 66 : n[1] > 296 ? 62 : -40)}${slovo(p, 'Pluto', RUZ, zBoku || p[1] < 296 ? -30 : 54)}
    ${text(36, 66, Math.floor(rok), '#fff', 'start', vel(56, TUK))}${text(1084, 58, zBoku ? 'pohled z\u00a0boku' : 'pohled shora', '#c9d6e8', 'end', vel(32))}
    <rect y="604" width="1120" height="301" fill="#16223a"/><rect x="${f1(gx(1979.1))}" y="654" width="${f1(gx(1999.05) - gx(1979.1))}" height="216" fill="rgb(240 184 160 / .2)"/>${text(24, 660, 'dál', '#c9d6e8', 'start', vel(30))}${text(24, 862, 'blíž', '#c9d6e8', 'start', vel(30))}${cara(krivka('neptun'), MODRA, 7)}${cara(krivka('pluto'), RUZ, 7)}
    ${cara(`M${f1(gx(rok))} 654V880`, '#fff', 4)}${kruh(gx(rok), gy(odSlunce('neptun', rok)), 11, MODRA, '#fff', 3)}${kruh(gx(rok), gy(odSlunce('pluto', rok)), 11, RUZ, '#fff', 3)}${text(gx(1989), 640, '1979 až 1999', '#fff', 'middle', vel(32, TUK))}`));
}
export { ROKY };

// ---------- 15 kdo Neptun zkoumal ----------
const prstence = (x, y, r, b) => [1.7, 2.15, 2.54].map((k, i) => `<ellipse cx="${x}" cy="${y}" rx="${f1(r * k)}" ry="${f1(r * k * 0.36)}" fill="none" stroke="${b}" stroke-width="${i === 1 ? 3 : 4.5}"/>`).join('');
export const SONDY = {
  galileo: svg(420, 280, 'Galileova kresba: Jupiter, jeho měsíce a tečka navíc', orez('ne-g', 420, 280, `${pozadi('#f1e6cc')}${rada(6, (i) => cara(`M30 ${52 + i * 40}H390`, '#dccba4', 3))}${kruh(150, 140, 26, 'none', '#4a3826', 6)}${[[62, 140], [212, 134], [252, 144]].map(([x, y]) => cara(`M${x - 9} ${y}h18M${x} ${y - 9}v18`, '#4a3826', 5)).join('')}${kruh(340, 92, 8, '#1f6fb0')}${kruh(340, 92, 26, 'none', '#1f6fb0', 5)}${text(150, 214, 'Jupiter', '#4a3826', 'middle', vel(28, TUK))}${text(342, 156, 'Neptun', '#1a5c93', 'middle', vel(28, TUK))}`, 0)),
  vypocet: svg(420, 280, 'Papír s výpočtem dráhy a tužka', orez('ne-v', 420, 280, `${pozadi('#8a6a4a')}<g transform="rotate(-4 210 140)"><rect x="70" y="26" width="270" height="236" fill="#fff" stroke="${INK}" stroke-width="4"/>${cara('M96 226A150 150 0 0 1 246 76', '#7a8797', 4)}${cara('M96 226A205 205 0 0 1 300 60', '#2f77b5', 5, 'stroke-dasharray="4 11"')}${kruh(96, 226, 13, '#ffc93c', INK, 3)}${uranK(196, 100, 15)}${kruh(246, 78, 17, 'none', '#c23b2a', 6)}${rada(3, (i) => cara(`M212 ${168 + i * 26}h${96 - i * 18}`, '#a9b4c2', 6))}</g>${tuzka(322, 176, 0.8)}`, 0)),
  triton: svg(420, 280, 'Neptun a vedle něj malý měsíc Triton', orez('ne-t', 420, 280, `${pozadi()}${hvezdy(420, 280, 22, [[60, 30, 400, 250]])}${neptunK(160, 140, 82)}${tritonK(334, 100, 22)}${text(334, 168, 'Triton', '#fff', 'middle', vel(28, TUK))}`, 0)),
  voyager: svg(420, 280, 'Neptun na snímku sondy Voyager 2', orez('ne-y', 420, 280, `${pozadi('#000')}${obrazek('foto-modra')(210, 140, 128)}`, 0)),
  obeh: svg(420, 280, 'Neptun dokončil jeden oběh kolem Slunce', orez('ne-o', 420, 280, `${pozadi()}${hvezdy(420, 280, 22, [[80, 10, 340, 270]])}${kruh(210, 140, 24, '#ffc93c')}<circle cx="210" cy="140" r="104" fill="none" stroke="${ZLUTA}" stroke-width="7"/>${neptunK(210, 36, 26)}${sipka(140, 63, 121, 85, ZLUTA, 7, 1.2)}${text(210, 210, '165 let', '#fff', 'middle', obrys(34))}`, 0)),
  webb: svg(420, 280, 'Zrcadlo Webbova dalekohledu a Neptun s jasnými prstenci', orez('ne-w', 420, 280, `${pozadi()}${hvezdy(420, 280, 22, [[0, 40, 420, 280]])}${prstence(306, 130, 40, '#fff')}${kruh(306, 130, 40, '#b8c9dc')}${kruh(296, 120, 26, 'rgb(255 255 255 / .3)')}${cara('M266 130a40 14.4 0 0 0 80 0', '#b8c9dc', 1)}<g transform="translate(112 126)">${[[0, 0], [0, -52], [0, 52], [45, -26], [45, 26], [-45, -26], [-45, 26]].map(([x, y]) => tvar(`M${x - 29} ${y}L${x - 14.5} ${y - 25}H${x + 14.5}L${x + 29} ${y}L${x + 14.5} ${y + 25}H${x - 14.5}Z`, '#f0c14b', '#8a6414', 4)).join('')}${tvar('M-100 104L-62 90H62L100 104L62 122H-62Z', '#c9b3d9', INK, 4)}</g>`, 0)),
};

// ---------- 17 co nevíme ----------
const otaznik = (x, y, v = 90) => text(x, y, '?', '#fff', 'middle', `style="font-size:${v}px;font-weight:700" paint-order="stroke" stroke="${INK}" stroke-width="14" stroke-linejoin="round"`);
export const NEVIME = {
  vitr: svg(420, 280, 'Neptun ve větru, před ním otazník', orez('ne-nv', 420, 280, `${pozadi()}${neptunK(210, 140, 92)}${cara('M20 76H150Q176 76 176 54Q176 36 158 38M10 124H112M30 208H140Q164 208 164 230Q164 246 148 244M280 92H404M300 178H396', '#dcefff', 8)}${otaznik(214, 172)}`, 0)),
  sever: svg(420, 280, 'Měsíc Triton, sever je prázdný a je na něm otazník', orez('ne-ns', 420, 280, `${pozadi()}${hvezdy(420, 280, 24, [[80, 10, 340, 270]])}${tritonK(210, 140, 122)}${otaznik(210, 92, 76)}`, 0)),
  ocean: svg(420, 280, 'Řez Tritonem: led, pod ním možná voda, uprostřed kámen', orez('ne-no', 420, 280, `${pozadi()}${hvezdy(420, 280, 24, [[80, 10, 340, 270]])}${kruh(210, 140, 122, '#d9d2c6')}${kruh(210, 140, 98, '#2f77b5')}${kruh(210, 140, 74, '#a99f92')}${otaznik(210, 74, 70)}`, 0)),
};
