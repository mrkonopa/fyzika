import { NB } from './vypocet.js';
const ink = 'var(--inkoust)', prou = 'var(--proud)', nap = 'var(--sek)';
export const text = (x, y, t, { b = ink, a = 'middle', c = '' } = {}) => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${b}"${c ? ` class="${c}"` : ''}>${t}</text>`;
const cara = (d, b = ink, w = 6) => `<path d="${d}" fill="none" stroke="${b}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const uzel = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="${ink}"/>`;

// ---------- schematické značky, střed v bodě x, y ----------
// baterie: dlouhá tenká čára je +, krátká tlustá −. smer −1 = obrácená
export const zBaterie = (x, y, { smer = 1, znaky = true } = {}) => `<g class="z-baterie" data-smer="${smer}"><path d="M${x - 9 * smer} ${y - 38}V${y + 38}" stroke="${ink}" stroke-width="6"/><path d="M${x + 11 * smer} ${y - 20}V${y + 20}" stroke="${ink}" stroke-width="14"/>${znaky ? text(x - 36 * smer, y - 22, '+', { c: 'vznak' }) + text(x + 38 * smer, y - 22, '−', { c: 'vznak' }) : ''}</g>`;
export const zSpinac = (x, y, sepnuto) => `<g class="z-spinac" data-sepnuto="${+sepnuto}">${cara(sepnuto ? `M${x - 34} ${y}H${x + 34}` : `M${x + 34} ${y}L${x - 24} ${y - 40}`)}<circle cx="${x - 34}" cy="${y}" r="8" fill="${ink}"/><circle cx="${x + 34}" cy="${y}" r="8" fill="${ink}"/></g>`;
export const zZarovka = (x, y, jas = 0) => `<g class="z-zarovka"><circle cx="${x}" cy="${y}" r="38" fill="${jas > 0.02 ? `rgb(255 208 64 / ${jas.toFixed(2)})` : '#fff'}" stroke="${ink}" stroke-width="6"/><path d="M${x - 27} ${y - 27}L${x + 27} ${y + 27}M${x + 27} ${y - 27}L${x - 27} ${y + 27}" stroke="${ink}" stroke-width="6"/></g>`;
export const zPristroj = (x, y, co) => `<g class="z-pristroj" data-co="${co}"><circle cx="${x}" cy="${y}" r="38" fill="#fff" stroke="${co === 'A' ? prou : nap}" stroke-width="6"/>${text(x, y + 14, co, { b: co === 'A' ? prou : nap, c: 'vznak' })}</g>`;
export const zRezistor = (x, y) => `<rect x="${x - 45}" y="${y - 18}" width="90" height="36" fill="#fff" stroke="${ink}" stroke-width="6"/>`;
const sipka = (x, y, uhel) => `<path class="z-sipka" data-uhel="${uhel}" d="M-14 -13L14 0L-14 13Z" fill="${prou}" transform="translate(${x} ${y}) rotate(${uhel})"/>`;

// Schéma celého obvodu, rozmístěné stejně jako 3D model: nahoře baterie a spínač, vpravo žárovka, dole přístroj v řadě, úplně vpravo přístroj vedle žárovky.
// dily: kolik dílů už je nakreslených (1 zdroj, 2 žárovka, 3 spínač, 4 vodiče)
const L = 70, P = 470, H = 90, D = 390, V = 620, YZ = 240, XB = 180, XS = 350, XA = 270, U1 = 160, U2 = 320;
export function obvod2d({ dily = 4, sepnuto = true, rada = '', vedle = '', vada = '', i = 0, vedlejsi = 0, jas = 0, udaje = {}, popisy = {}, popis = '', sirka = vedle ? 720 : 560, sZarovkou = dily > 1 } = {}) {
  const tece = Math.abs(i) > 0.01, zpet = i < 0 ? 180 : 0, druhy = Math.abs(vedlejsi) > 0.01, bat = vada !== 'baterie', hrana = (co) => (co ? 38 : 0);
  const dole = vada === 'vodic' ? `M${XB - 9} ${H}H${L}V${D}H${XA - 45}M${XA + 45} ${D}H${P}V${YZ + 38}` : rada ? `M${XB - 9} ${H}H${L}V${D}H${XA - 38}M${XA + 38} ${D}H${P}V${YZ + 38}` : `M${XB - 9} ${H}H${L}V${D}H${P}V${YZ + 38}`;
  const vodice = dily < 4 ? '' : `<g class="vodice">${cara(`${dole}M${P} ${YZ - 38}V${H}H${XS + 34}M${XS - 34} ${H}H${XB + 11}`)}</g>`;
  const pod = popisy.rada ?? (udaje.rada || ''), vedleT = popisy.vedle ?? (udaje.vedle || '');
  return `<svg class="schema obvod2d" viewBox="0 -14 ${sirka} 494" role="img" aria-label="${popis || `Schéma obvodu: baterie, spínač, žárovka${rada ? `, v řadě ${rada === 'A' ? 'ampérmetr' : 'voltmetr'}` : ''}${vedle ? `, vedle žárovky ${vedle === 'A' ? 'ampérmetr' : 'voltmetr'}` : ''}`}">
    ${vodice}${vedle ? `<g class="vedle">${cara(`M${P} ${U1}H${V}V${YZ - 38}M${V} ${YZ + 38}V${U2}H${P}`, vedle === 'V' ? nap : prou)}${uzel(P, U1)}${uzel(P, U2)}</g>${zPristroj(V, YZ, vedle)}` : ''}
    ${tece ? sipka(L, 250, zpet + 90) + sipka(rada || vada ? 400 : 270, D, zpet) + (rada ? sipka(145, D, zpet) : '') + sipka(P, 122, zpet - 90) + (druhy ? sipka(545, U2, zpet) + sipka(545, U1, zpet + 180) : '') : ''}
    ${dily > 0 && bat ? zBaterie(XB, H, { smer: vada === 'obraceni' ? -1 : 1 }) : ''}${sZarovkou ? zZarovka(P, YZ, jas) : ''}${dily > 2 ? zSpinac(XS, H, sepnuto) : ''}${rada && dily > 3 ? zPristroj(XA, D, rada) : ''}
    ${popisy.baterie ? text(XB, 24, popisy.baterie, { b: nap, c: 'udaj' }) : ''}${popisy.zarovka ? text(P - 56, YZ + 12, popisy.zarovka, { a: 'end', c: 'udaj' }) : ''}${pod ? text(XA, D + 74, pod, { b: rada === 'V' ? nap : prou, c: 'udaj' }) : ''}${vedleT ? text(V + 90, U2 + 60, vedleT, { a: 'end', b: vedle === 'A' ? prou : nap, c: 'udaj' }) : ''}
  </svg>`;
}

// Značka samotná do seznamu
const znacka = (co, w = 150) => `<svg class="schema" viewBox="${75 - w / 2} 0 ${w} 100" aria-hidden="true">${co}</svg>`;
export const ZNACKY = {
  baterie: znacka(cara('M8 56H64M88 56H142') + zBaterie(75, 56, { znaky: false })), zarovka: znacka(cara('M8 50H37M113 50H142') + zZarovka(75, 50)), spinac: znacka(cara('M8 66H41M109 66H142') + zSpinac(75, 66, false)),
  vodic: znacka(cara('M8 50H142')), rezistor: znacka(cara('M8 50H30M120 50H142') + zRezistor(75, 50)), ampermetr: znacka(cara('M8 50H37M113 50H142', prou) + zPristroj(75, 50, 'A')), voltmetr: znacka(cara('M8 50H37M113 50H142', nap) + zPristroj(75, 50, 'V')),
};

// ---------- vodič zblízka ----------
// Kladné ionty stojí, elektrony se posouvají od − k +. Čím větší odpor, tím víc překážek (jen pro představu).
const nahoda = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const ionty = (n, w) => Array.from({ length: n }, (_, j) => [90 + ((j + 0.5) / n) * (w - 180) + (nahoda(j) - 0.5) * 30, 62 + ((j * 2) % 5) * 34]);
const ELEKTRONU = 12;
export function vodic2d({ r = 6, faze = 0, w = 1000, tece = true } = {}) {
  const pr = ionty(Math.round(r), w), od = 12, delka = w - 24;
  const el = Array.from({ length: ELEKTRONU }, (_, j) => {
    const x = od + ((((j + 0.3 * nahoda(j + 40)) / ELEKTRONU - faze) % 1) + 1) % 1 * delka; let y = 48 + nahoda(j + 7) * 164;
    for (const [ix, iy] of pr) { const d = Math.exp(-(((x - ix) / 34) ** 2)), s = y - iy || 1; if (Math.abs(s) < 44) y += Math.sign(s) * (44 - Math.abs(s)) * d; }
    return [x, Math.max(40, Math.min(220, y))];
  });
  return `<svg class="schema vodic2d" viewBox="-60 -62 ${w + 120} 316" role="img" aria-label="Vodič zblízka: elektrony se posouvají mezi kladnými ionty od záporného pólu ke kladnému">
    <clipPath id="uvnitr"><rect x="30" y="20" width="${w - 60}" height="220" rx="26"/></clipPath><rect x="30" y="20" width="${w - 60}" height="220" rx="26" fill="#f6e3d3"/>
    ${pr.map(([x, y]) => `<g class="iont"><circle cx="${x.toFixed(1)}" cy="${y}" r="23" fill="#c9722c"/><path d="M${(x - 10).toFixed(1)} ${y}h20M${x.toFixed(1)} ${y - 10}v20" stroke="#fff" stroke-width="5"/></g>`).join('')}
    <g clip-path="url(#uvnitr)">${el.map(([x, y]) => `<g class="elektron" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="15" fill="#1450ab"/><path d="M-7 0h14" stroke="#fff" stroke-width="5"/></g>`).join('')}</g><rect x="30" y="20" width="${w - 60}" height="220" rx="26" fill="none" stroke="#b8621f" stroke-width="6"/>
    ${text(-22, 146, '+', { c: 'pol' })}${text(w + 22, 146, '−', { c: 'pol' })}${tece ? `<g class="smer"><path d="M330 -20H656" stroke="${prou}" stroke-width="9"/><path d="M650 -40L686 -20L650 0Z" fill="${prou}"/>${text(300, -7, 'I', { b: prou, c: 'velp' })}</g>` : ''}</svg>`;
}

// ---------- obrázky k veličinám ----------
const clanek = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-150" y="-18" width="14" height="36" rx="4" fill="#8b97a3"/><rect x="-138" y="-46" width="100" height="92" rx="10" fill="#c98a2b"/><path d="M-46 -46H128a10 10 0 0 1 10 10V36a10 10 0 0 1-10 10H-46Z" fill="#2b3a4b"/><path d="M-106 0h36M-88 -18v36M70 0h36" stroke="#fff" stroke-width="9"/></g>`;
const elektron = (x, y) => `<circle cx="${x}" cy="${y}" r="16" fill="#1450ab"/><path d="M${x - 8} ${y}h16" stroke="#fff" stroke-width="5"/>`;
const plus = (x, y) => `<circle cx="${x}" cy="${y}" r="24" fill="#c9722c"/><path d="M${x - 11} ${y}h22M${x} ${y - 11}v22" stroke="#fff" stroke-width="5"/>`;
const trubka = (y, v) => `<rect x="10" y="${y}" width="400" height="${v}" rx="20" fill="#f6e3d3" stroke="#b8621f" stroke-width="5"/>`;
const pohyb = (x1, x2, y) => `<path d="M${x1} ${y}H${x2 + 16}" stroke="${ink}" stroke-width="7"/><path d="M${x2 + 24} ${y - 14}L${x2} ${y}L${x2 + 24} ${y + 14}Z" fill="${ink}"/>`;
export const VELICINY = {
  napeti: `<svg class="schema" viewBox="0 0 420 250" role="img" aria-label="Baterie, mezi jejím kladným a záporným pólem je napětí 1,5 voltu">${clanek(212, 175)}<path d="M62 120V62H364V120" fill="none" stroke="${nap}" stroke-width="6"/><path d="M48 104L62 126L76 104ZM350 104L364 126L378 104Z" fill="${nap}"/><rect x="138" y="32" width="150" height="58" fill="#fff"/>${text(213, 76, `1,5${NB}V`, { b: nap, c: 'udaj' })}</svg>`,
  proud: `<svg class="schema" viewBox="0 0 420 250" role="img" aria-label="Elektrony procházejí průřezem vodiče">${trubka(80, 110)}${[[60, 112], [130, 160], [262, 116], [330, 158], [372, 108]].map((q) => elektron(...q)).join('')}<path d="M206 56V214" stroke="${ink}" stroke-width="6" stroke-dasharray="12 9"/>${pohyb(300, 118, 40)}</svg>`,
  odpor: `<svg class="schema" viewBox="0 0 420 250" role="img" aria-label="Elektron se ve vodiči odráží od kladných iontů">${trubka(60, 150)}${[[62, 100], [148, 172], [212, 92], [290, 174], [356, 100]].map((q) => plus(...q)).join('')}<path d="M382 172L328 146L258 112L182 146L112 122" fill="none" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/><path d="M118 108L92 114L110 135Z" fill="${ink}"/>${elektron(384, 173)}</svg>`,
};

// ---------- obrázky na úvod ----------
export const OTAZKA = {
  baterie: `<svg class="schema" viewBox="0 0 360 330" role="img" aria-label="Tužková baterie">${clanek(186, 170, 1.05)}</svg>`,
  auto: `<svg class="schema" viewBox="0 0 360 330" role="img" aria-label="Akumulátor z auta s kladným a záporným pólem"><rect x="70" y="66" width="44" height="40" rx="6" fill="#8b97a3"/><rect x="246" y="66" width="44" height="40" rx="6" fill="#8b97a3"/><rect x="30" y="100" width="300" height="180" rx="14" fill="#2b3a4b"/><path d="M30 114a14 14 0 0 1 14 -14H316a14 14 0 0 1 14 14V144H30Z" fill="#1b2735"/><path d="M76 122h32M92 106v32" stroke="#ff8a80" stroke-width="9"/><path d="M252 122h32" stroke="#fff" stroke-width="9"/><rect x="66" y="170" width="228" height="78" rx="8" fill="#fff"/><path d="M194 178L150 214H178L166 242L212 204H183Z" fill="#e0a800"/></svg>`,
  zasuvka: `<svg class="schema" viewBox="0 0 360 330" role="img" aria-label="Zásuvka ve zdi"><rect x="50" y="34" width="260" height="260" rx="26" fill="#fff" stroke="#8594a6" stroke-width="7"/><circle cx="180" cy="164" r="98" fill="#eef2f6" stroke="#8594a6" stroke-width="7"/><circle cx="136" cy="176" r="15" fill="#15233b"/><circle cx="224" cy="176" r="15" fill="#15233b"/><circle cx="180" cy="102" r="14" fill="#c9ced3" stroke="#59636e" stroke-width="6"/></svg>`,
};

// ---------- konvice a LED žárovka ----------
export const KONVICE = '<svg class="schema" viewBox="0 0 300 300" role="img" aria-label="Rychlovarná konvice"><path d="M84 70H210L232 246H62Z" fill="#c9ced3" stroke="#59636e" stroke-width="7" stroke-linejoin="round"/><path d="M84 78L46 104L74 128" fill="#c9ced3" stroke="#59636e" stroke-width="7" stroke-linejoin="round"/><path d="M213 92H262V204H228" fill="none" stroke="#2b3a4b" stroke-width="20" stroke-linejoin="round"/><path d="M96 70Q147 34 198 70Z" fill="#2b3a4b"/><rect x="137" y="30" width="20" height="18" rx="6" fill="#2b3a4b"/><rect x="46" y="250" width="204" height="26" rx="8" fill="#2b3a4b"/><rect x="132" y="118" width="30" height="100" rx="12" fill="#fff" stroke="#59636e" stroke-width="5"/><rect x="137" y="150" width="20" height="63" rx="8" fill="#6aa5de"/></svg>';
export const LEDZAROVKA = '<svg class="schema" viewBox="0 0 300 300" role="img" aria-label="LED žárovka"><path d="M150 24C92 24 60 66 60 112C60 150 84 170 96 196H204C216 170 240 150 240 112C240 66 208 24 150 24Z" fill="#fff3c4" stroke="#59636e" stroke-width="7"/><path d="M96 196H204L190 236H110Z" fill="#eef2f6" stroke="#59636e" stroke-width="7" stroke-linejoin="round"/><rect x="114" y="236" width="72" height="34" fill="#8b97a3"/><path d="M114 248H186M114 260H186" stroke="#59636e" stroke-width="4"/><rect x="134" y="270" width="32" height="14" rx="4" fill="#2b3a4b"/></svg>';
