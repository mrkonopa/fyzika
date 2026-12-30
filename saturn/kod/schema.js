import { svg, cara, tvar, kruh, text, sipka, rada, f1, INK } from '../../spolecne/kod/kresby.js';
import { cislo, PRUMER, PRSTENCE, tloustkaModelu, PAPIR, VLAS, KUSY, obeh, rychlost, OTOCKA, HUSTOTA, ponoreno, ponor, metan, METAN, TITAN, napusteno, ROK, letText } from './vypocet.js';

const TMA = '#0b1222', ZEME = '#1d5fae', TUK = 'font-weight="700"', NB = '\u00a0', ZLUTA = '#ffd23f', SAT = '#d9b264', RAD = Math.PI / 180, CERV = '#e8402a', VODA = '#2f7fc4';
const vel = (n, dal = '') => `style="font-size:${n}px" ${dal}`, obrys = (n) => vel(n, `class="obrys-tma" ${TUK}`), hvezdy = (w, h, n = 40, mimo = []) => rada(n, (i) => { const x = (i * i * 53 + i * 197 + 31) % w, y = (i * i * 29 + i * 113 + 17) % h; return mimo.some(([a, b, c, d]) => x > a && x < c && y > b && y < d) ? '' : kruh(x, y, 1.5 + (i % 3) * 0.7, '#c8d4e4'); });
const orez = (id, w, h, o, r = 14) => `<defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${o}</g>`;
const obrazek = (k, pomer = 1) => (x, y, r) => `<image href="data/koule-${k}.webp" x="${f1(x - r)}" y="${f1(y - r * pomer)}" width="${f1(2 * r)}" height="${f1(2 * r * pomer)}"/>`;
const zemekoule = obrazek('zeme'), jupiter = obrazek('jupiter'), titanK = obrazek('titan'), bezPrstencu = obrazek('bez'), PS = 682 / 1100, saturn = (x, y, r) => obrazek('saturn', PS)(x, y, r * 2.36); // r = poloměr planety, obrázek má i prstence
const pozadi = (b) => `<rect width="420" height="280" fill="${b}"/>`;
const vlny = (y, w, b) => `M0 ${y}${rada(Math.ceil(w / 80), (i) => `q20 ${i % 2 ? 9 : -9} 40 0t40 0`)}V${b}H0Z`;

// ---------- 1 která planeta by plavala ----------
export function otazka(znam) {
  const y0 = 250, R = 84, P = [['Země', 'zeme', 230], ['Jupiter', 'jupiter', 640], ['Saturn', 'saturn', 1060]];
  const koule = ([, k, x]) => { const d = k === 'saturn' ? ponor(HUSTOTA.saturn) : 2.9, y = znam ? (k === 'saturn' ? y0 + d * R - R : 510 - R - 8) : 108; return (k === 'zeme' ? zemekoule : k === 'jupiter' ? jupiter : saturn)(x, y, R); };
  return svg(1320, 510, znam ? 'Země a Jupiter leží na dně, Saturn plave' : 'Země, Jupiter a Saturn nad vodou', orez('ot-o', 1320, 510, `<rect width="1320" height="510" fill="#dcebf8"/>${P.map(koule).join('')}<path d="${vlny(y0, 1320, 510)}" fill="${VODA}" opacity="${znam ? 0.5 : 0.9}"/>${P.map(([n, k, x]) => text(x, k === 'saturn' && znam ? 150 : y0 + 62, n, znam ? INK : '#fff', 'middle', vel(44, TUK))).join('')}`));
}

// ---------- 4 jak tenké jsou prstence ----------
const PREDMET = [[4, 'jako velký stůl'], [40, 'jako školní třída'], [400, 'jako fotbalové hřiště'], [9999, 'jako celé městečko']];
export const zaokr = (m) => { const r = 10 ** (Math.floor(Math.log10(m)) - 1); return Math.round(m / r) * r; };
export const delka = (m) => (m < 1000 ? `${cislo(m, m < 10 ? 1 : 0)}${NB}m` : `${cislo(m / 1000, 1)}${NB}km`), mm = (t) => `${cislo(t, Math.abs(t - 0.1) < 0.005 ? 1 : t > 0.03 ? 2 : t > 0.003 ? 3 : t > 0.0003 ? 4 : 5)}${NB}mm`;
export function tloustka(m) {
  const t = tloustkaModelu(m), K = 1900, X = [250, 560, 870], dno = 850, sl = (x, h, b, n, c, pod) => `<rect x="${x - 95}" y="${f1(dno - h)}" width="190" height="${f1(h)}" fill="${b}" ${h > 6 ? `stroke="${INK}" stroke-width="4"` : ''}/>${text(x, dno - h - 60, n, INK, 'middle', vel(32, TUK))}${text(x, dno - h - 22, c, INK, 'middle', vel(32))}`;
  return svg(1120, 905, `Model prstenců široký ${delka(m)} by byl tlustý ${mm(t)}`, orez('tl-o', 1120, 905, `<rect width="1120" height="905" fill="#fff"/><rect width="1120" height="440" fill="${TMA}"/>${hvezdy(1120, 440, 50, [[120, 60, 1000, 360], [100, 330, 1020, 440]])}${saturn(560, 205, 172)}
    ${cara('M176 356V388M944 356V388M176 372H944', '#fff', 4)}${text(560, 420, `model široký ${delka(m)}, ${PREDMET.find(([k]) => m < k)[1]}`, ZLUTA, 'middle', vel(36, TUK))}
    ${text(560, 496, 'Tloušťka zblízka', INK, 'middle', vel(34, TUK))}${cara(`M110 ${dno}H1010`, INK, 5)}
    ${sl(X[0], PAPIR * K, '#f2efe6', 'list papíru', `0,1${NB}mm`)}${sl(X[1], VLAS * K, '#8a5a34', 'lidský vlas', `asi 0,07${NB}mm`)}${sl(X[2], Math.max(2.5, t * K), SAT, 'prstence', mm(t))}`, 0));
}

// ---------- 5 obíhání: pohled ze severu, všechno se točí proti směru hodinových ručiček ----------
const BARVY = { vnitrni: '#ff6b4a', stred: '#ffd23f', vnejsi: '#7fd0ff' };
export const JMENA = { vnitrni: 'vnitřní', stred: 'prostřední', vnejsi: 'vnější' };
export function obihani(hodin) {
  const X = 440, Y = 452, K = 412 / PRSTENCE.a[1], pas = ([a, b], c) => `<circle cx="${X}" cy="${Y}" r="${f1(((a + b) / 2) * K)}" fill="none" stroke="${c}" stroke-width="${f1((b - a) * K)}"/>`, bod = (r, u) => [X + r * K * Math.cos(u), Y - r * K * Math.sin(u)];
  const kus = ({ id, r }) => { const u = (hodin / obeh(r)) * 2 * Math.PI, [x, y] = bod(r, u), zbyt = Math.min(u, 1.5), [a, b] = bod(r, u - zbyt); return `${u > 0.03 ? cara(`M${f1(a)} ${f1(b)}A${f1(r * K)} ${f1(r * K)} 0 0 0 ${f1(x)} ${f1(y)}`, BARVY[id], 7, 'opacity=".75"') : ''}${kruh(x, y, 15, BARVY[id], INK, 4)}`; };
  const otoceni = -(hodin / OTOCKA) * 360;
  return svg(1120, 905, `Tři kusy ledu v prstencích po ${cislo(hodin, 1)} hodinách`, orez('ob-o', 1120, 905, `<rect width="1120" height="905" fill="${TMA}"/>${hvezdy(1120, 905, 70, [[20, 30, 1120, 880]])}${pas(PRSTENCE.c, '#4a423e')}${pas(PRSTENCE.b, '#cdb08c')}${pas(PRSTENCE.mezera, '#2b2725')}${pas(PRSTENCE.a, '#94826e')}${kruh(X, Y, (PRUMER.saturn / 2) * K, '#cfc08d')}${kruh(X, Y, PRUMER.saturn * 0.41 * K, '#c2bd94')}${kruh(X, Y, PRUMER.saturn * 0.3 * K, '#b4bdb0')}
    <g transform="rotate(${f1(otoceni)} ${X} ${Y})"><image href="data/pol.webp" x="${X - 72}" y="${Y - 72}" width="144" height="144"/></g>${KUSY.map(kus).join('')}
    ${text(1100, 60, 'pohled shora', '#fff', 'end', vel(30))}${KUSY.map(({ id, r }, i) => `${kruh(866, 640 + i * 90 - 12, 15, BARVY[id], '#fff', 3)}${text(894, 640 + i * 90 - 10, JMENA[id], '#fff', 'start', vel(32, TUK))}${text(894, 640 + i * 90 + 26, `${cislo(Math.round((rychlost(r) * 3600) / 1000) * 1000)}${NB}km/h`, BARVY[id], 'start', vel(30, TUK))}`).join('')}`));
}

// ---------- 8 plavání ----------
export const TELESA = { saturn: 'Saturn', led: 'koule z\u00a0ledu', jupiter: 'Jupiter', zeme: 'Země' };
export function plavani(k, pad) {
  const H = 380, R = 150, dno = 862, ro = HUSTOTA[k], plave = ro < 1, konec = plave ? H + ponor(ro) * R - R : dno - R, y = plave ? konec + (178 - konec) * Math.exp(-6 * pad) * Math.cos(11 * pad) : 178 + (konec - 178) * pad * pad * (3 - 2 * pad), klid = pad > 0.98;
  const koule = k === 'saturn' ? bezPrstencu(430, y, R) : k === 'jupiter' ? jupiter(430, y, R) : k === 'zeme' ? zemekoule(430, y, R) : `<defs><radialGradient id="pl-l" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#cfe6f6"/><stop offset="1" stop-color="#8fb9d8"/></radialGradient></defs>${kruh(430, y, R, 'url(#pl-l)', '#8fb9d8', 3)}`;
  const py = klid && plave ? y + R : 0;
  return svg(1120, 905, `${TELESA[k]} ${klid ? (plave ? 'plave' : 'leží na dně') : 'nad vodou'}`, orez('pl-o', 1120, 905, `<rect width="1120" height="905" fill="#dcebf8"/>${koule}<path d="${vlny(H, 1120, 870)}" fill="${VODA}" opacity=".5"/><rect y="862" width="1120" height="43" fill="#b99b6b"/>
    ${text(1090, 66, TELESA[k], INK, 'end', vel(42, TUK))}${text(1090, 122, `${cislo(ro, 2)}${NB}g/cm³`, INK, 'end', vel(42))}${text(1090, H + 66, `voda 1${NB}g/cm³`, INK, 'end', vel(38, TUK))}
    ${klid ? (plave ? `${cara(`M640 ${H + 6}H664V${f1(py)}H640`, INK, 6)}${text(690, (H + py) / 2 + 14, `${Math.round(ponoreno(ro) * 100)}${NB}% pod vodou`, INK, 'start', vel(40, TUK))}` : text(690, 730, 'klesne ke dnu', INK, 'start', vel(40, TUK))) : ''}`));
}

// ---------- 11 Titan: skupenství metanu ----------
export function titan(t, snimek) {
  const s = metan(t), kap = s === 'kapalný', X = 1010, Y = (u) => 110 + ((-150 - u) / 50) * 640, pruh = (a, b, c) => `<rect x="${X}" y="${f1(Y(a))}" width="62" height="${f1(Y(b) - Y(a))}" fill="${c}"/>`;
  return svg(1120, 905, `Krajina na Titanu při ${Math.round(t)} stupních, metan je ${s}`, orez('ti-o', 1120, 905, `<defs><linearGradient id="ti-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c47a1c"/><stop offset="1" stop-color="#f0bf6a"/></linearGradient></defs><rect width="1120" height="905" fill="url(#ti-g)"/>${tvar('M0 470L130 392L250 452L380 360L520 470L640 418L760 480L900 410L1120 480V905H0Z', '#a86a24')}${tvar('M0 520Q300 470 620 516T1120 500V905H0Z', '#8a5620')}
    ${kap ? `${[[180, 120, 1.5], [480, 84, 1.8], [790, 130, 1.5]].map(([a, b, k]) => `<g transform="translate(${a} ${b}) scale(${k})">${tvar('M-70 24a30 30 0 0 1 6 -58a46 46 0 0 1 84 -12a42 42 0 0 1 44 70z', '#8d5a1e')}</g>`).join('')}${rada(34, (i) => { const x = 90 + ((i * 131) % 820), y = 190 + ((i * 89) % 290); return snimek && x < 300 ? '' : cara(`M${x} ${y}v26`, '#5a3510', 6); })}` : ''}
    ${s === 'plyn' ? `${tvar('M60 720Q160 620 420 630T860 700Q900 790 640 820T140 800Q50 780 60 720Z', '#6d431a')}${rada(9, (i) => cara(`M${190 + i * 70} ${690 - (i % 3) * 26}q-22 -34 0 -66t0 -66`, '#f7dca6', 8, 'opacity=".75"'))}` : tvar('M60 720Q160 620 420 630T860 700Q900 790 640 820T140 800Q50 780 60 720Z', kap ? '#2e2418' : '#d9d3c4', kap ? '#5a3510' : '#fff', 6)}
    ${kap ? `${cara('M230 712q40 -12 80 0t80 0M430 762q40 -12 80 0t80 0M540 690q30 -10 60 0t60 0', '#c98a3a', 6)}` : ''}${s === 'pevný' ? cara('M130 706l70 34l-26 50M400 646l70 26l60 -14M700 668l64 44l-34 66', '#9c9482', 5) : ''}
    ${[[880, 842, 34], [806, 868, 24], [120, 866, 30], [660, 872, 22]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.66}" fill="#e6d3ae" stroke="#5a3510" stroke-width="4"/>`).join('')}
    ${text(460, 742 + (kap ? -4 : 6), { pevný: 'metan zmrzl', kapalný: 'jezero metanu', plyn: 'metan se vypařil' }[s], s === 'pevný' ? INK : '#fff', 'middle', s === 'pevný' ? vel(46, TUK) : obrys(46))}
    <rect x="${X - 156}" y="40" width="250" height="776" rx="14" fill="#fff" opacity=".92"/>${text(X - 31, 86, 'metan', INK, 'middle', vel(32, TUK))}${pruh(-150, METAN.vre, '#f6d9a0')}${pruh(METAN.vre, METAN.taje, '#8a5a24')}${pruh(METAN.taje, -200, '#d9d3c4')}<rect x="${X}" y="110" width="62" height="640" fill="none" stroke="${INK}" stroke-width="4"/>
    ${[[(-150 + METAN.vre) / 2, 'plyn'], [(METAN.vre + METAN.taje) / 2 + 3.6, 'kapalina'], [(METAN.taje - 200) / 2, 'led']].map(([u, n]) => text(X - 12, Y(u) + 10, n, INK, 'end', vel(28))).join('')}${text(X - 12, Y(METAN.vre) + 10, '−162', INK, 'end', vel(26, TUK))}${text(X - 12, Y(METAN.taje) + 12, '−182', INK, 'end', vel(26, TUK))}${cara(`M${X - 4} ${f1(Y(METAN.vre))}H${X + 62}M${X - 4} ${f1(Y(METAN.taje))}H${X + 62}`, INK, 4)}
    <g transform="translate(${X + 31} ${f1(Y(t))})">${kruh(0, 0, 21, CERV, '#fff', 5)}</g>${text(X - 31, 796, `${cislo(Math.round(t))}${NB}°C`, CERV, 'middle', vel(36, TUK))}
    ${snimek ? `<rect x="20" y="20" width="250" height="532" fill="#fff"/><image href="data/foto-titan.webp" x="28" y="28" width="234" height="466"/>${text(145, 535, 'fotka z roku 2005', INK, 'middle', vel(26, TUK))}` : ''}`));
}

// ---------- 12 Enceladus ----------
export function gejziry(hodin, snimek) {
  const X = 300, Y = 320, R = 252, K = R / 252, led = 21 * K, more = 30 * K, plno = napusteno(hodin), B = { x: 640, y: 590, w: 430, h: 180 }, hl = B.h * plno;
  const jet = (u, d, s) => { const a = (90 + u) * RAD, x = X + R * Math.cos(a) * 0.985, y = Y + R * Math.sin(a) * 0.985; return `<path d="M${f1(x - 4)} ${f1(y)}L${f1(x + Math.cos(a) * d - s)} ${f1(y + Math.sin(a) * d)}H${f1(x + Math.cos(a) * d + s)}L${f1(x + 4)} ${f1(y)}Z" fill="url(#en-g)"/>`; };
  return svg(1120, 905, `Řez měsícem Enceladus, gejzíry a bazén plný z ${Math.round(plno * 100)} %`, orez('en-o', 1120, 905, `<defs><linearGradient id="en-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#bfe3ff" stop-opacity="0"/></linearGradient></defs><rect width="1120" height="905" fill="${TMA}"/>${hvezdy(1120, 905, 80, [[20, 40, 580, 905], [600, 20, 1120, 905]])}
    ${kruh(X, Y, R, '#e8f3fb', '#fff', 3)}${kruh(X, Y, R - led, VODA)}${kruh(X, Y, R - led - more, '#7a6a5a', INK, 4)}<path d="M${X - 60} ${Y + R - 1}Q${X} ${Y + R - 18} ${X + 60} ${Y + R - 1}L${X + 50} ${Y + R - 26}H${X - 50}Z" fill="${VODA}" opacity="0"/>${[[-9, 230, 34], [-3, 268, 40], [4, 262, 40], [10, 226, 34]].map((q) => jet(...q)).join('')}${[-9, -3, 4, 10].map((u) => { const a = (90 + u) * RAD; return cara(`M${f1(X + (R - led - 3) * Math.cos(a))} ${f1(Y + (R - led - 3) * Math.sin(a))}L${f1(X + R * Math.cos(a))} ${f1(Y + R * Math.sin(a))}`, '#8fd0ff', 5); }).join('')}
    ${text(X, Y - 6, 'kamenné', '#fff', 'middle', vel(34, TUK))}${text(X, Y + 34, 'jádro', '#fff', 'middle', vel(34, TUK))}${text(24, 876, 'gejzíry', '#fff', 'start', vel(34, TUK))}${cara(`M150 862L${X - 44} 742`, '#fff', 3)}
    ${snimek ? '' : `${cara(`M${X + (R - led / 2) * 0.76} ${Y - (R - led / 2) * 0.65}L590 96`, '#fff', 3)}${text(604, 106, 'led, v průměru asi 20 km', '#fff', 'start', vel(32, TUK))}`}${snimek ? '' : cara(`M${X + R - led - more / 2} ${Y}H626`, '#fff', 3) + text(640, Y + 12, 'slaný oceán', '#fff', 'start', vel(32, TUK))}
    ${snimek ? `<rect x="604" y="20" width="496" height="${390}" fill="#fff"/><image href="data/foto-gejziry.webp" x="610" y="26" width="484" height="324" preserveAspectRatio="xMidYMid slice"/>${text(852, 392, 'snímek sondy Cassini', INK, 'middle', vel(32, TUK))}` : ''}
    ${text(B.x + B.w / 2, 548, plno >= 1 ? 'Bazén je plný!' : 'olympijský bazén', ZLUTA, 'middle', vel(36, TUK))}<rect x="${B.x}" y="${B.y}" width="${B.w}" height="${B.h}" fill="#22304c"/><rect x="${B.x}" y="${f1(B.y + B.h - hl)}" width="${B.w}" height="${f1(hl)}" fill="${VODA}"/><path d="M${B.x} ${B.y - 14}V${B.y + B.h}H${B.x + B.w}V${B.y - 14}" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>${text(B.x + B.w / 2, B.y + B.h + 56, `gejzíry: 300 litrů za sekundu`, '#fff', 'middle', vel(30, TUK))}`));
}

// ---------- 13 Země na fotce od Saturnu ----------
export function fotoZeme(ukaz, blizko) {
  const x = (610 * 1120) / 838, y = ((496 - 40) * 905) / 677;
  return svg(1120, 905, 'Snímek sondy Cassini: Saturn, prstence a Země jako modrá tečka', orez('fz-o', 1120, 905, `<image href="data/foto-zeme.webp" width="1120" height="905" preserveAspectRatio="none"/>${text(30, 330, 'Saturn ve stínu', '#c8d4e4', 'start', vel(34, TUK))}${ukaz ? `${kruh(x, y, 34, 'none', ZLUTA, 6)}${cara(`M${f1(x + 26)} ${f1(y - 26)}L${f1(x + 70)} ${f1(y - 78)}`, ZLUTA, 6)}${text(x + 80, y - 92, 'Země', ZLUTA, 'middle', obrys(48))}` : ''}${blizko ? `<g transform="translate(40 500)"><rect x="-6" y="-6" width="472" height="386" fill="#fff"/><image href="data/foto-zeme-mesic.webp" width="460" height="330"/>${text(230, 366, 'Země a Měsíc zblízka', INK, 'middle', vel(32, TUK))}${text(170, 112, 'Země', '#fff', 'middle', obrys(32))}${text(290, 254, 'Měsíc', '#fff', 'middle', obrys(32))}</g>` : ''}`));
}

// ---------- 15 saturnské roky: vzdálenosti od Slunce ve správném poměru ----------
export function roky(vek) {
  const X = 440, Y = 470, R = 380, u = (vek / ROK) * 2 * Math.PI, celych = Math.floor(u / (2 * Math.PI) + 1e-9), zb = u - celych * 2 * Math.PI, bod = (a, r = R) => [X + r * Math.cos(a - Math.PI / 2 * -1), Y - r * Math.sin(a + Math.PI / 2)], [sx, sy] = bod(u), [zx, zy] = [X + (R / 9.55) * Math.cos(vek * 2 * Math.PI + Math.PI / 2), Y - (R / 9.55) * Math.sin(vek * 2 * Math.PI + Math.PI / 2)], v = zb > Math.PI ? 1 : 0;
  return svg(1120, 905, `Za ${letText(Math.round(vek))} oběhne Saturn Slunce ${cislo(vek / ROK, 1)}krát`, orez('ro-o', 1120, 905, `<rect width="1120" height="905" fill="${TMA}"/>${hvezdy(1120, 905, 80, [[380, 360, 520, 560], [780, 40, 1120, 420], [230, 60, 660, 210]])}${kruh(X, Y, R, 'none', '#5d6d88', 5)}${celych ? kruh(X, Y, R, 'none', SAT, 9) : ''}${zb > 0.01 ? cara(`M${f1(X)} ${f1(Y - R)}A${R} ${R} 0 ${v} 0 ${f1(sx)} ${f1(sy)}`, celych ? '#fff1b8' : SAT, 13) : ''}${kruh(X, Y, R / 9.55, 'none', '#6fa8e6', 4)}${kruh(X, Y, 16, '#ffc93c')}${kruh(zx, zy, 8, '#7fc0ff')}
    ${cara(`M${X} ${Y - R + 22}V${Y - R - 22}`, '#fff', 6)}${text(X, Y - R + 74, 'start: tvoje narození', '#fff', 'middle', vel(30))}${saturn(sx, sy, 34)}${text(X, Y + 92, 'dráha Země', '#7fc0ff', 'middle', vel(30, TUK))}${text(860, 830, 'dráha Saturnu', SAT, 'start', vel(30, TUK))}
    ${text(1096, 80, letText(Math.round(vek)), '#fff', 'end', vel(48, TUK))}${text(1096, 130, 'na Zemi', '#fff', 'end', vel(32))}`));
}

// ---------- 14 kdo Saturn zkoumal ----------
const talir = (x, y, k, u, dal = '') => `<g transform="translate(${x} ${y}) rotate(${u}) scale(${k})">${dal}<rect x="-22" y="4" width="44" height="34" rx="4" fill="#c9973f" stroke="${INK}" stroke-width="4"/>${tvar('M-56 -14H56Q42 14 0 16Q-42 14 -56 -14Z', '#fff', INK, 4)}${cara('M0 -14V-42', INK, 5)}${kruh(0, -44, 6, '#dfe6ee', INK, 3)}</g>`, PAPIRB = '#f3ead2', PERO = '#5a4326';
const foto = (k, popis) => svg(420, 280, popis, orez(`f-${k}`, 420, 280, `<image href="data/foto-${k}.webp" width="420" height="280" preserveAspectRatio="xMidYMid slice"/>`, 0));
export const SONDY = {
  galilei: svg(420, 280, 'Galileiho kresba: velký kruh a dva malé po stranách', `${pozadi(PAPIRB)}${kruh(210, 140, 62, 'none', PERO, 6)}${kruh(114, 140, 27, 'none', PERO, 6)}${kruh(306, 140, 27, 'none', PERO, 6)}`),
  huygens: svg(420, 280, 'Kresba Saturnu s prstencem', `${pozadi(PAPIRB)}<g transform="rotate(-12 210 140)"><ellipse cx="210" cy="140" rx="164" ry="54" fill="none" stroke="${PERO}" stroke-width="6"/><ellipse cx="210" cy="140" rx="112" ry="32" fill="none" stroke="${PERO}" stroke-width="5"/>${kruh(210, 140, 66, PAPIRB, PERO, 6)}${cara('M100 146Q120 171 210 172T320 146', PERO, 5)}${cara('M48 150Q90 193 210 194T372 150', PERO, 6)}${rada(5, (i) => cara(`M${166 + i * 22} 174V192`, PERO, 3))}</g>`),
  voyager: svg(420, 280, 'Sonda Voyager 1 prolétá kolem Saturnu', orez('s-v', 420, 280, `${pozadi(TMA)}${hvezdy(420, 280, 26, [[180, 90, 420, 280]])}${saturn(262, 190, 56)}${cara('M20 250Q130 120 400 34', '#7fd0ff', 4, 'stroke-dasharray="4 12"')}${talir(112, 96, 0.95, -20, cara('M22 20L118 46M-22 20L-96 52', '#dfe6ee', 5))}`, 0)),
  cassini: svg(420, 280, 'Saturn na snímku sondy Cassini', orez('f-sat', 420, 280, `${pozadi('#000')}<image href="data/foto-saturn.webp" y="30" width="420" height="220"/>`, 0)),
  pristani: foto('huygens', 'Kameny z ledu na povrchu Titanu, snímek sondy Huygens'),
  dragonfly: svg(420, 280, 'Vrtulník Dragonfly letí nad dunami na Titanu', orez('s-d', 420, 280, `${pozadi('#e3a24a')}${tvar('M0 214Q110 176 230 210T420 196V280H0Z', '#9a5f22')}${tvar('M0 246Q130 216 260 244T420 238V280H0Z', '#7c4a18')}<g transform="translate(210 118)">${cara('M-52 34L-74 66H-34M52 34L74 66H34', INK, 6)}<rect x="-62" y="-18" width="124" height="52" rx="14" fill="#e8edf3" stroke="${INK}" stroke-width="5"/>${tvar('M36 -18a26 26 0 0 1 52 0z', '#fff', INK, 4)}${cara('M-62 -8L-112 -22M62 -8L112 -22M-62 14L-112 10M62 14L112 10', INK, 6)}${[[-112, -30], [112, -30], [-112, 4], [112, 4]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="50" ry="8" fill="#c9d3de" stroke="${INK}" stroke-width="4"/>`).join('')}${kruh(-30, 8, 10, '#22344f', INK, 3)}</g>`, 0)),
};

// ---------- 17 co nevíme ----------
const otaznik = (x, y, v = 90) => text(x, y, '?', '#fff', 'middle', `style="font-size:${v}px;font-weight:700" paint-order="stroke" stroke="${INK}" stroke-width="14" stroke-linejoin="round"`);
export const NEVIME = {
  stari: svg(420, 280, 'Saturn s prstenci, před ním otazník', orez('n-s', 420, 280, `${pozadi(TMA)}${hvezdy(420, 280, 26, [[20, 30, 400, 250]])}${saturn(210, 140, 80)}${otaznik(210, 172)}`, 0)),
  sest: svg(420, 280, 'Šestiúhelník na pólu Saturnu, uprostřed otazník', orez('n-e', 420, 280, `${pozadi('#8fa9bb')}<image href="data/pol.webp" x="30" y="-40" width="360" height="360"/>${otaznik(210, 172)}`, 0)),
  zivot: svg(420, 280, 'Oceán pod ledem Encelada, v něm otazník', orez('n-z', 420, 280, `<rect width="420" height="280" fill="${TMA}"/>${[[120, 26], [160, 34], [204, 26]].map(([x, s]) => `<path d="M${x - 4} 96L${x - s} 0H${x + s}L${x + 4} 96Z" fill="#cfe9ff" opacity=".55"/>`).join('')}<rect y="90" width="420" height="190" fill="${VODA}"/><path d="M0 92H112L116 146H0ZM128 92H152L156 146H124ZM170 92H196L192 146H166ZM212 92H420V146H208Z" fill="#eaf4fb"/>${tvar('M0 254Q100 232 200 254T420 248V280H0Z', '#6b5a4c', INK, 4)}${otaznik(300, 226)}`, 0)),
};
