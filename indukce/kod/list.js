import { otazky } from '../../spolecne/kod/list.js';
import { pokus } from './schema.js';

// Otázky z Vojtova listu 5, odpovědi vycházejí z jeho řešení.
export const OTAZKY = otazky([
  { o: 'Vysvětli, proč se hýbe ručička ampérmetru, pokud hneme magnetem kolem cívky.', a: '<p>Pohybem magnetu se mění magnetické pole v cívce. Tato změna v ní vyvolá indukované napětí a v uzavřeném obvodu prochází indukovaný proud. Ten ukáže ručička.</p><p>Když se magnet nehýbe, pole v cívce se nemění a proud neprochází.</p>' },
  { o: 'Kdo formuloval zákon elektromagnetické indukce?', a: '<p>Michael Faraday. Elektromagnetickou indukci objevil v roce 1831.</p>' },
  { o: 'Může vzniknout v uzavřeném elektrickém obvodu cívky bez zdroje napětí elektrický proud?', vzdy: '<div class="anone"><span>ANO</span><span>NE</span></div>', a: '<div class="anone"><span class="spravne">ANO</span><span>NE</span></div><p>Vznikne, když se v cívce mění magnetické pole.</p>' },
  { o: 'Jak můžeme tento proud vyvolat?', a: '<p>Změnou magnetického pole v cívce:</p><ul><li>pohybem magnetu do cívky a z cívky, nebo pohybem cívky kolem magnetu</li><li>otáčením magnetu nebo cívky</li><li>zapínáním a vypínáním proudu v jiné cívce, která je blízko</li></ul>' },
  { o: 'Jak se tento elektrický proud nazývá?', a: '<p>Indukovaný proud.</p>' },
  { o: 'Napiš různé způsoby, jak lze velikost indukovaného proudu zvýšit.', a: '<ul><li>rychlejším pohybem magnetu (rychlejší změnou magnetického pole)</li><li>silnějším magnetem</li><li>větším počtem závitů cívky</li><li>vložením železného jádra do cívky</li></ul>' },
  { o: 'Nakresli pokus, ve kterém je vidět, jak funguje elektromagnetická indukce.', a: `${pokus({ x: -2.9, dilky: 4, pohyb: 1, trida: 'velke', popisky: { magnet: 'magnet', civka: 'cívka', pristroj: 'ampérmetr' } })}` },
  { o: 'Napiš příklady využití elektromagnetické indukce.', a: '<ul><li>generátory v elektrárnách, dynamo na kole, alternátor v autě</li><li>transformátory</li><li>indukční varná deska</li><li>bezdrátové nabíjení mobilu a zubního kartáčku</li><li>dynamický mikrofon, snímač elektrické kytary</li><li>detektory kovů, indukční smyčky u semaforů, bezkontaktní platební karty</li></ul>' },
]);
