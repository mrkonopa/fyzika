import { svg, cara, tvar, kruh, text, sipka, rada, f1, INK } from '../../spolecne/kod/kresby.js';
import { cislo, rychlost, posunute, CARY, PROTONY, NEUTRONY, chyceny, ATOMY, telo, UDALOSTI, MINUT, hodiny, SLOZENI, STARI } from './vypocet.js';

const TMA = '#0b1222', TUK = 'font-weight="700"', NB = '\u00a0', ZLUTA = '#ffd23f', MODRA = '#8fd0f0', CERV = '#ff7a5c', ZEL = '#7fd68a', SVE = '#c9d6e8', PLUS = '#d8453a', EL = '#59b4ff';
const vel = (n, dal = '') => `style="font-size:${n}px" ${dal}`, obrysTma = (n) => vel(n, `class="obrys-tma" ${TUK}`), nah = (i) => { const q = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return q - Math.floor(q); };
const hvezdy = (w, h, n = 40, mimo = [], fix = 0) => rada(n, (i) => { const x = nah(i + fix) * w, y = nah(i * 3 + 71 + fix) * h; return mimo.some(([a, b, c, d]) => x > a && x < c && y > b && y < d) ? '' : kruh(x, y, 1.4 + (i % 3) * 0.7, '#c9d6e8'); });
const orez = (id, w, h, o, r = 14) => `<defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${o}</g>`, obraz = (k, x, y, w, h, dal = '') => `<image href="data/${k}.webp" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" ${dal}/>`;
const platno = (w, h, b = TMA) => `<rect width="${w}" height="${h}" fill="${b}"/>`, zare = (id, x, y, r, a = '#fff6d0', b = '#ffb347') => `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${a}"/><stop offset=".35" stop-color="${b}" stop-opacity=".75"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient></defs><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})"/>`;
const kulicka = (x, y, r, b, znak = '') => `${kruh(x, y, r, b, '#fff', 2)}${znak ? cara(`M${f1(x - r * 0.45)} ${f1(y)}h${f1(r * 0.9)}${znak === '+' ? `M${f1(x)} ${f1(y - r * 0.45)}v${f1(r * 0.9)}` : ''}`, '#fff', r * 0.2) : ''}`;
// Spirální galaxie: dvě ramena, jádro a natočení
export const galaxie = (x, y, r, u = 0, b = '#a9c8ff', z = 0.55) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${u}) scale(1 ${z})">${[0, 180].map((o) => `<path transform="rotate(${o})" d="M${f1(r * 0.12)} 0C${f1(r * 0.3)} ${f1(-r * 0.55)} ${f1(r * 0.95)} ${f1(-r * 0.5)} ${f1(r)} ${f1(r * 0.12)}" fill="none" stroke="${b}" stroke-width="${f1(r * 0.24)}" stroke-linecap="round" opacity=".85"/>`).join('')}${kruh(0, 0, r * 0.3, '#fff3cf')}</g>`;

// ---------- 1 tečky na fotce ----------
export const otazka = (znam) => svg(1320, 510, 'Fotka z dalekohledu Webb, černá obloha plná malých světlých skvrn', orez('vz-ot', 1320, 510, `${obraz('foto-webb', 0, 0, 1320, 510)}
  ${znam ? [[1133, 126, 36, 1133, 212, 'galaxie', 'middle'], [285, 277, 40, 300, 350, 'galaxie', 'middle'], [568, 122, 46, 640, 74, 'hvězda u\u00a0nás v\u00a0Mléčné dráze', 'start']].map(([x, y, r, tx, ty, t, a]) => `${kruh(x, y, r, 'none', t === 'galaxie' ? ZLUTA : '#fff', 6)}${text(tx, ty, t, t === 'galaxie' ? ZLUTA : '#fff', a, obrysTma(36))}`).join('') : `${sipka(880, 190, 922, 238, ZLUTA, 8, 1.6)}${sipka(420, 60, 362, 60, ZLUTA, 8, 1.6)}${sipka(1230, 330, 1190, 292, ZLUTA, 8, 1.6)}${text(860, 172, 'co jsou ty tečky?', '#fff', 'middle', obrysTma(40))}`}${text(1300, 492, 'foto: NASA, ESA, CSA, STScI', '#fff', 'end', obrysTma(24))}`));

// ---------- 3 čím dál, tím rychleji ----------
export function graf(d) {
  const X = (q) => 170 + q * 0.86, Y = (v) => 560 - v * 0.0205, v = rychlost(d), pas = (y, posun) => { const W = (n) => 170 + (n - 400) * (860 / 350); return `<rect x="170" y="${y}" width="860" height="84" rx="8" fill="url(#vz-duha)"/>${CARY.map((n) => W(posun ? posunute(n, d) : n)).map((x) => `<rect class="${posun ? 'cara-tam' : 'cara-tady'}" x="${f1(x - 5)}" y="${y}" width="10" height="84" fill="#0b1222"/>`).join('')}`; };
  return svg(1120, 905, `Graf rychlosti galaxie, vzdálenost ${Math.round(d)} milionů světelných let`, `<defs><linearGradient id="vz-duha"><stop offset="0" stop-color="#5a35c8"/><stop offset=".16" stop-color="#2f6bff"/><stop offset=".29" stop-color="#1fc8d8"/><stop offset=".4" stop-color="#39c24a"/><stop offset=".52" stop-color="#ffe02e"/><stop offset=".62" stop-color="#ff9a1f"/><stop offset=".76" stop-color="#ec2f24"/><stop offset="1" stop-color="#7d1212"/></linearGradient></defs>${platno(1120, 905, '#fff')}
    ${rada(4, (i) => cara(`M170 ${f1(Y(i * 5000 + 5000))}H1050`, '#dfe5ec', 3))}${[5, 10, 15, 20].map((q) => text(156, Y(q * 1000) + 11, cislo(q * 1000), INK, 'end', vel(32))).join('')}${[200, 400, 600, 800, 1000].map((q) => `${cara(`M${f1(X(q))} 560v12`, INK, 4)}${text(X(q), 608, cislo(q), INK, 'middle', vel(32))}`).join('')}
    ${cara(`M170 96V560H1064`, INK, 5)}${text(150, 62, 'rychlost (km/s)', INK, 'start', vel(34, TUK))}${text(1056, 652, 'vzdálenost (miliony světelných let)', INK, 'end', vel(34, TUK))}
    ${cara(`M170 560L${f1(X(1000))} ${f1(Y(rychlost(1000)))}`, '#5b3fa0', 8)}${cara(`M${f1(X(d))} 560V${f1(Y(v))}H170`, '#5b3fa0', 4, 'stroke-dasharray="4 12"')}<g class="bod">${kruh(X(d), Y(v), 17, ZLUTA, INK, 5)}</g>
    ${text(170, 694, 'světlo vodíku tady na Zemi', INK, 'start', vel(30))}${pas(706, false).replace('height="84" rx', 'height="66" rx').replace(/height="84" fill="#0b1222"/g, 'height="66" fill="#0b1222"')}${text(170, 808, 'totéž světlo z galaxie', INK, 'start', vel(30))}${pas(820, true).replace('height="84" rx', 'height="66" rx').replace(/height="84" fill="#0b1222"/g, 'height="66" fill="#0b1222"')}`);
}

// ---------- 4 nebyl to výbuch ----------
const rozinky = [[-0.62, -0.1], [-0.3, 0.38], [-0.2, -0.45], [0.1, 0.02], [0.36, -0.42], [0.42, 0.36], [0.72, -0.04]];
const testo = (x, y, r, sipky) => `${tvar(`M${f1(x - r)} ${f1(y + r * 0.1)}C${f1(x - r)} ${f1(y - r * 0.95)} ${f1(x + r)} ${f1(y - r * 0.95)} ${f1(x + r)} ${f1(y + r * 0.1)}C${f1(x + r)} ${f1(y + r * 0.8)} ${f1(x - r)} ${f1(y + r * 0.8)} ${f1(x - r)} ${f1(y + r * 0.1)}Z`, '#e8b56b', '#a8702c', 6)}<g class="${sipky ? 'po' : 'pred'}">${rozinky.map(([a, b]) => kruh(x + a * r, y + b * r * 0.9, 15, '#4a2b3e', '#2c1724', 3)).join('')}</g>`;
export const vybuch = (n) => svg(1120, 905, 'Nahoře přeškrtnutý výbuch do prázdna, dole malé a velké těsto s rozinkami', `${platno(1120, 905)}${hvezdy(1120, 905, 80, [[200, 0, 920, 905]])}${n > 1 ? platno(1120, 465, '#eef3f8').replace('<rect', '<rect y="440"') : ''}
    <g transform="${n > 1 ? '' : 'translate(-168 90) scale(1.3)'}">${zare('vz-vy', 560, 220, 150)}${rada(12, (i) => { const u = (i / 12) * 2 * Math.PI + 0.2, a = 95, b = 150 + 40 * nah(i); return sipka(560 + a * Math.cos(u), 220 + a * Math.sin(u) * 0.8, 560 + b * 1.35 * Math.cos(u), 220 + b * Math.sin(u) * 0.85, '#ffb347', 7, 1.3); })}
    ${n > 0 ? `${cara('M330 60L790 390M790 60L330 390', CERV, 18)}${text(560, 420, 'takhle ne', CERV, 'middle', obrysTma(46))}` : text(560, 420, 'výbuch?', '#fff', 'middle', obrysTma(46))}</g>
    ${n > 1 ? `${testo(230, 660, 118, false)}${sipka(378, 660, 470, 660, INK, 9, 1.7)}${testo(780, 660, 258, true)}${text(230, 850, 'těsto na začátku', INK, 'middle', vel(34, TUK))}${text(780, 886, 'vykynuté těsto', INK, 'middle', vel(34, TUK))}` : ''}`);

// ---------- 5 mlha a první atomy ----------
const JADRA = Array.from({ length: 13 }, (_, i) => { const s = i % 5, r = Math.floor(i / 5); return [120 + s * 195 + (r === 1 ? 95 : r === 2 ? 190 : 0) + 30 * (nah(i + 5) - 0.5), 120 + r * 205 + 40 * (nah(i + 30) - 0.5), i === 4 || i === 8 ? 2 : 1]; });
export const PAPRSEK = 740; // výška, ve které letí volné světlo
export const ZLOMY = [[-20, 740], [150, 676], [230, 800], [360, 700], [470, 842], [560, 716], [700, 800]]; // světlo se odráží od elektronů, poslední bod je hrot šipky
const ELEKTRONY = (() => { // každý patří k jednomu jádru, pět jich stojí v cestě světlu
  const v = JADRA.flatMap(([x, y, q], i) => Array.from({ length: q }, (_, j) => ({ i, j, x, y, zlom: null }))), volne = [...v];
  for (const [a, b] of ZLOMY.slice(1, -1)) { const e = volne.sort((p, r) => Math.hypot(p.x - a, p.y - b) - Math.hypot(r.x - a, r.y - b)).shift(); e.zlom = [a, b]; } return [...v.filter((e) => !e.zlom), ...v.filter((e) => e.zlom)]; // ty, co stojí světlu v cestě, si jádra chytí nakonec
})();
export const POCET_ELEKTRONU = ELEKTRONY.length;
export function mlha(t, cas = 0) {
  const volne = t < ATOMY, k = Math.max(0, Math.min(1, (t - 330) / 60)), b = (a, c) => Math.round(a + (c - a) * k);
  const elektrony = ELEKTRONY.map(({ i, j, x, y, zlom }, e) => {
    const c = chyceny(e, t), f = nah(i * 3 + j + 50) * 6.3, w = 95 + 50 * nah(i * 7 + j), u = cas * 2.2 + i * 1.7 + j * Math.PI, V = zlom || [Math.max(24, Math.min(1096, x + w * Math.cos(f + cas * (0.7 + nah(i))))), Math.max(24, y + 0.75 * w * Math.sin(f * 1.7 + cas * (1.1 - nah(i + 9))))];
    return `<g class="${c >= 1 ? 'chyceny' : 'volny'}">${kulicka(V[0] + (x + 56 * Math.cos(u) - V[0]) * c, V[1] + (y + 56 * Math.sin(u) - V[1]) * c, 15, EL, '-')}</g>`;
  }).join('');
  const cesta = [ZLOMY[0], ...ELEKTRONY.flatMap(({ zlom }, e) => (zlom && !chyceny(e, t) ? [zlom] : [])).sort((a, c) => a[0] - c[0])], [zx, zy] = ZLOMY.at(-1), [px, py] = cesta.at(-1), lom = `M${cesta.map(([x, y]) => `${x} ${y}`).join('L')}L${f1(zx - (zx - px) * 0.1)} ${f1(zy - (zy - py) * 0.1)}`;
  return svg(1120, 905, `Jádra a elektrony, vesmíru je ${cislo(Math.round(t) * 1000)} let`, orez('vz-ml', 1120, 905, `<rect width="1120" height="905" fill="rgb(${b(214, 11)} ${b(112, 18)} ${b(52, 34)})"/>
    ${JADRA.map(([x, y, q]) => `${volne ? '' : `<circle cx="${f1(x)}" cy="${f1(y)}" r="56" fill="none" stroke="${EL}" stroke-width="3" stroke-dasharray="6 10" opacity=".7"/>`}${q === 2 ? `${kulicka(x - 17, y - 10, 21, '#97a3af')}${kulicka(x + 17, y + 10, 21, '#97a3af')}${kulicka(x + 14, y - 15, 21, PLUS, '+')}${kulicka(x - 14, y + 15, 21, PLUS, '+')}` : kulicka(x, y, 24, PLUS, '+')}`).join('')}
    <g class="svetlo">${volne ? `${cara(lom, '#0b1222', 15)}${cara(lom, '#fff7c2', 8)}${sipka(px, py, zx, zy, '#fff7c2', 8, 1.7)}` : `${cara(`M-20 ${PAPRSEK}H1040`, '#fff7c2', 8)}${sipka(900, PAPRSEK, 1096, PAPRSEK, '#fff7c2', 8, 1.9)}`}</g>${elektrony}
    ${volne && cesta.length < 2 ? '' : text(volne ? 1086 : 560, volne ? 872 : 830, volne ? 'světlo pořád naráží' : 'světlo letí volně', '#fff7c2', volne ? 'end' : 'middle', obrysTma(44))}`));
}

// ---------- 7 šum a holuby ----------
const holub = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k} ${Math.abs(k)})">${tvar('M-34 6C-52 0 -66 6 -78 14L-40 20C-22 34 14 30 24 8C28 -4 30 -10 40 -12C36 -28 14 -30 10 -14C2 -4 -14 -2 -34 6Z', '#8c97a8', INK, 4)}${tvar('M-30 8C-14 0 4 4 8 14C-6 22 -22 20 -30 8Z', '#6b778a')}${tvar('M12 4C8 -8 8 -16 12 -22C20 -16 32 -12 39 -9C36 2 30 10 20 14Z', '#4f8a78')}${tvar('M39 -18L50 -12L38 -9Z', '#e39b3b')}${kruh(26, -19, 3.6, '#c8412f')}${cara('M-6 26V38M8 24V38', '#c8574a', 4)}</g>`;
const televize = (x, y) => `<g transform="translate(${x} ${y})">${cara('M110 6L60 -62M130 6L190 -70', '#c9d6e8', 6)}<rect x="0" y="0" width="240" height="190" rx="20" fill="#8a5a33" stroke="${INK}" stroke-width="6"/><rect x="22" y="22" width="156" height="146" rx="22" fill="#3a4352"/>${rada(150, (i) => `<rect x="${f1(30 + 134 * nah(i + 200))}" y="${f1(30 + 124 * nah(i * 3 + 400))}" width="7" height="5" fill="${i % 3 ? '#e8edf3' : '#aab4c0'}"/>`)}${kruh(208, 60, 13, '#e8c48a', INK, 4)}${kruh(208, 106, 13, '#e8c48a', INK, 4)}${cara('M40 190V218M200 190V218', INK, 10)}</g>`;
export const objev = (n) => svg(1120, 905, 'Velká trychtýřová anténa', orez('vz-ob', 1120, 905, `<defs><linearGradient id="vz-nebe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1222"/><stop offset=".8" stop-color="#2a4570"/></linearGradient></defs><rect width="1120" height="905" fill="url(#vz-nebe)"/>${hvezdy(1120, 520, 60, [[330, 180, 1000, 560], [40, 40, 620, 130]])}
    ${tvar('M0 800H1120V905H0Z', '#3f6b45')}${rada(4, (i) => { const x = [90, 300, 860, 1050][i], y = [330, 150, 130, 380][i]; return cara(`M${x - 62} ${y}q15 -26 31 0t31 0t31 0t31 0`, n > 2 ? ZLUTA : '#7f95b8', n > 2 ? 9 : 6); })}
    <rect x="300" y="716" width="520" height="30" rx="8" fill="#6b7688" stroke="${INK}" stroke-width="5"/>${cara('M350 746L330 806M770 746L790 806M560 746V806', '#6b7688', 18)}${kruh(330, 806, 18, '#444f60', INK, 5)}${kruh(560, 806, 18, '#444f60', INK, 5)}${kruh(790, 806, 18, '#444f60', INK, 5)}
    <rect x="330" y="560" width="150" height="156" rx="6" fill="#c3cad4" stroke="${INK}" stroke-width="6"/><rect x="380" y="620" width="50" height="96" fill="#6b7688"/>
    ${tvar('M480 612L720 470C730 380 790 300 900 262L950 640L720 700L480 664Z', '#d9dee6', INK, 6)}${tvar('M720 470C730 380 790 300 900 262L950 640L740 560Z', '#8a94a5', INK, 5)}${tvar('M770 480C790 400 830 340 884 308L922 596L784 548Z', '#38435a')}${cara('M690 700L660 716M560 680V716', INK, 12)}
    ${n < 2 ? `${holub(842, 532, 1.5)}${holub(872, 420, -1.4)}${holub(604, 486, 1.4)}` : `${holub(230, 420, -1.4)}${n > 3 ? '' : holub(120, 540, -1.4)}`}
    ${text(330, 90, n > 2 ? 'ozvěna z\u00a0celého vesmíru' : 'šum ze všech stran', n > 2 ? ZLUTA : '#fff', 'middle', obrysTma(46))}${n > 3 ? televize(40, 588) : ''}${n === 1 ? text(560, 872, 'Nemůžou za to holubi?', '#fff', 'middle', obrysTma(42)) : n === 2 ? text(560, 872, 'holubi pryč, šum zůstal', '#fff', 'middle', obrysTma(42)) : ''}`));

// ---------- 8 vodík a helium ----------
const nukleony = Array.from({ length: PROTONY + NEUTRONY }, (_, i) => [130 + (i % 8) * 123, 170 + Math.floor(i / 8) * 120, i === 5 || i === 11]);
export const smes = (n) => svg(1120, 905, 'Protony a neutrony v prvních minutách a jádra, která z nich vznikla', `${platno(1120, 905, '#fff')}<rect width="1120" height="360" fill="${n > 1 ? '#f4f6f9' : '#ffe3c2'}"/>${text(560, 84, 'první minuty', INK, 'middle', vel(40, TUK))}
    <g class="nukleony">${nukleony.map(([x, y, ne]) => kulicka(x, y, 40, ne ? '#97a3af' : PLUS, ne ? '' : '+')).join('')}</g>
    ${n > 1 ? `${sipka(560, 372, 560, 436, INK, 9, 1.7)}<g class="jadra">${kulicka(178, 548, 40, '#97a3af')}${kulicka(236, 604, 40, '#97a3af')}${kulicka(236, 544, 40, PLUS, '+')}${kulicka(178, 608, 40, PLUS, '+')}${rada(12, (i) => kulicka(440 + (i % 6) * 118, 524 + Math.floor(i / 6) * 118, 40, PLUS, '+'))}</g>${text(207, 730, 'helium', INK, 'middle', vel(40, TUK))}${text(735, 730, '12 jader vodíku', INK, 'middle', vel(40, TUK))}` : ''}
    ${n > 2 ? `<rect class="podil-he" x="60" y="760" width="250" height="96" fill="#ffd23f" stroke="${INK}" stroke-width="5"/><rect class="podil-h" x="310" y="760" width="750" height="96" fill="#e9857b" stroke="${INK}" stroke-width="5"/>${text(185, 823, '25\u00a0%', INK, 'middle', vel(44, TUK))}${text(685, 823, '75\u00a0% hmotnosti', INK, 'middle', vel(44, TUK))}` : ''}`);

// ---------- 10 odkud jsou prvky ----------
const SLUPKY = [['vodík', 210, '#f6c9a0'], ['helium', 172, '#ffd23f'], ['uhlík', 134, '#f0a24a'], ['kyslík', 98, '#e0703c'], ['železo', 48, '#6b4a3a']];
export const prvky = (n) => svg(1120, 905, 'Hvězda s vrstvami prvků, její výbuch a mladé Slunce s planetami', orez('vz-pr', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 70, [[40, 40, 760, 520], [560, 480, 1120, 905], [0, 560, 520, 905]])}
    ${n < 1 ? `${zare('vz-hv', 560, 400, 420, '#fff', '#8fb8ff')}${kruh(560, 400, 290, '#cfe0ff', '#fff', 5)}` : n < 2 ? zare('vz-hv', 300, 290, 290, '#fff', '#8fb8ff') : ''}${n === 0 ? text(560, 790, 'první hvězda', '#fff', 'middle', obrysTma(42)) : ''}
    ${n > 0 ? `<g class="slupky">${SLUPKY.map(([, r, b]) => kruh(300, 290, r, b, '#0b1222', 4)).join('')}</g>${[[191, -65, 92], [153, -58, 184], [116, -38, 276], [73, 0, 368], [30, 50, 460]].map(([k, u, y], i) => { const a = (u * Math.PI) / 180; return `${cara(`M${f1(300 + k * Math.cos(a))} ${f1(290 + k * Math.sin(a))}L570 ${y}`, '#fff', 4)}${kruh(300 + k * Math.cos(a), 290 + k * Math.sin(a), 7, '#fff')}${text(588, y + 14, SLUPKY[i][0], '#fff', 'start', obrysTma(42))}`; }).join('')}` : ''}
    ${n > 1 ? `${zare('vz-su', 200, 740, 170)}${rada(16, (i) => { const u = (i / 16) * 2 * Math.PI, a = 70, b = 120 + 34 * nah(i + 3); return cara(`M${f1(200 + a * Math.cos(u))} ${f1(740 + a * Math.sin(u) * 0.85)}L${f1(200 + b * Math.cos(u))} ${f1(740 + b * Math.sin(u) * 0.85)}`, SLUPKY[i % 5][2], 9); })}${text(200, 574, 'výbuch', '#fff', 'middle', obrysTma(42))}` : ''}
    ${n > 2 ? `${sipka(390, 740, 520, 740, '#fff', 8, 1.6)}<ellipse cx="820" cy="740" rx="240" ry="92" fill="none" stroke="#6b7da0" stroke-width="4"/><ellipse cx="820" cy="740" rx="150" ry="54" fill="none" stroke="#6b7da0" stroke-width="4"/>${zare('vz-sl', 820, 740, 92)}${kruh(820, 740, 36, '#ffd23f')}${kruh(690, 767, 17, '#59a8e0', '#fff', 3)}${kruh(1014, 794, 26, '#d9a16a', '#fff', 3)}${text(820, 588, 'Slunce, Země a\u00a0ty', '#fff', 'middle', obrysTma(42))}` : ''}`));

// ---------- 11 z čeho jsi ----------
const PRVKY = [['kyslík', '#4f9ad6'], ['uhlík', '#4a4f5a'], ['vodík', '#e9857b'], ['ostatní', '#c9a640']];
export function tyc(kg, n) {
  const kilo = telo(kg), H0 = 730, k = H0 / kg; let y = 820; const pasy = kilo.map((m, i) => { const h = m * k; y -= h; return [PRVKY[i][0], PRVKY[i][1], y, h, m]; });
  const postava = 'M300 90a62 62 0 1 0 .1 0ZM196 236Q196 222 214 222H386Q404 222 404 236L436 500Q438 524 414 526Q394 526 390 506L372 372V800Q372 822 348 822H326Q308 822 308 802V560H292V802Q292 822 274 822H252Q228 822 228 800V372L210 506Q206 526 186 526Q162 524 164 500Z';
  return svg(1120, 905, `Postava rozdělená podle prvků, ${kg} kilogramů`, `${platno(1120, 905, '#fff')}<defs><clipPath id="vz-te"><path d="${postava}"/></clipPath></defs><g clip-path="url(#vz-te)">${pasy.map(([t, b, a, h]) => `<rect class="pas" x="120" y="${f1(a)}" width="360" height="${f1(h + 1)}" fill="${b}" ${n > 0 && t === 'vodík' ? '' : n > 0 ? 'opacity=".35"' : ''}/>`).join('')}</g>${tvar(postava, 'none', INK, 6)}
    ${pasy.map(([t, b, a, h, m], i) => { const ty = [610, 398, 256, 122][i], x = [350, 380, 340, 330][i]; return `${cara(`M${x} ${f1(a + h / 2)}L574 ${ty - 14}`, INK, 4)}${kruh(x, a + h / 2, 7, INK)}${kruh(596, ty - 14, 22, b, INK, 4)}${text(640, ty, `${t} ${m}${NB}kg`, INK, 'start', vel(46, TUK))}`; }).join('')}
    ${n > 0 ? text(640, 306, 'z\u00a0velkého třesku', '#b5463b', 'start', vel(38, TUK)) : ''}${n > 1 ? `${text(640, 664, 'z\u00a0hvězd', '#1d5f96', 'start', vel(38, TUK))}${text(640, 448, 'z\u00a0hvězd', '#1d5f96', 'start', vel(38, TUK))}${text(640, 172, 'z\u00a0hvězd', '#1d5f96', 'start', vel(38, TUK))}` : ''}`);
}

// ---------- 12 vesmír za jednu vyučovací hodinu ----------
const BARVA = { tresk: '#ff7a5c', hvezdy: '#8fb8ff', zeme: '#59a8e0', zivot: '#7fd68a', dino: '#e0a04a', lide: '#ffd23f' };
export const uhel = (m) => (m / MINUT) * 2 * Math.PI - Math.PI / 2;
export function ciferNik(m) {
  const X = 560, Y = 452, R = 300, V = R - 94, bod = (r, u) => [X + r * Math.cos(u), Y + r * Math.sin(u)], u = uhel(m), [rx, ry] = bod(V - 8, u), velky = m > MINUT / 2 ? 1 : 0, [ax, ay] = bod(V, uhel(0)), [bx, by] = bod(V, u);
  const kde = { tresk: [470, 74, 'end'], hvezdy: [650, 74, 'start'], zeme: [214, 660, 'end'], zivot: [204, 452, 'end'], dino: [322, 192, 'end'], lide: [404, 128, 'end'] }, videt = UDALOSTI.filter((q) => m >= q.m - 1e-6);
  return svg(1120, 905, `Hodiny s číselníkem na 45 minut, čas ${hodiny(m)}`, `${platno(1120, 905)}${hvezdy(1120, 905, 60, [[180, 90, 940, 830], [0, 0, 1120, 200], [0, 400, 300, 700]])}
    ${kruh(X, Y, R + 14, '#f6f8fb', '#5b3fa0', 12)}${m > 0.02 ? `<path class="ubehlo" d="${m >= MINUT - 1e-6 ? `M${X} ${Y - V}A${V} ${V} 0 1 1 ${X - 0.1} ${Y - V}Z` : `M${X} ${Y}L${f1(ax)} ${f1(ay)}A${V} ${V} 0 ${velky} 1 ${f1(bx)} ${f1(by)}Z`}" fill="#ddd2f3"/>` : ''}
    ${rada(45, (i) => { const a = uhel(i), [x1, y1] = bod(R, a), [x2, y2] = bod(R - (i % 5 ? 14 : 28), a); return cara(`M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}`, INK, i % 5 ? 3 : 6); })}${[0, 5, 10, 15, 20, 25, 30, 35, 40].map((q) => { const [x, y] = bod(R - 62, uhel(q)); return text(x, y + 13, q || 45, INK, 'middle', vel(38, TUK)); }).join('')}
    <path class="rucicka" d="M${X} ${Y}L${f1(rx)} ${f1(ry)}" stroke="#5b3fa0" stroke-width="12" stroke-linecap="round" fill="none"/>${kruh(X, Y, 20, '#5b3fa0')}
    ${videt.map((q) => { const [x, y] = bod(R + 14, uhel(q.m)), [tx, ty, a] = kde[q.id], x2 = tx + (a === 'end' ? 14 : -14); return `${cara(`M${f1(x)} ${f1(y)}L${x2} ${ty - 12}`, BARVA[q.id], 5)}${kruh(x, y, 17, BARVA[q.id], INK, 4)}`; }).join('')}${videt.map((q) => { const [tx, ty, a] = kde[q.id], t = q.jmeno.split(' '), dve = ['zeme', 'zivot', 'dino'].includes(q.id); return dve ? `${text(tx, ty - 22, t.slice(0, -1).join(' ').replace(/ a$/, `${NB}a`), BARVA[q.id], a, obrysTma(40))}${text(tx, ty + 22, t.at(-1), BARVA[q.id], a, obrysTma(40))}` : text(tx, ty, q.jmeno, BARVA[q.id], a, obrysTma(40)); }).join('')}
    ${text(X, 872, `${hodiny(m)}`, '#fff', 'middle', obrysTma(84))}`);
}

// ---------- 13 z čeho je vesmír ----------
const DRUH = ['#ffd23f', '#6d5bd0', '#24324f'];
export const slozeni = (n) => svg(1120, 905, 'Sto čtverečků, 5 je obyčejná hmota, 27 temná hmota a 68 temná energie', `${platno(1120, 905)}${rada(100, (i) => { const s = i % 10, r = Math.floor(i / 10), d = i < SLOZENI[0][1] ? 0 : i < SLOZENI[0][1] + SLOZENI[1][1] ? 1 : 2, zna = n > d; return `<rect class="${zna ? `d${d}` : 'nezname'}" x="${46 + s * 72}" y="${93 + r * 72}" width="64" height="64" rx="10" fill="${zna ? DRUH[d] : '#1a2338'}" stroke="${zna ? '#fff' : '#3b4866'}" stroke-width="3"/>`; })}
    ${SLOZENI.map(([t, p], d) => { if (n <= d) return ''; const y = [140, 330, 600][d], [a, b] = t.split(' '); return `${text(800, y, `${p}${NB}%`, d === 2 ? SVE : d === 1 ? '#b7abff' : DRUH[0], 'start', vel(64, TUK))}${text(800, y + 44, a, '#fff', 'start', vel(38))}${text(800, y + 84, b, '#fff', 'start', vel(38))}`; }).join('')}`);

// ---------- 14 co nevíme ----------
const karta = (popis, o, id) => svg(420, 280, popis, orez(id, 420, 280, `${platno(420, 280)}${o}`));
const otaznik = (x, y, k = 90) => text(x, y, '?', ZLUTA, 'middle', obrysTma(k));
export const NEVIME = {
  zacatek: karta('Čas běžící od třesku a otazník před ním', `${hvezdy(420, 280, 26, [[0, 60, 420, 280]])}${zare('vz-n1', 214, 150, 74)}${sipka(214, 150, 396, 150, '#fff', 7, 1.5)}${cara('M20 150H150', '#6b7da0', 6, 'stroke-dasharray="2 16"')}${otaznik(76, 126, 88)}${text(316, 200, 'čas', '#fff', 'middle', obrysTma(26))}${text(214, 252, 'třesk', '#fff', 'middle', obrysTma(26))}`, 'vz-k1'),
  velikost: karta('Kruh s galaxiemi, kam až vidíme, a otazníky kolem', `${kruh(210, 140, 98, '#1b2a4a', MODRA, 4)}${[[166, 100, 24, 20], [252, 106, 20, 70], [186, 188, 22, 110], [258, 176, 19, 10], [144, 148, 16, 50], [212, 74, 15, 0]].map(([x, y, r, u]) => galaxie(x, y, r, u)).join('')}${kruh(210, 140, 6, ZLUTA)}${otaznik(54, 160, 76)}${otaznik(366, 160, 76)}${text(210, 268, 'sem až vidíme', '#fff', 'middle', obrysTma(24))}`, 'vz-k2'),
  rychlost: karta('Dva ukazatele rychlosti, které ukazují různě', `${[[112, 67, MODRA, 'z\u00a0ozvěny'], [308, 73, CERV, 'z\u00a0galaxií']].map(([x, q, b, t]) => { const u = Math.PI * (1 + (q - 60) / 20); return `${cara(`M${x - 74} 150A74 74 0 0 1 ${x + 74} 150`, '#44557a', 14)}${sipka(x, 150, x + 62 * Math.cos(u), 150 + 62 * Math.sin(u), b, 8, 1.2)}${kruh(x, 150, 10, b)}${text(x, 204, q, b, 'middle', obrysTma(44))}${text(x, 246, t, '#fff', 'middle', obrysTma(26))}`; }).join('')}${text(210, 46, 'km/s na megaparsek', SVE, 'middle', obrysTma(22))}`, 'vz-k3'),
};

// ---------- pracovní list: prázdná časová osa ----------
export const osaList = () => svg(1000, 190, 'Časová osa se šesti místy označenými písmeny A až F', `${cara('M40 110H950', INK, 8)}${sipka(900, 110, 980, 110, INK, 8, 1.8)}${['A', 'B', 'C', 'D', 'E', 'F'].map((p, i) => `${kruh(90 + i * 160, 110, 34, '#5b3fa0', '#fff', 4)}${text(90 + i * 160, 125, p, '#fff', 'middle', vel(42, TUK))}`).join('')}${text(90, 50, 'nejdřív', INK, 'middle', vel(32))}${text(890, 50, 'nakonec', INK, 'middle', vel(32))}`, 'stavba');
export { STARI };
