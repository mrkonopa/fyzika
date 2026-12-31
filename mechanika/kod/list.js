import { otazky, pevne } from '../../spolecne/kod/list.js';
import { obrList } from './schema.js';

// Znění otázek je z Vojtova listu 28. Odpovědi jsou v databázi, viz docs/odpovedi.md.
const veta = (r) => `<ul>${r.map((t) => `<li>${pevne(t)}</li>`).join('')}</ul>`, M = '<span class="mezera">………</span>';
export const OTAZKY = otazky([
  { o: 'Newtonovo dělo: z\u00a0vysoké hory vystřelíme kouli stále větší rychlostí. Co se stane v\u00a0případech A–D? Nápověda: oběžná dráha, dopadne blízko, dopadne dál, unikne ze Země.', vzdy: obrList(), nech: true },
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`Tělesa se navzájem přitahují ${M} silou.`, `Planety obíhají kolem Slunce po ${M} – zjistil to ${M}.`, `Raketa letí díky zákonu ${M} a ${M}.`]) },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Na ISS není žádná gravitace.', 'Měsíc stále „padá“ k\u00a0Zemi, ale míjí ji.', 'Raketa se ve vesmíru odráží od vzduchu.', 'Vzdálenější planety obíhají Slunce déle.']) },
  { o: 'Trocha matematiky: ISS oběhne Zemi asi za 1,5\u00a0hodiny. Kolikrát za den? Jaká je její rychlost v\u00a0km/h, když letí 7,7\u00a0km/s?' },
  { o: 'Proč se astronauti na ISS „vznášejí“, když tam gravitace působí skoro jako na Zemi?' },
]);
