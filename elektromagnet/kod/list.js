import { otazky, pevne } from '../../spolecne/kod/list.js';
import { elektromagnet, zvonek } from './schema.js';

const cara = '<u>&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;</u>';
const dve = `<div class="dvojice"><figure><figcaption>a)</figcaption>${elektromagnet({ poly: 'NS', zdroj: 'neznamy' })}</figure><figure><figcaption>b)</figcaption>${elektromagnet({ plus: 1, poly: 'NS', zdroj: 'neznamy' })}</figure></div>`;

// Otázky z Vojtova listu 2. Odpovědi tu nejsou, stránka je dostane z databáze po zadání PINu (docs/odpovedi.md).
export const OTAZKY = otazky([
  { o: 'Co je to elektromagnet?' },
  { o: 'Vysvětli, proč musí být jádro elektromagnetu z magneticky měkké oceli.' },
  { o: 'Doplň věty o trvalém magnetu a elektromagnetu.', vzdy: pevne(`<p class="doplnit">Na rozdíl od ${cara} magnetu lze magnetické pole ${cara} vypnout. Stane se tak, když bude ${cara} elektromagnetu protékat ${cara} proud. U trvalého magnetu jsou póly ${cara}, u elektromagnetu je lze vyměnit tak, že ${cara} zdroj el. napětí.</p>`) },
  { o: 'Doplň části zvonku a napiš, jak zvonek funguje.', vzdy: zvonek({ popisky: '?' }) },
  { o: 'V jakých oborech a jaké využití má elektromagnet?' },
  { o: 'Urči, kde je kladný a záporný pól zdroje, aby magnetické póly byly podle obrázku.', vzdy: dve },
]);
