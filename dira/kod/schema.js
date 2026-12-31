import { svg, cara, tvar, kruh, text, sipka, rada, f1, kosmonaut } from '../../spolecne/kod/kresby.js';
import { cislo, polomer, unik, TELESA, C, KRUH, KRIT, paprsek, rozliseni, PRSTENEC, tempo, natah, rad, MIKRO } from './vypocet.js';

const TMA = '#0b1222', TUK = 'font-weight="700"', NB = '\u00a0', ZLUTA = '#ffd23f', SVE = '#c9d6e8', INK = '#15233b', MODRA = '#8fc0ff', ORANZ = '#ffb066', CERV = '#ff6a4a', SEDA = '#8ea0bf', ZEL = '#7be0a4';
const vel = (n, dal = '') => `style="font-size:${n}px" ${dal}`, obrysTma = (n) => vel(n, `class="obrys-tma" ${TUK}`), nah = (i) => { const q = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return q - Math.floor(q); };
const hvezdicky = (w, h, n = 40, mimo = [], fix = 0) => rada(n, (i) => { const x = nah(i + fix) * w, y = nah(i * 3 + 71 + fix) * h; return mimo.some(([a, b, c, d]) => x > a && x < c && y > b && y < d) ? '' : kruh(x, y, 1.4 + (i % 3) * 0.7, SVE); });
const orez = (id, w, h, o, r = 14) => `<defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${o}</g>`, platno = (w, h, b = TMA) => `<rect width="${w}" height="${h}" fill="${b}"/>`;
const obraz = (soubor, x, y, w, h, dal = '') => `<image href="${soubor}" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" ${dal}/>`, zeme = (x, y, r) => obraz('../mesic/data/koule-zeme.webp', x - r, y - r, 2 * r, 2 * r);
const zar = (id, b, o = 0.9) => `<radialGradient id="${id}"><stop offset="0" stop-color="${b}" stop-opacity="${o}"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient>`;
const slunko = (id, x, y, r, b, zare = 1.7) => `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".45" stop-color="${b}"/><stop offset="1" stop-color="${b}"/></radialGradient>${zar(`${id}z`, b, 0.55)}</defs><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * zare)}" fill="url(#${id}z)"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})"/>`;
// černá díra: černý kruh s teplým okrajem, aby byla na tmavém pozadí vidět
const dira = (id, x, y, r, b = ORANZ, z = 1.6) => `<defs><radialGradient id="${id}"><stop offset="${f1(100 / z - 3)}%" stop-color="${b}" stop-opacity=".95"/><stop offset="${f1(100 / z + 9)}%" stop-color="${b}" stop-opacity=".32"/><stop offset="100%" stop-color="${b}" stop-opacity="0"/></radialGradient></defs><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * z)}" fill="url(#${id})"/>${kruh(x, y, r, '#000')}`;
const lom = (body) => `M${body.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}`;

// ---------- 1 skutečný snímek ze středu naší Galaxie ----------
export const otazka = (znam) => svg(1320, 510, znam ? 'Skutečný snímek: oranžový prstenec žhavého plynu, uprostřed stín černé díry' : 'Skutečný snímek ze středu naší Galaxie: rozmazaný oranžový prstenec s tmavým středem', orez('d-ota', 1320, 510, `${platno(1320, 510, '#000')}<defs><radialGradient id="o-kraj"><stop offset="62%" stop-color="#fff"/><stop offset="98%" stop-color="#000"/></radialGradient><mask id="o-maska"><circle cx="660" cy="255" r="275" fill="url(#o-kraj)"/></mask></defs>${obraz('data/foto-stred.webp', 385, -20, 550, 550, 'mask="url(#o-maska)"')}`
  + (znam ? cara('M1000 150L790 218', '#fff', 3) + cara('M320 330L632 268', '#fff', 3) + text(1012, 146, 'žhavý plyn', ORANZ, 'start', obrysTma(38)) + text(1012, 188, 'krouží kolem', SVE, 'start', vel(30)) + text(308, 326, 'stín', '#fff', 'end', obrysTma(38)) + text(308, 368, 'odsud světlo neletí', SVE, 'end', vel(30)) : text(660, 262, '?', '#fff', 'middle', obrysTma(120)))));

// ---------- 3 stlačená Země nebo Slunce a úniková rychlost ----------
const PRIKLAD = [[2e6, 'jako planeta'], [2e5, 'jako velký stát'], [4e4, 'jako kraj'], [1000, 'jako město'], [150, 'jako hora'], [30, 'jako stadion'], [4, 'jako dům'], [0.4, 'jako skříň'], [0.05, 'jako míč'], [0.012, 'jako pomeranč'], [0, 'jako třešeň']];
export const priklad = (r) => (r > 9e6 ? 'jako hvězda' : PRIKLAD.find(([m]) => r >= m)[1]);
const NAX = (v) => 120 + (Math.log10(v) - 0.7) / (Math.log10(C / 1000) - 0.7) * 850; // logaritmická stupnice rychlosti
export const stlaceni = (k, r, s) => {
  const t = TELESA[k], v = Math.min(unik(t.m, r), C) / 1000, hotovo = s > 0.9995, R = 205 - 165 * s, X = 560, Y = 430, vyska = hotovo ? 0 : 1; const telo = hotovo ? dira('u-dira', X, Y, R) : k === 'zeme' ? zeme(X, Y, R) : slunko('u-slunce', X, Y, R, '#ffc93d', 1.35);
  const uhly = [-150, -120, -90, -60, -30], svetla = uhly.map((u) => { const a = u * rad, c = Math.cos(a), n = Math.sin(a), d = R + 14, L = 275 - R * 0.3; return vyska ? sipka(X + c * d, Y + n * d, X + c * (d + L), Y + n * (d + L), ZLUTA, 6, 1.2) : cara(`M${f1(X + c * (R + 4))} ${f1(Y + n * (R + 4))}Q${f1(X + c * (R + 78) - n * 6)} ${f1(Y + n * (R + 78) + c * 6)} ${f1(X + Math.cos(a + 0.75) * (R + 4))} ${f1(Y + Math.sin(a + 0.75) * (R + 4))}`, ZLUTA, 5); }).join('');
  const tahy = [30, 90, 150].map((u) => { const a = u * rad, c = Math.cos(a), n = Math.sin(a), d = R + 28, w = 5 + 9 * s; return sipka(X + c * (d + 62 + 60 * s), Y + n * (d + 62 + 60 * s), X + c * d, Y + n * d, MODRA, w, 1 + 0.9 * s); }).join('');
  return svg(1120, 905, `${t.jm} stlačená na průměr ${popisDelky(2 * r)}, úniková rychlost ${cislo(v, 0)} km za sekundu`, orez('d-unik', 1120, 905, `${platno(1120, 905)}${hvezdicky(1120, 905, 60, [[200, 60, 920, 905]])}${svetla}${tahy}${telo}`
    + text(60, 84, 'světlo z povrchu', ZLUTA, 'start', obrysTma(32)) + text(60, 126, hotovo ? 'padá zpátky' : 'letí pryč', '#fff', 'start', obrysTma(32)) + text(60, 640, 'gravitace', MODRA, 'start', obrysTma(32)) + text(1060, 640, `velká ${priklad(r)}`, '#fff', 'end', obrysTma(34))
    + `<rect x="60" y="690" width="1000" height="180" rx="16" fill="#16223c"/>` + text(110, 738, 'aby něco uletělo, musí letět', SVE, 'start', vel(30)) + text(1012, 738, `${popisRychlosti(v)}`, hotovo ? CERV : '#fff', 'end', vel(36, TUK))
    + cara('M120 784H970', '#3b4d72', 14) + cara(`M120 784H${f1(NAX(v))}`, hotovo ? CERV : ORANZ, 14) + kruh(NAX(v), 784, 14, '#fff') + cara(`M${f1(NAX(C / 1000))} 762V806`, ZLUTA, 5) + cara(`M${f1(NAX(192))} 762V806`, SVE, 4) + text(NAX(192), 844, 'nejrychlejší sonda', SVE, 'middle', vel(29)) + text(1012, 844, 'světlo', ZLUTA, 'end', vel(29, TUK))));
};
export const popisDelky = (m) => (m >= 1e12 ? `${cislo(m / 1e12, 0)}${NB}mld.${NB}km` : m >= 1e9 ? `${cislo(m / 1e9, m < 1e10 ? 1 : 0)}${NB}mil.${NB}km` : m >= 1e6 ? `${cislo(Math.round(m / 1e4) * 10)}${NB}km` : m >= 2e4 ? `${cislo(m / 1000, 0)}${NB}km` : m >= 1000 ? `${cislo(m / 1000, 1)}${NB}km` : m >= 10 ? `${cislo(m, 0)}${NB}m` : m >= 0.995 ? `${cislo(m, 1)}${NB}m` : m >= 0.1 ? `${cislo(m * 100, 0)}${NB}cm` : `${cislo(m * 100, 1)}${NB}cm`);
export const popisRychlosti = (v) => (v > 299700 ? `300${NB}000${NB}km/s` : `${cislo(v < 100 ? Math.round(v * 10) / 10 : v < 1000 ? Math.round(v) : Math.round(v / 100) * 100, v < 100 ? 1 : 0)}${NB}km/s`);

// ---------- 4 dráhy světla ----------
const PX = 52, SX = 560, SY = 440, bodP = ([x, y]) => [SX + x * PX, SY - y * PX];
const spust = {}; const spocti = (b) => (spust[b] ||= paprsek(b)); // každá dráha se počítá jen jednou
export const osud = (b) => spocti(b);
export const kudy = (b, vse) => {
  const p = spocti(b), chyti = p.konec !== 'leti', hrotek = (q) => { const [a, c] = [q.body[q.body.length - 4], q.body[q.body.length - 1]].map(bodP); return sipka(a[0], a[1], c[0], c[1], ZLUTA, 6, 1.3); };
  const vejir = vse ? rada(17, (i) => { const c = i - 8; if (!c) return cara(lom([[-12, 0], [-1, 0]].map(bodP)), CERV, 3, 'opacity=".55"'); const q = spocti(Math.abs(c)); return cara(lom(q.body.map(([x, y]) => bodP([x, c < 0 ? -y : y]))), q.konec === 'leti' ? ZLUTA : CERV, 3, 'opacity=".55"'); }) : '';
  return svg(1120, 905, `Světlo míří ${cislo(b, 1)} poloměru vedle středu černé díry a ${chyti ? 'díra ho pohltí' : 'uletí, jen se ohne'}`, orez('d-drahy', 1120, 905, `${platno(1120, 905)}${hvezdicky(1120, 905, 50, [[300, 200, 820, 700]])}`
    + vejir + cara(lom([[-12, b], [12, b]].map(bodP)), SEDA, 3, 'stroke-dasharray="4 14"') + kruh(SX, SY, KRUH * PX, 'none', MODRA, 3).replace('stroke-width="3"', 'stroke-width="3" stroke-dasharray="10 10"') + dira('p-dira', SX, SY, PX, ORANZ, 1.35)
    + cara(lom(p.body.map(bodP)), chyti ? CERV : ZLUTA, 7) + (chyti ? '' : hrotek(p)) + kruh(...bodP([-10.4, b]), 9, '#fff')
    + `<rect x="20" y="806" width="390" height="80" rx="12" fill="${TMA}"/>` + (vse ? `<rect x="${SX + 146}" y="${SY + 164}" width="290" height="46" rx="10" fill="${TMA}"/><rect x="30" y="30" width="290" height="46" rx="10" fill="${TMA}"/><rect x="${SX - 308}" y="${SY + 164}" width="156" height="46" rx="10" fill="${TMA}"/>` : '') + text(44, 62, 'světlo letí zleva', ZLUTA, 'start', obrysTma(31)) + text(44, 862, chyti ? 'spadne dovnitř' : `ohne se o ${cislo(p.odklon / rad, 0)}°`, chyti ? CERV : '#fff', 'start', obrysTma(44)) + (vse ? '' : text(1076, SY - b * PX + (b > 7 ? 44 : -18), 'bez díry by letělo sem', SEDA, 'end', obrysTma(29)))
    + cara(`M${SX + KRUH * PX * 0.7} ${SY + KRUH * PX * 0.72}L${SX + 150} ${SY + 170}`, MODRA, 3) + text(SX + 158, SY + 196, 'tady světlo krouží', MODRA, 'start', obrysTma(29)) + cara(`M${SX - 30} ${SY + 40}L${SX - 150} ${SY + 170}`, '#fff', 3) + text(SX - 158, SY + 196, 'horizont', '#fff', 'end', obrysTma(29))));
};

// ---------- 6 jak velké jsou ----------
const mil = (r) => r / 1000;
const VEDLE = [{ jm: 'plocha Prahy', r: Math.sqrt(496 / Math.PI), k: 'praha', od: 17 }, { jm: 'Česko od západu k východu', r: 246.5, pruh: true }, { jm: 'Země', r: 6371, k: 'zeme' }, { jm: 'Slunce', r: 695700, k: 'slunce' }, { jm: 'dráha Země', r: 149.6e6 }, { jm: 'dráha Neptunu', r: 4498e6 }];
export const velikosti = (m) => {
  const r = mil(polomer(m)), R = 215, K = R / r, X = 300, Y = 400, XX = 800;
  const veci = VEDLE.map((q) => { const p = q.r * K, o = Math.min(1, Math.max(0, (p - (q.od || 3)) / 5)) * Math.min(1, Math.max(0, (330 - p) / 60)); if (o <= 0) return ''; const pis = (y) => text(XX, Math.max(70, y), q.jm, SVE, 'middle', obrysTma(32));
    return `<g opacity="${f1(o)}">${q.pruh ? cara(`M${f1(XX - p)} ${Y}H${f1(XX + p)}M${f1(XX - p)} ${Y - 24}V${Y + 24}M${f1(XX + p)} ${Y - 24}V${Y + 24}`, ZEL, 8) + pis(Y - 44) : q.k === 'praha' ? kruh(XX, Y, p, '#1d3b35', ZEL, 6) + pis(Y - p - 26) : q.k === 'zeme' ? zeme(XX, Y, p) + pis(Y - p - 26) : q.k === 'slunce' ? slunko('w-slunce', XX, Y, p, '#ffc93d') + pis(Y - p * 1.7 - 20) : kruh(XX, Y, p, 'none', MODRA, 4) + slunko(`w-${q.r}`, XX, Y, 4, '#ffd766', 3) + pis(Y - p - 26)}</g>`; }).join('');
  return svg(1120, 905, `Černá díra s hmotností ${cislo(m)} Sluncí má průměr ${popisDelky(2 * r * 1000)}`, orez('d-velke', 1120, 905, `${platno(1120, 905)}${hvezdicky(1120, 905, 60, [[60, 150, 1090, 700]])}${dira('w-dira', X, Y, R, ORANZ, 1.28)}${veci}`
    + cara(`M${X - R} ${Y + R + 62}H${X + R}M${X - R} ${Y + R + 44}v36M${X + R} ${Y + R + 44}v36`, '#fff', 4) + text(X, Y + R + 118, popisDelky(2 * r * 1000), '#fff', 'middle', vel(40, TUK))));
};

// ---------- 8 dalekohled velký jako Země ----------
export const STANICE = [['Chile', -23.02, -67.75, 2], ['Mexiko', 18.99, -97.31, 1], ['Arizona', 32.7, -109.89, 1], ['Havaj', 19.82, -155.48, 2], ['Španělsko', 37.07, -3.39, 1], ['jižní pól', -90, 0, 1]]; // místo, šířka, délka, kolik dalekohledů
const R_ZEME = 6371, naKouli = (s, d) => [Math.cos(s * rad) * Math.cos(d * rad), Math.cos(s * rad) * Math.sin(d * rad), Math.sin(s * rad)];
export const vzdalenost = (a, b) => { const p = naKouli(a[1], a[2]), q = naKouli(b[1], b[2]); return R_ZEME * Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); };
const naSnimku = (s, d, X, Y, R) => { const a = -8 * rad, l = (d + 82) * rad, f = s * rad; return [X + R * Math.cos(f) * Math.sin(l), Y - R * (Math.cos(a) * Math.sin(f) - Math.sin(a) * Math.cos(f) * Math.cos(l))]; };
export const DVOJICE = STANICE.slice(0, 5).flatMap((a, i) => STANICE.slice(i + 1, 5).map((b) => [a, b, vzdalenost(a, b)])); // jižní pól galaxii M87 nevidí
export const sit = (km) => { const X = 300, Y = 330, R = 238, POPIS = { Chile: [18, 40, 'start'], Mexiko: [16, 38, 'start'], Arizona: [-6, -20, 'middle'], Havaj: [6, 46, 'start'], Španělsko: [-14, -22, 'end'], 'jižní pól': [0, 46, 'middle'] };
  return svg(600, 700, `Zeměkoule s dalekohledy, vzdálenost ${cislo(km)} km`, orez('d-sit', 600, 700, `${platno(600, 700)}${hvezdicky(600, 700, 26, [[50, 80, 550, 700]])}${obraz('data/zeme-ameriky.webp', X - R, Y - R, 2 * R, 2 * R)}`
    + DVOJICE.map(([a, b, d]) => (d <= km + 1 ? cara(`M${naSnimku(a[1], a[2], X, Y, R).map(f1).join(' ')}L${naSnimku(b[1], b[2], X, Y, R).map(f1).join(' ')}`, ZLUTA, 4) : '')).join('')
    + STANICE.map((s) => { const [x, y] = naSnimku(s[1], s[2], X, Y, R), [dx, dy, a] = POPIS[s[0]]; return kruh(x, y, 9, '#fff', INK, 3) + text(x + dx, y + dy, s[0], '#fff', a, obrysTma(31)); }).join('')
    + text(300, 668, `na Měsíci rozezná ${popisDelky(rozliseni(km * 1000) * MIKRO * 3.844e8)}`, ZLUTA, 'middle', vel(33, TUK)))); };
// o kolik navíc rozmazat snímek (podíl jeho šířky); pro 10 700 km je to skutečný snímek beze změny
export const SIRKA_FOTKY = PRSTENEC / 0.3846, NEJDAL = 10700;
export const rozmaz = (km) => Math.sqrt(Math.max(0, rozliseni(km * 1000) ** 2 - rozliseni(NEJDAL * 1000) ** 2)) / 2.355 / SIRKA_FOTKY;

// ---------- 10 hodiny u díry a daleko od ní ----------
const hodiny = (x, y, r, h, b) => { const a = (h * 2 * Math.PI) - Math.PI / 2, m = (h * 12 * 2 * Math.PI) - Math.PI / 2; return kruh(x, y, r, '#f4f6f9', b, 10) + rada(12, (i) => { const u = (i * 30) * rad; return cara(`M${f1(x + Math.cos(u) * r * 0.78)} ${f1(y + Math.sin(u) * r * 0.78)}L${f1(x + Math.cos(u) * r * 0.88)} ${f1(y + Math.sin(u) * r * 0.88)}`, '#5a6880', i % 3 ? 3 : 6); }) + cara(`M${x} ${y}L${f1(x + Math.cos(a) * r * 0.48)} ${f1(y + Math.sin(a) * r * 0.48)}`, INK, 11) + cara(`M${x} ${y}L${f1(x + Math.cos(m) * r * 0.72)} ${f1(y + Math.sin(m) * r * 0.72)}`, CERV, 6) + kruh(x, y, 9, INK); };
export const cas = (r, h, hb) => { const X = 190, Y = 560, R = 120, d = 34 + 55 * Math.log10((r - 1) * 1000), x = X + R + Math.max(16, d);
  return svg(1120, 905, `Hodiny ve vzdálenosti ${cislo(r, 2)} poloměru od středu díry jdou pomaleji než hodiny daleko`, orez('d-cas', 1120, 905, `${platno(1120, 905)}${hvezdicky(1120, 905, 50, [[40, 60, 1090, 860]])}${dira('c-dira', X, Y, R)}`
    + cara(`M${f1(x)} ${Y - 8}L${f1(x + 60)} ${Y - 170}`, MODRA, 4) + kruh(x, Y, 13, MODRA, '#fff', 4) + hodiny(x + 90, 250, 128, hb, MODRA) + text(x + 90, 82, 'hodiny u díry', MODRA, 'middle', obrysTma(32))
    + hodiny(930, 250, 128, h, ZLUTA) + text(930, 82, 'daleko od ní', ZLUTA, 'middle', obrysTma(32)) + cara('M930 388V545', ZLUTA, 4) + kruh(930, Y, 13, ZLUTA, '#fff', 4)
    + `<rect x="60" y="730" width="1000" height="130" rx="16" fill="#16223c"/>` + text(560, 785, `u díry uplyne 1${NB}hodina,`, MODRA, 'middle', vel(34, TUK)) + text(560, 832, `daleko ${popisCasu(1 / tempo(r))}`, ZLUTA, 'middle', vel(34, TUK)))); };
export const popisCasu = (h) => { const min = Math.round(h * 60); return min < 120 ? `1${NB}h ${min - 60}${NB}min` : `${cislo(h, h < 10 ? 1 : 0)}${NB}${h < 10 ? 'hodiny' : 'hodin'}`; };

// ---------- 11 natahování kosmonauta ----------
export const spageta = (m, r) => { const q = r / polomer(m), g = natah(m, r), t = Math.min(1, Math.max(0, Math.log10(Math.max(g, 0.05) / 0.05) / 4.2)), sy = 1 + 1.45 * t, sx = 1 - 0.62 * t, X = 640, Y = 330, krok = Math.min(1, Math.log10(q) / 2.5), nohy = Y + 123 * sy, RR = 240, dY = RR + Math.min(800, nohy + 14 + 330 * krok);
  const tah = (y, L) => (L > 14 ? sipka(X + 150, y, X + 150, y + L, MODRA, 9, 1.3) : '');
  return svg(1120, 905, `Kosmonaut padá k černé díře nohama napřed, nohy to táhne o ${popisTahu(g)} víc než hlavu`, orez('d-spag', 1120, 905, `${platno(1120, 905)}${hvezdicky(1120, 905, 50, [[380, 40, 1010, 905], [30, 40, 400, 370]])}${dira('s-dira', X, dY, RR, ORANZ, 1.3)}`
    + `<g transform="translate(${X} ${Y}) scale(${sx.toFixed(3)} ${sy.toFixed(3)})">${kosmonaut(0, 123, 1.35)}</g>` + tah(Y - 92 * sy, 34) + tah(Y + 62 * sy, 34 + 120 * t)
    + text(X + 180, Y - 92 * sy + 28, 'hlava', MODRA, 'start', obrysTma(32)) + text(X + 180, Y + 62 * sy + 28, 'nohy', MODRA, 'start', obrysTma(32)) + (q < 1.02 ? text(X, 868, 'horizont', '#fff', 'middle', obrysTma(32)) : text(X, 868, 'černá díra', ORANZ, 'middle', obrysTma(32)))
    + text(48, 84, 'od středu díry', SVE, 'start', vel(31)) + text(48, 130, popisDelky(r), '#fff', 'start', vel(40, TUK)) + text(48, 214, 'nohy to táhne', SVE, 'start', vel(31)) + text(48, 252, 'víc než hlavu o', SVE, 'start', vel(31)) + text(48, 300, popisTahu(g), g > 1 ? CERV : ZEL, 'start', vel(40, TUK)) + text(48, 338, g < 0.001 ? '' : 'tíhy na Zemi', SVE, 'start', vel(31)))); };
export const popisTahu = (g) => (g < 0.001 ? 'skoro nic' : g < 1 ? `${cislo(g, 1)}násobek` : g < 1e6 ? `${cislo(g < 100 ? Math.round(g) : Number(g.toPrecision(2)))}${NB}násobků` : `${cislo(g / 1e6, 0)}${NB}mil.${NB}násobků`);

// ---------- karty ----------
const karta = (popis, o, id, b = TMA) => svg(420, 280, popis, orez(`d-${id}`, 420, 280, `${platno(420, 280, b)}${o}`, 16));
export const VZNIK = {
  hvezda: karta('Hvězda vybuchne jako supernova a její střed se zhroutí do černé díry', `${hvezdicky(420, 280, 26, [[20, 40, 400, 240]])}${slunko('k-h', 96, 140, 50, '#8fb4ff')}${sipka(172, 140, 226, 140, SVE, 6, 1.1)}<defs>${zar('k-v', '#ff9a5a', 0.75)}</defs><circle cx="316" cy="140" r="104" fill="url(#k-v)"/>${rada(14, (i) => { const a = i * 25.7 * rad, q = 52 + 22 * nah(i); return cara(`M${f1(316 + 34 * Math.cos(a))} ${f1(140 + 34 * Math.sin(a))}L${f1(316 + (q + 16) * Math.cos(a))} ${f1(140 + (q + 16) * Math.sin(a))}`, '#ffd9a0', 4); })}${dira('k-hd', 316, 140, 22)}`, 'vh'),
  dve: karta('Dvě černé díry krouží po spirále k sobě a spojí se v jednu', `${hvezdicky(420, 280, 26, [[20, 40, 400, 240]])}${[0, Math.PI].map((f) => cara(lom(Array.from({ length: 90 }, (_, i) => { const a = f + i * 0.085, q = 96 - i * 0.62; return [130 + q * Math.cos(a), 140 + q * 0.8 * Math.sin(a)]; })), MODRA, 3, 'opacity=".7"')).join('')}${dira('k-d1', 34, 140, 20)}${dira('k-d2', 226, 140, 15)}${sipka(268, 140, 308, 140, SVE, 6, 1.1)}${dira('k-d3', 360, 140, 28)}`, 'vd'),
};
export const ZAJIMAVE = {
  hmota: karta('Koule hmoty stlačená do malého bodu', `${hvezdicky(420, 280, 26, [[20, 20, 400, 260]])}${kruh(210, 140, 104, 'none', SEDA, 4).replace('stroke-width="4"', 'stroke-width="4" stroke-dasharray="8 12"')}${[45, 135, 225, 315].map((u) => { const a = u * rad; return sipka(210 + 100 * Math.cos(a), 140 + 100 * Math.sin(a), 210 + 52 * Math.cos(a), 140 + 52 * Math.sin(a), MODRA, 7, 1.2); }).join('')}${dira('z-h', 210, 140, 24)}`, 'zh'),
  jas: karta('Jasný kvasar: zářící disk plynu a dva výtrysky', `${hvezdicky(420, 280, 26, [[60, 0, 360, 280]])}<defs>${zar('z-jz', '#ffe2a8', 0.95)}</defs><path d="M200 128L176 0H244L220 128ZM200 152L176 280H244L220 152Z" fill="${MODRA}" opacity=".45"/><ellipse cx="210" cy="140" rx="190" ry="74" fill="url(#z-jz)"/><ellipse cx="210" cy="140" rx="128" ry="26" fill="#fff3d0"/>${kruh(210, 134, 15, '#000')}`, 'zj'),
  kolik: karta('Spirální galaxie posetá černými tečkami', `<defs>${zar('z-kz', '#ffe9b8', 0.95)}</defs><g transform="translate(210 140) scale(1 .62)">${rada(4, (r) => cara(lom(Array.from({ length: 70 }, (_, i) => { const a = r * Math.PI / 2 + i * 0.062, q = 18 + i * 2.5; return [q * Math.cos(a), q * Math.sin(a)]; })), '#5f7fbe', 26, 'opacity=".6"'))}<circle r="64" fill="url(#z-kz)"/></g>${rada(26, (i) => { const a = nah(i) * 6.28, q = 40 + 140 * Math.sqrt(nah(i + 50)); return kruh(210 + q * Math.cos(a), 140 + q * 0.62 * Math.sin(a), 5, '#000', ORANZ, 2.5); })}`, 'zk'),
  daleko: karta('Země vlevo, černá díra daleko vpravo', `${hvezdicky(420, 280, 40, [[10, 90, 410, 240]])}${zeme(62, 140, 36)}${cara('M112 140H320', SVE, 4, 'stroke-dasharray="3 14"')}${dira('z-d', 362, 140, 22)}${text(214, 216, `420 světelných let`, '#fff', 'middle', obrysTma(30))}`, 'zd'),
};
export const NEVIME = {
  uvnitr: karta('Černá díra s otazníkem uvnitř', `${hvezdicky(420, 280, 26, [[70, 10, 350, 270]])}${dira('n-u', 210, 140, 84, ORANZ, 1.45)}${text(210, 176, '?', '#fff', 'middle', vel(104, TUK))}`, 'nu'),
  vypar: karta('Z okraje černé díry se uvolňuje slabé záření', `${hvezdicky(420, 280, 26, [[60, 10, 360, 270]])}${rada(10, (i) => { const a = i * 36 * rad; return sipka(210 + 66 * Math.cos(a), 140 + 66 * Math.sin(a), 210 + 112 * Math.cos(a), 140 + 112 * Math.sin(a), ZEL, 5, 0.95); })}${dira('n-v', 210, 140, 50, SEDA, 1.3)}`, 'nv'),
  obri: karta('Mladý vesmír plný malých galaxií, uprostřed obří černá díra', `${rada(24, (i) => `<ellipse cx="${f1(nah(i) * 420)}" cy="${f1(nah(i + 30) * 280)}" rx="${f1(5 + 8 * nah(i + 9))}" ry="${f1(3 + 3 * nah(i + 4))}" fill="${['#ff8a6a', '#ffb98a', '#b9c8ff'][i % 3]}" opacity=".75" transform="rotate(${f1(nah(i + 2) * 180)} ${f1(nah(i) * 420)} ${f1(nah(i + 30) * 280)})"/>`)}${dira('n-o', 210, 140, 58, '#ff7a4a', 1.7)}`, 'no'),
};

// ---------- zápis ----------
export const obrZapis = () => svg(700, 800, 'Černá díra: uprostřed stín, kolem horizont událostí a disk žhavého plynu', orez('d-zap', 700, 800, `${platno(700, 800)}${hvezdicky(700, 800, 34, [[20, 40, 680, 770]])}<defs><radialGradient id="h-dis"><stop offset="38%" stop-color="#fff2cf"/><stop offset="62%" stop-color="#ff9a3d"/><stop offset="100%" stop-color="#7a1c05" stop-opacity="0"/></radialGradient></defs><circle cx="350" cy="370" r="270" fill="url(#h-dis)"/>${kruh(350, 370, 112, '#000')}${cara('M350 370H350', '#fff', 26)}${kruh(350, 370, 112, 'none', MODRA, 6)}`
  + text(350, 330, 'hmota', '#fff', 'middle', vel(30, TUK)) + cara('M429 449L520 662', MODRA, 4) + text(672, 700, 'horizont událostí', MODRA, 'end', obrysTma(34)) + text(672, 744, 'odsud není návratu', SVE, 'end', vel(29)) + cara('M196 236L150 128', ORANZ, 4) + text(28, 74, 'disk žhavého plynu', ORANZ, 'start', obrysTma(34)) + text(28, 112, '', SVE, 'start', vel(29))));
