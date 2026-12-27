import { otazky } from '../../spolecne/kod/list.js';
import { civka, znacka } from './schema.js';

const dve = (poly) => `<div class="dvojice"><figure><figcaption>a)</figcaption>${civka({ poly, sipky: poly === 'NS' })}</figure><figure><figcaption>b)</figcaption>${civka({ plus: 1, poly, sipky: poly === 'NS' })}</figure></div>`;
// Otázky z listu 1, základem odpovědí je Vojtovo řešení
export const OTAZKY = otazky([
  { o: 'Co vzniká kolem vodiče s elektrickým proudem?', a: '<p><b>Magnetické pole.</b></p><p>U rovného vodiče jsou jeho indukční čáry kružnice kolem vodiče.</p>' },
  { o: 'Co je to cívka?', a: '<p>Vodič (drát s izolací) navinutý do mnoha závitů, například na trubičku nebo na kostru.</p>' },
  { o: 'Nakresli její schematickou značku a jak vypadá doopravdy.', a: `<div class="dvojice"><figure><figcaption>značka</figcaption>${znacka}</figure><figure><figcaption>skutečná cívka</figcaption>${civka({ zdroj: false, popis: 'Drát navinutý do závitů na trubičce' })}</figure></div>` },
  { o: 'Jak určíš magnetické póly cívky s proudem?', a: '<ul><li><b>Pravou rukou:</b> prsty ukazují směr proudu v závitech, palec ukazuje severní pól N.</li><li><b>Magnetkou:</b> k severnímu pólu cívky se natočí jižní pól magnetky.</li></ul>' },
  { o: 'Jak můžeš změnit magnetické póly cívky s proudem?', a: '<p>Změním směr proudu v cívce. Stačí prohodit přívody ke zdroji.</p>' },
  { o: 'Napiš vlastními slovy Ampérovo pravidlo pravé ruky.', a: '<p><b>Cívka:</b> Pravou rukou ji uchopím tak, aby prsty ukazovaly směr proudu v závitech (od + k −). Odtažený palec ukazuje severní pól N.</p><p><b>Rovný vodič:</b> Palec ukazuje směr proudu, prsty směr indukčních čar kolem vodiče.</p>' },
  { o: 'Jak můžeš magnetické pole cívky zesílit a zeslabit?', a: '<p><b>Zesílit:</b> větším proudem, větším počtem závitů, vložením jádra z magneticky měkké oceli.</p><p><b>Zeslabit:</b> menším proudem, menším počtem závitů, vyjmutím jádra.</p>' },
  { o: 'Zakresli do obrázků a, b magnetické póly cívky.', vzdy: dve('?'), a: `${dve('NS')}<p>Proud teče od + k −. V a) jde předními závity dolů, v b) nahoru.</p>` },
  { o: 'Co jsou indukční čáry?', a: '<p>Myšlené uzavřené čáry, které znázorňují magnetické pole. Vně magnetu vedou od severního pólu N k jižnímu pólu S.</p>' },
]);
