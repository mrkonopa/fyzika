// Plošné kresby: motor zepředu, střídavý motor, Faradayův pokus, koloběžka a obrázky k využití.
import { NASTAVEC, PUL_NASTAVCE, MAGNET, PUL_MAGNETU, JHO, CIVKA, KOMUTATOR, DRZAK } from './rozmery.js';
import { START, MEZERA, proudDvojice, DVOJICE, VARIANTY, proud } from './vypocet.js';
const ink = 'var(--inkoust)', med = 'var(--med)', ocel = '#8b97a3', mosaz = '#c9952b', N = 'var(--sever)', S = 'var(--jih)';
const hrot = (x, y, uhel, barva = 'var(--proud)', v = 1) => `<path class="hrot" d="M${-13 * v} ${-11 * v}L${13 * v} 0L${-13 * v} ${11 * v}Z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${uhel.toFixed(1)})" fill="${barva}"/>`;
const text = (x, y, t, { b = ink, a = 'middle', c = '' } = {}) => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${b}"${c ? ` class="${c}"` : ''}>${t}</text>`;
const f1 = (x) => x.toFixed(1), stupne = (u) => (u * 180) / Math.PI;

// ---------- motor zepředu ----------
const K = 100, kde = (r, u) => [r * K * Math.cos(u), -r * K * Math.sin(u)];
// výseč mezikruží mezi úhly a, b (radiány, proti směru hodinových ručiček)
export function vysec([r, R], a, b) { const [x1, y1] = kde(R, a), [x2, y2] = kde(R, b), [x3, y3] = kde(r, b), [x4, y4] = kde(r, a), vel = b - a > Math.PI ? 1 : 0; return `M${f1(x1)} ${f1(y1)}A${R * K} ${R * K} 0 ${vel} 0 ${f1(x2)} ${f1(y2)}L${f1(x3)} ${f1(y3)}A${r * K} ${r * K} 0 ${vel} 1 ${f1(x4)} ${f1(y4)}Z`; }
const pismeno = (x, y, z, otoc = 0) => `<text class="polm" x="0" y="13" text-anchor="middle" fill="#fff" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(otoc)})">${z}</text>`;
// rotor: i = proud v cívce (+1 od konce B ke konci A), sipky = šipky proudu v předních závitech
export function rotor2d({ u, i = 0, sipky = true, poly = true }) {
  const st = -stupne(u), R = CIVKA.R * K, n = CIVKA.zavity; let zavity = '', hroty = '';
  for (const s of [-1, 1]) for (let k = 0; k < n; k++) { const x = (s < 0 ? -CIVKA.po : CIVKA.od) * K + ((k + 0.5) * (CIVKA.po - CIVKA.od) * K) / n; zavity += `M${f1(x)} ${-R}L${f1(x + 7)} ${R}`; if (sipky && i && k % 2) hroty += hrot(x + 3, 0, 90 * Math.sign(i), 'var(--proud)', 0.9); }
  const konec = (a, z) => { const [x, y] = kde((NASTAVEC[0] + NASTAVEC[1]) / 2, a), b = !i || !poly ? ocel : z > 0 ? N : S; return `<path class="konec" d="${vysec(NASTAVEC, a - PUL_NASTAVCE, a + PUL_NASTAVCE)}" fill="${b}"/>${i && poly ? pismeno(x * 0.985, y, z > 0 ? 'N' : 'S', -st) : ''}`; };
  return `<g class="rotor" transform="rotate(${f1(st)})"><rect x="${-NASTAVEC[0] * K - 2}" y="-25" width="${2 * NASTAVEC[0] * K + 4}" height="50" fill="${ocel}"/>${konec(0, i)}${konec(Math.PI, -i)}<path d="${zavity}" stroke="${med}" stroke-width="13" stroke-linecap="round" fill="none"/>${hroty}</g>`;
}
export const magnety2d = (pole = 1) => [[Math.PI, pole], [0, -pole]].map(([a, z]) => { const [x, y] = kde((MAGNET[0] + MAGNET[1]) / 2, a); return `<path class="magnet" d="${vysec(MAGNET, a - PUL_MAGNETU, a + PUL_MAGNETU)}" fill="${z > 0 ? N : S}"/>${pismeno(x, y, z > 0 ? 'N' : 'S')}`; }).join('');
const jho = `<path d="${vysec([MAGNET[1], JHO], Math.PI - PUL_MAGNETU, 2 * Math.PI + PUL_MAGNETU)}" fill="${ocel}"/>`;
// celý motor s komutátorem (nebo dvěma kroužky) a baterií
export function motor2d({ u = START, zapnuto = true, varianta = 'bezny', popis = 'Motor zepředu: mezi póly magnetu je rotor s cívkou', cisla = '' } = {}) {
  const va = VARIANTY[varianta], i = proud(u, zapnuto, va), [r, R] = KOMUTATOR, d = DRZAK * K, k = R * K, st = -stupne(u);
  const kom = va.komutator ? [1, -1].map((s) => `<path d="${vysec([r, R], s * Math.PI / 2 - Math.PI / 2 + MEZERA, s * Math.PI / 2 + Math.PI / 2 - MEZERA)}" fill="${mosaz}"/>`).join('') : `<circle r="${(k + r * K) / 2}" fill="none" stroke="${mosaz}" stroke-width="${k - r * K}"/>`;
  const vlevo = va.smer > 0, sip = i ? `${hrot(-d, 190, vlevo ? -90 : 90)}${hrot(d, 190, vlevo ? 90 : -90)}` : '';
  return `<svg class="schema motor" viewBox="-226 -216 452 556" role="img" aria-label="${popis}">${jho}${magnety2d(va.pole)}${rotor2d({ u, i })}
    <circle r="${k + 6}" fill="#fff"/><g transform="rotate(${f1(st)})">${kom}</g><circle r="${r * K - 4}" fill="${ocel}"/>
    <path d="M${-d} 10V234H-112V282H-34M${d} 10V234H112V282M52 282H14" fill="none" stroke="${med}" stroke-width="8" stroke-linejoin="round"/><path d="M${-k - 2} 0H${-d - 6}M${k + 2} 0H${d + 6}" stroke="#2f3a46" stroke-width="16"/>
    <path d="M52 282${zapnuto ? 'H112' : 'L94 324'}" stroke="${ink}" stroke-width="8" stroke-linecap="round"/><circle cx="52" cy="282" r="8" fill="${ink}"/><circle cx="112" cy="282" r="8" fill="${ink}"/>
    <path d="M${vlevo ? -28 : 8} 246V318" stroke="${ink}" stroke-width="7"/><path d="M${vlevo ? 8 : -28} 262V302" stroke="${ink}" stroke-width="16"/>${text(vlevo ? -52 : 34, 262, '+', { c: 'vznak' })}${sip}${cisla}</svg>`;
}
// zadání k procvičování: jen magnety a rotor, bez komutátoru
export const uloha2d = ({ u, i, pole, sipky = true, poly, kam = 0 }) => `<svg class="schema motor" viewBox="-226 -226 452 440" role="img" aria-label="Rotor mezi póly magnetu">${jho}${magnety2d(pole)}${rotor2d({ u, i, sipky, poly })}<circle r="13" fill="${ink}"/>${kam ? oblouk(kam) : ''}</svg>`;
// oblouková šipka nad motorem: kam se rotor otáčí (+1 proti směru hodinových ručiček)
export function oblouk(kam) { const a = 0.62, [x1, y1] = kde(1.6, Math.PI / 2 + a), [x2, y2] = kde(1.6, Math.PI / 2 - a), [x, y] = kam > 0 ? [x1, y1] : [x2, y2]; return `<g class="smer"><path d="M${f1(x1)} ${f1(y1)}A160 160 0 0 1 ${f1(x2)} ${f1(y2)}" fill="none" stroke="${ink}" stroke-width="10"/>${hrot(x, y, kam > 0 ? 180 - stupne(a) - 6 : stupne(a) + 6, ink, 1.5)}</g>`; }

// ---------- střídavý motor ----------
const mix = (h) => { const c = h > 0 ? [189, 30, 30] : [29, 85, 176], k = Math.abs(h); return `rgb(${[195, 204, 214].map((z, j) => Math.round(z + (c[j] - z) * k)).join(' ')})`; };
// fi = kam míří pole statoru (radiány proti směru hodinových ručiček), u = natočení rotoru
export function stridavy({ fi, u }) {
  // zub na úhlu a: severní pól dovnitř má ten, od kterého pole míří pryč, tedy na opačné straně než fi
  const zuby = DVOJICE.flatMap((a, k) => [[a, -proudDvojice(k, fi)], [a + Math.PI, proudDvojice(k, fi)]]).map(([a, h]) => `<g transform="rotate(${f1(-stupne(a))})"><rect class="zub" data-h="${h.toFixed(3)}" x="128" y="-30" width="56" height="60" fill="${mix(h)}"/><path d="M142 -39V39M158 -39V39M174 -39V39" stroke="${med}" stroke-width="10" stroke-linecap="round"/></g>`).join('');
  const klec = Array.from({ length: 10 }, (_, k) => `<circle cx="${f1(96 * Math.cos((k * Math.PI) / 5))}" cy="${f1(96 * Math.sin((k * Math.PI) / 5))}" r="10" fill="${med}"/>`).join('');
  return `<svg class="schema motor" viewBox="-226 -216 452 556" role="img" aria-label="Střídavý motor zepředu: šest elektromagnetů kolem rotoru bez komutátoru"><circle r="196" fill="none" stroke="${ocel}" stroke-width="24"/>${zuby}
    <g class="rotor" transform="rotate(${f1(-stupne(u))})"><circle r="116" fill="${ocel}"/>${klec}<path d="M0 0H78" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g><circle r="17" fill="${ink}"/>
    <g class="sipka-pole" transform="rotate(${f1(-stupne(fi))})"><path d="M-62 0H44" stroke="var(--pole)" stroke-width="13"/>${hrot(56, 0, 0, 'var(--pole)', 2)}</g>
    <path d="M-60 208V284H-30M60 208V284H30M0 208V254" fill="none" stroke="${med}" stroke-width="8"/><circle cy="284" r="30" fill="#fff" stroke="${ink}" stroke-width="6"/><path d="M-17 284Q-8 266 0 284T17 284" fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round"/></svg>`;
}

// ---------- Faradayův pokus v řezu (když se 3D nespustí) ----------
export const faraday2d = ({ zapnuto, smer }) => `<svg class="schema" viewBox="0 0 520 470" role="img" aria-label="Drát visí do nádoby se rtutí, uprostřed stojí magnet"><path d="M150 210V440H370V210" fill="none" stroke="#8fa3b8" stroke-width="8"/><rect x="154" y="310" width="212" height="126" fill="#aeb8c2"/><rect x="242" y="240" width="36" height="98" fill="${N}"/><rect x="242" y="338" width="36" height="98" fill="${S}"/>${pismeno(260, 262, 'N')}<path d="M260 40L330 330" stroke="${med}" stroke-width="9"/><path d="M260 40H60V${smer > 0 ? 238 : 232}M60 ${smer > 0 ? 268 : 262}V440H150" fill="none" stroke="${med}" stroke-width="6"/><path d="M24 ${smer > 0 ? 238 : 262}H96" stroke="${ink}" stroke-width="6"/><path d="M42 ${smer > 0 ? 261 : 239}H78" stroke="${ink}" stroke-width="14"/>${text(108, smer > 0 ? 238 : 272, '+', { a: 'start' })}${zapnuto ? hrot(292, 172, smer > 0 ? 76 : -104, 'var(--proud)', 1.5) : ''}${text(384, 380, 'rtuť', { a: 'start' })}${text(328, 200, 'drát', { a: 'start' })}${text(244, 196, 'magnet', { a: 'end' })}</svg>`;

// ---------- koloběžka ----------
const kolo = (x, r, motor = false) => `<g transform="translate(${x} 0)"><circle r="${r}" fill="#2b3a4b"/><circle r="${r * 0.68}" fill="#c9ced3"/><g class="kolo-t">${[0, 60, 120].map((a) => `<path d="M${-r * 0.66} 0H${r * 0.66}" stroke="#5a6876" stroke-width="7" transform="rotate(${a})"/>`).join('')}</g><circle class="${motor ? 'mot' : ''}" r="${r * (motor ? 0.44 : 0.16)}" fill="${motor ? 'var(--med)' : '#2b3a4b'}"/></g>`;
const ram = `<path d="M-270 0L-215 -300" stroke="#2b3a4b" stroke-width="20" stroke-linecap="round"/><path d="M-250 -306L-178 -290" stroke="#2b3a4b" stroke-width="18" stroke-linecap="round"/><path d="M-258 -62L-170 -20H150L205 -40L262 0" fill="none" stroke="#bf3f0b" stroke-width="22" stroke-linejoin="round" stroke-linecap="round"/>`;
export const KOLOBEZKA = `<svg class="schema kolobezka" viewBox="0 0 1240 520" role="img" aria-label="Elektrická koloběžka s baterií v desce a motorem v zadním kole">
  <clipPath id="g-okraj"><path d="M0 0H1240V520H0Z"/></clipPath><path d="M0 462H1240" stroke="${ink}" stroke-width="5"/><g clip-path="url(#g-okraj)"><g id="g-cesta" stroke="${ink}" stroke-width="5">${Array.from({ length: 16 }, (_, k) => `<path d="M${k * 100 - 100} 482H${k * 100 - 55}"/>`).join('')}</g></g>
  <g transform="translate(600 388)">${ram}${kolo(-270, 72)}${kolo(270, 72, true)}<rect x="-150" y="-38" width="270" height="52" rx="6" fill="#fff" stroke="${ink}" stroke-width="6"/><rect id="g-energie" x="-144" y="-32" width="258" height="40" fill="#0b7048"/></g>
  <g id="g-tok"></g>${text(585, 318, 'baterie')}${text(870, 280, 'motor v kole', { a: 'middle' })}<path d="M870 292V352" stroke="${ink}" stroke-width="4"/>
</svg>`;
// tok energie mezi baterií a kolem: 'jet' z baterie do motoru, 'brzdit' zpátky
export const tok = (rezim) => (rezim ? `<path d="M640 236V150H870V226" fill="none" stroke="var(--pole)" stroke-width="13" stroke-linejoin="round"/>${rezim === 'jet' ? hrot(870, 236, 90, 'var(--pole)', 2) : hrot(640, 246, 90, 'var(--pole)', 2)}${text(755, 126, rezim === 'jet' ? 'elektrická energie do motoru' : 'elektrická energie do baterie', { b: 'var(--pole)' })}` : '');

// ---------- obrázky k využití ----------
const ikona = (popis, obsah) => `<svg class="schema" viewBox="0 0 300 200" role="img" aria-label="${popis}">${obsah}</svg>`, MOT = 'class="mot" fill="var(--med)"';
const tramvaj = `<path d="M150 14L120 34M150 14L180 34M96 14H204" stroke="${ink}" stroke-width="5"/><rect x="24" y="36" width="252" height="118" rx="14" fill="#bf3f0b"/>${[40, 92, 164, 216].map((x) => `<rect x="${x}" y="54" width="44" height="42" fill="#dfe9f3"/>`).join('')}<path d="M150 44V150" stroke="#8d2e08" stroke-width="4"/><path d="M10 184H290" stroke="${ink}" stroke-width="5"/>${[74, 226].map((x) => `<circle cx="${x}" cy="160" r="22" fill="#2b3a4b"/><circle ${MOT} cx="${x}" cy="160" r="11"/>`).join('')}`;
const mixer = `<path d="M112 20H188L180 104H120Z" fill="#dfe9f3" stroke="${ink}" stroke-width="5"/><rect x="104" y="8" width="92" height="14" rx="5" fill="${ink}"/><path d="M188 34H216V84H183" fill="none" stroke="${ink}" stroke-width="7"/><path d="M132 92L168 80M132 80L168 92" stroke="${ink}" stroke-width="6"/><path d="M112 108H188L204 190H96Z" fill="#1450ab"/><rect ${MOT} x="128" y="126" width="44" height="42" rx="6"/><path d="M150 90V126" stroke="${ink}" stroke-width="5"/>`;
const kolobezkaMala = `<g transform="translate(150 160) scale(.42)">${ram}${kolo(-270, 62)}${kolo(270, 62, true)}</g>`;
export const VYUZITI = {
  pracka: ikona('Pračka', `<rect x="80" y="8" width="140" height="184" rx="8" fill="#edf2f7" stroke="${ink}" stroke-width="6"/><path d="M80 44H220" stroke="${ink}" stroke-width="5"/><circle cx="200" cy="26" r="8" fill="${ink}"/><rect x="94" y="18" width="50" height="14" fill="#aeb8c2"/><circle cx="150" cy="106" r="48" fill="#fff" stroke="${ink}" stroke-width="7"/><path d="M107 114Q128 98 150 114T193 114A44 44 0 0 1 107 114Z" fill="#8fb4e3"/><rect ${MOT} x="128" y="164" width="44" height="20" rx="4"/>`),
  tramvaj: ikona('Tramvaj', tramvaj),
  vrtacka: ikona('Vrtačka', `<path d="M92 50H206Q222 50 222 66V92Q222 108 206 108H164L176 180H122L108 108H92Z" fill="#c98a2b"/><rect ${MOT} x="140" y="60" width="66" height="38" rx="5"/><path d="M92 58H64V100H92Z" fill="#2b3a4b"/><path d="M64 79H10" stroke="#5a6876" stroke-width="9"/><path d="M118 116H134V136H122Z" fill="#2b3a4b"/><rect x="108" y="172" width="82" height="22" rx="4" fill="#2b3a4b"/>`),
  dron: ikona('Dron', `<path d="M52 96L150 122L248 96" fill="none" stroke="#2b3a4b" stroke-width="13" stroke-linejoin="round"/><rect x="112" y="98" width="76" height="46" rx="14" fill="#1450ab"/><circle cx="150" cy="150" r="13" fill="#2b3a4b"/><path d="M110 142L88 180M190 142L212 180M72 180H104M196 180H228" stroke="#2b3a4b" stroke-width="6"/>${[52, 248].map((x) => `<rect ${MOT} x="${x - 13}" y="68" width="26" height="32" rx="4"/><ellipse cx="${x}" cy="60" rx="48" ry="7" fill="#7f8c99"/>`).join('')}`),
  vytah: ikona('Výtah', `<path d="M74 192V8H226V192" fill="none" stroke="${ink}" stroke-width="7"/><circle cx="150" cy="50" r="31" fill="#c9d2db"/><circle ${MOT} cx="150" cy="50" r="17"/><path d="M119 98V50A31 31 0 0 1 181 50V112" fill="none" stroke="${ink}" stroke-width="5"/><rect x="87" y="98" width="64" height="80" fill="#dfe9f3" stroke="${ink}" stroke-width="5"/><path d="M119 100V176" stroke="${ink}" stroke-width="4"/><rect x="164" y="112" width="34" height="56" fill="#7f8c99"/>`),
  auto: ikona('Stěrač na předním skle auta', `<path d="M34 170L70 40Q74 24 92 24H208Q226 24 230 40L266 170Z" fill="#dfe9f3" stroke="${ink}" stroke-width="7"/>${[86, 172].map((x) => `<path d="M${x - 7} 80A84 84 0 0 1 ${x + 82} 147" fill="none" stroke="#8fb4e3" stroke-width="5" stroke-dasharray="10 8"/><path d="M${x} 164L${x + 32} 86" stroke="${ink}" stroke-width="7" stroke-linecap="round"/><circle cx="${x}" cy="172" r="8" fill="${ink}"/>`).join('')}<path d="M86 178H172" stroke="${ink}" stroke-width="6"/><rect ${MOT} x="100" y="166" width="58" height="26" rx="5"/>`),
};
export const OTAZKA = { kolobezka: ikona('Elektrická koloběžka', kolobezkaMala), mixer: ikona('Mixér', mixer), tramvaj: ikona('Tramvaj', tramvaj) };
