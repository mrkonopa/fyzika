import { otazky, pevne } from '../../spolecne/kod/list.js';
import { obrList } from './schema.js';

// Znění otázek je z Vojtova listu 23. Odpovědi jsou v databázi, viz docs/odpovedi.md.
const veta = (r) => `<ul>${r.map((t) => `<li>${pevne(t)}</li>`).join('')}</ul>`, M = '<span class="mezera">………</span>';
export const OTAZKY = otazky([
  { o: 'Které zatmění je na obrázku A a\u00a0které na obrázku B?', vzdy: obrList(), nech: true },
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`Při zatmění Slunce je Měsíc mezi ${M} a\u00a0${M}.`, `Zatmění Měsíce nastává jen při ${M}.`, `Při úplném zatmění Slunce je vidět sluneční ${M}.`, `Při zatmění Měsíce se Měsíc zbarví do ${M}.`]) },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Zatmění Slunce můžeme sledovat bez ochrany očí.', 'Zatmění Měsíce nastává při novu.', 'Slunce je asi 400krát větší než Měsíc a\u00a0asi 400krát dál.', 'Úplné zatmění Slunce trvá několik hodin.']) },
  { o: 'Trocha matematiky: Měsíc má průměr 3\u00a0475\u00a0km a\u00a0je 384\u00a0400\u00a0km daleko. Slunce má průměr asi 1\u00a0392\u00a0000\u00a0km. Kolikrát je Slunce větší? Jak daleko by muselo být, aby se na obloze jevilo stejně velké jako Měsíc?' },
  { o: 'Proč nebývá zatmění Slunce při každém novu?' },
]);
