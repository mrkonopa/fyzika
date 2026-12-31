import { otazky, pevne } from '../../spolecne/kod/list.js';
import { obrList } from './schema.js';

// Znění otázek je z Vojtova listu 22. Odpovědi jsou v databázi, viz docs/odpovedi.md.
const veta = (r) => `<ul>${r.map((t) => `<li>${pevne(t)}</li>`).join('')}</ul>`, M = '<span class="mezera">………</span>';
export const OTAZKY = otazky([
  { o: 'Na obrázku jsou tři tělesa obíhající kolem Země. Přiřaď k\u00a0nim: Měsíc, geostacionární družice, ISS.', vzdy: obrList(), nech: true },
  { o: 'K\u00a0čemu družice slouží? Doplň.', vzdy: veta([`GPS, Galileo: ${M}`, `Meteosat: ${M}`, `Starlink: ${M}`, `Hubbleův dalekohled: ${M}`]) },
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`První umělá družice se jmenovala ${M}.`, `Přirozenou družicí Země je ${M}.`, `Družice Explorer\u00a01 objevila ${M}.`]) },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['První umělou družici vypustily USA.', 'Sputnik\u00a01 vážil asi tolik jako dospělý člověk.', 'Geostacionární družice „visí“ nad stále stejným místem.', 'Magion\u00a01 byla první polská družice.']) },
  { o: 'Trocha matematiky: Sputnik\u00a01 oběhl Zemi za 98\u00a0minut. Kolikrát za den? Sputnik\u00a02 vážil 508\u00a0kg. Kolikrát víc než Sputnik\u00a01 (83,6\u00a0kg)?' },
  { o: 'Proč geostacionární družice „visí“ stále nad stejným místem Země?' },
]);
