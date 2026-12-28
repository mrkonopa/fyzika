import { f1, rada, INK, NEUT, JAD, SED, svg, cara, tvar, kruh, text, kulka, sipka, trojlist } from '../../spolecne/kod/kresby.js';
import { IKONY } from '../../elektrarny/kod/schema.js';
import { cislo, NB, PO_VYPNUTI, megawattu, EMISE, PODIL, ROK } from './vypocet.js';

export const PRIM = '#c0391b', SEK = '#2b6d94', CHL = '#0b7048', VODA = '#cfe3f2', BETON = '#dfe4ea', KOV = '#8b97a3';
const rect = (x, y, w, h, b, r = 0, o = INK, s = 6) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${b}" stroke="${o}" stroke-width="${s}"/>`;
const mrak = (x, y, v = 1, b = '#fff', o = '#b9c4d0') => `<g transform="translate(${x} ${y}) scale(${v})">${tvar('M-70 30a34 34 0 0 1 4 -66a48 48 0 0 1 88 -10a40 40 0 0 1 48 44a30 30 0 0 1 -8 32z', b, o, 5)}</g>`;
export const vez2d = (x, y, v, b = '#e9edf2') => `<g transform="translate(${x} ${y}) scale(${v})">${tvar('M-86 0C-60 -110 -56 -190 -62 -250H62C56 -190 60 -110 86 0Z', b, INK, 7)}<ellipse cx="0" cy="-250" rx="62" ry="13" fill="#b9c4d0" stroke="${INK}" stroke-width="6"/>${cara('M-78 -8L-62 22M-46 -4L-40 24M-14 -2L-12 25M18 -2L16 25M50 -4L44 24M80 -8L64 22', INK, 6)}</g>`;
const kopule = (x, y, v) => `<g transform="translate(${x} ${y}) scale(${v})">${tvar('M-70 0V-120Q-70 -190 0 -190Q70 -190 70 -120V0Z', BETON, INK, 7)}${cara('M-70 -112H70', INK, 5)}</g>`;

// ---------- 1 otázka: elektrárna s věžemi ----------
export const krajina = () => svg(1400, 440, 'Jaderná elektrárna, ze čtyř chladicích věží stoupají bílé mraky', `<rect width="1400" height="440" fill="#d9e9f7"/><g transform="translate(0 40)">${[[190, 90, 1.1], [330, 60, 1.4], [500, 92, 1.05], [660, 62, 1.4], [255, 118, 0.8], [600, 118, 0.8]].map((m) => mrak(...m)).join('')}<path d="M0 340Q350 318 700 336T1400 326V400H0Z" fill="#a9c98f"/>${vez2d(190, 352, 0.86)}${vez2d(500, 352, 0.86)}${vez2d(330, 372, 1)}${vez2d(660, 372, 1)}${kopule(900, 366, 0.92)}${kopule(1080, 366, 0.92)}${rect(1168, 262, 170, 104, '#f4ead6', 4)}${rada(4, (i) => rect(1186 + i * 38, 288, 20, 28, '#9db9e0', 2, INK, 3))}</g>`, 'sirsi');

// ---------- 2 druhy elektráren ----------
const ikona = (co, x, y, v) => `<g transform="translate(${x} ${y}) scale(${v})">${IKONY[co]}</g>`;
export const DRUHY = {
  para: svg(460, 230, 'Tepelná a jaderná elektrárna', `${ikona('tepelne', 20, 20, 1.9)}${ikona('jaderne', 250, 20, 1.9)}`), voda: svg(460, 230, 'Vodní a větrná elektrárna', `${ikona('vodni', 20, 20, 1.9)}${ikona('vetrne', 250, 20, 1.9)}`), bez: svg(460, 230, 'Sluneční elektrárna', ikona('slunecni', 130, 14, 2)),
};

// ---------- 3 elektrárna v řezu, tři oddělené okruhy ----------
export const TRUBKY = {
  primarni: [[[160, 300], [226, 300]], [[226, 396], [194, 396], [194, 500], [115, 500], [115, 476]]],
  sekundarni: [[[262, 236], [262, 156], [412, 156], [412, 214]], [[486, 292], [486, 352]], [[486, 452], [486, 512], [262, 512], [262, 432]]],
  chladici: [[[560, 384], [742, 384], [742, 420]], [[690, 512], [600, 512], [600, 428], [560, 428]]],
};
const BARVA = { primarni: PRIM, sekundarni: SEK, chladici: CHL };
const polo = (b) => `M${b.map((q) => q.join(' ')).join('L')}`;
export function elektrarna2d({ okruh = 'vse', popisy = true, cisla = false, faze = 0 } = {}) {
  const sviti = (k) => okruh === 'vse' || okruh === k, t = (x, y, s, k = 'vse', a = 'middle') => (popisy && !cisla && (okruh === 'vse' || k.includes(okruh)) ? text(x, y, s, INK, a) : ''), n = (x, y, c) => (cisla ? `${kruh(x, y, 24, '#ffe28a', INK, 4)}${text(x, y + 10, c, INK, 'middle', 'font-weight="700"')}` : '');
  const trubky = Object.entries(TRUBKY).map(([k, T]) => `<g class="okruh" data-okruh="${k}" opacity="${sviti(k) ? 1 : 0.22}">${T.map((b) => `${cara(polo(b), INK, 20)}${cara(polo(b), BARVA[k], 13)}`).join('')}${T.map((b) => { let zbyva = 0; return b.slice(1).map((q, i) => { const p = b[i], d = Math.hypot(q[0] - p[0], q[1] - p[1]), u = Math.atan2(q[1] - p[1], q[0] - p[0]); let s = ''; for (let x = (zbyva + faze * 46) % 46; x < d; x += 46) s += `<path class="tok" d="M-6 -5L5 0L-6 5" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" transform="translate(${f1(p[0] + x * Math.cos(u))} ${f1(p[1] + x * Math.sin(u))}) rotate(${f1((u * 180) / Math.PI)})"/>`; zbyva += 46 - (d % 46); return s; }).join(''); }).join('')}</g>`).join('');
  return svg(900, 620, 'Jaderná elektrárna v řezu: reaktor, parogenerátor, turbína, generátor, kondenzátor a chladicí věž', `<path d="M0 548H900" stroke="${INK}" stroke-width="6"/>
    ${tvar('M30 546V206Q30 76 180 76Q330 76 330 206V546Z', '#f1f4f8', INK, 14)}${cara('M30 546V206Q30 76 180 76Q330 76 330 206V546', '#b9c4d0', 6)}
    ${mrak(772, 118, 0.95)}${mrak(828, 74, 0.6)}${tvar('M676 546C704 420 712 300 704 196H852C844 300 852 420 880 546Z', '#e9edf2', INK, 7)}<path d="M684 512H872L880 546H676Z" fill="${VODA}" stroke="${INK}" stroke-width="5"/>${rada(6, (i) => cara(`M${722 + i * 22} ${440 + (i % 2) * 12}v44`, CHL, 5, 'stroke-dasharray="8 12"'))}
    ${trubky}
    ${rect(70, 232, 90, 244, VODA, 42, INK, 9)}${rada(4, (i) => `<rect x="${85 + i * 17}" y="350" width="9" height="86" rx="3" fill="${JAD}"/>`)}${rada(3, (i) => cara(`M${98 + i * 17} 196V${376}`, INK, 6))}
    ${rect(226, 236, 72, 196, '#fff', 30, INK, 7)}${cara('M230 300H274V396H230', PRIM, 9)}
    ${tvar('M396 226L548 176V322L396 272Z', '#dfe6ee', INK, 7)}${cara('M396 249H600', KOV, 12)}${rada(4, (i) => cara(`M${426 + i * 32} ${222 - i * 9}V${276 + i * 9}`, INK, 6))}
    ${rect(592, 206, 82, 86, '#f0b429', 10, INK, 7)}${rect(612, 122, 42, 44, '#fff', 4, INK, 6)}${cara('M633 206V166M622 122V84M633 122V84M644 122V84', INK, 5)}
    ${rect(412, 352, 148, 100, '#fff', 14, INK, 7)}${cara('M556 384H440V428H556', CHL, 9)}
    ${t(96, 596, 'reaktor', 'primarni')}${t(262, 596, 'parogenerátor', 'primarni sekundarni')}${t(492, 152, 'turbína', 'sekundarni')}${t(626, 328, 'generátor', 'sekundarni')}${t(478, 596, 'kondenzátor', 'sekundarni chladici')}${t(778, 596, 'chladicí věž', 'chladici')}${t(180, 50, 'kontejnment', 'primarni')}
    ${n(115, 262, '1')}${n(262, 268, '2')}${n(520, 249, '3')}${n(486, 406, '4')}${n(633, 249, '5')}${n(690, 144, '6')}${n(778, 300, '7')}`, 'elektrarna');
}

// ---------- 4 cesta energie ----------
export const ENERGIE = {
  stepeni: svg(300, 260, 'Rozštěpené jádro uranu', `${kruh(150, 130, 60, '#ffe9a8')}${kulka(92, 130, 34, JAD)}${kulka(212, 130, 29, JAD)}${sipka(66, 130, 14, 130, PRIM, 7)}${sipka(238, 130, 288, 130, PRIM, 7)}${[[150, 50], [118, 214], [186, 212]].map(([x, y]) => kulka(x, y, 9, NEUT)).join('')}`),
  teplo: svg(300, 260, 'Rozkmitané atomy v palivu', `${rect(40, 30, 220, 200, '#ffd9a0', 24)}${rada(12, (i) => { const x = 78 + (i % 4) * 48, y = 72 + Math.floor(i / 4) * 58; return `${cara(`M${x - 20} ${y - 14}q-7 14 0 28M${x + 20} ${y - 14}q7 14 0 28`, PRIM, 4)}${kulka(x, y, 13, SED)}`; })}`),
  pohyb: svg(300, 260, 'Turbína', `${cara('M20 130H280', KOV, 16)}${tvar('M60 96L240 40V220L60 164Z', '#dfe6ee', INK, 7)}${rada(5, (i) => cara(`M${84 + i * 34} ${104 - i * 11}V${156 + i * 11}`, INK, 8))}${cara('M252 74a62 62 0 0 1 4 104', SEK, 8)}<path d="M244 186l24 -2l-10 -22z" fill="${SEK}"/>`),
  elektrina: svg(300, 260, 'Stožár elektrického vedení', `${cara('M110 240L150 24L190 240M126 156H174M118 200H182M132 112L174 156M168 112L126 156M126 156L182 200M174 156L118 200', INK, 7)}${cara('M84 74H216M94 112H206', INK, 8)}${cara('M0 104Q50 100 88 80M216 80Q260 100 300 104M0 142Q50 138 96 118M206 118Q256 138 300 142', '#b45f00', 5)}`),
};

// ---------- 5 reaktor v řezu ----------
export function reaktor2d({ z = 0.5, vykon = 50 } = {}) {
  const h = 290, y0 = 330, zar = Math.min(1, vykon / 100);
  return svg(880, 730, `Reaktor v řezu, regulační tyče zasunuté ze ${cislo(z * 100, 0)} %`, `
    ${tvar('M250 200V560Q250 690 440 690Q630 690 630 560V200Z', VODA, INK, 16)}${tvar('M236 200Q236 110 440 110Q644 110 644 200Z', '#dfe6ee', INK, 12)}
    ${rect(630, 236, 110, 56, VODA, 0, INK, 10)}${rect(140, 236, 110, 56, VODA, 0, INK, 10)}<path d="M236 241H262V287H236ZM618 241H644V287H618Z" fill="${VODA}"/>${sipka(120, 264, 232, 264, SEK, 12, 1.5)}${sipka(650, 264, 770, 264, PRIM, 12, 1.5)}
    <rect x="296" y="${y0 - 12}" width="288" height="${h + 24}" rx="10" fill="#ffb300" opacity="${f1(0.65 * zar)}"/>
    ${rada(7, (i) => `<rect class="palivo" x="${302 + i * 41}" y="${y0}" width="24" height="${h}" rx="5" fill="${JAD}" stroke="${INK}" stroke-width="4"/>`)}
    ${rada(3, (i) => { const x = 334.5 + 82 * i; return `<rect class="tyc" x="${x - 6}" y="${f1(y0 - h + z * h)}" width="12" height="${h}" rx="4" fill="#2b3a4b"/><path d="M${x} ${f1(y0 - h + z * h + 4)}V60" stroke="${KOV}" stroke-width="6"/>${rect(x - 16, 30, 32, 60, KOV, 6, INK, 5)}`; })}
    ${text(108, 200, 'chladnější voda', SEK)}${text(752, 200, 'horká voda', PRIM)}${text(810, 500, 'palivo', INK)}${cara('M752 492H590', INK, 4)}${text(110, 420, 'regulační tyče', INK)}${cara('M212 412L324 380', INK, 4)}`, 'reaktor');
}

// ---------- 6 čtyři pojmy ----------
const proutky = (x, y, v, n = 4) => rada(n, (i) => `<rect x="${x + i * 40}" y="${y}" width="20" height="${v}" rx="4" fill="${JAD}" stroke="${INK}" stroke-width="4"/>`);
export const POJMY = {
  palivo: svg(340, 300, 'Palivová tableta, proutek a palivový článek', `${rect(22, 130, 44, 40, '#5b5f66', 8)}<ellipse cx="44" cy="131" rx="22" ry="8" fill="#7b8088" stroke="${INK}" stroke-width="5"/>${sipka(80, 150, 112, 150, INK, 5)}${rect(126, 40, 26, 220, '#fff', 8)}${rada(7, (i) => `<rect x="131" y="${52 + i * 29}" width="16" height="24" rx="3" fill="#5b5f66"/>`)}${sipka(166, 150, 198, 150, INK, 5)}${rada(5, (i) => rect(214 + i * 21, 40, 15, 220, '#c9ced3', 5, INK, 4))}${rect(206, 28, 112, 20, KOV, 5, INK, 5)}${rect(206, 250, 112, 20, KOV, 5, INK, 5)}`),
  moderator: svg(340, 300, 'Neutron se ve vodě sráží a zpomaluje', `<rect x="16" y="24" width="308" height="250" rx="20" fill="${VODA}"/>${[[96, 88], [170, 196], [246, 96]].map(([x, y]) => `${kulka(x + 24, y - 20, 9, '#fff')}${kulka(x + 27, y + 14, 9, '#fff')}${kulka(x, y, 21, SEK)}`).join('')}${cara('M36 246L122 118', INK, 5, 'stroke-dasharray="3 11"')}${cara('M122 118L198 170', INK, 5, 'stroke-dasharray="3 11"')}${cara('M198 170L262 220', INK, 5, 'stroke-dasharray="3 11"')}${kulka(282, 236, 13, NEUT)}`),
  regulacni: svg(340, 300, 'Regulační tyče zasunuté mezi palivo do poloviny', `${proutky(46, 90, 180, 6)}${rada(3, (i) => `<rect x="${69 + i * 80}" y="20" width="14" height="160" rx="4" fill="#2b3a4b"/>`)}${sipka(312, 156, 312, 96, SED, 6)}${sipka(312, 184, 312, 244, SED, 6)}`),
  havarijni: svg(340, 300, 'Havarijní tyče spadly mezi palivo až dolů', `${proutky(46, 90, 180, 6)}${rada(3, (i) => `<rect x="${69 + i * 80}" y="60" width="14" height="210" rx="4" fill="#c62828"/>`)}${sipka(312, 60, 312, 250, '#c62828', 9, 1.3)}`),
};

// ---------- 7 teplo po vypnutí: pruhy ve skutečném poměru ----------
export const poVypnuti = (kolik) => svg(1400, 400, 'Kolik tepla dává reaktor po vypnutí', PO_VYPNUTI.map(([kdy, pr, rozmezi], i) => { const y = 24 + i * 96, w = 7.2 * pr; return i > kolik ? '' : `<g class="radek">${text(330, y + 40, kdy, INK, 'end', 'style="font-size:34px"')}<rect class="pruh" x="360" y="${y}" width="${f1(w)}" height="60" fill="${i ? PRIM : JAD}"/>${text(360 + w + 20, y + 40, `<tspan font-weight="700">${i ? `asi${NB}` : ''}${cislo(megawattu(pr), 0)}${NB}MW</tspan>${i ? ` (${rozmezi.replace(/ /g, NB)})` : ''}`, INK, 'start', 'style="font-size:34px"')}</g>`; }).join(''), 'sirsi');

// ---------- 8 čtyři bariéry ----------
export function bariery2d(n) {
  const b = (i) => (n === i ? '#ffc83d' : n > i ? '#ffe9a8' : '#e6eaef');
  return svg(880, 730, 'Čtyři bariéry: tableta paliva, obal proutku, stěna primárního okruhu a kontejnment', `
    ${tvar('M60 700V300Q60 40 440 40Q820 40 820 300V700Z', b(4), INK, 6)}${tvar('M104 700V306Q104 84 440 84Q776 84 776 306V700Z', '#fff', INK, 5)}
    ${tvar('M210 250Q210 170 330 170Q450 170 450 250V580Q450 660 330 660Q210 660 210 580Z', b(3), INK, 5)}${tvar('M236 256Q236 196 330 196Q424 196 424 256V574Q424 634 330 634Q236 634 236 574Z', VODA, INK, 4)}${rada(5, (i) => `<rect x="${262 + i * 30}" y="330" width="14" height="240" rx="4" fill="${JAD}"/>`)}
    ${cara('M396 420L560 200M396 450L560 640', SED, 4, 'stroke-dasharray="10 10"')}<rect x="560" y="180" width="150" height="480" rx="20" fill="${b(2)}" stroke="${INK}" stroke-width="5"/><rect x="584" y="204" width="102" height="432" rx="8" fill="#fff" stroke="${INK}" stroke-width="4"/>${rada(4, (i) => rect(592, 214 + i * 105, 86, 97, n === 1 ? '#ffc83d' : n > 1 ? '#ffe9a8' : '#5b5f66', 10, INK, 4))}
    ${[[635, 262, 1], [572, 420, 2], [223, 420, 3], [82, 420, 4]].map(([x, y, i]) => (n >= i ? `${kruh(x, y, 24, INK)}${text(x, y + 10, i, '#fff', 'middle', 'font-weight="700"')}` : '')).join('')}`);
}

// ---------- 9 Česko: obrys podle Natural Earth ----------
const CR = 'M20 179L23 170L18 163L27 164L37 174L43 191L50 174L58 163L69 152L77 147L95 148L109 139L123 146L131 142L134 129L153 128L161 112L173 108L190 107L198 94L207 87L234 85L242 75L259 70L280 61L300 54L304 47L296 43L289 28L302 27L316 24L327 35L333 47L332 56L343 67L357 59L378 59L378 50L380 39L376 33L381 28L397 30L414 40L412 48L415 57L424 69L435 70L460 78L475 81L486 94L503 96L504 104L515 99L524 103L537 97L546 100L556 111L552 125L537 133L529 145L535 151L546 152L556 164L571 184L581 203L591 205L603 190L617 183L629 183L628 172L617 154L612 145L626 144L646 151L659 162L668 162L669 169L686 172L703 174L712 166L719 168L717 175L721 182L712 190L703 192L707 203L719 210L732 228L752 224L752 215L772 227L789 241L798 237L812 243L820 240L822 256L829 278L843 287L851 295L855 310L855 318L839 323L821 321L818 328L806 340L793 356L776 362L769 371L765 383L765 398L754 412L744 412L737 428L721 440L694 451L679 448L649 442L642 447L632 464L625 483L621 491L616 473L597 467L588 466L584 458L564 454L552 466L526 464L508 462L491 447L477 440L455 437L439 427L414 418L411 425L401 427L398 419L381 414L376 421L374 450L364 459L353 465L343 483L343 494L321 490L314 484L309 493L283 496L259 488L260 482L246 467L232 458L221 440L208 429L194 424L180 417L174 403L158 395L140 370L131 358L119 350L108 353L91 335L86 318L79 312L71 289L58 277L58 270L66 259L73 240L67 229L39 215L31 201L32 193L29 186Z';
const misto = (x, y, jm, a = 'start') => `${kruh(x, y, 6, SED)}${text(x + (a === 'start' ? 14 : -14), y - 10, jm, SED, a, 'style="font-size:26px"')}`;
export const cesko = (n) => svg(880, 520, 'Mapa Česka s jadernými elektrárnami Temelín a Dukovany', `${tvar(CR, '#eef3e6', INK, 5)}${misto(309, 207, 'Praha')}${kruh(580, 378, 6, SED)}${text(594, 388, 'Brno', SED, 'start', 'style="font-size:26px"')}${misto(788, 258, 'Ostrava', 'end')}${[[303, 381, 'Temelín', 2], [523, 399, 'Dukovany', 1]].map(([x, y, jm, od]) => (n >= od ? `<g class="elektrarna-cr">${kruh(x, y, 30, '#ffc83d', INK, 5)}${trojlist(x, y, 4.4)}${text(x, y - 42, jm, INK, 'middle', 'font-weight="700" style="font-size:32px"')}</g>` : '')).join('')}`);
export const podil = () => svg(880, 96, `Jádro vyrobilo ${PODIL} % české elektřiny v roce ${ROK}`, `<rect x="4" y="8" width="872" height="80" fill="#e6eaef" stroke="${INK}" stroke-width="5"/><rect class="podil" x="4" y="8" width="${f1(8.72 * PODIL)}" height="80" fill="#ffc83d" stroke="${INK}" stroke-width="5"/>${text(4 + 4.36 * PODIL, 60, `jádro ${PODIL}${NB}%`, INK, 'middle', 'font-weight="700" style="font-size:34px"')}${text(4 + 8.72 * PODIL + 4.36 * (100 - PODIL), 60, `všechno ostatní ${100 - PODIL}${NB}%`, INK, 'middle', 'style="font-size:34px"')}`, 'nizky');

// ---------- 10 CO₂ na 1 kWh ----------
export const emise = (n) => svg(1400, 440, 'Kolik gramů oxidu uhličitého připadá na jednu kilowatthodinu', EMISE.map(([co, g], i) => { const y = 8 + i * 72, w = 1.16 * g, j = co === 'jaderná'; return `<g class="radek">${text(230, y + 40, co, INK, 'end', `style="font-size:34px;font-weight:${j ? 700 : 400}"`)}<rect class="pruh" x="256" y="${y}" width="${f1(n ? w : 0)}" height="54" fill="${j ? '#ffc83d' : g > 400 ? '#4b5a6b' : '#5a9a6e'}" stroke="${INK}" stroke-width="${n ? 4 : 0}"/>${n ? text(256 + w + 18, y + 40, `<tspan font-weight="700">${g}${NB}g</tspan>`, INK, 'start', 'style="font-size:34px"') : ''}</g>`; }).join(''), 'sirsi');

// ---------- 12 bydlet blízko? ----------
export const BLIZKO = {
  zareni: svg(400, 280, 'Dávka z přírody je asi stokrát větší než z elektrárny', `${cara('M30 236H376', INK, 5)}<rect x="62" y="26" width="90" height="210" fill="#5a9a6e" stroke="${INK}" stroke-width="4"/><rect x="250" y="233.5" width="90" height="2.5" fill="#d98200"/>${text(107, 270, 'z přírody')}${text(295, 270, 'z elektrárny')}${text(295, 216, 'skoro nic', SED, 'middle', 'style="font-size:26px"')}`),
  dohled: svg(400, 280, 'Měřicí stanice v krajině', `<path d="M0 220Q110 180 220 212T400 200V280H0Z" fill="#a9c98f"/>${cara('M200 236V96', INK, 9)}${rect(150, 40, 100, 66, '#fff', 10)}${trojlist(200, 73, 4.6)}${cara('M112 40q-22 32 0 64M288 40q22 32 0 64M88 26q-34 46 0 92M312 26q34 46 0 92', SEK, 6)}`),
  priprava: svg(400, 280, 'Siréna a jodové tablety', `${cara('M110 262V120', INK, 10)}${tvar('M70 60L150 36V132L70 108Z', '#c9ced3', INK, 6)}${cara('M46 62q-18 22 0 44M172 46q28 38 0 76', PRIM, 7)}${rect(212, 108, 156, 112, '#fff', 14)}${rada(6, (i) => kruh(244 + (i % 3) * 46, 142 + Math.floor(i / 3) * 44, 15, '#f4ead6', INK, 4))}${text(290, 262, 'jod')}`),
};
