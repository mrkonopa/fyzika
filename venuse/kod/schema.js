import { svg, cara, tvar, kruh, text, sipka, hrot, rada, f1, INK, mrak } from '../../spolecne/kod/kresby.js';
import { poloha, draha } from '../../spolecne/kod/drahy.js';
import { cislo, TEPLOTA, BEZ, MRAKY, TLAK, AUTO, sila, tun, naObloze, nazevNaObloze } from './vypocet.js';

const TMA = '#0b1222', ZEME = '#1d5fae', VEN = '#d9b878', TUK = 'font-weight="700"', SKALA = '#8a4a22', RUDA = '#d8432b', RAD = Math.PI / 180;
const vel = (n, dal = '') => `style="font-size:${n}px" ${dal}`, hvezdy = (w, h, n = 40, mimo = []) => rada(n, (i) => { const x = (i * 197 + 31) % w, y = (i * 113 + 17) % h; return mimo.some(([a, b, c, d]) => x > a && x < c && y > b && y < d) ? '' : kruh(x, y, 1.5 + (i % 3) * 0.7, '#c8d4e4'); });
const orez = (id, w, h, o, r = 14) => `<defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${o}</g>`;

// ---------- 1 která je nejteplejší: vzdálenosti od středu Slunce i velikosti planet v poměru ----------
export function nejteplejsi(znam) {
  const X = (mil) => -190 + mil * 8.8, planeta = (mil, r, k, n, t, b) => `<image href="data/koule-${k}.webp" x="${f1(X(mil) - r)}" y="${230 - r}" width="${2 * r}" height="${2 * r}"/><rect x="${f1(X(mil) - 98)}" y="374" width="196" height="76" rx="14" fill="${znam && k === 'venuse' ? '#ffd23f' : '#fff'}"/>${text(X(mil), 428, znam ? `${t}\u00a0°C` : '?', b, 'middle', vel(42, TUK))}${text(X(mil), 492, n, '#fff', 'middle', vel(32, TUK))}`;
  return svg(1320, 510, znam ? 'Merkur 430 stupňů, Venuše 460 stupňů, Země 15 stupňů' : 'Slunce, Merkur, Venuše a Země, u každé planety otazník', orez('ven-o', 1320, 510, `<rect width="1320" height="510" fill="${TMA}"/>${hvezdy(1320, 510, 90, [[190, 366, 450, 510], [600, 366, 900, 510], [990, 366, 1320, 510]])}${kruh(-190, 230, 300, '#ffc93c', '#fff1b8', 10)}
    ${planeta(58, 50, 'merkur', 'Merkur', TEPLOTA.merkur, INK)}${planeta(108, 123, 'venuse', 'Venuše', TEPLOTA.venuse, INK)}${planeta(150, 130, 'zeme', 'Země', TEPLOTA.zeme, INK)}`));
}

// ---------- 3 sestup ovzduším ----------
const Y0 = 800, YK = (h) => Y0 - (h / 80) * 640;
export function sestup(h) {
  const y = YK(h), padak = h > 50, x = 640, sonda = `${kruh(0, -34, 31, '#dfe6ee', INK, 5)}${cara('M-30 -36H30', '#97a3af', 5)}${tvar('M-22 -8L-30 0H30L22 -8Z', '#97a3af', INK, 4)}`;
  return svg(1120, 905, `Sonda ${Math.round(h)} km nad povrchem Venuše`, orez('ov-o', 1120, 905, `<defs><linearGradient id="ov-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a30"/><stop offset=".18" stop-color="#4a4553"/><stop offset=".28" stop-color="#e6cf94"/><stop offset=".48" stop-color="#e2b25c"/><stop offset=".7" stop-color="#cf7a2e"/><stop offset="1" stop-color="#a5491d"/></linearGradient></defs><rect width="1120" height="905" fill="url(#ov-g)"/>
    <rect y="${f1(YK(MRAKY[1]))}" width="1120" height="${f1(YK(MRAKY[0]) - YK(MRAKY[1]))}" fill="#f4e6bd" opacity=".45"/>${[[250, 66, 1.1], [470, 53, 1.4], [820, 65, 1.3], [1000, 54, 1.5], [90 + 180, 52, 0.8]].map(([a, v, k]) => mrak(a, YK(v), k, '#fbf1d2', 'none')).join('')}
    ${tvar(`M0 ${Y0}Q160 ${Y0 - 22} 330 ${Y0}T700 ${Y0 - 4}T1120 ${Y0 - 14}V905H0Z`, SKALA, INK, 5)}${[[250, 850, 70], [470, 872, 110], [830, 852, 90], [1010, 880, 76]].map(([a, b, s]) => tvar(`M${a - s} ${b}L${a - s * 0.6} ${b - 20}H${a + s * 0.5}L${a + s} ${b}Z`, '#a3602f', INK, 4)).join('')}
    ${rada(5, (i) => `${((b) => `${cara(`M150 ${f1(YK(i * 20) + (i ? 0 : 26))}h34`, b, 5)}${text(136, YK(i * 20) + (i ? 11 : 37), `${i * 20}\u00a0km`, b, 'end', vel(32, TUK))}`)(i % 4 ? INK : '#fff')}`)}
    ${text(1012, YK(54) + 14, 'mraky', INK, 'middle', vel(34, TUK))}
    <g transform="translate(${x} ${f1(y)})">${padak ? `${cara('M-26 -56L-74 -128M26 -56L74 -128M-8 -64L-24 -140M8 -64L24 -140', '#fff', 3)}${tvar('M-84 -126Q0 -236 84 -126Q56 -146 28 -126Q0 -146 -28 -126Q-56 -146 -84 -126Z', '#e8402a', '#fff', 4)}` : tvar('M-46 -72H46L34 -62H-34Z', '#dfe6ee', INK, 4)}${sonda}</g>`));
}

// ---------- 4 skleníkový efekt ----------
const vlna = (x, y, dolu) => `<g transform="translate(${f1(x)} ${f1(y)})${dolu ? ' rotate(180)' : ''}">${cara('M0 34q13 -9 0 -17t0 -17t0 -17', RUDA, 7)}${hrot(0, -34, -90, RUDA, 1.1)}</g>`;
export function sklenik(t, krok) {
  const Z = 640, panel = (x0, id, nazev, pozadi, zem, k) => {
    const n = 9, unika = id === 'zeme' ? [0, 3, 6] : [4], strop = id === 'zeme' ? 250 : 330;
    const teplo = krok < 2 ? '' : rada(n, (i) => {
      const f = (t / 5 + (i * 5) / n) % 1, x = 60 + (i * 430) / (n - 1), pust = krok < 3 || unika.includes(i), y = pust ? Z - 40 - f * (Z + 20) : f < 0.5 ? Z - 40 - 2 * f * (Z - 40 - strop - (i % 3) * 40) : strop + (i % 3) * 40 + (2 * f - 1) * (Z - 40 - strop - (i % 3) * 40);
      return vlna(x0 + x, y, !pust && f >= 0.5);
    });
    const svetlo = krok < 1 ? '' : [0, 1, 2, 3].map((i) => { const x = x0 + 90 + i * 118, odraz = id === 'zeme' ? i === 1 : i !== 2, y = id === 'zeme' ? 330 : 212; return odraz ? `${cara(`M${x - 60} 20L${x} ${y}`, '#ffd23f', 8)}${sipka(x, y, x + 52, 34, '#ffd23f', 8, 1.4)}` : sipka(x - 60, 20, x + 78, Z - 8, '#ffd23f', 8, 1.4); }).join('');
    return `<g><clipPath id="sk-${id}"><rect x="${x0}" width="550" height="905"/></clipPath><g clip-path="url(#sk-${id})">${pozadi}<rect x="${x0}" y="${Z}" width="550" height="${905 - Z}" fill="${zem}"/>${svetlo}${teplo}
      <rect x="${x0 + 20}" y="${Z + 22}" width="510" height="${905 - Z - 40}" rx="14" fill="#fff"/>${text(x0 + 275, Z + 70, nazev, INK, 'middle', vel(38, TUK))}${text(x0 + 44, Z + 134, 'bez skleníku', INK, 'start', vel(33))}${text(x0 + 506, Z + 134, krok > 2 ? `${cislo(BEZ[k], 0)}\u00a0°C` : '?', '#1b5fa8', 'end', vel(40, TUK))}${text(x0 + 44, Z + 200, 'doopravdy', INK, 'start', vel(33))}${text(x0 + 506, Z + 200, krok > 3 ? `${TEPLOTA[k]}\u00a0°C` : '?', '#b3261e', 'end', vel(40, TUK))}</g></g>`;
  };
  const nebeZ = `<rect width="550" height="905" fill="${TMA}"/><rect y="190" width="550" height="460" fill="#5b96d6"/><rect y="150" width="550" height="60" fill="#5b96d6" opacity=".45"/>${mrak(206, 336, 1.1)}`;
  const nebeV = `<rect x="570" width="550" height="905" fill="${TMA}"/><rect x="570" y="190" width="550" height="460" fill="#d8923c"/>${rada(5, (i) => mrak(620 + i * 116, 226 + (i % 2) * 12, 1.15, '#f6e8c0', 'none'))}`;
  return svg(1120, 905, 'Skleníkový efekt na Zemi a na Venuši', `<defs><clipPath id="sk-o"><rect width="1120" height="905" rx="14"/></clipPath></defs><g clip-path="url(#sk-o)">${panel(0, 'zeme', 'Země', nebeZ, '#3f7d3a', 'zeme')}${panel(570, 'venuse', 'Venuše', nebeV, SKALA, 'venuse')}<rect x="550" width="20" height="905" fill="#fff"/></g>`);
}

// ---------- 5 tlak: kolik desetitunových náklaďáků by tlačilo stejně ----------
const auto = (b, k) => `<rect x="2" y="6" width="43" height="27" rx="3" fill="${b}"/>${tvar('M48 13H59L67 23V33H48Z', k)}${kruh(14, 36, 6, INK)}${kruh(34, 36, 6, INK)}${kruh(57, 36, 6, INK)}`;
export const vaha = (t) => (t < 1 ? `${cislo(t * 1000, 0)}\u00a0kg` : `${cislo(t, t < 10 ? 1 : 0)}\u00a0t`), nakladaku = (n) => `${n}\u00a0náklaďák${n === 1 ? '' : n > 1 && n < 5 ? 'y' : 'ů'}`;
export function nakladaky(plocha) {
  const V = tun(sila(TLAK.venuse, plocha)) / AUTO, Z = tun(sila(TLAK.zeme, plocha)) / AUTO, rad_ = (x0, y0, n, i) => { const x = x0 + (i % 10) * 80, y = y0 - Math.floor(i / 10) * 62, d = Math.max(0, Math.min(1, n - i)); return `<g transform="translate(${x} ${y})"><g opacity=".16">${auto(INK, INK)}</g>${d ? `<svg x="0" y="0" width="${f1(70 * d)}" height="46" viewBox="0 0 ${f1(70 * d)} 46">${auto('#c8502c', '#8a3218')}</svg>` : ''}</g>`; };
  return svg(1120, 905, `Na Zemi tlačí vzduch jako ${cislo(Z, 2)} náklaďáku, na Venuši jako ${cislo(V, 1)} náklaďáku`, `<rect width="1120" height="905" rx="14" fill="#f1ece6"/><rect x="24" y="24" width="222" height="857" rx="12" fill="#fff"/><rect x="266" y="24" width="830" height="857" rx="12" fill="#fff"/>
    ${text(135, 80, 'Země', ZEME, 'middle', vel(38, TUK))}${text(681, 80, 'Venuše', '#8a4a22', 'middle', vel(38, TUK))}${rad_(100, 726, Z, 0)}${rada(92, (i) => rad_(286, 726, V, i))}
    ${cara('M44 782H226M286 782H1076', INK, 7)}${text(135, 846, vaha(tun(sila(TLAK.zeme, plocha))), INK, 'middle', vel(40, TUK))}${text(681, 846, `${vaha(tun(sila(TLAK.venuse, plocha)))} ≐ ${nakladaku(Math.round(V))}`, INK, 'middle', vel(38, TUK))}`);
}

// ---------- 10 kdy ji uvidíš ----------
const Q = 385, SX = 430, SY = 452, papir = ([x, y]) => [SX + x * Q, SY - y * Q], cesta = (b) => b.map((q, i) => `${i ? 'L' : 'M'}${papir(q).map(f1).join(' ')}`).join('');
let podklad = '';
// jméno stojí šikmo dovnitř dráhy, vždycky na opačné straně než spojnice obou planet
const jmeno = (P, D, t, w, barva) => {
  const l = Math.hypot(SX - P[0], SY - P[1]), i = [(SX - P[0]) / l, (SY - P[1]) / l], h = 17, z = i[0] * (D[1] - P[1]) - i[1] * (D[0] - P[0]) > 0 ? -1 : 1, a = Math.abs(i[0]), b = Math.abs(i[1]), d = Math.max(16 + w * a + h * b, 12 + w * b + h * a);
  return text(P[0] + d * (i[0] - z * i[1]), P[1] + d * (i[1] + z * i[0]) + 11, t, barva, 'middle', vel(34, 'class="obrys" font-weight="700"'));
};
export function obloha(cas) {
  podklad ||= `${cara(cesta(draha('zeme', cas)), ZEME, 5, 'opacity=".5"')}${cara(cesta(draha('venuse', cas)), '#b08a45', 5, 'opacity=".7"')}`;
  const { odSlunce, osvetleno: k, vzdalenost } = naObloze(cas), n = nazevNaObloze(odSlunce), rano = odSlunce < 0, [zx, zy] = papir(poloha('zeme', cas)), [vx, vy] = papir(poloha('venuse', cas)), r = 92 * (40 / vzdalenost), w = r * Math.abs(1 - 2 * k), DX = 978, DY = 690;
  // osvětlená část: půlkruh na straně Slunce a k němu nebo z něj půlelipsa
  const s = rano ? -1 : 1, svit = `M0 ${f1(-r)}A${f1(r)} ${f1(r)} 0 0 ${s > 0 ? 1 : 0} 0 ${f1(r)}A${f1(w)} ${f1(r)} 0 0 ${(k > 0.5) === s > 0 ? 1 : 0} 0 ${f1(-r)}Z`;
  return svg(1120, 905, `${n || 'Venuše není vidět'}, vzdálenost ${Math.round(vzdalenost)} milionů kilometrů`, `${podklad}${cara(`M${f1(zx)} ${f1(zy)}L${f1(vx)} ${f1(vy)}`, INK, 4, 'stroke-dasharray="3 14"')}${kruh(SX, SY, 38, '#ffc93c', '#d98200', 5)}${kruh(zx, zy, 24, ZEME, '#fff', 5)}${kruh(vx, vy, 23, VEN, '#8a6a2f', 5)}
    ${jmeno([zx, zy], [vx, vy], 'Země', 44, ZEME)}${jmeno([vx, vy], [zx, zy], 'Venuše', 60, '#7a5a22')}
    <g transform="translate(846 24)">${orez('ob-n', 264, 330, `<rect width="264" height="330" fill="${n ? '#27406e' : '#7fb0e6'}"/>${n ? `<circle cx="132" cy="262" r="150" fill="#f0a35c" opacity=".45"/>` : kruh(132, 96, 34, '#ffd23f', '#fff1b8', 5)}${tvar('M0 262H36V214H64V236H92V192H100V178H108V192H116V244H150V222L176 200L202 222V252H264V330H0Z', '#101a30')}
      ${n ? `<g class="hvezda" transform="translate(${rano ? 84 : 186} ${f1(215 - Math.abs(odSlunce) * 2.7)})">${tvar('M0 -34L6 -6L34 0L6 6L0 34L-6 6L-34 0L-6 -6Z', '#fff')}${kruh(0, 0, 11, '#fff')}</g>` : ''}${text(132, 306, n ? (rano ? 'ráno, východ' : 'večer, západ') : 'schovaná', '#fff', 'middle', vel(32, TUK))}`)}</g>
    ${kruh(DX, DY, 122, TMA, INK, 8)}<g transform="translate(${DX} ${DY})">${kruh(0, 0, r, '#4a4231')}${tvar(svit, '#f6e8c0')}</g>${text(DX, DY + 172, 'v\u00a0dalekohledu', INK, 'middle', vel(32, TUK))}`);
}

// ---------- 11 sondy ----------
const nebe = '<rect width="420" height="280" fill="#d98a3a"/><rect width="420" height="90" fill="#e6b45e"/>', zem = (y = 214) => tvar(`M0 ${y}Q110 ${y - 12} 210 ${y}T420 ${y - 6}V280H0Z`, SKALA, INK, 4);
export const SONDY = {
  venera7: svg(420, 280, 'Kulatá sonda Veněra 7 leží na povrchu Venuše a vysílá', `${nebe}${zem()}${tvar('M34 236L52 222H96L118 236Z', '#a3602f', INK, 3)}${tvar('M300 262L322 244H380L398 262Z', '#a3602f', INK, 3)}<g transform="translate(210 168) rotate(14)">${kruh(0, 0, 58, '#dfe6ee', INK, 5)}${cara('M-57 8H57', '#97a3af', 6)}${tvar('M-34 -46Q0 -70 34 -46L26 -38H-26Z', '#c9973f', INK, 4)}${cara('M0 -60V-84', INK, 6)}</g>${rada(3, (i) => cara(`M${262 + i * 22} ${88 - i * 13}q${12 + i * 5} ${14 + i * 5} ${6 + i * 4} ${36 + i * 13}`, '#fff', 6))}`),
  venera13: svg(420, 280, 'Sonda Veněra 13 s kamerou stojí na povrchu Venuše', `${nebe}${zem(206)}${rada(5, (i) => tvar(`M${[10, 82, 252, 330, 130][i]} ${[240, 262, 250, 268, 246][i]}l14 -11h${[44, 58, 50, 60, 40][i]}l16 11z`, '#a3602f', INK, 3))}<g transform="translate(204 128)">${cara('M-34 40L-52 78M34 40L52 78M0 44V80', INK, 8)}<ellipse cy="82" rx="74" ry="13" fill="#97a3af" stroke="${INK}" stroke-width="5"/>${kruh(0, 6, 46, '#dfe6ee', INK, 5)}${cara('M-46 8H46', '#97a3af', 5)}<rect x="-15" y="-6" width="30" height="24" rx="5" fill="#22344f"/>${kruh(0, 6, 8, '#8fc6f2', '#fff', 3)}${tvar('M-62 -54H62L46 -42H-46Z', '#c9973f', INK, 4)}<rect x="-13" y="-88" width="26" height="36" fill="#dfe6ee" stroke="${INK}" stroke-width="4"/></g><g transform="translate(330 60) rotate(6)"><rect x="-52" y="-38" width="104" height="76" fill="#fff" stroke="${INK}" stroke-width="3"/><rect x="-44" y="-30" width="88" height="60" fill="#dd9a45"/>${tvar('M-44 4Q0 -6 44 6V30H-44Z', '#8a4a22')}${tvar('M-30 20l8 -8h20l10 8zM6 24l7 -7h22l7 7z', '#b87236')}</g>`),
  magellan: svg(420, 280, 'Sonda Magellan prosvěcuje mraky radarem', orez('so-m', 420, 280, `<rect width="420" height="280" fill="${TMA}"/>${hvezdy(420, 130, 24)}<circle cx="210" cy="620" r="430" fill="#efdcae"/><circle cx="210" cy="620" r="392" fill="${SKALA}"/>${tvar('M168 88L104 236L214 229Z', '#7fd0ff')}${text(286, 176, 'radar', '#7fd0ff', 'start', TUK)}${cara('M280 168L196 168', '#7fd0ff', 4)}<g transform="translate(182 62) rotate(18)"><rect x="-24" y="-20" width="48" height="36" rx="4" fill="#e9eef4" stroke="${INK}" stroke-width="4"/>${tvar('M-46 16H46Q34 38 0 40Q-34 38 -46 16Z', '#fff', INK, 4)}<rect x="-104" y="-14" width="74" height="24" fill="#2c5fa3" stroke="#dbe7f5" stroke-width="3"/><rect x="30" y="-14" width="74" height="24" fill="#2c5fa3" stroke="#dbe7f5" stroke-width="3"/></g>`, 0)),
};

// ---------- 12 co nevíme ----------
const otaznik = (x, y, v = 90) => text(x, y, '?', '#fff', 'middle', `style="font-size:${v}px;font-weight:700" paint-order="stroke" stroke="${INK}" stroke-width="14" stroke-linejoin="round"`);
export const NEVIME = {
  jadro: svg(420, 280, 'Řez Venuší, v jádru otazník', `<rect width="420" height="280" fill="#f1ece6"/>${kruh(210, 140, 128, SKALA, INK, 5)}${kruh(210, 140, 122, '#c8502c')}<circle cx="210" cy="140" r="67" fill="#f0b429" stroke="${INK}" stroke-width="5" stroke-dasharray="9 8"/>${otaznik(210, 172)}`),
  ocean: svg(420, 280, 'Moře na mladé Venuši, nad ním otazník', orez('ne-o', 420, 280, `<rect width="420" height="280" fill="#9cc9ee"/>${mrak(96, 74, 0.9)}${mrak(330, 60, 0.7)}${tvar('M196 176L292 100L330 134L420 84V200H196Z', '#a3602f', INK, 4)}<rect y="170" width="420" height="110" fill="#2f7fc4"/>${rada(3, (i) => cara(`M${10 + i * 34} ${198 + i * 28}q24 -14 48 0t48 0t48 0t48 0t48 0`, '#bfe0f7', 5))}${otaznik(214, 112)}`, 0)),
  pozpatku: svg(420, 280, 'Země se otáčí jedním směrem, Venuše opačným', `<rect width="420" height="280" fill="${TMA}"/>${hvezdy(420, 40, 14)}${[[112, 'zeme', 'Země', 1], [308, 'venuse', 'Venuše', -1]].map(([x, k, n, s]) => `<image href="data/koule-${k}.webp" x="${x - 70}" y="58" width="140" height="140"/>${cara(`M${x - s * 84} 118Q${x} 176 ${x + s * 74} 130`, '#ffd23f', 8)}${hrot(x + s * 88, 114, s > 0 ? -48 : -132, '#ffd23f', 1.6)}${text(x, 252, n, '#fff', 'middle', vel(30, TUK))}`).join('')}${otaznik(308, 156, 74)}`),
};
