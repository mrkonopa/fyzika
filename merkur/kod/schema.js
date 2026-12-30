import { svg, cara, tvar, kruh, text, sipka, rada, f1, INK, kosmonaut } from '../../spolecne/kod/kresby.js';
import { poloha, draha } from '../../spolecne/kod/drahy.js';
import { cislo, TEPLOTA, KRATER, vyskaSlunce, stin, VECNY_STIN } from './vypocet.js';

const ZEME = '#1d5fae', SEDA = '#8d8378', TMA = '#0b1222', TUK = 'font-weight="700"', ORANZ = '#c77a3c', RAD = Math.PI / 180;
const vel = (n, dal = '') => `style="font-size:${n}px" ${dal}`, hvezdy = (w, h, n = 40, mimo = []) => rada(n, (i) => { const x = (i * 197 + 31) % w, y = (i * 113 + 17) % h; return mimo.some(([a, b, c, d]) => x > a && x < c && y > b && y < d) ? '' : kruh(x, y, 1.5 + (i % 3) * 0.7, '#c8d4e4'); });

// Teploměr: (x, y) = horní konec trubice, h = délka stupnice, od a do = krajní teploty
const teplomer = (x, y, h, t, { od = -200, do: ke = 450, b = '#e8402a', znacky = [], w = 34 }) => {
  const Y = (q) => y + h - ((q - od) / (ke - od)) * h;
  return `<rect x="${x - w / 2 - 6}" y="${y - 22}" width="${w + 12}" height="${h + 44}" rx="${w / 2 + 6}" fill="#fff" stroke="${INK}" stroke-width="5"/>${kruh(x, y + h + 34, w * 0.95, t === null ? '#dfe6ee' : b, INK, 5)}${t === null ? '' : `<rect x="${x - w / 2 + 4}" y="${f1(Y(t))}" width="${w - 8}" height="${f1(y + h + 34 - Y(t))}" fill="${b}"/>`}
    ${znacky.map(([q, n, s = 1, c = INK]) => `${cara(`M${x + (s * w) / 2 + s * 8} ${f1(Y(q))}h${s * 20}`, c, 4)}${text(x + (s * w) / 2 + s * 38, Y(q) + 9, n, c, s > 0 ? 'start' : 'end')}`).join('')}`;
};

// ---------- 1 kolik je tam v noci ----------
export function teploty(znam) {
  const st = '#fff', zn = (s) => [[400, '400 °C', s, st], [200, '200 °C', s, st], [0, '0 °C', s, st], [-200, '−200 °C', s, st]];
  return svg(1320, 510, znam ? 'Merkur: ve dne 430 stupňů, v noci minus 180 stupňů' : 'Merkur: ve dne 430 stupňů, v noci otazník', `<defs><clipPath id="mer-o"><rect width="1320" height="510" rx="14"/></clipPath><clipPath id="mer-k"><circle cx="680" cy="250" r="186"/></clipPath></defs><g clip-path="url(#mer-o)"><rect width="1320" height="510" fill="${TMA}"/>${hvezdy(1320, 510, 90, [[0, 0, 480, 510], [880, 0, 1320, 510], [540, 440, 820, 510]])}${kruh(-190, 250, 300, '#ffc93c', '#fff1b8', 10)}
    ${rada(4, (i) => sipka(150, 130 + i * 80, 235, 130 + i * 80, '#ffd23f', 7, 1.3))}
    <image href="data/list-b.webp" x="490" y="60" width="380" height="380"/><g clip-path="url(#mer-k)"><rect x="680" y="50" width="200" height="400" fill="rgb(4 8 18 / .8)"/></g>
    ${text(590, 492, 'den', '#fff', 'middle', vel(34, TUK))}${text(776, 492, 'noc', '#fff', 'middle', vel(34, TUK))}
    ${teplomer(420, 60, 350, TEPLOTA.den, { znacky: zn(-1) })}${teplomer(940, 60, 350, znam ? TEPLOTA.noc : null, { b: '#2f7fd6', znacky: zn(1) })}
    ${((x, t, b) => `<rect x="${x}" y="196" width="204" height="92" rx="14" fill="#fff"/>${text(x + 102, 258, t, b, 'middle', vel(42, TUK))}`)(1100, znam ? `${cislo(TEPLOTA.noc)}\u00a0°C` : '?', '#1b5fa8')}</g>`);
}

// ---------- 3 proč v noci mrzne ----------
const noc = (x, w, nazev, telo) => `<g transform="translate(${x} 0)"><rect width="${w}" height="280" fill="${TMA}"/>${hvezdy(w, 92, 14)}${telo}${text(w / 2, 268, nazev, '#fff', 'middle', TUK)}</g>`;
export const MRAZ = {
  perina: svg(420, 280, 'Na Zemi vzduch část tepla vrací, na Merkuru teplo uletí do vesmíru', `${noc(0, 205, 'Země', `<rect y="96" width="205" height="92" fill="#4d86c4" opacity=".55"/><rect y="188" width="205" height="92" fill="#3f7d3a"/>${text(102, 128, 'vzduch', '#fff')}${rada(3, (i) => `${cara(`M${28 + i * 60} 184C${28 + i * 60} 140 ${54 + i * 60} 140 ${54 + i * 60} 168`, '#ff9d5c', 7)}${tvar('M-11 -2H11L0 16Z', '#ff9d5c').replace('<path', `<path transform="translate(${54 + i * 60} 168)"`)}`)}`)}
    ${noc(215, 205, 'Merkur', `<rect y="188" width="205" height="92" fill="${SEDA}"/>${rada(3, (i) => sipka(40 + i * 62, 184, 40 + i * 62, 48, '#ff9d5c', 7, 1.2))}`)}`),
  dlouha: svg(420, 280, 'Noc na Zemi trvá asi 12 hodin, na Merkuru 88 dní', `<rect width="420" height="280" fill="${TMA}"/>${hvezdy(420, 280, 60, [[20, 20, 400, 262]])}${tvar('M92 52A46 46 0 1 0 128 124A54 54 0 0 1 92 52Z', '#f4e6b0')}${text(260, 74, 'Země', '#9cc6f5', 'middle', TUK)}${text(260, 116, 'asi 12 hodin', '#fff', 'middle', vel(34, TUK))}
    <rect x="22" y="152" width="376" height="106" rx="10" fill="#fff"/>${rada(88, (i) => `<rect x="${32 + (i % 22) * 16.5}" y="${160 + Math.floor(i / 22) * 13}" width="13" height="9.5" fill="#2b3f63"/>`)}${text(210, 246, 'Merkur 88 dní', INK, 'middle', vel(32, TUK))}`),
  rozdil: svg(420, 280, 'Teploměr od minus 180 do 430 stupňů, voda vře při 100 stupních, olovo taje při 327 stupních', `<rect width="420" height="280" fill="#f1ece6"/><defs><linearGradient id="mer-t" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2f7fd6"/><stop offset=".35" stop-color="#8d7ab8"/><stop offset="1" stop-color="#e8402a"/></linearGradient></defs>
    <rect x="132" y="16" width="40" height="248" rx="20" fill="url(#mer-t)" stroke="${INK}" stroke-width="5"/>${[[TEPLOTA.den, 'nejvíc', -1], [TEPLOTA.noc, 'nejmíň', -1], [327, 'taje olovo', 1], [100, 'vře voda', 1], [0, 'mrzne voda', 1]].map(([t, n, s]) => { const y = 248 - ((t + 180) / 610) * 216; return `${cara(`M${152 + s * 24} ${f1(y)}h${s * 18}`, INK, 4)}${text(152 + s * 50, y + 9, n, INK, s > 0 ? 'start' : 'end')}`; }).join('')}`),
};

// ---------- 6 smršťování: řez kůrou, x = 0 až 1 ----------
export function smrsteni(x) {
  const Y = 440, D = 44, kos = Math.atan2(260, 430), dx = 150 * x * Math.cos(kos), dy = 150 * x * Math.sin(kos), RX = 560, sklon = (x0) => Y + D + ((x0 - RX) * 260) / 430;
  const vrstvy = (dy, od = 0) => rada(3, (i) => cara(`M${od} ${f1(Y + 120 + i * 100 - dy)}H1120`, '#5e554c', 4, 'opacity=".55"')), leva = `M0 ${Y}H400L452 ${Y + D}H${RX}L1120 ${f1(sklon(1120))}V905H0Z`;
  const celo = RX - dx - dy * 0.35, prava = `M${f1(celo)} ${Y + D}L${f1(RX - dx)} ${f1(Y + D - dy)}H${f1(668 - dx)}L${f1(720 - dx)} ${f1(Y - dy)}H1140V${f1(sklon(1140))}L${RX} ${Y + D}Z`;
  const r = 128, ted = r - 20 * x;
  return svg(1120, 905, 'Řez kůrou Merkuru: jeden kus se nasouvá na druhý a na povrchu roste útes', `<defs><clipPath id="sm-o"><rect width="1120" height="905" rx="14"/></clipPath><clipPath id="sm-l"><path d="${leva}"/></clipPath><clipPath id="sm-p"><path d="${prava}"/></clipPath></defs><g clip-path="url(#sm-o)"><rect width="1120" height="905" fill="${TMA}"/>${hvezdy(1120, 420, 46)}
    ${tvar(leva, '#a3988c', INK, 5)}<g clip-path="url(#sm-l)">${vrstvy(0)}</g>${tvar(prava, '#c2b6a8', INK, 5)}<g clip-path="url(#sm-p)">${vrstvy(dy, 470)}</g>
    ${cara(`M${RX} ${Y + D}L1120 ${f1(sklon(1120))}`, '#c62828', 7, 'stroke-dasharray="18 12"')}${text(880, 860, 'zlom', '#8a1c1c', 'middle', vel(36, TUK))}
    ${sipka(1050, 560, 930, 560 - 120 * Math.tan(kos), '#8a1c1c', 13, 2)}${text(210, 516, 'kůra Merkuru', INK, 'middle', vel(34, TUK))}
    ${x > 0.3 ? `${cara(`M${f1(celo - 46)} ${f1(Y - 74)}L${f1((celo + RX - dx) / 2 - 8)} ${f1(Y + D - dy / 2 - 4)}`, '#ffd23f', 5)}${text(celo - 52, Y - 86, 'útes', '#ffd23f', 'end', vel(36, TUK))}` : text(560, 418, 'starý kráter', '#ffd23f', 'middle', vel(34, TUK))}
    <g transform="translate(940 190)">${kruh(0, 0, ted, SEDA)}${kruh(0, 0, ted * 0.83, '#f0b429')}<circle r="${r}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="4 11" stroke-linecap="round"/>${text(0, 12, 'jádro', INK, 'middle', vel(32, TUK))}</g>${text(790, 60, 'dřív', '#fff', 'end', vel(32))}${cara('M800 54L858 82', '#fff', 4)}${text(770, 210, 'teď', '#fff', 'end', vel(32))}${cara(`M780 200H${f1(940 - ted)}`, '#fff', 4)}</g>`);
}

// ---------- 7 led v kráteru: v poledne, řez od rovníku k pólu ----------
export function led(sirka) {
  const Y = 520, K = 108, L = 250, P = L + KRATER.prumer * K, H = KRATER.hloubka * K, el = vyskaSlunce(sirka), s = stin(sirka), plny = sirka >= VECNY_STIN, c = Math.cos(el * RAD), q = Math.sin(el * RAD), konec = L + s * K;
  // paprsek končí tam, kde narazí na povrch nebo na dno
  const paprsek = (x0) => { const kY = x0 > L && x0 < P - 20 ? Y + H : Y, kX = x0 > L && x0 < P - 20 ? x0 : x0; const d = 1600; return `M${f1(kX - d * c)} ${f1(kY - d * q)}L${f1(kX)} ${f1(kY)}`; };
  const cile = [60, 190, ...[0.12, 0.3, 0.48, 0.66, 0.84].map((k) => L + k * (P - L)), P + 90], nadO = cile.filter((x) => x <= L || x >= P || x > konec + 6);
  const stena = plny ? `M${f1(L - 1600 * c)} ${f1(Y - 1600 * q)}L${P} ${f1(Math.min(Y + H, Y + (P - L) * Math.tan(el * RAD)))}` : '';
  const zem = `M0 ${Y}H${L}L${L + 26} ${Y + H}H${P - 26}L${P} ${Y}H1120V905H0Z`, tma = plny ? `M${L} ${Y}L${L + 26} ${Y + H}H${P - 26}L${P} ${f1(Y + (P - L) * Math.tan(el * RAD))}Z` : `M${L} ${Y}L${L + 26} ${Y + H}H${f1(Math.max(L + 26, Math.min(P - 26, konec)))}Z`;
  const gx = 962, gy = 764, gr = 108, a = sirka * RAD;
  return svg(1120, 905, `Kráter na ${sirka}. stupni zeměpisné šířky v poledne: ${plny ? 'na dno Slunce nesvítí' : 'na dno Slunce svítí'}`, `<defs><clipPath id="led-o"><rect width="1120" height="905" rx="14"/></clipPath></defs><g clip-path="url(#led-o)"><rect width="1120" height="905" fill="${TMA}"/>${hvezdy(1120, 500, 50)}
    ${nadO.map((x) => cara(paprsek(x), '#ffd23f', 5, 'opacity=".9"')).join('')}${stena ? cara(stena, '#ffd23f', 5) : ''}${tvar(tma, 'rgb(0 0 0 / .55)')}
    ${tvar(zem, SEDA, INK, 6)}${plny ? `<g class="led">${tvar(`M${L + 40} ${Y + H}q20 -26 90 -22t130 -6t140 8t130 -4t100 24Z`, '#cfeafd', '#fff', 4)}</g>${text((L + P) / 2, Y + H - 44, 'led', '#cfeafd', 'middle', vel(40, TUK))}` : text((L + P) / 2, Y + H + 56, 'dno kráteru', INK, 'middle', vel(34))}
    ${kosmonaut(130, Y, 0.62)}${text(130, 610, '← k rovníku', INK, 'middle', vel(30))}
    <rect x="${gx - 160}" y="${gy - 132}" width="312" height="264" fill="#fff" rx="14" stroke="${INK}" stroke-width="5"/>${kruh(gx + 14, gy, gr, SEDA, INK, 5)}${tvar(`M${gx + 14} ${gy - gr}A${gr} ${gr} 0 0 1 ${gx + 14} ${gy + gr}Z`, 'rgb(5 9 20 / .7)')}${cara(`M${gx + 14 - gr} ${gy}H${gx + 14 + gr}`, '#fff', 3, 'stroke-dasharray="8 8"')}
    ${rada(5, (i) => sipka(gx - 150, gy - 84 + i * 42, gx - 116 + [14, 0, -4, 0, 14][i], gy - 84 + i * 42, '#d98200', 5, 0.8))}${kruh(gx + 14 - gr * Math.cos(a), gy - gr * Math.sin(a), 13, '#e8402a', '#fff', 4)}${text(gx + 62, gy - 16, 'noc', '#fff')}</g>`);
}

// ---------- 9 roky ----------
const Q = 408, papir = ([x, y]) => [560 + x * Q, 452 - y * Q], cesta = (b) => b.map((q, i) => `${i ? 'L' : 'M'}${papir(q).map(f1).join(' ')}`).join('');
let podklad = '';
export function roky(cas, dny) { // cas = kdy se začalo, dny = kolik dní uběhlo
  podklad ||= `${cara(cesta(draha('zeme', cas)), ZEME, 5, 'opacity=".5"')}${cara(cesta(draha('merkur', cas)), '#6f5f52', 5, 'opacity=".6"')}`;
  const kde = (k) => papir(poloha(k, cas + dny * 86400000)), start = (k) => papir(poloha(k, cas)), [zx, zy] = kde('zeme'), [mx, my] = kde('merkur'), cil = (k, b) => { const [x, y] = start(k), u = Math.atan2(y - 452, x - 560); return cara(`M${f1(x - 24 * Math.cos(u))} ${f1(y - 24 * Math.sin(u))}L${f1(x + 24 * Math.cos(u))} ${f1(y + 24 * Math.sin(u))}`, b, 6); };
  const stopa = dny > 0 ? cara(cesta(Array.from({ length: 121 }, (_, i) => poloha('zeme', cas + (dny * i * 86400000) / 120))), ZEME, 11) : '';
  return svg(1120, 905, `Za ${Math.round(dny)} dní oběhl Merkur Slunce ${cislo(dny / 88, 1)}krát`, `${podklad}${stopa}${cil('zeme', INK)}${cil('merkur', INK)}${kruh(560, 452, 40, '#ffc93c', '#d98200', 5)}
    ${kruh(zx, zy, 26, ZEME, '#fff', 5)}${kruh(mx, my, 16, '#6f5f52', '#fff', 4)}${text(560 + (zx - 560) * 0.79, 452 + (zy - 452) * 0.79 + 10, 'Země', ZEME, 'middle', vel(34, 'class="obrys" font-weight="700"'))}${((k) => text(560 + (mx - 560) * k, 452 + (my - 452) * k + 10, 'Merkur', '#5c4c40', 'middle', vel(34, 'class="obrys" font-weight="700"')))(1.52)}`);
}

// ---------- 10 sondy ----------
const nebe = (o, m = 1, id = 0) => `<defs><clipPath id="so-${id}"><rect width="420" height="280"/></clipPath></defs><g clip-path="url(#so-${id})"><rect width="420" height="280" fill="${TMA}"/>${hvezdy(420, 280, 30)}${m ? `<image href="data/list-b.webp" x="${m[0]}" y="${m[1]}" width="${m[2]}" height="${m[2]}"/>` : ''}${o}</g>`, panel = (x, y, w, h, u = 0) => `<g transform="translate(${x} ${y}) rotate(${u})"><rect width="${w}" height="${h}" fill="#2c5fa3" stroke="#dbe7f5" stroke-width="3"/>${rada(Math.round(w / 18) - 1, (i) => cara(`M${((i + 1) * w) / Math.round(w / 18)} 1V${h - 1}`, '#9cc0ea', 2))}${cara(`M1 ${h / 2}H${w - 1}`, '#9cc0ea', 2)}</g>`;
export const SONDY = {
  mariner: svg(420, 280, 'Sonda Mariner 10 se dvěma panely prolétá kolem Merkuru', nebe(`<path d="M20 250Q190 190 400 60" fill="none" stroke="#ffd23f" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/><g transform="translate(196 176) rotate(-28)">${panel(-118, -14, 78, 28)}${panel(40, -14, 78, 28)}${cara('M-40 0H40', '#c9d3de', 6)}${tvar('M-26 -14L-14 -26H14L26 -14V14L14 26H-14L-26 14Z', '#e9eef4', INK, 4)}${tvar('M-34 26H34L22 40H-22Z', '#f6f8fa', INK, 3)}${cara('M-9 -26V-44M9 -26V-44', '#c9d3de', 9)}${kruh(-9, -48, 7, '#22344f', '#fff', 2)}${kruh(9, -48, 7, '#22344f', '#fff', 2)}</g>`, [-40, -60, 190], 1)),
  messenger: svg(420, 280, 'Sonda MESSENGER se slunečním štítem na oběžné dráze', nebe(`<ellipse cx="282" cy="140" rx="196" ry="120" fill="none" stroke="#ffd23f" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round" transform="rotate(-18 282 140)"/>${rada(3, (i) => sipka(8, 112 + i * 34, 48, 112 + i * 34, '#ffd23f', 5, 0.9))}<g transform="translate(112 148)">${panel(-18, -96, 36, 58)}${panel(-18, 40, 36, 58)}${cara('M0 -38V40', '#c9d3de', 6)}<rect x="-12" y="-28" width="52" height="56" rx="5" fill="#d9a441" stroke="${INK}" stroke-width="4"/>${tvar('M-14 -42Q-34 0 -14 42L-6 42Q-24 0 -6 -42Z', '#fff', INK, 3)}</g>`, [204, 62, 156], 2)),
  bepi: svg(420, 280, 'Dvě sondy mise BepiColombo krouží kolem Merkuru', nebe(`<ellipse cx="210" cy="140" rx="112" ry="92" fill="none" stroke="#ffd23f" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/><ellipse cx="244" cy="140" rx="164" ry="122" fill="none" stroke="#7fd0ff" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/><g transform="translate(100 132)"><rect x="-24" y="-26" width="42" height="52" rx="4" fill="#e9eef4" stroke="${INK}" stroke-width="4"/>${panel(-96, -16, 70, 30)}</g><g transform="translate(386 96)">${tvar('M-22 -24L-11 -31H11L22 -24V24L11 31H-11L-22 24Z', '#2c5fa3', '#dbe7f5', 4)}${cara('M-7 -30V30M7 -30V30M-21 0H21', '#9cc0ea', 2)}${cara('M0 -31V-52', '#c9d3de', 5)}</g>`, [150, 80, 120], 3)),
};

// ---------- 11 co nevíme ----------
const otaznik = (x, y, v = 90) => text(x, y, '?', '#fff', 'middle', `style="font-size:${v}px;font-weight:700" paint-order="stroke" stroke="${INK}" stroke-width="14" stroke-linejoin="round"`);
export const NEVIME = {
  jadro: svg(420, 280, 'Jádro Merkuru zabírá větší díl planety než jádro Země', `<rect width="420" height="280" fill="#f1ece6"/>${kruh(112, 124, 92, '#7da0c9', INK, 5)}${kruh(112, 124, 92 * 0.55, '#f0b429', INK, 4)}${kruh(308, 124, 92, SEDA, INK, 5)}${kruh(308, 124, 92 * 0.83, '#f0b429', INK, 4)}${text(112, 262, 'Země', ZEME, 'middle', TUK)}${text(308, 262, 'Merkur', '#5c4c40', 'middle', TUK)}${otaznik(308, 156)}`),
  stred: svg(420, 280, 'Řez Merkurem, uprostřed otazník', `<rect width="420" height="280" fill="#f1ece6"/>${kruh(210, 140, 130, SEDA, INK, 6)}${kruh(210, 140, 126, ORANZ)}${kruh(210, 140, 108, '#f0b429', '#b8820f', 4)}<circle cx="210" cy="140" r="53" fill="#c9d3de" stroke="${INK}" stroke-width="5" stroke-dasharray="9 8"/>${otaznik(210, 170, 84)}`),
  led: svg(420, 280, 'Kometa letí ke kráteru s ledem', `<rect width="420" height="280" fill="${TMA}"/>${hvezdy(420, 180, 26)}${tvar('M0 206H96L122 258H298L324 206H420V280H0Z', SEDA, INK, 5)}${tvar('M132 257q30 -18 78 -14t78 14Z', '#cfeafd', '#fff', 3)}${tvar('M392 8L246 92Q226 116 252 126Q270 126 282 112Z', '#7fb6e8')}${tvar('M352 6L252 90L268 112L398 34Z', '#d8ecfb')}${kruh(252, 108, 18, '#f3fbff', '#8fb3d1', 4)}${otaznik(110, 116)}`),
};
