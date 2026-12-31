import { svg, cara, tvar, kruh, text, sipka, rada, f1 } from '../../spolecne/kod/kresby.js';
import { cislo, pohled, MISTA, KULICKA, MIC, MIC_DAL, zdaVelka, pomer, HRANICE, BLIZKO, DALEKO, PRISTE } from './vypocet.js';

const TMA = '#0b1222', TUK = 'font-weight="700"', NB = '\u00a0', ZLUTA = '#ffd23f', MODRA = '#8fd0f0', SVE = '#c9d6e8', CERV = '#ff7a5c', INK = '#15233b', ORANZ = '#ffb03a';
const vel = (n, dal = '') => `style="font-size:${n}px" ${dal}`, obrysTma = (n) => vel(n, `class="obrys-tma" ${TUK}`), nah = (i) => { const q = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return q - Math.floor(q); };
const hvezdy = (w, h, n = 40, mimo = [], fix = 0) => rada(n, (i) => { const x = nah(i + fix) * w, y = nah(i * 3 + 71 + fix) * h; return mimo.some(([a, b, c, d]) => x > a && x < c && y > b && y < d) ? '' : kruh(x, y, 1.4 + (i % 3) * 0.7, '#c9d6e8'); });
const orez = (id, w, h, o, r = 14) => `<defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${o}</g>`, platno = (w, h, b = TMA) => `<rect width="${w}" height="${h}" fill="${b}"/>`;
const obraz = (soubor, x, y, w, h, dal = '') => `<image href="${soubor}" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" ${dal}/>`, koule = (k, x, y, r, dal = '') => obraz(k === 'mesic' ? '../mesic/data/koule-mesic.webp' : '../mesic/data/koule-zeme.webp', x - r, y - r, 2 * r, 2 * r, dal);
const michej = (a, b, k) => `rgb(${[0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * Math.max(0, Math.min(1, k)))).join(' ')})`;
// Slunce, ze kterého Měsíc ukousl: q.x, q.y a q.R jsou v poloměrech Slunce
const slunce = (id, x, y, r, q, barva = ORANZ) => `<defs><mask id="${id}"><rect x="${f1(x - 2 * r)}" y="${f1(y - 2 * r)}" width="${f1(4 * r)}" height="${f1(4 * r)}" fill="#fff"/>${kruh(x + q.x * r, y - q.y * r, q.R * r, '#000')}</mask></defs><g mask="url(#${id})">${kruh(x, y, r, barva)}</g>`;
const KORONA = 0.414, korona = (x, y, r) => { const w = r / KORONA; return obraz('data/korona.webp', x - w, y - w, 2 * w, 2 * w); }; // poloměr Měsíce na snímku je 0,414 poloviny obrázku

// ---------- 1 co ukouslo Slunce ----------
const DOMY = 'M0 510V392Q120 372 210 388L236 388V356L262 330L288 356V386H330V362L352 342L374 362V384Q470 366 560 380V350H574V296L590 252L606 296V350H650V382Q760 400 850 380L872 380V352L896 330L920 352V378H956V346L984 320L1012 346V376Q1140 352 1320 384V510Z';
export function otazka(znam) {
  const q = pohled(MISTA.praha, 20.197), X = 660, Y = 172, r = 104;
  const o = `<defs><linearGradient id="z-vec" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3b4a86"/><stop offset=".45" stop-color="#a8628a"/><stop offset=".8" stop-color="#f08a4b"/></linearGradient></defs><rect width="1320" height="510" fill="url(#z-vec)"/>${slunce('z-ota', X, Y, r, q, '#ffe08a')}${znam ? `<circle cx="${f1(X + q.x * r)}" cy="${f1(Y - q.y * r)}" r="${f1(q.R * r)}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="12 10"/>` : ''}${tvar(DOMY, '#1b1c33')}${rada(9, (i) => `<rect x="${[250, 266, 344, 356, 884, 900, 972, 988, 586][i]}" y="${[364, 364, 370, 370, 358, 358, 352, 352, 356][i]}" width="8" height="11" fill="#ffd98a"/>`)}`;
  return svg(1320, 510, znam ? 'Večerní Slunce, dvě třetiny zakrývá Měsíc, jeho okraj je naznačený čárkovaně' : 'Večer nad vesnicí svítí jen tenký srpek Slunce', orez('o-ota', 1320, 510, o + (znam ? `${text(960, 238, 'Měsíc', '#fff', 'start', obrysTma(40))}${sipka(948, 226, X + q.x * r + q.R * r * 0.9, Y - q.y * r + 22, '#fff', 5, 1.2)}` : '') + text(1296, 484, 'Slunce je zvětšené', '#aab4d0', 'end', vel(29))));
}

// ---------- 4 pohled z různých míst ----------
const STRED = [560, 318], RV = 262, RSL = 132, STUPEN = 5.2, OBZOR = 818;
export function obloha(misto, t) {
  const q = pohled(MISTA[misto], t), [X, Y] = STRED, dole = q.vyska < -0.83, den = Math.max(0, Math.min(1, (q.vyska + 6) / 16)), jas = q.uplne ? 0 : 1 - 0.45 * q.cast ** 2, nebeNahore = michej([14, 22, 58], [84, 158, 226], den * jas), nebeDole = michej([30, 32, 74], den < 0.75 ? [246, 160, 92] : [176, 214, 240], (0.25 + 0.75 * den) * jas);
  const y = OBZOR - q.vyska * STUPEN, sx = 560, male = !dole && (q.uplne ? kruh(sx, y, 15, '#05070c') + `<circle cx="${sx}" cy="${f1(y)}" r="17" fill="none" stroke="#fff" stroke-width="5"/>` : slunce('z-mal', sx, y, 17, q, '#fff0b0'));
  let o = `<defs><linearGradient id="z-neb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${nebeNahore}"/><stop offset="1" stop-color="${nebeDole}"/></linearGradient><clipPath id="z-okno"><circle cx="${X}" cy="${Y}" r="${RV}"/></clipPath></defs><rect width="1120" height="${OBZOR}" fill="url(#z-neb)"/>${q.uplne ? hvezdy(1120, 780, 26, [[270, 30, 850, 610]], 5) : ''}<g class="male"><defs><clipPath id="z-obz"><rect width="1120" height="${OBZOR}"/></clipPath></defs><g clip-path="url(#z-obz)">${male || ''}</g></g><path d="M0 ${OBZOR}H1120V905H0Z" fill="${michej([14, 24, 26], [74, 122, 70], den * jas)}"/>`;
  o += text(24, 868, 'obzor', '#fff', 'start', obrysTma(30)) + (dole ? '' : text(sx + 40, Math.min(y + 10, OBZOR - 16), `Slunce ${cislo(Math.max(0, q.vyska), 0)}° nad obzorem`, '#fff', 'start', obrysTma(28)));
  o += `<circle cx="${X}" cy="${Y}" r="${RV}" fill="${q.uplne ? '#10193c' : '#05070c'}" stroke="#fff" stroke-width="7"/><g clip-path="url(#z-okno)">`;
  if (dole) o += '</g>' + text(X, Y + 14, 'Slunce zapadlo', '#fff', 'middle', vel(46, TUK));
  else if (q.uplne) o += `${korona(X + q.x * RSL, Y - q.y * RSL, q.R * RSL)}${kruh(X + q.x * RSL, Y - q.y * RSL, q.R * RSL, '#05070c')}</g>`;
  else o += `${slunce('z-vel', X, Y, RSL, q)}<circle class="mesic" cx="${f1(X + q.x * RSL)}" cy="${f1(Y - q.y * RSL)}" r="${f1(q.R * RSL)}" fill="none" stroke="#7d8aa5" stroke-width="3" stroke-dasharray="9 9"/></g>`;
  o += dole ? '' : text(X, Y - RV + 54, q.uplne ? 'bez brýlí' : 'přes brýle', q.uplne ? ZLUTA : SVE, 'middle', obrysTma(30));
  return svg(1120, 905, dole ? 'Slunce už zapadlo' : q.uplne ? 'Černý Měsíc a kolem něj koróna' : `Měsíc zakrývá ${Math.round(q.cast * 100)} procent Slunce`, orez('o-obl', 1120, 905, o));
}

// ---------- 5 kulička a míč ----------
const OKO = 120, CM = 2.05, BR = 17, MIC_X = 940, MIC_R = (BR * (MIC_X - OKO)) / ((MIC_DAL / MIC) * CM); // paprsek přes okraj kuličky padne na okraj míče právě tehdy, když ho kulička zakryje
export function proc(cm, n) {
  const x = OKO + cm * CM, zda = zdaVelka(cm), Y = 300, r = BR, uh = r / (x - OKO), konec = MIC_X, rs = 82, R = rs * zda;
  let o = `${platno(1120, 905, '#dcecf8')}<path d="M0 452H1120V560H0Z" fill="#a9cf8e"/>${cara(`M${f1(OKO)} ${Y}L${f1(konec)} ${f1(Y - uh * (konec - OKO))}M${f1(OKO)} ${Y}L${f1(konec)} ${f1(Y + uh * (konec - OKO))}`, '#5d6f8c', 3, 'stroke-dasharray="10 9"')}`;
  if (n > 1) o += `${kruh(MIC_X, Y, MIC_R, '#ffd23f', '#d99a1e', 5)}${text(MIC_X, Y - 4, 'míč', INK, 'middle', vel(32, TUK))}${text(MIC_X, Y + 32, `${MIC}${NB}m`, INK, 'middle', vel(32, TUK))}<g fill="none" stroke="#5d6f8c" stroke-width="6"><path d="M712 414l-14 72M736 414l-14 72" stroke="#fff" stroke-width="14"/><path d="M706 414l-14 72M742 414l-14 72" stroke="#5d6f8c" stroke-width="5"/></g>${text(724, 528, `míč je ${MIC_DAL}${NB}m daleko`, INK, 'middle', vel(30, TUK))}`;
  o += `${kruh(x, Y, r, '#8d95a3', '#4d5666', 4)}${text(x, Y - 86, `kulička ${KULICKA}${NB}cm`, INK, x < 260 ? 'start' : 'middle', vel(30, TUK))}${cara(`M${OKO} 392V412M${OKO} 402H${f1(x)}M${f1(x)} 392V412`, INK, 4)}${text(Math.max((OKO + x) / 2, 190), 444, `${Math.round(cm)}${NB}cm`, INK, 'middle', vel(32, TUK))}`;
  o += `${tvar(`M${OKO - 74} ${Y}Q${OKO - 34} ${Y - 44} ${OKO + 6} ${Y}Q${OKO - 34} ${Y + 44} ${OKO - 74} ${Y}Z`, '#fff', INK, 6)}${kruh(OKO - 26, Y, 20, '#3f7fb0', INK, 4)}${kruh(OKO - 22, Y, 9, INK)}`;
  o += `<rect y="560" width="1120" height="345" fill="${TMA}"/>${text(40, 612, 'Co vidí oko', '#fff', 'start', vel(32, TUK))}<defs><clipPath id="z-oko"><rect y="560" width="1120" height="345"/></clipPath></defs><g class="pohled" clip-path="url(#z-oko)">${n > 1 ? kruh(560, 738, rs, '#ffd23f') : ''}${kruh(560, 738, R, '#8d95a3', '#c9d6e8', 4)}</g>${n > 1 ? text(776, 748, zda >= 1 ? 'míč je celý schovaný' : 'míč kouká ven', zda >= 1 ? '#7fd68a' : ZLUTA, 'start', vel(30, TUK)) : ''}`;
  return svg(1120, 905, `Oko se dívá přes kuličku na velký míč. ${zda >= 1 ? 'Kulička ho celý zakryje.' : 'Kulička ho celý nezakryje.'}`, orez('o-pro', 1120, 905, o));
}

// ---------- 6 úplné, nebo prstenec ----------
export const PRST = { zeme: 900, kuzel: 560, posun: 300 / (DALEKO - BLIZKO) };
export function prstenec(km) {
  const p = pomer(km), d = (km - HRANICE) * PRST.posun, X = PRST.zeme - PRST.kuzel - d, Y = 250, hrot = X + PRST.kuzel, rs = 122, uplne = p >= 1, cx = 560, cy = 712;
  let o = `${platno(1120, 905)}${hvezdy(1120, 520, 30, [[60, 60, 1120, 440]], 3)}<path class="kuzel" d="M${f1(X)} ${Y - 62}L${f1(hrot)} ${Y}L${f1(X)} ${Y + 62}Z" fill="#7f97c9" opacity=".55"/><circle cx="1420" cy="${Y}" r="520" fill="#2f6fb0"/><circle cx="1420" cy="${Y}" r="520" fill="none" stroke="#8fd0f0" stroke-width="6" opacity=".7"/>${koule('mesic', X, Y, 66)}`;
  if (uplne) o += `<path d="M900 ${Y - 13}Q897 ${Y} 900 ${Y + 13}" fill="none" stroke="#05070c" stroke-width="12" stroke-linecap="round"/>`;
  o += `${text(1012, Y + 10, 'Země', '#fff', 'middle', vel(36, TUK))}${text(X, Y - 92, 'Měsíc', SVE, 'middle', vel(32, TUK))}${text((X + hrot) / 2 + 20, Y + 96, 'stín Měsíce', SVE, 'middle', vel(30, TUK))}${sipka(26, 80, 120, 80, ZLUTA, 7, 1.3)}${text(134, 91, 'světlo ze Slunce', ZLUTA, 'start', vel(30, TUK))}`;
  o += `<rect y="470" width="1120" height="435" fill="${uplne ? '#10193c' : '#05070c'}"/>${text(40, 526, 'Pohled ze Země', '#fff', 'start', vel(32, TUK))}<g class="pohled">${uplne ? korona(cx, cy, rs * p) : kruh(cx, cy, rs, ORANZ)}${kruh(cx, cy, rs * p, '#05070c')}</g>${text(1090, cy + 160, uplne ? 'úplné zatmění' : 'prstencové zatmění', uplne ? '#fff' : ORANZ, 'end', vel(34, TUK))}`;
  return svg(1120, 905, uplne ? 'Stín Měsíce dosáhne na Zemi, Měsíc zakryje celé Slunce' : 'Stín Měsíce na Zemi nedosáhne, kolem Měsíce zůstane prstenec Slunce', orez('o-prs', 1120, 905, o));
}

// ---------- 9 proč je Měsíc rudý ----------
export function ruda(n) {
  const X = 420, Y = 300, r = 128, A = r + 34, mx = 980, w = 1120;
  let o = `${platno(w, 905)}${hvezdy(w, 580, 30, [[60, 60, 1120, 560]], 9)}<path d="M${X} ${Y - r}L${w} ${Y - r + 24}V${Y + r - 24}L${X} ${Y + r}Z" fill="#05070c"/>`;
  o += `${rada(7, (i) => { const y = 60 + i * 80, uvnitr = Math.abs(y - Y) < A; return sipka(20, y, uvnitr ? X - Math.sqrt(A * A - (y - Y) ** 2) - 8 : 640, y, '#fff3c4', 6, 1.1); })}`;
  o += `<circle cx="${X}" cy="${Y}" r="${A}" fill="#6fb6ea" opacity=".45"/>${koule('zeme', X, Y, r)}`;
  if (n > 0) o += rada(4, (i) => { const u = [[-1, 225], [-1, 268], [1, 92], [1, 135]][i][1] * Math.PI / 180; const a = X + (A - 6) * Math.cos(u), b = Y + (A - 6) * Math.sin(u); return sipka(a, b, a + 62 * Math.cos(u), b + 62 * Math.sin(u), '#5aa9ff', 7, 1.1); });
  if (n > 1) o += [-1, 1].map((s) => { const y0 = Y + s * (r + 15); return cara(`M150 ${y0}H${X - 40}`, '#fff3c4', 7) + `<path d="M${X - 40} ${y0}Q${X + 60} ${y0} ${mx - 60} ${Y + s * 22}" fill="none" stroke="#ff5a36" stroke-width="8"/><path d="M${mx - 44} ${Y + s * 18}l-26 ${s > 0 ? -5 : -11}l3 ${16}Z" fill="#ff5a36"/>`; }).join('');
  o += `${koule('mesic', mx, Y, 46)}<circle cx="${mx}" cy="${Y}" r="46.5" fill="${n > 1 ? '#b5371c' : '#05070c'}" opacity="${n > 1 ? 0.62 : 0.86}"/>${text(X + 54, Y + r + 78, 'Země a její vzduch', SVE, 'start', obrysTma(30))}${text(mx, Y + 92, 'Měsíc', n > 1 ? CERV : SVE, 'middle', obrysTma(30))}${text(24, 32, 'světlo ze Slunce', ZLUTA, 'start', vel(28, TUK))}`;
  if (n > 0) o += text(X + 48, 112, 'modré se rozptýlí', '#7fbcff', 'start', obrysTma(30)); if (n > 1) o += text(850, 176, 'červené projde a ohne se', CERV, 'middle', obrysTma(30));
  o += `<rect y="590" width="${w}" height="315" fill="#05070c"/><path d="M0 590H${w}" stroke="#33415f" stroke-width="4"/>`;
  if (n > 3) o += `${obraz('data/foto-mesic.webp', 350, 600, 435, 290)}${text(40, 646, 'Pohled ze Země', '#fff', 'start', vel(32, TUK))}${text(1090, 886, 'foto: NASA/Joel Kowsky', '#8ea0bf', 'end', vel(28))}`; else if (n > 2) o += `${hvezdy(w, 905, 60, [[0, 0, w, 660], [400, 600, 1120, 905]], 21)}<defs><radialGradient id="z-prs"><stop offset=".86" stop-color="#ff5a36" stop-opacity="0"/><stop offset=".9" stop-color="#ff7a4a"/><stop offset="1" stop-color="#ff5a36" stop-opacity="0"/></radialGradient></defs><circle cx="560" cy="748" r="138" fill="url(#z-prs)"/>${kruh(560, 748, 121, '#05070c')}<path d="M0 905Q170 852 330 880T1120 872V905Z" fill="#5b5650"/>${text(560, 758, 'Země', '#8ea0bf', 'middle', vel(32, TUK))}${text(40, 646, 'Pohled z Měsíce', '#fff', 'start', vel(32, TUK))}`; else o += text(560, 760, 'A co bys viděl z Měsíce?', '#8ea0bf', 'middle', vel(36, TUK));
  return svg(w, 905, n > 1 ? 'Červené světlo projde vzduchem kolem Země a ohne se k Měsíci' : 'Země zakrývá Měsíci světlo ze Slunce', orez('o-rud', w, 905, o));
}

// ---------- 11 k čemu byla zatmění dobrá ----------
const karta = (id, popis, o, b = TMA) => svg(420, 280, popis, orez(`h-${id}`, 420, 280, platno(420, 280, b) + o));
export const HISTORIE = {
  babylon: karta('bab', 'Hliněná destička s vyrytými klínky', `${tvar('M92 40Q210 22 330 42Q346 140 328 242Q210 258 94 240Q76 140 92 40Z', '#c99a63', '#8a6238', 6)}${rada(30, (i) => { const x = 122 + (i % 6) * 35, y = 74 + Math.floor(i / 6) * 34; return `<g transform="translate(${x} ${y}) rotate(${[0, 90, 45, 0, 90, 0][(i * 5) % 6]})">${tvar('M-10 -5L10 0L-10 5Z', '#6e4a28')}</g>`; })}`, '#e9d9bd'),
  aristoteles: karta('ari', 'Měsíc, do kterého zasahuje kulatý stín Země', `${hvezdy(420, 280, 22, [[80, 20, 400, 270]], 4)}<defs><clipPath id="z-ari"><circle cx="150" cy="140" r="82"/></clipPath></defs>${koule('mesic', 150, 140, 82)}<g clip-path="url(#z-ari)"><circle cx="312" cy="140" r="160" fill="#1a0d0a" opacity=".86"/></g><path d="M${312 - 160 * Math.cos(0.75)} ${140 - 160 * Math.sin(0.75)}A160 160 0 1 0 ${312 - 160 * Math.cos(0.75)} ${140 + 160 * Math.sin(0.75)}" fill="none" stroke="${ZLUTA}" stroke-width="4" stroke-dasharray="10 9" opacity=".0"/><circle cx="312" cy="140" r="160" fill="none" stroke="${ZLUTA}" stroke-width="4" stroke-dasharray="11 10"/>${text(312, 150, 'stín Země', ZLUTA, 'middle', vel(27, TUK))}`),
  helium: karta('hel', 'Barevné čáry ve světle Slunce, jedna žlutá je neznámá', `<rect x="30" y="70" width="360" height="92" rx="6" fill="#05070c"/>${[[62, '#6a5cff'], [128, '#4fc3ff'], [336, '#ff4a3a']].map(([x, b]) => cara(`M${x} 74V158`, b, 6)).join('')}${cara('M238 74V158', '#ffe14a', 9)}${sipka(238, 226, 238, 176, ZLUTA, 6, 1.1)}${text(238, 256, 'neznámá čára', ZLUTA, 'middle', vel(27, TUK))}${text(210, 48, 'světlo z okraje Slunce', SVE, 'middle', vel(27, TUK))}`),
  einstein: karta('ein', 'Světlo hvězdy se kolem Slunce ohne, hvězda je vidět jinde', `${tvar('M368 44l6 14 15 1-12 10 4 15-13-8-13 8 4-15-12-10 15-1z', '#fff')}<path d="M362 62Q236 118 206 128T44 236" fill="none" stroke="${ZLUTA}" stroke-width="5"/><path d="M206 128L330 40" fill="none" stroke="${SVE}" stroke-width="4" stroke-dasharray="9 9" opacity=".7"/>${tvar('M326 18l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1z', 'none', SVE, 3)}${korona(236, 178, 36)}${kruh(236, 178, 36, '#05070c')}${kruh(38, 240, 13, '#2f6fb0', MODRA, 4)}${text(66, 262, 'Země', SVE, 'start', vel(27, TUK))}`),
};

// ---------- 12 kdy příště ----------
export function kdy(n, narozen) {
  const RAD = 122, tma = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]], jasne = [[], [0], [1], [5, 6]][n] || [];
  let o = platno(1120, 905);
  PRISTE.forEach((p, i) => {
    const y = 26 + i * RAD, s = y + 55, sviti = jasne.includes(i), let_ = p.rok - narozen; o += `<rect x="20" y="${y}" width="1080" height="110" rx="12" fill="${sviti ? '#24386a' : '#141f3a'}" ${sviti ? `stroke="${ZLUTA}" stroke-width="4"` : ''}/>`;
    if (p.co === 'mesic') o += koule('mesic', 82, s, 38) + `<circle cx="82" cy="${s}" r="38.5" fill="#b5371c" opacity=".62"/>`; else if (p.cast === 1) o += korona(82, s, 24) + kruh(82, s, 24, '#05070c'); else { let d = 2; while (d > 0 && zakr(d) < p.cast) d -= 0.005; o += slunce(`z-k${i}`, 82, s, 37, { x: d * 0.8, y: d * 0.6, R: 1.02 }); }
    o += text(150, s + 13, p.den, '#fff', 'start', vel(38, TUK)) + text(430, s + 12, `${p.co === 'mesic' ? 'Měsíc' : 'Slunce'} ${p.text}`, SVE, 'start', vel(30)) + text(1076, s + 12, `${let_}${NB}let`, ZLUTA, 'end', vel(36, `class="vek" ${TUK}`));
  });
  return svg(1120, 905, 'Sedm příštích zatmění a kolik ti při nich bude let', orez('o-kdy', 1120, 905, o));
}
const zakr = (d) => { const R = 1.02; if (d >= 1 + R) return 0; const x = (d * d + 1 - R * R) / (2 * d), y = (d * d + R * R - 1) / (2 * d * R); return (Math.acos(x) + R * R * Math.acos(Math.max(-1, Math.min(1, y))) - 0.5 * Math.sqrt(Math.max(0, (-d + 1 + R) * (d + 1 - R) * (d - 1 + R) * (d + 1 + R)))) / Math.PI; };

// ---------- 13 co ještě nevíme ----------
export const NEVIME = {
  barva: karta('bar', 'Čtyři Měsíce od skoro černého po oranžový', `${hvezdy(420, 280, 20, [[10, 70, 410, 260]], 14)}${[['#120c0c', 0.93], ['#3c1410', 0.85], ['#a02c18', 0.68], ['#e0672a', 0.55]].map(([b, k], i) => koule('mesic', 62 + i * 99, 132, 43) + `<circle cx="${62 + i * 99}" cy="132" r="43.5" fill="${b}" opacity="${k}"/>`).join('')}${text(210, 236, 'Který to bude?', ZLUTA, 'middle', vel(30, TUK))}`),
  korona: karta('kor', 'Koróna s teplotou přes milion stupňů, povrch Slunce jen 5 500', `${korona(210, 140, 62)}${kruh(210, 140, 62, '#05070c')}${text(210, 136, 'povrch', SVE, 'middle', vel(21, TUK))}${text(210, 162, `5${NB}500${NB}°C`, '#fff', 'middle', vel(23, TUK))}${text(210, 40, `koróna přes milion °C`, ZLUTA, 'middle', obrysTma(26))}`, '#10193c'),
  zvirata: karta('zvi', 'Pták na větvi s otazníkem', `<path d="M0 224Q180 196 420 214" fill="none" stroke="#5c4030" stroke-width="13"/>${tvar('M150 176Q142 122 192 108Q222 84 252 108L280 116L254 128Q256 178 208 196L150 214L166 190Z', '#6f86b5', INK, 4)}${kruh(236, 113, 5, '#fff')}${cara('M192 196V212M210 194V210', '#c98a3a', 5)}${tvar('M168 160Q196 132 224 154Q204 184 168 160Z', '#8fa3cf', INK, 3)}${text(330, 112, '?', ZLUTA, 'middle', vel(84, TUK))}${kruh(60, 62, 24, '#05070c')}<circle cx="60" cy="62" r="26" fill="none" stroke="#fff" stroke-width="5"/>`, '#26356b'),
};

// ---------- zápis a pracovní list ----------
const seradit = (co, y, pismeno, popis) => {
  const zem = co === 'slunce' ? 460 : 300, mes = co === 'slunce' ? 300 : 460; let o = `${kruh(82, y, 52, '#ffd23f')}`;
  o += co === 'slunce' ? `<path d="M${mes} ${y - 17}L${zem - 44} ${y}L${mes} ${y + 17}Z" fill="#7f97c9" opacity=".6"/>` : `<path d="M${zem} ${y - 46}L580 ${y - 34}V${y + 34}L${zem} ${y + 46}Z" fill="#7f97c9" opacity=".45"/>`;
  o += koule('zeme', zem, y, 46) + koule('mesic', mes, y, 18) + (co === 'mesic' && !pismeno ? `<circle cx="${mes}" cy="${y}" r="18.5" fill="#b5371c" opacity=".62"/>` : '');
  return o + text(82, y + 86, 'Slunce', SVE, 'middle', vel(30, TUK)) + text(zem, y + 86, 'Země', SVE, 'middle', vel(30, TUK)) + text(mes, y + (co === 'slunce' ? 86 : 86), 'Měsíc', SVE, 'middle', vel(30, TUK)) + (popis ? text(300, y - 78, popis, ZLUTA, 'middle', vel(31, TUK)) : '') + (pismeno ? text(24, y - 60, pismeno, '#fff', 'start', vel(40, TUK)) : '');
};
export const obrZapis = () => svg(600, 640, 'Při zatmění Slunce je Měsíc mezi Sluncem a Zemí, při zatmění Měsíce je Země mezi Sluncem a Měsícem', orez('o-zap', 600, 640, `${platno(600, 640)}${seradit('slunce', 164, '', 'zatmění Slunce')}<path d="M0 318H600" stroke="#33415f" stroke-width="3"/>${seradit('mesic', 474, '', 'zatmění Měsíce')}`));
export const obrList = () => svg(1240, 270, 'Obrázek A: Slunce, Měsíc, Země. Obrázek B: Slunce, Země, Měsíc.', orez('o-lis', 1240, 270, `${platno(1240, 270)}${seradit('slunce', 126, 'A')}<path d="M620 0V270" stroke="#33415f" stroke-width="3"/><g transform="translate(640 0)">${seradit('mesic', 126, 'B')}</g>`)).replace('<svg class="schema ', '<svg class="schema stavba ');
