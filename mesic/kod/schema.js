import { svg, cara, tvar, kruh, text, sipka, hrot, rada, f1, INK, mrak, kosmonaut } from '../../spolecne/kod/kresby.js';
import { cislo, zemiMezi, uhelPo, smerZeme, smerMesice, MESIC, vyskok, vyskaV, dobaLetu, tiha, hladina, MESICNI_DEN, G } from './vypocet.js';

const TMA = '#0b1222', ZEME = '#1d5fae', SED = '#b9b4aa', TUK = 'font-weight="700"', RAD = Math.PI / 180, NB = '\u00a0', ZLUTA = '#ffd23f';
const vel = (n, dal = '') => `style="font-size:${n}px" ${dal}`, hvezdy = (w, h, n = 40, mimo = []) => rada(n, (i) => { const x = (i * i * 53 + i * 197 + 31) % w, y = (i * i * 29 + i * 113 + 17) % h; return mimo.some(([a, b, c, d]) => x > a && x < c && y > b && y < d) ? '' : kruh(x, y, 1.5 + (i % 3) * 0.7, '#c8d4e4'); });
const orez = (id, w, h, o, r = 14) => `<defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${o}</g>`;
const obrazek = (k) => (x, y, r) => `<image href="data/koule-${k}.webp" x="${f1(x - r)}" y="${f1(y - r)}" width="${f1(2 * r)}" height="${f1(2 * r)}"/>`, zemekoule = obrazek('zeme'), luna = obrazek('mesic'), rub = obrazek('odvracena');
const pozadi = (b) => `<rect width="420" height="280" fill="${b}"/>`;
// půlka koule odvrácená od Slunce, uhel = kam svítí světlo (0 = Slunce vpravo), v obrázcích shora
const stin = (x, y, r, uhel, sila = 0.72) => `<path transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(-uhel)})" d="M0 ${f1(-r)}A${f1(r)} ${f1(r)} 0 0 0 0 ${f1(r)}Z" fill="#050b18" opacity="${sila}"/>`;

// ---------- 1 kolik Zemí se vejde mezi Zemi a Měsíc: velikosti i vzdálenost ve správném poměru ----------
const O = { x: 62, y: 214, k: 1196 / 384400 };
export function mezera(znam) {
  const rz = (12756 / 2) * O.k, rm = (3475 / 2) * O.k, X = O.x + 384400 * O.k, n = Math.floor(zemiMezi - 0.5 - rm / (2 * rz));
  return svg(1320, 510, znam ? 'Mezi Zemí a Měsícem je řada asi třiceti Zemí' : 'Země a Měsíc ve správném poměru velikosti i vzdálenosti', orez('me-o', 1320, 510, `<rect width="1320" height="510" fill="${TMA}"/>${hvezdy(1320, 510, 80, [[0, 110, 1320, 460]])}${zemekoule(O.x, O.y, rz)}${luna(X, O.y, rm)}${znam ? rada(n, (i) => `<g opacity=".62">${zemekoule(O.x + (i + 1) * 2 * rz, O.y, rz)}</g>`) : cara(`M${O.x + 40} ${O.y}H${X - 24}`, '#7d8ba1', 4, 'stroke-dasharray="3 14"')}
    ${text(30, 150, 'Země', '#fff', 'start', vel(38, TUK))}${text(1296, 150, 'Měsíc', '#fff', 'end', vel(38, TUK))}${cara(`M${O.x} 300V340M${O.x} 320H${f1(X)}M${f1(X)} 300V340`, '#fff', 4)}<rect x="470" y="288" width="380" height="64" fill="${TMA}"/>${text(660, 336, znam ? `384${NB}400${NB}km` : '?', '#fff', 'middle', vel(46, TUK))}${text(660, 432, znam ? 'asi 30 Zemí vedle sebe' : 'Kolik Zemí by se sem vešlo?', ZLUTA, 'middle', vel(46, TUK))}`));
}

// ---------- 3 fáze: pohled shora, Slunce svítí zprava ----------
const F = { x: 360, y: 246, r: 176 };
export const naKruhu = (uhel) => [F.x + F.r * Math.cos(uhel * RAD), F.y - F.r * Math.sin(uhel * RAD)];
export function shora(uhel) {
  const [x, y] = naKruhu(uhel);
  return svg(780, 492, `Pohled shora: Měsíc je ${Math.round(uhel)} stupňů od směru ke Slunci`, orez('fa-o', 780, 492, `<rect width="780" height="492" fill="${TMA}"/>${rada(5, (i) => sipka(772, 54 + i * 96, 668, 54 + i * 96, ZLUTA, 8, 1.5))}<circle cx="${F.x}" cy="${F.y}" r="${F.r}" fill="none" stroke="#5f7291" stroke-width="4" stroke-dasharray="12 12"/>${cara(`M${F.x} ${F.y}L${f1(x)} ${f1(y)}`, '#fff', 4, 'stroke-dasharray="3 14"')}
    ${kruh(F.x, F.y, 48, '#3f86d8', '#fff', 4)}${stin(F.x, F.y, 48, 0)}${kruh(x, y, 32, '#e9e5da', '#fff', 4)}${stin(x, y, 32, 0)}${text(F.x, y > F.y + 40 && Math.abs(x - F.x) < 90 ? F.y - 66 : F.y + 96, 'Země', '#fff', 'middle', vel(42, 'class="obrys-tma" font-weight="700"'))}${text(28, 56, 'pohled shora', '#c9d6e8', 'start', vel(36, TUK))}`));
}

// ---------- 4 pořád stejná strana ----------
const S = { x: 372, y: 462, r: 268 };
// natočení Měsíce proti směru k Zemi: 0 = vidíme obvyklou stranu, 180 = odvrácenou
export const strana = (den, otaci) => (otaci ? 0 : ((-(den / MESIC.obeh) * 360) % 360 + 360) % 360);
export function obehStrana(den, otaci) {
  const u = (den / MESIC.obeh) * 360, x = S.x + S.r * Math.cos(u * RAD), y = S.y - S.r * Math.sin(u * RAD), smer = otaci ? u + 180 : 180, vx = Math.cos(smer * RAD), vy = -Math.sin(smer * RAD), s = strana(den, otaci), snimek = Math.round(((360 - s) % 360) / 15) % 24;
  return svg(1120, 905, otaci ? 'Měsíc oběhne Zemi a zároveň se jednou otočí, vlaječka míří pořád na Zemi' : 'Kdyby se Měsíc neotáčel, vlaječka by mířila pořád stejným směrem a ze Země bychom viděli i druhou stranu', orez('st-o', 1120, 905, `<rect width="1120" height="905" fill="${TMA}"/>${hvezdy(1120, 905, 50, [[740, 180, 1120, 740]])}<circle cx="${S.x}" cy="${S.y}" r="${S.r}" fill="none" stroke="#5f7291" stroke-width="4" stroke-dasharray="14 12"/>${cara(`M${S.x} ${S.y}L${f1(x)} ${f1(y)}`, '#7d8ba1', 4, 'stroke-dasharray="3 14"')}${kruh(S.x, S.y, 74, '#3f86d8', '#fff', 5)}${text(S.x, S.y + 13, 'Země', '#fff', 'middle', vel(38, TUK))}
    ${cara(`M${f1(x + 50 * vx)} ${f1(y + 50 * vy)}L${f1(x + 104 * vx)} ${f1(y + 104 * vy)}`, '#fff', 7)}<path d="M0 0L-34 0L-34 -30L0 -22Z" fill="#ff4a36" stroke="#fff" stroke-width="3" transform="translate(${f1(x + 104 * vx)} ${f1(y + 104 * vy)}) rotate(${f1(-smer)})"/>${kruh(x, y, 52, SED, '#fff', 5)}<path d="M0 -50A50 50 0 0 1 0 50Z" fill="#8e8980" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(-smer)})"/>
    ${text(928, 226, 'ze Země vidíš', '#fff', 'middle', vel(38, TUK))}<svg x="778" y="256" width="300" height="300" viewBox="${snimek * 170} 0 170 170"><image href="data/otocka.webp" width="4080" height="170"/></svg>${text(928, 616, otaci ? 'pořád totéž' : Math.min(s, 360 - s) > 90 ? 'odvrácenou stranu' : 'pokaždé jinak', ZLUTA, 'middle', vel(38, TUK))}${text(28, 60, 'pohled shora', '#c9d6e8', 'start', vel(34, TUK))}`));
}

// ---------- 5 proč je mezi úplňky víc než jeden oběh ----------
const B = { x: 560, y: 1010, r: 610, m: 176, od: 104 }; // začíná se vpravo, Země jde po dráze doleva
export const mistoZeme = (den) => { const u = (B.od - 29 + smerZeme(den)) * RAD; return [B.x + B.r * Math.cos(u), B.y - B.r * Math.sin(u), (B.od - 29 + smerZeme(den))]; };
export function dvaMesice(den) {
  const [zx, zy, uz] = mistoZeme(den), um = B.od - 29 + smerMesice(den), mx = zx + B.m * Math.cos(um * RAD), my = zy - B.m * Math.sin(um * RAD), [ax, ay, ua] = mistoZeme(0), sx = ax + B.m * Math.cos(ua * RAD), sy = ay - B.m * Math.sin(ua * RAD);
  const kSlunci = (x, y) => (Math.atan2(y - B.y, B.x - x) * 180) / Math.PI, obeh = Math.abs(den - MESIC.obeh) < 0.35, uplnek = Math.abs(den - MESIC.faze) < 0.35, dal = 520;
  const oblouk = rada(41, (i) => { const u = (40 + i * 2.6) * RAD; return `${i ? 'L' : 'M'}${f1(B.x + B.r * Math.cos(u))} ${f1(B.y - B.r * Math.sin(u))}`; });
  const hvezda = (x, y, op) => cara(`M${f1(x)} ${f1(y)}l${f1(dal * Math.cos(ua * RAD))} ${f1(-dal * Math.sin(ua * RAD))}`, '#8fd0ff', 5, `stroke-dasharray="16 14" opacity="${op}"`);
  return svg(1120, 905, `Den ${cislo(den, 1)}`, orez('dv-o', 1120, 905, `<rect width="1120" height="905" fill="${TMA}"/>${hvezdy(1120, 905, 40)}${kruh(B.x, B.y, 220, '#ffc93c', '#fff1b8', 10)}${text(B.x, 872, 'Slunce', INK, 'middle', vel(40, TUK))}${cara(oblouk, '#5f7291', 4)}
    ${den > 3 ? `${hvezda(ax, ay, 0.45)}<g opacity=".45">${kruh(ax, ay, 40, '#3f86d8', '#fff', 4)}${kruh(sx, sy, 24, '#e9e5da', '#fff', 4)}</g>` : ''}${hvezda(zx, zy, 1)}
    <circle cx="${f1(zx)}" cy="${f1(zy)}" r="${B.m}" fill="none" stroke="#5f7291" stroke-width="4" stroke-dasharray="12 12"/>${cara(`M${f1(zx)} ${f1(zy)}L${f1(B.x + (zx - B.x) * 0.38)} ${f1(B.y + (zy - B.y) * 0.38)}`, ZLUTA, 5, 'stroke-dasharray="16 14"')}${cara(`M${f1(zx)} ${f1(zy)}L${f1(mx)} ${f1(my)}`, '#fff', 5)}
    ${kruh(zx, zy, 44, '#3f86d8', '#fff', 5)}${stin(zx, zy, 44, kSlunci(zx, zy))}${kruh(mx, my, 28, '#e9e5da', '#fff', 5)}${stin(mx, my, 28, kSlunci(mx, my))}
    <rect x="24" y="24" width="${den < 0.35 ? 200 : 306}" height="76" rx="14" fill="${obeh || uplnek || den < 0.35 ? ZLUTA : '#22344f'}"/>${text(44, 77, den < 0.35 ? 'úplněk' : obeh ? 'jeden oběh' : uplnek ? 'zase úplněk' : 'Měsíc obíhá', obeh || uplnek || den < 0.35 ? INK : '#fff', 'start', vel(42, TUK))}${text(1096, 56, 'ke stejné', '#8fd0ff', 'end', vel(36, 'class="obrys-tma" font-weight="700"'))}${text(1096, 98, 'hvězdě', '#8fd0ff', 'end', vel(36, 'class="obrys-tma" font-weight="700"'))}`));
}

// ---------- 8 jak nejspíš vznikl (čas 0 až 100, jen příběh, ne výpočet) ----------
const skok01 = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a)));
export const FAZE_VZNIKU = [[0, 'mladá Země a těleso velké jako Mars'], [28, 'srážka'], [48, 'trosky krouží kolem Země'], [80, 'trosky se slepily v\u00a0Měsíc']];
export const popisVzniku = (t) => FAZE_VZNIKU.findLast(([a]) => t >= a)[1];
const TROSEK = 110;
export function vznik(t) {
  const X = 470, Y = 452, letu = skok01(t, 0, 28), zablesk = Math.max(0, 1 - Math.abs(t - 32) / 9), ven = skok01(t, 28, 48), slep = skok01(t, 52, 82), mu = 0.55 + t * 0.045, mx = X + 330 * Math.cos(mu), my = Y - 330 * Math.sin(mu) * 0.62;
  const trosky = t < 28 ? '' : rada(TROSEK, (i) => { const a = i * 2.39996 + t * (0.05 + 0.02 * ((i * 7) % 5)), r = (150 + ((i * 53) % 230)) * ven + 120 * (1 - ven), k = Math.max(0, Math.min(1, slep * 1.6 - ((i * 31) % 60) / 100)), x = X + r * Math.cos(a), y = Y - r * Math.sin(a) * 0.62; return k >= 1 ? '' : kruh(x + (mx - x) * k, y + (my - y) * k, 4 + (i % 4) * 2.2, i % 3 ? '#ff9a4d' : '#c9824e'); });
  const rozzhavena = Math.max(0, Math.min(1, t < 26 ? 0 : 1 - skok01(t, 70, 100) * 0.75));
  return svg(1120, 905, `Vznik Měsíce: ${popisVzniku(t)}`, orez('vz-o', 1120, 905, `<rect width="1120" height="905" fill="${TMA}"/>${hvezdy(1120, 905, 50)}${kruh(X, Y, 148, '#7a4a34', '#3c241a', 5)}${rada(5, (i) => kruh(X + [-60, 40, 84, -20, -92][i], Y + [-40, -78, 34, 72, 40][i], [30, 24, 20, 34, 16][i], '#a9583a'))}<circle cx="${X}" cy="${Y}" r="148" fill="#ff7a2e" opacity="${f1(rozzhavena * 10) / 10}"/>${trosky}
    ${t < 30 ? `<g transform="translate(${f1(1010 - 418 * letu)} ${f1(70 + 268 * letu)})">${kruh(0, 0, 76, '#9a6a52', '#3c241a', 5)}${kruh(-22, -16, 18, '#7f5442')}${kruh(24, 22, 14, '#7f5442')}</g>` : ''}${zablesk > 0 ? `<g opacity="${f1(zablesk * 10) / 10}">${tvar(Array.from({ length: 24 }, (_, i) => { const r = i % 2 ? 90 : 210, a = i * 15 * RAD; return `${i ? 'L' : 'M'}${f1(X + 104 + r * Math.cos(a))} ${f1(Y - 96 + r * Math.sin(a))}`; }).join('') + 'Z', '#fff3c4')}</g>` : ''}
    ${slep > 0.1 ? kruh(mx, my, 40 * Math.sqrt(skok01(slep, 0.1, 1)), t > 92 ? SED : '#e08a52', '#fff', 4) : ''}${text(560, 866, popisVzniku(t), '#fff', 'middle', vel(40, 'class="obrys-tma" font-weight="700"'))}`));
}

// ---------- 9 výskok a tíha ----------
// t = čas od odrazu v sekundách, null = oba v nejvyšším bodě, −1 = stojí
export function skok(t, m) {
  const K = 1.6, Y = 760, clovek = (x, h, zeme) => (zeme ? `<g transform="translate(${x} ${f1(Y - h * K)}) scale(1.5)">${cara(`M-14 -58L-17 -8M14 -58L17 -8`, '#22344f', 20)}${cara('M-24 -4H-8M8 -4H24', INK, 12)}<rect x="-26" y="-126" width="52" height="74" rx="16" fill="#d8432b" stroke="${INK}" stroke-width="4"/>${(h > 3 ? ['M-24 -112L-50 -136L-58 -168', 'M24 -112L50 -136L58 -168'] : ['M-26 -112L-42 -84L-40 -56', 'M26 -112L42 -84L40 -56']).map((d) => cara(d, '#d8432b', 17)).join('')}${kruh(0, -152, 25, '#f0c39c', INK, 4)}${tvar('M-25 -156A25 25 0 0 1 25 -156Q0 -168 -25 -156Z', '#5a3a22', INK, 3)}</g>` : kosmonaut(x, Y - h * K, 1.5, h > 3 ? 1 : 0));
  const pul = (x, kde, nebe, zem, nazev, b) => {
    const h = t === null ? vyskok(kde) : t < 0 ? 0 : vyskaV(kde, t), nahore = t === null || t >= dobaLetu(kde) / 2, F = tiha(m, kde);
    return `<g transform="translate(${x} 0)"><rect width="548" height="${Y}" fill="${nebe}"/>${kde === 'mesic' ? hvezdy(548, 700, 34, [[0, 290, 150, 700], [380, 300, 548, 380]]) : mrak(420, 120, 1)}<rect y="${Y}" width="548" height="145" fill="${zem}"/>${rada(6, (i) => `${cara(`M96 ${f1(Y - i * 50 * K)}h${i ? 24 : 0}`, kde === 'mesic' ? '#fff' : INK, 4)}${i ? text(86, Y - i * 50 * K + 11, i * 50, kde === 'mesic' ? '#fff' : INK, 'end', vel(30, TUK)) : ''}`)}${cara(`M96 ${Y}V${f1(Y - 265 * K)}`, kde === 'mesic' ? '#fff' : INK, 4)}${text(96, Y - 272 * K, 'cm', kde === 'mesic' ? '#fff' : INK, 'middle', vel(30, TUK))}
      ${nahore ? `${cara(`M126 ${f1(Y - vyskok(kde) * K)}H520`, b, 6, 'stroke-dasharray="14 12"')}${text(520, Y - vyskok(kde) * K - 16, `${Math.round(vyskok(kde) / 10) * 10}${NB}cm`, b, 'end', vel(42, `class="${kde === 'mesic' ? 'obrys-tma' : 'obrys'}" font-weight="700"`))}` : ''}<ellipse cx="270" cy="${Y + 12}" rx="${f1(82 - h * 0.16)}" ry="11" fill="rgb(0 0 0 / .25)"/>${clovek(270, h, kde === 'zeme')}
      ${text(30, Y + 62, nazev, '#fff', 'start', vel(40, TUK))}${text(30, Y + 118, `F = ${cislo(F)}${NB}N`, '#fff', 'start', vel(40, TUK))}</g>`;
  };
  return svg(1120, 905, 'Stejný odraz na Zemi a na Měsíci', orez('sk-o', 1120, 905, pul(0, 'zeme', '#d9ebfa', '#3f7d3a', 'Země', '#b3261e') + pul(572, 'mesic', '#04060c', '#7d776d', 'Měsíc', ZLUTA) + '<rect x="548" width="24" height="905" fill="#fff"/>'));
}

// ---------- 10 příliv ----------
const P = { x: 330, y: 330, r: 168, vyd: 60 };
export function priliv(h) {
  const u = (h / MESICNI_DEN) * 360, a = P.r + 40, bod = [P.x + P.r * Math.cos(u * RAD), P.y - P.r * Math.sin(u * RAD)], kon = 236, Y = 740, X = (t) => 90 + (t / MESICNI_DEN) * 980, V = (t) => Y - hladina(t) * 74;
  const krivka = rada(101, (i) => { const t = (i / 100) * MESICNI_DEN; return `${i ? 'L' : 'M'}${f1(X(t))} ${f1(V(t))}`; }), voda = rada(73, (i) => { const q = i * 5 * RAD, r = a + (P.vyd * Math.cos(2 * q)) / 2; return `${i ? 'L' : 'M'}${f1(P.x + r * Math.cos(q))} ${f1(P.y - r * Math.sin(q))}`; });
  return svg(1120, 905, `Hladina u vlaječky ${hladina(h) > 0 ? 'je vysoko' : 'je nízko'}`, orez('pr-o', 1120, 905, `<rect width="1120" height="905" fill="#eef3f8"/><rect width="1120" height="600" fill="${TMA}"/>${hvezdy(1120, 590, 34, [[650, 240, 900, 345], [860, 400, 1060, 480]])}<path d="${voda}Z" fill="#4b9ade" stroke="#bfe0f7" stroke-width="4"/>${kruh(P.x, P.y, P.r, '#5b8f4a', INK, 5)}${text(P.x, P.y + 14, 'Země', '#fff', 'middle', vel(40, TUK))}
    ${cara(`M${f1(bod[0])} ${f1(bod[1])}L${f1(P.x + kon * Math.cos(u * RAD) * 1.12)} ${f1(P.y - kon * Math.sin(u * RAD) * 1.12)}`, '#fff', 7)}<path d="M0 0L-36 -4L-36 -36L0 -26Z" fill="#ff4a36" stroke="#fff" stroke-width="3" transform="translate(${f1(P.x + kon * 1.12 * Math.cos(u * RAD))} ${f1(P.y - kon * 1.12 * Math.sin(u * RAD))}) rotate(${f1(-u)})"/>${cara(`M${P.x - 92} ${P.y + 62}Q${P.x} ${P.y + 104} ${P.x + 86} ${P.y + 66}`, '#fff', 6)}${hrot(P.x + 98, P.y + 58, -34, '#fff', 1.4)}
    ${luna(960, P.y, 66)}${text(960, P.y + 116, 'Měsíc', '#fff', 'middle', vel(40, TUK))}${sipka(690, P.y, 860, P.y, '#ffd23f', 8, 1.5)}${text(772, P.y - 30, 'přitahuje', ZLUTA, 'middle', vel(34, TUK))}
    ${text(24, 640, 'hladina u vlaječky', INK, 'start', vel(34, TUK))}${cara(`M90 ${Y}H1070`, '#9fb2cc', 4)}${cara(krivka, '#2b78c2', 8)}${cara(`M${f1(X(h))} ${Y - 84}V${Y + 92}`, '#ff4a36', 5)}${kruh(X(h), V(h), 16, '#ff4a36', '#fff', 5)}${[0, 6, 12, 18, 24].map((t) => text(X(t), 876, `${t}${NB}h`, INK, 'middle', vel(34, TUK))).join('')}`));
}

// ---------- 11 bez vzduchu (fotky NASA, čísla snímků jsou ve zdroje.md) ----------
const foto = (k, popis, dal = '') => svg(420, 280, popis, `<image href="data/foto-${k}.webp" width="420" height="280"/>${dal}`);
export const POVRCH = {
  stopa: foto('stopa', 'Fotka otisku boty v měsíčním prachu, Apollo 11'),
  kratery: svg(420, 280, 'Povrch plný kráterů, letí na něj kámen', orez('po-k', 420, 280, `${pozadi('#04060c')}${hvezdy(420, 100, 16)}<rect y="120" width="420" height="160" fill="#a39d92"/>${[[80, 176, 56], [214, 156, 34], [322, 206, 76], [150, 246, 48], [396, 150, 26], [250, 262, 26]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.34}" fill="#c4beb2"/><ellipse cx="${x + 3}" cy="${y + 4}" rx="${r * 0.84}" ry="${r * 0.26}" fill="#6f6a61"/>`).join('')}${tvar('M262 34L280 26L298 36L296 54L276 60L260 50Z', '#8b9aa8', '#fff', 3)}${sipka(256, 58, 214, 104, '#ffd23f', 7, 1.4)}`, 0)),
  nebe: foto('nebe', 'Fotka astronauta z Apolla 17 na sluncem osvětleném povrchu pod černou oblohou'),
  teplota: svg(420, 280, 'Dva teploměry: 120 stupňů a minus 130 stupňů', `<rect width="210" height="280" fill="#fdf0d8"/><rect x="210" width="210" height="280" fill="#16294f"/>${[[38, 0.86, '#d8432b', INK, `120${NB}°C`, 've dne'], [246, 0.16, '#4f86d9', '#fff', `−130${NB}°C`, 'v\u00a0noci']].map(([x, k, b, c, t, n]) => `<rect x="${x - 17}" y="22" width="34" height="164" rx="17" fill="#fff" stroke="${INK}" stroke-width="5"/>${kruh(x, 194, 27, b, INK, 5)}<rect x="${x - 7}" y="${f1(180 - 140 * k)}" width="14" height="${f1(140 * k + 6)}" fill="${b}"/>${text(x + 26, 78, t, c, 'start', vel(32, TUK))}${text(x + 26, 120, n, c, 'start', vel(28, TUK))}`).join('')}`),
};

// ---------- 12 lety na Měsíc ----------
const mesicPovrch = (y = 214, b = '#a39d92') => `${tvar(`M-10 ${y}Q90 ${y - 12} 190 ${y}T430 ${y - 8}V290H-10Z`, b, INK, 4)}<ellipse cx="80" cy="${y + 34}" rx="34" ry="8" fill="#837d75"/><ellipse cx="350" cy="${y + 40}" rx="42" ry="10" fill="#837d75"/>`;
export const LETY = {
  luna3: svg(420, 280, 'Sonda fotí odvrácenou stranu Měsíce', orez('le-a', 420, 280, `${pozadi('#04060c')}${hvezdy(420, 280, 26, [[190, 20, 420, 280]])}${rub(300, 140, 104)}<g transform="translate(98 128) rotate(16)"><rect x="-26" y="-52" width="52" height="100" rx="14" fill="#dfe6ee" stroke="${INK}" stroke-width="5"/><rect x="-26" y="-20" width="52" height="34" fill="#2c5fa3"/>${kruh(0, -52, 17, '#22344f', '#fff', 4)}${cara('M-26 40L-54 74M26 40L54 74', '#fff', 5)}</g>`, 0)),
  apollo11: foto('apollo11', 'Fotka: Buzz Aldrin na Měsíci, Apollo 11'),
  apollo17: foto('apollo17', 'Fotka: Eugene Cernan řídí měsíční vozítko, Apollo 17'),
  change4: svg(420, 280, 'Vozítko sondy Čchang-e 4 na odvrácené straně, nahoře družice', orez('le-d', 420, 280, `${pozadi('#04060c')}${hvezdy(420, 170, 18)}${mesicPovrch(212, '#8e887e')}<g transform="translate(170 214)">${tvar('M-104 -60L-32 -78V-66L-104 -48ZM104 -60L32 -78V-66L104 -48Z', '#2c5fa3', '#fff', 3)}<rect x="-36" y="-70" width="72" height="44" fill="#c9973f" stroke="${INK}" stroke-width="4"/>${[-30, 0, 30].map((x) => kruh(x, -10, 14, '#3b4656', '#cfd6de', 5)).join('')}${cara('M0 -70V-104', '#fff', 5)}<rect x="-15" y="-116" width="30" height="14" fill="#fff"/></g><g transform="translate(352 54)">${tvar('M-30 -6Q0 26 30 -6Z', '#fff', INK, 3)}<rect x="-12" y="-22" width="24" height="16" fill="#c9973f"/></g>${rada(2, (i) => cara(`M${316 - i * 26} ${84 + i * 18}q-16 -2 -20 18`, '#7fd0ff', 5))}`, 0)),
  change6: svg(420, 280, 'Raketa se vzorky startuje z odvrácené strany Měsíce', orez('le-e', 420, 280, `${pozadi('#04060c')}${hvezdy(420, 180, 22)}${mesicPovrch(222, '#8e887e')}<g transform="translate(210 224)">${cara('M-44 -26L-70 0M44 -26L70 0', '#cfd6de', 6)}<rect x="-50" y="-52" width="100" height="28" fill="#c9973f" stroke="${INK}" stroke-width="4"/></g>${tvar('M196 128Q210 184 224 128Z', '#ff9d3c')}<g transform="translate(210 128)">${tvar('M-28 0V-46Q-24 -74 0 -84Q24 -74 28 -46V0Z', '#dfe6ee', INK, 5)}<rect x="-28" y="-28" width="56" height="12" fill="#d8432b"/></g>`, 0)),
  artemis2: svg(420, 280, 'Kosmická loď Orion letí kolem Měsíce, v dálce Země', orez('le-f', 420, 280, `${pozadi('#04060c')}${hvezdy(420, 280, 22, [[210, 60, 420, 280]])}${rub(330, 190, 112)}${zemekoule(206, 42, 22)}<g transform="translate(150 158) rotate(-14)"><rect x="-54" y="-26" width="62" height="52" fill="#cfd6de" stroke="${INK}" stroke-width="4"/>${tvar('M8 -36L54 -16V16L8 36Z', '#fff', INK, 4)}${tvar('M-40 -28L-62 -96L-44 -100L-22 -28ZM-40 28L-62 96L-44 100L-22 28Z', '#2c5fa3', '#fff', 3)}</g>`, 0)),
};

// ---------- 14 co nevíme ----------
const otaznik = (x, y, v = 90) => text(x, y, '?', '#fff', 'middle', `style="font-size:${v}px;font-weight:700" paint-order="stroke" stroke="${INK}" stroke-width="14" stroke-linejoin="round"`);
export const NEVIME = {
  strany: svg(420, 280, 'Přivrácená a odvrácená strana Měsíce vedle sebe', `${pozadi(TMA)}${luna(112, 124, 92)}${rub(308, 124, 92)}${text(112, 256, 'přivrácená', '#fff', 'middle', vel(30, TUK))}${text(308, 256, 'odvrácená', '#fff', 'middle', vel(30, TUK))}${otaznik(210, 150, 80)}`),
  led: svg(420, 280, 'Kráter u pólu, na jeho dně ve stínu led', orez('nv-l', 420, 280, `${pozadi('#04060c')}${hvezdy(420, 100, 14)}${tvar('M0 118L70 96L128 104Q170 218 222 222Q286 218 316 100L372 92L420 110V280H0Z', '#a39d92', INK, 5)}${tvar('M128 104Q170 218 222 222Q286 218 316 100Q300 112 222 114Q150 114 128 104Z', '#1a1d26')}${tvar('M176 204L196 190L214 206L232 192L254 206L262 214Q222 226 182 214Z', '#bfe6ff', '#fff', 3)}${sipka(22, 40, 104, 74, '#ffd23f', 8, 1.5)}${otaznik(222, 182, 74)}`, 0)),
  voda: svg(420, 280, 'Měsíc se vzdaluje od Země', orez('nv-v', 420, 280, `${pozadi(TMA)}${hvezdy(420, 280, 20)}${zemekoule(84, 140, 56)}${rada(3, (i) => `<g opacity="${[0.3, 0.55, 1][i]}">${luna(214 + i * 78, 140, 24)}</g>`)}${cara('M196 206H380', ZLUTA, 6)}${hrot(396, 206, 0, ZLUTA, 1.6)}${otaznik(330, 92, 74)}`, 0)),
};
