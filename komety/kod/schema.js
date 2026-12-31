import { svg, cara, tvar, kruh, text, sipka, rada, f1, kosmonaut, INK } from '../../spolecne/kod/kresby.js';
import { cislo, ODRAZI, sediva, cinnost, VODA, NAVRATY, KUIPER, OORT, HALLEY, TIHA, vyskok, naKomete, JADRA, VODY } from './vypocet.js';

const TMA = '#0b1222', TUK = 'font-weight="700"', NB = '\u00a0', ZLUTA = '#ffd23f', MODRA = '#8fd0f0', CERV = '#ff7a5c', ZEL = '#7fd68a', SVE = '#c9d6e8', PRACH = '#ffdf9e', RAD = Math.PI / 180;
const vel = (n, dal = '') => `style="font-size:${n}px" ${dal}`, obrysTma = (n) => vel(n, `class="obrys-tma" ${TUK}`), hvezdy = (w, h, n = 40, mimo = []) => rada(n, (i) => { const x = (i * i * 53 + i * 197 + 31) % w, y = (i * i * 29 + i * 113 + 17) % h; return mimo.some(([a, b, c, d]) => x > a && x < c && y > b && y < d) ? '' : kruh(x, y, 1.5 + (i % 3) * 0.7, '#c8d4e4'); });
const orez = (id, w, h, o, r = 14) => `<defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${o}</g>`, obraz = (k, x, y, w, h, dal = '') => `<image href="data/${k}.webp" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" ${dal}/>`;
const platno = (w, h, b = TMA) => `<rect width="${w}" height="${h}" fill="${b}"/>`, usek = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a))), jem = (x) => x * x * (3 - 2 * x), nah = (i) => { const q = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return q - Math.floor(q); }, valoun = (x, y, r, fix, b = '#5b5148', o = '#8a7f72') => `${tvar(`M${rada(9, (i) => { const u = (i / 9) * 2 * Math.PI, q = r * (0.86 + 0.24 * nah(i + fix)); return `${i ? 'L' : ''}${f1(x + q * Math.cos(u))} ${f1(y + q * Math.sin(u))}`; })}Z`, b, o, 4)}`, seda = (x) => { const g = Math.round(255 * sediva(x)); return `rgb(${g} ${g} ${g})`; };
const slunce = (x, y, r) => `${kruh(x, y, r * 1.5, 'rgb(255 201 60 / .18)')}${kruh(x, y, r * 1.22, 'rgb(255 201 60 / .3)')}${kruh(x, y, r, '#ffc93c')}`;

// Kometa s hlavou v bodě (x, y), ohony míří doprava, uhel ji pootočí. m = zvětšení, co: které části a jak silné jsou vidět
export function kometa(id, x, y, m = 1, uhel = 0, { plyn = 1, prach = 1, koma = 1, jadro = 0, zrcadlo = 1 } = {}) {
  const g = (k, b, d) => `<linearGradient id="${id}-${k}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${d}" y2="0"><stop offset="0" stop-color="${b}" stop-opacity=".92"/><stop offset=".45" stop-color="${b}" stop-opacity=".42"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></linearGradient>`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(uhel)}) scale(${m} ${m * zrcadlo})"><defs>${g('p', MODRA, 640)}${g('d', PRACH, 500)}<radialGradient id="${id}-k"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#d8efff" stop-opacity=".85"/><stop offset="1" stop-color="#a8d8f4" stop-opacity="0"/></radialGradient></defs>
    ${prach ? `<path d="M-6 -20C130 -22 330 30 500 190C400 200 180 120 -6 26Z" fill="url(#${id}-d)" opacity="${f1(prach)}"/>` : ''}${plyn ? `<path d="M0 -15L640 -42V20L0 15Z" fill="url(#${id}-p)" opacity="${f1(plyn)}"/>` : ''}${koma ? `<circle cx="0" cy="0" r="${f1(66 * koma)}" fill="url(#${id}-k)"/>` : ''}${jadro ? kruh(0, 0, jadro, '#39332d', '#8a7f72', 1.5) : ''}</g>`;
}

// ---------- 1 proč má ohon ----------
export function otazka(znam) {
  return svg(1320, 510, znam ? 'Fotka komety, ohon míří od Slunce' : 'Fotka komety s ohonem na noční obloze', orez('ko-ot', 1320, 510, `${obraz('foto-neowise', 0, 0, 1320, 510)}
    ${znam ? `${sipka(612, 418, 572, 496, ZLUTA, 9, 1.7)}${text(548, 474, 'tam je Slunce', ZLUTA, 'end', obrysTma(38))}${text(806, 226, 'ohon míří od něj', '#fff', 'start', obrysTma(38))}` : text(612, 474, 'kometa NEOWISE, červenec 2020', '#fff', 'end', obrysTma(32))}`));
}

// ---------- 3 jak je tmavá ----------
export const NEJVIC = 20;
export function tma(krat) {
  const X = [280, 840], Y = [205, 640], jas = (R, plne) => Math.min(1, sediva(Math.min(1, R * krat)) / sediva(Math.min(1, R * plne))), stin = (o) => `opacity="${(1 - o).toFixed(3)}"`;
  const uhli = [[-90, 20, 74], [30, -50, 88], [70, 60, 66], [-30, 74, 52]].map(([a, b, r], j) => tvar(`M${rada(7, (i) => { const u = (i / 7) * 2 * Math.PI + j, q = r * (0.86 + 0.14 * Math.sin(3 * i + j)); return `${i ? 'L' : ''}${f1(X[0] + a + q * Math.cos(u))} ${f1(Y[1] - 20 + b + q * Math.sin(u) * 0.86)}`; })}Z`, seda(ODRAZI.uhli * krat * (1 - j * 0.12)), seda(ODRAZI.uhli * krat * 1.7), 3)).join('');
  const popis = (i, j, n, t) => `${text(X[i], Y[j] + 172, n, '#fff', 'middle', vel(40, TUK))}${text(X[i], Y[j] + 218, t, SVE, 'middle', vel(32))}`;
  return svg(1120, 905, `Sníh, Měsíc, dřevěné uhlí a jádro komety na fotce, ${krat > 1 ? `zesvětlené ${Math.round(krat)}krát` : 'nastavené podle sněhu'}`, orez('ko-tm', 1120, 905, `${platno(1120, 905)}
    ${kruh(X[0], Y[0] - 20, 132, seda(ODRAZI.snih * krat))}${rada(14, (i) => { const u = i * 2.39996, q = 120 * Math.sqrt((i * 0.7548777) % 1); return kruh(X[0] + q * Math.cos(u), Y[0] - 20 + q * Math.sin(u), 6, seda(ODRAZI.snih * krat * 0.86)); })}
    ${obraz('koule-mesic', X[1] - 132, Y[0] - 152, 264, 264)}<circle cx="${X[1]}" cy="${Y[0] - 20}" r="134" fill="${TMA}" ${stin(jas(ODRAZI.mesic, 6))}/>
    ${uhli}${obraz('j-67p', X[1] - 160, Y[1] - 190, 320, 313, 'style="mix-blend-mode:lighten"')}<rect x="${X[1] - 164}" y="${Y[1] - 194}" width="328" height="322" fill="${TMA}" ${stin(jas(ODRAZI.kometa, NEJVIC))}/>
    ${popis(0, 0, 'sníh', `odrazí přes 80${NB}% světla`)}${popis(1, 0, 'Měsíc', 'asi desetinu')}${popis(0, 1, 'dřevěné uhlí', `asi 4${NB}%`)}${popis(1, 1, 'jádro komety', `asi 4${NB}%`)}`));
}

// ---------- 5 kdy se probudí ----------
const osaX = (r) => 96 + r * 164;
export function probuzeni(r, cas = 0) {
  const s = cinnost(r), x = osaX(r), T = 520, zem = (d) => `M0 ${T + 60 + d}C160 ${T + d} 260 ${T + 30 + d} 380 ${T + 64 + d}S640 ${T + 90 + d} 760 ${T + 40 + d}S1010 ${T - 6 + d} 1120 ${T + 44 + d}V905H0Z`, D = [[150, T + 26], [392, T + 66], [610, T + 86], [806, T + 24], [1000, T + 12]];
  const vytrysky = D.map(([a, b], i) => { const v = usek(s, i * 0.12, i * 0.12 + 0.35), h = 50 + 96 * v; return v <= 0 ? '' : `<path d="M${a - 9} ${b + 8}L${f1(a - 52 * v - 8)} ${f1(b - h)}Q${a} ${f1(b - h - 34)} ${f1(a + 52 * v + 8)} ${f1(b - h)}L${a + 9} ${b + 8}Z" fill="url(#ko-par)" opacity="${f1(0.35 + 0.65 * v)}"/>${rada(9, (k) => { const u = (k / 9 + cas * (0.35 + 0.02 * k)) % 1, z = ((k * 0.618) % 1) * 2 - 1; return kruh(a + z * (8 + 44 * v) * u, b - h * u, 4.5, PRACH); })}`; }).join('');
  return svg(1120, 905, `Kometa ${cislo(r, 1)}krát dál od Slunce než Země${s > 0 ? ', z ledu uniká plyn' : ', led je zmrzlý'}`, orez('ko-pr', 1120, 905, `<defs><linearGradient id="ko-par" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8f6ff" stop-opacity=".95"/><stop offset="1" stop-color="#bfe3f7" stop-opacity="0"/></linearGradient></defs>${platno(1120, 905)}${hvezdy(1120, 330, 26, [[0, 40, 1120, 250]])}
    ${cara('M96 150H1096', '#5d6f8c', 4)}${slunce(20, 150, 62)}${kometa('ko-prk', x, 150, 0.34 + 0.2 * s, 0, { plyn: s, prach: s, koma: 0.25 + 0.5 * s })}${[['Země', 1, '#6fb1e8'], ['Mars', 1.52, '#d0714a'], ['Jupiter', 5.2, '#d9b48a']].map(([n, q, b]) => `${kruh(osaX(q), 150, n === 'Jupiter' ? 20 : 12, b)}${text(osaX(q) + (n === 'Mars' ? 14 : n === 'Země' ? -14 : 0), 216, n, '#fff', 'middle', obrysTma(32))}`).join('')}
    ${kruh(x, 150, 7, '#fff')}${cara(`M${f1(x)} 62V118`, ZLUTA, 5)}${text(Math.max(110, Math.min(1010, x)), 48, 'kometa', ZLUTA, 'middle', obrysTma(34))}
    <rect y="262" width="1120" height="643" fill="#141c2e"/>${text(40, 318, 'povrch jádra zblízka', SVE, 'start', vel(34))}${text(1080, 318, s <= 0 ? 'spí' : r > VODA ? 'probouzí se' : r > 1.6 ? 'vypařuje se' : 'jede naplno', s <= 0 ? SVE : ZLUTA, 'end', vel(42, TUK))}
    ${vytrysky}${tvar(zem(0), '#4a423a', '#8a7f72', 5)}${tvar(zem(80), '#a9c9de')}${tvar(zem(190), '#7f97a8')}${rada(24, (i) => kruh((i * 197 + 40) % 1120, T + 250 + ((i * 71) % 130), 9 + (i % 4) * 3, '#5b5148'))}
    ${text(560, T + 124, 'tmavý prach', '#fff', 'middle', vel(36, TUK))}${text(560, 742, 'led', INK, 'middle', vel(40, TUK))}`));
}

// ---------- 6 z čeho se skládá ----------
export function casti(n) {
  const L = (x1, y1, x2, y2, t, b, a = 'middle') => `${cara(`M${x1} ${y1}L${x2} ${y2}`, b, 4)}${text(x2, y2 < y1 ? y2 - 14 : y2 + 42, t, b, a, obrysTma(42))}`, bunka = (i, t, u, o) => `<rect x="${20 + i * 364}" y="640" width="352" height="246" rx="14" fill="#1b2944"/>${o}${text(196 + i * 364, 836, t, '#fff', 'middle', vel(32, TUK))}${text(196 + i * 364, 872, u, SVE, 'middle', vel(28))}`;
  return svg(1120, 905, `Kometa: ${['ještě bez popisků', 'jádro', 'jádro a koma', 'jádro, koma a plynný ohon', 'jádro, koma, plynný a prachový ohon'][Math.min(n, 4)]}`, orez('ko-ca', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 620, 44, [[60, 60, 1100, 610]])}
    ${kometa('ko-cak', 232, 250, 1.32, 0, { jadro: 5 })}
    ${n > 0 ? L(228, 256, 150, 410, 'jádro', '#fff') : ''}${n > 1 ? L(210, 196, 172, 96, 'koma', '#d8efff') : ''}${n > 2 ? L(720, 224, 740, 120, 'plynný ohon', MODRA) : ''}${n > 3 ? L(560, 372, 520, 480, 'prachový ohon', PRACH) : ''}
    ${text(560, 612, 'Kdyby jádro měřilo 1\u00a0cm:', SVE, 'middle', vel(32))}
    ${n > 0 ? bunka(0, 'jádro je hrášek', 'místo asi 10\u00a0km', `${kruh(196, 730, 46, '#8fc25a', '#5d8a34', 4)}${kruh(182, 714, 12, 'rgb(255 255 255 / .5)')}`) : ''}
    ${n > 1 ? bunka(1, 'koma je hřiště', 'místo 100\u00a0000\u00a0km', `<g fill="none" stroke="#fff" stroke-width="4"><rect x="466" y="664" width="188" height="122" fill="#3f8a4c"/><path d="M560 664V786M466 700H494V750H466M654 700H626V750H654"/><circle cx="560" cy="725" r="22"/></g>`) : ''}
    ${n > 2 ? bunka(2, `ohon má 100${NB}km`, 'místo 100 milionů km', `${cara('M790 766C840 700 880 780 930 716S1020 690 1050 674', '#ffc93c', 8)}${kruh(790, 766, 11, '#fff')}${kruh(1050, 674, 11, '#fff')}${text(812, 706, 'Praha', '#fff', 'middle', vel(26))}${text(1000, 762, 'Liberec', '#fff', 'middle', vel(26))}`) : ''}`));
}

export const castiList = () => svg(1000, 420, 'Kresba komety se čtyřmi písmeny A až D', `${platno(1000, 420).replace('/>', ' rx="14"/>')}${kometa('ko-li', 190, 140, 1.15, 0, { jadro: 6 })}${[[190, 146, 110, 300, 'A'], [152, 92, 84, 62, 'B'], [560, 122, 600, 64, 'C'], [520, 250, 470, 340, 'D']].map(([a, b, c, d, p]) => `${cara(`M${a} ${b}L${c} ${d}`, '#fff', 4)}${kruh(c, d, 32, '#fff')}${text(c, d + 15, p, INK, 'middle', vel(44, TUK))}`).join('')}`).replace('<svg', '<svg class="stavba"');

// ---------- 7 dva ohony ----------
export function dva(co, t) {
  const X = 330, Y = 380, plyn = co !== 'prach', prach = co !== 'plyn';
  return svg(1120, 905, `Kometa a ${co === 'plyn' ? 'plynný ohon' : co === 'prach' ? 'prachový ohon' : 'oba ohony'}, Slunce je vlevo`, orez('ko-dv', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 40, [[100, 180, 1120, 860]])}
    ${plyn ? rada(26, (i) => { const y = 60 + ((i * 137) % 790), x = 110 + ((i * 211 + t * 420) % 1060); return Math.abs(y - Y) < 60 && x > X ? '' : cara(`M${f1(x)} ${y}h26`, '#3f6fa8', 4); }) : ''}
    ${prach && co !== 'oba' ? rada(6, (i) => sipka(120, 110 + i * 112, 236, 110 + i * 112, '#a8842c', 5, 1)) : ''}
    ${slunce(-40, 450, 130)}
    ${prach ? rada(230, (i) => { const u = (i * 0.7548777 + t * 0.11) % 1, b = 0.45 + 0.75 * ((i * 0.5698403) % 1), x = X + 640 * b * u ** 1.55, y = Y + 400 * u ** 1.12 * (1.16 - 0.22 * b) + (((i * 0.3183) % 1) - 0.5) * 34 * u; return kruh(x, y, 4.6 - 2 * u, PRACH, 'none', 0).replace('/>', ` opacity="${(0.95 - 0.8 * u).toFixed(2)}"/>`); }) : ''}
    ${plyn ? `${kometa('ko-dvk', X, Y, 1.16, 0, { prach: 0 })}${rada(16, (i) => { const u = (i * 0.618 + t * 0.8) % 1; return cara(`M${f1(X + 40 + 640 * u)} ${f1(Y - 14 + (i % 5) * 7)}h34`, '#dff3ff', 3, `opacity="${(0.9 - 0.8 * u).toFixed(2)}"`); })}` : kometa('ko-dvk', X, Y, 1.16, 0, { prach: 0, plyn: 0 })}
    ${kruh(X, Y, 7, '#39332d', '#8a7f72', 2)}${sipka(X, Y - 96, X, Y - 250, '#fff', 7, 1.4)}${text(X + 24, Y - 226, 'tudy letí kometa', '#fff', 'start', obrysTma(34))}
    ${plyn ? text(900, Y - 70, 'plynný ohon', MODRA, 'middle', obrysTma(42)) : ''}${prach ? text(330, 812, 'prachový ohon', PRACH, 'middle', obrysTma(42)) : ''}`));
}

// ---------- 10 jak to Halley poznal ----------
const rokX = (r) => 40 + (r - 1531) * (1040 / 530);
export function halley(n) {
  const B = ['#8fd0f0', '#ffd23f', '#ff9d7a'], elipsa = (x, y, a, b, c, i) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="none" stroke="${c}" stroke-width="${n ? 11 - i * 4 : 5}" transform="rotate(${n ? (i - 1) * 0.5 : 0} ${x} ${y})"/>`, Y = 540, je = (r) => r <= 1682 || (r === 1759 && n > 1) || n > 2;
  return svg(1120, 905, `Návraty Halleyovy komety na časové ose${n ? ', dráhy leží přes sebe' : ''}`, orez('ko-ha', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 420, 30, [[20, 60, 1100, 400]])}
    ${n ? `${B.map((c, i) => elipsa(560, 200, 500, 127, c, i)).join('')}${slunce(77, 200, 17)}${text(560, 214, 'jedna a tatáž dráha', '#fff', 'middle', vel(42, TUK))}` : B.map((c, i) => `${elipsa(200 + i * 360, 200, 150, 44, c, i)}${slunce(56 + i * 360, 200, 8)}${text(200 + i * 360, 300, [1531, 1607, 1682][i], c, 'middle', vel(44, TUK))}`).join('')}
    ${cara(`M20 ${Y}H1100`, '#5d6f8c', 5)}${NAVRATY.map((r, i) => { const x = rokX(r), y2 = je(r); if (!y2 && !(r === 1759 && n > 1)) return ''; const p = NAVRATY[i - 1]; return `${kruh(x, Y, 13, i < 3 ? B[i] : r > 2027 ? 'none' : '#fff', r > 2027 ? ZLUTA : 'none', 5)}${text(Math.max(60, Math.min(1060, x)), Y + 62, r, i < 3 ? B[i] : r > 2027 ? ZLUTA : '#fff', 'middle', vel(38, TUK))}${n && p !== undefined ? `${cara(`M${f1(rokX(p) + 10)} ${Y - 26}Q${f1((rokX(p) + x) / 2)} ${Y - 116} ${f1(x - 10)} ${Y - 26}`, SVE, 4)}${text((rokX(p) + x) / 2, Y - 88, `${r - p}${NB}let`, SVE, 'middle', vel(32))}` : ''}`; }).join('')}
    ${n > 1 ? `${kruh(rokX(1742), Y, 8, CERV)}${cara(`M${f1(rokX(1742))} ${Y + 78}V${Y + 112}`, CERV, 4)}${text(rokX(1742), Y + 152, 'Halley umírá 1742', CERV, 'middle', vel(34))}` : ''}${n > 2 ? text(1090, Y + 112, 'příště', ZLUTA, 'end', vel(38, TUK)) : ''}${[['Tři komety? Jejich dráhy', 'jsou si nápadně podobné.'], ['Rok 1705, Halley píše: je to jedna', 'kometa a\u00a0vrátí se v\u00a0roce 1758.'], ['První ji uviděli na Vánoce 1758.', 'Halley už to nezažil.'], ['Od té doby ji čekáme', 'pokaždé a\u00a0vždycky přiletí.']][n].map((r, i) => text(560, Y + 250 + i * 56, r, '#fff', 'middle', vel(44, TUK))).join('')}`));
}

// ---------- 11 lidé a kometa ----------
const pozadi = (b = TMA) => `<rect width="420" height="280" fill="${b}"/>`, clovek = (x, y, k, b, ruka = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${kruh(0, -66, 13, b)}${cara('M0 -50V-22M0 -22L-10 6M0 -22L10 6', b, 11)}${cara(ruka ? 'M0 -44L22 -72M0 -44L-14 -24' : 'M0 -44L-15 -66M0 -44L15 -66', b, 8)}</g>`;
export const LIDE = {
  1066: svg(420, 280, 'Lidé v roce 1066 ukazují na kometu', orez('ko-l1', 420, 280, `${pozadi('#1b2440')}${hvezdy(420, 150, 12, [[90, 20, 330, 150]])}${kometa('ko-l1k', 150, 84, 0.34, -8)}${tvar('M0 236Q210 214 420 240V280H0Z', '#0b1222')}${tvar('M318 232V150H330V138H342V150H354V138H366V150H378V138H390V150H402V232Z', '#2c3a5e', '#465a86', 3)}${clovek(90, 236, 1, '#e0b070')}${clovek(142, 240, 0.92, '#8db8e0', 0)}${clovek(206, 236, 1.04, '#e08f74')}${clovek(258, 240, 0.9, '#a5cc92', 0)}`)),
  1910: svg(420, 280, 'Lahvička prášků proti kometě a plynová maska', orez('ko-l2', 420, 280, `${pozadi('#f3ead6')}${tvar('M66 96H174V244Q174 256 162 256H78Q66 256 66 244Z', '#a86a3a', INK, 5)}<rect x="80" y="60" width="80" height="36" rx="6" fill="#e9edf2" stroke="${INK}" stroke-width="5"/><rect x="66" y="128" width="108" height="84" fill="#fff" stroke="${INK}" stroke-width="4"/>${text(120, 152, 'PRÁŠKY', INK, 'middle', vel(22, TUK))}${text(120, 177, 'proti', INK, 'middle', vel(19))}${text(120, 200, 'kometě', INK, 'middle', vel(19))}
    ${tvar('M230 116Q230 44 300 44T370 116V170Q370 214 300 214T230 170Z', '#6d7f5e', INK, 5)}${kruh(268, 116, 25, '#dcecf5', INK, 5)}${kruh(332, 116, 25, '#dcecf5', INK, 5)}<rect x="272" y="168" width="56" height="70" rx="10" fill="#8d9aa8" stroke="${INK}" stroke-width="5"/>${cara('M282 186H318M282 202H318M282 218H318', INK, 4)}`)),
  1986: svg(420, 280, 'Fotka jádra Halleyovy komety ze sondy Giotto', orez('ko-l3', 420, 280, obraz('foto-halley', 0, 0, 420, 280))),
};

// ---------- 12 odkud přilétají ----------
export const zaber = (z) => 60 * (120000 / 60) ** z; // kolik AU je od středu k okraji obrázku
const DRAHY = [['Neptun', 30.07, '#5c86e0'], ['Uran', 19.2, '#9fd6dc'], ['Saturn', 9.54, '#d8c08a'], ['Jupiter', 5.2, '#d9b48a']];
export function odkud(z) {
  const A = zaber(z), K = 430 / A, X = 560, Y = 455, uvnitr = KUIPER[1] * K, elipsa = (q, Q, sirka, uhel, b, w, dal = '') => { const a = ((q + Q) / 2) * K; return `<ellipse cx="${f1(a - q * K)}" cy="0" rx="${f1(a)}" ry="${f1(sirka * a)}" fill="none" stroke="${b}" stroke-width="${w}" transform="translate(${X} ${Y}) rotate(${uhel})" ${dal}/>`; };
  const oort = rada(620, (i) => { const u = nah(i) * 2 * Math.PI, r = Math.exp(Math.log(OORT[0]) + nah(i + 700) ** 0.55 * Math.log(OORT[1] / OORT[0])) * K, x = X + r * Math.cos(u), y = Y + r * Math.sin(u); return r < 14 || x < 0 || x > 1120 || y < 0 || y > 905 ? '' : kruh(x, y, 2.6, '#bcd3ea'); }), kuiper = uvnitr > 26 ? rada(300, (i) => { const u = nah(i) * 2 * Math.PI, r = (KUIPER[0] + (KUIPER[1] - KUIPER[0]) * nah(i + 700)) * K; return kruh(X + r * Math.cos(u), Y + r * Math.sin(u), 3, '#9fb6d6'); }) : '';
  const popisek = (x, y, t, b, xx, yy) => `${xx === undefined ? '' : cara(`M${f1(xx)} ${f1(yy)}L${f1(x)} ${f1(y - 34)}`, b, 4)}${text(x, y, t, b, 'middle', obrysTma(40))}`;
  return svg(1120, 905, `Sluneční soustava do vzdálenosti ${cislo(Math.round(A))}krát větší než Země od Slunce`, orez('ko-od', 1120, 905, `${platno(1120, 905)}${z < 0.35 ? hvezdy(1120, 905, 30, [[110, 10, 1010, 905]]) : ''}${oort}${kuiper}
    ${DRAHY.map(([, r, b]) => (r * K < 5 ? '' : kruh(X, Y, r * K, 'none', b, 3))).join('')}${uvnitr > 26 ? elipsa(0.586, 35.1, 0.26, 24, ZLUTA, 5) : ''}${z > 0.55 ? elipsa(1, 45000, 0.12, -32, CERV, 5) : ''}${slunce(X, Y, 10)}
    ${uvnitr > 190 ? popisek(560, 70, 'Kuiperův pás', '#c9dcf2') : uvnitr > 26 ? popisek(820, 660, 'Kuiperův pás', '#c9dcf2', X + uvnitr * 0.72, Y + uvnitr * 0.72) : ''}${uvnitr > 190 ? `${text(X, Y + 30.07 * K + (uvnitr > 330 ? 42 : 40), 'Neptun', '#8fb0ff', 'middle', obrysTma(32))}${text(X + 35.1 * K, Y + 35.1 * K * 0.41 + 64, 'Halleyova kometa', ZLUTA, 'middle', obrysTma(34))}` : ''}
    ${z > 0.8 ? `${popisek(560, 82, 'Oortův oblak', '#fff')}${text(820, 210, 'dráha dlouhé komety', CERV, 'middle', obrysTma(32))}` : ''}${uvnitr <= 26 ? popisek(330, 740, 'všechny planety', ZLUTA, X - 8, Y + 14) : ''}`));
}

// ---------- 13 skok ----------
export const delkaV = (m) => (m >= 1000 ? `${cislo(m / 1000, m < 10000 ? 1 : 0)}${NB}km` : m >= 100 ? `${cislo(Math.round(m / 10) * 10)}${NB}m` : m >= 1 ? `${cislo(m, m < 10 ? 1 : 0)}${NB}m` : m >= 0.01 ? `${cislo(m * 100, m < 0.1 ? 1 : 0)}${NB}cm` : `${cislo(m * 1000, m < 0.001 ? 1 : 0)}${NB}mm`);
export function skok(v) {
  const k = naKomete(v), P = [['Země', vyskok(v, TIHA.zeme), '#3f8a4c', '#8fc6f5'], ['Měsíc', vyskok(v, TIHA.mesic), '#8b8b86', TMA], ['kometa 67P', k ? k.vyska : null, '#4a423a', TMA]], M = 88, max = 400;
  return svg(1120, 905, `Skok rychlostí ${cislo(v, 1)} metru za sekundu: ${P.map(([n, h]) => `${n} ${h === null ? 'odletíš' : delkaV(h)}`).join(', ')}`, orez('ko-sk', 1120, 905, P.map(([n, h, zem, nebe], i) => {
    const x = 187 + i * 373, d = h === null ? max : Math.min(max, h * M), pres = h === null || h * M > max; return `<g><rect x="${i * 373 + (i ? 4 : 0)}" width="${i === 1 ? 369 : 372}" height="905" fill="${nebe}"/>${i ? rada(16, (j) => kruh(i * 373 + 20 + ((j * 97 + i * 31) % 330), 150 + ((j * 71) % 560), 2.2, '#c8d4e4')) : ''}
      ${i === 2 ? tvar(`M750 760Q830 716 930 744T1120 730V905H750Z`, zem, '#8a7f72', 4) : `<rect x="${i * 373 + (i ? 4 : 0)}" y="752" width="${i === 1 ? 369 : 372}" height="153" fill="${zem}"/>`}
      ${d > 6 ? cara(`M${x + 78} 748V${f1(748 - d)}`, i ? ZLUTA : INK, 5, 'stroke-dasharray="4 13"') : ''}${kosmonaut(x, f1(752 - d), 0.86, 1)}${pres ? sipka(x + 78, 748 - max + 30, x + 78, 748 - max - 70, ZLUTA, 7, 1.4) : ''}
      ${text(x, 68, n, i ? '#fff' : INK, 'middle', vel(42, TUK))}${text(x, 124, h === null ? 'už nespadneš' : `vyskočíš ${delkaV(h)}`, i ? ZLUTA : INK, 'middle', vel(34, TUK))}</g>`;
  }).join('')));
}

// ---------- 14 náraz do komety ----------
export const naraz = (n) => svg(1120, 905, n ? 'Kometa Tempel 1 před nárazem a 67 sekund po něm' : 'Kometa Tempel 1 před nárazem', orez('ko-na', 1120, 905, `${platno(1120, 905, '#000')}
  ${obraz('foto-pred', 10, 150, 540, 540)}${n ? obraz('foto-naraz', 570, 150, 540, 540) : `<rect x="590" y="170" width="500" height="500" rx="14" fill="#141c2e"/>${text(840, 460, '?', '#5d6f8c', 'middle', vel(140, TUK))}`}
  ${text(280, 96, 'před nárazem', '#fff', 'middle', vel(42, TUK))}${text(840, 96, n ? '67 sekund po něm' : 'a potom?', '#fff', 'middle', vel(42, TUK))}
  ${n > 1 ? `${text(560, 772, 'Vyletěl prach jemný jako pudr.', ZLUTA, 'middle', vel(42, TUK))}${text(560, 838, 'Prachu bylo víc než ledu.', '#fff', 'middle', vel(38))}` : n ? '' : text(560, 792, 'Letí na ni závaží těžké 370\u00a0kg.', ZLUTA, 'middle', vel(42, TUK))}`));

// ---------- 15 jak jsou velká ----------
const FOTKY = { borrelly: [560, 436, 493.8, 280, 217.9], tempel: [487, 560, 504.2, 245.3, 287.3], wild: [494, 560, 463.4, 247.1, 280], '67p': [560, 547, 574, 298.6, 273.7], hartley: [560, 458, 485.7, 280, 229] }; // šířka, výška, změřená délka jádra, střed jádra
export const KM = 36; // dílků kresby na 1 km
export function jadra() {
  const f = (k, x, y, ty) => { const [w, h, osa, sx, sy] = FOTKY[k], m = (JADRA[k][1] * KM) / osa; return `${obraz(`j-${k}`, x - sx * m, y - sy * m, w * m, h * m)}${text(x, ty, JADRA[k][0], '#fff', 'middle', obrysTma(34))}${text(x, ty + 40, `${cislo(JADRA[k][1], JADRA[k][1] % 1 ? 1 : 0)}${NB}km`, PRACH, 'middle', obrysTma(32))}`; };
  return svg(1120, 905, 'Jádra šesti komet ve správném poměru, největší je Halleyova, nejmenší Hartley 2', orez('ko-ja', 1120, 905, `${platno(1120, 905)}
    <ellipse cx="300" cy="180" rx="${7.5 * KM}" ry="${4 * KM}" fill="#141c2e" stroke="${ZLUTA}" stroke-width="5" stroke-dasharray="16 12"/>${text(300, 178, 'Halleyova', '#fff', 'middle', vel(40, TUK))}${text(300, 226, `15${NB}km`, PRACH, 'middle', vel(36))}
    ${f('borrelly', 850, 150, 312)}${f('tempel', 170, 540, 712)}${f('wild', 470, 550, 712)}${f('67p', 740, 560, 712)}${f('hartley', 990, 570, 712)}
    ${cara(`M${560 - 2.5 * KM} 846H${560 + 2.5 * KM}M${560 - 2.5 * KM} 830V862M${560 + 2.5 * KM} 830V862`, ZLUTA, 6)}${text(560 + 2.5 * KM + 26, 858, `5${NB}km, hodina chůze`, ZLUTA, 'start', vel(34, TUK))}`));
}

// ---------- 16 srážka s Jupiterem ----------
const JUP = [738, 350, 70]; // kometa ho mine 0,6 jeho poloměru nad mraky, tam se roztrhne
const draha9 = (u) => { const t = (-62 + 372 * u) * RAD, a = 420, b = 220, x = 430 + a * Math.cos(t), y = JUP[1] + b * Math.sin(t), k = jem(usek(u, 0.8, 1)); return [x + (JUP[0] - 54 - x) * k, y + (JUP[1] + 34 - y) * k]; };
export const kusy9 = (t) => { const u = 0.96 * t, r = usek(t, 0.17, 0.75); return t < 0.17 ? [draha9(u)] : Array.from({ length: 21 }, (_, i) => draha9(Math.min(0.965, u + (i - 10) * 0.009 * (0.15 + 0.85 * r)))); };
export function srazka(t) {
  const K = kusy9(t), kdy = t < 0.17 ? 'červenec 1992' : t < 0.3 ? '1992: roztrhaná' : t < 0.55 ? '1993: objevená' : t < 0.97 ? '1993 až 1994' : 'červenec 1994';
  return svg(1120, 905, `Kometa Shoemaker-Levy 9 u Jupiteru, ${kdy}`, orez('ko-sr', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 46, [[20, 20, 520, 110], [0, 110, 880, 590], [20, 600, 1110, 900]])}
    <path d="M${Array.from({ length: 90 }, (_, i) => draha9((0.96 * i) / 89).map(f1).join(' ')).join('L')}" fill="none" stroke="#5d6f8c" stroke-width="4" stroke-dasharray="6 13"/>
    ${obraz('koule-jupiter', JUP[0] - JUP[2], JUP[1] - JUP[2], 2 * JUP[2], 2 * JUP[2])}${text(1000, 362, 'Jupiter', '#fff', 'middle', vel(40, TUK))}
    ${K.map(([x, y], i) => (t >= 0.97 ? (i < 6 ? `<ellipse cx="${JUP[0] - 40 + i * 15.5}" cy="${JUP[1] + 45 - (i % 2) * 4}" rx="${5 + (i % 3) * 1.2}" ry="4" fill="#3a2318"/>` : '') : `${kruh(x, y, t < 0.17 ? 20 : 9, 'rgb(200 230 255 / .4)')}${kruh(x, y, t < 0.17 ? 9 : 5, '#fff')}`)).join('')}
    ${text(40, 80, kdy, ZLUTA, 'start', vel(48, TUK))}${t < 0.97 ? text(560, 740, t < 0.17 ? 'Kometa míjí Jupiter hodně zblízka.' : t < 0.3 ? 'Jupiter ji roztrhal na kusy.' : 'Kusy letí za sebou jako korálky.', '#fff', 'middle', vel(44)) : ''}
    ${t >= 0.97 ? `${orez('ko-sr2', 300, 280, '', 0).replace(/<g.*$/, '')}${obraz('foto-jizvy', 60, 604, 300, 280)}${text(400, 700, 'Skutečná fotka z Hubbleova', '#fff', 'start', vel(36))}${text(400, 748, 'dalekohledu: tmavé skvrny', '#fff', 'start', vel(36))}${text(400, 796, 'po dopadech na Jupiter', '#fff', 'start', vel(36))}` : ''}`));
}

// ---------- 17 voda ----------
export function voda(n) {
  const Z = 700, H = 150, sloupec = (x, v, b, t, dal = '', pod = '') => `<rect x="${x - 95}" y="${f1(Z - v * H)}" width="190" height="${f1(v * H)}" fill="${b}" ${dal}/>${text(x, Z + 54, t, '#fff', 'middle', vel(36, TUK))}${text(x, Z + 100, pod, SVE, 'middle', vel(32))}`;
  return svg(1120, 905, `Kolik těžkého vodíku je ve vodě: moře${n > 0 ? ', kometa podle měření z roku 2014 asi 3krát víc' : ''}${n > 1 ? ', po opravě v roce 2024 podobně jako v moři' : ''}`, orez('ko-vo', 1120, 905, `<defs><pattern id="ko-sraf" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="26" height="26" fill="#4a7fae"/><rect width="12" height="26" fill="#9cc6e6"/></pattern></defs>${platno(1120, 905)}
    ${text(560, 70, 'kolik je ve vodě těžkého vodíku', SVE, 'middle', vel(36))}${cara(`M60 ${Z}H1060`, '#5d6f8c', 5)}
    ${sloupec(210, VODY.more, '#3f8fd0', 'moře', '', 'na Zemi')}${n > 0 ? sloupec(560, VODY.stare, '#d98a5a', 'kometa 67P', n > 1 ? 'opacity=".45"' : '', 'měřeno 2014') : `${text(560, 560, '?', '#5d6f8c', 'middle', vel(120, TUK))}${text(560, Z + 54, 'kometa 67P', '#fff', 'middle', vel(36, TUK))}`}${n > 0 ? text(560, Z - VODY.stare * H - 20, 'asi 3krát víc', n > 1 ? SVE : '#ffb48a', 'middle', vel(36, TUK)) : ''}
    ${n > 1 ? `${cara(`M470 ${Z - 20}L650 ${f1(Z - VODY.stare * H + 20)}`, CERV, 10)}${sloupec(910, VODY.nove, 'url(#ko-sraf)', 'kometa 67P', '', 'opraveno 2024')}${text(910, Z - VODY.nove * H - 64, 'podobně', ZEL, 'middle', vel(36, TUK))}${text(910, Z - VODY.nove * H - 20, 'jako v moři', ZEL, 'middle', vel(36, TUK))}` : ''}`));
}

// ---------- 18 co po ní zůstane ----------
export function prach(n) {
  const X = 330, Y = 430, R = 230, u = -0.62, E = [X + R * Math.cos(u), Y + R * Math.sin(u)], bod = (t) => { const a = 700, b = 215, c = Math.cos(t), s = Math.sin(t), f = -0.2, x = 560 - a * c, y = b * s; return [330 + (x - 60) * Math.cos(f) - y * Math.sin(f) - 80, 442 + (x - 60) * Math.sin(f) + y * Math.cos(f)]; };
  return svg(1120, 905, `Dráha komety plná prachu kříží dráhu Země${n > 1 ? ', na obloze jsou vidět meteory' : ''}`, orez('ko-pc', 1120, 905, `${platno(1120, 905)}${hvezdy(1120, 905, 34, [[40, 150, 1120, 700], [20, 690, 1110, 900]])}
    <path d="M${Array.from({ length: 121 }, (_, i) => bod((i / 120) * 2 * Math.PI).map(f1).join(' ')).join('L')}" fill="none" stroke="#5d6f8c" stroke-width="3"/>${rada(420, (i) => { const [x, y] = bod(((i * 0.7548777) % 1) * 2 * Math.PI), q = ((i * 0.5698403) % 1) - 0.5, p = ((i * 0.3183099) % 1) - 0.5; return x > 1130 ? '' : kruh(x + q * 34, y + p * 34, 3, PRACH); })}
    ${kruh(X, Y, R, 'none', '#6fb1e8', 5)}${slunce(X, Y, 30)}${((b) => `${kometa('ko-pck', ...b, 0.42, Math.atan2(b[1] - Y, b[0] - X) / RAD)}${text(b[0] - 20, b[1] + 66, 'kometa', '#fff', 'middle', obrysTma(36))}`)(bod(4.4))}${text(850, 330, 'prach na její dráze', PRACH, 'middle', obrysTma(38))}
    ${n > 0 ? `${kruh(...prusecik(bod, X, Y, R), 24, '#6fb1e8', '#fff', 4)}${((p) => text(p[0] + 40, p[1] + 14, 'Země v srpnu', '#bfe0ff', 'start', obrysTma(36)))(prusecik(bod, X, Y, R))}` : ''}
    ${n > 1 ? `<rect x="600" y="600" width="500" height="285" rx="14" fill="#16243f" stroke="#fff" stroke-width="4"/>${tvar('M602 850L700 812L770 846L870 796L980 850L1098 820V871Q1098 883 1086 883H614Q602 883 602 871Z', '#0b1222')}${[[660, 640, 90], [760, 660, 70], [880, 630, 110], [1000, 690, 80], [820, 730, 60]].map(([x, y, d]) => `${cara(`M${x} ${y}l${d} ${d * 0.62}`, '#fff', 4, 'opacity=".55"')}${kruh(x + d, y + d * 0.62, 5, '#fff')}`).join('')}${text(850, 846, 'Perseidy', ZLUTA, 'middle', obrysTma(38))}` : ''}`));
}
// kde prachová dráha protne dráhu Země (vpravo nahoře)
function prusecik(bod, X, Y, R) { let nej = [1e9, 0]; for (let i = 0; i < 2000; i++) { const p = bod((i / 2000) * 2 * Math.PI), d = Math.abs(Math.hypot(p[0] - X, p[1] - Y) - R); if (p[1] < Y && p[0] > X && d < nej[0]) nej = [d, p]; } return nej[1]; }
export const zemeVPrachu = () => { let vysl; prach(1).replace(/<circle cx="([\d.]+)" cy="([\d.]+)" r="24.0"/, (_, x, y) => { vysl = [+x, +y]; }); return vysl; };

// ---------- 19 co nevíme ----------
const otaznik = (x, y, n = 86) => text(x, y, '?', '#fff', 'middle', obrysTma(n));
export const NEVIME = {
  oblak: svg(420, 280, 'Slunce uprostřed oblaku teček a otazník', orez('ko-n1', 420, 280, `${pozadi()}${rada(170, (i) => { const u = nah(i) * 2 * Math.PI, r = 62 + 74 * nah(i + 300) ** 0.7; return kruh(210 + r * Math.cos(u) * 1.25, 140 + r * Math.sin(u), 2.6, '#9fb6d6'); })}${slunce(210, 140, 8)}${otaznik(210, 118, 60)}`)),
  vznik: svg(420, 280, 'Dva kusy ledu a prachu se k sobě blíží a otazník', orez('ko-n2', 420, 280, `${pozadi()}${hvezdy(420, 280, 18, [[30, 40, 400, 250]])}${valoun(112, 138, 64, 3)}${valoun(322, 146, 50, 20)}${sipka(168, 236, 204, 236, ZLUTA, 6, 1.2)}${sipka(290, 236, 254, 236, ZLUTA, 6, 1.2)}${otaznik(222, 168)}`)),
  cizi: svg(420, 280, 'Kometa prolétá kolem Slunce a míří zase pryč', orez('ko-n3', 420, 280, `${pozadi()}${hvezdy(420, 280, 22, [[120, 30, 420, 250]])}${cara('M20 40Q250 128 236 156T20 262', '#5d6f8c', 4, 'stroke-dasharray="6 11"')}${slunce(168, 152, 17)}${kometa('ko-n3k', 92, 228, 0.3, 135, { zrcadlo: -1 })}${sipka(52, 50, 104, 72, ZLUTA, 6, 1.2)}${otaznik(320, 170)}`)),
};
