import { svg, cara, tvar, kruh, text, sipka, rada, f1, INK, kosmonaut } from '../../spolecne/kod/kresby.js';
import { cislo, PLANETY, SKUPINY, podle, zeSkupiny, mesicu, KONEC, dil, NAPLN, napln, CARA, teplota, vAU, AU, PRAVIDLA, TELESA, CIZI } from './vypocet.js';

const TMA = '#0b1222', TUK = 'font-weight="700"', NB = '\u00a0', ZLUTA = '#ffd23f', MODRA = '#8fd0f0', SVE = '#c9d6e8', ZEL = '#7fd68a', CERV = '#ff7a5c';
const vel = (n, dal = '') => `style="font-size:${n}px" ${dal}`, obrysTma = (n) => vel(n, `class="obrys-tma" ${TUK}`), nah = (i) => { const q = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return q - Math.floor(q); };
const hvezdy = (w, h, n = 40, mimo = [], fix = 0) => rada(n, (i) => { const x = nah(i + fix) * w, y = nah(i * 3 + 71 + fix) * h; return mimo.some(([a, b, c, d]) => x > a && x < c && y > b && y < d) ? '' : kruh(x, y, 1.4 + (i % 3) * 0.7, '#c9d6e8'); });
const orez = (id, w, h, o, r = 14) => `<defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${o}</g>`, platno = (w, h, b = TMA) => `<rect width="${w}" height="${h}" fill="${b}"/>`;
const obraz = (k, x, y, r, dal = '') => `<image href="data/koule-${k}.webp" x="${f1(x - r)}" y="${f1(y - r)}" width="${f1(2 * r)}" height="${f1(2 * r)}" ${dal}/>`;
// Planeta ze skutečné mapy. Saturn má prstence od 1,24 do 2,27 poloměru, zadní polovina je za ním.
export const planeta = (id, x, y, r, dal = '') => {
  if (id !== 'saturn') return obraz(id, x, y, r, dal);
  const p = (od, b, w, dolu) => `<path d="M${f1(x - od * r)} ${f1(y)}A${f1(od * r)} ${f1(od * r * 0.31)} 0 0 ${dolu ? 0 : 1} ${f1(x + od * r)} ${f1(y)}" fill="none" stroke="${b}" stroke-width="${f1(w)}"/>`, pul = (d) => p(1.38, '#8f8368', r * 0.12, d) + p(1.7, '#e2d0ac', r * 0.19, d) + p(2.15, '#c8b898', r * 0.15, d);
  return `<g ${dal}>${pul(false)}${obraz(id, x, y, r)}${pul(true)}</g>`;
};
const slunce = (x, y, r) => `<defs><radialGradient id="zar-${f1(x + r)}"><stop offset=".5" stop-color="#ffdf6b"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${f1(r * 1.45)}" fill="url(#zar-${f1(x + r)})"/>${kruh(x, y, r, '#fff1b8')}`;

// ---------- 1 na které planetě se dá stát ----------
export function otazka(znam) {
  let o = platno(1320, 510) + hvezdy(1320, 510, 60, [[0, 90, 1320, 470]]);
  PLANETY.forEach((p, i) => {
    const x = 92 + i * 162, r = p.id === 'saturn' ? 40 : p.sk === 'kamenne' ? 52 : 62, y = 340; o += planeta(p.id, x, y, r) + text(x, 452, p.nazev, SVE, 'middle', vel(28, TUK));
    if (!znam) o += text(x, 250, '?', ZLUTA, 'middle', vel(72, TUK)); else if (p.sk === 'kamenne') o += kosmonaut(x, y - r + 8, 0.62, 1) + text(x, 124, 'ano', ZEL, 'middle', vel(34, TUK)); else o += sipka(x, 160, x, y - r - 22, CERV, 7, 1.4) + text(x, 124, 'ne', CERV, 'middle', vel(34, TUK));
  });
  return svg(1320, 510, znam ? 'Na kamenných planetách se dá stát, do obřích by ses propadl' : 'Osm planet, u každé otazník', orez('o-ota', 1320, 510, o));
}

// ---------- 2 zebra a pořadí ----------
const zebra = () => {
  const T = 'M352 306C300 268 312 176 392 164C470 154 560 190 628 166C660 140 676 88 704 56C716 42 742 42 752 58L804 128C818 148 806 172 784 170C764 168 746 154 732 148C730 210 722 268 676 312C600 344 430 346 352 306Z', O = '#1b2433';
  const nohy = rada(7, (i) => { const x = 372 + i * 47, d = (i % 2 ? 5 : -4); return `${cara(`M${x} 306L${x + d} 474`, O, 21)}${cara(`M${x} 306L${x + d} 468`, '#fff', 12)}${rada(5, (j) => { const y = 344 + j * 26, k = x + (d * (y - 306)) / 168; return cara(`M${f1(k - 5)} ${y}h10`, O, 8); })}${cara(`M${x + d - 5} 478h14`, O, 13)}`; });
  const pruhy = rada(12, (i) => cara(`M${356 + i * 25} ${150 + (i % 2) * 6}Q${340 + i * 26} ${236} ${362 + i * 25} ${312 + (i % 2) * 18}`, O, 11)) + rada(6, (i) => cara(`M${640 + i * 13} ${196 - i * 24}L${742 - i * 1} ${214 - i * 20}`, O, 10));
  return `${cara('M334 214C292 236 288 290 298 332', O, 13)}${cara('M334 214C292 236 288 290 298 326', '#fff', 5)}${tvar('M290 324C276 352 286 378 298 392C312 374 316 350 306 324Z', O)}${nohy}
    <defs><clipPath id="o-zeb"><path d="${T}"/></clipPath></defs>${tvar(T, '#fff')}<g clip-path="url(#o-zeb)">${pruhy}<path d="M770 100L830 140L800 190L748 158Z" fill="#3a4456"/>${cara('M716 66L748 96M704 86L730 116', O, 7)}</g>${tvar(T, 'none', O, 7)}
    ${cara('M622 160L604 138M640 142L618 116M654 118L632 94M668 92L648 68M684 68L668 42M702 50L692 22', O, 13)}${tvar('M712 52L708 12L736 44Z', '#fff', O, 6)}${tvar('M734 46L744 8L758 52Z', '#fff', O, 6)}${kruh(752, 84, 6.5, O)}${kruh(792, 142, 4.5, '#fff')}`;
};
export function poradi(n) {
  const W = 1120, kde = (i) => 72 + i * 139.5;
  let o = `<rect width="${W}" height="905" fill="#dceffa"/><path d="M0 452C200 430 420 468 640 448S980 440 1120 456V560H0Z" fill="#9ccb7a"/>${kruh(970, 118, 56, '#ffdf6b')}<rect y="548" width="${W}" height="357" fill="${TMA}"/><g transform="translate(-10 14)">${zebra()}</g>`;
  if (n > 2) o += `<rect x="${kde(3) + 60}" y="566" width="14" height="320" rx="9" fill="#6b5a48"/>${rada(16, (i) => kruh(kde(3) + 63.5 + nah(i) * 7, 582 + i * 19, 2.5 + nah(i + 9) * 2, '#d6c0a2'))}`;
  PLANETY.forEach((p, i) => {
    if (n > 0) o += `<text x="${f1(kde(i))}" y="618" text-anchor="middle" fill="#fff" ${vel(33, TUK)}><tspan fill="${ZLUTA}">${p.slovo[0]}</tspan>${p.slovo.slice(1)}</text>`;
    if (n > 1) o += planeta(p.id, kde(i), 720, p.id === 'saturn' ? 27 : 46) + `<text x="${f1(kde(i))}" y="826" text-anchor="middle" fill="${SVE}" ${vel(28, TUK)}><tspan fill="${ZLUTA}">${p.nazev[0]}</tspan>${p.nazev.slice(1)}</text>`;
  });
  return svg(W, 905, 'Zebra se sedmi úzkými nohama, pod ní planety podle pořadí', orez('o-por', W, 905, o));
}

// ---------- 4 jak dlouho bys jel ----------
const VUZ = {
  auto: (x, y) => `<g transform="translate(${f1(x)} ${y})">${tvar('M-52 -16V-34Q-50 -44 -38 -46L-24 -68Q-20 -74 -12 -74H16Q24 -74 29 -68L42 -46L52 -42Q58 -39 58 -30V-16Z', '#e5533d', '#fff', 4)}${tvar('M-22 -48L-12 -64H-1V-48ZM6 -48V-64H15L26 -48Z', '#cfe8f7')}${kruh(-28, -15, 12, '#1b2433', '#fff', 4)}${kruh(32, -15, 12, '#1b2433', '#fff', 4)}</g>`,
  letadlo: (x, y) => `<g transform="translate(${f1(x)} ${y - 4})">${tvar('M-62 -78L-48 -78L-30 -50H38Q62 -48 66 -36Q62 -24 38 -24H-40Q-54 -26 -56 -40Z', '#eef3f8', '#8fa3b8', 4)}${tvar('M4 -38L-26 -6H-12L26 -38Z', '#b9cbdc', '#8fa3b8', 4)}${rada(5, (i) => kruh(-20 + i * 13, -41, 3.4, '#3f7fb0'))}</g>`,
  svetlo: (x, y) => `<g transform="translate(${f1(x)} ${y - 40})">${rada(8, (i) => { const u = (i * Math.PI) / 4; return cara(`M${f1(20 * Math.cos(u))} ${f1(20 * Math.sin(u))}L${f1(34 * Math.cos(u))} ${f1(34 * Math.sin(u))}`, ZLUTA, 6); })}${kruh(0, 0, 15, '#fff6cf', ZLUTA, 5)}</g>`,
};
export function cesta(s, vuz) {
  const W = 1120, X0 = 62, L = 1000, V = 250, x1 = (d) => X0 + (d / KONEC) * L, x2 = (d) => X0 + (d / V) * L; let o = platno(W, 905) + hvezdy(W, 905, 46, [[0, 50, 460, 120], [0, 120, W, 450], [0, 470, W, 905]], 5);
  o += text(40, 92, 'Celá cesta k\u00a0Neptunu', '#fff', 'start', vel(32, TUK)) + `<rect x="18" y="478" width="${W - 36}" height="404" rx="16" fill="#16223a"/>` + text(40, 532, 'Začátek cesty zblízka', '#fff', 'start', vel(32, TUK));
  const usek = (y, x, plan, do_, slova) => { const k = Math.min(x(s), X0 + L); return cara(`M${X0} ${y}H${X0 + L}`, '#54688a', 7) + (s > 0 ? cara(`M${X0} ${y}H${f1(k)}`, ZLUTA, 9) : '') + slunce(X0 - 24, y, 26) + plan.map((p) => { const q = x(p.dalka); return planeta(p.id, q, y, p.id === 'saturn' ? 17 : slova ? 27 : 24) + (slova || p.sk !== 'kamenne' ? text(Math.min(q, W - 74), y + 68, p.nazev, s >= p.dalka ? ZLUTA : SVE, 'middle', vel(28, TUK)) : ''); }).join('') + (s <= do_ ? VUZ[vuz](Math.max(X0 + 8, x(s)), y - 32) : ''); };
  o += usek(300, x1, PLANETY.slice(4), KONEC, false) + cara(`M${f1(x1(V))} 314V356H${X0}V314`, '#8fa3c4', 4) + cara('M90 356V470', '#8fa3c4', 4, 'stroke-dasharray="4 12"') + usek(740, x2, PLANETY.slice(0, 4), V, true);
  o += text(W - 40, 860, '250 milionů km', SVE, 'end', vel(27)) + text(W - 40, 428, `${cislo(KONEC)}${NB}milionů km`, SVE, 'end', vel(27));
  return svg(W, 905, 'Cesta od Slunce k Neptunu ve správném poměru vzdáleností', orez('o-ces', W, 905, o));
}

// ---------- 5 vejde se všechno do Jupiteru? ----------
export const BARVY = { saturn: '#dcc68c', uran: '#a9e0e2', neptun: '#5a8fdc', kamenne: '#ff9a62' };
export function jupiter(n) {
  const W = 1120, K = 176 / podle.jupiter.r, X = 560, S = 240, Y0 = 812, V = 680, Y = (d) => Y0 - d * V, vlito = (id) => NAPLN.findIndex((q) => q.includes(id)) < n, slaba = (id) => (vlito(id) ? 'opacity=".28"' : ''), r = (id) => podle[id].r * K;
  let o = platno(W, 905) + hvezdy(W, 905, 40, [[0, 40, 520, 890], [540, 60, W, 880]], 9) + obraz('jupiter', 262, 246, 176) + text(262, 464, 'Jupiter', '#fff', 'middle', vel(32, TUK));
  o += obraz('saturn', 166, 642, r('saturn'), slaba('saturn')) + text(166, 838, 'Saturn', vlito('saturn') ? '#8fa3c4' : '#fff', 'middle', vel(29, TUK));
  for (const [id, y] of [['uran', 566], ['neptun', 712]]) o += obraz(id, 372, y, r(id), slaba(id)) + text(444, y + 10, podle[id].nazev, vlito(id) ? '#8fa3c4' : '#fff', 'start', vel(26, TUK));
  o += ['merkur', 'venuse', 'zeme', 'mars'].map((id, i) => obraz(id, 336 + i * 46, 818, r(id), slaba(id))).join('') + text(405, 872, 'kamenné planety', vlito('zeme') ? '#8fa3c4' : '#fff', 'middle', vel(27, TUK));
  let y = 0; const vrstva = (d, b) => { const a = Y(y + d), v = d * V; y += d; return `<rect x="${X + 6}" y="${f1(a)}" width="${S - 12}" height="${f1(Math.max(v, 2))}" fill="${b}"/>`; };
  o += `<rect x="${X}" y="${Y0 - V}" width="${S}" height="${V}" rx="6" fill="#16223a"/>`;
  const popis = (yy, nadpis, cis, b) => cara(`M${X + S + 6} ${f1(yy)}H${X + S + 34}`, b, 5) + text(X + S + 44, yy - 2, nadpis, '#fff', 'start', vel(27, TUK)) + text(X + S + 44, yy + 31, cis, b, 'start', vel(30, TUK));
  if (n > 0) o += vrstva(dil('saturn'), BARVY.saturn) + popis(Y(dil('saturn') / 2), 'Saturn', `${cislo(dil('saturn') * 100, 0)}${NB}%`, BARVY.saturn);
  if (n > 1) { const a = dil('saturn'), b = dil('uran'), c = dil('neptun'); o += vrstva(b, BARVY.uran) + vrstva(c, BARVY.neptun) + popis(Y(a + 0.01), 'Uran a\u00a0Neptun', `${cislo((b + c) * 100, 0)}${NB}%`, BARVY.uran); }
  if (n > 2) { const a = napln(2), d = napln(3) - a; o += vrstva(d, BARVY.kamenne) + popis(Y(a + 0.1), 'kamenné', `jen ${cislo(d * 100, 2)}${NB}%`, BARVY.kamenne) + cara(`M${X + S + 6} ${f1(Y(a))}L${X + S + 34} ${f1(Y(a + 0.1))}`, BARVY.kamenne, 5) + text(X + S / 2, Y(0.835) + 10, 'ještě volno', SVE, 'middle', vel(30, TUK)); }
  o += `<rect x="${X}" y="${Y0 - V}" width="${S}" height="${V}" rx="6" fill="none" stroke="#8fd0f0" stroke-width="6"/>` + [25, 50, 75].map((q) => cara(`M${X} ${Y(q / 100)}h22`, '#8fd0f0', 5)).join('') + text(X + S / 2, 104, 'objem Jupiteru', '#fff', 'middle', vel(29, TUK));
  return svg(W, 905, 'Odměrný válec s objemem Jupiteru, do kterého se vlévají ostatní planety', orez('o-jup', W, 905, o));
}

// ---------- 7 a 12 graf: průměr a hustota ----------
const G = { x: 122, y: 58, w: 950, h: 720 }, gy = (h) => G.y + G.h - (h / 6) * G.h;
const osy = (max, dilek) => { const gx = (d) => G.x + (d / max) * G.w; let o = platno(1120, 905) + rada(6, (i) => cara(`M${G.x} ${f1(gy(i + 1))}H${G.x + G.w}`, '#22314f', 3) + text(G.x - 18, gy(i + 1) + 10, i + 1, SVE, 'end', vel(28))) + rada(Math.floor(max / dilek), (i) => cara(`M${f1(gx((i + 1) * dilek))} ${G.y}V${G.y + G.h}`, '#22314f', 3) + text(gx((i + 1) * dilek), G.y + G.h + 40, cislo((i + 1) * dilek), SVE, 'middle', vel(28))) + text(G.x - 4, G.y + G.h + 40, '0', SVE, 'middle', vel(28)); o += cara(`M${G.x} ${G.y}V${G.y + G.h}H${G.x + G.w}`, '#8fa3c4', 6) + text(G.x + G.w, 876, 'průměr v\u00a0km', '#fff', 'end', vel(30, TUK)) + text(G.x + 18, 40, 'hustota v\u00a0g/cm³', '#fff', 'start', vel(30, TUK)) + cara(`M${G.x} ${f1(gy(1))}H${G.x + G.w}`, MODRA, 4, 'stroke-dasharray="14 12"'); return [o, gx]; };
const OBLAST = { kamenne: [-3000, 32500, 3.5, 5.98], ledovi: [45000, 74500, 0.86, 2.02], plynni: [106000, 158500, 0.3, 2.02] };
const oblast = (gx, sk, dole) => { const [a, b, c, d] = OBLAST[sk], s = SKUPINY[sk], x = Math.max(G.x - 14, gx(a)); return `<rect x="${f1(x)}" y="${f1(gy(d))}" width="${f1(gx(b) - x)}" height="${f1(gy(c) - gy(d))}" rx="26" fill="${s.barva}" fill-opacity=".16" stroke="${s.barva}" stroke-width="5"/>${sk === 'kamenne' ? text(gx(b) + 16, gy(d) + 42, s.nazev, s.barva, 'start', obrysTma(32)) : text((x + gx(b)) / 2, dole ? gy(c) + 40 : gy(d) - 14, s.nazev, s.barva, 'middle', obrysTma(32))}`; };
const POPIS = { merkur: [-23, -34, 'start'], venuse: [24, 14, 'start'], zeme: [24, 2, 'start'], mars: [24, 10, 'start'], jupiter: [0, -44, 'middle'], saturn: [62, 12, 'start'], uran: [28, 12, 'start'], neptun: [28, 8, 'start'] }, POLOMER = { kamenne: 15, ledovi: 20, plynni: 32 };
export function graf(n, vybrana) {
  const [zaklad, gx] = osy(160000, 50000); let o = zaklad + text(gx(83000), gy(1) - 14, 'voda', MODRA, 'middle', vel(28, TUK));
  if (n > 0) o += oblast(gx, 'kamenne'); if (n > 1) o += oblast(gx, 'plynni'); if (n > 2) o += oblast(gx, 'ledovi');
  if (vybrana) { const p = podle[vybrana], r = POLOMER[p.sk] + 12; o += kruh(gx(p.prumer), gy(p.hustota), r - 5, 'none', '#fff', 5) + cara(`M${f1(gx(p.prumer))} ${f1(gy(p.hustota) + r)}V${G.y + G.h}`, '#fff', 3, 'stroke-dasharray="4 10"') + (gx(p.prumer) - r > G.x ? cara(`M${f1(gx(p.prumer) - r)} ${f1(gy(p.hustota))}H${G.x}`, '#fff', 3, 'stroke-dasharray="4 10"') : ''); }
  for (const p of PLANETY) { const x = gx(p.prumer), y = gy(p.hustota), [dx, dy, kam] = POPIS[p.id], r = POLOMER[p.sk]; o += planeta(p.id, x, y, p.id === 'saturn' ? 24 : r) + text(x + dx, y + dy, p.nazev, p.id === vybrana ? '#fff' : SVE, kam, obrysTma(28)); }
  return svg(1120, 905, 'Graf: vodorovně průměr planety, svisle její hustota', orez('o-gra', 1120, 905, o));
}
export function exo(n) {
  const [zaklad, gx] = osy(210000, 50000); let o = zaklad + ['kamenne', 'ledovi', 'plynni'].map((sk) => oblast(gx, sk, sk === 'ledovi')).join('');
  CIZI.forEach((c, i) => { const x = gx(c.prumer), y = gy(c.hustota), znam = n > i, b = znam ? (c.sk ? SKUPINY[c.sk].barva : ZEL) : '#fff', [dx, dy, kam] = [[40, 12, 'start'], [0, -42, 'middle'], [0, -42, 'middle']][i]; o += kruh(x, y, 26, znam ? b : TMA, b, 5) + text(x, y + 13, znam ? '✓' : '?', znam ? TMA : '#fff', 'middle', vel(36, TUK)) + text(x + dx, y + dy, c.nazev, b, kam, obrysTma(29)); });
  if (n > 2) o += text(gx(CIZI[2].prumer), gy(2.2) - 84, 'taková u\u00a0nás není', ZEL, 'middle', obrysTma(28));
  return svg(1120, 905, 'Stejný graf se třemi planetami u jiných hvězd', orez('o-exo', 1120, 905, o));
}

// ---------- 8 sněžná čára ----------
const vlocka = (x, y, r) => rada(3, (i) => { const u = (i * Math.PI) / 3; return cara(`M${f1(x - r * Math.cos(u))} ${f1(y - r * Math.sin(u))}L${f1(x + r * Math.cos(u))} ${f1(y + r * Math.sin(u))}`, '#eaf7ff', 3.4); });
export const XM = (d) => 60 + d * 170; // d ve vzdálenostech Země od Slunce
// mkm = vzdálenost od Slunce v milionech km
export function snih(mkm, n) {
  const d = mkm / AU;
  const W = 1120, cx = XM(CARA); let o = `<defs><linearGradient id="g-sni"><stop offset="0" stop-color="#7a2f16"/><stop offset=".3" stop-color="#4a2a2a"/><stop offset=".48" stop-color="#22283f"/><stop offset="1" stop-color="#10304f"/></linearGradient></defs>${platno(W, 905)}<rect y="150" width="${W}" height="400" fill="url(#g-sni)"/>${slunce(4, 350, 62)}`;
  const mimo = (x, y) => n > 2 && (Math.hypot(x - XM(vAU('jupiter')), y - 350) < 150 || [['merkur', 26], ['venuse', 34], ['zeme', 34], ['mars', 30]].some(([k, r]) => Math.hypot(x - XM(vAU(k)), y - 350) < r + 14)), pul = n > 2 ? 0.45 : 1;
  o += rada(110, (i) => { const x = 90 + nah(i) * 1010, y = 172 + nah(i * 7 + 3) * 356; return mimo(x, y) || nah(i + 40) > pul ? '' : kruh(x, y, 4 + nah(i + 5) * 4, i % 3 ? '#c98a5c' : '#aeb8c6'); });
  if (n > 1) o += rada(120, (i) => { const x = cx + 14 + nah(i + 200) * (1106 - cx), y = 172 + nah(i * 5 + 31) * 356; return mimo(x, y) || nah(i + 77) > pul ? '' : vlocka(x, y, 9); }) + cara(`M${f1(cx)} 128V572`, '#eaf7ff', 6, 'stroke-dasharray="16 12"') + text(cx, 100, 'sněžná čára', '#eaf7ff', 'middle', vel(34, TUK));
  if (n > 2) o += [['merkur', 14], ['venuse', 22], ['zeme', 23], ['mars', 17]].map(([k, r]) => obraz(k, XM(vAU(k)), 350, r)).join('') + `<circle cx="${f1(XM(vAU('jupiter')))}" cy="350" r="128" fill="#d8b48a" fill-opacity=".28"/>` + obraz('jupiter', XM(vAU('jupiter')), 350, 92) + rada(8, (i) => { const u = (i * Math.PI) / 4 + 0.39, x = XM(vAU('jupiter')); return sipka(x + 152 * Math.cos(u), 350 + 152 * Math.sin(u), x + 106 * Math.cos(u), 350 + 106 * Math.sin(u), '#ffe2b0', 5, 0.9); });
  o += cara(`M60 640H${f1(XM(6.1))}`, '#8fa3c4', 5) + rada(7, (i) => { const x = XM((i * 150) / AU); return cara(`M${f1(x)} 628v24`, '#8fa3c4', 5) + text(x, 690, i * 150, SVE, 'middle', vel(28)); }) + text(W - 30, 734, 'milionů km od Slunce', SVE, 'end', vel(27)) + ['merkur', 'venuse', 'zeme', 'mars', 'jupiter'].map((k) => obraz(k, XM(vAU(k)), 806, 22) + text(XM(vAU(k)) - (k === 'merkur' ? 14 : 0), k === 'venuse' ? 770 : 868, podle[k].nazev, SVE, 'middle', vel(26))).join('');
  const x = XM(d), tx = Math.max(110, Math.min(W - 110, x)); o += cara(`M${f1(x)} 590V640`, ZLUTA, 6) + tvar(`M${f1(x - 15)} 598L${f1(x)} 572L${f1(x + 15)} 598Z`, ZLUTA) + kruh(x, 640, 11, ZLUTA) + text(tx, 545, `${cislo(Math.round(teplota(d)))}${NB}°C`, ZLUTA, 'middle', obrysTma(44));
  return svg(W, 905, 'Pás prachu kolem mladého Slunce, za sněžnou čarou je v něm i led', orez('o-sni', W, 905, o));
}

// ---------- 10 kdo má kolik měsíců ----------
export function mesice(n) {
  const W = 1120, kde = (i) => 72 + i * 139.5, prsten = (x, y, r, u) => [`<path transform="rotate(${u} ${f1(x)} ${y})" d="M${f1(x - r)} ${y}A${r} ${f1(r * 0.24)} 0 0 1 ${f1(x + r)} ${y}" fill="none" stroke="#b9c6d8" stroke-width="4"/>`, `<path transform="rotate(${u} ${f1(x)} ${y})" d="M${f1(x - r)} ${y}A${r} ${f1(r * 0.24)} 0 0 0 ${f1(x + r)} ${y}" fill="none" stroke="#b9c6d8" stroke-width="4"/>`];
  let o = platno(W, 905); PLANETY.forEach((p, i) => {
    const x = kde(i), kam = p.sk === 'kamenne', r = kam ? 34 : p.id === 'saturn' ? 27 : 44, videt = kam ? n > 0 : n > 1, pr = n > 2 && !kam && p.id !== 'saturn' ? prsten(x, 118, 62, p.id === 'uran' ? 82 : -8) : ['', '']; o += pr[0] + (p.id === 'saturn' && n < 3 ? obraz('saturn', x, 118, 44) : planeta(p.id, x, 118, r)) + pr[1] + text(x, 214, p.nazev, SVE, 'middle', vel(27, TUK));
    if (videt) o += text(x, 262, cislo(p.mesicu), SKUPINY[p.sk].barva, 'middle', vel(42, TUK)) + rada(p.mesicu, (j) => kruh(x - (Math.min(p.mesicu, 8) - 1) * 7.5 + (j % 8) * 15, 290 + Math.floor(j / 8) * 15, 5.4, SKUPINY[p.sk].barva)); else o += text(x, 262, '?', ZLUTA, 'middle', vel(42, TUK));
  });
  if (n > 0) o += text((kde(0) + kde(3)) / 2, 420, `dohromady ${mesicu('kamenne')}`, SKUPINY.kamenne.barva, 'middle', vel(38, TUK)); if (n > 1) o += text((kde(6) + kde(7)) / 2, 470, 'obři mají', '#fff', 'middle', vel(32, TUK)) + text((kde(6) + kde(7)) / 2, 530, mesicu('plynni') + mesicu('ledovi'), ZLUTA, 'middle', vel(60, TUK));
  return svg(W, 905, 'Osm planet a pod nimi tolik teček, kolik mají známých měsíců', orez('o-mes', W, 905, o));
}

// ---------- 11 tři podmínky ----------
export function pravidla(n) {
  const W = 1120, sl = [430, 606, 782], KL = ['zeme', 'pluto', 'ceres', 'mesic'], VER = ['planeta', 'trpasličí planeta', 'trpasličí planeta', 'měsíc']; let o = platno(W, 905) + sl.map((x, i) => { const s = PRAVIDLA[i].split(' '), dole = s.pop(); return text(x, 74, s.join(NB), '#fff', 'middle', vel(29, TUK)) + text(x, 112, dole, '#fff', 'middle', vel(29, TUK)); }).join('');
  TELESA.forEach(([jm, ano], i) => {
    const y = 232 + i * 182; o += `<rect x="18" y="${y - 82}" width="${W - 36}" height="164" rx="16" fill="#16223a"/>` + obraz(KL[i], 100, y, 62) + text(182, y + 12, jm, '#fff', 'start', vel(36, TUK));
    if (n <= i) o += sl.map((x) => text(x, y + 18, '?', '#8fa3c4', 'middle', vel(52, TUK))).join(''); else o += sl.map((x, j) => (ano[j] ? cara(`M${x - 26} ${y + 2}l18 20l34 -42`, ZEL, 11) : cara(`M${x - 22} ${y - 22}l44 44M${x + 22} ${y - 22}l-44 44`, CERV, 11))).join('') + VER[i].split(' ').map((s, j, v) => text(992, y + 11 + (j - (v.length - 1) / 2) * 38, s, i ? ZLUTA : ZEL, 'middle', vel(32, TUK))).join('');
  });
  return svg(W, 905, 'Tabulka: Země, Pluto, Ceres a Měsíc a tři podmínky, které musí planeta splnit', orez('o-pra', W, 905, o));
}

// ---------- 13 co ještě nevíme ----------
const karta = (id, popis, o) => svg(420, 280, popis, orez(`o-n${id}`, 420, 280, platno(420, 280) + o));
export const NEVIME = {
  super: karta('sup', 'Země, prázdné místo s otazníkem a Neptun', hvezdy(420, 280, 14, [[0, 60, 420, 230]]) + obraz('zeme', 62, 142, 20) + `<circle cx="180" cy="142" r="36" fill="none" stroke="${ZLUTA}" stroke-width="5" stroke-dasharray="11 10"/>` + text(180, 158, '?', ZLUTA, 'middle', vel(46, TUK)) + obraz('neptun', 326, 142, 77) + text(62, 242, 'Země', SVE, 'middle', vel(23, TUK)) + text(180, 242, 'super-Země', ZLUTA, 'middle', vel(23, TUK)) + text(326, 250, 'Neptun', SVE, 'middle', vel(23, TUK))),
  ledovi: karta('led', 'Neptun rozříznutý na dvě možnosti: hodně ledu, nebo hodně kamene', [[112, 0.3, 'víc ledu?'], [308, 0.66, 'víc kamene?']].map(([x, j, t]) => kruh(x, 122, 86, '#8cc3dc') + kruh(x, 122, 72, '#2f7f94') + kruh(x, 122, 72 * j, '#b8623a') + text(x, 252, t, '#fff', 'middle', vel(25, TUK))).join('')),
  devata: karta('dev', 'Malé Slunce, dráha Neptunu a daleko tmavá planeta s otazníkem', hvezdy(420, 280, 22, [[230, 30, 400, 220]], 3) + `<ellipse cx="196" cy="160" rx="172" ry="92" fill="none" stroke="#54688a" stroke-width="4" stroke-dasharray="9 9" transform="rotate(-14 196 160)"/>` + kruh(55.5, 195, 7, '#fff1b8') + `<circle cx="55.5" cy="195" r="19" fill="none" stroke="#6fd6f2" stroke-width="3"/>` + text(100, 236, 'Neptun', '#6fd6f2', 'start', vel(22, TUK)) + kruh(346, 96, 36, '#26324a', '#54688a', 4) + text(346, 112, '?', ZLUTA, 'middle', vel(46, TUK))),
};

// ---------- 15 zápis a list ----------
export const radaZapis = () => { let o = platno(700, 760); ['kamenne', 'plynni', 'ledovi'].forEach((sk, i) => { const y = 24 + i * 246, s = SKUPINY[sk], q = zeSkupiny(sk); o += `<rect x="20" y="${y}" width="660" height="220" rx="22" fill="${s.barva}" fill-opacity=".14" stroke="${s.barva}" stroke-width="5"/>` + text(44, y + 46, s.nazev, s.barva, 'start', vel(36, TUK)); q.forEach((p, k) => { const x = q.length > 2 ? 104 + k * 164 : 210 + k * 280; o += planeta(p.id, x, y + 116, p.id === 'saturn' ? 40 : sk === 'kamenne' ? 44 : 58) + text(x, y + 204, p.nazev, '#fff', 'middle', vel(28, TUK)); }); }); return svg(700, 760, 'Osm planet rozdělených do tří skupin', orez('o-zap', 700, 760, o)); };
export const radaList = () => { let o = platno(1120, 190) + slunce(0, 84, 46); PLANETY.forEach((p, i) => { const x = 128 + i * 132; o += planeta(p.id, x, 80, p.id === 'saturn' ? 30 : p.sk === 'kamenne' ? 34 : 50) + text(x, 172, 'ABCDEFGH'[i], ZLUTA, 'middle', vel(34, TUK)); }); return svg(1120, 190, 'Osm planet podle pořadí od Slunce, označené písmeny A až H', orez('o-lis', 1120, 190, o), 'stavba'); };
