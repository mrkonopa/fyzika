import { svg, cara, tvar, kruh, text, sipka, rada, f1, INK } from '../../spolecne/kod/kresby.js';
import { cislo, BARVY, projde, vysledna, POLOMER, OSA, misto, vyskaSlunce, casRoku, ROKY, PRSTENCE, PET, TETIVA, jas, poklesy, doba, vyskaPoCase, OBJEV, ROK, obehu, dilku } from './vypocet.js';

const TMA = '#0b1222', TUK = 'font-weight="700"', NB = '\u00a0', ZLUTA = '#ffd23f', URAN = '#bfe6e8', CERV = '#ff7a5c', LED = '#7fc6e6', RAD = Math.PI / 180;
const vel = (n, dal = '') => `style="font-size:${n}px" ${dal}`, obrys = (n) => vel(n, `class="obrys-tma" ${TUK}`), hvezdy = (w, h, n = 40, mimo = []) => rada(n, (i) => { const x = (i * i * 53 + i * 197 + 31) % w, y = (i * i * 29 + i * 113 + 17) % h; return mimo.some(([a, b, c, d]) => x > a && x < c && y > b && y < d) ? '' : kruh(x, y, 1.5 + (i % 3) * 0.7, '#c8d4e4'); });
const orez = (id, w, h, o, r = 14) => `<defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${o}</g>`;
const obrazek = (k) => (x, y, r) => `<image href="data/koule-${k}.webp" x="${f1(x - r)}" y="${f1(y - r)}" width="${f1(2 * r)}" height="${f1(2 * r)}"/>`, zemekoule = obrazek('zeme'), saturn = (x, y, r) => `<image href="data/koule-saturn.webp" x="${f1(x - r * 2.36)}" y="${f1(y - r * 1.463)}" width="${f1(r * 4.72)}" height="${f1(r * 2.926)}"/>`, uranK = obrazek('uran'), uranPol = obrazek('uran-pol'), uranPruhy = obrazek('uran-pruhy');
const pozadi = (b = TMA) => `<rect width="420" height="280" fill="${b}"/>`;
// osa otáčení: čárkovaná svislice je kolmo k dráze, žlutá šipka je osa; úhel po směru hodinek
const osa = (x, y, r, uhel, b = ZLUTA) => { const s = Math.sin(uhel * RAD), c = Math.cos(uhel * RAD), a = r * 1.5; return `${cara(`M${f1(x - s * a)} ${f1(y + c * a)}L${f1(x - s * r)} ${f1(y + c * r)}`, b, 7)}${sipka(x + s * r, y - c * r, x + s * a * 1.12, y - c * a * 1.12, b, 7, 1.3)}`; };

// ---------- 1 která planeta leží na boku ----------
export function otazka(znam) {
  const P = [['Země', zemekoule, 210, 118, 23.4], ['Saturn', saturn, 655, 92, 26.7], ['Uran', uranK, 1100, 118, 98]];
  return svg(1320, 510, znam ? 'Země a Saturn stojí mírně nakloněné, Uran leží na boku' : 'Země, Saturn a Uran', orez('ot-o', 1320, 510, `<rect width="1320" height="510" fill="${TMA}"/>${hvezdy(1320, 510, 60, P.map(([, , x]) => [x - 190, 40, x + 190, 500]))}${znam ? P.map(([, , x, r, u]) => osa(x, 222, r, u)).join('') : ''}${P.map(([, f, x, r]) => f(x, 222, r)).join('')}${P.map(([n, , x]) => text(x, 466, n, '#fff', 'middle', vel(48, TUK))).join('')}`));
}

// ---------- 3 proč je modrozelený ----------
export function barva(metan) {
  const Y = (i) => 130 + i * 92, X0 = 40, X1 = 430, X2 = 690, b = vysledna(metan);
  return svg(1120, 905, `Metan pohltí z červeného světla ${Math.round(100 - 100 * projde(BARVY[0].k, metan))} procent, modré skoro celé propustí`, orez('ba-o', 1120, 905, `<rect width="1120" height="905" fill="${TMA}"/>${hvezdy(1120, 905, 40, [[0, 60, 1120, 905]])}
    <rect x="${X1}" y="70" width="${X2 - X1}" height="640" rx="20" fill="#8fd6e0" opacity="${f1(0.12 + 0.5 * metan)}"/>${rada(26, (i) => (i < Math.round(metan * 26) ? kruh(X1 + 24 + ((i * 97) % (X2 - X1 - 48)), 96 + ((i * 151) % 590), 9, '#e9fbff', '#2b6f7d', 3) : ''))}
    ${BARVY.map((q, i) => { const w = 34, k = projde(q.k, metan) * w; return `<rect x="${X0}" y="${Y(i) - w / 2}" width="${X1 - X0}" height="${w}" fill="${q.b}"/>${tvar(`M${X1} ${Y(i) - w / 2}L${X2} ${f1(Y(i) - k / 2)}V${f1(Y(i) + k / 2)}L${X1} ${Y(i) + w / 2}Z`, q.b)}<rect x="${X2}" y="${f1(Y(i) - k / 2)}" width="170" height="${f1(k)}" fill="${q.b}"/>${text(X0 + 14, Y(i) - 26, q.n, '#fff', 'start', vel(29, TUK))}`; }).join('')}
    ${kruh(980, 360, 108, b)}${text(980, 540, 'tak ho', '#fff', 'middle', vel(34, TUK))}${text(980, 582, 'vidíme', '#fff', 'middle', vel(34, TUK))}
    ${text((X0 + X1) / 2, 790, 'světlo od Slunce', ZLUTA, 'middle', vel(36, TUK))}${text((X1 + X2) / 2, 770, 'metan', '#9be3ee', 'middle', vel(36, TUK))}${text((X1 + X2) / 2, 812, metan < 0.02 ? 'žádný' : 'v\u00a0cestě', '#9be3ee', 'middle', vel(32))}`));
}

// ---------- 5 roční období: pohled od severu na dráhu, osa míří pořád stejným směrem ----------
const CX = 560, CY = 460, AU = 330 / 19.6;
const naPlan = (r) => { const p = misto(casRoku(r)); return [CX + p[0] * AU, CY - p[1] * AU]; };
function polokoule(r, R, popis) { // planeta napůl osvětlená, s osou a póly
  const [x, y] = naPlan(r), u = Math.atan2(CY - y, CX - x) / RAD, [ox, oy] = [OSA[0], -OSA[1]], d = Math.hypot(ox, oy), sx = (ox / d) * R, sy = (oy / d) * R, k = 1.42;
  return `${kruh(x, y, R, '#22364a')}<path d="M0 ${-R}A${R} ${R} 0 0 1 0 ${R}Z" fill="${URAN}" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(u)})"/>${kruh(x, y, R, 'none', '#dfeff2', R > 40 ? 4 : 2.5)}${cara(`M${f1(x - sx * k)} ${f1(y - sy * k)}L${f1(x + sx * k)} ${f1(y + sy * k)}`, ZLUTA, R > 40 ? 7 : 4)}${popis ? `${kruh(x + sx * k, y + sy * k, 23, ZLUTA)}${text(x + sx * k, y + sy * k + 11, 'S', INK, 'middle', vel(32, TUK))}${kruh(x - sx * k, y - sy * k, 23, '#fff')}${text(x - sx * k, y - sy * k + 11, 'J', INK, 'middle', vel(32, TUK))}` : ''}`;
}
export function obdobi(r) {
  const [px, py] = naPlan(r), stin = ROKY.map((q) => { const [x, y] = naPlan(q), blizko = Math.hypot(x - px, y - py) < 150, a = Math.atan2(y - CY, x - CX), v = 122; return blizko ? '' : `${polokoule(q, 25)}${text(CX + (330 - v) * Math.cos(a), CY + (330 - v * 0.8) * Math.sin(a) + 12, Math.floor(q), '#9fb2cc', 'middle', vel(34, TUK))}`; }).join('');
  return svg(1120, 905, `Uran v roce ${Math.floor(r)}: Slunce stojí ${Math.round(vyskaSlunce(casRoku(r)))} stupňů nad obzorem severního pólu`, orez('ob-o', 1120, 905, `<rect width="1120" height="905" fill="${TMA}"/>${hvezdy(1120, 905, 60, [[190, 90, 930, 830]])}${cara(`M${rada(73, (i) => { const [x, y] = naPlan(1986 + (i / 72) * 84.02); return `${i ? 'L' : ''}${f1(x)} ${f1(y)}`; })}Z`, '#5d6d88', 4)}${kruh(CX, CY, 34, '#ffc93c')}${stin}${polokoule(r, 62, true)}
    ${text(30, 58, 'S = severní pól', ZLUTA, 'start', vel(32, TUK))}${text(30, 100, 'J = jižní pól', '#fff', 'start', vel(32, TUK))}${text(1090, 62, Math.floor(r), '#fff', 'end', vel(50, TUK))}`));
}

// ---------- 6 srážka, t = 0 až 1 ----------
const jem = (a, b, t) => { const q = Math.max(0, Math.min(1, (t - a) / (b - a))); return q * q * (3 - 2 * q); };
export function srazka(t) {
  const X = 600, Y = 440, R = 150, u = 98 * jem(0.38, 0.8, t), let_ = Math.min(1, t / 0.36), bx = -60 + (X - 92 + 60) * let_, by = 60 + (Y - 158 - 60) * let_, zasah = jem(0.3, 0.38, t) * (1 - jem(0.42, 0.7, t)), disk = jem(0.42, 0.78, t), mes = jem(0.8, 1, t), s = Math.sin(u * RAD), c = Math.cos(u * RAD);
  // kolem rovníku: elipsa kolmá na osu
  const prstenec = (r, o, w, zepredu) => `<path d="M${-r} 0A${r} ${f1(r * 0.24)} 0 0 ${zepredu ? 0 : 1} ${r} 0" fill="none" stroke="#cbb79c" stroke-width="${f1(w)}" opacity="${o.toFixed(2)}" stroke-linecap="round" transform="translate(${X} ${Y}) rotate(${f1(u)})"/>`;
  const kruhy = (z) => (disk > 0 ? [210, 250, 292].map((r, i) => prstenec(r * (0.7 + 0.3 * disk), disk * (1 - 0.75 * mes), [18, 24, 16][i], z)).join('') : '') + (mes > 0 ? [[218, 9, 0.2], [262, 13, 0.62], [322, 15, 0.84]].map(([r, q, f]) => { const a = f * 2 * Math.PI, ex = r * Math.cos(a), ey = r * 0.24 * Math.sin(a); return (ey > 0) === !!z ? kruh(X + ex * c - ey * s, Y + ex * s + ey * c, q * mes, '#d8d2c8', '#8b857b', 2) : ''; }).join('') : '');
  return svg(1120, 905, t < 0.36 ? 'K mladému Uranu letí velké těleso' : t < 0.8 ? 'Po nárazu se Uran překlápí na bok' : 'Uran leží na boku, z trosek vznikají měsíce', orez('sr-o', 1120, 905, `<defs><radialGradient id="sr-s" cx=".3" cy=".3" r=".85"><stop offset=".25" stop-color="#061018" stop-opacity="0"/><stop offset=".72" stop-color="#061018" stop-opacity=".45"/><stop offset="1" stop-color="#061018" stop-opacity=".92"/></radialGradient></defs><rect width="1120" height="905" fill="${TMA}"/>${hvezdy(1120, 905, 60, [[200, 100, 1000, 780], [0, 790, 1120, 905]])}
    ${kruhy(false)}${osa(X, Y, R, u)}<g transform="rotate(${f1(u)} ${X} ${Y})">${uranPruhy(X, Y, R)}</g>${kruh(X, Y, R, 'url(#sr-s)')}${zasah > 0 ? `${kruh(X - 92, Y - 118, 40 + 90 * zasah, '#ff9d3c')}${kruh(X - 92, Y - 118, 20 + 50 * zasah, '#fff3c4')}${rada(14, (i) => { const a = (200 + i * 12) * RAD, d = 70 + 230 * jem(0.32, 0.7, t); return kruh(X - 92 + d * Math.cos(a), Y - 118 + d * Math.sin(a), 7 + (i % 3) * 3, '#ffb35c'); })}` : ''}${t < 0.36 ? `${kruh(bx, by, 56, '#b08a66', '#6f5238', 5)}${kruh(bx - 16, by - 12, 12, '#8d6b4b')}${kruh(bx + 18, by + 16, 9, '#8d6b4b')}` : ''}${kruhy(true)}
    ${text(30, 850, t < 0.3 ? 'mladý Uran stojí rovně' : t < 0.42 ? 'náraz ze strany' : t < 0.8 ? 'Uran se překlápí' : 'leží na boku, z\u00a0trosek jsou měsíce', '#fff', 'start', vel(44, TUK))}`));
}

// ---------- 8 diamanty: tlak 0 až 1 ----------
const MOL = [[470, 150], [720, 120], [960, 170], [560, 330], [830, 320], [1010, 400], [450, 500], [690, 520], [920, 590], [540, 690]], MRIZ = [[0, -1.5], [-1, -0.75], [1, -0.75], [-1.9, 0], [0, 0], [1.9, 0], [-1, 0.75], [1, 0.75], [0, 1.5], [0, -0.75]], SMER = [[0, -1], [-0.95, 0.31], [0.95, 0.31], [0.1, 1]];
export function diamanty(tlak) {
  const roz = jem(0.15, 0.5, tlak), spoj = jem(0.42, 0.75, tlak), pad = jem(0.76, 1, tlak), sx = 740, sy = 350 + 250 * pad, m = 46;
  const uhliky = MOL.map(([x, y], i) => [x * (1 - spoj) + (sx + MRIZ[i][0] * m) * spoj, y * (1 - spoj) + (sy + MRIZ[i][1] * m) * spoj]), vaz = spoj > 0.95 ? [[0, 1], [0, 2], [1, 3], [2, 5], [3, 6], [5, 7], [6, 8], [7, 8], [1, 4], [2, 4], [4, 6], [4, 7], [0, 9], [9, 4]].map(([a, b]) => cara(`M${f1(uhliky[a][0])} ${f1(uhliky[a][1])}L${f1(uhliky[b][0])} ${f1(uhliky[b][1])}`, '#dff4ff', 7)).join('') : '';
  const hl = 150 + 500 * tlak * 0.72;
  return svg(1120, 905, tlak < 0.2 ? 'Molekuly metanu: uhlík a kolem něj čtyři vodíky' : tlak < 0.75 ? 'Metan se pod tlakem rozpadá, uhlíky se shlukují' : 'Z uhlíků je diamant a klesá dolů', orez('di-o', 1120, 905, `<defs><linearGradient id="di-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6e8"/><stop offset=".3" stop-color="#5fa9cf"/><stop offset="1" stop-color="#1d4a7d"/></linearGradient></defs><rect width="1120" height="905" fill="#143357"/><rect width="330" height="905" fill="url(#di-g)"/>
    ${text(165, 66, 'mraky', INK, 'middle', vel(34, TUK))}${text(165, 850, 'hluboko', '#fff', 'middle', obrys(34))}${cara(`M330 ${f1(hl)}H70`, ZLUTA, 7)}${kruh(70, hl, 17, ZLUTA)}${text(200, hl - 20, 'tady jsme', '#fff', 'middle', obrys(34))}
    ${MOL.map(([x, y], i) => SMER.map(([a, b], j) => { const [ux, uy] = uhliky[i], d = 38 + 250 * roz * (0.5 + ((i * 3 + j * 5) % 7) / 9), vx = roz ? x + a * d + 40 * roz * Math.sin(i + j) : x + a * 38, vy = roz ? y + b * d : y + b * 38; return `${roz < 0.12 ? cara(`M${f1(ux)} ${f1(uy)}L${f1(vx)} ${f1(vy)}`, '#dfe8f2', 7) : ''}${vx > 345 && vx < 1105 && vy > 15 && vy < 790 && !(spoj > 0.5 && Math.hypot(vx - sx, vy - sy) < 135) ? kruh(vx, vy, 13, '#fff', '#8aa0ba', 3) : ''}`; }).join('')).join('')}${vaz}
    ${uhliky.map(([x, y]) => kruh(x, y, 22, spoj > 0.95 ? '#4e6d8c' : '#2a2f38', spoj > 0.95 ? '#e6f7ff' : '#aab6c6', 5)).join('')}${pad > 0 ? sipka(960, 400, 960, 400 + 60 + 160 * pad, ZLUTA, 9, 1.6) : ''}
    <rect x="345" y="800" width="760" height="90" rx="14" fill="#0b1222"/>${kruh(390, 845, 22, '#2a2f38', '#aab6c6', 5)}${text(424, 857, 'uhlík', '#fff', 'start', vel(34, TUK))}${kruh(580, 845, 13, '#fff', '#8aa0ba', 3)}${text(606, 857, 'vodík', '#fff', 'start', vel(34, TUK))}${text(1080, 857, tlak < 0.2 ? 'metan' : tlak < 0.75 ? 'rozpadá se' : 'diamant', ZLUTA, 'end', vel(38, TUK))}`));
}

// ---------- 9 teplo: dílky, které planeta dostane a vydá ----------
export function teplo(uran, neptun) {
  const slunicko = (x, y, r) => `${kruh(x, y, r, '#ffc93c')}`, dilky = (x, y, n, b) => rada(n, (i) => `<rect x="${f1(x + (i % 13) * 45)}" y="${f1(y + Math.floor(i / 13) * 50)}" width="37" height="40" rx="7" fill="${b}"/>`);
  const radek = (y, n, kresba, k, videt) => `${kresba(150, y + 150, 104)}${text(150, y + 312, n, '#fff', 'middle', vel(42, TUK))}${text(310, y + 58, 'dostane od Slunce', '#ffd968', 'start', vel(36, TUK))}${dilky(310, y + 78, 10, '#ffc93c')}${videt ? `${text(310, y + 186, 'vydá do vesmíru', CERV, 'start', vel(36, TUK))}${dilky(310, y + 206, dilku(k), CERV)}` : ''}`;
  return svg(1120, 905, `Uran dostane 10 dílků tepla a vydá ${dilku('uran')}, Neptun vydá ${dilku('neptun')}`, orez('te-o', 1120, 905, `<rect width="1120" height="905" fill="${TMA}"/>${hvezdy(1120, 905, 26, [[0, 0, 1120, 905]])}${radek(50, 'Uran', uranK, 'uran', uran)}${cara('M40 460H1080', '#33435e', 4)}${radek(505, 'Neptun', obrazek('neptun'), 'neptun', neptun)}${slunicko(-200, -200, 1)}`));
}

// ---------- 10 hvězda za Uranem: poloha hvězdy v km od středu ----------
const KRAJ = 56000, MER = 520 / KRAJ;
export function zakryt(km, prozrad) {
  const X = 560, Y = 300, R = POLOMER * MER, y = Y - TETIVA * MER, sx = X + km * MER, j = jas(km), G0 = 862, GV = 146, gx = (q) => X + q * MER, gy = (q) => G0 - GV * q;
  const body = []; let p = null; for (let q = -KRAJ; q <= km; q += 120) { const v = jas(q); if (v !== p) { if (p !== null) body.push([gx(q), gy(p)]); body.push([gx(q), gy(v)]); p = v; } } body.push([gx(km), gy(j)]);
  const kr = (r, i) => `<circle cx="${X}" cy="${Y}" r="${f1(r * MER)}" fill="none" stroke="#a9b4c4" stroke-width="${i === 'epsilon' ? 7 : 4}" class="prstenec"/>`;
  return svg(1120, 905, `Hvězda ${j === 1 ? 'svítí' : j ? 'pohasla za prstencem' : 'je za Uranem'}, zatím pohasla ${poklesy(km)}krát`, orez('za-o', 1120, 905, `<rect width="1120" height="905" fill="${TMA}"/>${hvezdy(1120, 620, 40, [[120, 0, 1000, 620]])}<svg width="1120" height="636">${prozrad ? PRSTENCE.filter((q) => PET.includes(q.id)).map((q) => kr(q.r, q.id)).join('') : ''}${cara(`M30 ${f1(y)}H1090`, '#5d6d88', 3, 'stroke-dasharray="3 12"')}${j ? '' : kruh(sx, y, 11, '#fff')}${uranPol(X, Y, R)}${j ? kruh(sx, y, j === 1 ? 15 : 9, j === 1 ? '#fff' : '#8b95a6') : ''}${j === 1 ? cara(`M${f1(sx - 32)} ${f1(y)}h64M${f1(sx)} ${f1(y - 32)}v64`, '#fff', 4) : ''}</svg>
    <rect y="640" width="1120" height="265" fill="#eef3f9"/>${cara(`M30 ${G0}H1090`, '#93a3b8', 4)}${text(30, 686, 'jas hvězdy', INK, 'start', vel(32, TUK))}${cara(`M${body.map(([a, b]) => `${f1(a)} ${f1(b)}`).join('L')}`, '#c0392b', 3.5)}${kruh(gx(km), gy(j), 11, '#c0392b')}${[[-1, Math.min(5, poklesy(km))], [1, poklesy(km) - 5]].map(([s, n]) => (n > 0 ? text(gx(s * 38600), 800, `${n}×`, '#c0392b', 'middle', vel(46, TUK)) : '')).join('')}${text(560, 894, 'poloha hvězdy', INK, 'middle', vel(30))}`));
}

// ---------- 12 útes na Mirandě: výška v km, čas v sekundách ----------
export function utes(km, cas) {
  const Z = 830, M = 34, vrch = Z - km * M, h = vyskaPoCase(km, cas), y = Z - h * M, dole = h <= 0;
  return svg(1120, 905, `Skok z útesu vysokého ${cislo(km)} km, skokan je ${cislo(h, 1)} km nad zemí`, orez('ut-o', 1120, 905, `<rect width="1120" height="905" fill="${TMA}"/>${hvezdy(1120, 780, 50, [[0, vrch - 80, 480, 905], [690, 20, 1120, 520]])}${uranK(610, 150, 66)}
    ${tvar(`M0 ${f1(vrch)}L300 ${f1(vrch - 6)}L334 ${f1(vrch + 26)}L322 ${f1((vrch + Z) / 2)}L352 ${Z}V905H0Z`, '#a7adb7')}${rada(7, (i) => { const q = vrch + 40 + i * ((Z - vrch - 50) / 7); return cara(`M${30 + (i % 3) * 22} ${f1(q)}L${286 - (i % 2) * 34} ${f1(q + 10)}`, '#868d99', 5); })}<rect y="${Z}" width="1120" height="80" fill="#8b919c"/>
    <g transform="translate(34)">${tvar(`M560 ${Z}L700 ${Z - 8.8 * M}L742 ${f1(Z - 7.3 * M)}L786 ${f1(Z - 7.9 * M)}L930 ${Z}Z`, '#5a6f8d', '#8ba0bd', 4)}${text(745, Z - 40, 'Mount Everest', '#fff', 'middle', vel(29, TUK))}${text(745, Z - 80, `8,8${NB}km`, '#fff', 'middle', vel(29))}</g>
    ${cara(`M440 ${f1(vrch)}V${Z}M420 ${f1(vrch)}H460M420 ${Z}H460`, ZLUTA, 5)}${text(462, f1((vrch + Z) / 2 + 40), `${cislo(km)}${NB}km`, ZLUTA, 'start', obrys(42))}
    ${cas > 0 && !dole ? cara(`M386 ${f1(vrch - 6)}V${f1(y - 40)}`, '#7fd0ff', 4, 'stroke-dasharray="4 14"') : ''}<g transform="translate(${cas > 0 ? 386 : 280} ${f1((cas > 0 ? y : vrch - 6) - 4)})">${kruh(0, -50, 15, '#fff', INK, 3)}${cara('M0 -34V-14M-20 -30L0 -24L20 -30M-12 0L0 -14L12 0', '#fff', 8)}</g>
    <image href="data/foto-utes.webp" x="790" y="34" width="296" height="311"/><rect x="790" y="34" width="296" height="311" fill="none" stroke="#fff" stroke-width="6"/><rect x="787" y="342" width="302" height="52" fill="#fff"/>${text(938, 379, 'snímek Voyageru 2', INK, 'middle', vel(29, TUK))}`));
}

// ---------- 13 oběhy od objevu: každý oběh má svou stopu ----------
const STOPA = ['#7fc6e6', '#ffd23f', '#ff9d7a', '#c9a6ff'];
export function obehy(r) {
  const X = 470, Y = 452, n = obehu(r), celych = Math.floor(n + 1e-9), R = 372, bod = (o, q) => [X - q * Math.sin(o * 2 * Math.PI), Y - q * Math.cos(o * 2 * Math.PI)];
  const oblouk = (i, d) => { const q = R - i * 46, [x, y] = bod(d, q); return d > 0.999 ? kruh(X, Y, q, 'none', STOPA[i], 14) : d > 0.002 ? cara(`M${X} ${f1(Y - q)}A${f1(q)} ${f1(q)} 0 ${d > 0.5 ? 1 : 0} 0 ${f1(x)} ${f1(y)}`, STOPA[i], 14) : ''; }, [ux, uy] = bod(n - celych, R - Math.min(3, celych) * 46);
  return svg(1120, 905, `Od objevu do roku ${Math.floor(r)} oběhl Uran Slunce ${cislo(n, 1)}krát`, orez('oe-o', 1120, 905, `<rect width="1120" height="905" fill="${TMA}"/>${hvezdy(1120, 905, 60, [[80, 60, 860, 850], [860, 20, 1120, 420]])}${[0, 1, 2].map((i) => kruh(X, Y, R - i * 46, 'none', '#2c3b55', 4)).join('')}${rada(Math.min(4, celych + 1), (i) => oblouk(i, Math.min(1, n - i)))}${kruh(X, Y, 40, '#ffc93c')}${cara(`M${X} ${Y - R - 24}V${Y - R + 112}`, '#fff', 5)}${text(X - 62, Y - R + 142, 'objev 1781', '#fff', 'middle', obrys(32))}${uranK(ux, uy, 36)}
    ${text(1090, 76, Math.floor(r), '#fff', 'end', vel(54, TUK))}${[0, 1, 2].map((i) => (n > i ? `${kruh(888, 168 + i * 62, 15, STOPA[i])}${text(916, 180 + i * 62, `${i + 1}. oběh`, STOPA[i], 'start', vel(36, TUK))}` : '')).join('')}`));
}

// ---------- 14 kdo Uran zkoumal ----------
const talir = (x, y, v, u, dal = '') => `<g transform="translate(${x} ${y}) rotate(${u}) scale(${v})">${dal}<rect x="-24" y="-4" width="48" height="26" fill="#b98f3e" stroke="${INK}" stroke-width="4"/>${tvar('M-56 -20Q0 26 56 -20Z', '#f3f6fa', INK, 4)}${cara('M0 -14V-46', '#dfe6ee', 5)}${kruh(0, -48, 7, '#dfe6ee', INK, 3)}</g>`;
const prstence2d = (x, y, r, b, w, z) => `<path d="M${f1(x - r * 0.42)} ${f1(y)}A${f1(r * 0.42)} ${f1(r * 1.75)} 0 0 ${z ? 0 : 1} ${f1(x + r * 0.42)} ${f1(y)}" fill="none" stroke="${b}" stroke-width="${w}"/>`;
const uranPrs = (x, y, r, b = '#c4ced9', w = 4) => `<g transform="rotate(8 ${x} ${y})"><path d="M${f1(x)} ${f1(y - r * 1.8)}A${f1(r * 0.5)} ${f1(r * 1.8)} 0 0 1 ${f1(x)} ${f1(y + r * 1.8)}" fill="none" stroke="${b}" stroke-width="${w}"/></g>${uranK(x, y, r)}<g transform="rotate(8 ${x} ${y})"><path d="M${f1(x)} ${f1(y - r * 1.8)}A${f1(r * 0.5)} ${f1(r * 1.8)} 0 0 0 ${f1(x)} ${f1(y + r * 1.8)}" fill="none" stroke="${b}" stroke-width="${w}"/></g>`;
export const SONDY = {
  herschel: svg(420, 280, 'Dalekohled na zahradě pod noční oblohou', orez('s-h', 420, 280, `${pozadi('#14213c')}${hvezdy(420, 200, 30, [[120, 60, 330, 280]])}${kruh(352, 50, 9, URAN)}${cara('M330 50h44M352 28v44', URAN, 3)}<rect y="236" width="420" height="44" fill="#2c4a34"/>${cara('M206 160L160 238M206 160L252 238M206 160V238', '#8a6237', 9)}<g transform="translate(206 152) rotate(-36)"><rect x="-108" y="-21" width="216" height="42" rx="5" fill="#b98a52" stroke="${INK}" stroke-width="5"/>${cara('M-76 -20V20M70 -20V20', INK, 5)}<rect x="62" y="-41" width="17" height="20" fill="#e6c78e" stroke="${INK}" stroke-width="4"/></g>`, 0)),
  mesice: svg(420, 280, 'Uran a dva jeho měsíce', orez('s-m', 420, 280, `${pozadi()}${hvezdy(420, 280, 22, [[100, 40, 400, 240]])}${uranK(170, 140, 74)}${kruh(300, 84, 12, '#cfc8bf')}${kruh(352, 196, 12, '#bdb4aa')}${text(300, 62, 'Titania', '#fff', 'middle', vel(26, TUK))}${text(346, 238, 'Oberon', '#fff', 'middle', vel(26, TUK))}`, 0)),
  letadlo: svg(420, 280, 'Letadlo s dalekohledem míří na Uran s prstenci', orez('s-l', 420, 280, `${pozadi('#14213c')}${hvezdy(420, 180, 24, [[230, 0, 420, 170]])}${uranPrs(326, 84, 34)}<g transform="translate(150 196) rotate(-6)">${tvar('M-112 -46L-84 -8L-60 -12L-88 -46Z', '#cfd8e3', INK, 4)}<path d="M-108 0Q-100 -24 -64 -24H76Q112 -22 122 0Q110 18 70 18H-70Q-102 16 -108 0Z" fill="#f3f6fa" stroke="${INK}" stroke-width="5"/>${tvar('M-14 -2L-66 44H-30L42 -2Z', '#aab8c8', INK, 4)}<rect x="24" y="-26" width="30" height="14" fill="${INK}"/>${rada(5, (i) => kruh(-52 + i * 15, -8, 4, '#4b6f9c'))}</g>${cara('M196 160L300 96', ZLUTA, 4, 'stroke-dasharray="3 11"')}`, 0)),
  voyager: svg(420, 280, 'Uran na snímku sondy Voyager 2', orez('s-v', 420, 280, `${pozadi('#000')}<image href="data/foto-uran.webp" x="77" y="0" width="266" height="280"/>`, 0)),
  webb: svg(420, 280, 'Zrcadlo Webbova dalekohledu a Uran s jasnými prstenci', orez('s-w', 420, 280, `${pozadi()}${hvezdy(420, 280, 22, [[0, 60, 420, 280]])}${uranPrs(306, 130, 52, '#fff', 5)}<g transform="translate(116 126)">${[[0, 0], [0, -52], [0, 52], [45, -26], [45, 26], [-45, -26], [-45, 26]].map(([x, y]) => tvar(`M${x - 29} ${y}L${x - 14.5} ${y - 25}H${x + 14.5}L${x + 29} ${y}L${x + 14.5} ${y + 25}H${x - 14.5}Z`, '#f0c14b', '#8a6414', 4)).join('')}${tvar('M-100 104L-62 90H62L100 104L62 122H-62Z', '#c9b3d9', INK, 4)}</g>`, 0)),
  dalsi: svg(420, 280, 'Navrhovaná sonda u Uranu, nad ní otazník', orez('s-d', 420, 280, `${pozadi()}${hvezdy(420, 280, 22, [[30, 40, 400, 260]])}${uranPrs(300, 150, 62)}${talir(108, 176, 1, -24, cara('M22 20L104 46M-22 20L-92 50', '#dfe6ee', 5))}${text(112, 92, '?', ZLUTA, 'middle', obrys(84))}`, 0)),
};

// ---------- 16 co nevíme ----------
const otaznik = (x, y, v = 90) => text(x, y, '?', '#fff', 'middle', `style="font-size:${v}px;font-weight:700" paint-order="stroke" stroke="${INK}" stroke-width="14" stroke-linejoin="round"`);
export const NEVIME = {
  bok: svg(420, 280, 'Uran na boku, před ním otazník', orez('n-b', 420, 280, `${pozadi()}${hvezdy(420, 280, 24, [[40, 40, 380, 250]])}${osa(210, 140, 76, 98)}${uranK(210, 140, 76)}${otaznik(210, 172)}`, 0)),
  teplo: svg(420, 280, 'Teploměr s velmi nízkou teplotou, vedle otazník', orez('n-t', 420, 280, `${pozadi('#12304a')}${uranK(286, 140, 88)}<rect x="96" y="36" width="36" height="170" rx="18" fill="#fff" stroke="${INK}" stroke-width="5"/>${kruh(114, 214, 32, '#fff', INK, 5)}${kruh(114, 214, 21, LED)}<rect x="106" y="172" width="16" height="36" fill="${LED}"/>${rada(5, (i) => cara(`M134 ${62 + i * 26}h16`, '#cfe4f5', 5))}${otaznik(286, 172)}`, 0)),
  pulka: svg(420, 280, 'Měsíc Titania, polovina je prázdná a je na ní otazník', orez('n-p', 420, 280, `${pozadi()}${hvezdy(420, 280, 24, [[80, 10, 340, 270]])}<image href="data/koule-titania.webp" x="90" y="20" width="240" height="240"/>${otaznik(210, 116, 80)}`, 0)),
};
