import { svg, cara, tvar, kruh, text, sipka, rada, f1, INK } from '../../spolecne/kod/kresby.js';
import { cislo, datum, PRUMER, VETRY, naMape, odneseno, kmh, SKVRNA, sirkaSkvrny, SONDA, mesicky, videt, EUROPA, poloha, naObloze, kdy } from './vypocet.js';
import { draha } from '../../spolecne/kod/drahy.js';

const TMA = '#0b1222', ZEME = '#1d5fae', TUK = 'font-weight="700"', NB = '\u00a0', ZLUTA = '#ffd23f', JUP = '#c98a4b', RAD = Math.PI / 180, CERV = '#e8402a';
const vel = (n, dal = '') => `style="font-size:${n}px" ${dal}`, obrys = (n) => vel(n, `class="obrys-tma" ${TUK}`), hvezdy = (w, h, n = 40, mimo = []) => rada(n, (i) => { const x = (i * i * 53 + i * 197 + 31) % w, y = (i * i * 29 + i * 113 + 17) % h; return mimo.some(([a, b, c, d]) => x > a && x < c && y > b && y < d) ? '' : kruh(x, y, 1.5 + (i % 3) * 0.7, '#c8d4e4'); });
const orez = (id, w, h, o, r = 14) => `<defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${o}</g>`;
const obrazek = (k) => (x, y, r) => `<image href="data/koule-${k}.webp" x="${f1(x - r)}" y="${f1(y - r)}" width="${f1(2 * r)}" height="${f1(2 * r)}"/>`, zemekoule = obrazek('zeme'), jupiter = obrazek('jupiter');
const pozadi = (b) => `<rect width="420" height="280" fill="${b}"/>`;

// ---------- 1 kolik Zemí se vejde do Jupiteru: velikosti ve správném poměru ----------
export function velikost(znam) {
  const r = 235, X = 330, Y = 255, rz = (r * PRUMER.zeme) / PRUMER.jupiter;
  return svg(1320, 510, znam ? 'Přes průměr Jupiteru se vejde řada jedenácti Zemí' : 'Jupiter a Země ve správném poměru velikosti', orez('ve-o', 1320, 510, `<rect width="1320" height="510" fill="${TMA}"/>${hvezdy(1320, 510, 80, [[80, 10, 580, 500], [640, 60, 1300, 470]])}${jupiter(X, Y, r)}
    ${znam ? rada(11, (i) => zemekoule(X - r + rz * 1.1 + i * 2 * rz, Y, rz)) : ''}${zemekoule(720, 150, rz)}${text(764, 162, 'Země', '#fff', 'start', vel(38, TUK))}${text(X - r - 6, 48, 'Jupiter', '#fff', 'start', vel(38, TUK))}
    ${znam ? `${text(700, 290, 'vedle sebe', '#fff', 'start', vel(38))}${text(1280, 290, `11${NB}Zemí`, ZLUTA, 'end', vel(56, TUK))}${text(700, 390, 'dovnitř', '#fff', 'start', vel(38))}${text(1280, 390, `asi${NB}1${NB}300${NB}Zemí`, ZLUTA, 'end', vel(56, TUK))}` : text(700, 330, 'Kolik Zemí by se vešlo dovnitř?', ZLUTA, 'start', vel(38, TUK))}`));
}

// ---------- 3 vítr v pruzích: mapa z Cassini, bójky unášené větrem ----------
const P = { x: 1120 / 180, start: -5 }, poX = (d) => (d + 80) * P.x, poY = (s) => 56 + (45 - s) * P.x;
export function vetry(dny, bok) {
  const pruh = ([a, b, svetly], i) => { const x0 = 40 + i * 260; return `<g transform="translate(${x0} 0)"><rect x="0" y="726" width="260" height="179" fill="${svetly ? '#e9e1d2' : '#a8703f'}"/>${svetly ? `${tvar('M34 742a30 30 0 0 1 34 -28a40 40 0 0 1 74 -6a34 34 0 0 1 60 12a26 26 0 0 1 22 22z', '#fff', '#b9c4d0', 4)}${sipka(46, 890, 46, 784, INK, 8, 1.6)}` : sipka(46, 760, 46, 872, '#fff', 8, 1.6)}${text(82, 822, a, svetly ? INK : '#fff', 'start', vel(28, TUK))}${text(82, 858, b, svetly ? INK : '#fff', 'start', vel(27, TUK))}</g>`; };
  return svg(1120, 905, `Bójky unášené větrem po ${Math.round(dny)} dnech`, orez('vt-o', 1120, 905, `<rect width="1120" height="905" fill="#fff"/><image href="data/pruhy.webp" x="0" y="56" width="1120" height="560" preserveAspectRatio="none"/>${text(8, 40, '← západ', INK, 'start', vel(32, TUK))}${text(1112, 40, 'východ →', INK, 'end', vel(32, TUK))}
    ${VETRY.map((v) => { const y = poY(naMape(v.sirka)), a = poX(P.start), b = poX(P.start + odneseno(v, dny)), s = Math.sign(v.v); return `${Math.abs(b - a) > 34 ? sipka(a, y, b - s * 20, y, TMA, 12, 1.5) + sipka(a, y, b - s * 24, y, ZLUTA, 5, 1.1) : ''}${kruh(a, y, 7, TMA)}${kruh(b, y, 16, CERV, '#fff', 5)}${text(s > 0 ? b + 30 : a + 26, y + 11, `${kmh(v.v)}${NB}km/h`, '#fff', 'start', obrys(32))}`; }).join('')}
    ${text(40, 668, 'Pohled z boku', INK, 'start', vel(32, TUK))}${bok ? [['studený', 'plyn stoupá', 1], ['teplejší', 'plyn klesá', 0], ['studený', 'plyn stoupá', 1], ['teplejší', 'plyn klesá', 0]].map(pruh).join('') : `<rect x="40" y="700" width="1040" height="180" rx="12" fill="#eef1f5"/>${text(560, 804, 'Proč jsou některé pruhy světlé a jiné tmavé?', INK, 'middle', vel(34, TUK))}`}`, 0));
}

// ---------- 4 Velká rudá skvrna: šířka podle měření, Země ve stejném měřítku ----------
const SK = { k: 0.018, x: 560, y: 222, obraz: 31240, vidi: 20600 }, gx = (r) => 170 + ((r - 1890) / 127) * 880, gy = (km) => 860 - (km / 45000) * 190;
export function skvrna(rok) {
  const w = sirkaSkvrny(rok), W = w * SK.k, D = PRUMER.zeme * SK.k, iw = (SK.obraz / SK.vidi) * W, ih = SK.obraz * 0.5556 * SK.k * 0.98, zmereno = SKVRNA.some(([r]) => r === rok), n = Math.ceil(W / D);
  return svg(1120, 905, `Velká rudá skvrna v roce ${rok}: šířka asi ${Math.round(w)} km`, orez('sk-o', 1120, 905, `<rect width="1120" height="905" fill="#fff"/><g transform="translate(-20 0)">${orez('sk-p', 1160, 400, '<image href="data/skvrna-pozadi.webp" width="1166" height="479"/>', 0)}</g><image href="data/skvrna.webp" x="${f1(SK.x - iw * 0.4889)}" y="${f1(SK.y - ih * 0.4933)}" width="${f1(iw)}" height="${f1(ih)}" preserveAspectRatio="none"/>
    <defs><clipPath id="sk-z"><rect x="${f1(SK.x - W / 2)}" y="396" width="${f1(W)}" height="260"/></clipPath></defs><rect y="400" width="1120" height="252" fill="${TMA}"/><g clip-path="url(#sk-z)">${rada(n, (i) => zemekoule(SK.x - W / 2 + D / 2 + i * D, 526, D / 2))}</g>
    ${cara(`M${f1(SK.x - W / 2)} 344V424M${f1(SK.x + W / 2)} 344V424M${f1(SK.x - W / 2)} 384H${f1(SK.x + W / 2)}`, TMA, 9)}${cara(`M${f1(SK.x - W / 2)} 344V424M${f1(SK.x + W / 2)} 344V424M${f1(SK.x - W / 2)} 384H${f1(SK.x + W / 2)}`, '#fff', 4)}
    ${text(24, 56, `${rok}`, '#fff', 'start', obrys(52))}${text(1096, 56, `${zmereno ? '' : 'asi '}${cislo(Math.round(w / 100) * 100)}${NB}km`, '#fff', 'end', obrys(44))}
    ${cara('M170 672V860H1060', INK, 4)}${text(150, gy(41000) + 9, `41${NB}000${NB}km`, INK, 'end', vel(25))}${text(154, gy(PRUMER.zeme) + 9, 'Země', ZEME, 'end', vel(26, TUK))}${cara(`M170 ${f1(gy(PRUMER.zeme))}H1060`, ZEME, 3, 'stroke-dasharray="4 10"')}${cara(SKVRNA.map(([r, km], i) => `${i ? 'L' : 'M'}${f1(gx(r))} ${f1(gy(km))}`).join(''), JUP, 5, 'stroke-dasharray="2 11"')}${SKVRNA.map(([r, km]) => kruh(gx(r), gy(km), 9, JUP, INK, 3)).join('')}${kruh(gx(rok), gy(w), 15, CERV, '#fff', 4)}
    ${text(4, 896, 'konec 19. století', INK, 'start', vel(26))}${text(gx(1979), 896, '1979', INK, 'middle', vel(26))}${text(gx(2017), 896, '2017', INK, 'middle', vel(26))}`, 0));
}

// ---------- 7 cesta sondy z Galilea dolů ----------
const Y0 = 150, KM = 5, YK = (h) => Y0 + h * KM;
const oblak = (x, y, k, b) => `<g transform="translate(${x} ${f1(y)}) scale(${k})">${tvar('M-70 24a30 30 0 0 1 6 -58a46 46 0 0 1 84 -12a42 42 0 0 1 44 70z', b)}</g>`;
export function sestup(h) {
  const y = YK(h), konec = h > SONDA.hloubka - 0.5;
  return svg(1120, 905, `Sonda ${Math.round(h)} kilometrů hluboko`, orez('se-o', 1120, 905, `<defs><linearGradient id="se-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fa9d6"/><stop offset=".14" stop-color="#efdcc0"/><stop offset=".4" stop-color="#cf9a62"/><stop offset=".75" stop-color="#7c4a28"/><stop offset="1" stop-color="#2b1610"/></linearGradient></defs><rect width="1120" height="905" fill="url(#se-g)"/>
    ${[[330, 96, 1.1], [728, 98, 0.95]].map(([a, b, k]) => oblak(a, b, k, '#fff')).join('')}${[[300, YK(20), 1.2], [900, YK(23), 1.4]].map(([a, b, k]) => oblak(a, b, k, '#e0b27c')).join('')}${[[350, YK(52), 1.5], [930, YK(49), 1.3], [780, YK(58), 1.1]].map(([a, b, k]) => oblak(a, b, k, '#dfe9f3')).join('')}
    ${text(1096, 60, 'mraky ze čpavku', INK, 'end', vel(32, TUK))}${text(1096, YK(66) + 24, 'vodní mraky?', '#fff', 'end', obrys(32))}
    ${rada(8, (i) => ((b) => `${cara(`M156 ${YK(i * 20)}h34`, b, 5)}${text(142, YK(i * 20) + 11, `${i * 20}${NB}km`, b, 'end', vel(32, TUK))}`)(i < 3 ? INK : '#fff'))}${text(20, 60, 'hloubka', INK, 'start', vel(32, TUK))}
    <g transform="translate(600 ${f1(y)})">${cara('M-26 -40L-74 -112M26 -40L74 -112M-8 -46L-24 -124M8 -46L24 -124', '#fff', 3)}${tvar('M-84 -110Q0 -214 84 -110Q56 -130 28 -110Q0 -130 -28 -110Q-56 -130 -84 -110Z', '#fff', INK, 4)}${kruh(0, -12, 31, '#dfe6ee', INK, 5)}${cara('M-30 -14H30', '#97a3af', 5)}${konec ? '' : `${cara('M44 -40q14 -14 0 -34M58 -30q26 -24 0 -56', ZLUTA, 5)}`}</g>${konec ? text(650, YK(SONDA.hloubka) - 4, 'tady se odmlčela', ZLUTA, 'start', obrys(38)) : ''}`));
}

// ---------- 9 co viděl Galilei ----------
export const JMENA = { io: 'Io', europa: 'Europa', ganymed: 'Ganymed', callisto: 'Callisto' }, BARVY = { io: '#f0d060', europa: '#f3ead6', ganymed: '#c9b9a0', callisto: '#a79a8c' };
const ZAPISY = [[7, '✶ ✶ O ✶'], [8, 'O ✶ ✶ ✶'], [10, '✶ ✶ O'], [13, '✶ O ✶ ✶ ✶']];
const hvezda = (x, y, r, b) => tvar(`M${x} ${y - r}L${f1(x + r * 0.28)} ${f1(y - r * 0.28)}L${x + r} ${y}L${f1(x + r * 0.28)} ${f1(y + r * 0.28)}L${x} ${y + r}L${f1(x - r * 0.28)} ${f1(y + r * 0.28)}L${x - r} ${y}L${f1(x - r * 0.28)} ${f1(y - r * 0.28)}Z`, b);
export function dalekohled(cas) {
  const K = 18, X = 560, Y = 235, m = mesicky(cas).sort((a, b) => a.x - b.x), d = new Date(cas), den = d.getUTCFullYear() === 1610 && d.getUTCMonth() === 0 ? d.getUTCDate() : 0;
  return svg(1120, 905, `Jupiter a jeho čtyři měsíce v dalekohledu, ${datum(cas)}`, `${orez('da-o', 1120, 470, `<rect width="1120" height="470" fill="${TMA}"/>${text(20, 448, 'východ', '#9fb0c8', 'start', vel(28))}${text(1100, 448, 'západ', '#9fb0c8', 'end', vel(28))}
    <image href="data/koule-jupiter.webp" x="${X - 19}" y="${Y - 19}" width="38" height="38"/>${m.map((q, i) => { const x = X + q.x * K, dy = [-1, 1, -1, 1][i] * [70, 70, 130, 130][i], v = videt(q); return v ? `${cara(`M${f1(x)} ${Y + Math.sign(dy) * 16}V${f1(Y + dy - Math.sign(dy) * (dy > 0 ? 26 : 8))}`, '#5d6d88', 3)}${kruh(x, Y, 7, BARVY[q.id])}${text(Math.max(76, Math.min(1044, x)), Y + dy + (dy > 0 ? 6 : 0), JMENA[q.id], BARVY[q.id], 'middle', vel(32, TUK))}` : text(X, Y + dy + (dy > 0 ? 6 : 0), `${JMENA[q.id]} za Jupiterem`, '#9fb0c8', 'middle', vel(28)); }).join('')}`)}
    ${text(0, 528, 'Co si Galilei zapsal v lednu 1610', INK, 'start', vel(34, TUK))}${ZAPISY.map(([n, z], i) => { const x = 143 + i * 278, je = n === den, zn = z.split(' '), s = 46, x0 = x - ((zn.length - 1) * s) / 2; return `<rect x="${x - 131}" y="556" width="262" height="196" rx="12" fill="${je ? ZLUTA : '#f4f1ea'}" stroke="${je ? INK : '#d5d0c4'}" stroke-width="4"/>${text(x, 606, `${n}. ledna`, INK, 'middle', vel(32, TUK))}${zn.map((q, j) => (q === 'O' ? kruh(x0 + j * s, 682, 17, 'none', INK, 5) : hvezda(x0 + j * s, 682, 17, INK))).join('')}`; }).join('')}
    ${text(0, 812, 'Kroužek je Jupiter, hvězdičky jsou „hvězdy“ vedle něj.', INK, 'start', vel(30))}${text(0, 856, 'Dvě hvězdy blízko sebe mu někdy splynuly v jednu.', INK, 'start', vel(30))}`);
}

// ---------- 11 Io: jak ji Jupiter hněte (protáhlost dráhy i natažení jsou mnohokrát zvětšené) ----------
const E = 0.34, PO = { a: 330, x: 690, y: 420 };
export function stavIo(dil) { const M = 2 * Math.PI * dil; let u = M + E * Math.sin(M); for (let i = 0; i < 9; i++) u -= (u - E * Math.sin(u) - M) / (1 - E * Math.cos(u)); const r = 1 - E * Math.cos(u); return { x: -Math.cos(u), y: Math.sin(u) * Math.sqrt(1 - E * E), r, natazeni: ((1 - E) / r) ** 3 }; }
export function slapy(dil, snimek) {
  const q = stavIo(dil), b = PO.a * Math.sqrt(1 - E * E), jx = PO.x - PO.a * E, x = PO.x + PO.a * q.x, y = PO.y + PO.a * q.y, uhel = Math.atan2(PO.y - y, jx - x) / RAD, n = 1 + 0.42 * q.natazeni, R = 74;
  return svg(1120, 905, q.natazeni > 0.6 ? 'Io je blízko Jupiteru a je natažená' : 'Io je dál od Jupiteru', orez('sl-o', 1120, 905, `<rect width="1120" height="905" fill="${TMA}"/>${hvezdy(1120, 905, 90, [[180, 40, 1110, 905], [0, 0, 380, 320], [0, 800, 1120, 905]])}<ellipse cx="${PO.x}" cy="${PO.y}" rx="${PO.a}" ry="${f1(b)}" fill="none" stroke="#5d6d88" stroke-width="4" stroke-dasharray="3 13"/>${jupiter(jx, PO.y, 118)}
    <g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(uhel)})"><g transform="scale(${f1(n * 100) / 100} ${f1(100 / Math.sqrt(n)) / 100})"><image href="data/koule-io.webp" x="${-R}" y="${-R}" width="${2 * R}" height="${2 * R}"/></g>${q.natazeni > 0.45 ? `${sipka(R * n + 8, 0, R * n + 8 + 46 * q.natazeni, 0, ZLUTA, 8, 1.3)}${sipka(-R * n - 8, 0, -R * n - 8 - 46 * q.natazeni, 0, ZLUTA, 8, 1.3)}` : ''}</g>
    ${text(jx, PO.y - 136, 'Jupiter', '#fff', 'middle', obrys(34))}${text(24, 860, q.natazeni > 0.6 ? 'Blízko: Jupiter Io natáhne nejvíc.' : q.natazeni > 0.2 ? 'Tvar se právě mění a hornina se tře.' : 'Daleko: Io se zase zakulatí.', ZLUTA, 'start', vel(40, TUK))}${snimek ? `<rect x="20" y="20" width="336" height="230" fill="#fff"/><image href="data/foto-io.webp" x="26" y="26" width="324" height="218" preserveAspectRatio="xMidYMid slice"/>${text(24, 286, 'sopka na Io, 1979', '#fff', 'start', vel(30, TUK))}` : ''}`));
}

// ---------- 12 Europa: řez ledem a oceánem ve správném poměru ----------
export function europa(led, voda) {
  const k = 5.2, P0 = 128, L = P0 + led * k, dno = P0 + (EUROPA.led + EUROPA.ocean) * k;
  return svg(1120, 905, `Řez Europou: led ${led} km, pod ním oceán a kamenné dno`, orez('eu-o', 1120, 905, `<rect width="1120" height="905" fill="${TMA}"/>${hvezdy(1120, 120, 22, [[760, 0, 1000, 120]])}<image href="data/koule-jupiter.webp" x="800" y="6" width="112" height="112"/>
    <rect y="${P0}" width="1120" height="${dno - P0 + 20}" fill="#1f6bb0"/><rect y="${P0}" width="1120" height="${f1(L - P0)}" fill="#eaf4fb"/>${[430, 560, 700, 830, 1050].map((x, i) => cara(`M${x} ${P0 + 9}l${[14, -10, 12, -14, 8][i]} ${f1((L - P0) * 0.45)}l${[-12, 14, -8, 10, -14][i]} ${f1((L - P0) * 0.35 - 6)}`, '#a86b52', 5)).join('')}${tvar(`M0 ${P0}q80 -9 160 0t160 -2t160 2t160 -3t160 3t160 -2t160 2v10H0Z`, '#eaf4fb')}
    ${tvar(`M0 ${dno}Q180 ${dno - 24} 360 ${dno}T760 ${dno - 6}T1120 ${dno - 10}V905H0Z`, '#6b5a4c', INK, 5)}
    ${text(40, P0 + (L - P0) / 2 + 13, `led ${led}${NB}km`, INK, 'start', vel(40, TUK))}${text(40, (L + dno) / 2 + 12, 'slaná voda', '#fff', 'start', vel(40, TUK))}${text(40, dno + 62, 'kamenné dno', '#fff', 'start', vel(36, TUK))}
    <g transform="translate(1000 ${f1(L)})"><rect x="-13" width="26" height="${EUROPA.prikop * k}" fill="${ZLUTA}"/>${text(-28, 38, 'Mariánský příkop na Zemi: 11 km', ZLUTA, 'end', vel(30, TUK))}</g>
    ${voda ? `<g transform="translate(0 ${dno + 134})">${kruh(560, 6, 70, '#4b9ade', '#fff', 5)}${text(472, 18, 'voda na Zemi', '#fff', 'end', vel(32, TUK))}${kruh(730, 6, 70 * Math.cbrt(2), '#4b9ade', '#fff', 5)}${text(836, 18, 'voda na Europě', '#fff', 'start', vel(32, TUK))}</g>` : ''}`));
}

// ---------- 15 kdy je vidět ----------
const Q = 76, SX = 430, SY = 462, papir = ([x, y]) => [SX + x * Q, SY - y * Q], cesta = (b) => `${b.map((q, i) => `${i ? 'L' : 'M'}${papir(q).map(f1).join(' ')}`).join('')}`;
let drahy = '';
// jméno stojí šikmo dovnitř dráhy, na opačné straně než spojnice obou planet
const jmeno = (J, Z) => { const l = Math.hypot(SX - J[0], SY - J[1]), i = [(SX - J[0]) / l, (SY - J[1]) / l], z = i[0] * (Z[1] - J[1]) - i[1] * (Z[0] - J[0]) > 0 ? -1 : 1, a = Math.abs(i[0]), b = Math.abs(i[1]), d = Math.max(20 + 62 * a + 17 * b, 16 + 62 * b + 17 * a); return [J[0] + d * (i[0] - z * i[1]), J[1] + d * (i[1] + z * i[0]) + 11]; };
export function obloha(cas) {
  drahy ||= `${cara(cesta(draha('zeme', cas)), ZEME, 5, 'opacity=".5"')}${cara(cesta(draha('jupiter', cas)), JUP, 5, 'opacity=".7"')}`;
  const { odSlunce: u } = naObloze(cas), n = kdy(u), [zx, zy] = papir(poloha('zeme', cas)), [jx, jy] = papir(poloha('jupiter', cas)), vidi = n !== 'není vidět', c = u > 150 || u < -150, x = c ? 132 : u > 0 ? 190 : 74, y = c ? 74 : 190 - Math.min(110, Math.abs(u) - 12);
  const m = mesicky(cas), jx2 = jmeno([jx, jy], [zx, zy]), DX = 978, DY = 640, k = 4.2;
  return svg(1120, 905, `Jupiter: ${n}`, `${drahy}${cara(`M${f1(zx)} ${f1(zy)}L${f1(jx)} ${f1(jy)}`, INK, 4, 'stroke-dasharray="3 14"')}${kruh(SX, SY, 24, '#ffc93c', '#d98200', 5)}${kruh(zx, zy, 15, ZEME, '#fff', 4)}${kruh(jx, jy, 26, JUP, '#7c4a1f', 5)}
    ${text(...jx2, 'Jupiter', '#8a4f1c', 'middle', vel(34, 'class="obrys" font-weight="700"'))}${text(zx + (zx >= SX ? 24 : -24), zy + (zy > SY ? 34 : -14), 'Země', ZEME, zx >= SX ? 'start' : 'end', vel(32, 'class="obrys" font-weight="700"'))}
    <g transform="translate(846 24)">${orez('ob-n', 264, 330, `<rect width="264" height="330" fill="${vidi ? (c || Math.abs(u) > 60 ? '#141f3c' : '#27406e') : '#7fb0e6'}"/>${vidi ? '' : kruh(132, 96, 34, '#ffd23f', '#fff1b8', 5)}${tvar('M0 262H36V214H64V236H92V192H100V178H108V192H116V244H150V222L176 200L202 222V252H264V330H0Z', '#060b18')}${vidi ? `<g transform="translate(${x} ${f1(y)})">${tvar('M0 -34L6 -6L34 0L6 6L0 34L-6 6L-34 0L-6 -6Z', '#fff')}${kruh(0, 0, 11, '#fff')}</g>` : ''}${text(132, 308, vidi ? n : 'schovaný', '#fff', 'middle', vel(30, TUK))}`)}</g>
    ${orez('ob-d', 1120, 905, `${kruh(DX, DY, 128, TMA, INK, 8)}<image href="data/koule-jupiter.webp" x="${DX - 13}" y="${DY - 13}" width="26" height="26"/>${m.filter(videt).map((q) => kruh(DX + q.x * k, DY, 4.5, BARVY[q.id])).join('')}`, 0)}${text(DX, DY + 176, 'v\u00a0triedru', INK, 'middle', vel(32, TUK))}${text(DX, DY + 212, 'i s měsíci', INK, 'middle', vel(28))}`);
}

// ---------- 14 sondy ----------
const talir = (x, y, k, u, dal = '') => `<g transform="translate(${x} ${y}) rotate(${u}) scale(${k})">${dal}<rect x="-22" y="4" width="44" height="34" rx="4" fill="#c9973f" stroke="${INK}" stroke-width="4"/>${tvar('M-56 -14H56Q42 14 0 16Q-42 14 -56 -14Z', '#fff', INK, 4)}${cara('M0 -14V-42', INK, 5)}${kruh(0, -44, 6, '#dfe6ee', INK, 3)}</g>`, panely = (w) => `<rect x="${-30 - w}" y="8" width="${w}" height="24" fill="#2c5fa3" stroke="#dbe7f5" stroke-width="3"/><rect x="30" y="8" width="${w}" height="24" fill="#2c5fa3" stroke="#dbe7f5" stroke-width="3"/>${rada(Math.round(w / 22) - 1, (i) => cara(`M${34 + (i + 1) * 21} 8V32M${-34 - (i + 1) * 21} 8V32`, '#dbe7f5', 2))}`;
const foto = (k, popis) => svg(420, 280, popis, orez(`f-${k}`, 420, 280, `<image href="data/foto-${k}.webp" width="420" height="280"/>`, 0));
export const SONDY = {
  pioneer: svg(420, 280, 'Sonda Pioneer 10 prolétá kolem Jupiteru', orez('s-p', 420, 280, `${pozadi(TMA)}${hvezdy(420, 280, 26, [[190, 60, 420, 280]])}${jupiter(330, 190, 130)}${cara('M20 250Q150 150 400 40', '#7fd0ff', 4, 'stroke-dasharray="4 12"')}${talir(140, 126, 1.05, -24, cara('M22 20L104 44M-22 20L-104 44', '#dfe6ee', 5) + '<rect x="96" y="34" width="26" height="18" fill="#dfe6ee"/><rect x="-122" y="34" width="26" height="18" fill="#dfe6ee"/>')}`, 0)),
  voyager: foto('skvrna', 'Velká rudá skvrna na snímku Voyageru 1 z roku 1979'),
  galileo: svg(420, 280, 'Sonda z Galilea klesá na padáku do mraků', orez('s-g', 420, 280, `<rect width="420" height="280" fill="#d9a56c"/><rect width="420" height="96" fill="#efdcc0"/>${oblak(80, 214, 1.2, '#fff')}${oblak(330, 236, 1.4, '#fff')}${oblak(210, 274, 1.3, '#f4e6cf')}<g transform="translate(210 176)">${cara('M-26 -36L-70 -92M26 -36L70 -92M0 -36V-104', INK, 3)}${tvar('M-80 -90Q0 -190 80 -90Q53 -108 27 -90Q0 -108 -27 -90Q-53 -108 -80 -90Z', CERV, INK, 4)}${kruh(0, -10, 31, '#dfe6ee', INK, 5)}${cara('M-30 -12H30', '#97a3af', 5)}</g>`, 0)),
  juno: foto('zare', 'Polární záře u jižního pólu Jupiteru v infračerveném světle'),
  juice: svg(420, 280, 'Sonda JUICE s velkými slunečními panely míří ke Ganymedu', orez('s-j', 420, 280, `${pozadi(TMA)}${hvezdy(420, 280, 26, [[220, 80, 420, 280]])}<image href="data/koule-ganymed.webp" x="236" y="104" width="200" height="200"/>${talir(150, 104, 1, 14, panely(92))}`, 0)),
  clipper: svg(420, 280, 'Sonda Europa Clipper letí nad ledovou Europou', orez('s-c', 420, 280, `${pozadi(TMA)}${hvezdy(420, 150, 24)}<image href="data/koule-europa.webp" x="-70" y="150" width="560" height="560"/>${talir(210, 80, 1, -10, panely(112))}`, 0)),
};

// ---------- 16 co nevíme ----------
const otaznik = (x, y, v = 90) => text(x, y, '?', '#fff', 'middle', `style="font-size:${v}px;font-weight:700" paint-order="stroke" stroke="${INK}" stroke-width="14" stroke-linejoin="round"`);
export const NEVIME = {
  barva: svg(420, 280, 'Velká rudá skvrna, nad ní otazník', orez('n-b', 420, 280, `<image href="data/skvrna-pozadi.webp" x="-120" width="682" height="280" preserveAspectRatio="none"/><image href="data/skvrna.webp" x="-34" y="-3" width="500" height="278" preserveAspectRatio="none"/>${otaznik(210, 168)}`, 0)),
  jadro: svg(420, 280, 'Řez Jupiterem, uprostřed otazník', `${pozadi('#f1ece6')}${kruh(210, 140, 130, '#6fa8dc', INK, 5)}${kruh(210, 140, 104, '#8d99ab')}<circle cx="210" cy="140" r="52" fill="#d9743a" stroke="${INK}" stroke-width="5" stroke-dasharray="9 8"/>${otaznik(210, 172)}`),
  zivot: svg(420, 280, 'Oceán pod ledem Europy, v něm otazník', orez('n-z', 420, 280, `<rect width="420" height="280" fill="${TMA}"/><rect y="40" width="420" height="240" fill="#1f6bb0"/><rect y="40" width="420" height="62" fill="#eaf4fb"/>${cara('M80 40l12 30l-10 26M300 40l-12 26l14 30', '#a86b52', 5)}${tvar('M0 250Q100 226 200 250T420 244V280H0Z', '#6b5a4c', INK, 4)}${tvar('M118 252L128 214H144L156 250Z', '#4a3c32', INK, 3)}${rada(3, (i) => kruh(136 + (i % 2) * 12, 196 - i * 24, 8 + i * 3, '#cfe3f5'))}${otaznik(250, 206)}`, 0)),
};
