import { f1, rada, INK, JAD, SED, svg, cara, tvar, kruh, text, sipka, trojlist } from '../../spolecne/kod/kresby.js';
import { vez2d, VODA, BETON, KOV, PRIM, SEK } from '../../jaderna-elektrarna/kod/schema.js';
import { cislo, NB, LATKY, zbyde, HAVARIE, vykonPo, KONEC, DAVKA, OBETI } from './vypocet.js';

const JIL = '#c9a77c', SKALA = '#9aa3ad', TRAVA = '#a9c98f', ZEME = '#b98f63';
const rect = (x, y, w, h, b, r = 0, o = INK, s = 6) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${b}" stroke="${o}" stroke-width="${s}"/>`;
const ohen = (x, y, v = 1) => `<g transform="translate(${x} ${y}) scale(${v})">${tvar('M0 0C-44 -8 -46 -60 -14 -92C-12 -70 0 -66 4 -78C8 -104 -4 -122 -2 -140C40 -112 60 -40 34 -12Q22 0 0 0Z', '#e8662a', INK, 5)}${tvar('M2 -4C-20 -10 -20 -36 -4 -52C2 -38 14 -44 14 -58C32 -36 28 -8 2 -4Z', '#f6c945')}</g>`;
const clanek = (x, y, h, w = 26, b = JAD) => rect(x - w / 2, y, w, h, b, 5, INK, 4);
const dum = (x, y, v = 1, b = '#e9d2b8') => `<g transform="translate(${x} ${y}) scale(${v})">${rect(-34, -50, 68, 50, b, 0, INK, 5)}${tvar('M-44 -48L0 -88L44 -48Z', '#b5533c', INK, 5)}${rect(-9, -26, 18, 26, '#7a5a3c', 0, INK, 4)}</g>`;
const mrak = (x, y, v = 1, b = '#fff', o = '#8b97a3') => `<g transform="translate(${x} ${y}) scale(${v})">${tvar('M-70 30a34 34 0 0 1 4 -66a48 48 0 0 1 88 -10a40 40 0 0 1 48 44a30 30 0 0 1 -8 32z', b, o, 5)}</g>`;
const strom = (x, y, v = 1) => `<g transform="translate(${x} ${y}) scale(${v})">${rect(-6, -26, 12, 26, '#7a5a3c', 0, INK, 4)}${tvar('M-40 -22L0 -78L40 -22Z', '#4f8a57', INK, 5)}${tvar('M-32 -60L0 -112L32 -60Z', '#5a9a6e', INK, 5)}</g>`;
// kontejner na použité palivo: řez, uvnitř palivové články
const sud = (x, y, v, rez = true, viko = 0) => `<g transform="translate(${x} ${y}) scale(${v})">${rect(-66, -210, 132, 210, KOV, 12)}${rada(8, (i) => cara(`M-66 ${-180 + i * 20}h-12M66 ${-180 + i * 20}h12`, INK, 6))}${rez ? `${rect(-44, -176, 88, 156, '#fff', 4, INK, 4)}${rada(4, (i) => clanek(-30 + i * 20, -168, 140, 13))}` : ''}${rect(-74, -232 - viko, 148, 24, '#6f7c89', 8)}</g>`;

// ---------- 1 otázka: časová osa bez čísel ----------
export const elektrarny = () => svg(1400, 380, 'Jaderné elektrárny v krajině, nad nimi otazníky', `<rect width="1400" height="380" fill="#d9e9f7"/><path d="M0 300Q350 270 700 296T1400 286V380H0Z" fill="${TRAVA}"/>${[190, 700, 1210].map((x) => `${vez2d(x - 80, 316, 0.72)}${vez2d(x + 90, 316, 0.72)}<text x="${x}" y="100" text-anchor="middle" fill="${INK}" style="font-size:92px;font-weight:700">?</text>`).join('')}`);

// ---------- 2 ekologické nevýhody ----------
export const NEVYHODY = {
  odpad: svg(340, 280, 'Sud s radioaktivním odpadem', `${sud(170, 262, 0.98, false)}<g>${kruh(170, 156, 48, '#ffd84d', INK, 5)}${trojlist(170, 156, 7.6)}</g>`),
  tezba: svg(340, 280, 'Těžní věž a zásoba uranové rudy pod zemí', `<path d="M0 150H340V280H0Z" fill="${ZEME}"/><path d="M0 140H340V160H0Z" fill="${TRAVA}"/>${tvar('M40 232Q110 196 180 226T318 214V252Q210 274 120 256T40 260Z', '#5b5f66', INK, 5)}${rect(158, 142, 26, 92, '#3a4450', 0, INK, 5)}${cara('M126 142L160 30H182L216 142M140 98H202M150 64H192', INK, 7)}${kruh(171, 30, 17, '#fff', INK, 6)}${cara('M171 47V206', INK, 4)}`),
  voda: svg(340, 280, 'Řeka, ze které elektrárna bere vodu na chlazení', `<path d="M0 176H340V280H0Z" fill="${TRAVA}"/><path d="M0 228Q90 204 176 226T340 218V280H0Z" fill="#8fc0e0"/>${mrak(214, 62, 0.7)}${vez2d(190, 206, 0.46)}${cara('M70 246V170H142', SEK, 14)}${sipka(70, 238, 70, 188, '#fff', 5, 0.9)}`),
  havarie: svg(340, 280, 'Zničená budova reaktoru a zákaz vstupu', `${rect(40, 130, 150, 130, BETON)}${tvar('M36 132L66 96L88 122L112 84L138 118L160 100L194 132Z', '#c4ccd5', INK, 6)}${mrak(120, 64, 0.72, '#c4ccd5')}${cara('M262 262V170', INK, 9)}${tvar('M262 66L324 172H200Z', '#ffd84d', INK, 7)}${trojlist(262, 136, 5.6)}`),
};

// ---------- 3 cesta použitého paliva ----------
export const CESTA = {
  reaktor: svg(340, 300, 'Palivové články v reaktoru', `${rect(80, 30, 180, 250, VODA, 70)}${rada(5, (i) => clanek(122 + i * 24, 116, 122, 17))}${cara('M134 28V96M170 28V96M206 28V96', '#2b3a4b', 9)}`),
  bazen: svg(340, 300, 'Palivové články v hlubokém bazénu s vodou', `<path d="M24 60V276H316V60" fill="${VODA}"/>${cara('M24 40V276H316V40', INK, 12)}${cara('M32 74q18 -12 36 0t36 0t36 0t36 0t36 0t36 0t36 0t24 0', SEK, 6)}${rada(6, (i) => clanek(74 + i * 38, 172, 94, 22))}`),
  sklad: svg(340, 300, 'Kontejnery v hale suchého skladu', `${tvar('M10 104L170 34L330 104V280H10Z', '#eef1f5', INK, 7)}${sud(98, 272, 0.62)}${sud(242, 272, 0.62)}`),
  uloziste: svg(340, 300, 'Kontejnery hluboko ve skále', `<rect x="0" y="46" width="340" height="254" fill="${SKALA}"/><rect x="0" y="40" width="340" height="22" fill="${TRAVA}"/>${rect(52, 8, 60, 34, '#fff', 0, INK, 5)}${rect(74, 44, 18, 176, '#fff', 0, INK, 4)}${rect(74, 210, 240, 28, '#fff', 0, INK, 4)}${rada(5, (i) => `${rect(112 + i * 42, 238, 22, 46, JIL, 3, INK, 3)}${rect(118 + i * 42, 246, 10, 32, JAD, 3, INK, 2.5)}`)}${cara('M140 74V196', '#fff', 5)}${sipka(140, 100, 140, 200, '#fff', 5)}${text(154, 146, '500 m', '#fff', 'start', 'font-weight="700"')}`),
};

// ---------- 4 náhradní kresby místo 3D modelu ----------
export const kontejner2d = (t = 0) => svg(880, 620, 'Kontejner na použité palivo v řezu, vedle něj stojí člověk', `${cara('M60 594H860', INK, 6)}${sud(440, 590, 2.1, true, 34 * t)}<g transform="translate(730 590)">${kruh(0, -196, 22, INK)}${cara('M0 -170V-90M0 -90L-26 0M0 -90L26 0M0 -154L-34 -96M0 -154L34 -96', INK, 16)}</g>${text(120, 190, 'tlustá stěna', INK)}${cara('M168 204L318 270', INK, 4)}${text(626, 116, 'dvě těsná víka', INK, 'start')}${text(122, 470, 'palivové články', INK)}${cara('M176 438L376 360', INK, 4)}`);
export function uloziste2d(t) {
  const hl = Math.min(1, t / 0.6) * 340, vod = Math.max(0, t - 0.6) / 0.4 * 432, x = 170 + vod, y = 120 + hl;
  return svg(880, 620, `Úložiště hluboko ve skále, kontejner je v hloubce ${Math.round(Math.min(1, t / 0.6) * 500)} metrů`, `<rect y="0" width="880" height="110" fill="#d9e9f7"/><rect y="110" width="880" height="510" fill="${SKALA}"/><rect y="104" width="880" height="40" fill="${TRAVA}"/><rect y="144" width="880" height="50" fill="${ZEME}"/>${rect(110, 40, 120, 68, '#fff')}${dum(420, 108, 0.9)}${strom(560, 108, 0.8)}${strom(640, 108, 0.9)}${strom(760, 108, 0.75)}${rect(146, 108, 48, 390, '#eef1f5', 0, INK, 5)}${rect(146, 440, 640, 58, '#eef1f5', 0, INK, 5)}${rada(8, (i) => `${rect(262 + i * 64, 498, 40, 88, JIL, 4, INK, 4)}${i !== 5 ? rect(273 + i * 64, 512, 18, 62, JAD, 4, INK, 3) : ''}`)}${rect(x - 9, (t >= 0.995 ? 512 : y - 22), 18, 62 * (t >= 0.995 ? 1 : 0.7), JAD, 4, INK, 3)}${cara('M812 112H848M830 112V470M812 470H848', '#fff', 5)}${text(818, 320, '500 m', '#fff', 'end', 'font-weight="700"')}`);
}
export const bariery2d = () => svg(880, 620, 'Kontejner v jílu a ve skále, tři ochrany', `<rect width="880" height="620" fill="${SKALA}"/>${cara('M60 90l90 40l50 100M690 520l70 -60l80 20M700 60l40 90', '#7d8791', 5)}${rect(270, 40, 340, 540, JIL, 20)}${rect(350, 110, 180, 400, KOV, 26)}${rada(4, (i) => clanek(395 + i * 30, 150, 320, 20))}${text(150, 330, 'pevná skála', '#fff', 'middle', 'font-weight="700"')}${text(440, 560, 'jíl nepropustí vodu', INK, 'middle', 'font-weight="700"')}${text(640, 300, 'ocelový obal', '#fff', 'start', 'font-weight="700"')}${cara('M632 292H536', '#fff', 4)}`);

// ---------- 5 kolik čeho zbude ----------
const pct = (x) => (x > 99.95 ? `100${NB}%` : x < 0.1 ? 'skoro nic' : `${cislo(x, x < 10 ? 1 : 0)}${NB}%`);
export const zbytky = (roky) => svg(880, 520, `Kolik látek zbývá v palivu po ${roky} letech`, LATKY.map(([co, T], i) => { const y = 14 + i * 128, z = zbyde(T, roky); return `${text(0, y + 26, co, INK, 'start', 'style="font-size:32px" font-weight="700"')}${text(880, y + 26, `poločas ${T < 1000 ? T : cislo(T, 0)}${NB}let`, SED, 'end')}<rect x="2" y="${y + 40}" width="700" height="52" fill="#eef1f5" stroke="${INK}" stroke-width="3"/><rect class="pruh" x="2" y="${y + 40}" width="${f1(7 * z)}" height="52" fill="${i === 3 ? JAD : PRIM}"/>${text(722, y + 78, pct(z), INK, 'start', 'style="font-size:34px" font-weight="700"')}`; }).join(''));

// ---------- 6 časová osa havárií ----------
export const osa = (n) => { const X = (r) => 110 + ((r - 1970) * 1180) / 45, kam = [0, 90, 0, 0]; return svg(1400, 470, 'Časová osa havárií jaderných elektráren, výška sloupce je stupeň závažnosti', `${cara('M40 340H1360', INK, 7)}${rada(5, (i) => `${cara(`M${f1(X(1970 + i * 10))} 330V350`, INK, 5)}${text(X(1970 + i * 10), 384, 1970 + i * 10, SED)}`)}${HAVARIE.map((h, i) => { const x = X(h.rok), v = h.ines * 38; return i >= n ? '' : `<g class="havarie">${rect(x - 21, 337 - v, 42, v, h.ines === 7 ? PRIM : JAD, 4, INK, 4)}${text(x, 337 - v - 14, h.ines, INK, 'middle', 'style="font-size:40px" font-weight="700"')}</g>`; }).join('')}`); };
export const stupnice = () => svg(300, 470, 'Stupnice závažnosti od 1 do 7', rada(7, (i) => { const s = 7 - i, w = 90 + i * 28; return `${rect(150 - w / 2, 18 + i * 62, w, 56, s === 7 ? PRIM : s > 3 ? JAD : '#f3dfae', 4, INK, 4)}${text(150, 18 + i * 62 + 39, s, s === 7 ? '#fff' : INK, 'middle', 'style="font-size:32px" font-weight="700"')}`; }));

// ---------- 7 Černobyl ----------
const hala = (dal, rozb = false) => `${cara('M10 270H330', INK, 7)}${rozb ? tvar('M50 270V120L78 92L98 128L128 80L150 118L196 118V270Z', BETON, INK, 7) : rect(50, 84, 146, 186, BETON, 0, INK, 7)}${rect(196, 170, 110, 100, '#eef1f5', 0, INK, 7)}${dal}`;
export const CERNOBYL = {
  zkouska: svg(340, 290, 'Noční zkouška v elektrárně', `<rect width="340" height="270" fill="#33425a"/>${tvar('M286 30a26 26 0 1 0 22 44a30 30 0 0 1 -22 -44Z', '#f6e7a8')}${[[22, 40], [60, 18], [104, 52], [150, 26], [196, 60], [232, 22], [256, 96], [28, 130], [320, 130]].map(([x, y]) => kruh(x, y, 3, '#fff')).join('')}${hala(`${rada(3, (i) => rect(214 + i * 30, 190, 16, 20, '#ffe28a', 0, INK, 4))}${rect(80, 118, 86, 60, '#fff', 6, INK, 5)}${cara('M92 164Q104 128 122 150T156 134', PRIM, 6)}`)}`),
  vykon: svg(340, 290, 'Výkon reaktoru během několika sekund vyletěl nahoru', `${cara('M44 20V250H320', INK, 7)}${cara('M44 214H200Q244 212 258 40', PRIM, 10)}${sipka(258, 70, 262, 22, PRIM, 10, 1.4)}${text(182, 282, 'čas', INK)}${text(62, 44, 'výkon', INK, 'start')}`),
  vybuch: svg(340, 290, 'Výbuch páry roztrhl reaktor a střechu', hala(`${mrak(132, 54, 0.62, '#c4ccd5')}${ohen(122, 208, 0.84)}${tvar('M20 70l28 10l-14 22ZM206 60l30 -6l-6 26ZM232 118l22 6l-18 16Z', '#8b97a3', INK, 4)}`, true)),
  nasledky: svg(340, 290, 'Opuštěné domy v zakázané zóně', `<path d="M0 226H340V290H0Z" fill="${TRAVA}"/>${rect(26, 84, 96, 150, '#c4ccd5', 0, INK, 6)}${rada(6, (i) => rect(42 + (i % 2) * 38, 102 + Math.floor(i / 2) * 40, 22, 24, '#5d6873', 0, INK, 4))}${strom(156, 244, 0.72)}${cara('M264 262V180', INK, 9)}${tvar('M264 72L326 182H202Z', '#ffd84d', INK, 7)}${trojlist(264, 146, 5.6)}`),
};

// ---------- 8 dva reaktory: voda a grafit ----------
const nadobka = (typ, v) => { const g = typ === 'rbmk', bub = Math.min(1, Math.max(0, (v - 100) / 200) + 0.12); return `${rect(40, 20, 300, 250, g ? '#59616b' : VODA, 14)}${rada(4, (i) => { const x = 84 + i * 70; return `${g ? rect(x - 17, 26, 34, 238, VODA, 0, INK, 3) : ''}${clanek(x, 76, 160, 13)}`; })}${rada(16, (i) => (i / 16 < bub ? kruh((g ? 84 + (i % 4) * 70 + (i % 2 ? 12 : -12) : 58 + ((i * 67) % 262)), 40 + ((i * 97 + 31) % 211), 5, '#fff', SEK, 3) : ''))}`; };
export const reaktor2 = (typ, v) => svg(380, 290, `${typ === 'rbmk' ? 'Reaktor s grafitem' : 'Reaktor s vodou'}, výkon ${Math.round(v)} procent`, nadobka(typ, v));
export function graf(t) {
  const X = (s) => 120 + (s * 690) / KONEC, Yy = (p) => 250 - (Math.min(p, 300) * 220) / 300, krivka = (typ) => { let d = ''; for (let i = 0; i <= 100; i++) { const s = (t * i) / 100, p = vykonPo(typ, s); d += `${i ? 'L' : 'M'}${f1(X(s))} ${f1(Yy(p))}`; if (p >= 300) break; } return d; };
  return svg(880, 300, 'Graf výkonu obou reaktorů v čase', `${cara('M120 20V250H850', INK, 5)}${cara(`M120 ${f1(Yy(100))}H820`, '#b9c4d0', 4, 'stroke-dasharray="4 12"')}${text(108, Yy(100) + 10, `100${NB}%`, SED, 'end')}${text(108, Yy(200) + 10, `200${NB}%`, SED, 'end')}${text(822, 286, 'čas', SED)}${t > 0 ? `<g class="krivky">${cara(krivka('vver'), SEK, 9)}${cara(krivka('rbmk'), PRIM, 9)}</g>` : ''}`);
}

// ---------- 9 Fukušima ----------
const pobrezi = (dal, more = 210) => `<rect width="340" height="290" fill="#d9e9f7"/><path d="M0 ${more}q14 -10 28 0t28 0t28 0t28 0V290H0Z" fill="#5f9fc8"/><path d="M108 176H340V290H96Z" fill="${ZEME}"/>${rect(186, 88, 90, 90, BETON)}${rect(106, 158, 16, 40, '#8b97a3', 0, INK, 5)}${rect(296, 176, 34, 26, '#fff', 0, INK, 4)}${dal}`;
export const FUKUSIMA = {
  zemetreseni: svg(340, 290, 'Zemětřesení, reaktory se samy vypnuly', pobrezi(`${cara('M150 270l24 -34l18 26l22 -40l20 34l24 -28', PRIM, 8)}${rada(3, (i) => cara(`M${212 + i * 20} 104V150`, '#2b3a4b', 9))}`)),
  vlna: svg(340, 290, 'Vlna tsunami přelila ochrannou zeď', `${pobrezi('')}<path d="M0 58Q64 34 104 88Q132 128 180 132H340V178H108L96 290H0Z" fill="#4f93c0" opacity=".9"/>${cara('M0 58Q64 34 104 88Q132 128 180 132H336', '#fff', 7)}`),
  chlazeni: svg(340, 290, 'Bez proudu nejde chlazení, palivo se taví', `<rect width="340" height="290" fill="#eef1f5"/>${rect(90, 24, 160, 240, '#fff', 60)}<path d="M94 210H246Q240 260 170 260T94 210Z" fill="${VODA}"/>${rada(4, (i) => clanek(134 + i * 24, 84, 96, 17, '#e8662a'))}${tvar('M112 206Q140 180 170 190T228 206Q220 244 170 246T112 206Z', '#e8662a', INK, 5)}${tvar('M300 70L272 128H292L280 178L322 112H300L314 70Z', '#ffd84d', INK, 5)}${cara('M264 82L330 166', PRIM, 10)}`),
  vodik: svg(340, 290, 'Výbuch vodíku utrhl střechu budovy', `<rect width="340" height="290" fill="#d9e9f7"/><path d="M0 240H340V290H0Z" fill="${ZEME}"/>${mrak(174, 72, 0.76, '#c4ccd5')}${tvar('M96 242V140L118 120L140 148L166 112L190 146L216 122L244 142V242Z', BETON, INK, 7)}${rect(132, 178, 76, 64, KOV, 18, INK, 6)}${tvar('M60 92l30 8l-16 22ZM262 88l28 -10l-2 28Z', '#8b97a3', INK, 4)}`),
};

// ---------- 12 Černobyl a my ----------
export const MY = {
  mrak: svg(400, 280, 'Radioaktivní mrak a déšť nad Českem', `<path d="M0 226Q110 196 220 220T400 210V280H0Z" fill="${TRAVA}"/>${mrak(210, 100, 1.14, '#c4ccd5', INK)}${rada(8, (i) => cara(`M${100 + i * 30} ${148 + (i % 2) * 18}l-9 30`, i % 3 ? SEK : JAD, 7))}${dum(310, 236, 0.8)}`),
  davka: svg(400, 280, 'Dávka z Černobylu za první rok a dávka z přírody za každý rok', `${cara('M20 236H384', INK, 5)}${rect(66, 236 - DAVKA.cernobyl[1] * 68, 90, DAVKA.cernobyl[1] * 68, PRIM, 0, INK, 4)}${rect(250, 236 - DAVKA.priroda * 68, 90, DAVKA.priroda * 68, '#5a9a6e', 0, INK, 4)}${text(111, 270, 'Černobyl')}${text(295, 270, 'příroda')}`),
  les: svg(400, 280, 'Houby a divočák v lese', `<path d="M0 210Q110 186 220 206T400 196V280H0Z" fill="${TRAVA}"/>${strom(60, 214, 1.25)}${strom(360, 208, 1.1)}<g transform="translate(128 254)">${rect(-12, -34, 24, 34, '#f4ead6', 6, INK, 5)}${tvar('M-42 -30Q-40 -74 0 -76Q40 -74 42 -30Z', '#9a5a34', INK, 5)}</g><g transform="translate(262 236)">${cara('M-46 20V-4M-26 24V0M22 24V0M42 20V-4', '#4a3a30', 12)}${tvar('M-66 -8Q-70 -54 -10 -58Q40 -62 60 -36L92 -14Q96 -2 82 2L52 6Q0 16 -50 8Q-64 4 -66 -8Z', '#6b5344', INK, 5)}${tvar('M30 -54L40 -78L54 -50Z', '#6b5344', INK, 5)}${kruh(62, -22, 5, INK)}${cara('M78 -2q2 -14 10 -16', '#fff', 5)}</g>`),
};

// ---------- 13 oběti na vyrobenou elektřinu ----------
export const obeti = (n) => svg(1400, 330, 'Kolik lidí zemře na jednu vyrobenou terawatthodinu', OBETI.map(([co, x, t], i) => { const y = 14 + i * 104, w = 30 * x; return i >= n ? '' : `<g class="radek">${text(280, y + 48, co, INK, 'end', 'style="font-size:38px"')}<rect class="pruh" x="306" y="${y}" width="${f1(w)}" height="70" fill="${i === 2 ? JAD : '#5d6873'}"/>${text(306 + w + 22, y + 48, t, INK, 'start', 'style="font-size:38px" font-weight="700"')}</g>`; }).join(''));

// ---------- 15 zápis: cesta paliva pod sebou ----------
export const zapisKresba = () => svg(560, 640, 'Cesta použitého paliva: bazén, kontejner, úložiště', `<g transform="translate(0 0) scale(.6)">${CESTA.bazen.replace(/<\/?svg[^>]*>/g, '')}</g><g transform="translate(0 214) scale(.6)">${CESTA.sklad.replace(/<\/?svg[^>]*>/g, '')}</g><g transform="translate(0 430) scale(.6)">${CESTA.uloziste.replace(/<\/?svg[^>]*>|<text[^>]*>[^<]*<\/text>/g, '')}</g>${[['bazén u reaktoru', 'několik let'], ['suchý sklad', 'desítky let'], ['úložiště ve skále', 'natrvalo']].map(([a, b], i) => `${text(236, 86 + i * 215, a, INK, 'start', 'style="font-size:34px" font-weight="700"')}${text(236, 128 + i * 215, b, SED, 'start', 'style="font-size:32px"')}`).join('')}`);

