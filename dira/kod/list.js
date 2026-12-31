import { otazky, pevne } from '../../spolecne/kod/list.js';

// Znění otázek je z Vojtova listu 27. Odpovědi jsou v databázi, viz docs/odpovedi.md.
const veta = (r) => `<ul>${r.map((t) => `<li>${pevne(t)}</li>`).join('')}</ul>`, M = '<span class="mezera">………</span>';
export const OTAZKY = otazky([
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`Z černé díry nemůže uniknout ani ${M}.`, `Hranice černé díry, odkud není návratu, se jmenuje ${M}.`, `Hvězdná černá díra vzniká zhroucením velmi hmotné hvězdy po výbuchu ${M}.`, `První snímek stínu černé díry byl zveřejněn v roce ${M}.`]) },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Černá díra „vysaje“ všechno ve vesmíru, i když je daleko.', 'Ve středu Mléčné dráhy je supermasivní černá díra.', 'Černou díru můžeme vyfotit obyčejným fotoaparátem.', 'U černé díry plyne čas pomaleji.', 'Černé díry předpověděla Einsteinova teorie relativity.']) },
  { o: 'Porovnej dvě známé černé díry – doplň tabulku.', vzdy: veta([`Sagittarius A*: kde je? ${M} hmotnost? ${M}`, `M87*: kde je? ${M} hmotnost? ${M}`]) },
  { o: 'Trocha matematiky: Kolikrát je černá díra M87* (6\u00a0500\u00a0000\u00a0000 Sluncí) hmotnější než Sagittarius A* (4\u00a0000\u00a0000 Sluncí)?' },
  { o: 'Co by se stalo se Zemí, kdyby se Slunce (bez změny hmotnosti) proměnilo v černou díru?' },
]);
