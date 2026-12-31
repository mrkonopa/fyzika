import { svg, cara, tvar, kruh, text, sipka, rada, f1 } from '../../spolecne/kod/kresby.js';
import { cislo, rgb, HVEZDY, tiha, tlak, doba, vykon, polomer, teplota, konec, VESMIR, SVETLO, rok, jas, chveni } from './vypocet.js';
import { HVEZDY as OBLOHA } from './obloha.js';

const TMA = '#0b1222', TUK = 'font-weight="700"', NB = '\u00a0', ZLUTA = '#ffd23f', SVE = '#c9d6e8', INK = '#15233b', MODRA = '#8fc0ff', ORANZ = '#ffb066', CERV = '#ff6a4a', SEDA = '#8ea0bf', ZEL = '#7be0a4';
const vel = (n, dal = '') => `style="font-size:${n}px" ${dal}`, obrysTma = (n) => vel(n, `class="obrys-tma" ${TUK}`), nah = (i) => { const q = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return q - Math.floor(q); };
const hvezdicky = (w, h, n = 40, mimo = [], fix = 0) => rada(n, (i) => { const x = nah(i + fix) * w, y = nah(i * 3 + 71 + fix) * h; return mimo.some(([a, b, c, d]) => x > a && x < c && y > b && y < d) ? '' : kruh(x, y, 1.4 + (i % 3) * 0.7, SVE); });
const orez = (id, w, h, o, r = 14) => `<defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${o}</g>`, platno = (w, h, b = TMA) => `<rect width="${w}" height="${h}" fill="${b}"/>`;
const obraz = (soubor, x, y, w, h, dal = '') => `<image href="${soubor}" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" ${dal}/>`, zeme = (x, y, r) => obraz('../mesic/data/koule-zeme.webp', x - r, y - r, 2 * r, 2 * r);
const zar = (id, b, o = 0.9) => `<radialGradient id="${id}"><stop offset="0" stop-color="${b}" stop-opacity="${o}"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient>`;
// svítící koule: jasný střed, barva, měkká záře
const slunko = (id, x, y, r, b, zare = 1.7) => `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".45" stop-color="${b}"/><stop offset="1" stop-color="${b}"/></radialGradient>${zar(`${id}z`, b, 0.55)}</defs><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * zare)}" fill="url(#${id}z)"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})"/>`;

// ---------- skutečná obloha z katalogu ----------
// barevný index → teplota (Ballesteros 2012) → barva; střed výřezu a kolik bodů kresby má stupeň
const teplotaBV = (bv) => 4600 * (1 / (0.92 * bv + 1.7) + 1 / (0.92 * bv + 0.62)) - 273;
export const naMape = (ra, de, [ra0, de0, k, X, Y]) => [X - (ra - ra0) * Math.cos((de * Math.PI) / 180) * k, Y - (de - de0) * k];
const HR = { betelgeuze: 2061, rigel: 1713, sirius: 2491, prokyon: 2943, bellatrix: 1790, saiph: 2004, pas1: 1852, pas2: 1903, pas3: 1948, hlava: 1879 };
export const poloha = (co, mapa) => { const h = OBLOHA.find((q) => q[4] === HR[co]); return naMape(h[0], h[1], mapa); };
const obloha = (mapa, w, h, { zvetsi = 1, mez = 4.9, zar: z = true } = {}) => OBLOHA.filter((q) => q[2] <= mez).map(([ra, de, m, bv]) => { const [x, y] = naMape(ra, de, mapa); if (x < -20 || x > w + 20 || y < -20 || y > h + 20) return ''; const r = Math.max(1.5, 8.6 * 10 ** (-0.13 * m)) * zvetsi, b = rgb(Math.max(3000, teplotaBV(bv))); return `${z && m < 2.3 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 2.6)}" fill="${b}" opacity=".2"/>` : ''}${kruh(x, y, r, b)}`; }).join('');
const spojnice = (mapa, b = '#5f7196', w = 3) => [['betelgeuze', 'bellatrix', 'pas1', 'rigel', 'saiph', 'pas3', 'betelgeuze', 'hlava', 'bellatrix'], ['pas1', 'pas2', 'pas3']].map((c) => cara(`M${c.map((k) => poloha(k, mapa).map(f1).join(' ')).join('L')}`, b, w, 'opacity=".75"')).join('');

// ---------- 1 zimní obloha ----------
const NEBE = [90.5, -3.4, 16.4, 660, 252];
export const otazka = (znam) => { const b = poloha('betelgeuze', NEBE), r = poloha('rigel', NEBE), s = poloha('sirius', NEBE), p = poloha('prokyon', NEBE), jm = (q, t, x, y, a, c) => text(q[0] + x, q[1] + y, t, c, a, obrysTma(34));
  return svg(1320, 510, znam ? 'Zimní obloha, rudá Betelgeuze má 3 200 stupňů, modrobílý Rigel 11 800' : 'Zimní obloha se souhvězdím Orion, jedna hvězda je rudá a druhá modrobílá', orez('o-ota', 1320, 510, `${platno(1320, 510)}<defs><linearGradient id="o-obz" x1="0" x2="0" y1="0" y2="1"><stop offset=".5" stop-color="#1b2a4a" stop-opacity="0"/><stop offset="1" stop-color="#2a4066" stop-opacity=".8"/></linearGradient></defs>${platno(1320, 510, 'url(#o-obz)')}${spojnice(NEBE)}${obloha(NEBE, 1320, 510)}<path d="M0 510V486L40 470L70 484L104 456L136 482L190 474L214 440L240 478L320 488L350 462L382 488L520 494L600 490L700 496L820 490L900 494L960 470L988 488L1040 452L1078 486L1150 480L1180 448L1214 482L1270 470L1320 484V510Z" fill="#05080f"/>`
    + jm(b, 'Betelgeuze', -24, 4, 'end', rgb(3200)) + jm(r, 'Rigel', 24, 14, 'start', rgb(12000)) + jm(s, 'Sirius', 26, 8, 'start', '#fff') + jm(p, 'Prokyon', 24, 10, 'start', '#fff') + text(660 + 250, 60, 'Orion', SVE, 'start', obrysTma(34))
    + (znam ? text(b[0] - 24, b[1] + 46, `asi 3${NB}200${NB}°C`, ZLUTA, 'end', obrysTma(34)) + text(r[0] + 24, r[1] + 54, `asi 12${NB}000${NB}°C`, ZLUTA, 'start', obrysTma(34)) : ''))); };

// ---------- 3 rovnováha: stlačená nebo roztažená koule plynu ----------
export function rovnovaha(x, n, u = 0) {
  const X = 560, Y = 460, R = 212 * x, g = 92 * tiha(x), p = 92 * tlak(x), smer = [0, 60, 120, 180, 240, 300], klid = Math.abs(x - 1) < 0.015 && Math.abs(u) < 0.02; let o = platno(1120, 905) + hvezdicky(1120, 905, 40, [[180, 20, 940, 830], [0, 790, 1120, 905]], 5);
  o += slunko('r-hv', X, Y, R, rgb(5500 / x ** 0.25), 1.45) + `<circle cx="${X}" cy="${Y}" r="${f1(R * 0.3)}" fill="#fff" opacity=".85"/>` + text(X, Y + 12, 'jádro', INK, 'middle', vel(30, TUK));
  if (n > 0) o += smer.map((a) => { const c = Math.cos(((a + 14) * Math.PI) / 180), s = Math.sin(((a + 14) * Math.PI) / 180); return `<g class="tiha">${sipka(X + c * (R + 24 + g), Y + s * (R + 24 + g), X + c * (R + 16), Y + s * (R + 16), MODRA, 13, 1.9)}</g>`; }).join('');
  if (n > 1) o += smer.map((a) => { const c = Math.cos(((a - 14) * Math.PI) / 180), s = Math.sin(((a - 14) * Math.PI) / 180); return `<g class="tlak">${sipka(X + c * (R + 16), Y + s * (R + 16), X + c * (R + 24 + p), Y + s * (R + 24 + p), ORANZ, 13, 1.9)}</g>`; }).join('');
  o += (n > 0 ? text(24, 856, 'gravitace dovnitř', MODRA, 'start', obrysTma(38)) : '') + (n > 1 ? text(1096, 856, 'tlak ven', ORANZ, 'end', obrysTma(38)) : '') + (n > 2 || Math.abs(x - 1) > 0.015 ? text(X, 64, klid ? 'v rovnováze' : tlak(x) > tiha(x) ? 'tlak vyhrává, roztáhne se' : 'gravitace vyhrává, smrští se', klid ? ZEL : ZLUTA, 'middle', obrysTma(38)) : '');
  return svg(1120, 905, 'Hvězda v řezu: gravitace ji tlačí dovnitř, tlak horkého plynu ven', orez('o-rov', 1120, 905, o));
}

// ---------- 6 jak dlouho hvězda žije ----------
const jedna = (x) => { const d = 10 ** Math.floor(Math.log10(x)); return Math.round(x / d) * d; };
export const leta = (x) => { const q = jedna(x), c = (k, a, b, d) => { const n = Math.round(q / k); return `${cislo(n)}${NB}${n === 1 ? a : n < 5 ? b : d}`; }; return q >= 1e12 ? `${c(1e12, 'bilion', 'biliony', 'bilionů')} let` : q >= 1e9 ? `${c(1e9, 'miliarda', 'miliardy', 'miliard')} let` : `${c(1e6, 'milion', 'miliony', 'milionů')} let`; };
export const KONCE = { trpaslik: 'bílý trpaslík', neutronova: 'neutronová hvězda', dira: 'černá díra' };
export const osaX = (let_) => 90 + ((Math.log10(let_) - 6) / 7) * 940;
export function zivotnost(m) {
  const t = Math.max(2700, teplota(m)), b = rgb(t), R = 54 * polomer(m) ** 0.5, d = doba(m), k = konec(m); let o = platno(1120, 905) + hvezdicky(1120, 520, 46, [[60, 30, 1090, 480]], 9);
  o += slunko('z-ona', 330, 236, R, b) + (m === 1 ? '' : slunko('z-slu', 760, 236, 54, rgb(5500)) + text(760, 356, 'Slunce', SVE, 'middle', vel(32, TUK))) + text(330, 478, m === 1 ? 'Slunce' : `${cislo(m, m % 1 ? 1 : 0)}${NB}× hmotnost Slunce`, '#fff', 'middle', obrysTma(38));
  o += text(90, 560, 'jak dlouho svítí', SVE, 'start', vel(32, TUK)) + `<rect x="90" y="590" width="940" height="46" rx="23" fill="#1a2742"/><rect class="zije" x="90" y="590" width="${f1(Math.max(46, Math.min(940, osaX(d) - 90)))}" height="46" rx="23" fill="${b}"/>` + [[1e6, `1${NB}mil.`], [1e8, `100${NB}mil.`], [1e10, `10${NB}mld.`], [1e12, `1${NB}bilion`]].map(([q, s]) => `${cara(`M${f1(osaX(q))} 644V658`, SVE, 4)}${text(osaX(q), 692, s, SVE, q === 1e6 ? 'middle' : 'middle', vel(28, TUK))}`).join('');
  o += cara(`M${f1(osaX(VESMIR))} 578V648`, '#fff', 5) + text(osaX(VESMIR) + 8, 566, 'stáří vesmíru', '#fff', 'start', vel(28, TUK));
  o += text(90, 798, 'na konci zbude', SVE, 'start', vel(32, TUK)) + text(90, 852, KONCE[k], ZLUTA, 'start', vel(44, TUK)) + (k === 'trpaslik' ? slunko('z-kon', 960, 806, 22, '#eaf2ff', 2.6) : k === 'neutronova' ? `<g transform="translate(960 806)">${tvar('M0 0L-120 -30V30Z', 'rgb(143 192 255 / .45)')}${tvar('M0 0L120 -30V30Z', 'rgb(143 192 255 / .45)')}</g>${kruh(960, 806, 17, MODRA, '#fff', 3)}` : `<circle cx="960" cy="806" r="50" fill="none" stroke="${ORANZ}" stroke-width="9"/>${kruh(960, 806, 40, '#000')}`);
  return svg(1120, 905, `Hvězda ${m} krát hmotnější než Slunce svítí asi ${leta(d).replace(/\u00a0/g, ' ')}`, orez('o-ziv', 1120, 905, o));
}

// ---------- 8 světlo z minulosti ----------
export const TEHDY = { proxima: 'chodili jste o čtyři třídy níž', sirius: 'bylo vám asi šest', vega: 'ještě jste nebyli na světě', polarka: 'v Praze vládl Rudolf II.', rigel: 'v Čechách vládli Přemyslovci' };
export function svetlo(i, n, k, ted) {
  const X = (ly) => 210 + ((Math.log10(ly) - 0.5) / 2.6) * 850, id = SVETLO[i], h = HVEZDY[id], y = (j) => 190 + [180, 20, 150, 0, 60][j]; let o = `<defs>${zar('s-pap', ZLUTA, 0.95)}</defs>${platno(1120, 905)}${hvezdicky(1120, 520, 40, [[60, 90, 1090, 480]], 14)}`;
  o += zeme(110, 270, 62) + text(110, 382, 'Země', '#fff', 'middle', vel(32, TUK));
  SVETLO.forEach((q, j) => { const x = X(HVEZDY[q].ly), on = j === i && n > 0; o += `${cara(`M${f1(x)} ${y(j) + 26}V430`, on ? '#fff' : '#3b4a68', on ? 4 : 3, on ? '' : 'stroke-dasharray="6 10"')}${kruh(x, y(j), on ? 22 : 13, rgb(HVEZDY[q].t))}${text(x, y(j) - 36, HVEZDY[q].jm.split(' ')[0], on ? '#fff' : SEDA, 'middle', obrysTma(on ? 36 : 29))}`; });
  o += cara('M180 430H1080', '#5f7196', 4) + [10, 100, 1000].map((q) => `${cara(`M${f1(X(q))} 420V440`, SVE, 4)}${text(X(q), 478, `${cislo(q)}`, SVE, 'middle', vel(28, TUK))}`).join('') + text(630, 526, 'vzdálenost ve světelných rocích', SVE, 'middle', vel(28, TUK));
  if (n > 0) { const x = X(h.ly), a = [x + (172 - x) * k, y(i) + (270 - y(i)) * k]; o += `${cara(`M${f1(x)} ${y(i)}L172 270`, ZLUTA, 4, 'stroke-dasharray="4 14" opacity=".8"')}<circle class="paprsek" cx="${f1(a[0])}" cy="${f1(a[1])}" r="34" fill="url(#s-pap)"/>`; }
  o += `<rect x="60" y="560" width="1000" height="290" rx="22" fill="#16233f"/>` + (n > 0 ? text(560, 636, `světlo vyletělo asi v roce`, SVE, 'middle', vel(34, TUK)) + text(560, 738, rok(id, ted), ZLUTA, 'middle', vel(96, TUK)) + text(560, 812, TEHDY[id], '#fff', 'middle', vel(38, TUK)) : text(560, 720, 'Kdy vyletělo světlo, které vidíš dnes?', '#fff', 'middle', vel(38, TUK)));
  return svg(1120, 905, `Světlo z hvězdy ${h.jm} letí na Zemi ${cislo(h.ly)} let`, orez('o-sve', 1120, 905, o));
}

// ---------- 9 blikání ----------
const VRSTEV = 5;
export function blikani(co, neklid, cas) {
  const vz = co !== 'vesmir', mnoho = co === 'planeta' ? 7 : 1, EX = 330, EY = 790, q = jas(co, neklid, cas), zdroj = co === 'planeta' ? 46 : 0; let o = platno(1120, 905) + hvezdicky(620, 220, 18, [[200, 20, 580, 190]], 21);
  if (vz) o += rada(VRSTEV, (i) => { const y = 300 + i * 82, d = Array.from({ length: 13 }, (_, j) => { const x = j * 54, yy = y + 13 * neklid * Math.sin(j * 1.1 + i * 2 + cas * (0.7 + i * 0.13)); return `${j ? 'L' : 'M'}${x} ${f1(yy)}`; }).join(''); return `<path d="${d}V710H0Z" fill="${['#1c335c', '#223d6b', '#29487a', '#305389', '#375e98'][i]}"/>`; }) + text(24, 350, 'vzduch', SVE, 'start', obrysTma(34));
  // paprsky: na každé vrstvě kousek uhnou
  for (let j = 0; j < mnoho; j++) { const x0 = EX + (mnoho > 1 ? (j / (mnoho - 1) - 0.5) * 2 * zdroj * 0.85 : 0), b = [[x0, 110]]; for (let i = 0; i <= VRSTEV; i++) { const f = (i + 0.4) / (VRSTEV + 0.4); b.push([x0 + (EX - x0) * f + (vz ? 40 * neklid * chveni(j * 5 + i + 1, cas) * Math.sin(Math.PI * f) : 0), 300 + i * 82]); } b.push([EX, EY - 30]); o += cara(`M${b.map((z) => z.map(f1).join(' ')).join('L')}`, ZLUTA, mnoho > 1 ? 4 : 6, `class="paprsek" opacity="${mnoho > 1 ? 0.7 : 0.95}"`); }
  o += (co === 'planeta' ? kruh(EX, 96, zdroj, '#e6c79a', '#fff', 3) + cara(`M${EX - 42} 82H${EX + 42}M${EX - 43} 108H${EX + 43}`, '#c49a66', 7) : kruh(EX, 96, 9, '#fff')) + text(EX + 70, 108, co === 'planeta' ? 'Jupiter' : 'hvězda', '#fff', 'start', obrysTma(34));
  o += `<g transform="translate(${EX} ${EY})">${tvar('M-72 0Q0 -58 72 0Q0 58 -72 0Z', '#fff', INK, 4)}${kruh(0, 0, 25, '#3f7fd0')}${kruh(0, 0, 12, INK)}</g>` + text(EX + 90, EY + 12, 'oko', '#fff', 'start', obrysTma(34)) + (vz ? '' : text(24, 350, 'žádný vzduch', SVE, 'start', obrysTma(34)));
  // vpravo: jak to vypadá a záznam jasu za poslední 4 sekundy
  const gx = 700, gy = 620, r = co === 'planeta' ? 34 : 15; o += `<rect x="676" y="40" width="404" height="330" rx="20" fill="#05080f"/><g class="vidis"><circle cx="878" cy="190" r="${f1(r * (co === 'planeta' ? 1.3 + 0.9 * q : 1.6 + 2.2 * q))}" fill="${co === 'planeta' ? '#e6c79a' : '#fff'}" opacity="${f1(Math.min(0.5, 0.18 * q))}"/><circle cx="878" cy="190" r="${f1(r * (0.55 + 0.45 * q))}" fill="${co === 'planeta' ? '#f0d9b5' : '#fff'}" opacity="${f1(Math.min(1, 0.25 + 0.7 * q))}"/></g>` + text(878, 338, 'co vidíš', SVE, 'middle', vel(34, TUK));
  const bod = (i) => [gx + i * 4.5, gy + 150 - 105 * Math.min(2, jas(co, neklid, cas - (80 - i) * 0.05))]; o += `<rect x="676" y="430" width="404" height="390" rx="20" fill="#16233f"/>` + cara(`M${Array.from({ length: 81 }, (_, i) => bod(i).map(f1).join(' ')).join('L')}`, ZLUTA, 6, 'class="graf"') + text(878, 484, 'jasnost v čase', SVE, 'middle', vel(34, TUK));
  return svg(1120, 905, `Světlo ${co === 'planeta' ? 'planety' : 'hvězdy'} ${vz ? 'prochází neklidným vzduchem' : 'mimo vzduch'} do oka`, orez('o-bli', 1120, 905, o));
}

// ---------- karty ----------
const karta = (popis, o, b = TMA) => svg(420, 280, popis, orez(`k-${popis.length}-${popis.charCodeAt(0)}-${popis.charCodeAt(5)}`, 420, 280, platno(420, 280, b) + o));
const mesto = (y, b = '#05080f') => `<path d="M0 280V${y}H40V${y - 34}H78V${y + 6}H120V${y - 52}H156V${y}H210V${y - 22}H262V${y + 10}H300V${y - 60}H330V${y - 6}H372V${y - 30}H420V280Z" fill="${b}"/>`;
const tecky = (n, fix, w = 210, x0 = 0) => rada(n, (i) => kruh(x0 + 6 + nah(i + fix) * (w - 12), 8 + nah(i * 7 + fix + 3) * 196, 1.2 + (i % 4) * 0.5, '#fff'));
export const ZAJIMAVE = {
  dvoj: karta('Dvě hvězdy krouží kolem společného středu', `<ellipse cx="210" cy="140" rx="150" ry="62" fill="none" stroke="#5f7196" stroke-width="3" stroke-dasharray="8 9"/><ellipse cx="210" cy="140" rx="62" ry="26" fill="none" stroke="#5f7196" stroke-width="3" stroke-dasharray="8 9"/>${slunko('k-dv1', 158, 128, 46, '#ffe08a')}${slunko('k-dv2', 340, 172, 24, '#ff9a5c')}${cara('M203 140H217M210 133V147', '#fff', 4)}`),
  cipy: karta('Kreslená pěticípá hvězda a skutečná kulatá', `${tvar(`M${Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 30 : 74, a = (i * 36 - 90) * Math.PI / 180; return `${f1(108 + r * Math.cos(a))} ${f1(140 + r * Math.sin(a))}`; }).join('L')}Z`, ZLUTA)}${cara('M42 74L174 206M174 74L42 206', CERV, 12)}${slunko('k-cip', 312, 140, 58, '#ffe08a', 1.6)}`),
  kolik: karta('Obloha nad horami a nad městem', `<rect x="210" width="210" height="280" fill="#3a3f5c"/>${tecky(150, 5)}${tecky(14, 90, 210, 210)}<path d="M0 280V232L52 176L92 214L140 158L210 226V280Z" fill="#05080f"/><path d="M210 280V212H238V186H266V222H292V166H322V216H352V196H384V226H420V280Z" fill="#05080f"/>${rada(9, (i) => `<rect x="${220 + i * 22}" y="${238 + (i % 2) * 16}" width="8" height="10" fill="#ffd98a"/>`)}${cara('M210 0V280', '#fff', 4)}`),
  den: karta('Ve dne hvězdy přezáří Slunce', `<rect width="420" height="280" fill="#7db9ec"/>${rada(34, (i) => kruh(12 + nah(i + 3) * 396, 10 + nah(i * 5 + 8) * 180, 2.4, '#fff')).replace('<circle', '<g opacity=".38"><circle')}</g>${slunko('k-den', 326, 76, 40, '#ffe27a', 1.9)}<path d="M0 280V232Q110 196 220 226T420 214V280Z" fill="#4f8f4a"/>`),
};
const MAPA = [84.5, -0.8, 11.4, 210, 142], MAPAS = [90, -6.2, 8.4, 196, 132];
export const TIPY = {
  orion: karta('Souhvězdí Orion s třemi hvězdami v pase', `${spojnice(MAPA, '#8ea0bf', 3)}${obloha(MAPA, 420, 280, { zvetsi: 0.8, mez: 4.2 })}<ellipse cx="${f1(poloha('pas2', MAPA)[0])}" cy="${f1(poloha('pas2', MAPA)[1])}" rx="44" ry="22" fill="none" stroke="${ZLUTA}" stroke-width="5" transform="rotate(40 ${poloha('pas2', MAPA).map(f1).join(' ')})"/>${text(318, 96, 'pás', ZLUTA, 'middle', obrysTma(30))}${cara('M294 104L262 128', ZLUTA, 4)}`),
  barvy: karta('Betelgeuze a Rigel zblízka', `${slunko('k-bet', 112, 116, 50, rgb(3200))}${slunko('k-rig', 308, 116, 50, rgb(12000))}${text(112, 252, 'Betelgeuze', '#fff', 'middle', obrysTma(29))}${text(308, 252, 'Rigel', '#fff', 'middle', obrysTma(29))}`),
  sirius: karta('Pás Orionu ukazuje k Siriovi', (() => { const p = poloha('pas2', MAPAS), s = poloha('sirius', MAPAS), d = Math.hypot(s[0] - p[0], s[1] - p[1]), e = [(s[0] - p[0]) / d, (s[1] - p[1]) / d]; return `${spojnice(MAPAS, '#5f7196', 2)}${obloha(MAPAS, 420, 280, { zvetsi: 0.75, mez: 4 })}${sipka(p[0] + e[0] * 26, p[1] + e[1] * 26, s[0] - e[0] * 24, s[1] - e[1] * 24, ZLUTA, 5, 1)}${text(s[0] + 4, s[1] + 46, 'Sirius', '#fff', 'middle', obrysTma(30))}`; })()),
  planeta: karta('Jedna tečka se třpytí, druhá svítí klidně', `${tvar(`M${Array.from({ length: 16 }, (_, i) => { const r = i % 2 ? 14 : i % 4 ? 34 : 62, a = (i * 22.5 - 90) * Math.PI / 180; return `${f1(112 + r * Math.cos(a))} ${f1(112 + r * Math.sin(a))}`; }).join('L')}Z`, '#fff')}${kruh(308, 112, 36, '#f0d9b5')}${kruh(308, 112, 54, 'rgb(240 217 181 / .25)')}${text(112, 248, 'hvězda', '#fff', 'middle', obrysTma(29))}${text(308, 248, 'planeta', '#fff', 'middle', obrysTma(29))}`),
};
export const NEVIME = {
  betel: karta('Rudá hvězda a otazník', `${hvezdicky(420, 280, 18, [[60, 20, 400, 270]], 2)}${slunko('k-obr', 160, 142, 84, rgb(3200), 1.5)}${text(330, 172, '?', ZLUTA, 'middle', obrysTma(110))}`),
  prvni: karta('Dalekohled hledá první hvězdy', `${rada(26, (i) => kruh(20 + nah(i + 4) * 380, 16 + nah(i * 3 + 2) * 150, 1.6 + (i % 3), i % 3 ? '#ff9a7a' : '#ffd0b0'))}<g transform="translate(210 214) rotate(-32)">${tvar('M-92 -20H60V20H-92Z', '#dfe6ef')}${tvar('M60 -28H92V28H60Z', '#aebccd')}${tvar('M-116 -12H-92V12H-116Z', '#aebccd')}</g>${tvar('M192 226L150 280H176L208 238L240 280H266L224 226Z', '#8d9aa8')}${slunko('k-prv', 336, 74, 13, MODRA, 3)}`),
  pisek: karta('Hrst písku a hvězdy', `${rada(60, (i) => kruh(10 + nah(i + 11) * 400, 8 + nah(i * 3 + 9) * 128, 1.4 + (i % 3) * 0.7, '#fff'))}<path d="M0 280V214Q90 170 190 196T420 178V280Z" fill="#e2c489"/>${rada(80, (i) => kruh(8 + nah(i + 31) * 404, 222 + nah(i * 3 + 5) * 52, 2.6, i % 2 ? '#c9a566' : '#f3dfb2'))}`),
};

// ---------- zápis a pracovní list: dvě cesty hvězdy ----------
const MLHA = (x, y) => `<g>${[[-34, 6, 34, '#c4557a'], [22, -12, 38, '#6d74d6'], [44, 18, 26, '#c4557a'], [-6, 22, 32, '#8a5fc0']].map(([a, b, r, c]) => `<circle cx="${x + a}" cy="${y + b}" r="${r}" fill="${c}" opacity=".7"/>`).join('')}${[[-20, -6], [10, 14], [30, -16], [-40, 16]].map(([a, b]) => kruh(x + a, y + b, 3, '#fff')).join('')}</g>`;
const vybuch = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${tvar(`M${Array.from({ length: 24 }, (_, i) => { const r = i % 2 ? 34 : 60 + (i % 4) * 7, a = i * 15 * Math.PI / 180; return `${f1(r * Math.cos(a))} ${f1(r * Math.sin(a))}`; }).join('L')}Z`, ORANZ)}${kruh(0, 0, 22, '#fff')}</g>`;
const pulsarek = (x, y) => `<g transform="translate(${x} ${y})">${tvar('M0 0L-58 -15V15Z', 'rgb(143 192 255 / .5)')}${tvar('M0 0L58 -15V15Z', 'rgb(143 192 255 / .5)')}${kruh(0, 0, 13, MODRA, '#fff')}</g>`;
function cesty(pis, vyska) {
  const s = (a, b, c, d) => sipka(a, b, c, d, SVE, 5, 1); let o = platno(1240, vyska) + hvezdicky(1240, vyska, 30, [[20, 20, 1220, vyska - 10]], 6);
  o += MLHA(110, 200) + slunko('c-mal', 370, 100, 30, '#ffe08a') + slunko('c-obr', 620, 100, 60, CERV, 1.35) + `<circle cx="860" cy="94" r="54" fill="none" stroke="#4fc7bb" stroke-width="14" opacity=".55"/>${kruh(860, 94, 13, '#fff')}` + slunko('c-vel', 370, 300, 46, MODRA) + slunko('c-vob', 620, 300, 74, CERV, 1.25);
  o += vybuch(860, 300) + pulsarek(1100, 252) + `<circle cx="1090" cy="360" r="28" fill="none" stroke="${ORANZ}" stroke-width="6"/>${kruh(1090, 360, 22, '#000')}`;
  o += s(190, 160, 310, 116) + s(190, 240, 296, 280) + s(424, 100, 530, 100) + s(704, 98, 780, 95) + s(446, 300, 524, 300) + s(716, 300, 772, 300) + s(946, 282, 1022, 262) + s(946, 322, 1036, 348);
  return svg(1240, vyska, 'Vývoj málo a velmi hmotné hvězdy', orez(`o-c${vyska}`, 1240, vyska, o + pis));
}
const pop = (x, y, t, b = '#fff', a = 'middle') => text(x, y, t, b, a, obrysTma(29));
// do sešitu totéž svisle, aby byly nápisy velké
export function obrZapis() {
  const s = (a, b, c, d) => sipka(a, b, c, d, SVE, 6, 1.1), q = (x, y, w, a = 'start') => text(x, y, w, '#fff', a, obrysTma(30)); let o = platno(700, 800) + hvezdicky(700, 800, 34, [[20, 0, 700, 800]], 6);
  o += MLHA(230, 62) + slunko('y-mal', 78, 236, 30, '#ffe08a') + slunko('y-obr', 78, 404, 48, CERV, 1.3) + `<circle cx="78" cy="574" r="46" fill="none" stroke="#4fc7bb" stroke-width="13" opacity=".55"/>${kruh(78, 574, 13, '#fff')}` + slunko('y-vel', 410, 236, 42, MODRA, 1.5) + slunko('y-vob', 410, 404, 58, CERV, 1.2);
  o += vybuch(410, 574, 0.86) + pulsarek(262, 712) + `<circle cx="566" cy="712" r="26" fill="none" stroke="${ORANZ}" stroke-width="6"/>${kruh(566, 712, 20, '#000')}`;
  o += s(172, 104, 104, 190) + s(296, 104, 376, 184) + s(78, 280, 78, 340) + s(78, 464, 78, 514) + s(410, 292, 410, 334) + s(410, 474, 410, 506) + s(366, 632, 300, 686) + s(456, 632, 534, 690);
  return svg(700, 800, 'Život hvězdy jako Slunce a velmi hmotné hvězdy', orez('o-zap', 700, 800, o + q(330, 74, 'mlhovina') + q(130, 248, 'jako Slunce') + q(140, 416, 'červený obr') + q(140, 586, 'bílý trpaslík') + q(462, 248, 'velmi hmotná') + q(484, 416, 'veleobr') + q(486, 586, 'supernova') + q(262, 776, 'neutronová hvězda', 'middle') + q(566, 776, 'černá díra', 'middle')));
}
const znak = (x, y, t) => `${kruh(x, y, 27, ZLUTA, INK, 3)}${text(x, y + 12, t, INK, 'middle', vel(34, TUK))}`;
export const obrList = () => cesty(znak(110, 306, 'A') + pop(370, 176, 'jako Slunce') + znak(706, 176, 'B') + znak(948, 150, 'C') + pop(370, 398, 'velmi hmotná') + pop(620, 414, 'veleobr') + znak(860, 404, 'D') + znak(1194, 252, 'E') + znak(1160, 380, 'F'), 450);
