import { otazky, pevne } from '../../spolecne/kod/list.js';

// Znění otázek z Vojtova listu 14 doslova, odpovědi jsou v databázi (viz docs/odpovedi.md).
const veta = (r) => `<ul>${r.map((t) => `<li>${pevne(t)}</li>`).join('')}</ul>`, M = '<span class="mezera">………</span>';
const koule = (k, p, x, r) => `<image href="data/koule-${k}.webp" x="${x - r}" y="${150 - r}" width="${2 * r}" height="${2 * r}"/><text x="${x}" y="336" text-anchor="middle" fill="#fff" style="font-size:44px;font-weight:700">${p}</text>`;
const OBRAZEK = `<svg class="stavba" viewBox="0 0 760 360" role="img" aria-label="Tři tělesa A, B a C, od největšího po nejmenší"><rect width="760" height="360" rx="14" fill="#0b1222"/>${koule('mesic', 'A', 170, 130)}${koule('pluto', 'B', 440, 88.9)}${koule('ceres', 'C', 640, 35.1)}</svg>`;
export const OTAZKY = otazky([
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`Od roku ${M} je Pluto trpasličí planetou.`, `Trpasličí planeta nesplňuje podmínku, že ${M}.`, `Největší měsíc Pluta je ${M}.`, `Pluto v\u00a0roce 2015 vyfotila sonda ${M}.`, `Největší těleso pásu planetek je trpasličí planeta ${M}.`]) },
  { o: 'Která tělesa jsou na obrázku? Vyber: Pluto, Ceres, Měsíc (velikosti jsou ve správném poměru).', vzdy: OBRAZEK, nech: true },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Pluto je větší než Měsíc.', 'Trpasličí planeta má kulatý tvar.', 'Ceres leží v pásu planetek mezi Marsem a Jupiterem.', 'Pluto nemá žádný měsíc.']) },
  { o: 'Trocha matematiky: Pluto oběhne Slunce za 248 let. Ve kterém roce dokončí první oběh od svého objevu (1930)?' },
  { o: 'Souhlasíš s tím, že Pluto už není planeta? Napiš svůj názor a zdůvodni ho.' },
]);
