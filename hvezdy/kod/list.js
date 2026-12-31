import { otazky, pevne } from '../../spolecne/kod/list.js';
import { obrList } from './schema.js';

// Znění otázek je z Vojtova listu 25. Odpovědi jsou v databázi, viz docs/odpovedi.md.
const veta = (r) => `<ul>${r.map((t) => `<li>${pevne(t)}</li>`).join('')}</ul>`, M = '<span class="mezera">………</span>';
export const OTAZKY = otazky([
  { o: 'Doplň vývoj hvězd. Nápověda: mlhovina, červený obr, bílý trpaslík, supernova, neutronová hvězda, černá díra.', vzdy: `<div class="stavba">${obrList()}</div>`, nech: true },
  { o: 'Doplň barvu hvězdy podle teploty jejího povrchu.', vzdy: veta([`asi 3\u00a0000\u00a0°C: ${M}`, `asi 5\u00a0500\u00a0°C (Slunce): ${M}`, `přes 20\u00a0000\u00a0°C: ${M}`]) },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Hvězdy svítí díky jaderné fúzi.', 'Červené hvězdy jsou nejteplejší.', 'Ze Slunce jednou bude bílý trpaslík.', 'Měsíc je hvězda, protože svítí.']) },
  { o: 'Trocha matematiky: Proxima Centauri je 4,2 světelného roku daleko. Kolik je to km? (1\u00a0světelný rok ≐ 9,5 bilionu km)' },
  { o: 'Jak poznáme, která hvězda je teplejší, když se na ni díváme?' },
]);
