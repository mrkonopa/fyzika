// Kresby hodiny: obvod s elektrolytem, rozpouštění soli a cukru, proud v kovu a v elektrolytu, pokovování, využití a nebezpečí.
const ink = 'var(--inkoust)', prou = 'var(--proud)', KLAD = 'var(--kladny)', ZAP = 'var(--zaporny)', VODA = '#d3eaf7', UHLIK = '#38424e', MED = '#c9722c', KOV = '#aeb8c2';
const f1 = (x) => (+x).toFixed(1);
const text = (x, y, t, { b = ink, a = 'middle', v = '', c = '' } = {}) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" fill="${b}"${v ? ` style="font-size:${v}px"` : ''}${c ? ` class="${c}"` : ''}>${t}</text>`;
const cara = (d, b = ink, w = 6, dalsi = '') => `<path d="${d}" fill="none" stroke="${b}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${dalsi}/>`;
const sup = (t) => `<tspan dy="-9" style="font-size:.92em">${t}</tspan>`;
const sipka = (x, y, uhel, { b = prou, c = 'z-proud', v = 1 } = {}) => `<path class="${c}" d="M-14 -13L14 0L-14 13Z" fill="${b}" transform="translate(${f1(x)} ${f1(y)}) rotate(${uhel}) scale(${v})"/>`;
const dlouha = (x, y, l, { b = prou, c = 'z-smer', w = 7 } = {}) => { const s = Math.sign(l); return `<g class="${c}" data-smer="${s}">${cara(`M${f1(x)} ${f1(y)}h${f1(l - s * 16)}`, b, w)}<path d="M${f1(x + l - s * 24)} ${f1(y - 14)}l${s * 26} 14l${-s * 26} 14Z" fill="${b}"/></g>`; };
// ion: kladný červený, záporný modrý, znaménko uvnitř; záporný iont chloru je větší
export const ion = (x, y, druh, { r = druh > 0 ? 17 : 23, c = druh > 0 ? 'kladny' : 'zaporny', kryti = 1 } = {}) => { const k = r * 0.5; return `<g class="${c}" data-x="${f1(x)}" data-y="${f1(y)}"${kryti < 1 ? ` opacity="${kryti.toFixed(2)}"` : ''}><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${druh > 0 ? KLAD : ZAP}"/><path d="M${f1(x - k)} ${f1(y)}h${f1(2 * k)}${druh > 0 ? `M${f1(x)} ${f1(y - k)}v${f1(2 * k)}` : ''}" stroke="#fff" stroke-width="${f1(r * 0.24)}" stroke-linecap="round"/></g>`; };
const kadinka = (x, y, w, h, hladina, voda = VODA) => `<path d="M${x} ${hladina}H${x + w}V${y + h - 18}q0 18 -18 18H${x + 18}q-18 0 -18 -18Z" fill="${voda}"/>${cara(`M${x - 12} ${y}q12 0 12 14V${y + h - 18}q0 18 18 18H${x + w - 18}q18 0 18 -18V${y + 14}q0 -14 12 -14`, '#6d8296', 6)}`;
const elektroda = (x, y1, y2, b = UHLIK, w = 26) => `<rect x="${x - w / 2}" y="${y1}" width="${w}" height="${y2 - y1}" rx="4" fill="${b}"/>`;
const bublina = (x, y, r) => `<circle class="bublina" cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="#fff" stroke="#6d8296" stroke-width="3"/>`;
const zbytek = (x) => ((x % 1) + 1) % 1;

// ---------- obvod: + baterie → spínač → anoda → kapalina → katoda → žárovka → ampérmetr → − ----------
const L = 70, P = 830, H = 40, D = 560, XB = 400, XS = 210, XA = 610, YZ = 330, A = 350, K = 550, VP = 210;
// místa pro ionty mezi elektrodami, kladné a záporné se střídají
const MISTA = Array.from({ length: 9 }, (_, i) => [396 + (i % 3) * 54, 286 + Math.floor(i / 3) * 45]);
export function obvod2d({ jas = 0, sepnuto = true, ionty = 0, proud = false, smery = false, popisy = false, bubliny = false, udaj = '', popis = 'Obvod: baterie, spínač, dvě elektrody v kapalině, žárovka a ampérmetr', trida = '' } = {}) {
  const kulicky = MISTA.slice(0, 2 * Math.min(4, ionty)); // ionty = kolik dvojic
  return `<svg class="schema obvod2d ${trida}" viewBox="0 0 900 640" role="img" aria-label="${popis}">
    ${kadinka(270, 130, 360, 280, VP)}${elektroda(A, 80, 380)}${elektroda(K, 80, 380)}
    ${cara(`M${XB - 9} ${D}H${XS + 34}M${XS - 34} ${D}H${L}V${H}H${A}V80M${K} 80V${H}H${P}V${YZ - 38}M${P} ${YZ + 38}V${D}H${XA + 38}M${XA - 38} ${D}H${XB + 11}`)}
    ${kulicky.map(([x, y], i) => ion(x, y, i % 2 ? -1 : 1, i % 2 ? { r: 21 } : {})).join('')}
    ${bubliny ? [0, 0.3, 0.55, 0.8].map((k) => bublina(K + 21 + (k * 40) % 9, 370 - 150 * k, 6)).join('') + [0.1, 0.6].map((k) => bublina(A - 22, 370 - 150 * k, 6)).join('') : ''}
    <path d="M${XB - 9} ${D - 38}V${D + 38}" stroke="${ink}" stroke-width="6"/><path d="M${XB + 11} ${D - 20}V${D + 20}" stroke="${ink}" stroke-width="14"/>${text(XB - 38, D - 20, '+', { c: 'znak' })}${text(XB + 40, D - 20, '−', { c: 'znak' })}
    <g class="z-spinac" data-sepnuto="${+sepnuto}">${cara(sepnuto ? `M${XS - 34} ${D}H${XS + 34}` : `M${XS + 34} ${D}L${XS - 24} ${D - 44}`)}<circle cx="${XS - 34}" cy="${D}" r="8" fill="${ink}"/><circle cx="${XS + 34}" cy="${D}" r="8" fill="${ink}"/></g>
    <g class="z-zarovka" data-jas="${jas.toFixed(2)}">${jas > 0.02 ? `<circle cx="${P}" cy="${YZ}" r="${f1(40 + 24 * jas)}" fill="rgb(255 214 92 / ${(0.55 * jas).toFixed(2)})"/>` : ''}<circle cx="${P}" cy="${YZ}" r="38" fill="${jas > 0.02 ? `rgb(255 ${f1(240 - 32 * jas)} ${f1(200 - 130 * jas)})` : '#fff'}" stroke="${ink}" stroke-width="6"/><path d="M${P - 27} ${YZ - 27}L${P + 27} ${YZ + 27}M${P + 27} ${YZ - 27}L${P - 27} ${YZ + 27}" stroke="${ink}" stroke-width="6"/></g>
    <circle cx="${XA}" cy="${D}" r="38" fill="#fff" stroke="${ink}" stroke-width="6"/>${text(XA, D + 13, 'A', { c: 'znak' })}${udaj ? text(XA + 52, D - 24, udaj, { a: 'start', b: prou, c: 'udaj' }) : ''}
    ${proud ? sipka(140, D, 180) + sipka(L, 300, -90) + sipka(210, H, 0) + sipka(700, H, 0) + sipka(P, 170, 90) + sipka(720, D, 180) + sipka(490, D, 180) + dlouha(385, 242, 130, { c: 'z-kapalinou' }) + text(L + 24, 312, 'proud', { a: 'start', b: prou, c: 'udaj' }) : ''}
    ${smery ? `${dlouha(450, 448, 110, { b: KLAD, c: 'z-kladne' })}${text(500, 490, `Na${sup('+')}`, { b: KLAD, c: 'udaj' })}${dlouha(440, 448, -110, { b: ZAP, c: 'z-zaporne' })}${text(400, 490, `Cl${sup('−')}`, { b: ZAP, c: 'udaj' })}` : ''}
    ${popisy ? `${text(A - 22, 112, 'anoda +', { a: 'end', c: 'udaj' })}${text(K + 22, 112, 'katoda −', { a: 'start', c: 'udaj' })}` : ''}
  </svg>`;
}

// ---------- sůl a cukr ve vodě ----------
// s: 0 krystal na dně, 1 rozpuštěno
const MRIZKA = Array.from({ length: 12 }, (_, i) => ({ x: 170 + (i % 4) * 46, y: 420 - Math.floor(i / 4) * 46, d: (i + Math.floor(i / 4)) % 2 ? -1 : 1 }));
const ROZPTYL = [[90, 190], [250, 160], [395, 200], [160, 255], [320, 262], [425, 290], [85, 330], [230, 340], [355, 372], [110, 425], [250, 430], [420, 430]];
const KOSTKA = Array.from({ length: 6 }, (_, i) => ({ x: 182 + (i % 3) * 62, y: 420 - Math.floor(i / 3) * 50 })), ROZPTYL_C = [[105, 205], [255, 170], [400, 220], [160, 330], [330, 320], [390, 425]];
const cukr = (x, y) => { const q = (a, b, w) => { const p = Array.from({ length: 6 }, (_, k) => `${f1(a + w * Math.cos((k * Math.PI) / 3))} ${f1(b + w * 0.86 * Math.sin((k * Math.PI) / 3))}`); return `<path d="M${p.join('L')}Z" fill="#f4f0e4" stroke="#7a6a3c" stroke-width="4"/>`; }; return `<g class="molekula" data-x="${f1(x)}" data-y="${f1(y)}"><path d="M${f1(x - 12)} ${f1(y)}h24" stroke="#7a6a3c" stroke-width="5"/>${q(x - 16, y, 16)}${q(x + 16, y, 16)}</g>`; };
const mezi = (a, b, s) => a + (b - a) * s, hladce = (s) => s * s * (3 - 2 * s);
export function rozpousteni2d(co, s) {
  const k = hladce(s), dily = co === 'sul' ? MRIZKA.map((q, i) => ion(mezi(q.x, ROZPTYL[i][0], k), mezi(q.y, ROZPTYL[i][1], k), q.d, { r: q.d > 0 ? 17 : 23 })) : KOSTKA.map((q, i) => cukr(mezi(q.x, ROZPTYL_C[i][0], k), mezi(q.y, ROZPTYL_C[i][1], k)));
  return `<svg class="schema rozpousteni" viewBox="0 60 500 420" role="img" aria-label="${co === 'sul' ? `Sůl ve vodě: ${s < 0.5 ? 'krystal z kladných a záporných iontů' : 'volné kladné a záporné ionty'}` : `Cukr ve vodě: ${s < 0.5 ? 'krystal z molekul' : 'celé molekuly bez náboje'}`}">${kadinka(40, 80, 420, 380, 125)}${dily.join('')}</svg>`;
}

// ---------- proud v kovu a v elektrolytu: vlevo +, vpravo − ----------
export function vodic2d(co, faze) {
  const x = (u) => 78 + 604 * zbytek(u), kraj = (u) => Math.min(1, zbytek(u) / 0.06, (1 - zbytek(u)) / 0.06);
  let vnitrek;
  if (co === 'kov') {
    const mriz = [0, 1, 2].flatMap((r) => Array.from({ length: 6 }, (_, i) => `<g class="iont-kovu"><circle cx="${130 + i * 100}" cy="${66 + r * 96}" r="30" fill="#b98a5b"/><path d="M${116 + i * 100} ${66 + r * 96}h28M${130 + i * 100} ${52 + r * 96}v28" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`));
    const el = [[0.02, 114], [0.13, 22], [0.22, 212], [0.33, 116], [0.42, 304], [0.52, 208], [0.6, 22], [0.7, 118], [0.8, 212], [0.9, 302]].map(([u, y]) => ion(x(u - faze), y, -1, { r: 12, c: 'elektron', kryti: kraj(u - faze) }));
    vnitrek = `<rect x="66" y="6" width="628" height="318" rx="26" fill="#f1dfcb" stroke="${MED}" stroke-width="6"/>${mriz.join('')}${el.join('')}`;
  } else {
    const kl = [[0.05, 44], [0.3, 128], [0.55, 44], [0.8, 128], [0.42, 212], [0.92, 212], [0.15, 290], [0.65, 290]].map(([u, y]) => ion(x(u + faze), y, 1, { r: 19, kryti: kraj(u + faze) }));
    const za = [[0.16, 86], [0.42, 86], [0.72, 170], [0.95, 86], [0.2, 170], [0.5, 254], [0.85, 254], [0.35, 290]].map(([u, y]) => ion(x(u - faze), y, -1, { r: 24, kryti: kraj(u - faze) }));
    vnitrek = `<rect x="66" y="6" width="628" height="318" rx="26" fill="${VODA}" stroke="#6d8296" stroke-width="6"/>${kl.join('')}${za.join('')}`;
  }
  return `<svg class="schema vodic2d" viewBox="0 0 760 330" role="img" aria-label="${co === 'kov' ? 'Kov: ionty kovu stojí, elektrony jdou k plusu' : 'Elektrolyt: kladné ionty jdou k minusu, záporné k plusu'}">${vnitrek}${text(32, 180, '+', { c: 'znak' })}${text(728, 180, '−', { c: 'znak' })}</svg>`;
}

// ---------- pokovování klíče: vlevo měděná deska (+), vpravo klíč (−) ----------
const klic = (x, y, b, obrys) => `<g transform="translate(${x} ${y})"><path class="klic" d="M0 -78a42 42 0 1 0 .1 0M0 -58a20 20 0 1 1 -.1 0" fill="${b}" fill-rule="evenodd" stroke="${obrys}" stroke-width="5"/><path class="klic" d="M-13 2V136L0 150L13 136V122L32 116V98L13 92V78L28 72V56L13 50V2Z" fill="${b}" stroke="${obrys}" stroke-width="5" stroke-linejoin="round"/></g>`;
const micha = (a, b, k) => `rgb(${a.map((q, i) => Math.round(q + (b[i] - q) * k)).join(' ')})`;
export function pokovovani2d(kryti, faze, tece) {
  const ionty = [[0.04, 300], [0.3, 352], [0.55, 285], [0.8, 398], [0.42, 420], [0.68, 340]].map(([u, y]) => { const w = zbytek(u + faze); return ion(292 + 236 * w, y, 1, { r: 19, kryti: Math.min(1, w / 0.08, (1 - w) / 0.08) }); });
  return `<svg class="schema pokovovani" viewBox="0 0 860 560" role="img" aria-label="Pokovování klíče: měděná deska je anoda, klíč je katoda, ionty mědi jdou roztokem ke klíči">
    ${kadinka(160, 170, 500, 340, 230, '#bfe0ee')}${cara(`M250 170V60H372M446 60H580V250`)}
    <path d="M382 22V98" stroke="${ink}" stroke-width="6"/><path d="M404 40V80" stroke="${ink}" stroke-width="14"/><path d="M372 60H382M404 60H446" stroke="${ink}" stroke-width="6"/>${text(352, 36, '+', { c: 'znak' })}${text(436, 36, '−', { c: 'znak' })}
    <rect class="deska" x="226" y="150" width="${f1(48 - 10 * kryti)}" height="310" rx="4" fill="${MED}"/>${klic(580, 326, micha([174, 184, 194], [201, 114, 44], kryti), micha([110, 122, 134], [138, 70, 20], kryti))}
    ${tece ? ionty.join('') + sipka(250, 105, 90) + sipka(520, 60, 180) + text(278, 118, 'proud', { a: 'start', b: prou, c: 'udaj2' }) : ''}${sipkaText(tece)}
    ${text(142, 292, 'měděná', { a: 'end' })}${text(142, 326, 'deska', { a: 'end' })}${text(142, 370, 'anoda +', { a: 'end', c: 'udaj2' })}${text(678, 326, 'klíč', { a: 'start' })}${text(678, 370, 'katoda −', { a: 'start', c: 'udaj2' })}${text(410, 544, 'roztok síranu měďnatého')}
  </svg>`;
}
const sipkaText = (tece) => (tece ? `${dlouha(364, 480, 140, { b: KLAD, c: 'z-med' })}${text(350, 491, `Cu${sup('2+')}`, { a: 'end', b: KLAD, c: 'udaj2' })}` : '');

// ---------- využití ----------
const ramecek = (vnitrek, popis) => `<svg class="schema vyuziti2d" viewBox="0 0 460 300" role="img" aria-label="${popis}">${vnitrek}</svg>`;
export const VYUZITI = {
  hlinik: () => ramecek(`<path d="M50 110V260q0 16 16 16H394q16 0 16 -16V110" fill="#6b737c" stroke="${ink}" stroke-width="6"/><rect x="80" y="120" width="300" height="80" fill="#f2a33c"/><rect x="80" y="200" width="300" height="50" fill="#d9dee3"/>${[130, 210, 290].map((x) => `<rect x="${x}" y="30" width="44" height="130" fill="${UHLIK}"/>`).join('')}${cara('M100 30H360', ink, 8)}${text(410, 40, '+', { c: 'znak' })}${text(432, 200, '−', { c: 'znak' })}${text(230, 190, 'tavenina', { b: '#3b2200' })}${text(230, 236, 'tekutý hliník')}`, 'Výroba hliníku: uhlíkové elektrody v tavenině, na dně se sbírá tekutý hliník'),
  med: () => ramecek(`${kadinka(60, 70, 340, 200, 110, '#bfe0ee')}<path d="M112 40h52v52l-8 14l8 20l-10 22l10 24l-8 30h-40l-4 -40l6 -26l-8 -22l6 -30Z" fill="#8a5a3a"/><rect x="296" y="40" width="46" height="190" fill="${MED}"/>${dlouha(184, 190, 96, { b: KLAD, c: 'z-med' })}${text(230, 164, `Cu${sup('2+')}`, { b: KLAD, c: 'udaj2' })}${text(138, 28, '+', { c: 'znak' })}${text(319, 28, '−', { c: 'znak' })}`, 'Čištění mědi: surová měď se rozpouští, na druhé desce se vylučuje čistá'),
  kovani: () => ramecek(`<g fill="#dfe7ee" stroke="#56687c" stroke-width="6" stroke-linejoin="round"><rect x="142" y="84" width="26" height="40"/><rect x="92" y="60" width="126" height="30" rx="15"/></g><path d="M180 164H246Q292 164 292 210V222" fill="none" stroke="#56687c" stroke-width="50"/><path d="M180 164H246Q292 164 292 210V222" fill="none" stroke="#dfe7ee" stroke-width="38"/><rect x="120" y="118" width="70" height="148" rx="10" fill="#dfe7ee" stroke="#56687c" stroke-width="6"/><rect x="262" y="218" width="60" height="18" rx="5" fill="#dfe7ee" stroke="#56687c" stroke-width="6"/><path d="M138 136v112M204 156h40q20 2 32 16M112 72h70" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><rect x="92" y="266" width="126" height="18" rx="6" fill="#8b97a3"/><path d="M292 246q12 18 12 27a12 12 0 0 1 -24 0q0 -9 12 -27" fill="#5fa8d8"/>`, 'Pokovování: lesklý chromovaný kohoutek'),
  akumulator: () => ramecek(`<rect x="50" y="90" width="360" height="180" rx="10" fill="#2b3a4b"/><rect x="66" y="124" width="328" height="130" fill="${VODA}"/>${Array.from({ length: 6 }, (_, i) => `<g class="clanek"><rect x="${74 + i * 54.6}" y="138" width="14" height="108" fill="#7b4a2c"/><rect x="${98 + i * 54.6}" y="138" width="14" height="108" fill="#8b97a3"/></g>${i ? `<path d="M${66 + i * 54.7} 124V254" stroke="#2b3a4b" stroke-width="6"/>` : ''}`).join('')}<rect x="86" y="62" width="44" height="30" fill="#b8322a"/><rect x="330" y="62" width="44" height="30" fill="#59636e"/>${text(108, 50, '+', { c: 'znak' })}${text(352, 50, '−', { c: 'znak' })}`, 'Olověný akumulátor v řezu: šest článků, v každém dvě desky a kyselina'),
};

// ---------- na co dát pozor ----------
const zakaz = (vnitrek, popis) => `<svg class="schema pozor2d" viewBox="0 0 300 220" role="img" aria-label="${popis}">${vnitrek}${cara('M24 200L276 20', '#c62828', 13)}</svg>`;
const kapka = (x, y, v = 1) => `<path d="M0 -20q15 19 15 28a15 15 0 0 1 -30 0q0 -9 15 -28" fill="#2f86c9" transform="translate(${x} ${y}) scale(${v})"/>`;
const plamen = (x, y, v) => `<path d="M0 0q-40 -10 -32 -50q4 -22 20 -38q0 20 12 24q2 -30 -6 -50q44 24 42 74q0 34 -36 40Z" fill="#e8590c" transform="translate(${x} ${y}) scale(${v})"/><path d="M0 0q-20 -8 -14 -28q6 -14 14 -24q18 20 16 34q-2 14 -16 18Z" fill="#ffc83d" transform="translate(${x} ${y}) scale(${v})"/>`;
export const POZOR = {
  ruce: () => zakaz(`<rect x="196" y="56" width="84" height="108" rx="12" fill="#fff" stroke="${ink}" stroke-width="6"/><rect x="216" y="82" width="44" height="56" rx="8" fill="#e6edf5" stroke="${ink}" stroke-width="5"/><g fill="#eebf98" stroke="${ink}" stroke-width="5" stroke-linejoin="round"><path d="M16 92H96V152H16Z"/><rect x="84" y="80" width="78" height="84" rx="20"/><rect x="126" y="86" width="94" height="24" rx="12"/><rect x="126" y="112" width="44" height="18" rx="9"/><rect x="124" y="130" width="42" height="18" rx="9"/><rect x="118" y="147" width="38" height="17" rx="8"/></g>${kapka(58, 186)}${kapka(108, 194, 0.8)}${kapka(150, 190, 0.7)}`, 'Mokrou ruku nedávej na vypínač'),
  vana: () => zakaz(`<path d="M22 118H278q0 78 -56 78H78q-56 0 -56 -78Z" fill="#fff" stroke="${ink}" stroke-width="6"/><path d="M34 128H266q-2 24 -12 38H46q-10 -14 -12 -38" fill="#9fd0ee"/><path d="M70 196v14M230 196v14" stroke="${ink}" stroke-width="8"/><path d="M110 24h70q26 0 26 24t-26 24h-22l-8 38h-24l8 -40h-24Z" fill="#7a5ea8" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/><path d="M138 110q4 26 -40 22t-60 -42" fill="none" stroke="${ink}" stroke-width="5"/>`, 'Fén nepatří k vaně'),
  hasit: () => zakaz(`<rect x="146" y="120" width="130" height="80" rx="8" fill="#59636e" stroke="${ink}" stroke-width="6"/><path d="M164 142h54M164 160h54M164 178h54" stroke="#fff" stroke-width="6"/>${plamen(206, 122, 0.95)}${cara('M75 82Q134 76 158 112', '#2f86c9', 14)}<g transform="translate(82 50) rotate(108)" stroke="${ink}" stroke-width="5" stroke-linejoin="round"><path d="M-34 0L-23 66H23L34 0Z" fill="#8b97a3"/><ellipse rx="34" ry="9" fill="#5aa6dc"/></g>${kapka(172, 128, 0.6)}`, 'Hořící elektrický přístroj nehas vodou'),
};
