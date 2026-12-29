import { otazky } from '../../spolecne/kod/list.js';

const prazdne = (n) => `<ul>${'<li>&nbsp;</li>'.repeat(n)}</ul>`;

// Otázky z Vojtova listu 4. Odpovědi tu nejsou, stránka je dostane z databáze po zadání PINu (docs/odpovedi.md).
export const OTAZKY = otazky([
  { o: 'Vysvětli, proč se cívka s proudem otáčí v magnetickém poli.' },
  { o: 'K jaké přeměně energie dochází v elektromotoru?' },
  { o: 'Komu se podařilo uvést vodič do trvalého pohybu?' },
  { o: 'Ze kterých částí se skládá a na jaké typy můžeme rozdělit elektromotor?', vzdy: `<div class="stromy"><div><h3>elektromotor</h3>${prazdne(4)}</div><div><h3>typ</h3>${prazdne(2)}</div></div>` },
  { o: 'Co je to stator a rotor?' },
  { o: 'K čemu slouží komutátor?' },
  { o: 'Napiš příklady využití elektromotoru.' },
  { o: 'Může mít elektromotor i jiné využití?' },
  { o: 'Co je to „rekuperace“?' },
]);
