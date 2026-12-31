import { otazky } from '../../spolecne/kod/list.js';
import { osaList } from './schema.js';

// Znění otázek je z Vojtova listu 1. Odpovědi jsou v databázi, viz docs/odpovedi.md.
const M = '<i class="misto-pro"></i>', veta = (r) => `<ul>${r.map((t) => `<li>${t}</li>`).join('')}</ul>`;
export const OTAZKY = otazky([
  { o: 'Doplň události na časovou osu. Nápověda: velký třesk, první atomy, první hvězdy, vznik Slunce a\u00a0Země, vyhynutí dinosaurů, dnes.', vzdy: osaList(), nech: true },
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`Vesmír vznikl asi před 13,8\u00a0miliardy let ve ${M}.`, `Že se vesmír rozpíná, zjistil v\u00a0roce 1929 ${M}.`, `„Ozvěna“ velkého třesku se jmenuje ${M}.`, `Těžší prvky jako uhlík nebo železo vznikly ${M}.`]) },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Velký třesk byl výbuch uprostřed prázdného prostoru.', 'Vesmír se rozpíná.', 'Země je stejně stará jako vesmír.', 'Když se díváme daleko do vesmíru, vidíme do minulosti.']) },
  { o: 'Trocha matematiky – vesmírný kalendář: Kdyby 13,8\u00a0miliardy let byl 1\u00a0rok, kolik milionů let by odpovídalo 1\u00a0dni? Kdy v\u00a0tomto „kalendáři“ vyhynuli dinosauři (před 66\u00a0miliony let)?' },
  { o: 'Jak víme, že vesmír vznikl ve velkém třesku? Napiš aspoň dva důkazy.' },
]);
