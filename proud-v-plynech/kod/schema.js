// Kresby hodiny: přerušený obvod, vznik blesku, elektrický oblouk, trubice se zředěným vzduchem, využití a nebezpečí.
import { NB } from './vypocet.js';
const ink = 'var(--inkoust)', prou = 'var(--proud)', KLAD = 'var(--kladny)', ZAP = 'var(--zaporny)', KOV = '#aeb8c2', TMAVY = '#59636e', ZAR = 'var(--jiskra)', DREVO = '#8a6a3f', LISTI = '#4f8a4a', PLET = '#f0c9a4';
const f1 = (x) => (+x).toFixed(1);
const text = (x, y, t, { b = ink, a = 'middle', v = '', c = '' } = {}) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" fill="${b}"${v ? ` style="font-size:${v}px"` : ''}${c ? ` class="${c}"` : ''}>${t}</text>`;
const cara = (d, b = ink, w = 6, dalsi = '') => `<path d="${d}" fill="none" stroke="${b}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${dalsi}/>`;
const lom = (body) => `M${body.map((q) => q.join(' ')).join('L')}`;
export const castice = (x, y, druh, { r = 17, c = druh > 0 ? 'kladny' : 'zaporny' } = {}) => { const k = r * 0.5; return `<g class="${c}" data-x="${f1(x)}" data-y="${f1(y)}"><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${druh > 0 ? KLAD : ZAP}" stroke="#fff" stroke-width="2"/><path d="M${f1(x - k)} ${f1(y)}h${f1(2 * k)}${druh > 0 ? `M${f1(x)} ${f1(y - k)}v${f1(2 * k)}` : ''}" stroke="#fff" stroke-width="${f1(r * 0.24)}" stroke-linecap="round"/></g>`; };
// výboj: tři čáry přes sebe, světlo okolo a bílý střed
const vyboj = (d, { w = 6, c = 'z-vyboj', b = ZAR } = {}) => `<g class="${c}">${cara(d, b, w * 4, 'opacity=".28"')}${cara(d, b, w * 2.1, 'opacity=".6"')}${cara(d, '#fff', w)}</g>`;
const svg = (w, h, popis, obsah, trida = '') => `<svg class="schema ${trida}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${popis}">${obsah}</svg>`;
// postava: kloub = [x, y]; nohy a ruce jsou silné zaoblené čáry
const postava = ({ hlava, krk, pas, ruce, nohy, r = 24, tricko = '#3b6ea8', kalhoty = '#33475f', w = 20 }) => `<g class="postava">${nohy.map((n) => cara(lom([pas, ...n]), kalhoty, w)).join('')}${cara(lom([krk, pas]), tricko, w * 1.7)}${ruce.map((q) => cara(lom([krk, ...q]), tricko, w * 0.8)).join('')}<circle cx="${hlava[0]}" cy="${hlava[1]}" r="${r}" fill="${PLET}" stroke="${ink}" stroke-width="3"/></g>`;

// ---------- 1 přerušený obvod: vzduch v mezeře nevede ----------
export function mezera2d() {
  const L = 110, P = 790, H = 130, D = 470, XB = 450;
  return svg(900, 560, 'Obvod s baterií a žárovkou. Drát je přerušený, v mezeře je jen vzduch, žárovka nesvítí', `
    ${cara(`M${XB - 10} ${D}H${L}V${H}H330M570 ${H}H${P}V${(H + D) / 2 - 52}M${P} ${(H + D) / 2 + 52}V${D}H${XB + 12}`)}
    <circle cx="330" cy="${H}" r="10" fill="${ink}"/><circle cx="570" cy="${H}" r="10" fill="${ink}"/>${text(450, H + 12, 'vzduch', { v: 38 })}
    <path d="M${XB - 10} ${D - 42}v84" stroke="${ink}" stroke-width="6"/><path d="M${XB + 12} ${D - 22}v44" stroke="${ink}" stroke-width="15"/>${text(XB - 44, D - 22, '+', { c: 'znak' })}${text(XB + 46, D - 22, '−', { c: 'znak' })}
    <g class="z-zarovka" data-jas="0"><circle cx="${P}" cy="${(H + D) / 2}" r="52" fill="#fff" stroke="${ink}" stroke-width="6"/>${cara(`M${P - 37} ${(H + D) / 2 - 37}l74 74M${P + 37} ${(H + D) / 2 - 37}l-74 74`)}</g>`);
}

// ---------- 5 blesk po krocích ----------
const VUDCI = [[470, 250], [446, 284], [494, 310], [466, 344], [526, 366], [504, 396], [560, 414], [574, 436]], VSTRIC = [[600, 466], [588, 450], [574, 436]];
const VETVE = [[2, [[548, 300], [576, 326], [626, 318]]], [3, [[424, 362], [432, 396], [392, 420]]], [5, [[474, 424], [488, 456], [456, 482]]]];
export const SKOKU = VUDCI.length - 1;
const MRAK_PLUS = [[250, 118], [340, 92], [430, 74], [520, 78], [610, 96], [700, 122]], MRAK_MINUS = [[290, 212], [360, 224], [430, 212], [500, 224], [570, 212], [640, 224]], ZEM_PLUS = [[340, 604], [430, 604], [520, 604], [690, 604], [780, 604], [870, 604]];
// krok: 1 náboje v mraku, 2 náboj země, 3 vůdčí výboj (skok = kolik úseků už má), 4 hlavní výboj, 5 hrom (faze 0 až 1)
// id odliší barevné přechody, když je kresba na stránce dvakrát
export function blesk2d({ krok = 0, skok = SKOKU, faze = 0.5, id = 'a' } = {}) {
  const uplny = krok >= 4, vidno = krok === 3 ? VUDCI.slice(0, skok + 1) : VUDCI, dosel = krok === 3 && skok >= SKOKU;
  const popis = ['Bouřkový mrak nad krajinou', 'V mraku se oddělily náboje: nahoře kladné, dole záporné', 'Povrch země pod mrakem se nabil kladně', 'Z mraku se k zemi prodlužuje vůdčí výboj', 'Mezi mrakem a věží proběhl hlavní výboj', 'Od blesku se šíří zvuk, hrom'][krok];
  return svg(1000, 640, popis, `
    <defs><linearGradient id="nebe-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2948"/><stop offset="1" stop-color="#4a6488"/></linearGradient><linearGradient id="oblak-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8c4d4"/><stop offset="1" stop-color="#66768f"/></linearGradient></defs>
    <rect width="1000" height="640" rx="14" fill="url(#nebe-${id})"/>${uplny ? '<rect width="1000" height="640" rx="14" fill="#cfc4ff" opacity=".22"/>' : ''}
    <path d="M214 262Q120 262 128 196Q134 146 200 146Q206 70 306 70Q350 20 440 34Q530 12 586 56Q690 36 716 104Q806 104 812 176Q816 262 720 262Z" fill="url(#oblak-${id})"/>
    <path d="M0 576Q250 556 520 574T1000 566V626Q1000 640 986 640H14Q0 640 0 626Z" fill="#2e4d3c"/>
    <g fill="#1d3327"><path d="M176 574v-46h16v46Z"/><circle cx="184" cy="500" r="42"/><circle cx="158" cy="524" r="28"/><circle cx="212" cy="522" r="30"/></g>
    <path d="M760 570v-56l52-40l52 40v56Z" fill="#6b4a3a"/><path d="M748 520l64-50l64 50" fill="none" stroke="#3b2620" stroke-width="10" stroke-linejoin="round"/><rect x="784" y="528" width="22" height="22" fill="#ffd97a"/><rect x="820" y="528" width="22" height="22" fill="#ffd97a"/>
    ${cara('M572 574L592 484H608L628 574M580 540H620M586 510H614M580 540L614 510M620 540L586 510M600 484V466', '#c4ccd6', 5)}
    ${krok >= 1 && !uplny ? [...MRAK_PLUS.map(([x, y]) => castice(x, y, 1)), ...MRAK_MINUS.map(([x, y]) => castice(x, y, -1))].join('') : ''}${uplny ? MRAK_PLUS.map(([x, y]) => castice(x, y, 1)).join('') : ''}
    ${krok >= 2 && !uplny ? ZEM_PLUS.map(([x, y]) => castice(x, y, 1)).join('') : ''}
    ${krok === 3 && skok > 0 ? `<g class="z-vudci" data-skok="${skok}">${cara(lom(vidno), '#d9d0ff', 5)}${VETVE.filter(([k]) => skok > k).map(([k, b]) => cara(lom([VUDCI[k], ...b.slice(0, skok - k)]), '#d9d0ff', 3.5)).join('')}</g>` : ''}
    ${dosel ? `<g class="z-vstric">${cara(lom(VSTRIC), '#ffd97a', 5)}</g>` : ''}
    ${krok === 3 ? text(376, 330, 'vůdčí výboj', { b: '#fff', a: 'end', v: 30 }) + (dosel ? text(636, 452, 'výboj z věže', { b: '#ffd97a', a: 'start', v: 30 }) : '') : ''}
    ${uplny ? VETVE.map(([k, b]) => cara(lom([VUDCI[k], ...b]), '#e4ddff', 4)).join('') + vyboj(lom([...VUDCI, ...[...VSTRIC].reverse().slice(1)]), { w: 7, c: 'z-hlavni' }) : ''}
    ${krok === 5 ? `<g class="z-hrom">${[0, 1, 2].map((i) => { const u = (faze + i / 3) % 1, r = 60 + 300 * u; return [1, -1].map((s) => cara(`M${f1(525 + s * r * 0.82)} ${f1(350 - r * 0.57)}A${f1(r)} ${f1(r)} 0 0 ${s > 0 ? 1 : 0} ${f1(525 + s * r * 0.82)} ${f1(350 + r * 0.57)}`, '#fff', 6, `opacity="${(0.95 * (1 - u)).toFixed(2)}"`)).join(''); }).join('')}</g>` : ''}`, 'blesk2d');
}

// ---------- 6 elektrický oblouk ----------
// s = 0: konce se dotýkají, s = 1: jsou oddálené; zhavi: konce jsou rozžhavené; vede: mezi oddálenými konci hoří oblouk
export function oblouk2d({ s = 0, zhavi = false, vede = false } = {}) {
  const g = 1 + 105 * s, y = 232, xl = 450 - g, xp = 450 + g, hori = vede && s > 0.06;
  const uhlik = (x, k) => `<path d="M${x} ${y - 14}L${x - k * 46} ${y - 32}H${x - k * 300}V${y + 32}H${x - k * 46}L${x} ${y + 14}Z" fill="#38424e"/><rect x="${k > 0 ? x - 330 : x + 270}" y="${y - 44}" width="60" height="88" rx="8" fill="${DREVO}"/>`;
  const zar = (x, k) => `<path class="z-zar" d="M${x} ${y - 14}L${x - k * 46} ${y - 32}H${x - k * 76}V${y + 32}H${x - k * 46}L${x} ${y + 14}Z" fill="url(#zar${k > 0 ? 'l' : 'p'})"/>`;
  return svg(900, 400, hori ? 'Dva uhlíky jsou kousek od sebe a mezi nimi hoří elektrický oblouk' : zhavi ? 'Dva uhlíky se dotýkají, jejich konce jsou rozžhavené' : 'Dva uhlíky připojené ke zdroji, ještě se nedotýkají', `
    <defs><linearGradient id="zarl" x1="1" x2="0"><stop offset="0" stop-color="#fff3c4"/><stop offset=".4" stop-color="#ff9d2e"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></linearGradient><linearGradient id="zarp" x1="0" x2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".4" stop-color="#ff9d2e"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></linearGradient><radialGradient id="svit"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs>
    ${hori ? `<ellipse class="z-svit" cx="450" cy="${f1(y - 36 * s)}" rx="${f1(120 + 120 * s)}" ry="${f1(90 + 80 * s)}" fill="url(#svit)"/>` : ''}
    ${cara(`M${f1(xl - 296)} ${y}H60V360M${f1(xp + 296)} ${y}H840V360`)}${uhlik(xl, 1)}${uhlik(xp, -1)}${zhavi ? zar(xl, 1) + zar(xp, -1) : ''}
    ${hori ? `<g class="z-oblouk" data-mezera="${f1(2 * g)}">${cara(`M${f1(xl - 4)} ${y}Q450 ${f1(y - 130 * s)} ${f1(xp + 4)} ${y}`, ZAR, 44, 'opacity=".35"')}${cara(`M${f1(xl - 4)} ${y}Q450 ${f1(y - 130 * s)} ${f1(xp + 4)} ${y}`, '#cfc0ff', 26)}${cara(`M${f1(xl - 4)} ${y}Q450 ${f1(y - 130 * s)} ${f1(xp + 4)} ${y}`, '#fff', 14)}</g>` : ''}
    ${text(100, 366, '+', { c: 'znak' })}${text(800, 366, '−', { c: 'znak' })}`, 'oblouk2d');
}
export const OBLOUK = {
  svarovani: () => svg(420, 250, 'Svářeč v kukle stojí u stolu a svařuje obloukem směrem od sebe, kabel vede od držáku po zemi ke svářečce', `
    <path d="M6 243H414" stroke="${KOV}" stroke-width="5"/><path d="M262 152V241M388 152V241" stroke="${TMAVY}" stroke-width="10"/><path d="M240 140h62v14h-62ZM308 140h98v14h-98Z" fill="${KOV}"/>
    <circle class="z-zare" cx="305" cy="126" r="42" fill="#ffe9a8" opacity=".8"/><path d="M297 142l8 -16l8 16Z" fill="#ffb347"/>${vyboj('M305 140l-4 -8l7 -6l-3 -8', { w: 3.4 })}
    <g class="z-kabel">${cara('M238 92C214 98 212 130 216 168C221 216 214 238 180 238H120C88 238 92 212 66 212', ink, 6)}</g>
    <rect x="10" y="178" width="58" height="56" rx="7" fill="#bf3f0b"/><path d="M22 178v-12h34v12" fill="none" stroke="${ink}" stroke-width="5"/><circle cx="27" cy="196" r="7" fill="#fff"/><path d="M42 192h16M42 200h16" stroke="#fff" stroke-width="4"/><circle cx="21" cy="238" r="6" fill="${ink}"/><circle cx="57" cy="238" r="6" fill="${ink}"/>
    ${cara('M146 156L128 231h13', '#33475f', 19)}${cara('M156 156L170 231h13', '#3e5570', 19)}<path d="M126 96Q128 76 150 74Q174 76 176 98L172 166H132Z" fill="#3b6ea8"/><path d="M152 100L178 104L176 186H148Z" fill="#8a6a3f"/>
    <g class="z-elektroda">${cara('M305 118L279 84', '#c98a2b', 6)}</g>${cara('M281 84L238 92', ink, 12)}${cara('M152 94L190 124L246 92', '#2f5a8c', 18)}<circle cx="255" cy="89" r="12" fill="#6d4f2a"/>
    <g transform="rotate(12 156 46)"><path d="M128 44Q128 12 158 12Q186 14 186 44L182 78Q164 88 146 78Q128 70 128 44Z" fill="#38424e"/><path d="M160 36H187L185 56H160Z" fill="#7fc4a4" stroke="#1d2833" stroke-width="3.5"/></g>`),
  pec: () => svg(420, 250, 'Oblouková pec: elektrody shora, oblouk a roztavená ocel', `
    <path d="M70 96V196Q70 232 106 232H314Q350 232 350 196V96Z" fill="#6f7d8b"/><path d="M92 150V192Q92 212 112 212H308Q328 212 328 192V150Z" fill="#ff8a1f"/><path d="M92 150Q150 140 210 150T328 150V164H92Z" fill="#ffd36b"/>
    ${[150, 210, 270].map((x) => `<rect x="${x - 13}" y="14" width="26" height="100" fill="#38424e"/>${vyboj(`M${x} 116l-5 10l9 8l-4 14`, { w: 4 })}`).join('')}<path d="M58 96H362V74H58Z" fill="${TMAVY}"/>${[150, 210, 270].map((x) => `<rect x="${x - 13}" y="66" width="26" height="40" fill="#38424e"/>`).join('')}`),
  lampa: () => svg(420, 250, 'Stará promítačka s obloukovou lampou', `
    <path d="M196 116L396 34V216L196 140Z" fill="#ffe9a8" opacity=".8"/><rect x="50" y="84" width="118" height="92" rx="10" fill="${ink}"/><path d="M168 104h28v48h-28Z" fill="${TMAVY}"/><rect x="394" y="26" width="10" height="198" fill="${KOV}"/>
    <rect x="68" y="100" width="82" height="60" rx="6" fill="#26395a"/>${cara('M74 130H98M144 130H120', '#c4ccd6', 9)}${vyboj('M99 130Q109 116 119 130', { w: 4 })}${cara('M80 176L56 236M138 176L162 236', ink, 9)}
    <circle cx="84" cy="50" r="30" fill="#fff" stroke="${ink}" stroke-width="7"/><circle cx="84" cy="50" r="7" fill="${ink}"/><circle cx="150" cy="58" r="22" fill="#fff" stroke="${ink}" stroke-width="7"/><circle cx="150" cy="58" r="6" fill="${ink}"/>`),
};

// ---------- 7 trubice, ze které odčerpáváme vzduch ----------
const TECKY = Array.from({ length: 60 }, (_, i) => { const van = (n, z) => { let f = 1, r = 0; for (let k = n + 1; k > 0; k = Math.floor(k / z)) { f /= z; r += f * (k % z); } return r; }; return [196 + 608 * van(i, 2), 112 + 116 * van(i, 3)]; });
export const tecek = (kpa) => Math.max(4, Math.round(60 * (0.12 + 0.88 * (Math.log10(kpa) + 0.7) / 2.7)));
export function trubice2d({ kpa = 100, sviti = false, tlak = '' } = {}) {
  return svg(1000, 520, sviti ? 'Skleněná trubice se zředěným vzduchem svítí růžovofialově' : 'Skleněná trubice se vzduchem, výboj v ní není', `
    ${cara('M150 170H70V430H372M850 170H930V430H628')}
    <rect x="150" y="96" width="700" height="148" rx="74" fill="${sviti ? '#f7d3f2' : '#f3f8fc'}" stroke="#8fa3b5" stroke-width="7"/>${sviti ? '<rect class="z-svetlo" x="196" y="114" width="608" height="112" rx="56" fill="#d65fc8" opacity=".6"/><rect x="214" y="142" width="572" height="56" rx="28" fill="#ffe3fb" opacity=".85"/>' : ''}
    ${TECKY.slice(0, tecek(kpa)).map(([x, y]) => `<circle class="z-molekula" cx="${f1(x)}" cy="${f1(y)}" r="6" fill="#7f8fa0"/>`).join('')}
    ${cara('M150 170H184M850 170H816', ink, 8)}<rect x="180" y="126" width="12" height="88" rx="5" fill="${TMAVY}"/><rect x="808" y="126" width="12" height="88" rx="5" fill="${TMAVY}"/>
    <rect x="372" y="380" width="256" height="100" rx="12" fill="#26395a"/>${text(500, 424, 'zdroj', { b: '#fff', v: 30 })}${text(500, 464, `10${NB}000${NB}V`, { b: '#fff', c: 'udaj' })}${text(340, 414, '+', { c: 'znak' })}${text(660, 414, '−', { c: 'znak' })}
    ${cara('M700 244V300', '#8fa3b5', 16)}<rect x="618" y="296" width="164" height="56" rx="10" fill="${KOV}"/>${text(700, 334, 'vývěva', { v: 30 })}
    ${cara('M300 244V262', '#8fa3b5', 12)}<rect x="190" y="262" width="220" height="68" rx="10" fill="#fff" stroke="${ink}" stroke-width="5"/>${text(300, 309, tlak, { c: 'udaj' })}`, 'trubice2d');
}

// ---------- 8 kde výboj slouží ----------
export const VYUZITI = {
  zarivka: () => svg(420, 250, 'Zářivka: uvnitř ultrafialové záření, na skle bílá vrstva, ven jde světlo', `
    <rect x="34" y="60" width="352" height="84" rx="42" fill="#fff8df" stroke="#e6c84a" stroke-width="9"/><rect x="60" y="80" width="300" height="44" rx="22" fill="#cdbdf5"/>${cara('M18 102H52M368 102H402', TMAVY, 16)}
    ${[120, 210, 300].map((x) => cara(`M${x - 34} 102q6 -11 12 0t12 0t12 0t12 0`, '#5b2fb3', 5)).join('')}${[90, 170, 250, 330].map((x) => cara(`M${x} 166v36M${x - 12} 190l12 16l12 -16`, '#d9a400', 7)).join('')}`),
  neon: () => svg(420, 250, 'Neonový nápis KINO svítí oranžovočerveně', `
    <rect x="16" y="36" width="388" height="172" rx="16" fill="#1a2948"/><g>${['M66 80V164M112 80L70 122L112 164', 'M150 80V164', 'M190 164V80L240 164V80', 'M316 80Q278 80 278 122T316 164T354 122T316 80Z'].map((d) => cara(d, '#ff4a1c', 22, 'opacity=".4"') + cara(d, '#ff5a2b', 11) + cara(d, '#ffe0cf', 4)).join('')}</g>`),
  svicka: () => svg(300, 250, 'Zapalovací svíčka, mezi elektrodami přeskakuje jiskra', `
    <g transform="translate(-66 -6)"><rect x="196" y="12" width="28" height="22" rx="4" fill="${KOV}"/><path d="M186 34H234L240 104H180Z" fill="#fff" stroke="#8fa3b5" stroke-width="5"/><path d="M160 104H260V138H160Z" fill="${TMAVY}"/><path d="M174 138H246V192H174Z" fill="${KOV}"/>${cara('M174 152H246M174 166H246M174 180H246', '#7d8a96', 4)}<rect x="203" y="192" width="14" height="22" fill="${TMAVY}"/>${cara('M240 192V244H206', TMAVY, 12)}${vyboj('M210 214l-6 8l10 5l-5 9', { w: 4 })}</g>`),
  zkousecka: () => svg(420, 250, 'Zkoušečka s doutnavkou, která svítí oranžově', `
    <path d="M22 118H150V132H22L12 125Z" fill="${KOV}"/><rect x="150" y="96" width="226" height="58" rx="26" fill="#f2c94c" opacity=".75" stroke="#b98a12" stroke-width="5"/><rect x="376" y="108" width="24" height="34" rx="6" fill="${KOV}"/>
    <circle cx="272" cy="125" r="50" fill="#ff8a3c" opacity=".3"/><rect x="232" y="106" width="80" height="38" rx="19" fill="#fff4ea" stroke="#8a5a2b" stroke-width="4"/><rect x="256" y="112" width="10" height="26" rx="4" fill="#ff6a1f"/><rect x="278" y="112" width="10" height="26" rx="4" fill="${TMAVY}"/>${cara('M150 125H232M312 125H376', TMAVY, 5)}`),
};

// ---------- 9 nebezpečí ----------
export const trolej2d = () => svg(760, 430, 'Člověk na střeše vagonu, z troleje na něj přeskakuje výboj', `
  <rect width="760" height="430" rx="14" fill="#eaf2f9"/>${cara('M0 392H760', TMAVY, 10)}${cara('M0 52H760', ink, 6)}${cara('M90 392V20M90 34H260M90 74L150 34', TMAVY, 12)}${cara('M236 34V52', TMAVY, 7)}<rect x="168" y="23" width="34" height="22" rx="5" fill="#a0673a"/>${text(640, 36, 'trolej', { v: 30 })}
  <path d="M210 250H730V356H210Z" fill="#7a5a48"/>${cara('M290 250V356M370 250V356M450 250V356M530 250V356M610 250V356M690 250V356', '#5e4334', 5)}<rect x="196" y="348" width="548" height="14" fill="#38424e"/>${[270, 330, 610, 670].map((x) => `<circle cx="${x}" cy="374" r="20" fill="#38424e"/><circle cx="${x}" cy="374" r="7" fill="${KOV}"/>`).join('')}
  ${postava({ hlava: [420, 138], krk: [420, 168], pas: [418, 206], ruce: [[[392, 188], [396, 212]], [[446, 176], [462, 150]]], nohy: [[[400, 228], [396, 246]], [[434, 226], [440, 246]]], w: 16, r: 22 })}
  ${vyboj('M440 54L452 70L436 84L456 98L446 114L464 130L462 146', { w: 5 })}`, 'trolej2d');
// krokové napětí: kruhy kolem drátu, vlevo dlouhý krok, vpravo malé krůčky
export const krok2d = () => svg(760, 470, 'Přetržený drát leží na zemi. Napětí v zemi slábne se vzdáleností. Při dlouhém kroku je mezi nohama velké napětí, při malém krůčku malé', `
  <rect width="760" height="470" rx="14" fill="#eaf2f9"/><path d="M0 300H760V456Q760 470 746 470H14Q0 470 0 456Z" fill="#dcc7a4"/>
  ${cara('M380 306V22M310 52H450', TMAVY, 14)}${[322, 438].map((x) => `<rect x="${x - 8}" y="28" width="16" height="24" rx="4" fill="${DREVO}"/>`).join('')}${cara('M0 34H322', ink, 6)}
  ${[330, 262, 198, 138, 82, 36].map((r, i) => `<ellipse class="z-kruh" data-r="${r}" cx="400" cy="350" rx="${r}" ry="${f1(r * 0.2)}" fill="${ZAR}" opacity="${(0.12 + 0.05 * i).toFixed(2)}"/>`).join('')}
  ${cara('M438 30Q500 90 462 170T400 350', ink, 7)}${vyboj('M400 350l-14 -12l12 -8l-8 -14', { w: 4 })}
  ${postava({ hlava: [226, 146], krk: [226, 178], pas: [226, 236], ruce: [[[198, 208], [186, 236]], [[256, 206], [270, 232]]], nohy: [[[192, 288], [160, 346]], [[262, 288], [290, 350]]], w: 17, r: 24 })}
  ${postava({ hlava: [626, 146], krk: [626, 178], pas: [626, 242], ruce: [[[604, 212], [602, 244]], [[648, 212], [650, 244]]], nohy: [[[620, 296], [613, 348]], [[632, 296], [639, 348]]], w: 17, r: 24 })}
  <g class="z-krok" data-od="160" data-do="290">${cara('M160 384H290M160 372v24M290 372v24', KLAD, 7)}</g><g class="z-krok" data-od="611" data-do="641">${cara('M611 384H641M611 372v24M641 372v24', '#2f6b2b', 7)}</g>
  ${text(225, 434, 'velké napětí', { v: 32 })}${text(626, 434, 'malé napětí', { v: 32 })}`, 'krok2d');

// ---------- 10 bouřka: jak daleko je mrak ----------
export const KM = { od: 120, kus: 124 }; // kde je na ose 0 km a kolik měří 1 km
export function bourka2d(km) {
  const x = KM.od + KM.kus * km, o = KM.od;
  return svg(1500, 430, `Bouřka je od tebe asi ${km.toFixed(1).replace('.', ',')} km`, `
    <rect width="1500" height="330" rx="14" fill="#dfe8f1"/><path d="M0 286H1500V316Q1500 330 1486 330H14Q0 330 0 316Z" fill="#9db98a"/>
    <g class="z-mrak" transform="translate(${f1(x)} -6)"><path d="M-84 132Q-122 130 -118 96Q-112 70 -80 72Q-74 34 -32 38Q-8 12 28 28Q66 20 74 56Q112 56 112 94Q110 132 76 132Z" fill="#6b7a92"/>${vyboj('M0 132L-14 164L12 180L-8 214L14 228L0 294', { w: 6 })}</g>
    ${postava({ hlava: [o, 164], krk: [o, 194], pas: [o, 240], ruce: [[[o - 22, 216], [o - 26, 242]], [[o + 22, 216], [o + 26, 242]]], nohy: [[[o - 8, 268], [o - 10, 296]], [[o + 8, 268], [o + 10, 296]]], w: 14, r: 21 })}
    ${cara(`M${o} 360H${o + KM.kus * 10.6}`, ink, 5)}${Array.from({ length: 11 }, (_, i) => cara(`M${o + KM.kus * i} 348v24`, ink, 5) + text(o + KM.kus * i, 412, i === 10 ? `10${NB}km` : i, { v: 36 })).join('')}
    <circle class="z-misto" cx="${f1(x)}" cy="360" r="14" fill="${KLAD}"/>`, 'bourka2d');
}

// ---------- 11 zápis a otázka 4: co vede proud v plynu ----------
export const nosice2d = () => svg(900, 420, 'V plynu mezi deskami jdou elektrony a záporné ionty k desce plus, kladné ionty k desce minus', `
  <rect x="60" y="60" width="34" height="300" rx="6" fill="${KOV}"/><rect x="806" y="60" width="34" height="300" rx="6" fill="${KOV}"/>${text(36, 226, '+', { c: 'znak' })}${text(866, 226, '−', { c: 'znak' })}
  ${[[300, 110, 'elektron', -1, 13], [300, 210, 'záporný ion', -1, 24]].map(([x, y, t, d, r]) => `<g class="z-nosic" data-smer="-1">${cara(`M${x - r - 12} ${y}H${x - 118}`, ZAP, 7)}<path d="M${x - 108} ${y - 14}l-26 14l26 14Z" fill="${ZAP}"/></g>${castice(x, y, d, { r })}${text(x + 44, y + 11, t, { a: 'start', v: 34 })}`).join('')}
  <g class="z-nosic" data-smer="1">${cara('M636 310H730', KLAD, 7)}<path d="M724 296l26 14l-26 14Z" fill="${KLAD}"/></g>${castice(600, 310, 1, { r: 24 })}${text(556, 321, 'kladný ion', { a: 'end', v: 34 })}`, 'nosice2d');

// ---------- náhrada za 3D model ----------
// obvod: + zdroje → levá deska → vzduch → pravá deska → ampérmetr → − zdroje; srazky = kolikátý krok laviny ukázat
export function desky2d({ kv = 5, mm = 14, co = 'nic', vede = '', ionty = false, udaj = '', srazky = -1, trida = '' } = {}) {
  if (srazky >= 0) {
    const uzly = [[640, 200, 1], [500, 130, 2], [500, 270, 2]], jde = srazky > 2, lavina = srazky > 3;
    const mol = (x, y, n) => `<g class="z-molekula"><circle cx="${x - 12}" cy="${y}" r="19" fill="${n ? KLAD : KOV}"/><circle cx="${x + 12}" cy="${y}" r="19" fill="${n ? KLAD : KOV}"/>${n ? castice(x, y, 1, { r: 15 }) : ''}</g>`;
    return svg(900, 460, 'Mezi deskou plus vlevo a deskou minus vpravo naráží elektron do molekul vzduchu a přibývá elektronů', `
      <rect x="60" y="30" width="30" height="370" rx="6" fill="${KOV}"/><rect x="810" y="30" width="30" height="370" rx="6" fill="${KOV}"/>${text(75, 446, 'deska +')}${text(815, 446, 'deska −')}
      ${jde ? cara('M640 200L500 130M640 200L500 270', ZAP, 4, 'stroke-dasharray="4 12"') : ''}${srazky > 1 ? cara('M800 200H640', ZAP, 4, 'stroke-dasharray="4 12"') : ''}${lavina ? cara('M500 130L330 70M500 130L330 165M500 270L330 235M500 270L330 330', ZAP, 4, 'stroke-dasharray="4 12"') : ''}
      ${uzly.map(([x, y, n]) => mol(x, y, n === 1 ? jde : lavina)).join('')}${[[700, 90], [720, 330], [380, 380], [230, 120], [220, 300]].map(([x, y]) => mol(x, y, false)).join('')}
      ${srazky === 2 ? castice(740, 200, -1, { r: 14 }) : ''}${srazky === 3 ? castice(560, 160, -1, { r: 14 }) + castice(560, 240, -1, { r: 14 }) : ''}${lavina ? [[330, 70], [330, 165], [330, 235], [330, 330]].map(([x, y]) => castice(x, y, -1, { r: 14 })).join('') : ''}
      ${srazky > 4 ? `<g class="z-smer" data-smer="1">${cara('M340 28H540', prou, 7)}<path d="M534 14l28 14l-28 14Z" fill="${prou}"/></g>${text(310, 38, 'proud', { b: prou, a: 'end' })}` : ''}`, trida);
  }
  const g = mm * 7, xl = 450 - g / 2, xp = 450 + g / 2;
  return svg(900, 520, 'Zdroj vysokého napětí, dvě kovové desky a ampérmetr v jednom obvodu', `
    ${cara(`M170 340V170H${xl - 18}M${xp + 18} 170H730V330M730 430V490H230V440`)}<rect x="${xl - 18}" y="70" width="18" height="200" rx="8" fill="${TMAVY}"/><rect x="${xp}" y="70" width="18" height="200" rx="8" fill="${TMAVY}"/>
    <rect x="90" y="340" width="220" height="100" rx="12" fill="#26395a"/>${text(200, 402, udaj, { b: '#fff', c: 'udaj' })}${text(136, 326, '+', { c: 'znak' })}${text(266, 484, '−', { c: 'znak' })}
    <circle cx="730" cy="380" r="50" fill="#fff" stroke="${ink}" stroke-width="6"/>${text(730, 392, 'A', { c: 'znak' })}<g class="z-rucka" data-vede="${vede}">${text(800, 390, vede ? 'proud' : '0', { a: 'start' })}</g>
    ${co === 'svicka' ? `<rect x="438" y="240" width="24" height="90" fill="#f4ecd8" stroke="${ink}" stroke-width="3"/><path class="z-svicka" d="M450 130Q476 196 450 236Q424 196 450 130Z" fill="#f08c1a"/>` : ''}${co === 'zaric' ? `<g class="z-zaric"><rect x="418" y="2" width="64" height="40" rx="8" fill="${ink}"/><path d="M436 42L410 280H490L464 42Z" fill="#8a3ffc" opacity=".22"/></g>` : ''}
    ${vede === 'jiskra' ? vyboj(lom([[xl, 160], [xl + g * 0.25, 178], [xl + g * 0.45, 150], [xl + g * 0.7, 186], [xp, 168]]), { w: 5, c: 'z-jiskra' }) : ''}${vede === 'slabe' && ionty ? castice(xl + g * 0.72, 110, 1, { r: 13 }) + castice(xl + g * 0.28, 126, -1, { r: 11 }) : ''}`, trida);
}
