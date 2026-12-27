import { otazky, pevne } from '../../spolecne/kod/list.js';
import { elektromagnet, zvonek } from './schema.js';

const dve = (hotovo) => { const co = hotovo ? { sipky: true } : { zdroj: 'neznamy' }; return `<div class="dvojice"><figure><figcaption>a)</figcaption>${elektromagnet({ poly: 'NS', ...co })}</figure><figure><figcaption>b)</figcaption>${elektromagnet({ plus: 1, poly: 'NS', ...co })}</figure></div>`; };
const NIC = '<u>&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;</u>', veta = (s) => `<p class="doplnit">Na rozdíl od ${s[0]} magnetu lze magnetické pole ${s[1]} vypnout. Stane se tak, když bude ${s[2]} elektromagnetu protékat ${s[3]} proud. U trvalého magnetu jsou póly ${s[4]}, u elektromagnetu je lze vyměnit tak, že ${s[5]} zdroj el. napětí.</p>`;
const DOPLNIT = ['trvalého', 'elektromagnetu zapnout i', 'cívkou', 'elektrický', 'stálé', 'přepólujeme'];
// Otázky z listu 2, základem odpovědí je Vojtovo řešení
export const OTAZKY = otazky([
  { o: 'Co je to elektromagnet?', a: '<p>Cívka s jádrem z <b>magneticky měkké oceli</b>, kterou prochází elektrický proud.</p><p>Magnetem je jen tehdy, když cívkou teče proud. Můžeme ho tedy zapínat a vypínat.</p>' },
  { o: 'Vysvětli, proč musí být jádro elektromagnetu z magneticky měkké oceli.', a: '<p><b>Měkká ocel</b> se snadno zmagnetuje a po vypnutí proudu magnetické vlastnosti hned ztratí.</p><p><b>Tvrdá ocel</b> by zůstala zmagnetovaná i po vypnutí proudu. Stal by se z ní trvalý magnet.</p>' },
  { o: 'Doplň věty o trvalém magnetu a elektromagnetu.', vzdy: pevne(veta(DOPLNIT.map(() => NIC))), a: veta(DOPLNIT.map((t) => `<b>${t}</b>`)) },
  { o: 'Doplň části zvonku a napiš, jak zvonek funguje.', vzdy: zvonek({ popisky: '?' }), a: `<div class="zvonkem">${zvonek({ popisky: true })}<div><p>Po stisknutí tlačítka teče obvodem proud. Elektromagnet přitáhne kotvu a kladívko udeří do zvonu.</p><p>Kotva přitom odskočí od šroubu přerušovače a proud se přeruší. Pružná kotva se vrátí zpět.</p><p>Obvod se zase uzavře a vše se opakuje, dokud držíme tlačítko.</p></div></div>` },
  { o: 'V jakých oborech a jaké využití má elektromagnet?', a: '<ul><li><b>Domácnost:</b> zvonek, jistič, relé, zámek dveří, ventily v pračce a myčce</li><li><b>Průmysl:</b> jeřáby na železný šrot, třídění kovového odpadu, elektromotory</li><li><b>Zvuk a medicína:</b> reproduktor, sluchátka, magnetická rezonance</li><li><b>Doprava a věda:</b> vlaky maglev, urychlovače částic</li></ul>' },
  { o: 'Urči, kde je kladný a záporný pól zdroje, aby magnetické póly byly podle obrázku.', vzdy: dve(false), a: `${dve(true)}<p>V a) je kladný pól vlevo, v b) vpravo. Palec pravé ruky ukazuje k N, prsty ukazují směr proudu.</p>` },
]);
