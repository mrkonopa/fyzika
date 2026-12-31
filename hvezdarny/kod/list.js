import { otazky, pevne } from '../../spolecne/kod/list.js';
import { obrList } from './schema.js';

// Znění otázek je z Vojtova listu 26. Odpovědi jsou v databázi, viz docs/odpovedi.md.
const veta = (r) => `<ul>${r.map((t) => `<li>${pevne(t)}</li>`).join('')}</ul>`, M = '<span class="mezera">………</span>';
export const OTAZKY = otazky([
  { o: 'Popiš dalekohledy. Nápověda: čočkový dalekohled, zrcadlový dalekohled, objektiv (spojná čočka), duté zrcadlo.', vzdy: obrList(), nech: true },
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`V\u00a0planetáriu se hvězdná obloha promítá na ${M}.`, `Největší dalekohled v\u00a0Česku je na hvězdárně v ${M}.`, `První použitelný zrcadlový dalekohled sestrojil ${M}.`, `V\u00a0Praze pracovali astronomové Tycho Brahe a ${M}.`]) },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['V\u00a0planetáriu se díváme dalekohledem na skutečnou oblohu.', 'Velké hvězdárny se stavějí daleko od světel měst.', 'Největší dalekohledy světa jsou čočkové.', 'Galileo pozoroval oblohu čočkovým dalekohledem.']) },
  { o: 'Trocha matematiky: Zornice oka má v\u00a0noci průměr asi 7\u00a0mm, zrcadlo v\u00a0Ondřejově 2\u00a0m. Kolikrát větší je průměr zrcadla? Kolikrát víc světla zachytí? (Plocha roste s\u00a0druhou mocninou průměru.)' },
  { o: 'Proč se velké hvězdárny stavějí vysoko na horách, daleko od měst?' },
]);
