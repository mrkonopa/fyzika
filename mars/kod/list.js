import { otazky, pevne } from '../../spolecne/kod/list.js';

// Znění otázek z Vojtova listu 8 doslova, odpovědi jsou v databázi (viz docs/odpovedi.md).
const veta = (r) => `<ul>${r.map((t) => `<li>${pevne(t)}</li>`).join('')}</ul>`, M = '<span class="mezera">………</span>';
export const OTAZKY = otazky([
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`Mars je ${M} planeta od Slunce.`, `Červenou barvu mu dává ${M} v horninách a prachu.`, `Největší sopka Sluneční soustavy se jmenuje ${M}.`, `Mars má dva měsíce: ${M} a ${M}.`, `Atmosféra Marsu je řídká a tvoří ji hlavně ${M}.`]) },
  { o: 'Porovnej Mars se Zemí – doplň tabulku.', vzdy: `<table class="tabulka"><thead><tr><th></th><th>Země</th><th>Mars</th></tr></thead><tbody>${[['průměr', '12 756 km'], ['délka dne', '24 h'], ['délka roku', '365 dní'], ['počet měsíců', '1'], ['gravitace', 'asi 10 N/kg'], ['atmosféra', 'hlavně dusík a kyslík']].map(([a, b]) => `<tr><th>${a}</th><td>${pevne(b)}</td><td>………</td></tr>`).join('')}</tbody></table>` },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Mars je největší planeta Sluneční soustavy.', 'Rok na Marsu je delší než na Zemi.', 'Na Marsu se dá dýchat bez skafandru.', 'Na Marsu už létal vrtulník.', 'Den na Marsu trvá asi 10 hodin.']) },
  { o: 'Trocha fyziky: Astronaut má i se skafandrem hmotnost 120 kg. Jak velkou tíhovou silou ho přitahuje Země (<span class="v">g</span>\u00a0=\u00a010\u00a0N/kg) a jak velkou Mars (<span class="v">g</span>\u00a0=\u00a03,7\u00a0N/kg)?' },
  { o: 'Co je na fotkách? Vyber z nabídky: Olympus Mons, Perseverance, Phobos.', vzdy: '<p>Fotky jsou v\u00a0pracovním listu. Dvě z\u00a0těch věcí si můžeš prohlédnout i\u00a0tady jako model: sopku a\u00a0měsíc.</p>' },
  { o: 'Chtěl(a) bys letět na Mars? Co všechno bys tam potřeboval(a), abys přežil(a)?' },
]);
