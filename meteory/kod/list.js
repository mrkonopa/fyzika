import { otazky } from '../../spolecne/kod/list.js';
import { fazeList } from './schema.js';

// Znění otázek je z Vojtova listu 18. Odpovědi jsou v databázi, viz docs/odpovedi.md.
const M = '<i class="misto-pro"></i>', veta = (r) => `<ul>${r.map((t) => `<li>${t}</li>`).join('')}</ul>`;
export const OTAZKY = otazky([
  { o: 'Pojmenuj, jak se těleso nazývá v\u00a0jednotlivých fázích. Nápověda: meteor, meteorit, meteoroid.', vzdy: fazeList(), nech: true },
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`Kámen letící vesmírem je ${M}.`, `Svítící stopa na obloze je ${M}, lidově padající hvězda.`, `Kus, který dopadne na zem, je ${M}.`, `Srpnový meteorický roj se jmenuje ${M}.`]) },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Padající hvězda je hvězda, která padá na Zemi.', 'Většina meteoroidů shoří v\u00a0atmosféře.', 'Perseidy můžeme pozorovat v\u00a0srpnu.', 'Meteority jsou mladší než Země.']) },
  { o: 'Trocha matematiky: Meteoroid letí rychlostí 30\u00a0km/s. Za jak dlouho by překonal vzdálenost Praha – Brno (asi 200\u00a0km)? A\u00a0jak dlouho ji jede auto rychlostí 100\u00a0km/h?' },
  { o: 'Proč většina meteoroidů na zem nedopadne?' },
]);
