import { f1, rada, INK, KLAD, NEU, JAD, SED, svg, cara, tvar, kruh, text, kulka, vlnka, sipka, jadro2d } from '../../spolecne/kod/kresby.js';
import { PRIM, SEK, KOV } from '../../jaderna-elektrarna/kod/schema.js';
import { NB, TEPLOTY, START, ITER } from './vypocet.js';

export const PLAZMA = '#e06bb0', MED = '#c9722c'; const SVET = '#f7d3e8';
const rect = (x, y, w, h, b, r = 0, o = INK, s = 6) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${b}" stroke="${o}" stroke-width="${s}"/>`;
const paprsky = (x, y, a, b, n, barva, w = 9) => rada(n, (i) => { const u = (i * 2 * Math.PI) / n; return cara(`M${f1(x + a * Math.cos(u))} ${f1(y + a * Math.sin(u))}L${f1(x + b * Math.cos(u))} ${f1(y + b * Math.sin(u))}`, barva, w); });
const blesk = (x, y, v, b = '#ffd84d') => `<path transform="translate(${x} ${y}) scale(${v})" d="M10 -60L-26 10H-4L-14 60L28 -14H4Z" fill="${b}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
// průřez plazmatem ve tvaru písmene D; kam = 1 doprava, −1 doleva
const dcko = (x, y, a, b, kam, vypln, o = INK, w = 6) => tvar(`M${x - kam * a} ${y - b * 0.55}Q${x - kam * a} ${y - b} ${x - kam * a * 0.4} ${y - b}Q${x + kam * a} ${y - b * 0.8} ${x + kam * a} ${y}Q${x + kam * a} ${y + b * 0.8} ${x - kam * a * 0.4} ${y + b}Q${x - kam * a} ${y + b} ${x - kam * a} ${y + b * 0.55}Z`, vypln, o, w);

// ---------- 2 ve hvězdě ----------
export const HVEZDA = {
  stred: svg(400, 280, 'Slunce v řezu, ve středu je nejvíc horko', `${kruh(200, 142, 122, '#ffd84d', '#e8952a', 7)}${kruh(200, 142, 84, '#f9b233')}${kruh(200, 142, 42, '#e8662a')}${text(200, 152, 'střed', '#fff', 'middle', 'font-weight="700"')}`),
  slouceni: svg(400, 280, 'Čtyři jádra vodíku se spojí v jedno jádro helia', `${[[44, 78], [98, 118], [44, 168], [98, 208]].map(([x, y]) => kulka(x, y, 25, KLAD, '+')).join('')}${sipka(150, 142, 226, 142, INK, 8, 1.2)}${jadro2d(312, 142, 2, 2, 28)}${text(76, 268, '4× vodík')}${text(312, 268, 'helium')}`),
  hmota: svg(400, 280, 'Helium je lehčí než čtyři jádra vodíku, rozdíl se změní v energii', `${tvar('M200 236L172 262H228Z', KOV, INK, 6)}${cara('M200 236V92M70 118L330 66', INK, 9)}${cara('M70 118L30 178H110ZM330 66L290 126H370Z', INK, 5)}${tvar('M22 178H118Q108 208 70 208T22 178Z', '#e6edf5', INK, 6)}${tvar('M282 126H378Q368 156 330 156T282 126Z', '#e6edf5', INK, 6)}${[[48, 166], [76, 166], [62, 144], [90, 146]].map(([x, y]) => kulka(x, y, 14, KLAD, '+')).join('')}${jadro2d(330, 100, 2, 2, 14)}`),
};

// ---------- 3 deuterium a tritium ----------
export function reakce(n) { // 0 a 1 před, 2 sloučení, 3 po, 4 energie
  const po = n >= 2;
  return svg(1400, 430, po ? 'Po sloučení odlétá jádro helia a neutron' : 'Deuterium a tritium letí proti sobě', po
    ? `${paprsky(700, 200, 70, 128, 14, '#f6c945', 12)}${kruh(700, 200, 60, '#fff3c4', '#f0a92b', 8)}${sipka(556, 200, 450, 200, INK, 9, 1.4)}${jadro2d(350, 200, 2, 2, 42)}${sipka(844, 200, 1090, 200, INK, 9, 1.4)}${kulka(1160, 200, 42, NEU)}${text(350, 350, 'helium', INK, 'middle', 'style="font-size:40px" font-weight="700"')}${text(1160, 350, 'neutron', INK, 'middle', 'style="font-size:40px" font-weight="700"')}${n >= 3 ? `${text(350, 402, 'pětina energie', '#a86200', 'middle', 'style="font-size:38px" font-weight="700"')}${text(1160, 402, 'čtyři pětiny energie', '#a86200', 'middle', 'style="font-size:38px" font-weight="700"')}` : ''}`
    : `${jadro2d(330, 200, 1, 1, 42)}${sipka(440, 200, 580, 200, INK, 9, 1.4)}${jadro2d(1070, 200, 1, 2, 42)}${sipka(950, 200, 810, 200, INK, 9, 1.4)}${text(330, 350, 'deuterium', INK, 'middle', 'style="font-size:40px" font-weight="700"')}${text(330, 402, '1 proton, 1 neutron', SED, 'middle', 'style="font-size:36px"')}${text(1070, 350, 'tritium', INK, 'middle', 'style="font-size:40px" font-weight="700"')}${text(1070, 402, '1 proton, 2 neutrony', SED, 'middle', 'style="font-size:36px"')}`);
}

// ---------- 4 odpuzování ----------
export function srazka({ r, stav }) {
  const od = 84 + ((r - 1) * 82) / (START - 1), R = 42, F = Math.min(150, 190 / r ** 1.1);
  if (stav === 'slouceno') return svg(880, 520, 'Jádra se dotkla a sloučila', `${paprsky(440, 250, 96, 170, 16, '#f6c945', 13)}${kruh(440, 250, 84, '#fff3c4', '#f0a92b', 8)}${jadro2d(440, 250, 2, 3, 30)}${text(440, 492, 'jádra se dotkla a sloučila se', INK, 'middle', 'style="font-size:34px" font-weight="700"')}`);
  const a = 440 - od - (r - 1) * 20, b = 880 - a, blizko = r < 4.5;
  return svg(880, 520, `Dvě kladná jádra, vzdálenost ${r.toFixed(1).replace('.', ',')}`, `${cara('M40 250H840', '#d5dfeb', 5, 'stroke-dasharray="4 14"')}<g class="levo">${jadro2d(a, 250, 1, 1, R)}</g><g class="pravo">${jadro2d(b, 250, 1, 2, R)}</g>${blizko ? `<g class="sila">${sipka(a - 10, 120, a - 10 - F, 120, PRIM, 11, 1.4)}${sipka(b + 10, 120, b + 10 + F, 120, PRIM, 11, 1.4)}</g>${text(440, 60, 'odpuzují se', PRIM, 'middle', 'style="font-size:34px" font-weight="700"')}` : ''}${text(440, 492, { odraz: 'jádra se odrazila a letí zpátky', ceka: 'jádra čekají na startu' }[stav] || 'jádra letí proti sobě', INK, 'middle', 'style="font-size:34px" font-weight="700"')}`);
}

// ---------- 1 teploty: otázka, pak se pruhy odkrývají ----------
export const teploty = (n) => svg(1520, 400, 'Srovnání teplot', TEPLOTY.map(([co, t, napis], i) => { const y = 24 + i * 126, w = 4.6 * t, zna = i < n; return `<g class="radek">${text(430, y + 58, co, INK, 'end', 'style="font-size:40px"')}${zna ? `<rect class="pruh" x="456" y="${y}" width="${f1(w)}" height="86" fill="${i === 2 ? PLAZMA : '#f0a92b'}"/>` : `<rect x="458" y="${y + 2}" width="82" height="82" rx="12" fill="#eef1f5" stroke="#b9c3cf" stroke-width="4"/>`}${zna ? text(456 + w + 22, y + 58, napis, INK, 'start', 'style="font-size:42px" font-weight="700"') : text(499, y + 62, '?', SED, 'middle', 'style="font-size:52px" font-weight="700"')}</g>`; }).join(''));

// ---------- 6 tokamak v řezu, náhrada za 3D ----------
const CASTI = { vse: ['plazma', 'komora', 'civky'], plazma: ['plazma'], komora: ['komora'], civky: ['civky'] };
export function tokamak2d(co = 'vse', popisy = true) {
  const o = (x) => `opacity="${CASTI[co].includes(x) ? 1 : 0.18}"`, y = 300;
  return svg(880, 620, 'Tokamak v řezu: uprostřed cívka, vlevo a vpravo průřez prstencem plazmatu', `<g data-cast="civky" ${o('civky')}>${[1, -1].map((s) => dcko(440 + s * 230, y, 168, 236, s, MED, INK, 6)).join('')}${[1, -1].map((s) => dcko(440 + s * 230, y, 140, 208, s, '#fff', INK, 6)).join('')}${rect(398, 80, 84, 440, MED, 8)}${rada(10, (i) => cara(`M398 ${120 + i * 40}H482`, INK, 4))}${[[190, 40], [690, 40], [190, 560], [690, 560]].map(([x, z]) => rect(x - 28, z - 18, 56, 36, '#7d93ab', 6, INK, 5)).join('')}</g><g data-cast="komora" ${o('komora')}>${[1, -1].map((s) => dcko(440 + s * 230, y, 122, 182, s, '#f4f7fa', KOV, 14)).join('')}</g><g data-cast="plazma" ${o('plazma')}>${[1, -1].map((s) => `${dcko(440 + s * 230, y, 88, 140, s, PLAZMA, 'none', 0)}${dcko(440 + s * 230, y, 50, 86, s, SVET, 'none', 0)}`).join('')}</g>${popisy ? `${text(670, 312, 'plazma', INK, 'middle', 'font-weight="700"')}${text(440, 604, 'prostřední cívka', INK, 'middle', 'font-weight="700"')}` : ''}`);
}
// 7 pole v tokamaku shora, náhrada za 3D
export function pole2d(co) {
  const S = [440, 310], K = (R) => `M${S[0] + R} ${S[1]}A${R} ${R} 0 1 0 ${S[0] - R} ${S[1]}A${R} ${R} 0 1 0 ${S[0] + R} ${S[1]}`, civky = rada(18, (i) => { const u = (i * Math.PI) / 9; return cara(`M${f1(S[0] + 118 * Math.cos(u))} ${f1(S[1] + 118 * Math.sin(u))}L${f1(S[0] + 290 * Math.cos(u))} ${f1(S[1] + 290 * Math.sin(u))}`, MED, 14); }), sip = (R, n, b, w) => rada(n, (i) => { const u = (i * 2 * Math.PI) / n; return `<path d="M0 0L-26 -15V15Z" fill="${b}" transform="translate(${f1(S[0] + R * Math.cos(u))} ${f1(S[1] + R * Math.sin(u))}) rotate(${f1((u * 180) / Math.PI - 90)}) scale(${w})"/>`; });
  let vlna = ''; for (let i = 0; i <= 360; i++) { const u = (i * Math.PI) / 180, R = 205 + 48 * Math.cos(6 * u); vlna += `${i ? 'L' : 'M'}${f1(S[0] + R * Math.cos(u))} ${f1(S[1] + R * Math.sin(u))}`; }
  return svg(880, 620, { civky: 'Cívky kolem prstence a siločáry po obvodu', proud: 'Proud teče plazmatem dokola', spolu: 'Siločáry se ovíjejí kolem prstence' }[co], `${co === 'civky' ? civky : ''}<path d="${K(262)}" fill="none" stroke="none"/><circle cx="440" cy="310" r="205" fill="none" stroke="${PLAZMA}" stroke-width="112" opacity="${co === 'civky' ? 0.55 : 0.4}"/>${co === 'civky' ? `${cara(K(180), SEK, 6)}${cara(K(230), SEK, 6)}${sip(180, 4, SEK, 1)}${sip(230, 4, SEK, 1)}` : co === 'proud' ? `${cara(K(205), PRIM, 16)}${sip(205, 5, PRIM, 1.7)}${rada(10, (i) => { const u = ((i + 0.5) * Math.PI) / 5, b = (q) => [S[0] + q * Math.cos(u), S[1] + q * Math.sin(u)]; return sipka(...b(158), ...b(258), SEK, 7, 1.2); })}` : `${cara(vlna + 'Z', SEK, 8)}`}${kruh(440, 310, 74, MED, INK, 6)}`);
}

// ---------- 8 čím ohřát plazma ----------
const prsten = (x, y, a, b, w = 34, o = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="none" stroke="${PLAZMA}" stroke-width="${w}" opacity="${o}"/>`;
export const OHREV = {
  proud: svg(400, 280, 'Prostřední cívka vybudí v plazmatu proud', `${prsten(200, 168, 138, 58)}${rect(168, 34, 64, 132, MED, 6)}${rada(5, (i) => cara(`M168 ${56 + i * 22}H232`, INK, 4))}<path d="M62 168A138 58 0 0 0 338 168" fill="none" stroke="${PLAZMA}" stroke-width="34"/>${cara('M92 204Q200 246 300 206', PRIM, 8)}${sipka(296, 208, 322, 190, PRIM, 8, 1.2)}`),
  vlny: svg(400, 280, 'Mikrovlny ohřívají plazma jako jídlo v troubě', `${kruh(272, 142, 86, PLAZMA)}${kruh(272, 142, 48, SVET)}${rect(20, 104, 62, 76, KOV, 8)}${[116, 142, 168].map((y) => vlnka(90, y, 92, 11, 3, PRIM, 6)).join('')}`),
  atomy: svg(400, 280, 'Proud rychlých atomů vletí do plazmatu', `${kruh(276, 142, 86, PLAZMA)}${kruh(276, 142, 48, SVET)}${rada(5, (i) => `${cara(`M${26 + (i % 2) * 34} ${86 + i * 28}h70`, '#9fb0c2', 5)}${kulka(110 + (i % 2) * 34, 86 + i * 28, 13, NEU)}`)}`),
};

// ---------- 9 jak z fúze elektřina ----------
const obal = (dal) => `${rect(196, 24, 54, 242, '#c9ced3', 6)}${dal}`;
export const ELEKTRINA = {
  neutron: svg(340, 290, 'Neutron vyletí z plazmatu přes magnetické pole', `${tvar('M0 40Q104 60 104 145T0 250Z', PLAZMA)}${rada(3, (i) => cara(`M${124 + i * 20} 34V256`, '#a8c4da', 5))}${obal('')}${cara('M70 145H146', INK, 6, 'stroke-dasharray="3 12"')}${sipka(150, 145, 190, 145, INK, 6)}${kulka(56, 145, 19, NEU)}`),
  teplo: svg(340, 290, 'Neutron narazí do obalu a zahřeje ho', `${rect(120, 24, 120, 242, '#e8a07a', 8)}${rada(12, (i) => kruh(146 + (i % 3) * 34, 56 + Math.floor(i / 3) * 60, 11, '#8b4a2b'))}${sipka(20, 145, 126, 145, INK, 7)}${kulka(150, 145, 19, NEU)}${[70, 145, 220].map((y) => vlnka(254, y, 70, 9, 3, PRIM, 7)).join('')}`),
  lithium: svg(340, 290, 'Neutron narazí do lithia, vznikne tritium a helium', `${kulka(30, 145, 15, NEU)}${sipka(50, 145, 76, 145, INK, 6)}${jadro2d(118, 145, 3, 3, 13, true)}${sipka(166, 145, 206, 145, INK, 7, 1.1)}${jadro2d(264, 78, 1, 2, 17)}${jadro2d(264, 206, 2, 2, 17)}${text(118, 226, 'lithium')}${text(264, 140, 'tritium')}${text(264, 274, 'helium')}`),
  turbina: svg(340, 290, 'Pára roztočí turbínu s generátorem', `${rect(18, 92, 74, 108, '#e8a07a', 8)}${cara('M92 120H146', KOV, 16)}${tvar('M146 104L222 66V222L146 184Z', '#e9edf2', INK, 7)}${rada(3, (i) => cara(`M${164 + i * 20} ${98 - i * 8}V${190 + i * 8}`, INK, 5))}${cara('M222 144H250', INK, 10)}${rect(250, 104, 72, 80, '#2b6d94', 8)}${blesk(286, 144, 0.46)}`),
};

// ---------- 10 historie ----------
export const HISTORIE = {
  t1: svg(340, 290, 'První malý tokamak', `${prsten(170, 160, 122, 56, 40, 0.9)}${rada(8, (i) => { const u = (i * Math.PI) / 4 + 0.39; return `<ellipse cx="${f1(170 + 122 * Math.cos(u))}" cy="${f1(160 + 56 * Math.sin(u))}" rx="17" ry="38" fill="none" stroke="${MED}" stroke-width="11"/>`; })}`),
  laser: svg(340, 290, 'Lasery stlačí kuličku paliva', `${rada(8, (i) => { const u = (i * Math.PI) / 4 + 0.39; return cara(`M${f1(170 + 140 * Math.cos(u))} ${f1(145 + 126 * Math.sin(u))}L${f1(170 + 42 * Math.cos(u))} ${f1(145 + 42 * Math.sin(u))}`, PRIM, 9); })}${paprsky(170, 145, 34, 46, 12, '#f6c945', 6)}${kruh(170, 145, 26, '#ffd84d', INK, 5)}`),
  jet: svg(340, 290, 'Tokamak JET, 69 megajoulů', `${dcko(170, 130, 84, 108, 1, PLAZMA, KOV, 14)}${dcko(170, 130, 44, 62, 1, SVET, 'none', 0)}${text(170, 278, `69${NB}MJ`, INK, 'middle', 'style="font-size:36px" font-weight="700"')}`),
  west: svg(340, 290, 'Stopky, 22 minut', `${rect(150, 18, 40, 28, KOV, 4)}${kruh(170, 142, 96, '#fff', INK, 9)}<path d="M170 142V62A80 80 0 1 1 ${f1(170 + 80 * Math.sin((22 / 30) * Math.PI * 2))} ${f1(142 - 80 * Math.cos((22 / 30) * Math.PI * 2))}Z" fill="${SVET}"/>${cara('M170 142V74', INK, 8)}${kruh(170, 142, 9, INK)}${text(170, 278, `22${NB}minut`, INK, 'middle', 'style="font-size:36px" font-weight="700"')}`),
};

// ---------- 11 ITER ----------
export const iter = (n) => svg(880, 600, 'ITER má z 50 megawattů udělat 500', `${cara('M40 520H840', INK, 6)}${[['dovnitř', ITER.dovnitr, 170, '#7d93ab'], ['ven', ITER.ven, 560, PLAZMA]].map(([co, x, z, b], i) => (i >= n ? `${text(z + 85, 490, '?', SED, 'middle', 'style="font-size:64px" font-weight="700"')}${text(z + 85, 568, co, INK, 'middle', 'style="font-size:36px"')}` : `<g class="sloupec"><rect class="pruh" x="${z}" y="${f1(518 - x * 0.88)}" width="170" height="${f1(x * 0.88)}" fill="${b}" stroke="${INK}" stroke-width="5"/>${text(z + 85, 500 - x * 0.88, `${x}${NB}MW`, INK, 'middle', 'style="font-size:40px" font-weight="700"')}${text(z + 85, 568, co, INK, 'middle', 'style="font-size:36px"')}</g>`)).join('')}${n >= 2 ? `${sipka(372, 300, 520, 300, INK, 9, 1.4)}${text(446, 270, `10×`, INK, 'middle', 'style="font-size:46px" font-weight="700"')}` : ''}`);

// ---------- 12 tokamaky v Česku ----------
// prstenec s cívkami; střední sloup jádra prochází otvorem, přední půlka prstence se proto kreslí ještě jednou přes něj
const golemPrsten = `${prsten(260, 156, 116, 42, 32)}${rada(10, (i) => { const u = (i * Math.PI) / 5 + 0.31; return `<ellipse cx="${f1(260 + 116 * Math.cos(u))}" cy="${f1(156 + 42 * Math.sin(u))}" rx="13" ry="32" fill="none" stroke="${MED}" stroke-width="9"/>`; })}`;
export const CESKO = {
  golem: svg(520, 330, 'Malý tokamak GOLEM na stole v laboratoři', `${rect(60, 236, 400, 22, '#b98f63', 4)}${cara('M96 258V320M424 258V320', INK, 12)}${rect(406, 48, 40, 180, '#5d6873', 0)}${rect(234, 200, 212, 36, '#5d6873', 4)}${golemPrsten}${tvar('M234 236V24H446V60H286V236Z', '#5d6873', INK, 6)}<svg x="0" y="156" width="520" height="174" viewBox="0 156 520 174">${golemPrsten}</svg>`),
  compass: svg(520, 330, 'Rozestavěný tokamak, jeřáb spouští díl', `${cara('M40 312H480', INK, 7)}${cara('M70 312V28H420', JAD, 14)}${cara('M70 90L132 28', JAD, 9)}${cara('M300 34V84', INK, 5)}${tvar('M226 126A74 42 0 0 1 374 126Z', '#c9ced3', INK, 6)}${cara('M300 84L252 110M300 84L348 110', INK, 5)}${tvar('M200 312V236Q200 200 236 200H364Q400 200 400 236V312Z', '#e9edf2', INK, 7)}${dcko(252, 258, 26, 40, -1, '#fff', KOV, 8)}${dcko(348, 258, 26, 40, 1, '#fff', KOV, 8)}${rect(288, 212, 24, 100, MED, 3, INK, 5)}`),
};
export const zapisKresba = () => `${svg(790, 250, 'Deuterium a tritium se sloučí na helium a neutron', `${jadro2d(100, 80, 1, 1, 30)}${jadro2d(280, 80, 1, 2, 30)}${text(188, 94, '+', INK, 'middle', 'style="font-size:44px"')}${sipka(358, 80, 446, 80, INK, 8, 1.3)}${jadro2d(536, 80, 2, 2, 30)}${text(624, 94, '+', INK, 'middle', 'style="font-size:44px"')}${kulka(704, 80, 30, NEU)}${[[100, 'deuterium'], [285, 'tritium'], [536, 'helium'], [706, 'neutron']].map(([x, t]) => text(x, 200, t, INK, 'middle', 'style="font-size:36px" font-weight="700"')).join('')}`)}${tokamak2d('vse', false)}`;
