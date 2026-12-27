// Vlastní kresby. Velikosti nejsou ve správném poměru.
const ink = 'var(--inkoust)', sv = '#e6edf5', st = '#aeb8c2', tm = '#59636e';

// malá značka transformátoru: jádro a dvě cívky; vic = na které straně je víc závitů
const trafo = (x, y, vic, m = 1) => {
  const c = (s, n, b) => { let d = ''; for (let i = 0; i < n; i++) d += `M${s * 34} ${(i - (n - 1) / 2) * 9 + 3} L${s * 14} ${(i - (n - 1) / 2) * 9 - 3} `; return `<path d="${d}" stroke="${b}" stroke-width="5" stroke-linecap="round" fill="none"/>`; };
  return `<g transform="translate(${x} ${y}) scale(${m})"><path fill-rule="evenodd" fill="${st}" stroke="${tm}" stroke-width="1.5" d="M-32 -36H32V36H-32Z M-16 -22V22H16V-22Z"/>${c(-1, vic < 0 ? 4 : 2, 'var(--prim)')}${c(1, vic < 0 ? 2 : 4, 'var(--sek)')}</g>`;
};

export const otazka = `<svg viewBox="0 0 1000 330" role="img" aria-label="Zásuvka s napětím 230 voltů, nabíječka s otazníkem a telefon, který potřebuje 5 voltů">
  <path d="M210 165 H400" stroke="var(--prim)" stroke-width="9"/><path d="M600 165 C660 165 660 235 720 235 S770 200 800 200" stroke="var(--sek)" stroke-width="7" fill="none"/>
  <g><rect x="30" y="65" width="200" height="200" rx="22" fill="#fff" stroke="${ink}" stroke-width="5"/><circle cx="130" cy="165" r="74" fill="${sv}" stroke="${ink}" stroke-width="4"/><circle cx="102" cy="172" r="10" fill="${ink}"/><circle cx="158" cy="172" r="10" fill="${ink}"/><rect x="122" y="104" width="16" height="30" rx="8" fill="${tm}"/></g>
  <g><rect x="400" y="75" width="200" height="180" rx="26" fill="${sv}" stroke="${ink}" stroke-width="5"/>
    <g class="trafo" data-krok="1">${trafo(500, 165, -1, 1.75)}</g><text class="otaz" x="500" y="205" text-anchor="middle" font-size="120" font-weight="700" fill="${ink}">?</text></g>
  <g><rect x="800" y="35" width="150" height="265" rx="24" fill="${ink}"/><rect x="812" y="55" width="126" height="225" rx="8" fill="#fff"/><path d="M885 105 L850 172 H874 L864 228 L902 156 H877 Z" fill="var(--sek)"/></g>
  <text x="315" y="140" text-anchor="middle" font-size="42" font-weight="700" fill="var(--prim)">230 V</text><text x="700" y="140" text-anchor="middle" font-size="42" font-weight="700" fill="var(--sek)">5 V</text>
</svg>`;

// Cesta elektřiny: mezi pěti transformátory šest úseků s různým napětím
const stozar = (x, v, s) => { const y = 250 - v; return `<path d="M${x - s * .5} 250 L${x} ${y} L${x + s * .5} 250 M${x - s * .32} ${250 - v * .36} H${x + s * .32} M${x - s * .5} 250 L${x + s * .32} ${250 - v * .36} M${x + s * .5} 250 L${x - s * .32} ${250 - v * .36} M${x - s} ${y + v * .24} H${x + s} M${x - s * .75} ${y + v * .08} H${x + s * .75}" fill="none" stroke="${tm}" stroke-width="3.5"/>`; };
const T = [225, 425, 600, 765, 915];
const USEK = [[110, '24 kV'], [325, '400 kV'], [512, '110 kV'], [682, '22 kV'], [842, '230 V'], [972, '5 V']];
export const cesta = `<svg viewBox="0 0 1030 340" role="img" aria-label="Cesta elektřiny z elektrárny přes vedení a transformátory až k nabíječce">
  <path d="M0 252 H1030" stroke="${st}" stroke-width="4"/>
  <path d="M170 205 H205 M245 205 C270 205 270 138 ${325 - 38} 138 H${325 + 38} C380 138 385 205 405 205 M445 205 C465 205 465 165 ${512 - 28} 165 H${512 + 28} C560 165 565 205 582 205 M618 205 C635 205 640 180 ${682 - 14} 180 H${682 + 14} C725 180 730 205 747 205 M783 205 H815 M873 205 H897 M933 205 H955" fill="none" stroke="${ink}" stroke-width="3"/>
  <g fill="${sv}" stroke="${ink}" stroke-width="3.5"><path d="M18 250 C38 200 34 160 28 118 H82 C76 160 72 200 92 250 Z"/><path d="M72 250 C92 205 89 175 84 140 H130 C125 175 122 205 142 250 Z"/><path d="M130 250 V190 H172 V250 Z"/></g>
  <g fill="#d3dce6"><circle cx="52" cy="104" r="13"/><circle cx="66" cy="92" r="15"/><circle cx="86" cy="84" r="12"/><circle cx="108" cy="128" r="10"/><circle cx="121" cy="119" r="12"/><circle cx="137" cy="112" r="9"/></g>
  ${stozar(325, 148, 40)}${stozar(512, 108, 30)}
  <path d="M682 250 V165 M668 180 H696" stroke="${tm}" stroke-width="5"/>
  <g fill="#fff" stroke="${ink}" stroke-width="3.5"><path d="M815 250 V188 H873 V250 Z"/><path d="M806 190 L844 154 L882 190 Z" fill="${sv}"/><path d="M836 250 V218 H854 V250"/></g>
  <g><rect x="955" y="178" width="34" height="62" rx="6" fill="${ink}"/><rect x="959" y="184" width="26" height="48" rx="2" fill="#fff"/></g>
  ${T.map((x, i) => trafo(x, 205, i === 0 ? 1 : -1, .62)).join('')}
  ${USEK.map(([x, t], i) => `<g ${i ? `data-krok="${i}"` : 'class="odkryto"'}><text x="${x}" y="52" text-anchor="middle" font-size="${i === 1 ? 40 : 30}" font-weight="700" fill="${ink}">${t}</text></g>`).join('')}
  <g font-size="17.5" fill="${ink}" text-anchor="middle"><text x="85" y="280">elektrárna</text><text x="85" y="302">Temelín</text><text x="225" y="280">transformátor</text><text x="325" y="302">dálkové vedení</text><text x="425" y="280">rozvodna</text><text x="512" y="302">vedení</text><text x="600" y="280">rozvodna</text><text x="682" y="302">do obce</text><text x="765" y="280">trafostanice</text><text x="842" y="302">zásuvka</text><text x="915" y="280">nabíječka</text><text x="988" y="302">telefon</text></g>
</svg>`;

// Řez nohou jádra shora. n = počet plechů, víry se do tenkého plechu vejdou jen úzké.
export function rez(n) {
  const S = 300, mez = n > 1 ? 5 : 0, w = (S - mez * (n - 1)) / n, teplo = 1 / n;
  const mix = (a, b) => Math.round(a + (b - a) * Math.sqrt(teplo));
  const barva = `rgb(${mix(222, 244)} ${mix(228, 128)} ${mix(234, 66)})`;
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = i * (w + mez);
    s += `<rect x="${x}" y="0" width="${w}" height="${S}" fill="${barva}" stroke="${tm}" stroke-width="2"/>`;
    const vrstev = w > 200 ? 3 : w > 60 ? 2 : 1;
    for (let j = 0; j < vrstev; j++) {
      const o = (w / 2) * (0.22 + (j * 0.62) / vrstev), sw = Math.max(1.6, Math.min(6, w / 14)), a = Math.min(9, w * 0.17 + 1), r = Math.min(w / 2 - o, 26);
      const kx = x + w - o;
      s += `<rect x="${x + o}" y="${o}" width="${w - 2 * o}" height="${S - 2 * o}" rx="${r}" fill="none" stroke="${ink}" stroke-width="${sw}"/><path d="M${kx - a} ${150 - a} L${kx} ${150 + a} L${kx + a} ${150 - a} Z" fill="${ink}"/>`;
    }
  }
  return `<svg viewBox="-6 -6 312 312" role="img" aria-label="Řez jádrem, počet plechů: ${n}"><g transform="rotate(90 150 150)">${s}</g></svg>`;
}
