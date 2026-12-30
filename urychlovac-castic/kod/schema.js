import { f1, rada, INK, KLAD, ZAP, NEU, GAMA, JAD, svg, cara, tvar, kruh, text, kulka, vlnka, hrot, sipka } from '../../spolecne/kod/kresby.js';
import { PRIM, SEK, KOV, BETON } from '../../jaderna-elektrarna/kod/schema.js';
import { NB, vElektrickem, vMagnetickem, TRUBIC, delkaTrubice, zacatek, kladna, cyklotron, SKOKU, predni, srazka, prumer, obehu, cislo } from './vypocet.js';

const MED = '#c9722c', POLE = '#6a4fa3', MAGNET = '#2f6db3', ZLATA = '#e0a020', rect = (x, y, w, h, b, r = 0, o = INK, s = 6) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${b}" stroke="${o}" stroke-width="${s}"/>`, tucne = (px) => `style="font-size:${px}px" font-weight="700"`;
const vybuch = (x, y, a, b, n = 12, w = 7) => rada(n, (i) => { const u = (i * 2 * Math.PI) / n; return cara(`M${f1(x + a * Math.cos(u))} ${f1(y + a * Math.sin(u))}L${f1(x + b * Math.cos(u))} ${f1(y + b * Math.sin(u))}`, '#f6c945', w); }), blesk = (x, y, v) => `<path transform="translate(${x} ${y}) scale(${v})" d="M10 -60L-26 10H-4L-14 60L28 -14H4Z" fill="#ffd84d" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
const clovek = (x, y, v, b = INK) => `<g transform="translate(${x} ${y}) scale(${v})">${kruh(0, -78, 15, b)}<path d="M0 -58V-22M0 -22L-16 18M0 -22L16 18M-22 -34L0 -52L22 -34" fill="none" stroke="${b}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g>`;

// ---------- 1 otázka: prstenec pod krajinou ----------
export const prstenec = () => svg(1400, 430, 'Prstenec urychlovače hluboko pod krajinou', `<rect width="1400" height="190" fill="#d9e9f7"/><path d="M0 150L180 60L330 140L520 40L760 150H1400V190H0Z" fill="#b9cbdc"/><rect y="180" width="1400" height="250" fill="#d8c3a5"/><rect y="176" width="1400" height="20" fill="#a9c98f"/>${[[900, 1], [1010, 0.8], [1110, 1.1]].map(([x, v]) => `<path d="M${x} 178v${-52 * v}l${34 * v} ${-30 * v}l${34 * v} ${30 * v}v${52 * v}Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`).join('')}<ellipse cx="700" cy="316" rx="560" ry="74" fill="none" stroke="${INK}" stroke-width="30"/><ellipse cx="700" cy="316" rx="560" ry="74" fill="none" stroke="#7fb0e0" stroke-width="18"/>${kulka(520, 386, 26, KLAD, '+')}${sipka(556, 396, 660, 402, '#fff', 9, 1.4)}${text(700, 330, `27${NB}km`, INK, 'middle', tucne(52))}`);

// ---------- 2 k čemu je ----------
export const KCEMU = {
  urychli: svg(400, 280, 'Proton zrychluje, mezery mezi jeho polohami rostou', `${[40, 78, 142, 232].map((x, i) => `<g opacity="${0.35 + i * 0.2}">${kulka(x, 130, 24, KLAD, '+')}</g>`).join('')}${sipka(268, 130, 376, 130, INK, 9, 1.4)}${[0, 1, 2].map((i) => cara(`M${150 - i * 34} ${186 + i * 20}h${70 + i * 40}`, '#b9c6d6', 6)).join('')}`),
  srazi: svg(400, 280, 'Dva protony se srazí', `${vybuch(200, 140, 46, 92, 14)}${kulka(170, 140, 32, KLAD, '+')}${kulka(230, 140, 32, KLAD, '+')}${sipka(20, 140, 100, 140, INK, 9, 1.4)}${sipka(380, 140, 300, 140, INK, 9, 1.4)}`),
  ukaze: svg(400, 280, 'Stopy částic v detektoru', `${kruh(200, 140, 122, '#eef3f9', KOV, 9)}${kruh(200, 140, 72, '#fff', '#c5d0dc', 5)}${[[20, 1, PRIM], [75, -1, SEK], [140, 1, PRIM], [200, -1, SEK], [260, 1, PRIM], [320, -1, SEK]].map(([u, k, b]) => { const a = (u * Math.PI) / 180, c = a + k * 0.55, m = a + k * 0.12; return cara(`M200 140Q${f1(200 + 60 * Math.cos(m))} ${f1(140 + 60 * Math.sin(m))} ${f1(200 + 112 * Math.cos(c))} ${f1(140 + 112 * Math.sin(c))}`, b, 7); }).join('')}${kruh(200, 140, 9, INK)}`),
};

// ---------- 3 částice v poli ----------
export const BARVA = { proton: KLAD, elektron: ZAP, neutron: NEU }; const ZNAK = { proton: '+', elektron: '-', neutron: '' };
export function vPoli(pole, c, t) {
  if (pole === 'elektricke') { const x = vElektrickem(c, t), stopa = Math.abs(x) > 3 ? cara(`M440 260H${f1(440 + x)}`, BARVA[c], 7, 'stroke-dasharray="4 16"') : ''; return svg(880, 520, `${c} v elektrickém poli`, `${rect(100, 60, 40, 400, KLAD, 8)}${rect(740, 60, 40, 400, ZAP, 8)}${rada(5, (i) => text(120, 118 + i * 82, '+', '#fff', 'middle', tucne(44)))}${rada(5, (i) => text(760, 116 + i * 82, '−', '#fff', 'middle', tucne(44)))}${rada(4, (i) => { const y = [110, 185, 335, 410][i]; return sipka(170, y, 710, y, '#d9c6ea', 6, 1.2); })}${stopa}<g class="castice">${kulka(440 + x, 260, 34, BARVA[c], ZNAK[c])}</g>`); }
  let d = 'M60 330'; const N = 60; for (let i = 0; i <= N; i++) { const [x, y] = vMagnetickem(c, (t * i) / N); d += `L${f1(260 + x)} ${f1(330 - y)}`; } const [x, y] = vMagnetickem(c, t);
  return svg(880, 520, `${c} v magnetickém poli`, `<rect x="260" y="20" width="600" height="480" rx="14" fill="#efeaf7" stroke="${POLE}" stroke-width="4"/>${rada(5, (j) => rada(6, (i) => { const a = 310 + i * 100, b = 66 + j * 97; return cara(`M${a - 11} ${b - 11}l22 22m0 -22l-22 22`, '#b9a8dc', 6); }))}${cara(d, BARVA[c], 7, 'stroke-dasharray="4 16"')}<g class="castice">${kulka(260 + x, 330 - y, 34, BARVA[c], ZNAK[c])}</g>`);
}

// ---------- 4 dva typy, náhrada za 3D a kresba do listu ----------
const pismeno = (x, y, p) => `${kruh(x, y, 30, '#fff', INK, 5)}${text(x, y + 15, p, INK, 'middle', tucne(43))}`;
export function linearni2d(popis = 'slova', t = 2) {
  const X0 = 170, K = 104; let s = ''; for (let n = 1; n <= TRUBIC; n++) { const a = X0 + K * zacatek(n) + n * 14, w = K * delkaTrubice(n), kl = kladna(n, t); s += `${rect(a, 150, w, 74, kl ? '#f3b5a8' : '#a9c8e8', 10)}${text(a + w / 2, 202, kl ? '+' : '−', INK, 'middle', tucne(46))}`; } const kon = X0 + K * zacatek(TRUBIC + 1) + 7 * 14;
  const pis = popis === 'pismena', po = popis === 'slova'; return svg(880, 380, 'Lineární urychlovač: zdroj částic, elektrody a terč', `${rect(20, 118, 110, 138, '#7d93ab', 12)}${kulka(75, 187, 26, KLAD, '+')}${sipka(134, 187, 170, 187, INK, 7)}${s}${rect(kon + 24, 104, 34, 166, ZLATA, 5)}${pis ? `${pismeno(75, 70, 'A')}${pismeno(X0 + 260, 90, 'B')}${pismeno(kon + 41, 62, 'C')}` : ''}${po ? `${text(75, 312, 'zdroj', INK, 'middle', tucne(34))}${text(X0 + 260, 312, 'elektrody', INK, 'middle', tucne(34))}${text(kon + 34, 312, 'terč', INK, 'middle', tucne(34))}` : ''}`);
}
export function kruhovy2d(popis = 'slova') {
  const pis = popis === 'pismena', po = popis === 'slova', C = [po ? 420 : 300, 250], R = 168, bod = (u, r = R) => [C[0] + r * Math.cos((u * Math.PI) / 180), C[1] + r * Math.sin((u * Math.PI) / 180)];
  const magnety = [34, 62, 90, 118, 146, 214, 242, 270, 298, 326].map((u) => { const [x, y] = bod(u); return `<rect x="-34" y="-24" width="68" height="48" rx="8" fill="${MAGNET}" stroke="${INK}" stroke-width="5" transform="translate(${f1(x)} ${f1(y)}) rotate(${u + 90})"/>`; }).join('');
  return svg(po ? 880 : 600, 500, 'Kruhový urychlovač: magnety kolem dokola, urychlovací část a detektor', `${kruh(C[0], C[1], R, 'none', INK, 20)}${kruh(C[0], C[1], R, 'none', '#dfe9f4', 10)}${magnety}${rect(C[0] - R - 26, C[1] - 44, 52, 88, ZLATA, 14)}${blesk(C[0] - R, C[1], 0.5)}${rect(C[0] + R - 40, C[1] - 52, 80, 104, '#3c8f6b', 10)}${vybuch(C[0] + R, C[1], 6, 26, 8, 6)}${pis ? `${pismeno(300, 34, 'D')}${pismeno(72, 250, 'E')}${pismeno(548, 250, 'F')}` : ''}${po ? `${text(420, 262, 'magnety', MAGNET, 'middle', tucne(36))}${text(212, 242, 'urychlovací', INK, 'end', tucne(34))}${text(212, 282, 'část', INK, 'end', tucne(34))}${text(648, 262, 'detektor', INK, 'start', tucne(34))}` : ''}`);
}

// ---------- 5 cyklotron shora ----------
export function cyklotron2d(t = SKOKU, popisy = false) {
  const K = 118, C = [290, 250], bod = (q) => `${f1(C[0] + K * q[0])} ${f1(C[1] + K * q[1])}`, kl = predni(t), duant = (s, b) => tvar(`M${C[0] - 232} ${C[1] + s * 16}H${C[0] + 232}A232 ${s > 0 ? 216 : 216} 0 0 ${s > 0 ? 1 : 0} ${C[0] - 232} ${C[1] + s * 16}Z`, b, INK, 6);
  let d = `M${bod(cyklotron(0))}`; const N = Math.max(1, Math.round(t * 24)); for (let i = 1; i <= N; i++) d += `L${bod(cyklotron((t * i) / N))}`; const [x, y] = cyklotron(t);
  return svg(popisy ? 720 : 580, 500, 'Cyklotron shora: dva duanty a dráha ve tvaru spirály', `${duant(-1, kl ? '#a9c8e8' : '#f3b5a8')}${duant(1, kl ? '#f3b5a8' : '#a9c8e8')}${cara(d, INK, 5)}${kulka(C[0] + K * x, C[1] + K * y, 17, KLAD, '+')}${[[-1, kl ? '−' : '+'], [1, kl ? '+' : '−']].map(([s, z]) => `${kruh(C[0], C[1] + s * 178, 27, '#fff', INK, 5)}${text(C[0], C[1] + s * 178 + 16, z, INK, 'middle', tucne(46))}`).join('')}${popisy ? `${text(536, 130, 'duant', INK, 'start', tucne(36))}${text(536, 390, 'duant', INK, 'start', tucne(36))}${text(536, 262, 'mezera', INK, 'start', tucne(36))}` : ''}`);
}

// ---------- 7 co urychlovač potřebuje ----------
export const POTREBY = {
  zdroj: svg(400, 280, 'V iontovém zdroji se od atomů odtrhnou elektrony', `${rect(30, 50, 210, 180, '#f3e3f0', 16, INK, 7)}${[[78, 100], [140, 84], [190, 130], [96, 176], [160, 190]].map(([x, y]) => kulka(x, y, 17, KLAD, '+')).join('')}${[[112, 130], [66, 142], [206, 92], [130, 150], [200, 186], [118, 206]].map(([x, y]) => kulka(x, y, 9, ZAP)).join('')}${rect(232, 118, 26, 44, '#fff', 2, 'none', 0)}${[280, 326].map((x) => kulka(x, 140, 17, KLAD, '+')).join('')}${sipka(350, 140, 392, 140, INK, 7, 1.1)}`),
  vakuum: svg(400, 280, 'V trubici s vakuem proton letí volně, ve vzduchu narazí do molekul', `${rect(20, 36, 360, 84, '#fff', 40, INK, 7)}${kulka(70, 78, 20, KLAD, '+')}${sipka(104, 78, 340, 78, INK, 7, 1.2)}${rect(20, 160, 360, 84, '#dcebf7', 40, INK, 7)}${[[150, 186], [206, 222], [250, 184], [300, 216], [338, 190], [178, 206]].map(([x, y]) => `${kruh(x - 8, y, 10, '#8fb6d6')}${kruh(x + 7, y + 4, 10, '#8fb6d6')}`).join('')}${kulka(70, 202, 20, KLAD, '+')}${cara('M98 202H132L112 226L138 212', INK, 7)}`),
  stineni: svg(400, 280, 'Silná betonová zeď zadrží záření', `${rect(170, 24, 90, 232, BETON, 4, INK, 7)}${rada(9, (i) => kruh(192 + (i % 3) * 24, 56 + Math.floor(i / 3) * 78 + (i % 2) * 14, 5, '#8c8c84'))}${kruh(52, 140, 24, ZLATA, INK, 6)}${[78, 140, 202].map((y) => vlnka(88, y, 74, 10, 3, GAMA, 7)).join('')}${clovek(326, 218, 1.3)}`),
};

// ---------- 8 LHC ----------
export const LHCOBR = {
  kruh: svg(340, 290, 'Prstenec 27 kilometrů pod zemí', `${rect(0, 86, 340, 204, '#d8c3a5', 0, 'none', 0)}${rect(0, 80, 340, 12, '#a9c98f', 0, 'none', 0)}<path d="M60 80V54l24 -20l24 20V80ZM130 80V60l20 -17l20 17V80Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="170" cy="216" rx="140" ry="42" fill="none" stroke="${INK}" stroke-width="18"/><ellipse cx="170" cy="216" rx="140" ry="42" fill="none" stroke="#7fb0e0" stroke-width="9"/>${sipka(270, 96, 270, 170, INK, 6, 1)}${text(260, 142, `100${NB}m`, INK, 'end', 'font-weight="700"')}`),
  magnet: svg(340, 290, 'Průřez magnetem se dvěma trubicemi, chlazený na minus 271 stupňů', `${kruh(170, 122, 108, MAGNET, INK, 8)}${kruh(170, 122, 78, '#dfe9f4', INK, 5)}${kruh(134, 122, 24, '#fff', MED, 13)}${kruh(206, 122, 24, '#fff', MED, 13)}${kulka(134, 122, 9, KLAD)}${kulka(206, 122, 9, KLAD)}${text(170, 274, '−271 °C'.replace(' ', NB), SEK, 'middle', 'style="font-size:36px" font-weight="700"')}`),
  rychlost: svg(340, 290, 'Proton letí skoro stejně rychle jako světlo', `${text(20, 62, 'světlo', INK, 'start', 'font-weight="700"')}${cara('M20 96H300', '#f0a92b', 16)}${hrot(326, 96, 0, '#f0a92b', 1.8)}${text(20, 176, 'proton', INK, 'start', 'font-weight="700"')}${cara('M20 210H290', KLAD, 16)}${kulka(302, 210, 22, KLAD, '+')}`),
  ctyri: svg(340, 290, 'Dva svazky proti sobě se kříží na čtyřech místech', `${kruh(170, 145, 104, 'none', PRIM, 9)}${kruh(170, 145, 90, 'none', SEK, 9)}${[45, 135, 225, 315].map((u) => { const a = (u * Math.PI) / 180, x = 170 + 97 * Math.cos(a), y = 145 + 97 * Math.sin(a); return `${kruh(x, y, 25, '#3c8f6b', INK, 6)}${vybuch(x, y, 4, 15, 8, 4)}`; }).join('')}${hrot(182, 41, 0, PRIM, 1.3)}${hrot(158, 55, 180, SEK, 1.3)}`),
};

// ---------- 9 příklad ----------
export const priklad = (n) => svg(620, 520, 'Kruh s obvodem 27 kilometrů', `${kruh(310, 246, 204, '#f4f8fc', '#7fb0e0', 20)}${text(310, 508, `obvod 27${NB}km`, INK, 'middle', tucne(38))}${n >= 1 ? `${sipka(310, 246, 122, 246, INK, 8, 1.3)}${sipka(310, 246, 498, 246, INK, 8, 1.3)}${text(310, 216, n >= 2 ? `${cislo(prumer, 1)}${NB}km` : 'průměr', INK, 'middle', tucne(46))}` : ''}${n >= 3 ? `${kulka(310, 42, 24, KLAD, '+')}${sipka(346, 44, 430, 70, INK, 8, 1.3)}${text(310, 330, n >= 4 ? `${cislo(Math.round(obehu / 1000) * 1000)}×${NB}za${NB}sekundu` : 'kolikrát?', PRIM, 'middle', tucne(34))}` : ''}`);

// ---------- 10 detektor, náhrada za 3D ----------
export const DRUHY = { kladne: KLAD, zaporne: ZAP, neutralni: '#8a6d00', mion: '#0b7048' };
export function stopa2d({ q, uhel, r, mion }, konec) { const u = (uhel * Math.PI) / 180, b = []; for (let i = 0; i <= 24; i++) { const s = (konec * i) / 24, w = q ? u + (q * Math.min(s, 1.3)) / (2 * r) : u; b.push(`${f1(440 + 100 * s * Math.cos(w))} ${f1(300 - 100 * s * Math.sin(w))}`); } return cara(`M${b.join('L')}`, mion ? DRUHY.mion : q ? (q > 0 ? DRUHY.kladne : DRUHY.zaporne) : DRUHY.neutralni, mion ? 9 : 7, q ? '' : 'stroke-dasharray="3 14"'); }
export function detektor2d(cisloSrazky, hotovo) {
  return svg(880, 610, hotovo ? 'Detektor v průřezu se stopami částic' : 'Detektor v průřezu před srážkou', `${kruh(440, 300, 280, '#dbe6f0', INK, 6)}${kruh(440, 300, 178, '#c4e3d3', INK, 6)}${kruh(440, 300, 98, '#fff', INK, 5)}${hotovo ? `<g class="stopy">${srazka(cisloSrazky).map((s) => stopa2d(s, s.mion ? 2.7 : 1.35)).join('')}</g>${kruh(440, 300, 12, '#f6c945', INK, 4)}` : `${kulka(424, 300, 20, KLAD, '+')}${kulka(456, 300, 20, KLAD, '+')}`}`);
}

// ---------- 11 Higgsův boson ----------
export const HIGGS = {
  predpoved: svg(340, 290, 'List papíru s výpočtem', `<path d="M70 26H226L276 76V264H70Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M226 26V76H276" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>${[112, 144].map((y) => cara(`M98 ${y}H248`, '#b9c6d6', 8)).join('')}${text(173, 226, 'H', '#a86200', 'middle', tucne(76))}${cara('M98 80H190', '#b9c6d6', 8)}`),
  start: svg(340, 290, 'Proton oběhne prstenec', `${kruh(170, 145, 104, 'none', INK, 22)}${kruh(170, 145, 104, 'none', '#7fb0e0', 12)}${kulka(170, 41, 22, KLAD, '+')}${sipka(202, 48, 250, 78, INK, 8, 1.2)}`),
  objev: svg(340, 290, 'V grafu je hrbolek, který ukazuje novou částici', `${cara('M44 24V244H316', INK, 7)}<path d="M56 72C96 124 130 150 158 162C170 160 178 118 190 118C202 118 208 172 226 184C254 200 282 208 308 212" fill="none" stroke="${PRIM}" stroke-width="9" stroke-linecap="round"/>${sipka(190, 40, 190, 98, INK, 7, 1.1)}`),
  nobel: svg(340, 290, 'Medaile', `<path d="M112 20L150 118M228 20L190 118" stroke="${SEK}" stroke-width="26"/>${kruh(170, 182, 84, '#ffd84d', INK, 8)}${kruh(170, 182, 62, 'none', '#c79312', 6)}${text(170, 206, '2013', INK, 'middle', tucne(44))}`),
};

// ---------- 12 Česko a 13 využití ----------
const linak = `${rect(40, 30, 92, 210, '#e9edf2', 14, INK, 6)}${tvar('M132 44H286Q306 44 306 64V104H246V88H132Z', '#e9edf2', INK, 6)}${tvar('M256 104H296L308 180H244Z', 'rgb(246 201 69 / .7)')}${rect(166, 196, 216, 18, KOV, 6, INK, 5)}${cara('M274 214V246M230 248H318', INK, 9)}${kruh(196, 180, 14, INK)}<path d="M214 184H360" stroke="${INK}" stroke-width="18" stroke-linecap="round"/>`;
export const CESKO = {
  rez: svg(400, 280, 'Cyklotron v Řeži: velký magnet a trubice', `${tvar('M40 40H270V96H200V120H110V96H40Z', MAGNET, INK, 6)}${tvar('M40 244H270V186H200V162H110V186H40Z', MAGNET, INK, 6)}${rect(40, 40, 40, 204, MAGNET, 0, INK, 6)}${rect(100, 126, 200, 30, ZLATA, 8, INK, 6)}${cara('M300 141H352', KOV, 16)}${rect(350, 104, 26, 74, '#c4e3d3', 5, INK, 6)}`),
  nemocnice: svg(400, 280, 'Lineární urychlovač ozařuje pacienta', linak),
  proton: svg(400, 280, 'Řez tělem: protony vletí dovnitř a zastaví se v nádoru', `<ellipse cx="248" cy="122" rx="134" ry="98" fill="#f3d9c4" stroke="${INK}" stroke-width="6"/>${kruh(252, 122, 38, '#d58abb', INK, 5)}${rada(4, (i) => `${cara(`M22 ${98 + i * 16}H${238 + [0, 14, 14, 0][i]}`, KLAD, 5)}${kruh(238 + [0, 14, 14, 0][i], 98 + i * 16, 6, KLAD)}`)}${cara('M252 164V232', INK, 4)}${text(252, 268, 'nádor', INK, 'middle', 'font-weight="700"')}`),
};
// prstenec tomografu zešikma: otvor je průhledný, pravá půlka se kreslí i přes pacienta, který jím prochází
const PRSTENEC = `<path fill-rule="evenodd" d="M196 22H236A62 112 0 0 1 236 246H196A62 112 0 0 1 196 22ZM196 76A30 58 0 0 0 196 192A30 58 0 0 0 196 76Z" fill="#c3ccd6" stroke="${INK}" stroke-width="6"/><path fill-rule="evenodd" d="M196 22A62 112 0 0 1 196 246A62 112 0 0 1 196 22ZM196 76A30 58 0 0 0 196 192A30 58 0 0 0 196 76Z" fill="#e9edf2" stroke="${INK}" stroke-width="6"/>`;
export const VYUZITI = {
  lecba: svg(400, 280, 'Ozařování pacienta', linak),
  vysetreni: svg(400, 280, 'Pacient leží na lehátku, které projíždí prstencem', `${PRSTENEC}${rect(18, 152, 356, 16, KOV, 6, INK, 5)}${kruh(344, 134, 15, INK)}<path d="M40 141H318" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M196 22H236A62 112 0 0 1 236 246H196A62 112 0 0 0 196 22Z" fill="#c3ccd6"/><path d="M196 22A62 112 0 0 1 196 246V192A30 58 0 0 0 196 76Z" fill="#e9edf2"/>${cara('M196 22H236A62 112 0 0 1 236 246H196M196 22A62 112 0 0 1 196 246M196 76A30 58 0 0 1 196 192')}${kruh(182, 140, 8, '#ffd84d')}${cara('M66 168V244M36 246H96', INK, 8)}`),
  cipy: svg(400, 280, 'Ionty dopadají na čip', `<g transform="translate(22 2) scale(.89)">${rect(110, 150, 180, 96, '#2f4a3c', 8, INK, 6)}${rada(5, (i) => cara(`M${130 + i * 35} 246v22`, KOV, 9))}${rect(160, 176, 80, 44, '#8fb6a0', 4, INK, 5)}${rada(4, (i) => `${kulka(140 + i * 40, 34 + (i % 2) * 22, 14, KLAD, '+')}${sipka(140 + i * 40, 60 + (i % 2) * 22, 140 + i * 40, 138, INK, 5, 0.9)}`)}</g>`),
  sterilizace: svg(400, 280, 'Elektrony ničí bakterie na stříkačce', `<g transform="translate(200 186) rotate(-14)">${rect(-94, -22, 150, 44, '#eaf4fb', 6, INK, 6)}${cara('M56 0H132', INK, 5)}${cara('M-94 0H-136M-136 -24V24', INK, 9)}${cara('M-50 -22v14M-20 -22v14M10 -22v14', INK, 4)}</g>${rada(5, (i) => `${kulka(80 + i * 60, 30 + (i % 2) * 18, 10, ZAP)}${sipka(80 + i * 60, 50 + (i % 2) * 18, 80 + i * 60, 116, ZAP, 5, 0.9)}`)}`),
  pamatky: svg(400, 280, 'Stará amfora', `<path d="M170 34H230M176 34Q176 74 150 92Q96 132 130 200Q150 236 168 246H232Q250 236 270 200Q304 132 250 92Q224 74 224 34" fill="#d98f5a" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M152 92Q96 74 112 132M248 92Q304 74 288 132" fill="none" stroke="${INK}" stroke-width="9"/>${cara('M130 122H270M134 191H266', '#8b4a2b', 8)}${text(200, 168, '?', INK, 'middle', tucne(44))}`),
  hmota: svg(400, 280, 'Uvnitř protonu jsou menší částice', `${kruh(200, 140, 108, '#fbe3df', KLAD, 8)}${[[160, 110, '#c0392b'], [240, 110, '#c0392b'], [200, 186, '#2b6d94']].map(([x, y, b]) => kulka(x, y, 32, b)).join('')}`),
};
export const zapisKresba = () => `${linearni2d('nic')}${cyklotron2d(SKOKU)}`;
