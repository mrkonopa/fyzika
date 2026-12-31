import { otazky } from '../../spolecne/kod/list.js';
import { castiList } from './schema.js';

// Znění otázek je z Vojtova listu 13. Odpovědi jsou v databázi, viz docs/odpovedi.md.
const M = '<i class="misto-pro"></i>', veta = (r) => `<ul>${r.map((t) => `<li>${t}</li>`).join('')}</ul>`;
export const OTAZKY = otazky([
  { o: 'Popiš části komety. Nápověda: jádro, koma, plynný ohon, prachový ohon.', vzdy: castiList(), nech: true },
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`Jádro komety je z\u00a0${M}, prachu a\u00a0kamínků.`, `Mlhavý obal kolem jádra se jmenuje ${M}.`, `Ohon komety vždy míří ${M}.`, `Halleyova kometa se vrací asi každých ${M} let.`]) },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Kometa má ohon po celé své dráze.', 'Ohon komety míří vždy od Slunce.', 'Jádro komety je z\u00a0ledu a\u00a0prachu.', 'Halleyova kometa bude znovu vidět v\u00a0roce 2061.']) },
  { o: 'Trocha matematiky: Halleyova kometa byla vidět v\u00a0roce 1986 a\u00a0vrací se asi každých 76 let. Ve kterém roce přiletí příště? Kolik ti tehdy bude let?' },
  { o: 'Proč ohon komety vždy míří od Slunce, ať kometa letí kamkoli?' },
]);
