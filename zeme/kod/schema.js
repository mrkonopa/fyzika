import { svg, cara, tvar, kruh, text, sipka, hrot, rada, f1, INK, mrak } from '../../spolecne/kod/kresby.js';
import { cislo, slunce, denSvetla, rozprostre, SKLON, TADY, POLOMER, NEJ, POCASI, OZON, HRANICE, rychlost, LETADLO, DEJINY, naHodinach, STARI } from './vypocet.js';

const TMA = '#0b1222', ZEME = '#1d5fae', TUK = 'font-weight="700"', RAD = Math.PI / 180, NB = '\u00a0', ZLUTA = '#ffd23f', NOC = '#4f86d9';
const vel = (n, dal = '') => `style="font-size:${n}px" ${dal}`, hvezdy = (w, h, n = 40, mimo = []) => rada(n, (i) => { const x = (i * i * 53 + i * 197 + 31) % w, y = (i * i * 29 + i * 113 + 17) % h; return mimo.some(([a, b, c, d]) => x > a && x < c && y > b && y < d) ? '' : kruh(x, y, 1.5 + (i % 3) * 0.7, '#c8d4e4'); });
const orez = (id, w, h, o, r = 14) => `<defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${o}</g>`;
const zemekoule = (x, y, r, u = 0) => `<image href="data/koule-zeme.webp" x="${f1(x - r)}" y="${f1(y - r)}" width="${f1(2 * r)}" height="${f1(2 * r)}"${u ? ` transform="rotate(${f1(u)} ${f1(x)} ${f1(y)})"` : ''}/>`;

// noční strana přes obrázek koule: sx, sy, sz je směr ke Slunci (vpravo, nahoru, k nám)
const noc = (x, y, r, [sx, sy, sz]) => `<path transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(Math.atan2(-sy, sx) / RAD)})" d="M0 ${f1(-r)}A${f1(r)} ${f1(r)} 0 0 0 0 ${f1(r)}A${f1(r * Math.abs(sz))} ${f1(r)} 0 0 ${sz > 0 ? 1 : 0} 0 ${f1(-r)}Z" fill="#050b18" opacity=".78"/>`;

// ---------- 1 kdy je Země Slunci nejblíž: obě vzdálenosti ve správném poměru ----------
const OTK = { x: 650, k: 3.6 }; export const PRISLUNI = 147, ODSLUNI = 152;
export function nejbliz(znam) {
  const L = OTK.x - PRISLUNI * OTK.k, P = OTK.x + ODSLUNI * OTK.k, Y = 200, kota = (x, t) => `${cara(`M${f1(Math.min(x, OTK.x))} 388H${f1(Math.max(x, OTK.x))}M${f1(x)} 372v32M${OTK.x} 372v32`, '#fff', 4)}<rect x="${f1((x + OTK.x) / 2 - (znam ? 150 : 40))}" y="362" width="${znam ? 300 : 80}" height="52" rx="12" fill="${TMA}"/>${text((x + OTK.x) / 2, 402, t, '#fff', 'middle', vel(38, TUK))}`;
  const stitek = (x, t, b) => `<rect x="${f1(x - 106)}" y="424" width="212" height="64" rx="14" fill="${b}"/>${text(x, 469, t, INK, 'middle', vel(40, TUK))}`;
  return svg(1320, 510, znam ? 'V lednu je Země od Slunce 147 milionů kilometrů, v červenci 152' : 'Slunce uprostřed, Země na opačných stranách dráhy', orez('ot-o', 1320, 510, `<rect width="1320" height="510" fill="${TMA}"/>${hvezdy(1320, 350, 70, [[480, 60, 830, 350]])}${cara(`M${f1(L)} ${Y}H${f1(P)}`, '#7d8ba1', 4, 'stroke-dasharray="3 14"')}${kruh(OTK.x, Y, 74, '#ffc93c', '#fff1b8', 8)}${text(OTK.x, Y + 13, 'Slunce', INK, 'middle', vel(34, TUK))}${zemekoule(L, Y, 74)}${noc(L, Y, 74.5, [0.94, 0, 0.35])}${zemekoule(P, Y, 74)}${noc(P, Y, 74.5, [-0.94, 0, 0.35])}
    ${kota(L, znam ? `147 milionů${NB}km` : '?')}${kota(P, znam ? `152 milionů${NB}km` : '?')}${stitek(L, znam ? 'leden' : '?', znam ? ZLUTA : '#fff')}${stitek(P, znam ? 'červenec' : '?', '#fff')}`));
}

// ---------- 3 roční období: pohled na dráhu šikmo shora (25° nad ní), osa míří pořád stejným směrem ----------
const E = 22 * RAD, D = { x: 560, y: 268, rx: 432 }, ry = D.rx * Math.sin(E), osa = [Math.sin(SKLON * RAD), Math.cos(SKLON * RAD) * Math.cos(E), Math.cos(SKLON * RAD) * Math.sin(E)]; // vpravo, nahoru, k nám
const krat = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], kriz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], jedn = (a) => { const d = Math.hypot(...a); return a.map((x) => x / d); };
export const OSA_NAKLON = Math.atan2(osa[0], osa[1]) / RAD;
// kde Země je a odkud na ni svítí Slunce; úhel 180° = letní slunovrat (vlevo), 0° = zimní (vpravo)
export function naDraze(cas) { const u = (slunce(cas).delka + 90) * RAD; return { x: D.x + D.rx * Math.cos(u), y: D.y - ry * Math.sin(u), svit: [-Math.cos(u), -Math.sin(u) * Math.sin(E), Math.sin(u) * Math.cos(E)] }; }
const U1 = jedn(kriz(osa, [0, 0, 1])), U2 = kriz(osa, U1);
function zemeSPasem(x, y, r, svit, popis) {
  const s = Math.sin(TADY.sirka * RAD), k = Math.cos(TADY.sirka * RAD); let den = '', tma = '', byl = ''; for (let i = 0; i <= 120; i++) { const t = (i / 120) * 2 * Math.PI, p = [0, 1, 2].map((j) => s * osa[j] + k * (Math.cos(t) * U1[j] + Math.sin(t) * U2[j])), ted = p[2] < 0 ? '' : krat(p, svit) > 0 ? 'den' : 'tma', b = `${f1(p[0] * r)} ${f1(-p[1] * r)}`; if (ted === 'den') den += `${byl === 'den' ? 'L' : 'M'}${b}`; else if (ted) tma += `${byl === 'tma' ? 'L' : 'M'}${b}`; byl = ted; }
  const [ox, oy] = [osa[0] * r * 1.5, -osa[1] * r * 1.5];
  return `<g transform="translate(${f1(x)} ${f1(y)})">${cara(`M${f1(-ox)} ${f1(-oy)}L${f1(ox)} ${f1(oy)}`, '#fff', 6)}${zemekoule(0, 0, r, OSA_NAKLON)}${noc(0, 0, r + 0.5, svit)}${popis ? `${cara(den, ZLUTA, 7)}${cara(tma, NOC, 7)}` : ''}${cara(`M${f1(osa[0] * r)} ${f1(-osa[1] * r)}L${f1(ox)} ${f1(oy)}`, '#fff', 6)}</g>`;
}
export const ZNACKY = [['březen', 0], ['červen', 90], ['září', 180], ['prosinec', 270]]; // délka Slunce na obloze
export function obdobi(cas) {
  const z = naDraze(cas), pred = z.y > D.y, v = denSvetla(TADY.sirka, cas).poledne, Y = 838, dil = 1 / Math.tan(v * RAD), L = 168, w = L * rozprostre(v), x0 = 470, h = Y - 560, sx = (y) => x0 - (Y - y) * dil;
  const slunko = kruh(D.x, D.y, 46, '#ffc93c', '#d98200', 6), ted = zemeSPasem(z.x, z.y, 74, z.svit, true);
  const znacky = ZNACKY.map(([n, d]) => { const u = (d + 90) * RAD, x = D.x + D.rx * Math.cos(u), y = D.y - ry * Math.sin(u), bok = d === 90 ? 1 : d === 270 ? -1 : 0, blizko = Math.hypot(x - z.x, y - z.y) < 150; return `${kruh(x, y, 9, '#9fb2cc')}${blizko ? '' : text(x + bok * 26, bok ? y + 11 : d ? y + 46 : y - 26, n, '#dbe5f2', bok > 0 ? 'start' : bok ? 'end' : 'middle', vel(32, TUK))}`; }).join('');
  return svg(1120, 905, `Země na dráze kolem Slunce. V poledne u nás stojí Slunce ${Math.round(v)} stupňů nad obzorem.`, orez('ob-o', 1120, 905, `<rect width="1120" height="535" fill="${TMA}"/>${hvezdy(1120, 520, 46, [[470, 20, 650, 100], [470, 430, 650, 510], [130, 230, 310, 310], [790, 230, 990, 310]])}<ellipse cx="${D.x}" cy="${D.y}" rx="${D.rx}" ry="${f1(ry)}" fill="none" stroke="#5f7291" stroke-width="4"/>${hrot(D.x - 230, D.y + ry * Math.sqrt(1 - (230 / D.rx) ** 2) + 1, 17, '#9fb2cc', 1.5)}${znacky}${pred ? slunko + ted : ted + slunko}
    <g transform="translate(0 535)"><clipPath id="ob-p"><rect width="1120" height="370"/></clipPath><g clip-path="url(#ob-p)" ><g transform="translate(0 -535)"><rect y="535" width="1120" height="370" fill="#a9d3f5"/>
      <path d="M${f1(sx(500))} 500L${x0} ${Y}H${f1(x0 + w)}L${f1(sx(500) + w)} 500Z" fill="#ffe27a" opacity=".85"/>${rada(4, (i) => { const x = x0 + (w * (i + 0.5)) / 4, y = 575; return sipka(x - (Y - y) * dil, y, x, Y - 4, '#d98200', 6, 1.3); })}
      <rect y="${Y}" width="1120" height="70" fill="#4f7d3a"/><rect x="${x0}" y="${Y - 4}" width="${f1(w)}" height="16" rx="6" fill="${ZLUTA}" stroke="${INK}" stroke-width="3"/>
      <path d="M${x0 - 96} ${Y}A96 96 0 0 1 ${f1(x0 - 96 * Math.cos(v * RAD))} ${f1(Y - 96 * Math.sin(v * RAD))}" fill="none" stroke="${INK}" stroke-width="5"/>${text(x0 - 112, Y - 18, `${Math.round(v)}°`, INK, 'end', vel(38, 'class="obrys" font-weight="700"'))}
      ${text(x0 + w / 2, Y + 54, `svítí na ${cislo(rozprostre(v), 1)}${NB}metru`, '#fff', 'middle', vel(34, TUK))}${text(1090, 590, 'u nás v poledne', INK, 'end', vel(34, 'class="obrys" font-weight="700"'))}</g></g></g>`));
}

// ---------- 6 magnetické pole: Země i hranice pole ve správném poměru (hranice podle Shueho, 10 poloměrů Země směrem ke Slunci) ----------
const M = { x: 500, y: 452, r: 26, nos: 10 };
export const hranice = (uhel) => M.nos * (2 / (1 + Math.cos(uhel * RAD))) ** 0.58; // v poloměrech Země
const OBRYS = rada(57, (i) => { const u = -140 + i * 5, r = hranice(u) * M.r; return `${i ? 'L' : 'M'}${f1(M.x - r * Math.cos(u * RAD))} ${f1(M.y - r * Math.sin(u * RAD))}`; });
const SIRKY = Array.from({ length: 141 }, (_, u) => [-hranice(u) * Math.cos(u * RAD), hranice(u) * Math.sin(u * RAD)]); // jak daleko od osy je hranice v daném místě
const sirka = (x) => { if (x <= SIRKY[0][0]) return 0; const i = SIRKY.findIndex((q) => q[0] >= x); if (i < 0) return SIRKY[140][1]; const [a, b] = [SIRKY[i - 1], SIRKY[i]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); };
const silocara = (L, noc) => { const m = Math.acos(Math.sqrt(1 / L)), n = 30, k = noc ? 1 + L * 0.09 : 1; return cara(rada(n + 1, (i) => { const l = -m + (2 * m * i) / n, r = L * Math.cos(l) ** 2; return `${i ? 'L' : 'M'}${f1(M.x + (noc ? 1 : -1) * r * Math.cos(l) * k * M.r)} ${f1(M.y - r * Math.sin(l) * M.r)}`; }), '#7fb8ff', 4) + hrot(M.x + (noc ? 1 : -1) * L * k * M.r, M.y - 9, -90, '#7fb8ff', 1.05); };
// kudy letí částice, která přilétá ve výšce b (v poloměrech Země): s polem ho obletí, bez pole letí rovně
export const letCastice = (b, x, pole) => (pole ? Math.sign(b) * Math.hypot(b, sirka(x) * 1.04) : b);
const CASTIC = 96;
export function castice(t, pole) {
  return Array.from({ length: CASTIC }, (_, i) => {
    const b = (((i * 0.7548777 + 0.31) % 1) - 0.5) * 35, f = (t / 7 + ((i * 0.5698403) % 1)) % 1, x = -20 + f * 44, narazi = !pole && Math.abs(b) < 1.05, xk = narazi ? -Math.sqrt(1.1 - b * b) : 99;
    return { x: Math.min(x, xk), y: letCastice(b, Math.min(x, xk), pole), naraz: narazi && x > xk && x < xk + 4 };
  });
}
export function magnet(t, pole, krok) {
  const body = castice(t, pole), zare = krok > 2 && pole;
  return svg(1120, 905, pole ? 'Magnetické pole Země odklání částice slunečního větru' : 'Bez magnetického pole částice narážejí do ovzduší', orez('ma-o', 1120, 905, `<rect width="1120" height="905" fill="${TMA}"/>${hvezdy(1120, 905, 40)}<circle cx="-360" cy="${M.y}" r="400" fill="#ffc93c"/><circle cx="-360" cy="${M.y}" r="430" fill="#ffc93c" opacity=".25"/>
    ${pole ? `<path d="${OBRYS}" fill="#1c4b86" opacity=".38"/><path d="${OBRYS}" fill="none" stroke="#7fb8ff" stroke-width="4" stroke-dasharray="14 12"/>${[2, 3.4, 5.2, 7.6].map((L) => silocara(L, false) + silocara(L, true)).join('')}` : ''}
    ${body.map((p) => (p.naraz ? kruh(M.x + p.x * M.r, M.y + p.y * M.r, 13, '#ff7a4d') : kruh(M.x + p.x * M.r, M.y + p.y * M.r, 5.5, ZLUTA))).join('')}
    ${zemekoule(M.x, M.y, M.r + 3)}${zare ? `<g fill="none" stroke="#5dff9b" stroke-width="7" stroke-linecap="round"><ellipse cx="${M.x}" cy="${M.y - 24}" rx="13" ry="4"/><ellipse cx="${M.x}" cy="${M.y + 24}" rx="13" ry="4"/></g>${cara(`M${M.x + 20} ${M.y - 34}L${M.x + 84} ${M.y - 102}`, '#5dff9b', 4)}${text(M.x + 92, M.y - 108, 'polární záře', '#7dffb0', 'start', vel(34, 'class="obrys-tma" font-weight="700"'))}` : ''}
    <rect x="44" y="24" width="280" height="92" rx="12" fill="${TMA}"/><rect x="806" y="24" width="290" height="62" rx="12" fill="${TMA}"/>${text(64, 66, 'sluneční vítr', ZLUTA, 'start', vel(36, TUK))}${sipka(64, 92, 262, 92, ZLUTA, 6, 1.3)}${text(1080, 66, pole ? 'pole zapnuté' : 'pole vypnuté', pole ? '#9fcbff' : '#ff9d7d', 'end', vel(36, TUK))}`));
}

// ---------- 7 ovzduší do výšky 120 km ----------
const Y0 = 838, YK = (h) => Y0 - (h / 120) * 790;
export function ovzdusi(h, krok) {
  const stupnice = [0, 20, 40, 60, 80, 100, 120], raketa = `<g transform="translate(640 ${f1(YK(h))})"><path d="M-13 4Q0 ${h > 0.5 ? 64 : 4} 13 4Z" fill="#ff9d3c"/>${tvar('M-20 -4L-32 8V-20L-20 -36ZM20 -4L32 8V-20L20 -36Z', '#d8432b', INK, 4)}${tvar('M0 -108Q24 -78 20 -4H-20Q-24 -78 0 -108Z', '#f4f6f9', INK, 5)}${kruh(0, -58, 9, '#5b96d6', INK, 4)}</g>`;
  const radek = (v, t, b = '#fff') => text(1092, YK(v) + 11, t, b, 'end', vel(33, TUK));
  return svg(1120, 905, `Raketa ve výšce ${Math.round(h)} kilometrů`, orez('ov-o', 1120, 905, `<defs><linearGradient id="ov-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050914"/><stop offset=".3" stop-color="#0a1430"/><stop offset=".6" stop-color="#1f4a8c"/><stop offset=".84" stop-color="#5b9ade"/><stop offset="1" stop-color="#b9dcf7"/></linearGradient></defs><rect width="1120" height="905" fill="url(#ov-g)"/>${hvezdy(1120, 300, 40, [[0, 0, 190, 905], [830, 0, 1120, 300]])}
    ${krok > 1 ? `<rect x="190" y="${f1(YK(OZON[1]))}" width="930" height="${f1(YK(OZON[0]) - YK(OZON[1]))}" fill="#c7a6ff" opacity=".42"/>${radek(25, 'ozonová vrstva')}` : ''}
    ${krok > 3 ? `${cara(`M190 ${f1(YK(HRANICE))}H1120`, ZLUTA, 5, 'stroke-dasharray="16 12"')}${text(1092, YK(HRANICE) - 18, 'hranice vesmíru', ZLUTA, 'end', vel(33, TUK))}` : ''}
    ${krok > 2 ? [[330, 84, 1], [470, 72, 0.7]].map(([x, v, k]) => `<g transform="translate(${x} ${f1(YK(v))}) scale(${k})">${tvar('M-10 -8L-150 -96L-2 -20Z', '#ffd9a0')}${kruh(0, 0, 14, '#fff', '#ffb347', 6)}</g>`).join('') + radek(75, 'meteory') : ''}
    ${[[250, 6, 0.42], [420, 9, 0.5], [540, 4, 0.36]].map(([x, v, k]) => mrak(x, YK(v), k, '#fff', 'none')).join('')}
    ${tvar(`M0 ${Y0}H1120V905H0Z`, '#4f7d3a', INK, 4)}${tvar(`M300 ${Y0}L356 ${f1(YK(5))}L374 ${f1(YK(6))}L396 ${f1(YK(NEJ.everest / 1000))}L424 ${f1(YK(5.4))}L446 ${f1(YK(5))}L500 ${Y0}Z`, '#7d8794', INK, 4)}${tvar(`M380 ${f1(YK(7))}L396 ${f1(YK(NEJ.everest / 1000))}L410 ${f1(YK(7))}L396 ${f1(YK(6.4))}Z`, '#fff')}${text(396, Y0 + 44, `Mount Everest 8,8${NB}km`, '#fff', 'middle', vel(31, TUK))}
    ${krok > 0 ? `<g transform="translate(910 ${f1(YK(11))})">${tvar('M-52 4Q-60 -8 -44 -8H40Q60 -6 62 2Q50 8 40 8H-40Z', '#fff', INK, 3)}${tvar('M-6 4L-28 26H-14L20 4Z', '#cfd8e2', INK, 3)}${tvar('M-48 -6L-60 -26H-46L-30 -8Z', '#d8432b', INK, 3)}</g>${text(840, YK(11) + 12, 'letadlo', '#fff', 'end', vel(31, 'class="obrys-tma" font-weight="700"'))}` : ''}
    ${stupnice.map((v) => { const y = Math.max(28, YK(v)); return `${cara(`M156 ${f1(YK(v))}h34`, '#fff', 5)}${text(146, v ? y + 11 : y + 40, `${v}${NB}km`, '#fff', 'end', vel(32, 'class="obrys-tma" font-weight="700"'))}`; }).join('')}${cara(`M190 ${f1(YK(120))}V${Y0}`, '#fff', 4)}${raketa}`));
}

// ---------- 8 rychlost otáčení ----------
const G = { x: 372, y: 440, r: 318, e: 23 * RAD };
export const naKoleji = (sirkaS, t) => { const c = Math.cos(sirkaS * RAD), s = Math.sin(sirkaS * RAD), z = c * Math.cos(t); return { x: G.x + G.r * c * Math.sin(t), y: G.y - G.r * (s * Math.cos(G.e) - z * Math.sin(G.e)), vpredu: z * Math.cos(G.e) + s * Math.sin(G.e) > 0 }; }; // t = 0 je bod přivrácený k nám, doprava = na východ
export function otaceni(s, t) {
  let v = '', z = '', byl = null; for (let i = 0; i <= 160; i++) { const q = naKoleji(s, (i / 160) * 2 * Math.PI), b = `${f1(q.x)} ${f1(q.y)}`; if (q.vpredu) v += `${byl === true ? 'L' : 'M'}${b}`; else z += `${byl === false ? 'L' : 'M'}${b}`; byl = q.vpredu; }
  const bod = naKoleji(s, t), dal = naKoleji(s, t + 0.02), r = rychlost(s), K = 0.36, Y = 770, u = Math.atan2(dal.y - bod.y, dal.x - bod.x), L = r * 0.1, sloupec = (x, km, b, n) => `<rect x="${x}" y="${f1(Y - km * K)}" width="120" height="${f1(Math.max(0, km * K))}" rx="8" fill="${b}" stroke="${INK}" stroke-width="${km > 5 ? 4 : 0}"/>${text(x + 60, Y - km * K - 20, cislo(Math.round(km / 10) * 10), INK, 'middle', vel(40, TUK))}${text(x + 60, Y + 48, n, INK, 'middle', vel(33, TUK))}`;
  const tecka = kruh(bod.x, bod.y, 16, '#ff4a36', '#fff', 5) + (bod.vpredu && L > 12 ? sipka(bod.x, bod.y, bod.x + (L + 26) * Math.cos(u), bod.y + (L + 26) * Math.sin(u), '#ff4a36', 9, 1.7) : '');
  return svg(1120, 905, `Na šířce ${s} stupňů se země pohybuje rychlostí ${Math.round(r)} kilometrů za hodinu`, `<rect width="1120" height="905" rx="14" fill="#eef3f8"/>${cara(`M${G.x} ${f1(G.y - G.r * 1.2)}V${f1(G.y + G.r * 1.2)}`, INK, 8)}${bod.vpredu ? '' : tecka}${zemekoule(G.x, G.y, G.r)}${cara(`M${G.x} ${f1(G.y - G.r * 1.2)}V${f1(G.y - G.r * Math.cos(G.e))}`, INK, 8)}${cara(v, ZLUTA, 8)}${bod.vpredu ? tecka : ''}
    ${text(372, 868, 'Země se otáčí na východ', INK, 'middle', vel(34, TUK))}${text(915, 96, `km za hodinu`, INK, 'middle', vel(36, TUK))}${cara(`M760 ${Y}H1080`, INK, 6)}${sloupec(780, r, '#ff4a36', 'povrch')}${sloupec(940, LETADLO, '#8fa3b8', 'letadlo')}`);
}

// ---------- 9 stáří Země jako jeden den ----------
const C = { x: 560, y: 508, r: 292 }, naCif = (h, r) => [C.x + r * Math.sin((h / 12) * Math.PI), C.y - r * Math.cos((h / 12) * Math.PI)], bod = (h, r) => naCif(h, r).map(f1).join(' ');
const oblouk = (a, b, barva) => (b - a < 0.0001 ? '' : `<path d="M${bod(a, C.r)}A${C.r} ${C.r} 0 ${b - a > 12 ? 1 : 0} 1 ${bod(Math.min(b, a + 23.99), C.r)}" fill="none" stroke="${barva}" stroke-width="62"/>`);
const USEKY = [[0, '#b9aa9a'], [naHodinach(3500), '#5aa9a0'], [naHodinach(2400), '#6fae4c'], [naHodinach(230), '#e8862e'], [naHodinach(66), '#8c6bd1'], [24, '']];
const KDE = { zivot: [908, 478, 'start'], kyslik: [690, 884, 'start'], dino: [318, 142, 'end'], konec: [404, 72, 'end'], lide: [640, 62, 'start'] };
export function dejiny(h) {
  const znacka = ({ id, pred, nazev }) => { const k = naHodinach(pred); if (h < k - 1e-6) return ''; const [x, y] = naCif(k, C.r + 34), [px, py, kotva] = KDE[id], ks = kotva === 'end' ? 12 : -12; return `${cara(`M${f1(x)} ${f1(y)}L${px + ks} ${py - 12}`, INK, 4)}${kruh(x, y, 9, INK)}${text(px, py, nazev, INK, kotva, vel(36, TUK))}`; };
  return svg(1120, 905, `Hodiny, na kterých ${cislo(STARI / 1000, 1)} miliardy let trvá jeden den`, `<circle cx="${C.x}" cy="${C.y}" r="${C.r}" fill="#fff" stroke="#e3e9ef" stroke-width="62"/>${USEKY.slice(0, -1).map(([a, b], i) => (h > a ? oblouk(a, Math.min(h, USEKY[i + 1][0]), b) : '')).join('')}<circle cx="${C.x}" cy="${C.y}" r="${C.r + 31}" fill="none" stroke="${INK}" stroke-width="5"/><circle cx="${C.x}" cy="${C.y}" r="${C.r - 31}" fill="none" stroke="${INK}" stroke-width="5"/>
    ${rada(24, (i) => cara(`M${bod(i, C.r - 34)}L${bod(i, C.r - (i % 3 ? 48 : 56))}`, INK, i % 3 ? 4 : 7))}${rada(8, (i) => { const [x, y] = naCif(i * 3, C.r - 92); return text(x, y + 13, i * 3, INK, 'middle', vel(38, TUK)); })}
    ${cara(`M${C.x} ${C.y}L${bod(h, C.r - 124)}`, '#d8432b', 14)}${kruh(C.x, C.y, 18, '#d8432b', '#fff', 5)}${DEJINY.map(znacka).join('')}`);
}

// ---------- 11 co Země potřebuje k životu ----------
const pozadi = (b) => `<rect width="420" height="280" fill="${b}"/>`;
export const ZIVOT = {
  voda: svg(420, 280, 'Moře', orez('zi-v', 420, 280, `${pozadi('#cfe6fa')}${rada(4, (i) => tvar(`M-20 ${118 + i * 42}q35 -26 70 0t70 0t70 0t70 0t70 0t70 0t70 0V300H-20Z`, ['#7fc0ee', '#4b9ade', '#2b78c2', '#1b5798'][i]))}`, 0)),
  teplota: svg(420, 280, 'Teploměr', `${pozadi('#fdf0d8')}${kruh(306, 92, 40, '#ffc93c', '#d98200', 6)}${rada(8, (i) => cara(`M${f1(306 + 54 * Math.cos(i * 0.785))} ${f1(92 + 54 * Math.sin(i * 0.785))}L${f1(306 + 74 * Math.cos(i * 0.785))} ${f1(92 + 74 * Math.sin(i * 0.785))}`, '#d98200', 7))}<rect x="124" y="26" width="44" height="186" rx="22" fill="#fff" stroke="${INK}" stroke-width="6"/>${kruh(146, 220, 36, '#d8432b', INK, 6)}<rect x="137" y="118" width="18" height="90" fill="#d8432b"/>${rada(5, (i) => cara(`M176 ${54 + i * 30}h22`, INK, 5))}`),
  vzduch: svg(420, 280, 'Strom a mrak', `${pozadi('#cfe6fa')}<rect y="222" width="420" height="58" fill="#4f7d3a"/>${mrak(300, 78, 0.8)}<rect x="126" y="150" width="26" height="84" fill="#7a5230" stroke="${INK}" stroke-width="5"/>${tvar('M139 30a62 62 0 0 1 62 58a48 48 0 0 1 -18 84h-90a48 48 0 0 1 -16 -84a62 62 0 0 1 62 -58z', '#5b9c46', INK, 5)}${sipka(214, 124, 282, 160, '#d8432b', 7, 1.3)}<text x="336" y="190" text-anchor="middle" fill="#a32b18" style="font-size:52px;font-weight:700">O<tspan dy="14" style="font-size:34px">2</tspan></text>`),
  ozon: svg(420, 280, 'Ozonová vrstva pohlcuje ultrafialové záření', orez('zi-o', 420, 280, `${pozadi('#16294f')}<circle cx="210" cy="560" r="370" fill="none" stroke="#c7a6ff" stroke-width="26"/><circle cx="210" cy="560" r="318" fill="#4f7d3a" stroke="${INK}" stroke-width="5"/>${[110, 210, 310].map((x, i) => sipka(x - 26, 20, x, i === 1 ? 168 : 178, '#e6d4ff', 8, 1.5)).join('')}${text(392, 128, 'UV', '#e6d4ff', 'end', vel(44, TUK))}`, 0)),
  pole: svg(420, 280, 'Magnetické pole kolem Země', orez('zi-m', 420, 280, `${pozadi(TMA)}${[1.9, 2.8].map((k) => [-1, 1].map((s) => cara(`M210 104C${210 + s * 60 * k} ${140 - 62 * k} ${210 + s * 60 * k} ${140 + 62 * k} 210 176`, '#7fb8ff', 5)).join('')).join('')}${zemekoule(210, 140, 44)}${rada(3, (i) => sipka(8, 40 + i * 100, 62, 40 + i * 100, ZLUTA, 7, 1.3))}`, 0)),
  slunce: svg(420, 280, 'Slunce a rostlina', `${pozadi('#dff0fd')}<rect y="222" width="420" height="58" fill="#7a5230"/>${kruh(96, 80, 46, '#ffc93c', '#d98200', 6)}${[0, 1, 2].map((i) => sipka(150 + i * 6, 74 + i * 26, 236 + i * 4, 108 + i * 30, '#d98200', 7, 1.3)).join('')}${cara('M300 224Q296 160 304 96', '#3f7d3a', 10)}${tvar('M302 168Q240 162 226 124Q286 116 302 168ZM302 138Q362 130 376 88Q314 86 302 138Z', '#5b9c46', INK, 5)}`),
};

// ---------- 12 slavné snímky (skutečné, NASA, čísla snímků jsou ve zdroje.md) ----------
const foto = (k, popis, dal = '') => svg(420, 280, popis, `<image href="data/foto-${k}.webp" width="420" height="280"/>${dal}`);
export const SNIMKY = {
  vychod: foto('vychod', 'Fotka z Apolla 8: Země nad obzorem Měsíce'),
  sklenenka: foto('sklenenka', 'Fotka z Apolla 17: celá osvětlená Země'),
  tecka: foto('tecka', 'Snímek sondy Voyager 1: Země jako malá tečka ve světelném pruhu', `<circle cx="280.5" cy="162.5" r="26" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="7 8"/>${cara('M258 146L206 112', '#fff', 4)}${text(196, 104, 'Země', '#fff', 'end', vel(34, TUK))}`)
};

// ---------- 13 co nevíme ----------
const otaznik = (x, y, v = 90) => text(x, y, '?', '#fff', 'middle', `style="font-size:${v}px;font-weight:700" paint-order="stroke" stroke="${INK}" stroke-width="14" stroke-linejoin="round"`);
export const NEVIME = {
  voda: svg(420, 280, 'Planetka letí k mladé Zemi', orez('nv-v', 420, 280, `${pozadi(TMA)}${hvezdy(420, 280, 18)}${kruh(306, 214, 118, '#7a4a34', INK, 5)}${[[262, 176, 20], [330, 160, 26], [304, 236, 18]].map(([x, y, r]) => kruh(x, y, r, '#a9583a')).join('')}${tvar('M66 40L26 10L58 60Z', '#9cc9ee')}${tvar('M62 46L96 34L132 56L140 92L108 116L70 98Z', '#8b9aa8', INK, 5)}${kruh(98, 70, 9, '#cfe6fa')}${kruh(116, 92, 6, '#cfe6fa')}${sipka(148, 106, 196, 140, '#fff', 6, 1.3)}${otaznik(318, 238)}`, 0)),
  zivot: svg(420, 280, 'Horký pramen na mořském dně', orez('nv-z', 420, 280, `${pozadi('#0d3158')}${tvar('M0 236Q90 214 160 232T420 226V280H0Z', '#4a3b33', INK, 4)}${tvar('M168 236L186 146L206 138L226 150L246 236Z', '#6d584b', INK, 5)}${[[202, 116, 20], [222, 86, 26], [196, 56, 24], [226, 24, 28]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#9fb2c4" opacity=".55"/>`).join('')}${[[86, 96], [330, 150], [120, 170], [318, 66]].map(([x, y]) => `${kruh(x, y, 15, 'none', '#7fe0c0', 5)}${kruh(x - 2, y + 2, 4.5, '#7fe0c0')}`).join('')}${otaznik(300, 128)}`, 0)),
  dno: svg(420, 280, 'Loď měří mořské dno zvukem', orez('nv-d', 420, 280, `${pozadi('#cfe6fa')}<rect y="76" width="420" height="204" fill="#1b5798"/>${tvar('M160 92L212 214L70 236Z', '#8fd0ff', 'none')}${tvar('M0 236L60 214L120 236L176 206L214 218L268 168L318 226L370 196L420 222V280H0Z', '#4a3b33', INK, 5)}${tvar('M96 62H226L204 92H116Z', '#d8432b', INK, 5)}<rect x="136" y="36" width="46" height="28" fill="#fff" stroke="${INK}" stroke-width="5"/><g>${otaznik(318, 196)}</g>`, 0)),
};
