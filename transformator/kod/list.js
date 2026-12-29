import { otazky } from '../../spolecne/kod/list.js';
import { schema } from './schema.js';

const v = (p, i, t) => `<span class="v ${t || ''}">${p}${i ? `<sub>${i}</sub>` : ''}</span>`;

// Otázky z Vojtova listu 8. Odpovědi tu nejsou, stránka je dostane z databáze po zadání PINu (docs/odpovedi.md).
export const OTAZKY = otazky([
  { o: 'Co je to transformátor?' },
  { o: 'Popiš transformátor.', vzdy: schema({ trida: 'velke' }) },
  { o: 'Napiš k jednotlivým značkám, co znamenají.', vzdy: `<dl class="znacky"><dt>${v('N', 1, 'prim')}</dt><dt>${v('N', 2, 'sek')}</dt><dt>${v('U', 1, 'prim')}</dt><dt>${v('U', 2, 'sek')}</dt><dt>${v('p')}</dt></dl>` },
  { o: 'Co je to transformační poměr?' },
  { o: 'Napiš vztah (vzorec) pro výpočet transformačního poměru.' },
  { o: 'Na co se během práce transformátoru mění část elektrické energie? Jak tento problém řešíme?' },
  { o: 'Kde všude můžeme najít transformátory?' },
]);
