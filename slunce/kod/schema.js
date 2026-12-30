import { svg, cara, tvar, kruh, text, sipka, rada, kulka, f1, INK } from '../../spolecne/kod/kresby.js';
import { cislo, PRUMER, obrazek, TELESA, KM_AU, doMice, CESTA, LET, svit, SKVRNY, OD_ROKU, DO_ROKU, skvrn, VYRON, ZEME_BODU, ZAVOD, barvaSlunce, vzduchu, DRAHY, OBR, KONEC, polomer } from './vypocet.js';

const TMA = '#0b1222', TUK = 'font-weight="700"', NB = '\u00a0', ZLUTA = '#ffd23f', MODRA = '#8fd0f0', CERV = '#ff7a5c', ZEL = '#7fd68a', SVE = '#c9d6e8';
const vel = (n, dal = '') => `style="font-size:${n}px" ${dal}`, obrys = (n) => vel(n, `class="obrys-tma" ${TUK}`), hvezdy = (w, h, n = 40, mimo = []) => rada(n, (i) => { const x = (i * i * 53 + i * 197 + 31) % w, y = (i * i * 29 + i * 113 + 17) % h; return mimo.some(([a, b, c, d]) => x > a && x < c && y > b && y < d) ? '' : kruh(x, y, 1.5 + (i % 3) * 0.7, '#c8d4e4'); });
const orez = (id, w, h, o, r = 14) => `<defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${o}</g>`;
const obr = (k, x, y, r) => `<image href="data/${k}.webp" x="${f1(x - r)}" y="${f1(y - r)}" width="${f1(2 * r)}" height="${f1(2 * r)}"/>`, zemekoule = (x, y, r) => obr('koule-zeme', x, y, r);
const pozadi = (b = TMA) => `<rect width="420" height="280" fill="${b}"/>`, platno = (w, h, b = TMA) => `<rect width="${w}" height="${h}" fill="${b}"/>`, usek = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a))), jem = (x) => x * x * (3 - 2 * x);
const smes = (a, b, t) => `rgb(${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)).join(' ')})`, na = (r, u) => [r * Math.cos(u), r * Math.sin(u)];
// Slunce: uprostřed světlejší, na okraji tmavší
let poradi = 0; const slunko = (x, y, r, a = '#ffe27a', b = '#f79a1c') => { const id = `sl-g${(poradi = (poradi + 1) % 500)}`; return `<radialGradient id="${id}"><stop offset="0" stop-color="${a}"/><stop offset=".72" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>${kruh(x, y, r, `url(#${id})`)}`; };
const zar = (x, y, r, R, b = '255 210 90', s = 0.55) => { const id = `sl-z${(poradi = (poradi + 1) % 500)}`; return `<radialGradient id="${id}"><stop offset="${f1(r / R)}" stop-color="rgb(${b} / ${s})"/><stop offset="1" stop-color="rgb(${b} / 0)"/></radialGradient>${kruh(x, y, R, `url(#${id})`)}`; };

// ---------- 1 kolik z celé soustavy váží Slunce: 500 dílků, jeden je všechno ostatní ----------
export function otazka(znam) {
  const D = 24.4, X = 50, Y = 52, dilky = rada(500, (i) => { const x = X + (i % 50) * D, y = Y + Math.floor(i / 50) * D; return `<rect x="${f1(x)}" y="${f1(y)}" width="20" height="20" rx="4" fill="${i === 499 ? MODRA : '#ffc93c'}"/>`; });
  return svg(1320, 510, znam ? '499 dílků z 500 je Slunce, jeden dílek je všechno ostatní' : 'Slunce a vedle něj planety', orez('sl-ot', 1320, 510, `${platno(1320, 510)}${znam
    ? `${dilky}${text(X, 370, '499 dílků: Slunce', ZLUTA, 'start', vel(52, TUK))}${text(X, 440, 'jeden dílek je jedna pětisetina', SVE, 'start', vel(36))}${sipka(1090, 392, 1244, 306, MODRA, 7, 1.3)}${text(1270, 440, '1 dílek: všechno ostatní', MODRA, 'end', vel(46, TUK))}`
    : `${hvezdy(1320, 510, 50, [[40, 20, 470, 500], [560, 80, 1300, 450]])}${zar(250, 212, 150, 200)}${slunko(250, 212, 155)}${text(250, 466, 'Slunce', ZLUTA, 'middle', vel(44, TUK))}${text(530, 258, 'proti', SVE, 'middle', vel(40))}${obr('koule-jupiter', 690, 230, 70)}${kruh(858, 230, 52, '#e3cfa0')}<ellipse cx="858" cy="230" rx="88" ry="20" fill="none" stroke="#c9b48a" stroke-width="9"/>${kruh(990, 230, 34, '#a9dfe2')}${kruh(1068, 230, 33, '#5a8fd6')}${zemekoule(1132, 230, 20)}${kruh(1176, 230, 18, '#e8c98a')}${kruh(1214, 230, 13, '#d0714a')}${kruh(1244, 230, 10, '#a59c94')}${text(980, 392, 'všechno ostatní dohromady', MODRA, 'middle', vel(44, TUK))}${text(980, 456, 'Velikosti nejsou ve správném poměru.', SVE, 'middle', vel(30))}`}`));
}

// ---------- 3 jak se smíš podívat ----------
const oko = (x, y, v = 1) => `<g transform="translate(${x} ${y}) scale(${v})">${tvar('M-74 0Q0 -62 74 0Q0 62 -74 0Z', '#fff', INK, 6)}${kruh(0, 0, 29, '#4a86c5', INK, 5)}${kruh(0, 0, 13, INK)}${kruh(-9, -10, 6, '#fff')}</g>`;
const bryle = (x, y, b, ram) => `<g transform="translate(${x} ${y})">${cara('M-112 -14L-92 -8M112 -14L92 -8M-14 -6Q0 -16 14 -6', ram, 9)}${tvar('M-94 -24H-12V6A41 34 0 0 1 -94 6Z', b, ram, 8)}${tvar('M94 -24H12V6A41 34 0 0 0 94 6Z', b, ram, 8)}</g>`;
const dalekohled = (x, y, filtr) => `<g transform="translate(${x} ${y})">${cara('M0 34L-44 116M0 34L44 116M0 34V108', '#5d6873', 9)}<g transform="rotate(-24)">${tvar('M-104 -18H46V18H-104Z', '#dfe5ec', INK, 6)}${tvar('M46 -28H92V28H46Z', '#b9c4d0', INK, 6)}${tvar('M-132 -11H-104V11H-132Z', '#5d6873', INK, 5)}${filtr ? `<rect x="92" y="-34" width="16" height="68" rx="4" fill="#23304a" stroke="${INK}" stroke-width="5"/>` : ''}</g></g>`;
const papir = (x, y) => `<g transform="translate(${x} ${y + 22}) scale(-1 1)">${tvar('M-112 -66L-64 -84V44L-112 62Z', '#c9a36a', INK, 5)}${kruh(-88, -10, 6, '#fff')}${cara('M-84 -10L62 -8M-84 -10L62 22', ZLUTA, 4)}${tvar('M52 -52L120 -78V72L52 98Z', '#fff', INK, 5)}<ellipse cx="80" cy="8" rx="13" ry="18" fill="#ffc93c"/></g>`;
const ZPUSOBY = [['jen okem', (x, y) => oko(x, y, 1.25), 0], ['sluneční brýle', (x, y) => bryle(x, y, '#5d4a3a', '#23304a'), 0], ['dalekohled', (x, y) => dalekohled(x, y - 30, false), 0], ['brýle na zatmění', (x, y) => bryle(x, y, '#1a1d24', '#d9a13a'), 1], ['obraz na papíře', papir, 1], ['s\u00a0filtrem vpředu', (x, y) => dalekohled(x, y - 30, true), 1]];
export function bezpecne(n) {
  return svg(1120, 905, n > 1 ? 'Pouhým okem, slunečními brýlemi ani dalekohledem ne, brýlemi na zatmění, na papíře a přes filtr ano' : 'Šest způsobů, jak se dívat na Slunce', orez('sl-be', 1120, 905, `${platno(1120, 905, '#dbe6f2')}${ZPUSOBY.map(([jm, kresba, ano], i) => { const x = 20 + (i % 3) * 364, y = 20 + Math.floor(i / 3) * 440, videt = n > ano, b = ano ? '#1e7a3c' : '#c23b2a';
    return `<rect x="${x + 6}" y="${y}" width="340" height="425" rx="16" fill="#fff" stroke="${videt ? b : '#b9c4d0'}" stroke-width="${videt ? 10 : 4}"/>${slunko(x + 306, y + 46, 27)}${kresba(x + 170, y + 170)}${text(x + 176, y + 326, jm, INK, 'middle', vel(36, TUK))}${videt ? `${kruh(x + 52, y + 50, 33, b)}${cara(ano ? `M${x + 36} ${y + 51}l12 13l21 -27` : `M${x + 39} ${y + 37}l26 26m0 -26l-26 26`, '#fff', 9)}${text(x + 176, y + 390, ano ? 'ano' : 'nikdy', b, 'middle', vel(44, TUK))}` : ''}`; }).join('')}`));
}

// ---------- 4 obrázek Slunce za dírkou ----------
export function dirka(m) {
  const X = 400, Y = 250, dal = X + m * 205, r = (62 * (dal - X)) / (X - 96), d = obrazek(m), MM = 10, px = 220, py = 744; // podobné trojúhelníky: obrázek je ke Slunci jako jejich vzdálenosti od dírky
  return svg(1120, 905, `Papír ve vzdálenosti ${cislo(m, 1)} metru, obrázek Slunce měří ${cislo(d, 0)} milimetrů`, orez('sl-di', 1120, 905, `${platno(1120, 905, '#24324d')}<rect y="520" width="1120" height="385" fill="#f7f4ec"/>
    ${tvar(`M96 ${Y - 62}L${X} ${Y}L96 ${Y + 62}Z`, 'rgb(255 210 63 / .28)')}${tvar(`M${X} ${Y}L${f1(dal)} ${f1(Y - r)}V${f1(Y + r)}Z`, 'rgb(255 210 63 / .5)')}${cara(`M96 ${Y - 62}L${f1(dal)} ${f1(Y + r)}M96 ${Y + 62}L${f1(dal)} ${f1(Y - r)}`, ZLUTA, 4)}${zar(96, Y, 62, 110)}${slunko(96, Y, 62)}
    ${cara(`M${X} 96V${Y - 8}M${X} ${Y + 8}V404`, '#c9a36a', 16)}${cara(`M${f1(dal)} 104V396`, '#fff', 12)}${cara(`M${f1(dal - 5)} ${f1(Y - r)}V${f1(Y + r)}`, '#ffb52e', 12)}
    ${text(96, 408, 'Slunce', ZLUTA, 'middle', vel(36, TUK))}${text(X, 66, 'karton s\u00a0dírkou', '#fff', 'middle', vel(36, TUK))}${text(Math.min(dal, 1010), 66 + (dal < 640 ? 0 : 20), dal < 640 ? '' : 'papír', '#fff', 'middle', vel(36, TUK))}${dal < 640 ? text(dal + 26, 160, 'papír', '#fff', 'start', vel(36, TUK)) : ''}
    ${cara(`M${X} 440V496M${f1(dal)} 440V496`, SVE, 4)}${sipka((X + dal) / 2, 474, X + 8, 474, SVE, 5)}${sipka((X + dal) / 2, 474, dal - 8, 474, SVE, 5)}${text((X + dal) / 2, 456, `${cislo(m, 1)}${NB}m`, '#fff', 'middle', obrys(38))}
    ${text(40, 580, 'obrázek na papíře, zvětšený', INK, 'start', vel(36, TUK))}${slunko(px, py, (d * MM) / 2, '#ffe9a0', '#ffc13c')}
    <g transform="translate(560 660)"><rect width="400" height="112" rx="8" fill="#ffe08a" stroke="${INK}" stroke-width="4"/>${rada(31, (i) => cara(`M${50 + i * MM} 0v${i % 10 ? (i % 5 ? 22 : 34) : 48}`, INK, 3))}${[0, 10, 20, 30].map((i) => text(50 + i * MM, 92, i, INK, 'middle', vel(34, TUK))).join('')}${cara(`M50 -20H${f1(50 + d * MM)}`, '#d2691e', 14)}</g>${text(600, 850, `${cislo(d, 0)}${NB}mm`, '#b4501a', 'start', vel(64, TUK))}`));
}

// ---------- 5 Slunce jako fotbalový míč ----------
const JAKO = { merkur: 'menší než zrnko pepře', venuse: 'zrnko pepře', zeme: 'zrnko pepře', mars: 'zrnko máku', jupiter: 'velká skleněnka', saturn: 'skleněnka', uran: 'hrášek', neptun: 'hrášek' }, BARVY = { merkur: '#a59c94', venuse: '#e8c98a', zeme: '#4a90e0', mars: '#d0714a', jupiter: '#d8b48c', saturn: '#e3cfa0', uran: '#a9dfe2', neptun: '#5a8fd6' };
const mic = (x, y, r) => `${slunko(x, y, r, '#ffd75a', '#f5a623')}${tvar(`M${rada(5, (i) => { const [a, b] = na(r * 0.34, ((i * 72 - 90) * Math.PI) / 180); return `${i ? 'L' : ''}${f1(x + a)} ${f1(y + b)}`; })}Z`, '#8a4b12')}${rada(5, (i) => { const u = ((i * 72 - 90) * Math.PI) / 180, [a, b] = na(r * 0.34, u), [c, d] = na(r * 0.74, u), [e, f] = na(r * 0.99, u - 0.33), [g, h] = na(r * 0.99, u + 0.33); return cara(`M${f1(x + a)} ${f1(y + b)}L${f1(x + c)} ${f1(y + d)}L${f1(x + e)} ${f1(y + f)}M${f1(x + c)} ${f1(y + d)}L${f1(x + g)} ${f1(y + h)}`, '#8a4b12', Math.max(2, r * 0.035)); })}`;
export const metru = (t) => doMice(t.au * KM_AU), dosel = (x) => TELESA.filter((t) => x >= metru(t) - 0.35).at(-1);
export function micek(x) {
  const M = Math.max(30, x * 1.16), X0 = 96, p = (m) => X0 + (m / M) * 960, t = dosel(x), r = t ? (150 * t.km) / PRUMER.slunce : 0, kde = p(x), mm = t && doMice(t.km) * 1000;
  return svg(1120, 905, t ? `Ušel jsi ${Math.round(x)} metrů a jsi u planety ${t.n}` : 'Fotbalový míč místo Slunce, planety jsou dál', orez('sl-mi', 1120, 905, `${platno(1120, 905, '#cfe3f2')}<rect y="742" width="1120" height="163" fill="#8fb571"/>
    <rect x="24" y="24" width="1072" height="392" rx="16" fill="${TMA}"/>${mic(210, 214, 150)}${text(400, 82, 'Slunce', ZLUTA, 'start', vel(40, TUK))}${text(400, 128, 'fotbalový míč, 22\u00a0cm', '#fff', 'start', vel(34))}
    ${t ? `${kruh(720, 252, Math.max(r, 1.1), r < 2 ? '#ffd9b0' : BARVY[t.id])}${kruh(720, 252, Math.max(34, r + 22), 'none', '#fff', 4)}${text(786, 236, t.n, '#fff', 'start', vel(44, TUK))}${text(786, 284, `${mm < 1 ? cislo(mm, 1) : Math.round(mm)}${NB}mm`, ZLUTA, 'start', vel(40, TUK))}${text(720, 366, JAKO[t.id], SVE, 'middle', vel(36))}` : text(740, 264, 'Jdi a hledej planety.', SVE, 'middle', vel(40))}
    ${cara(`M${X0} 742H1096`, '#5d7f45', 6)}${TELESA.map((q) => { const a = p(metru(q)); return a > 1060 ? '' : `${cara(`M${f1(a)} 742V${q === t ? 560 : 668}`, q === t ? '#c23b2a' : '#7a8797', q === t ? 8 : 5)}${q === t ? tvar(`M${f1(a)} 560h${a > 940 ? -150 : 150}v52h${a > 940 ? 150 : -150}Z`, '#c23b2a') + text(a + (a > 940 ? -75 : 75), 598, q.n, '#fff', 'middle', vel(34, TUK)) : kruh(a, 664, 9, BARVY[q.id], INK, 2)}`; }).join('')}
    ${mic(X0, 712, 30)}<g transform="translate(${f1(Math.max(kde - 40, X0 + 56))} 742)">${cara('M0 -52L-15 0M0 -52L15 0M0 -96V-52M0 -88L-20 -64M0 -88L20 -64', INK, 9)}${kruh(0, -116, 17, '#f2c9a0', INK, 5)}</g>
    ${text(1084, 852, `ušel jsi ${Math.round(x)}${NB}m`, '#1c3a12', 'end', vel(56, TUK))}`));
}

// ---------- 7 jaderná fúze ----------
const UBYLO = 0.007, PROTONY = [[-1, -0.62], [1, -0.62], [-1, 0.62], [1, 0.62]];
export function fuze(p) {
  const X = 560, Y = 330, a = jem(usek(p, 0, 0.5)), po = usek(p, 0.5, 1), rr = 54, jadro = [[36, -32, 0], [-36, 32, 0], [-34, -30, 1], [34, 30, 1]];
  return svg(1120, 905, p < 0.5 ? 'Čtyři jádra vodíku letí k sobě' : 'Vzniklo jedno jádro helia a světlo', orez('sl-fu', 1120, 905, `<defs><radialGradient id="sl-fub"><stop offset="0" stop-color="#7a3a10"/><stop offset="1" stop-color="#2a1208"/></radialGradient></defs>${platno(1120, 905, 'url(#sl-fub)')}<rect y="690" width="1120" height="215" fill="${TMA}"/>
    ${po > 0 && po < 1 ? kruh(X, Y, 90 + po * 360, `rgb(255 240 170 / ${f1(0.8 * (1 - po))})`) : ''}
    ${po > 0 ? rada(8, (i) => { const u = (i * 45 + 22) * (Math.PI / 180), [c, d] = na(150 + po * 30, u), [e, f] = na(170 + po * 210, u); return Math.abs(f) > 300 ? '' : sipka(X + c, Y + d, X + e, Y + f, ZLUTA, 8, 1.4); }) + (jadro.map(([x, y, z]) => kulka(X + x, Y + y, rr, z ? 'var(--kladny)' : '#97a3af', z ? '+' : '')).join('')) : PROTONY.map(([x, y]) => kulka(X + x * (360 - 318 * a), Y + y * (360 - 318 * a), rr, 'var(--kladny)', '+')).join('')}
    ${text(X, 640, po > 0 ? '1 jádro helia + světlo a\u00a0teplo' : '4 jádra vodíku', '#fff', 'middle', obrys(46))}
    ${text(40, 750, 'hmotnost', SVE, 'start', vel(34, TUK))}<rect x="40" y="778" width="1040" height="76" rx="8" fill="${po > 0 ? MODRA : CERV}"/>${po > 0 ? `<rect x="${f1(1080 - 1040 * UBYLO)}" y="770" width="${f1(1040 * UBYLO)}" height="92" fill="${ZLUTA}"/>` : ''}${text(60, 830, po > 0 ? 'helium' : 'vodík', INK, 'start', vel(40, TUK))}${po > 0 ? text(1080, 750, 'kousek zmizel: je z\u00a0něj světlo', ZLUTA, 'end', vel(36, TUK)) : ''}`));
}

// ---------- 8 cesta energie ven: 0 až 1 uvnitř, 1 až 2 letí k Zemi ----------
const SMER = Math.atan2(CESTA.at(-1)[1], CESTA.at(-1)[0]), BODY = CESTA.map(([x, y]) => [x * Math.cos(-SMER) - y * Math.sin(-SMER), x * Math.sin(-SMER) + y * Math.cos(-SMER)]);
export const letCesty = (p) => Math.round((LET * Math.min(1, p)) / 1000) * 1000;
export function cesta(p) {
  const X = 400, Y = 440, R = 370, n = Math.max(1, Math.round(usek(p, 0, 0.88) * (BODY.length - 1))), b = BODY.slice(0, n + 1).map(([x, y]) => [X + x * R, Y + y * R]), k = usek(p, 0.88, 1), kon = b.at(-1); let d = `M${b.map((q) => `${f1(q[0])} ${f1(q[1])}`).join('L')}`, ted = kon;
  if (k > 0) { const m = 24, od = BODY.at(-1)[0], c = Array.from({ length: Math.round(m * k) }, (_, i) => [X + (od + ((1 - od) * (i + 1)) / m) * R, Y + (BODY.at(-1)[1] * R) + 16 * Math.sin((i + 1) * 0.9)]); if (c.length) { d += `L${c.map((q) => `${f1(q[0])} ${f1(q[1])}`).join('L')}`; ted = c.at(-1); } }
  const v = usek(p, 1, 2), cil = 1012, zac = X + R + 6;
  return svg(1120, 905, p <= 1 ? `Energie bloudí Sluncem ${cislo(letCesty(p))} let` : 'Světlo letí ze Slunce k Zemi', orez('sl-ce', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 40, [[0, 40, 1120, 880]])}${zar(X, Y, R, R + 60)}${kruh(X, Y, R, '#f0921f')}${kruh(X, Y, R * 0.7, '#d9541c')}${kruh(X, Y, R * 0.25, '#ffeaa0')}
    ${cara(d, INK, 5)}${p <= 1 ? `${kruh(ted[0], ted[1], 13, ZLUTA, INK, 3)}` : `${cara(`M${zac} ${Y}H${f1(zac + (cil - 52 - zac) * v)}`, ZLUTA, 9)}${kruh(zac + (cil - 52 - zac) * v, Y, 13, ZLUTA)}`}${zemekoule(cil, Y, 42)}
    ${text(X, Y - R * 0.76, 'tady plyn bublá', INK, 'middle', vel(34, TUK))}${text(X, Y - R * 0.48, 'tady světlo naráží', '#fff', 'middle', obrys(34))}${text(X, Y + R * 0.25 + 44, 'jádro', '#fff', 'middle', obrys(34))}${text(cil, Y + 92, 'Země', '#fff', 'middle', vel(36, TUK))}${text(1090, 70, 'Vzdálenost k\u00a0Zemi je zkrácená.', SVE, 'end', vel(30))}
    ${p > 1.98 ? text(cil + 60, Y - 78, '8\u00a0min 20\u00a0s', ZLUTA, 'end', vel(38, TUK)) : ''}`));
}

// ---------- 10 bublání pod povrchem ----------
const CESKO = 490, ZRNO = 1500; // km
export function bublani(min) {
  const Y = 392, H = 420, W = 360, u0 = min / 10;
  const bunka = (i) => { const c = 20 + W * i + W / 2, o = []; for (const s of [-1, 1]) for (let j = 0; j < 11; j++) { const u = (((j / 11 + u0 + i * 0.13) % 1) + 1) % 1, a = 2 * Math.PI * u, x = c + s * (82 - 66 * Math.cos(a)), y = Y + H / 2 + 24 - (H / 2 - 56) * Math.sin(a); const teplo = Math.cos(a) * 0.5 + 0.5; o.push(kruh(x, y, 21, smes('#a8320f', '#fff0a8', teplo), 'rgb(60 20 0 / .35)', 3)); } return o.join('') + sipka(c, Y + H - 40, c, Y + 74, '#fff', 9, 1.6) + rada(3, (k) => sipka(c - 60 + k * 60, Y - 12, c - 60 + k * 60, Y - 70, ZLUTA, 6, 1.1)); };
  const okraj = (i) => (i ? sipka(20 + W * i, Y + 90, 20 + W * i, Y + H - 40, '#5a1a08', 9, 1.6) : '');
  return svg(1120, 905, 'Řez pod povrchem: horký plyn stoupá uprostřed, vychladlý klesá na okrajích', orez('sl-bu', 1120, 905, `${platno(1120, 905)}<defs><linearGradient id="sl-bub" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6a02c"/><stop offset="1" stop-color="#d9581a"/></linearGradient></defs>
    <rect width="1120" height="248" fill="#8a3208"/>${rada(33, (i) => { const x = (i % 11) * 106 + (Math.floor(i / 11) % 2 ? 53 : 0) - 4, y = 36 + Math.floor(i / 11) * 88, s = (i * 37) % 7; return `<path d="M${x - 44} ${y - 8 + s}Q${x - 38} ${y - 40} ${x - 4 + s} ${y - 38}T${x + 44} ${y - 6 - s}T${x + 6} ${y + 38}T${x - 44} ${y - 8 + s}Z" fill="${['#ffd05a', '#ffdf86', '#ffc845'][i % 3]}"/>`; })}${text(30, 48, 'shora', INK, 'start', `style="font-size:36px" ${TUK} paint-order="stroke" stroke="#ffd05a" stroke-width="12"`)}
    <path d="M0 ${Y}${rada(3, (i) => `L${20 + W * i} ${Y + 14}Q${20 + W * i + W / 2} ${Y - 26} ${20 + W * (i + 1)} ${Y + 14}`)}L1120 ${Y}V905H0Z" fill="url(#sl-bub)"/>${rada(3, bunka)}${rada(3, okraj)}
    ${text(30, 298, 'z\u00a0boku, zvětšené', '#fff', 'start', vel(36, TUK))}<rect y="846" width="1120" height="59" fill="${TMA}"/>${cara(`M200 876H${f1(200 + (W * CESKO) / ZRNO)}`, '#fff', 12)}${text(34, 888, 'Česko', '#fff', 'start', vel(36, TUK))}${cara(`M680 876H${680 + W}`, ZLUTA, 12)}${text(656, 888, 'jedno zrnko', ZLUTA, 'end', vel(36, TUK))}`));
}

// ---------- 11 je skvrna opravdu černá ----------
export function skvrna(z) {
  const X = 540, Y = 430, nahoda = (i) => ((i * 7919) % 97) / 97, polost = smes('#c9701a', '#ffb066', z), stin = smes('#2a0f06', '#ff7a2e', z), vl = rada(96, (i) => { const u = (i / 96) * 2 * Math.PI, a = 128 + 16 * nahoda(i), b = 226 + 34 * nahoda(i + 31), [x1, y1] = na(a, u), [x2, y2] = na(b, u + 0.05); return `M${f1(X + x1 * 1.18)} ${f1(Y + y1)}L${f1(X + x2 * 1.18)} ${f1(Y + y2)}`; });
  const okoli = smes('#ffc647', '#07080c', z), dira = Array.from({ length: 24 }, (_, i) => { const [x, y] = na(134 + 26 * nahoda(i * 5 + 3), (i / 24) * 2 * Math.PI); return [X + x * 1.2, Y + y]; }), obrysDiry = dira.map(([a, b], i) => { const [c, d] = dira[(i + 1) % 24]; return `${i ? '' : `M${f1((a + dira[23][0]) / 2)} ${f1((b + dira[23][1]) / 2)}`}Q${f1(a)} ${f1(b)} ${f1((a + c) / 2)} ${f1((b + d) / 2)}`; }).join('');
  return svg(1120, 905, z < 0.3 ? 'Skvrna vedle zářícího povrchu vypadá černá' : z > 0.8 ? 'Skvrna sama, bez okolí, svítí oranžově' : 'Okolí skvrny se stmívá', orez('sl-sk', 1120, 905, `${platno(1120, 905, okoli)}${z < 0.98 ? rada(170, (i) => { const x = (i * 211 + (i % 13) * 37) % 1120, y = (i * 137 + (i % 7) * 53) % 905; return Math.hypot((x - X) / 1.18, y - Y) < 285 || (Math.abs(x - 970) < 100 && Math.abs(y - 840) < 58) ? '' : `<ellipse cx="${x}" cy="${y}" rx="${26 + (i % 5) * 4}" ry="${20 + (i % 4) * 4}" fill="${smes(i % 2 ? '#ffd673' : '#ffbe35', '#07080c', z)}"/>`; }) : ''}
    ${z > 0.02 ? zar(X, Y, 150, 420, '255 120 40', 0.45 * z) : ''}<ellipse cx="${X}" cy="${Y}" rx="300" ry="254" fill="${polost}" fill-opacity="${f1(1 - 0.55 * z)}"/>${cara(vl, smes('#7a3a0c', '#ffd0a0', z), 7, `opacity="${f1(0.8 - 0.35 * z)}"`)}<path d="${obrysDiry}Z" fill="${stin}" stroke="${stin}" stroke-width="26" stroke-linejoin="round"/>
    ${zemekoule(970, 760, 46)}${text(970, 852, 'Země', z > 0.45 ? '#fff' : INK, 'middle', vel(36, TUK))}${text(X, Y + 14, z < 0.3 ? 'skvrna' : z > 0.8 ? 'taky svítí!' : '', '#fff', 'middle', obrys(46))}`));
}
export const PETKRAT = Math.round(1 / svit);

// ---------- 12 stejné Slunce běžným a ultrafialovým světlem ----------
export function dvoje(u) {
  return svg(1120, 905, u < 0.5 ? 'Slunce v běžném světle, skvrna je tmavá' : 'Slunce v ultrafialovém světle, kolem skvrny září', orez('sl-dv', 1120, 905, `${platno(1120, 905, '#000')}<g transform="translate(560 452)"><image href="data/viditelne.webp" x="-540" y="-540" width="1080" height="1080"/><image href="data/uv.webp" x="-540" y="-540" width="1080" height="1080" opacity="${f1(u)}"/></g>
    ${u < 0.06 || u > 0.94 ? kruh(u > 0.5 ? 696 : 568, u > 0.5 ? 612 : 586, u > 0.5 ? 136 : 88, 'none', '#fff', 5) : ''}<rect y="833" width="1120" height="72" fill="rgb(0 0 0 / .72)"/>${text(560, 882, u < 0.5 ? 'běžné světlo, 23.\u00a0října 2014' : 'ultrafialové světlo, 24.\u00a0října 2014', '#fff', 'middle', vel(38, TUK))}`));
}

// ---------- 13 jedenáctiletý cyklus ----------
const MISTA = Array.from({ length: 34 }, (_, i) => { const s = i % 2 ? 1 : -1, sir = ((8 + ((i * i * 7 + i * 5) % 26)) * s * Math.PI) / 180, del = ((((i * 47 + i * i * 3) % 130) - 65) * Math.PI) / 180; return [Math.sin(del) * Math.cos(sir), -Math.sin(sir), 0.5 + ((i * 29) % 10) / 14, Math.cos(del)]; });
export function cyklus(rok) {
  const r = Math.round(rok), v = skvrn(r), n = Math.round(v / 8), X = 74, B = 12.9, Y = 812, K = 1.02, x = (q) => X + (q - OD_ROKU) * B;
  return svg(1120, 905, `Rok ${r}, číslo skvrn ${Math.round(v)}`, orez('sl-cy', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 30, [[300, 0, 1120, 905], [0, 420, 1120, 905]])}${zar(560, 232, 190, 250)}${slunko(560, 232, 195)}${MISTA.slice(0, n).map(([a, b, c, k]) => `<ellipse cx="${f1(560 + a * 178)}" cy="${f1(232 + b * 178)}" rx="${f1(11 * c * Math.max(0.4, k))}" ry="${f1(10 * c)}" fill="#4a1c08" stroke="#b8621a" stroke-width="4"/>`).join('')}
    ${text(1084, 84, r, '#fff', 'end', vel(64, TUK))}
    ${cara(`M${X - 6} ${Y + 4}H1078`, '#7a8797', 4)}${SKVRNY.map((q, i) => `<rect x="${f1(x(OD_ROKU + i))}" y="${f1(Y - q * K)}" width="${B - 2.6}" height="${f1(q * K)}" fill="${OD_ROKU + i === r ? ZLUTA : '#d97a1f'}"/>`).join('')}${[1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020].map((q) => `${cara(`M${f1(x(q) + B / 2)} ${Y + 4}v12`, '#7a8797', 4)}${text(x(q) + B / 2, Y + 54, q, SVE, 'middle', vel(32))}`).join('')}
    ${text(30, 494, 'průměr za rok', SVE, 'start', vel(32))}${tvar(`M${f1(x(r) + B / 2)} ${f1(Y - v * K - 8)}l-15 -24h30Z`, '#fff')}`));
}

// ---------- 15 výron a Země ve stejném měřítku ----------
const delky = VYRON.slice(1).map((b, i) => Math.hypot(b[0] - VYRON[i][0], b[1] - VYRON[i][1])), naVyronu = (d) => { let i = 0; while (i < delky.length - 1 && d > delky[i]) d -= delky[i++]; const t = d / delky[i], [a, b] = [VYRON[i], VYRON[i + 1]]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
export const NEJVIC = Math.floor(delky.reduce((a, b) => a + b) / ZEME_BODU);
export function vyron(n) {
  const R = ZEME_BODU / 2, p = Array.from({ length: n }, (_, i) => naVyronu((i + 0.5) * ZEME_BODU));
  return svg(1120, 896, n ? `Vedle výronu leží ${n} Zemí` : 'Výron plynu ze Slunce 31. srpna 2012', orez('sl-vy', 1120, 896, `<image href="data/oblouk.webp" width="1120" height="896"/>${n > 1 ? p.map(([x, y]) => kruh(x, y - 34, R, '#4aa3ff', '#fff', 1.6)).join('') : ''}<rect y="822" width="1120" height="74" fill="rgb(0 0 0 / .68)"/>${n === 1 ? `${kruh(150, 742, R, '#4aa3ff', '#fff', 1.6)}${kruh(150, 742, 30, 'none', '#fff', 5)}${text(196, 755, 'Země', '#fff', 'start', obrys(42))}` : ''}
    ${text(560, 872, n > 1 ? `${n}${NB}Zemí vedle sebe` : n ? 'takhle velká by tu byla Země' : 'Slunce 31.\u00a0srpna 2012', '#fff', 'middle', vel(40, TUK))}`));
}

// ---------- 16 zatmění odkryje korónu ----------
export function korona(p) {
  const X = 560, Y = 440, R = 240, RM = 247, x = X + (1 - p) * 590, d = x - X, plne = p >= 0.999, k = d >= R + RM ? 0 : (2 * Math.acos(Math.min(1, d / (R + RM)))) / Math.PI, tma = plne ? 1 : 0.55 * k * k;
  return svg(1120, 905, plne ? 'Měsíc zakryl celé Slunce a kolem něj září koróna' : 'Měsíc se přesouvá přes Slunce', orez('sl-ko', 1120, 905, `${platno(1120, 905, smes('#79b4e6', '#121826', tma))}${plne
    ? `<image href="data/zatmeni.webp" x="0" y="${Y - 560}" width="1120" height="1120"/>${text(560, 84, 'koróna', '#fff', 'middle', obrys(46))}`
    : `${zar(X, Y, R, 460, '255 250 220', 0.9 * (1 - 0.7 * k))}${kruh(X, Y, R, '#fffbe6')}<circle cx="${f1(x)}" cy="${Y}" r="${RM}" fill="${smes('#79b4e6', '#0f141f', Math.max(tma, 0.12) + (1 - tma) * 0.45 * k)}" stroke="#e8f1fb" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 13"/>${text(X, Y + 340, 'Slunce', tma > 0.3 ? '#fff' : INK, 'middle', vel(42, TUK))}${p < 0.45 ? text(Math.min(x, 1010), Y + 14, 'Měsíc', '#fff', 'middle', obrys(42)) : ''}`}`));
}

// ---------- 17 závod k Zemi ----------
export const cas = (h) => { const d = Math.floor(h / 24), z = Math.round(h % 24); return h < 0.05 ? 'start' : d ? `${d}${NB}${d === 1 ? 'den' : d < 5 ? 'dny' : 'dní'}${z ? ` ${z}${NB}h` : ''}` : `${z}${NB}h`; };
export function zavod(h) {
  const X0 = 196, X1 = 880, B = { svetlo: ZLUTA, vyron: CERV, vitr: MODRA }, Y = { svetlo: 250, vyron: 430, vitr: 610 }, KDY = { svetlo: '8\u00a0min 20\u00a0s', vyron: 'asi 18\u00a0h', vitr: 'asi 4\u00a0dny' }, zare = h >= ZAVOD[1].hodin;
  return svg(1120, 905, `Po ${cas(h)}: ${ZAVOD.filter((z) => h >= z.hodin).map((z) => z.n).join(', ') || 'nic ještě nedoletělo'}`, orez('sl-za', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 34, [[150, 60, 1120, 890]])}${zar(-40, 430, 190, 230)}${slunko(-40, 430, 200)}
    ${ZAVOD.map((z) => { const y = Y[z.id], x = X0 + (X1 - X0) * Math.min(1, h / z.hodin), tam = h >= z.hodin; return `${cara(`M${X0} ${y}H${X1}`, '#33435e', 8)}${h > 0 ? cara(`M${X0} ${y}H${f1(x)}`, B[z.id], 12) : ''}${z.id === 'svetlo' ? kruh(x, y, 14, ZLUTA) : rada(7, (i) => { const q = x - 12 - (i % 4) * 17; return q < X0 ? '' : kruh(q, y - 20 + ((i * 17) % 40), 8, B[z.id]); })}${text(X0, y - 42, z.n, B[z.id], 'start', vel(38, TUK))}${tam ? text(X1 - 14, y - 42, KDY[z.id], '#fff', 'end', vel(38, TUK)) : ''}`; }).join('')}
    ${rada(3, (i) => cara(`M${1050 - i * 6} ${430 - 96 - i * 46}C${936 - i * 14} ${430 - 96 - i * 46} ${936 - i * 14} ${430 + 96 + i * 46} ${1050 - i * 6} ${430 + 96 + i * 46}`, '#6f86ad', 4, 'stroke-dasharray="2 12"'))}${zemekoule(1032, 430, 62)}${zare ? `<ellipse cx="1026" cy="374" rx="30" ry="9" fill="none" stroke="#5cf08a" stroke-width="8"/><ellipse cx="1038" cy="486" rx="30" ry="9" fill="none" stroke="#5cf08a" stroke-width="8"/>` : ''}
    ${text(1100, 690, 'magnetický štít', '#a9bbdb', 'end', vel(30))}${zare ? text(1100, 128, 'polární záře', '#5cf08a', 'end', vel(38, TUK)) : ''}${text(560, 800, cas(h), '#fff', 'middle', vel(84, TUK))}${text(560, 858, 'od výbuchu na Slunci', SVE, 'middle', vel(36))}`));
}

// ---------- 18 barva Slunce ----------
export function barva(v) {
  const ven = v === null, n = ven ? 0 : usek(v, 0, 25), b = `rgb(${barvaSlunce(v).join(' ')})`, y = ven ? 330 : 690 - (v / 60) * 520, h = smes('#1b2a55', '#3f8fdc', n), d = smes('#f08a3c', '#cfe6f7', n);
  return svg(1120, 905, ven ? 'Slunce z kosmu je bílé' : `Slunce ${Math.round(v)} stupňů nad obzorem`, orez('sl-ba', 1120, 905, `${ven ? `${platno(1120, 905, '#05070d')}${hvezdy(1120, 905, 60, [[340, 100, 780, 560], [0, 640, 1120, 905]])}<circle cx="560" cy="2000" r="1240" fill="#2f6fb8"/><circle cx="560" cy="2006" r="1226" fill="#7fb0dc"/><circle cx="560" cy="2030" r="1220" fill="#2b5f9e"/>` : `<defs><linearGradient id="sl-bao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${h}"/><stop offset="1" stop-color="${d}"/></linearGradient></defs><rect width="1120" height="905" fill="url(#sl-bao)"/>`}
    ${zar(560, y, 92, 260, barvaSlunce(v).join(' '), ven ? 0.5 : 0.6)}${kruh(560, y, 96, b)}${ven ? '' : `${tvar('M0 736L150 690L300 730L470 676L640 728L820 684L980 726L1120 694V905H0Z', smes('#1d2b2a', '#5d8a4c', n))}${tvar('M150 770v-52l36 -30l36 30v52Z', smes('#121b1b', '#8a5a3a', n))}`}
    ${text(560, 862, ven ? 'nad vzduchem' : v < 6 ? 'těsně nad obzorem' : v < 40 ? 'ráno nebo odpoledne' : 'v\u00a0létě v\u00a0poledne', '#fff', 'middle', obrys(42))}`));
}
export const kolikVzduchu = (v) => (v === null ? 'žádná' : `${cislo(vzduchu(v), vzduchu(v) < 9.95 ? 1 : 0)}krát delší`);

// ---------- 19 život Slunce, všechno ve stejném měřítku ----------
export function zivot(t) {
  const X = 560, Y = 440, K = 1.56, r = polomer(t), obrT = usek(Math.log(r), 0, Math.log(256)), po = t >= OBR + 0.1, slupka = usek(t, OBR, KONEC), PB = ['#a59c94', '#e8c98a', '#4a90e0'];
  return svg(1120, 905, po ? 'Ze Slunce zbyl malý bílý trpaslík' : `Za ${cislo(t, 1)} miliardy let je Slunce ${cislo(r, r < 9.95 ? 1 : 0)}krát širší než dnes`, orez('sl-zi', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 50, [[140, 20, 980, 860], [0, 0, 400, 150], [700, 0, 1120, 150]])}
    ${t > OBR ? `<circle cx="${X}" cy="${Y}" r="${f1(290 + slupka * 100)}" fill="none" stroke="#6fd0c8" stroke-width="${f1(60 + slupka * 20)}" opacity="${f1(0.45 - slupka * 0.2)}"/>` : ''}
    ${po ? `${zar(X, Y, 5, 46, '220 235 255', 0.9)}${kruh(X, Y, 5, '#fff')}` : `${r > 3 ? zar(X, Y, r * K, r * K * 1.12, '255 120 60', 0.6) : ''}${slunko(X, Y, Math.max(3.4, r * K), smes('#ffe27a', '#ff8a4a', obrT), smes('#ffc93c', '#c93a1a', obrT))}`}
    ${DRAHY.map((d) => kruh(X, Y, d.r * K, 'none', !po && d.r < r ? 'rgb(255 255 255 / .5)' : '#4c5d7a', 3)).join('')}${!po && r > DRAHY[2].r ? text(X, Y - DRAHY[2].r * K + 46, 'dráha Země', '#fff', 'middle', obrys(34)) : ''}
    ${DRAHY.map((d, i) => { const [a, b] = na(d.r * K, [2.6, 0.5, -2.3][i]), pryc = d.r < r || t > OBR; return pryc ? '' : `${i === 2 ? zemekoule(X + a, Y + b, 17) : kruh(X + a, Y + b, [8, 14][i], PB[i])}${text(X + a + (i === 1 ? 24 : -26), Y + b + 12, d.n, '#fff', i === 1 ? 'start' : 'end', obrys(34))}`; }).join('')}
    ${text(36, 72, t < 0.05 ? 'dnes' : `za ${cislo(t, 1)}${NB}miliardy let`, '#fff', 'start', obrys(44))}${text(1084, 72, po ? 'bílý trpaslík' : t <= 5 ? 'žlutý trpaslík' : t < 7 ? 'pomalu roste' : 'červený obr', po ? '#dfeaff' : t < 7 ? ZLUTA : CERV, 'end', obrys(44))}${t < 5.5 || po ? `${sipka(X + 96, Y - 128, X + 14, Y - 18, '#fff', 5)}${text(X + 104, Y - 138, 'Slunce', '#fff', 'middle', obrys(36))}` : ''}`));
}

// ---------- 20 kdo Slunce zkoumal ----------
const sonda = (x, y, v = 1, u = 0) => `<g transform="translate(${x} ${y}) rotate(${u}) scale(${v})">${[-1, 1].map((s) => `${cara(`M${s * 24} 0H${s * 40}`, '#c9d3de', 6)}<rect x="${s > 0 ? 40 : -98}" y="-20" width="58" height="40" fill="#2f5fa8" stroke="#c9d3de" stroke-width="4"/>${cara(`M${s * 69} -20V20`, '#c9d3de', 3)}`).join('')}<rect x="-26" y="-30" width="52" height="60" rx="6" fill="#d8b34a" stroke="#6b5312" stroke-width="4"/>${kruh(0, 0, 11, '#23304a')}</g>`;
export const SONDY = {
  galileo: svg(420, 280, 'Stará kresba Slunce se skvrnami', orez('sl-sg', 420, 280, `${pozadi('#f1e6cc')}${kruh(210, 140, 108, '#fbf5e4', '#4a3826', 6)}${[[170, 110, 13], [192, 122, 8], [250, 164, 16], [276, 158, 8], [226, 186, 6], [150, 172, 7]].map(([x, y, r]) => kruh(x, y, r, '#4a3826')).join('')}`, 0)),
  soho: svg(420, 280, 'Sonda zakrývá Slunce kotoučem, aby viděla korónu', orez('sl-ss', 420, 280, `${pozadi('#1c2f5c')}${rada(16, (i) => { const u = (i / 16) * 2 * Math.PI, [a, b] = na(62, u), [c, d] = na(110 + (i % 3) * 22, u); return cara(`M${f1(170 + a)} ${f1(140 + b)}L${f1(170 + c)} ${f1(140 + d)}`, 'rgb(220 232 255 / .5)', 13); })}${kruh(170, 140, 64, '#0b1222')}${kruh(170, 140, 34, 'none', '#fff', 4)}${sonda(344, 70, 0.62, -20)}`, 0)),
  sdo: svg(420, 280, 'Snímek Slunce v ultrafialovém světle', orez('sl-sd', 420, 280, `${pozadi('#000')}${obr('uv', 210, 140, 172)}`, 0)),
  parker: svg(420, 280, 'Sonda s tepelným štítem těsně u Slunce', orez('sl-sp', 420, 280, `${pozadi()}${zar(-20, 140, 170, 270)}${slunko(-20, 140, 172)}<g transform="translate(306 140)">${tvar('M-34 -62h16v124h-16Z', '#f4f6f9', '#5d6873', 4)}${tvar('M-18 -34L34 -20V20L-18 34Z', '#d8b34a', '#6b5312', 4)}${tvar('M2 -28L30 -76L44 -68L20 -22ZM2 28L30 76L44 68L20 22Z', '#2f5fa8', '#c9d3de', 3)}</g>${cara('M166 70Q206 140 166 210', 'rgb(255 210 90 / .7)', 6, 'stroke-dasharray="3 13"')}`, 0)),
  orbiter: svg(420, 280, 'Sonda se dívá na pól Slunce', orez('sl-so', 420, 280, `${pozadi()}${slunko(230, 176, 92)}<ellipse cx="230" cy="252" rx="36" ry="13" fill="none" stroke="#fff" stroke-width="5"/>${cara('M118 246L196 252', ZLUTA, 5, 'stroke-dasharray="3 12"')}${sonda(80, 236, 0.62, 12)}${cara('M60 60Q230 -30 372 92', '#6f86ad', 4, 'stroke-dasharray="3 12"')}`, 0)),
  inouye: svg(420, 280, 'Bílá budova dalekohledu na vrcholu hory', orez('sl-si', 420, 280, `${pozadi('#6fb0e6')}${slunko(344, 62, 34)}${tvar('M0 280L120 206H300L420 280Z', '#7a4a34')}<g transform="translate(206 206)">${tvar('M-66 0V-70H66V0Z', '#f4f6f9', INK, 5)}${tvar('M-60 -70V-104L-24 -146H40L60 -112V-70Z', '#fff', INK, 5)}${tvar('M14 -146L52 -118L38 -94L-4 -124Z', '#23304a', INK, 4)}</g>`, 0)),
};

// ---------- 21 co nevíme ----------
const otaznik = (x, y, v = 90) => text(x, y, '?', '#fff', 'middle', `style="font-size:${v}px;font-weight:700" paint-order="stroke" stroke="${INK}" stroke-width="14" stroke-linejoin="round"`);
export const NEVIME = {
  korona: svg(420, 280, 'Koróna při zatmění a otazník', orez('sl-nk', 420, 280, `${pozadi('#14171d')}${obr('zatmeni', 210, 140, 228)}${otaznik(210, 172)}`, 0)),
  boure: svg(420, 280, 'Vedení elektřiny pod polární září a otazník', orez('sl-nb', 420, 280, `${pozadi('#0d1730')}${hvezdy(420, 280, 26, [[0, 90, 420, 280]])}${tvar('M0 120Q100 60 210 104T420 70V170Q310 140 210 176T0 190Z', 'rgb(92 240 138 / .45)')}${tvar('M0 236L420 250V280H0Z', '#060a14')}${[90, 330].map((x) => cara(`M${x - 26} 246L${x} 120L${x + 26} 246M${x - 40} 150H${x + 40}M${x - 14} 190H${x + 14}`, '#c9d3de', 6)).join('')}${cara('M0 168Q40 178 50 150M130 150Q210 196 290 150M370 150Q390 176 420 170', '#c9d3de', 3)}${otaznik(210, 172)}`, 0)),
  cyklus: svg(420, 280, 'Vlny skvrn za sebou a otazník', orez('sl-nc', 420, 280, `${pozadi()}${[[30, 90], [150, 150], [270, 70]].map(([x, h]) => tvar(`M${x} 236Q${x + 30} ${236 - h * 1.5} ${x + 62} ${236 - h * 0.8}T${x + 122} 236Z`, '#d97a1f')).join('')}${cara('M20 238H400', '#7a8797', 5)}${otaznik(210, 150, 100)}`, 0)),
};
