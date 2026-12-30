import { NB, cislo, DLOUHE_STRANE } from './vypocet.js';
import { trojlist } from '../../spolecne/kod/kresby.js';
import { POVRCH, OBRYS, REZ_HORNI, REZ_SPODNI, VODA_TUNEL, CESTA, STROJ, DRAT, SPODEK, DNO_H, DNO_D, hladiny } from './rozmery.js';
const ink = 'var(--inkoust)', tl = 'var(--tlum)', voda = 'var(--voda)', en = 'var(--energie)', med = '#c9722c', sever = 'var(--sever)', jih = 'var(--jih)', kov = '#c3ccd6';
const t = (x, y, s, { b = ink, a = 'middle', c = '' } = {}) => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${b}"${c ? ` class="${c}"` : ''}>${s}</text>`;
const cara = (d, b = ink, w = 5, dalsi = '') => `<path d="${d}" fill="none" stroke="${b}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${dalsi}/>`;
const sipka = (x, y, uhel, b, v = 1, c = 'z-sipka') => `<path class="${c}" data-uhel="${uhel}" d="M-15 -14L15 0L-15 14Z" fill="${b}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${uhel.toFixed(1)}) scale(${v})"/>`;
// šipky rozmístěné po lomené čáře, faze 0 až 1 je posune o jeden rozestup; smer −1 jde od konce k začátku
function poCare(body, { faze = 0, smer = 1, b, rozestup = 90, v = 1, c } = {}) {
  const useky = body.slice(1).map(([x, y], i) => ({ x: body[i][0], y: body[i][1], dx: x - body[i][0], dy: y - body[i][1], l: Math.hypot(x - body[i][0], y - body[i][1]) })), delka = useky.reduce((a, u) => a + u.l, 0), n = Math.max(1, Math.round(delka / rozestup)), krok = delka / n; let s = '';
  for (let i = 0; i < n; i++) { let d = (((i + 0.5 + smer * faze) * krok) % delka + delka) % delka; if (d < 16 || d > delka - 16) continue; for (const u of useky) { if (d <= u.l) { s += sipka(u.x + (u.dx * d) / u.l, u.y + (u.dy * d) / u.l, (Math.atan2(u.dy, u.dx) * 180) / Math.PI + (smer < 0 ? 180 : 0), b, v, c); break; } d -= u.l; } }
  return s;
}
const svg = (w, h, popis, telo, c = '') => `<svg class="schema ${c}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${popis}">${telo}</svg>`;

// ---------- díly elektráren ----------
const kolo = (x, y, u, { r = 88, n = 12, b = kov } = {}) => `<g class="turbina"><circle cx="${x}" cy="${y}" r="${r}" fill="#eef3f8" stroke="${ink}" stroke-width="6"/><g class="toci" transform="translate(${x} ${y}) rotate(${u.toFixed(1)})">${Array.from({ length: n }, (_, i) => `<path d="M0 -20C14 -40 14 -58 2 ${-(r - 10)}L-16 ${-(r - 14)}C-6 -56 -8 -40 -12 -18Z" fill="${i ? b : med}" stroke="${ink}" stroke-width="3" transform="rotate(${(i * 360) / n})"/>`).join('')}<circle r="22" fill="${ink}"/></g></g>`;
const generator = (x, y, u) => `<g class="generator"><circle cx="${x}" cy="${y}" r="92" fill="#eef3f8" stroke="${ink}" stroke-width="6"/>${[-1, 1].map((s) => `<g>${[-44, -22, 0, 22, 44].map((d) => `<rect x="${x + s * 74 - 13}" y="${y + d - 9}" width="26" height="18" rx="9" fill="${med}"/>`).join('')}</g>`).join('')}<g class="toci" transform="translate(${x} ${y}) rotate(${u.toFixed(1)})"><path d="M-52 -19H0V19H-52Z" fill="${jih}"/><path d="M0 -19H52V19H0Z" fill="${sever}"/><circle r="9" fill="#fff"/></g></g>`;
const stozar = (x, y, v = 1) => `<g transform="translate(${x} ${y}) scale(${v})">${cara('M-34 0L-9 -190H9L34 0M-27 -52L20 -110M27 -52L-20 -110M-52 -150H52M-40 -118H40', ink, 6)}</g>`;
const POPIS = { teplo: 'kotel', turbina: 'turbína', generator: 'generátor' };
const plameny = (x, y, f, n = 5) => Array.from({ length: n }, (_, i) => { const h = 46 + 12 * Math.sin((f + i * 0.37) * 6.283); return `<path d="M${x + i * 36 - 15} ${y}Q${x + i * 36 - 20} ${y - h * 0.5} ${x + i * 36} ${(y - h).toFixed(1)}Q${x + i * 36 + 20} ${y - h * 0.5} ${x + i * 36 + 15} ${y}Z" fill="#ef7d17"/><path d="M${x + i * 36 - 7} ${y}Q${x + i * 36 - 9} ${y - h * 0.3} ${x + i * 36} ${(y - h * 0.55).toFixed(1)}Q${x + i * 36 + 9} ${y - h * 0.3} ${x + i * 36 + 7} ${y}Z" fill="#ffd24a"/>`; }).join('');
const TURB = [610, 235], GEN = [905, 235], SIT = [1270, 420];

// Elektrárna jako řetěz: zdroj → turbína → generátor → síť. faze posouvá šipky, uhel otáčí kola.
export function elektrarna2d(typ, { faze = 0, uhel = 0 } = {}) {
  const [tx, ty] = TURB, [gx, gy] = GEN, hridel = `<rect x="${tx}" y="${ty - 9}" width="${gx - tx}" height="18" fill="${tl}"/>`;
  const dratek = [[gx + 92, gy], [1160, gy], [1230, 270]], vedeni = (od) => `${cara(`M${od[0][0]} ${od[0][1]}L${od.slice(1).map((b) => b.join(' ')).join('L')}`, ink, 6)}${stozar(...SIT, 1.02)}${cara('M1322 270Q1366 296 1400 290', ink, 5)}${poCare(od, { faze, b: en, rozestup: 80, v: 1.15, c: 'z-energie' })}`;
  const stroje = `${hridel}${kolo(tx, ty, uhel)}${generator(gx, gy, uhel)}${vedeni(dratek)}${t(tx, 378, POPIS.turbina)}${t(gx, 378, POPIS.generator)}${t(SIT[0], 460, 'síť')}`;
  const kotel = (jadro) => `<rect x="70" y="96" width="260" height="${jadro ? 270 : 200}" rx="26" fill="#fff" stroke="${ink}" stroke-width="7"/><path d="M74 196Q105 186 137 196T200 196T263 196T326 196V${jadro ? 340 : 270}Q326 ${jadro ? 362 : 292} 304 ${jadro ? 362 : 292}H96Q74 ${jadro ? 362 : 292} 74 ${jadro ? 340 : 270}Z" fill="${voda}"/>${[0, 1, 2, 3].map((i) => `<circle cx="${110 + i * 60}" cy="${(182 - ((faze + i * 0.27) % 1) * 70).toFixed(1)}" r="9" fill="#fff" stroke="${tl}" stroke-width="4"/>`).join('')}
    ${jadro ? [0, 1, 2, 3, 4].map((i) => `<rect x="${112 + i * 40}" y="226" width="16" height="116" rx="5" fill="#ffd24a" stroke="${ink}" stroke-width="4"/>`).join('') : `<path d="M84 372H316V356H84Z" fill="#3a3f47"/>${plameny(128, 356, faze)}`}
    <path d="M250 98V48H${tx}V${ty - 90}" fill="none" stroke="${ink}" stroke-width="44" stroke-linejoin="round"/><path d="M250 102V48H${tx}V${ty - 86}" fill="none" stroke="#fff" stroke-width="32" stroke-linejoin="round"/>${poCare([[250, 96], [250, 48], [tx, 48], [tx, ty - 92]], { faze, b: tl, rozestup: 86, c: 'z-para' })}${t(430, 114, 'pára')}`;
  const zdroj = {
    tepelna: () => `${kotel(false)}${t(222, 422, 'hoří uhlí, plyn nebo biomasa')}`,
    jaderna: () => `${kotel(true)}${t(200, 422, 'štěpení uranu')}`,
    vodni: () => `<path d="M30 130H330V360H30Z" fill="${voda}"/><path d="M330 96H376L430 360V404H30V360H330Z" fill="#a8b1bb" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/><path d="M322 306L400 306L${tx - 60} ${ty + 62}" fill="none" stroke="${ink}" stroke-width="48" stroke-linejoin="round"/><path d="M318 306L400 306L${tx - 62} ${ty + 62}" fill="none" stroke="${voda}" stroke-width="36" stroke-linejoin="round"/>${poCare([[330, 306], [400, 306], [tx - 66, ty + 62]], { faze, b: '#fff', rozestup: 74, v: 0.9, c: 'z-voda' })}${t(180, 100, 'voda za přehradou')}${cara(`M${tx} ${ty + 88}V346`, voda, 0)}`,
    vetrna: () => `${[110, 200, 290, 380].map((y, i) => `${cara(`M40 ${y}H${330 - (i % 2) * 40}`, '#b9cfe4', 7)}${poCare([[40, y], [330 - (i % 2) * 40, y]], { faze: (faze + i * 0.3) % 1, b: '#5f8fbf', rozestup: 120, c: 'z-vitr' })}`).join('')}${t(180, 440, 'vítr')}`,
    slunecni: () => '',
  }[typ]();
  if (typ === 'slunecni') {
    const od = [[1000, 235], [1160, 235], [1230, 270]];
    return svg(1400, 470, 'Sluneční elektrárna: světlo dopadá na panel, proud jde přes střídač do sítě', `<circle cx="120" cy="110" r="62" fill="#ffc21a"/>${[[205, 130, 420, 196], [190, 170, 390, 260], [165, 200, 365, 326]].map(([a, b, c, d], i) => `${cara(`M${a} ${b}L${c} ${d}`, '#f2b705', 6)}${poCare([[a, b], [c, d]], { faze: (faze + i * 0.3) % 1, b: '#d99a00', rozestup: 110, c: 'z-svetlo' })}`).join('')}
      <g transform="translate(560 236)"><path d="M-130 110L-60 -110H130L60 110Z" fill="#1d3f77" stroke="${ink}" stroke-width="7" stroke-linejoin="round"/>${cara('M-113 55H78M-95 0H95M-78 -55H113M-82 110L-12 -110M-35 110L35 -110M12 110L82 -110', '#9db9e0', 4)}</g>${cara('M640 235H820', ink, 6)}${poCare([[640, 235], [820, 235]], { faze, b: en, rozestup: 80, v: 1.15, c: 'z-energie' })}
      <rect x="820" y="160" width="180" height="150" rx="16" fill="#eef3f8" stroke="${ink}" stroke-width="7"/>${cara('M850 200H896M850 214H896', ink, 6)}${cara('M836 296L984 174', tl, 4)}${cara('M914 268q14 -34 28 0t28 0', ink, 6)}${vedeni(od)}${t(560, 400, 'sluneční panely')}${t(910, 358, 'střídač')}${t(SIT[0], 460, 'síť')}`, 'elektrarna');
  }
  if (typ === 'vetrna') return svg(1400, 470, 'Větrná elektrárna: vítr otáčí rotorem s lopatkami a ten pohání generátor', `${zdroj}${cara(`M${tx} ${ty}V426`, '#a8b1bb', 26)}${cara(`M${tx - 46} 428H${tx + 46}`, ink, 8)}${hridel}<g class="turbina"><g class="toci" transform="translate(${tx} ${ty}) rotate(${uhel.toFixed(1)})">${[0, 120, 240].map((u) => `<path d="M-9 0C-30 -60 -22 -150 0 -212C12 -150 14 -60 9 0Z" fill="${u ? '#fff' : '#ffe1cf'}" stroke="${ink}" stroke-width="6" stroke-linejoin="round" transform="rotate(${u})"/>`).join('')}<circle r="22" fill="${ink}"/></g></g>${generator(gx, gy, uhel)}${vedeni(dratek)}${t(tx - 70, 404, 'rotor', { a: 'end' })}${t(gx + 60, 378, POPIS.generator)}${t(SIT[0], 460, 'síť')}`, 'elektrarna');
  return svg(1400, 470, { tepelna: 'Tepelná elektrárna: v kotli vzniká pára, roztáčí turbínu a ta generátor', jaderna: 'Jaderná elektrárna: teplo ze štěpení uranu vyrobí páru, ta roztáčí turbínu a ta generátor', vodni: 'Vodní elektrárna: voda z přehrady roztáčí turbínu a ta generátor' }[typ], zdroj + stroje, 'elektrarna');
}

// ---------- ikony elektráren k přehledu výroby ----------
export const IKONY = {
  jaderne: `<path d="M26 80L19 93M26 80L33 93M42 80L38 93M42 80L48 93M58 80L52 93M58 80L62 93M74 80L67 93M74 80L81 93" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/><path d="M21 80Q34 46 27 10H73Q66 46 79 80Z" fill="#dfe6ee" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>${trojlist(50, 54, 3.5, ink)}`,
  tepelne: `<path d="M12 92V58L36 44V58L60 44V92Z" fill="#dfe6ee" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/><path d="M66 92L70 26H86L90 92Z" fill="#b5533a" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/><path d="M78 16q-8 -10 -22 -6" fill="none" stroke="${tl}" stroke-width="7" stroke-linecap="round"/>`,
  slunecni: `<circle cx="28" cy="26" r="14" fill="#ffc21a"/><path d="M16 88L34 46H92L74 88Z" fill="#1d3f77" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/><path d="M25 67H83M44 88L62 46" stroke="#9db9e0" stroke-width="4"/>`,
  vodni: `<path d="M50 8C62 32 80 46 80 66A30 28 0 0 1 20 66C20 46 38 32 50 8Z" fill="${voda}"/><path d="M34 64A17 17 0 0 0 48 82" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
  vetrne: `<path d="M50 40V94" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>${[20, 140, 260].map((u) => `<path d="M46 40C40 24 44 10 50 2C56 10 58 24 54 40Z" fill="#fff" stroke="${ink}" stroke-width="5" stroke-linejoin="round" transform="rotate(${u} 50 40)"/>`).join('')}<circle cx="50" cy="40" r="6" fill="${ink}"/>`,
};
export const ikona = (co) => `<svg viewBox="0 0 100 100" aria-hidden="true">${IKONY[co]}</svg>`;

// ---------- graf jednoho dne: nahoře spotřeba a slunce, dole přečerpávací elektrárny ----------
const GX = 210, GW = 1430, GH = [30, 300], GD = [372, 560], MAX = 12500, MAXP = 1250;
export function graf(den, { cerpani = false, vyroba = false } = {}) {
  const x = (h) => GX + (h / 24) * GW, y = (mw) => GH[1] - (mw / MAX) * (GH[1] - GH[0]), nula = (GD[0] + GD[1]) / 2, dy = (mw) => (mw / MAXP) * ((GD[1] - GD[0]) / 2), krivka = (d) => d.map((v, i) => `${i ? 'L' : 'M'}${x(i + 0.5).toFixed(1)} ${y(v).toFixed(1)}`).join('');
  const sloupky = (d, s, b, c) => d.map((v, i) => (v < 5 ? '' : `<rect class="${c}" data-h="${i}" x="${(x(i) + 3).toFixed(1)}" width="${(GW / 24 - 6).toFixed(1)}" y="${(s > 0 ? nula - dy(v) : nula).toFixed(1)}" height="${dy(v).toFixed(1)}" fill="${b}"/>`)).join('');
  const vrchol = Math.max(...den.slunce), hs = den.slunce.indexOf(vrchol);
  return svg(1800, 612, `Graf dne ${den.popis}: spotřeba elektřiny, výroba ze slunce a provoz přečerpávacích elektráren po hodinách`, `
    ${[0, 5000, 10000].map((v) => `${cara(`M${GX} ${y(v)}H${GX + GW}`, 'var(--g-sit)', 3)}${t(GX - 14, y(v) + 9, `${cislo(v, 0)}${v > 5000 ? `${NB}MW` : ''}`, { a: 'end', b: tl })}`).join('')}
    <path class="slunce" d="M${x(0.5)} ${y(0)}${krivka(den.slunce).replace('M', 'L')}L${x(23.5)} ${y(0)}Z" fill="#ffd24a"/>
    ${cara(krivka(den.spotreba), ink, 7, 'class="spotreba"')}${t(x(23.5), y(Math.max(...den.spotreba.slice(17))) - 18, 'spotřeba v celém Česku', { a: 'end' })}
    ${cara(`M${GX} ${nula}H${GX + GW}`, ink, 4)}${vyroba ? sloupky(den.vyroba, 1, en, 'vyroba') : ''}${cerpani ? sloupky(den.cerpani, -1, voda, 'cerpani') : ''}
    ${t(GX - 14, nula + 9, '0', { a: 'end', b: tl })}${[1, -1].map((s) => t(GX - 14, nula - s * dy(1000) + 9, `${cislo(1000, 0)}${s > 0 ? `${NB}MW` : ''}`, { a: 'end', b: tl })).join('')}
    ${vyroba ? t(GX + GW + 14, nula - 34, 'vyrábějí', { a: 'start', b: en }) : ''}${cerpani ? t(GX + GW + 14, nula + 56, 'čerpají', { a: 'start', b: voda }) : ''}
    ${t(GX, 352, 'Přečerpávací elektrárny', { a: 'start', c: 'nadpis-g' })}
    ${[0, 6, 12, 18, 24].map((h) => `${cara(`M${x(h)} ${GH[0]}V${GH[1]}M${x(h)} ${GD[0]}V${GD[1]}`, 'var(--g-sit)', h % 24 ? 2 : 3, 'stroke-dasharray="4 10"')}${t(x(h), 604, `${h}${NB}h`, { b: tl })}`).join('')}${t(x(hs + 0.5), y(vrchol) - 14, 'sluneční elektrárny', { b: '#8a6100', c: 'obrys' })}`, 'graf-dne');
}

// ---------- řez přečerpávací elektrárnou ve stejném tvaru jako 3D model ----------
export function precerpavaci2d({ smer = 0, naplneni = 0.5, vecer = false, popisy = false, faze = 0 } = {}) {
  const K = 96, bod = ([x, y]) => [(x + 5.3) * K, (4.2 - y) * K], cesta = (b) => `M${b.map((q) => bod(q).map((z) => z.toFixed(1)).join(' ')).join('L')}`, h = hladiny(naplneni), [sx, sy] = bod(STROJ), gy = bod([0, -0.42])[1];
  const nadrz = (x0, x1, dno, y) => { const [a, b] = bod([x0, y]), [c, d] = bod([x1, dno]); return `<rect class="hladina" x="${a}" y="${b.toFixed(1)}" width="${c - a}" height="${(d - b).toFixed(1)}" fill="${voda}"/>`; };
  return svg(1190, 619, `Přečerpávací elektrárna v řezu: ${smer > 0 ? 'voda teče dolů a vyrábí se elektřina' : smer < 0 ? 'voda se čerpá nahoru' : 'horní nádrž, přivaděč, stroj v podzemí a dolní nádrž'}`, `
    <path d="${cesta(OBRYS)}Z" fill="#8f7a63"/>${nadrz(-4.33, -1.2, DNO_H, h.horni)}${nadrz(2.27, 4.73, DNO_D, h.dolni)}<path d="${cesta(REZ_SPODNI)}Z" fill="#b79a78"/><path d="${cesta(REZ_HORNI)}Z" fill="#b79a78"/><path d="${cesta(VODA_TUNEL)}Z" fill="${voda}"/>
    ${cara(cesta(POVRCH.slice(0, 4)), '#6f9b4c', 12)}${cara(cesta(POVRCH.slice(4, 13)), '#6f9b4c', 12)}${cara(cesta(POVRCH.slice(-2)), '#6f9b4c', 12)}
    <rect x="${sx - 9}" y="${gy}" width="18" height="${sy - gy}" fill="${tl}"/><rect x="${sx - 40}" y="${sy - 22}" width="80" height="44" rx="6" fill="#d9a83a" stroke="${ink}" stroke-width="4"/>${cara(`M${sx - 22} ${sy - 20}L${sx - 30} ${sy + 20}M${sx} ${sy - 20}L${sx - 8} ${sy + 20}M${sx + 22} ${sy - 20}L${sx + 14} ${sy + 20}`, ink, 4)}
    <rect x="${sx - 44}" y="${gy - 32}" width="88" height="64" rx="8" fill="${med}" stroke="${ink}" stroke-width="4"/>${cara(cesta(DRAT), ink, 6)}
    ${[[5.75, 0.25], [6.5, 0.25]].map((b) => { const [x, y] = bod(b); return `<path d="M${x - 28} ${y}V${y - 42}L${x} ${y - 72}L${x + 28} ${y - 42}V${y}Z" fill="#f3ead6" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><rect x="${x - 10}" y="${y - 36}" width="20" height="18" fill="${vecer ? '#ffc21a' : '#51606e'}"/>`; }).join('')}
    ${smer ? poCare(CESTA.map(bod), { smer, faze, b: '#fff', rozestup: 92, c: 'z-voda' }) + poCare(DRAT.map(bod), { smer, faze, b: en, rozestup: 96, v: 1.1, c: 'z-energie' }) : ''}
    ${popisy ? `${t(...bod([-2.9, 3.68]), 'horní nádrž')}${t(...bod([0.12, 2.78]), 'přivaděč', { a: 'start' })}${cara(`M${bod([0.05, 2.88]).join(' ')}L${bod([-1.55, 1.7]).join(' ')}`, ink, 3)}${t(...bod([3.5, 0.62]), 'dolní nádrž')}${cara(`M${bod([-1.55, -0.42]).join(' ')}L${bod([-0.16, -0.42]).join(' ')}`, ink, 3)}${t(...bod([-1.62, -0.56]), 'generátor', { a: 'end' })}${t(...bod([0.98, -2.0]), 'turbína', { a: 'start' })}` : ''}`, 'rez');
}

// ---------- voda ve výšce: hora s nádrží a sloupec energie ----------
export function vodaVeVysce(objem, vyska, kwh, napis) {
  const dole = 740, mer = 1.2, v = dole - vyska * mer, plno = objem / DLOUHE_STRANE.objem, hl = 74 * plno, MAXE = 4e6, e = Math.min(1, kwh / MAXE) * 660;
  return svg(1040, 790, `Nádrž ve výšce ${vyska} metrů nad dolní nádrží, energie ${napis}`, `
    <path d="M20 ${dole + 30}V${v - 84}H56L82 ${v}H398L424 ${v - 84}H450L${450 + 190} ${dole + 30}Z" fill="#b79a78"/><path class="horni" d="M${82 - (hl * 26) / 84} ${v - hl}H${398 + (hl * 26) / 84}L398 ${v}H82Z" fill="${voda}"/>
    <path d="M610 ${dole}H800V${dole + 30}H610Z" fill="${voda}"/>${cara(`M20 ${dole + 30}H800`, ink, 4)}
    ${cara(`M690 ${v}V${dole}M668 ${v}H712M668 ${dole}H712`, ink, 5)}${cara(`M430 ${v}H668`, tl, 3, 'stroke-dasharray="6 10"')}${t(712, Math.min((v + dole) / 2 + 12, dole - 12), `${vyska}${NB}m`, { a: 'start', c: 'udaj' })}
    <rect x="890" y="60" width="96" height="680" rx="8" fill="var(--draha)"/><rect class="energie" x="890" y="${(740 - e).toFixed(1)}" width="96" height="${e.toFixed(1)}" rx="8" fill="${en}"/>${t(938, 780, 'energie')}`, 'vyska');
}

// ---------- další úložiště ----------
const kotouc = (x, y, r, u) => `<g class="toci" transform="translate(${x} ${y}) rotate(${u.toFixed(1)})"><circle r="${r}" fill="#8b97a3" stroke="${ink}" stroke-width="7"/><circle r="${r * 0.72}" fill="#c3ccd6" stroke="${ink}" stroke-width="5"/>${[0, 72, 144, 216, 288].map((a) => `<circle cx="${(r * 0.45 * Math.cos((a * Math.PI) / 180)).toFixed(1)}" cy="${(r * 0.45 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" r="${r * 0.13}" fill="#fff" stroke="${ink}" stroke-width="4"/>`).join('')}<path d="M0 ${-r * 0.74}V${-r + 4}" stroke="${med}" stroke-width="${r * 0.12}"/><circle r="${r * 0.12}" fill="${ink}"/></g>`;
// co: vzduch, setrvacnik, baterie; smer 1 = ukládá, −1 = vrací, 0 = stojí; plno 0 až 1
export function uloziste2d(co, { smer = 0, plno = 0.2, faze = 0, uhel = 0 } = {}) {
  const draty = [[190, 200], [470, 200]], el = `${cara('M172 200H470', ink, 6)}${stozar(130, 392, 1.05)}${t(130, 432, 'síť')}${smer ? poCare(draty, { faze, smer, b: en, rozestup: 80, v: 1.25, c: 'z-energie' }) : ''}`;
  const stroj = (nad, pod) => `<rect x="470" y="130" width="210" height="140" rx="16" fill="#eef3f8" stroke="${ink}" stroke-width="7"/><g class="toci" transform="translate(575 200) rotate(${uhel.toFixed(1)})"><path d="M-46 -16H0V16H-46Z" fill="${jih}"/><path d="M0 -16H46V16H0Z" fill="${sever}"/></g>${t(575, 112, smer < 0 ? pod : nad)}`;
  const mira = `<rect x="1290" y="60" width="70" height="330" rx="8" fill="var(--draha)"/><rect class="plno" x="1290" y="${(390 - 330 * plno).toFixed(1)}" width="70" height="${(330 * plno).toFixed(1)}" rx="8" fill="${en}"/>${t(1325, 432, 'uloženo')}`;
  const telo = {
    vzduch: () => { const n = Math.round(12 + 48 * plno), castice = Array.from({ length: n }, (_, i) => { const r = Math.sqrt((0.5 + i * 0.56984) % 1), a = 6.2832 * (i * 0.75488) + 0.12 * Math.sin(6.2832 * faze + i); return `<circle class="vzduch" cx="${(960 + 212 * r * Math.cos(a)).toFixed(1)}" cy="${(346 + 54 * r * Math.sin(a)).toFixed(1)}" r="7" fill="#3f86c6"/>`; }).join('');
      return `<path d="M400 270H1250V462H400Z" fill="#b79a78"/>${cara('M400 270H1250', '#6f9b4c', 10)}<ellipse cx="960" cy="346" rx="235" ry="68" fill="#eaf3fb" stroke="${ink}" stroke-width="6"/>${castice}<path d="M680 200H960V282" fill="none" stroke="${ink}" stroke-width="44" stroke-linejoin="round"/><path d="M676 200H960V290" fill="none" stroke="#eaf3fb" stroke-width="32" stroke-linejoin="round"/>${smer ? poCare([[690, 200], [960, 200], [960, 286]], { faze, smer, b: '#3f86c6', rozestup: 84, c: 'z-latka' }) : ''}${stroj('motor a kompresor', 'turbína a generátor')}${t(960, 450, 'podzemní prostor se vzduchem')}`; },
    setrvacnik: () => `<rect x="680" y="188" width="190" height="24" fill="${tl}"/><rect x="800" y="36" width="330" height="330" rx="26" fill="#f6f9fc" stroke="${ink}" stroke-width="8"/>${kotouc(965, 201, 136, uhel)}${stroj('motor', 'generátor')}${t(965, 412, 'setrvačník')}`,
    baterie: () => `${cara('M680 200H800', ink, 6)}${smer ? poCare([[684, 200], [800, 200]], { faze, smer, b: en, rozestup: 70, v: 1.1, c: 'z-energie' }) : ''}<rect x="470" y="130" width="210" height="140" rx="16" fill="#eef3f8" stroke="${ink}" stroke-width="7"/>${cara('M500 168H548M500 184H548', ink, 6)}${cara('M486 258L664 142', tl, 4)}${cara('M592 226q16 -38 32 0t32 0', ink, 6)}${t(575, 112, 'měnič')}<rect x="800" y="92" width="350" height="216" rx="22" fill="#fff" stroke="${ink}" stroke-width="9"/><rect x="1154" y="156" width="28" height="88" rx="8" fill="${ink}"/>${[0, 1, 2, 3, 4].map((i) => `<rect class="clanek" x="${822 + i * 63}" y="114" width="54" height="172" rx="8" fill="#4f9a43" fill-opacity="${Math.max(0.12, Math.min(1, plno * 5 - i)).toFixed(2)}"/>`).join('')}${t(975, 372, 'akumulátor')}`,
  }[co]();
  return svg(1400, 470, { vzduch: 'Stlačený vzduch v podzemním prostoru', setrvacnik: 'Setrvačník s motorem', baterie: 'Akumulátor s měničem' }[co] + (smer > 0 ? ', ukládá energii' : smer < 0 ? ', vrací energii do sítě' : ''), `${el}${telo}${mira}`, 'uloz');
}
// setrvačník zblízka a sloupec energie
export const setrvacnik2d = (uhel, podil) => svg(760, 520, 'Roztočený setrvačník a množství uložené energie', `${kotouc(270, 262, 232, uhel)}<rect x="600" y="30" width="100" height="430" rx="8" fill="var(--draha)"/><rect class="energie" x="600" y="${(460 - 430 * podil).toFixed(1)}" width="100" height="${(430 * podil).toFixed(1)}" rx="8" fill="${en}"/>${t(650, 502, 'energie')}`, 'velky');
