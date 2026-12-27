import { okamzite, cislo } from './vypocet.js';
const ink = 'var(--inkoust)', NB = '\u00a0';
const sipka = (x1, x2, y) => `<path d="M${x1 + 14} ${y}H${x2 - 14}" stroke="${ink}" stroke-width="4"/><path d="M${x1 + 19} ${y - 9}L${x1 + 2} ${y}L${x1 + 19} ${y + 9}ZM${x2 - 19} ${y - 9}L${x2 - 2} ${y}L${x2 - 19} ${y + 9}Z" fill="${ink}"/>`;
const krivka = (fce, x, w, n = 240) => Array.from({ length: n + 1 }, (_, i) => `${i ? 'L' : 'M'}${(x + (i / n) * w).toFixed(1)} ${fce(i / n).toFixed(1)}`).join('');

// Graf střídavého napětí nebo proudu. Maximum `um`, frekvence `f`, vodorovně `okno` sekund s popisky po `krok`.
// osaU: popisky vlevo [{ h: hodnota, t: text, ef: je efektivní? }], perioda: text u šipky mezi vrcholy, bod: čas vyznačeného bodu
export function graf({ um, f, okno, krok, rozsah = um, osaU = [], ms = true, co = 'napětí', perioda, bod, casy: sCasy = true, vyska = 430, w = 650, x = 150, popis = '' }) {
  const v = (vyska - 150) / 2, y = 74 + v, X = (t) => x + (t / okno) * w, Y = (u) => y - (u / rozsah) * v;
  const casy = Array.from({ length: Math.round(okno / krok) + 1 }, (_, i) => i * krok), T = 1 / f, dole = y + v + 14;
  const cas = (t, i) => `${cislo(ms ? t * 1000 : t, 3)}${i === casy.length - 1 ? `${NB}${ms ? 'ms' : 's'}` : ''}`;
  return `<svg class="schema prubeh" viewBox="0 0 ${x + w + 100} ${vyska}" role="img" aria-label="${popis || `Graf: střídavé ${co}, sinusovka`}">
    ${casy.slice(1).map((t) => `<path d="M${X(t)} ${y - v}V${dole}" stroke="var(--g-sit)" stroke-width="3"/>`).join('')}
    ${osaU.map(({ h, ef }) => `<path d="M${x} ${Y(h)}H${x + w}" stroke="${ef ? 'var(--prim)' : 'var(--g-sit)'}" stroke-width="${ef ? 5 : 3}"${ef ? ' stroke-dasharray="16 10"' : ''}/>`).join('')}
    <path d="M${x} ${dole}V46M${x} ${y}H${x + w + 50}" stroke="${ink}" stroke-width="4"/><path d="M${x - 9} 52L${x} 34L${x + 9} 52ZM${x + w + 46} ${y - 9}L${x + w + 64} ${y}L${x + w + 46} ${y + 9}Z" fill="${ink}"/>
    <path class="krivka" d="${krivka((k) => Y(okamzite(um, f, k * okno)), x, w)}" fill="none" stroke="var(--sek)" stroke-width="8" stroke-linejoin="round"/>
    ${osaU.map(({ h, t, ef }) => `<text x="${x - 16}" y="${Y(h) + 9}" text-anchor="end" fill="${ef ? 'var(--prim)' : ink}">${t}</text>`).join('')}<text x="${x - 16}" y="${y + 9}" text-anchor="end" fill="${ink}">0</text>
    <text x="${x}" y="24" text-anchor="middle" fill="var(--sek)">${co}</text><text x="${x + w + 62}" y="${y - 20}" text-anchor="end" fill="${ink}">čas</text>
    ${!sCasy ? '' : casy.map((t, i) => `<text x="${X(t)}" y="${dole + 32}" text-anchor="middle" fill="${ink}">${cas(t, i)}</text>`).join('')}
    ${perioda ? `<path d="M${X(T / 4)} ${Y(um) - 8}V36M${X(1.25 * T)} ${Y(um) - 8}V36" stroke="${ink}" stroke-width="3" stroke-dasharray="7 6"/>${sipka(X(T / 4), X(1.25 * T), 46)}<text x="${X(0.75 * T)}" y="30" text-anchor="middle" fill="${ink}">${perioda}</text>` : ''}
    ${bod === undefined ? '' : `<g class="bod"><path d="M${X(bod)} ${y}V${Y(okamzite(um, f, bod))}" stroke="${ink}" stroke-width="4" stroke-dasharray="4 7"/><circle cx="${X(bod)}" cy="${Y(okamzite(um, f, bod))}" r="13" fill="var(--sek)" stroke="#fff" stroke-width="4"/></g>`}
  </svg>`;
}
// popisky maxima a efektivní hodnoty na obou stranách osy
export const osa = (um, uef, j = 'V') => [...(um ? [{ h: um, t: `${cislo(um)}${NB}${j}` }, { h: -um, t: `−${cislo(um)}${NB}${j}` }] : []), ...(uef ? [{ h: uef, t: `${cislo(uef)}${NB}${j}`, ef: true }] : [])];

// Kresba digitálního přístroje: střed x, horní okraj y
const mericak = (x, y, hodnota, jednotka) => `<rect x="${x - 125}" y="${y}" width="250" height="350" rx="26" fill="#33404f"/><rect x="${x - 103}" y="${y + 26}" width="206" height="104" rx="8" fill="#eaf1e2"/><text x="${x + 88}" y="${y + 100}" text-anchor="end" fill="${ink}" class="displej">${hodnota}${NB}${jednotka}</text>
  <circle cx="${x}" cy="${y + 236}" r="54" fill="#111a25" stroke="#8594a6" stroke-width="5"/><path d="M${x} ${y + 236}L${x - 30} ${y + 192}" stroke="#fff" stroke-width="11" stroke-linecap="round"/><text x="${x - 76}" y="${y + 180}" text-anchor="middle" fill="#fff" class="volba">V~</text><text x="${x + 76}" y="${y + 180}" text-anchor="middle" fill="#fff" class="volba">A~</text>
  <circle cx="${x - 40}" cy="${y + 322}" r="13" fill="#0c1118" stroke="#8594a6" stroke-width="4"/><circle cx="${x + 40}" cy="${y + 322}" r="13" fill="#c0392b" stroke="#8594a6" stroke-width="4"/>`;
export const OTAZKA = `<svg class="schema" viewBox="0 0 1240 430" role="img" aria-label="Graf napětí v zásuvce, které kmitá mezi 325 a minus 325 volty, a voltmetr, který ukazuje 230 voltů">
  <svg x="0" y="0" width="900" height="430" viewBox="0 0 900 430">${graf({ um: 325, f: 50, okno: 0.06, krok: 0.01, osaU: osa(325) }).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>${mericak(1090, 40, '230', 'V~')}</svg>`;

// Výkon žárovky na střídavém napětí: nahoře napětí, dole výkon a jeho průměr. krok 1 = výkon, 2 = průměr s vyplněným údolím
export function vykonovy(krok) {
  const x = 150, w = 650, f = 50, okno = 0.04, X = (t) => x + (t / okno) * w, s = (k) => Math.sin(2 * Math.PI * f * k * okno), y1 = 118, v1 = 80, y2 = 660, v2 = 340, T = 1 / f;
  const plocha = (od, kam, hore) => { const n = 40, b = Array.from({ length: n + 1 }, (_, i) => { const t = od + ((kam - od) * i) / n; return `${X(t).toFixed(1)} ${(y2 - s(t / okno) ** 2 * v2).toFixed(1)}`; }); return b.join('L'); };
  // kopce nad polovinou se posunou o čtvrt periody a překlopí dolů, přesně do údolí (krajní údolí jsou v okně jen napůl)
  const pul = y2 - v2 / 2, posun = X(T / 4) - X(0), kopce = [-1, 0, 1, 2, 3].map((i) => plocha(T / 8 + (i * T) / 2, (3 * T) / 8 + (i * T) / 2));
  const pod = krivka((k) => y2 - Math.min(0.5, s(k) ** 2) * v2, x, w);
  return `<svg class="schema prubeh" viewBox="0 0 900 690" role="img" aria-label="Nahoře napětí, dole výkon žárovky. Výkon je stále nad osou, jeho průměr je polovina maxima">
    <path d="M${x} 206V26M${x} ${y1}H${x + w + 40}" stroke="${ink}" stroke-width="4"/><path d="${krivka((k) => y1 - s(k) * v1, x, w)}" fill="none" stroke="var(--sek)" stroke-width="7"/>
    <text x="${x - 16}" y="52" text-anchor="end" fill="var(--sek)">napětí</text><text x="${x - 16}" y="${y1 + 9}" text-anchor="end" fill="${ink}">0</text><text x="${x + w + 62}" y="${y1 - 18}" text-anchor="end" fill="${ink}">čas</text>
    ${krok < 1 ? '' : `${[1, 2, 3, 4].map((i) => `<path d="M${X((i * T) / 2)} ${y1}V${y2}" stroke="var(--g-sit)" stroke-width="3"/>`).join('')}<path d="M${x} ${y2 + 14}V268M${x} ${y2}H${x + w + 40}" stroke="${ink}" stroke-width="4"/>
    <path d="${pod}V${y2}H${x}Z" fill="var(--proud)" fill-opacity=".2"/>
    ${krok < 2 ? `<g fill="var(--prim)" fill-opacity=".34">${kopce.slice(1).map((d) => `<path d="M${d}Z"/>`).join('')}</g>` : `<clipPath id="okno-vykonu"><path d="M${x} ${y2 - v2 - 10}H${x + w}V${y2 + 4}H${x}Z"/></clipPath><g clip-path="url(#okno-vykonu)"><g class="kopce" style="--dx: ${posun.toFixed(1)}px; --dy: ${(2 * pul).toFixed(1)}px" transform="translate(${posun.toFixed(1)} ${(2 * pul).toFixed(1)}) scale(1 -1)" fill="var(--prim)" fill-opacity=".34">${kopce.map((d) => `<path d="M${d}Z"/>`).join('')}</g></g>`}
    <path class="vykon" d="${krivka((k) => y2 - s(k) ** 2 * v2, x, w)}" fill="none" stroke="var(--proud)" stroke-width="8" stroke-linejoin="round"/>
    <text x="${x - 16}" y="284" text-anchor="end" fill="var(--proud)">výkon</text><text x="${x - 16}" y="${y2 - v2 + 10}" text-anchor="end" fill="${ink}">max</text><text x="${x - 16}" y="${y2 + 9}" text-anchor="end" fill="${ink}">0</text><text x="${x + w + 62}" y="${y2 - 18}" text-anchor="end" fill="${ink}">čas</text>`}
    ${krok < 2 ? '' : `<path d="M${x} ${y2 - v2 / 2}H${x + w}" stroke="var(--prim)" stroke-width="6"/><text x="${x - 16}" y="${y2 - v2 / 2 + 9}" text-anchor="end" fill="var(--prim)">polovina</text>`}
  </svg>`;
}

// Elektrotechnické schéma: ampérmetr v řadě se žárovkou, voltmetr vedle ní
const znacka = (x, y, t, b = ink) => `<circle cx="${x}" cy="${y}" r="38" fill="#fff" stroke="${b}" stroke-width="6"/><text x="${x}" y="${y + 13}" text-anchor="middle" fill="${b}" class="vznak">${t}</text>`;
const zarovka = (x, y, jas = 0) => `<circle cx="${x}" cy="${y}" r="38" fill="${jas ? `rgb(255 208 64 / ${jas.toFixed(2)})` : '#fff'}" stroke="${ink}" stroke-width="6"/><path d="M${x - 27} ${y - 27}L${x + 27} ${y + 27}M${x + 27} ${y - 27}L${x - 27} ${y + 27}" stroke="${ink}" stroke-width="6"/>`;
export const zapojeni = ({ jas = 0, u = '', i = '' } = {}) => `<svg class="schema nahradni" viewBox="0 0 640 430" role="img" aria-label="Schéma: zdroj střídavého napětí, ampérmetr v řadě se žárovkou, voltmetr připojený vedle žárovky">
  <path d="M80 150V80H420V210M420 210V340H80V280" fill="none" stroke="${ink}" stroke-width="6"/><path d="M420 120H560V300H420" fill="none" stroke="var(--sek)" stroke-width="6"/><circle cx="420" cy="120" r="9" fill="${ink}"/><circle cx="420" cy="300" r="9" fill="${ink}"/>
  <circle cx="80" cy="160" r="10" fill="#fff" stroke="${ink}" stroke-width="5"/><circle cx="80" cy="270" r="10" fill="#fff" stroke="${ink}" stroke-width="5"/><text x="80" y="232" text-anchor="middle" fill="${ink}" class="vznak">~</text>
  ${znacka(250, 80, 'A', 'var(--proud)')}${zarovka(420, 210, jas)}${znacka(560, 210, 'V', 'var(--sek)')}
  <text x="250" y="160" text-anchor="middle" fill="var(--proud)">${i || 'v řadě'}</text><text x="560" y="336" text-anchor="middle" fill="var(--sek)" class="podtext">${u || ''}</text></svg>`;
export const dveZarovky = (jasL, jasP, popisL, popisP) => `<svg class="schema nahradni" viewBox="0 0 640 330" role="img" aria-label="Dvě stejné žárovky, vlevo na střídavém, vpravo na stejnosměrném napětí">
  ${[[160, jasL, '~', popisL], [480, jasP, '=', popisP]].map(([x, j, z, p]) => `<path d="M${x - 14} 230H${x - 90}V90H${x + 90}V230H${x + 14}" fill="none" stroke="${ink}" stroke-width="6"/><circle cx="${x - 14}" cy="230" r="10" fill="#fff" stroke="${ink}" stroke-width="5"/><circle cx="${x + 14}" cy="230" r="10" fill="#fff" stroke="${ink}" stroke-width="5"/><text x="${x}" y="212" text-anchor="middle" fill="${ink}" class="vznak">${z}</text>${zarovka(x, 90, j)}<text x="${x}" y="300" text-anchor="middle" fill="${ink}">${p}</text>`).join('')}</svg>`;

// Stejná konvice na nižším a na vyšším napětí: tloušťka vodiče odpovídá proudu
export function konvice(radky) {
  return `<svg class="schema" viewBox="0 0 900 ${radky.length * 250}" role="img" aria-label="Varná konvice 2 000 W: na 120 voltech teče proud 16,7 ampéru, na 230 voltech 8,7 ampéru">${radky.map(({ u, i }, k) => { const y = 130 + k * 250, d = i * 2.2; return `
    <rect x="20" y="${y - 66}" width="132" height="132" rx="16" fill="#f4f7fa" stroke="${ink}" stroke-width="5"/><circle cx="86" cy="${y}" r="48" fill="#dfe6ee" stroke="${ink}" stroke-width="4"/><circle cx="66" cy="${y}" r="8" fill="${ink}"/><circle cx="106" cy="${y}" r="8" fill="${ink}"/><circle cx="86" cy="${y - 30}" r="6" fill="#fff" stroke="${ink}" stroke-width="3"/>
    <path d="M154 ${y}H672" stroke="var(--proud)" stroke-width="${d.toFixed(1)}"/>
    <text x="176" y="${y - 38}" fill="var(--sek)" class="velke">${u}${NB}V</text><text x="655" y="${y - 38}" text-anchor="end" fill="var(--proud)" class="velke">${cislo(i)}${NB}A</text>
    <path d="M676 ${y + 72}L692 ${y - 60}H818L834 ${y + 72}Z" fill="#dfe6ee" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/><path d="M824 ${y - 38}C882 ${y - 44} 886 ${y + 40} 832 ${y + 42}" fill="none" stroke="${ink}" stroke-width="9"/><path d="M732 ${y - 69}H778" stroke="${ink}" stroke-width="10" stroke-linecap="round"/><text x="755" y="${y + 18}" text-anchor="middle" fill="${ink}" class="male">2${NB}000${NB}W</text>`; }).join('')}</svg>`;
}
