import { otazky } from '../../spolecne/kod/list.js';
import { civka } from './schema.js';

// Otázky z Vojtova listu 1. Odpovědi tu nejsou, stránka je dostane z databáze po zadání PINu (docs/odpovedi.md).
export const OTAZKY = otazky([
  { o: 'Co vzniká kolem vodiče s elektrickým proudem?' },
  { o: 'Co je to cívka?' },
  { o: 'Nakresli její schematickou značku a jak vypadá doopravdy.' },
  { o: 'Jak určíš magnetické póly cívky s proudem?' },
  { o: 'Jak můžeš změnit magnetické póly cívky s proudem?' },
  { o: 'Napiš vlastními slovy Ampérovo pravidlo pravé ruky.' },
  { o: 'Jak můžeš magnetické pole cívky zesílit a zeslabit?' },
  { o: 'Zakresli do obrázků a, b magnetické póly cívky.', vzdy: `<div class="dvojice"><figure><figcaption>a)</figcaption>${civka({ poly: '?' })}</figure><figure><figcaption>b)</figcaption>${civka({ plus: 1, poly: '?' })}</figure></div>` },
  { o: 'Co jsou indukční čáry?' },
]);
