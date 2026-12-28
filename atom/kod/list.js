import { otazky } from '../../spolecne/kod/list.js';
import { bohr2d } from './schema.js';

// Otázky z Vojtova listu 15 doslova, základem odpovědí je jeho řešení.
const p = (...r) => r.map((t) => `<p>${t}</p>`).join(''), ul = (...r) => `<ul>${r.map((t) => `<li>${t}</li>`).join('')}</ul>`, male = (t) => `<p class="male">${t}</p>`;
export const OTAZKY = otazky([
  { o: 'Co stojí za teorií atomu?', a: `${p('Řečtí filozofové <b>Leukippos</b> a jeho žák <b>Démokritos</b> (5. století př.&nbsp;n.&nbsp;l.).', 'Hmotu nejde dělit donekonečna. Skládá se z nejmenších nedělitelných částic, <b>atomů</b> (řecky atomos = nedělitelný).', 'Vědecky: <b>John Dalton</b> (19. století).')}` },
  { o: 'Co objevil v roce 1899 Ernest Rutherford?', a: `${p('<b>Dva druhy radioaktivního záření:</b>')}${ul('záření <b>alfa</b> (kladně nabité)', 'záření <b>beta</b> (záporně nabité)')}${male('Jádro atomu popsal až v roce 1911.')}` },
  { o: 'Co při svém pokusu zjistil?', a: p('Ostřeloval zlatou fólii částicemi alfa. <b>Většina prošla</b>, jen málo se jich odchýlilo nebo odrazilo zpět.', 'Atom má <b>malé kladné jádro</b> a v něm skoro celou hmotnost.', 'Zbytek atomu (obal) je <b>skoro prázdný</b>.') },
  { o: 'Jaké jsou asi rozměry atomu?', a: `${ul('<b>atom</b> asi 10<sup>−10</sup>&nbsp;m (desetimiliontina milimetru)', '<b>jádro</b> asi 10<sup>−15</sup>&nbsp;m')}${p('Jádro je asi <b>100 000krát menší</b> než atom.')}` },
  { o: 'Nakresli a popiš Bohrův model atomu. Vyznač <span class="v">p</span>, <span class="v">e</span>, <span class="v">n</span> a nukleony.', a: `<div class="sobr">${bohr2d({ popisky: false, h: 452 })}<div><p class="kladny"><b>proton p<sup>+</sup></b>: kladný náboj</p><p class="neutron"><b>neutron n<sup>0</sup></b>: bez náboje</p><p class="zaporny"><b>elektron e<sup>−</sup></b>: záporný náboj</p><p><b>nukleony</b> = protony a neutrony v jádře</p><p class="male">Lithium: 3 p<sup>+</sup>, 4 n<sup>0</sup>, 3 e<sup>−</sup>. V první vrstvě obalu jsou 2&nbsp;elektrony, ve druhé&nbsp;1.</p></div></div>` },
  { o: 'Jaké síly drží atom pohromadě?', a: ul('<b>elektromagnetická síla</b> drží elektrony v obalu', '<b>silná jaderná síla</b> drží protony a neutrony v jádře') },
  { o: 'Čím se jednotlivé atomy liší?', a: p('<b>Počtem protonů</b> v jádře (protonovým číslem <span class="v">Z</span>), a tím i počtem elektronů v obalu.') },
  { o: 'Co je to izotop?', a: `${p('Atomy <b>téhož prvku</b>, které mají stejné protonové, ale <b>různé nukleonové číslo</b>. Liší se počtem neutronů.')}${male('Třeba uhlík 12 a uhlík 14.')}` },
  { o: 'Co je to nuklid?', a: `${p('Soubor <b>stejných atomů</b>. Mají stejné protonové i nukleonové číslo, tedy stejně protonů i neutronů.')}${male('Třeba uran 235.')}` },
  { o: 'Co je to chemický prvek?', a: `${p('Látka složená z atomů se <b>stejným protonovým číslem</b>.', 'Počtem neutronů se lišit můžou, to jsou izotopy.')}` },
  { o: 'K čemu se dá přirovnat model atomu a vzdálenosti mezi jeho částicemi?', a: `${p('Atom je skoro prázdný.', 'Kdyby bylo jádro velké jako <b>hrášek (5 mm)</b>, měl by atom průměr asi <b>500 m</b>.')}${male('To je asi pět fotbalových hřišť za sebou.')}` },
]);
