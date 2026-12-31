import { otazky, pevne } from '../../spolecne/kod/list.js';
import { obrList } from './schema.js';

// Znění otázek je z Vojtova listu 24. Odpovědi jsou v databázi, viz docs/odpovedi.md.
const veta = (r) => `<ul>${r.map((t) => `<li>${pevne(t)}</li>`).join('')}</ul>`, M = '<span class="mezera">………</span>';
export const OTAZKY = otazky([
  { o: 'Popiš obrázek. Nápověda: polární záře, sluneční vítr, magnetické pole Země.', vzdy: obrList(), nech: true },
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`Polární záři způsobují nabité částice ze Slunce – ${M}.`, `Zelenou barvu dává ${M}, modrou a\u00a0fialovou ${M}.`, `Částice k\u00a0pólům navádí ${M}.`]) },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Polární záře vzniká odrazem slunečního světla od ledu.', 'V\u00a0Česku polární záři nikdy nemůžeme vidět.', 'Polární záře svítí ve výšce asi 100–300\u00a0km.', 'Polární záři má i\u00a0Jupiter.']) },
  { o: 'Trocha matematiky: Sluneční vítr letí rychlostí asi 400\u00a0km/s. Za jak dlouho urazí vzdálenost Slunce – Země (150\u00a0000\u00a0000\u00a0km)?' },
  { o: 'Proč vidíme polární záři hlavně v\u00a0okolí pólů?' },
]);
