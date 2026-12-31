import { svg, cara, tvar, kruh, text, sipka, rada, f1, kosmonaut } from '../../spolecne/kod/kresby.js';
import { cislo } from '../../spolecne/kod/cisla.js';
import { RZ, POROVNANI, kolemZeme, pad, VM, CASY, VYSKY, VAHA, gravitace, elipsa, DILKU, honicka, uhelMezi, raketa, prulet, PRAK, vystrel, triTelesa } from './vypocet.js';

const TMA = '#0b1222', TUK = 'font-weight="700"', NB = '\u00a0', ZLUTA = '#ffd23f', SVE = '#c9d6e8', MODRA = '#8fc0ff', ORANZ = '#ffb066', CERV = '#ff8a70', SEDA = '#8ea0bf', ZEL = '#7be0a4', rad = Math.PI / 180;
const vel = (n, dal = '') => `style="font-size:${n}px" ${dal}`, obrysTma = (n) => vel(n, `class="obrys-tma" ${TUK}`), nah = (i) => { const q = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return q - Math.floor(q); }, meze = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k;
const hvezdicky = (w, h, n = 40, mimo = [], fix = 0) => rada(n, (i) => { const x = nah(i + fix) * w, y = nah(i * 3 + 71 + fix) * h; return mimo.some(([a, b, c, d]) => x > a && x < c && y > b && y < d) ? '' : kruh(x, y, 1.4 + (i % 3) * 0.7, SVE); });
const orez = (id, w, h, o, r = 14) => `<defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${o}</g>`, platno = (w, h, b = TMA) => `<rect width="${w}" height="${h}" fill="${b}"/>`;
const obraz = (soubor, x, y, w, h, dal = '') => `<image href="${soubor}" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" ${dal}/>`, koule = (soubor, x, y, r) => obraz(soubor, x - r, y - r, 2 * r, 2 * r), zeme = (x, y, r) => koule('../mesic/data/koule-zeme.webp', x, y, r), mesic = (x, y, r) => koule('../mesic/data/koule-mesic.webp', x, y, r);
const zar = (id, b, o = 0.9) => `<radialGradient id="${id}"><stop offset="0" stop-color="${b}" stop-opacity="${o}"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient>`;
const slunko = (id, x, y, r, b = '#ffd25a', zare = 1.7) => `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".45" stop-color="${b}"/><stop offset="1" stop-color="${b}"/></radialGradient>${zar(`${id}z`, b, 0.55)}</defs><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * zare)}" fill="url(#${id}z)"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})"/>`;
const lom = (body) => `M${body.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}`, CARKY = 'stroke-dasharray="14 12"';
const clovek = (x, y, k, b = ZLUTA) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 10) / 10})">${kruh(0, -88, 15, b)}${tvar('M-19 -68Q0 -76 19 -68L15 -30H12L10 0H2L0 -28L-2 0H-10L-12 -30H-15Z', b)}</g>`; // stojí na (x, y), vysoký asi 100
const stanice = (x, y, k, uhel = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(uhel)}) scale(${k})">${rada(4, (i) => `<rect x="${[-62, -40, 26, 48][i]}" y="-34" width="14" height="68" fill="#4a78c8" stroke="#dfe7f3" stroke-width="2"/>`)}<rect x="-64" y="-4" width="128" height="8" fill="#dfe7f3"/><rect x="-18" y="-13" width="36" height="26" rx="8" fill="#fff"/></g>`;
const strom = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${tvar('M-14 0L-10 -120H10L14 0Z', '#7a5234')}${kruh(-46, -150, 52, '#3f8a4d')}${kruh(46, -152, 54, '#3f8a4d')}${kruh(0, -196, 62, '#4a9a58')}</g>`, jablko = (x, y, r = 14) => kruh(x, y, r, '#e8453c') + cara(`M${x} ${y - r}q2 -9 8 -12`, '#7a5234', 4);

// ---------- 1 otázka ----------
export const otazka = (znam) => svg(1320, 510, znam ? 'Jablko padá na zem. Měsíc také padá, ale zároveň letí do strany, takže Zemi obletí.' : 'Jablko spadlo ze stromu na zem, nad krajinou svítí Měsíc', orez('m-ota', 1320, 510, `${platno(1320, 510)}${hvezdicky(1320, 330, 46, [[840, 0, 1320, 330], [420, 40, 760, 190]])}`
  + kruh(330, 1230, 830, '#2f6b3f') + strom(300, 410, 1.15) + jablko(420, 262) + sipka(420, 290, 420, 372, CERV, 7, 1.4) + text(446, 330, 'padá', CERV, 'start', obrysTma(36)) + clovek(560, 436, 1.15)
  + (znam ? cara('M760 292A900 900 0 0 1 1290 330', SEDA, 4, CARKY) + mesic(1010, 236, 62) + sipka(940, 236, 800, 236, ZLUTA, 8, 1.6) + text(870, 206, 'letí', ZLUTA, 'middle', obrysTma(36)) + sipka(1010, 308, 1010, 402, CERV, 8, 1.6) + text(1036, 382, 'padá', CERV, 'start', obrysTma(36)) : mesic(1010, 190, 62) + text(1010, 340, '?', '#fff', 'middle', obrysTma(110)))));

// ---------- 3 porovnání rychlostí ----------
const NAZVY = { letadlo: ['dopravní letadlo', SEDA], kulka: ['kulka z pušky', ORANZ], prvni: ['1. kosmická: zůstat na dráze', ZEL], druha: ['2. kosmická: odletět nadobro', '#c9a6ff'] }, KM = 1000 / 12;
export const doba = (s) => (s < 6000 ? `${cislo(s / 60, 0)}${NB}minut` : `${cislo(s / 3600, 0)}${NB}hodin`);
export const rychlosti = (k) => svg(1120, 905, `Rychlosti v pruzích: ${POROVNANI.slice(0, k).map((p) => `${NAZVY[p.id][0]} ${cislo(p.v, p.v < 1 ? 2 : 1)} km/s`).join(', ')}`, orez('m-ryc', 1120, 905, platno(1120, 905) + POROVNANI.map((p, i) => {
  const y = 150 + i * 205, w = p.v * KM, [n, b] = NAZVY[p.id]; if (i >= k) return ''; return text(60, y - 46, n, b, 'start', vel(38, TUK)) + `<rect x="60" y="${y - 22}" width="${f1(w)}" height="58" rx="8" fill="${b}"/>` + (i < 2 ? text(60 + w + 24, y + 20, `${cislo(p.v, p.v < 0.5 ? 2 : 1)}${NB}km/s`, '#fff', 'start', vel(40, TUK)) : text(84, y + 20, `${cislo(p.v, 1)}${NB}km/s`, TMA, 'start', vel(40, TUK))) + (i < 3 ? text(60, y + 80, `kolem Země za ${doba(kolemZeme(p.v))}`, SVE, 'start', vel(33)) : text(60, y + 80, `to je ${cislo(Math.round((p.v * 3600) / 1000) * 1000)}${NB}km/h`, SVE, 'start', vel(33)));
}).join('')));

// ---------- 4 pád jablka a Měsíce ----------
export const delka = (km) => (km < 1e-5 ? `${cislo(km * 1e6, 1)}${NB}mm` : km < 1e-3 ? `${cislo(km * 1e5, 0)}${NB}cm` : km < 0.1 ? `${cislo(km * 1000, 1)}${NB}m` : km < 1 ? `${cislo(Number((km * 1000).toPrecision(2)))}${NB}m` : `${cislo(Number(km.toPrecision(2)))}${NB}km`), casem = (t) => (t < 60 ? `${t}${NB}s` : t < 3600 ? `${t / 60}${NB}min` : `1${NB}hodinu`);
const UHLY = [9, 14, 19, 24, 29];
export const padani = (i, k) => {
  const t = CASY[i], u = UHLY[i] * rad, X = 690, Y = 800, R = 540, tx = X + R * Math.tan(u), ty = Y - R, mx = X + R * Math.sin(u), my = Y - R * Math.cos(u);
  return svg(1120, 905, k < 2 ? 'Jablko spadne za sekundu o 4,9 metru' : `Měsíc za ${casem(t)} uletí do strany ${delka(VM * t)} a přitom spadne k Zemi o ${delka(pad(t))}`, orez('m-pad', 1120, 905, `${platno(1120, 905)}${hvezdicky(1120, 700, 50, [[20, 90, 360, 905], [400, 60, 1120, 480]])}`
    + `<rect x="0" y="780" width="360" height="125" fill="#2f6b3f"/>` + strom(120, 790, 1.7) + jablko(236, 430, 16) + (k ? sipka(236, 458, 236, 752, CERV, 7, 1.5) + jablko(236, 772, 16) + text(256, 590, `4,9${NB}m`, CERV, 'start', obrysTma(40)) + text(256, 634, `za 1${NB}s`, SVE, 'start', vel(32)) : '') + cara('M380 0V905', '#33415f', 3)
    + zeme(X, Y, 84) + cara(`M${f1(X - R * Math.sin(32 * rad))} ${f1(Y - R * Math.cos(32 * rad))}A${R} ${R} 0 0 1 ${f1(X + R * Math.sin(50 * rad))} ${f1(Y - R * Math.cos(50 * rad))}`, SEDA, 4)
    + (k < 2 ? mesic(X, Y - R, 40) : cara(`M${X} ${ty}H${f1(tx + 60)}`, ZLUTA, 4, CARKY) + cara(`M${f1(tx)} ${f1(ty)}L${f1(mx)} ${f1(my)}`, CERV, 9) + kruh(X, ty, 9, ZLUTA) + mesic(mx, my, 34) + text(X - 10, ty - 104, 'letěl by rovně:', ZLUTA, 'start', vel(33)) + text(X - 10, ty - 54, delka(VM * t), ZLUTA, 'start', vel(44, TUK)) + text(mx + 40, my + 80, 'spadl o', CERV, 'end', vel(33)) + text(mx + 40, my + 128, delka(pad(t)), CERV, 'end', vel(44, TUK)))));
};

// ---------- 5 váha ve výšce ----------
const VEZ = [0, 130, 230, 340, 430, 480];
export const kg = (h) => cislo(VAHA * gravitace(h), 0);
export const vaha = (i, k) => {
  const h = VYSKY[i], y = 770 - VEZ[i], nap = i ? `${cislo(h)}${NB}km` : 'na zemi', cedule = (x, yy, t, b) => `<rect x="${x - 84}" y="${yy}" width="168" height="62" rx="10" fill="#fff"/>` + text(x, yy + 46, `${t}${NB}kg`, b, 'middle', vel(46, TUK));
  return svg(1120, 905, `Na věži ve výšce ${nap} ukáže váha ${kg(h)} kg.${k >= 2 && i ? ' V letící stanici ve stejné výšce ukáže nulu.' : ''}`, orez('m-vah', 1120, 905, `${platno(1120, 905)}${hvezdicky(1120, 600, 54, [[30, 20, 560, 905], [580, 20, 1120, 905]])}${kruh(560, 4780, 4010, '#2f6b3f')}`
    + (i ? tvar(`M196 790L226 ${y + 64}H334L364 790Z`, '#5a6a86') + rada(Math.floor(VEZ[i] / 52), (j) => cara(`M${f1(214 - j * 0)} ${760 - j * 52}H346`, '#8ea0bf', 3)) : '') + cedule(280, y + 2, kg(h), '#a03020') + `<rect x="196" y="${y - 12}" width="168" height="14" rx="5" fill="${SVE}"/>` + clovek(280, y - 12, 1.25)
    + text(400, y + 34, nap, '#fff', 'start', obrysTma(38)) + text(280, 868, 'stojí na věži', '#fff', 'middle', vel(36, TUK))
    + (k >= 2 && i ? `<rect x="640" y="${y - 176}" width="330" height="240" rx="46" fill="#1b2a47" stroke="${SVE}" stroke-width="8"/><rect x="560" y="${y - 82}" width="80" height="40" fill="#4a78c8"/><rect x="970" y="${y - 82}" width="80" height="40" fill="#4a78c8"/><rect x="700" y="${y + 20}" width="210" height="14" rx="5" fill="${SVE}"/>${kosmonaut(805, y - 8, 0.72, 1)}` + cedule(805, y + 82, 0, '#1d6b3c') + sipka(650, y - 206, 960, y - 206, ZLUTA, 7, 1.5) + text(805, 868, 'letí kolem Země', '#fff', 'middle', vel(36, TUK)) : '')));
};

// ---------- 8 Kepler ----------
const AKE = 370, CYK = 452;
export const kepler = (e, t, k) => {
  const sx = 560 + AKE * e, b = AKE * Math.sqrt(1 - e * e), na = (q) => { const p = elipsa(e, q); return [sx + p.x * AKE, CYK - p.y * AKE, p]; }, vysek = (od, barva) => `<path d="M${f1(sx)} ${CYK}L${rada(17, (i) => na(od + i / 16 / DILKU).slice(0, 2).map(f1).join(' ') + (i < 16 ? 'L' : ''))}Z" fill="${barva}" opacity=".5"/>`, [px, py, p] = na(t), q = elipsa(e, t + 1e-4), dx = q.x - p.x, dy = -(q.y - p.y), d = Math.hypot(dx, dy), L = 74 * p.v;
  return svg(1120, 905, `Planeta obíhá Slunce po elipse, teď je její rychlost ${cislo(p.v, 1)}krát průměrná`, orez('m-kep', 1120, 905, `${platno(1120, 905)}${hvezdicky(1120, 905, 60)}`
    + (k >= 3 ? vysek(-0.5 / DILKU, ZLUTA) + vysek(0.5 - 0.5 / DILKU, MODRA) : '') + `<ellipse cx="560" cy="${CYK}" rx="${AKE}" ry="${f1(b)}" fill="none" stroke="${SEDA}" stroke-width="4"/>` + slunko('m-ks', sx, CYK, 34) + (k >= 2 ? rada(DILKU, (i) => { const [x, y] = na((i + 0.5) / DILKU); return kruh(x, y, 8, SVE); }) : '')
    + sipka(px, py, px + (dx / d) * L, py + (dy / d) * L, ZEL, 7, 1.4) + (k >= 4 && e < 0.1 ? text(800, CYK + 14, 'leden', '#fff', 'middle', obrysTma(38)) + text(322, CYK + 14, 'červenec', '#fff', 'middle', obrysTma(38)) : '') + koule(e < 0.1 ? '../mesic/data/koule-zeme.webp' : '../planety/data/koule-merkur.webp', px, py, 26)));
};

// ---------- 9 jak dohonit stanici ----------
const RS = 268;
export const setkani = (co, t, k) => {
  const X = 560, Y = 446, h = honicka(co, t), bod = ([x, y]) => [X + x * RS, Y - y * RS], [sx, sy] = bod(h.stanice), [lx, ly] = bod(h.lod), n = 90, cesta = co && lom(Array.from({ length: n + 1 }, (_, i) => bod(honicka(co, (h.T * i) / n).lod))), nas = co ? uhelMezi(h.lod, h.stanice) : 30, spolu = Math.abs(nas) < 0.8, smer = Math.atan2(-(honicka(co, t + 1e-3).lod[1] - h.lod[1]), honicka(co, t + 1e-3).lod[0] - h.lod[0]) / rad;
  return svg(1120, 905, `Stanice je ${cislo(Math.abs(nas), 0)} stupňů před lodí`, orez('m-set', 1120, 905, `${platno(1120, 905)}${hvezdicky(1120, 905, 60, [[0, 780, 1120, 905]])}${zeme(X, Y, 150)}${kruh(X, Y, RS, 'none', SEDA, 4)}` + (co ? cara(cesta, co === 'plyn' ? CERV : ZEL, 5, CARKY) : '')
    + stanice(sx, sy, 0.8, 90 - (Math.atan2(h.stanice[1], h.stanice[0]) / rad)) + (spolu ? kruh(sx, sy, 66, 'none', ZEL, 7) : '') + `<g transform="translate(${f1(lx)} ${f1(ly)}) rotate(${f1(smer)})">${co && t < 0.05 ? tvar(co === 'plyn' ? 'M-24 -10L-64 0L-24 10Z' : 'M34 -9L72 0L34 9Z', '#ff9a3c') : ''}${tvar('M32 0L-18 -20L-8 0L-18 20Z', ZLUTA)}</g>`
    + text(560, 858, spolu ? 'Loď je u stanice!' : `náskok stanice: ${cislo(nas, 0)}°`, spolu ? ZEL : '#fff', 'middle', vel(46, TUK))));
};

// ---------- 10 raketa a palivo ----------
const osaR = (v) => 80 + v * 80;
export const akce = (p, k) => {
  const v = raketa(p), sir = 470, bezi = k >= 1; return svg(1120, 905, `Palivo tvoří ${cislo(p * 100, 0)} % váhy, raketa zrychlí na ${cislo(v, 1)} km/s`, orez('m-akc', 1120, 905, `${platno(1120, 905)}${hvezdicky(1120, 560, 46, [[60, 60, 1120, 470]])}`
    + (bezi ? `<defs><linearGradient id="m-ply" x1="1" x2="0"><stop offset="0" stop-color="#ffe3a0"/><stop offset=".4" stop-color="#ff9a3c"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></linearGradient></defs>${tvar('M372 216L70 150V330L372 264Z', 'url(#m-ply)')}` : '')
    + tvar('M372 206L330 178V302L372 274Z', '#7d7670') + `<rect x="372" y="172" width="${sir}" height="136" rx="14" fill="#f2f4f7"/>${tvar(`M${372 + sir - 2} 172Q${sir + 520} 186 ${sir + 566} 240Q${sir + 520} 294 ${372 + sir - 2} 308Z`, '#ffa14a')}<rect x="386" y="186" width="${sir - 28}" height="108" rx="8" fill="#26344f"/><rect x="386" y="186" width="${f1((sir - 28) * p)}" height="108" rx="8" fill="#4a90e2"/>` + text(612, 254, `palivo ${cislo(p * 100, 0)}${NB}%`, '#fff', 'middle', `${vel(38, TUK)} class="obrys-tma"`)
    + (bezi ? sipka(330, 384, 90, 384, ORANZ, 9, 1.7) + text(210, 440, 'plyny dozadu', ORANZ, 'middle', vel(36, TUK)) : '') + (k >= 2 ? sipka(720, 384, 1000, 384, ZEL, 9, 1.7) + text(850, 440, 'raketa dopředu', ZEL, 'middle', vel(36, TUK)) : '')
    + `<rect x="0" y="520" width="1120" height="385" fill="#131d33"/>` + text(80, 588, 'Na jakou rychlost se rozjede?', '#fff', 'start', vel(38, TUK)) + `<rect x="80" y="640" width="960" height="70" rx="10" fill="#26344f"/><rect x="80" y="640" width="${f1(v * 80)}" height="70" rx="10" fill="${ZEL}"/>` + (v > 2.4 ? text(osaR(v) - 18, 690, `${cislo(v, 1)}${NB}km/s`, TMA, 'end', vel(42, TUK)) : text(osaR(v) + 18, 690, `${cislo(v, 1)}${NB}km/s`, '#fff', 'start', vel(42, TUK)))
    + cara(`M${f1(osaR(7.9))} 622V740`, ZLUTA, 6) + text(osaR(7.9), 784, `7,9${NB}km/s`, ZLUTA, 'middle', vel(38, TUK)) + text(osaR(7.9), 830, 'zůstat na dráze', ZLUTA, 'middle', vel(33))));
};

// ---------- 13 gravitační prak ----------
const PX = 430 / 1e6, TP = 80000; export const PRULET = TP; // jeden milion km je 430 dílků
export const prak = (s, ram, k) => { // s od 0 do 1; ram 0 = díváme se od Jupiteru, 1 = díváme se od Slunce
  const cas = (q) => (2 * q - 1) * TP, X = 600, Y = 380, jup = (t) => [X - 60 * ram, Y - (PRAK.vj * t * PX) * ram * 0.62], M = 1 - 0.38 * ram, bod = (t) => { const q = prulet(t).poloha, [jx, jy] = jup(t); return [jx + q[0] * PX * M, jy - q[1] * PX * M]; }, t = cas(s), q = prulet(t), [jx, jy] = jup(t), [x, y] = bod(t), N = 120, c = (a, b) => lom(Array.from({ length: N + 1 }, (_, i) => bod(cas(a + ((b - a) * i) / N)))), pruh = (yy, n, v, b) => text(40, yy + 34, n, b, 'start', vel(34, TUK)) + `<rect x="330" y="${yy}" width="${f1(v * 15)}" height="46" rx="8" fill="${b}"/>` + text(330 + v * 15 + 16, yy + 36, `${cislo(v, 0)}${NB}km/s`, '#fff', 'start', vel(36, TUK));
  return svg(1120, 905, `Sonda u Jupiteru: rychlost vůči Jupiteru ${cislo(q.vuciJupiteru, 0)} km/s, vůči Slunci ${cislo(q.vuciSlunci, 0)} km/s`, orez('m-pra', 1120, 905, `${platno(1120, 905)}${hvezdicky(1120, 740, 60)}` + cara(c(0, 1), SEDA, 3, CARKY) + (s > 0.004 ? cara(c(0, s), ZLUTA, 6) : '')
    + (ram > 0.5 ? cara(`M${f1(jx)} 760V${f1(jy)}`, ORANZ, 3, CARKY) + sipka(jx, jy - 34, jx, jy - 118, ORANZ, 7, 1.4) : '') + koule('../jupiter/data/koule-jupiter.webp', jx, jy, 71492 * PX * M * 1.02) + kruh(x, y, 13, '#fff', ZLUTA, 5)
    + `<rect x="0" y="752" width="1120" height="153" fill="#131d33"/>` + pruh(766, 'k Jupiteru', q.vuciJupiteru, ORANZ) + pruh(836, 'ke Slunci', q.vuciSlunci, ZLUTA)));
};

// ---------- karty ----------
const karta = (popis, o, id, b = TMA) => svg(420, 280, popis, orez(`m-${id}`, 420, 280, `${platno(420, 280, b)}${o}`, 16));
const HRA = (() => { const s = triTelesa(), P = s.flat(), x0 = Math.min(...P.map((p) => p[0])), x1 = Math.max(...P.map((p) => p[0])), y0 = Math.min(...P.map((p) => p[1])), y1 = Math.max(...P.map((p) => p[1])), k = Math.min(370 / (x1 - x0), 236 / (y1 - y0)); return s.map((a) => a.map(([x, y]) => [210 + (x - (x0 + x1) / 2) * k, 140 + (y - (y0 + y1) / 2) * k])); })();
export const ZAJIMAVE = {
  mars: karta('Dráha Země, dráha Marsu a oblouk sondy mezi nimi', (() => { const a = 62, b = 94.5, m = (a + b) / 2, z = Math.sqrt(a * b); return slunko('m-zs', 210, 140, 17) + kruh(210, 140, a, 'none', MODRA, 3) + kruh(210, 140, b, 'none', CERV, 3) + cara(`M${210 + a} 140A${f1(m)} ${f1(z)} 0 0 0 ${210 - b} 140`, ZLUTA, 5) + zeme(210 + a, 140, 15) + koule('../planety/data/koule-mars.webp', 210 - b, 140, 14); })(), 'zma'),
  klesa: karta('Výška stanice pomalu klesá a motory ji vždycky zase zvednou', hvezdicky(420, 280, 14, [[30, 60, 420, 230]]) + cara('M30 96L118 156V96L206 156V96L294 156V96L382 156', CERV, 5) + cara('M118 156V96M206 156V96M294 156V96', ZEL, 6) + stanice(72, 88, 0.62, 12) + text(210, 218, 'pomalu dolů, motory nahoru', SVE, 'middle', vel(26)), 'zkl'),
  kepler: karta('Otevřená kniha s kresbou elipsy', tvar('M210 74Q130 44 46 66V226Q130 204 210 236Q290 204 374 226V66Q290 44 210 74Z', '#f3e9d2') + cara('M210 74V236', '#b9a888', 4) + '<ellipse cx="128" cy="138" rx="58" ry="38" fill="none" stroke="#7a4a1c" stroke-width="4"/>' + kruh(150, 138, 8, '#c98a1c') + kruh(74, 124, 6, '#7a4a1c') + text(292, 134, 'Praha', '#5a3a18', 'middle', vel(34, TUK)) + text(292, 178, '1609', '#5a3a18', 'middle', vel(38, TUK)), 'zke', '#4a3a2a'),
};
export const NEVIME = {
  tri: karta('Zamotané dráhy tří těles, která se navzájem přitahují', HRA.map((s, i) => cara(lom(s), [ZLUTA, MODRA, CERV][i], 2.5, 'opacity=".75"') + kruh(...s.at(-1), 10, [ZLUTA, MODRA, CERV][i])).join(''), 'ntr'),
  soustava: karta('Dráha Merkuru se může protáhnout až přes dráhu Venuše', slunko('m-ns', 210, 140, 18) + kruh(210, 140, 64, 'none', '#e8c98a', 3) + kruh(210, 140, 100, 'none', MODRA, 3) + '<ellipse cx="172" cy="140" rx="64" ry="40" fill="none" stroke="#ff8a70" stroke-width="5" stroke-dasharray="10 8"/>' + zeme(310, 140, 14) + koule('../venuse/data/koule-venuse.webp', 210, 76, 13) + koule('../planety/data/koule-merkur.webp', 236, 140, 9), 'nso'),
  slaba: karta('Magnet zvedá sponku, přestože ji celá Země táhne dolů', kruh(210, 560, 330, '#2f6b3f') + `<g transform="translate(210 84)">${tvar('M-52 -50H-20V0A20 20 0 0 0 20 0V-50H52V0A52 52 0 0 1 -52 0Z', '#d8433a')}<rect x="-52" y="-62" width="32" height="24" fill="#e8ecf2"/><rect x="20" y="-62" width="32" height="24" fill="#e8ecf2"/></g>` + cara('M186 172H238A12 12 0 0 1 238 196H180A18 18 0 0 1 180 160H232', '#cfd6e2', 6) + sipka(300, 196, 300, 120, ZEL, 6, 1.2) + sipka(120, 130, 120, 206, CERV, 6, 1.2), 'nsl'),
  cim: karta('Země a Měsíc, mezi nimi otazník', hvezdicky(420, 280, 26, [[150, 60, 290, 220]]) + zeme(88, 150, 56) + mesic(350, 120, 24) + cara('M152 146H168M282 128H316', SEDA, 5) + text(224, 178, '?', '#fff', 'middle', obrysTma(110)), 'nci'),
};

// ---------- zápis a pracovní list: čtyři výstřely z Newtonova děla ----------
const strela = (v, X, Y, R, kam) => { const s = vystrel(v), b = [], k = R / RZ; let p = null; for (const [x, y, t] of s.body) { const q = [X + x * k, Y - y * k]; if (!kam(q)) break; if (!p || Math.hypot(q[0] - p[0], q[1] - p[1]) > 5 || t === s.doba) { b.push(q); p = q; } } return b; };
const delo = (X, Y, R) => tvar(`M${X - 26} ${Y - R + 6}L${X} ${f1(Y - R * 1.0314)}L${X + 26} ${Y - R + 6}Z`, '#9a8c7c') + `<rect x="${X - 32}" y="${f1(Y - R * 1.0314 - 12)}" width="40" height="14" rx="5" fill="#dfe5ee"/>`;
export const obrZapis = () => { const X = 300, Y = 460, R = 205, vse = (q) => q[0] < 690 && q[1] < 700; return svg(700, 800, 'Newtonovo dělo: pomalá koule dopadne, při 7,9 km/s oblétá Zemi, při 11,2 km/s odletí', orez('m-zap', 700, 800, `${platno(700, 800)}${hvezdicky(700, 800, 40, [[230, 90, 700, 330], [0, 660, 700, 800]])}${zeme(X, Y, R)}` + [[6, CERV], [7.9, ZEL], [11.2, '#c9a6ff']].map(([v, b]) => cara(lom(strela(v, X, Y, R, vse)), b, 7)).join('') + delo(X, Y, R) + text(400, 190, `11,2${NB}km/s`, '#c9a6ff', 'start', vel(40, TUK)) + text(400, 236, 'odletí', '#c9a6ff', 'start', vel(34)) + text(300, 728, `7,9${NB}km/s: krouží dokola`, ZEL, 'middle', vel(40, TUK)) + text(300, 776, 'pomalejší spadne', CERV, 'middle', vel(36)))); };
export const obrList = () => { const X = 560, Y = 254, R = 165, vse = (q) => q[0] < 1210 && q[1] < 452, P = [[6, CERV, 'A', 604, 66], [7.5, ORANZ, 'B', 750, 178], [7.9, ZEL, 'C', 344, 270], [11.2, '#c9a6ff', 'D', 1010, 300]]; return svg(1240, 460, 'Z vysoké hory na Zemi letí čtyři koule A, B, C a D, každá rychleji než ta předchozí', orez('m-lis', 1240, 460, `${platno(1240, 460)}${zeme(X, Y, R)}` + [...P].reverse().map(([v, b]) => { const s = strela(v, X, Y, R, vse), z = s[s.length - 1]; return cara(lom(s), b, v < 7.6 ? 9 : 6) + (v < 7.6 ? kruh(z[0], z[1], 10, b) : ''); }).join('') + delo(X, Y, R) + P.map(([, b, p, x, y]) => text(x, y, p, b, 'middle', obrysTma(48))).join(''))); };
