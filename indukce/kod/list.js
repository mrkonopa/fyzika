import { otazky } from '../../spolecne/kod/list.js';

// Otázky z Vojtova listu 5. Odpovědi tu nejsou, stránka je dostane z databáze po zadání PINu (docs/odpovedi.md).
export const OTAZKY = otazky([
  { o: 'Vysvětli, proč se hýbe ručička ampérmetru, pokud hneme magnetem kolem cívky.' },
  { o: 'Kdo formuloval zákon elektromagnetické indukce?' },
  { o: 'Může vzniknout v uzavřeném elektrickém obvodu cívky bez zdroje napětí elektrický proud?', vzdy: '<div class="anone"><span>ANO</span><span>NE</span></div>' },
  { o: 'Jak můžeme tento proud vyvolat?' },
  { o: 'Jak se tento elektrický proud nazývá?' },
  { o: 'Napiš různé způsoby, jak lze velikost indukovaného proudu zvýšit.' },
  { o: 'Nakresli pokus, ve kterém je vidět, jak funguje elektromagnetická indukce.' },
  { o: 'Napiš příklady využití elektromagnetické indukce.' },
]);
