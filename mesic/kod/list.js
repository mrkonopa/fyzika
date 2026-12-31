import { otazky, pevne } from '../../spolecne/kod/list.js';

// Znění otázek z Vojtova listu 7 doslova, odpovědi jsou v databázi (viz docs/odpovedi.md). Fáze jsou vlastní kresba s písmeny A až D jako v listu.
const veta = (r) => `<ul>${r.map((t) => `<li>${pevne(t)}</li>`).join('')}</ul>`, M = '<span class="mezera">………</span>';
export const FAZE = (() => {
  const cast = (x, svetlo, t) => `<g transform="translate(${x} 92)"><circle r="68" fill="#2b3444" stroke="#15233b" stroke-width="5"/>${svetlo}<circle cy="118" r="27" fill="#fff" stroke="#15233b" stroke-width="5"/><text y="131" text-anchor="middle" style="font-size:36px;font-weight:700" fill="#15233b">${t}</text></g>`;
  return `<svg class="schema faze" viewBox="0 0 720 245" role="img" aria-label="Čtyři fáze Měsíce označené A až D: celý tmavý, osvětlená pravá půlka, celý osvětlený, osvětlená levá půlka">${cast(90, '', 'A')}${cast(270, '<path d="M0 -66A66 66 0 0 1 0 66Z" fill="#f3efe2"/>', 'B')}${cast(450, '<circle r="66" fill="#f3efe2"/>', 'C')}${cast(630, '<path d="M0 -66A66 66 0 0 0 0 66Z" fill="#f3efe2"/>', 'D')}</svg>`;
})();
export const OTAZKY = otazky([
  { o: 'Pojmenuj fáze Měsíce. Nápověda: úplněk, nov, první čtvrť, poslední čtvrť.', vzdy: FAZE, nech: true },
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`Měsíc sám nesvítí, ${M} světlo Slunce.`, `Tmavé skvrny na Měsíci se jmenují ${M} – je to ztuhlá ${M}.`, `První člověk na Měsíci byl ${M} v roce ${M}.`]) },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Měsíc má hustou atmosféru.', 'Ze Země vidíme stále stejnou stranu Měsíce.', 'Měsíc způsobuje příliv a odliv.', 'Na Měsíci stálo 12\u00a0astronautů.']) },
  { o: 'Trocha fyziky: a) Jak dlouho letí rádiový signál ze Země na Měsíc (384\u00a0400\u00a0km, rychlost 300\u00a0000\u00a0km/s)? b) Jakou tíhovou silou přitahuje Měsíc astronauta o hmotnosti 120\u00a0kg (g = 1,6\u00a0N/kg)?' },
  { o: 'Proč na Měsíci zůstávají stopy astronautů a proč je tam tolik kráterů?' },
]);
