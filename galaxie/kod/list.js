import { otazky, pevne } from '../../spolecne/kod/list.js';

// Znění otázek je z Vojtova listu 19. Odpovědi jsou v databázi, viz docs/odpovedi.md.
const veta = (r) => `<ul>${r.map((t) => `<li>${pevne(t)}</li>`).join('')}</ul>`, M = '<span class="mezera">………</span>';
export const OTAZKY = otazky([
  { o: 'Urči typ galaxie na fotkách: spirální, eliptická, nepravidelná.', vzdy: veta([`Fotka A: ${M}`, `Fotka B: ${M}`, `Fotka C: ${M}`, 'Fotky máš v pracovním listu.']) },
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`Naše galaxie se jmenuje ${M} – je to spirální galaxie s ${M}.`, `Nejbližší velká galaxie je ${M}.`, `Uprostřed Mléčné dráhy je obří ${M}.`]) },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Slunce leží přesně ve středu Mléčné dráhy.', 'Světelný rok je jednotka vzdálenosti.', 'Galaxii v Andromedě lze za tmy vidět pouhým okem.', 'Ve vesmíru je jen několik galaxií.']) },
  { o: 'Trocha matematiky: Kolik km je jeden světelný rok? (rychlost světla 300\u00a0000\u00a0km/s, 1\u00a0rok ≐ 31\u00a0536\u00a0000\u00a0s)' },
  { o: 'Proč vidíme Mléčnou dráhu na obloze jako pruh, a ne jako spirálu?' },
]);
