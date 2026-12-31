import { otazky, pevne } from '../../spolecne/kod/list.js';

// Znění otázek z Vojtova listu 6 doslova, odpovědi jsou v databázi (viz docs/odpovedi.md). Řez Zemí je vlastní kresba s písmeny A až D jako v listu.
const veta = (r) => `<ul>${r.map((t) => `<li>${pevne(t)}</li>`).join('')}</ul>`, M = '<span class="mezera">………</span>';
export const REZ = (() => {
  const kruh = (r, b) => `<circle cx="210" cy="210" r="${r}" fill="${b}" stroke="#15233b" stroke-width="4"/>`, bod = (x, y, X, Y, t) => `<path d="M${x} ${y}L${X} ${Y}" stroke="#15233b" stroke-width="5"/><circle cx="${x}" cy="${y}" r="8" fill="#15233b"/><circle cx="${X}" cy="${Y}" r="27" fill="#fff" stroke="#15233b" stroke-width="5"/><text x="${X}" y="${Y + 13}" text-anchor="middle" style="font-size:36px;font-weight:700" fill="#15233b">${t}</text>`;
  return `<svg class="schema rez" viewBox="0 0 560 420" role="img" aria-label="Řez Zemí se čtyřmi vrstvami označenými A až D">${kruh(200, '#5b8f4a')}${kruh(184, '#c8502c')}${kruh(106, '#f0932b')}${kruh(40, '#ffdf6b')}${bod(371, 104, 500, 60, 'A')}${bod(346, 160, 500, 160, 'B')}${bod(284, 226, 500, 262, 'C')}${bod(222, 222, 500, 362, 'D')}</svg>`;
})();
export const OTAZKY = otazky([
  { o: 'Popiš stavbu Země. Nápověda: kůra, plášť, vnější jádro, vnitřní jádro.', vzdy: REZ, nech: true },
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`Země je ${M} planeta od Slunce. Asi 71 % povrchu pokrývá ${M}.`, `Atmosféra obsahuje hlavně dusík a ${M}.`, `Roční období vznikají, protože je zemská osa ${M}.`]) },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Země oběhne Slunce za 24\u00a0hodin.', 'Vnitřní jádro Země je pevné.', 'Magnetické pole nás chrání před slunečním větrem.', 'Země je dokonalá koule.']) },
  { o: 'Trocha matematiky: Obvod Země na rovníku je asi 40\u00a0000\u00a0km. Jak rychle se pohybuje bod na rovníku, když se Země otočí za 24\u00a0hodin?' },
  { o: 'Co všechno Země potřebuje, aby na ní mohl být život?' },
]);
