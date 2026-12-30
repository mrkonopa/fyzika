import { otazky, pevne } from '../../spolecne/kod/list.js';

// Znění otázek z Vojtova listu 5 doslova, odpovědi jsou v databázi (viz docs/odpovedi.md).
const veta = (r) => `<ul>${r.map((t) => `<li>${pevne(t)}</li>`).join('')}</ul>`, M = '<span class="mezera">………</span>';
export const OTAZKY = otazky([
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`Venuše je ${M} planeta od Slunce a je skoro stejně velká jako ${M}.`, `Atmosféru tvoří hlavně ${M}, který způsobuje silný ${M}.`, `Venuše se otáčí ${M}, proto tam Slunce vychází na ${M}.`, `Lidově Venuši říkáme Jitřenka nebo ${M}.`]) },
  { o: 'Porovnej Venuši se Zemí – doplň tabulku.', vzdy: `<table class="tabulka"><thead><tr><th></th><th>Země</th><th>Venuše</th></tr></thead><tbody>${[['průměr', '12\u00a0756\u00a0km'], ['teplota na povrchu', 'průměrně 15\u00a0°C'], ['atmosféra', 'hlavně dusík a\u00a0kyslík'], ['počet měsíců', '1']].map(([a, b]) => `<tr><th>${a}</th><td>${b}</td><td>………</td></tr>`).join('')}</tbody></table>` },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Venuše je nejteplejší planeta, i\u00a0když není nejblíž Slunci.', 'Na Venuši prší voda.', 'Den (otočka) na Venuši je delší než její rok.', 'Venuše má jeden měsíc.']) },
  { o: 'Trocha fyziky: Tlak atmosféry na povrchu Venuše je asi 9\u00a0200\u00a0000\u00a0Pa. Jak velkou silou tlačí atmosféra na plochu 1\u00a0m²?' },
  { o: 'Proč je Venuše teplejší než Merkur, i\u00a0když je od Slunce dál?' },
]);
