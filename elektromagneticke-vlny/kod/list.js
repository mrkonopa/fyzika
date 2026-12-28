import { otazky } from '../../spolecne/kod/list.js';

// Otázky z Vojtova listu 14 doslova, základem odpovědí je jeho řešení.
const p = (...r) => r.map((t) => `<p>${t}</p>`).join(''), ul = (...r) => `<ul>${r.map((t) => `<li>${t}</li>`).join('')}</ul>`, male = (t) => `<p class="male">${t}</p>`;
export const OTAZKY = otazky([
  { o: 'Jaké známe druhy elektromagnetického záření?', a: `<ul class="dvasloupce">${['rádiové vlny', 'mikrovlny', 'infračervené záření', 'viditelné světlo', 'ultrafialové záření (UV)', 'rentgenové záření (RTG)', 'záření gama'].map((t) => `<li>${t}</li>`).join('')}</ul>${male('Seřazené od nejdelší vlnové délky po nejkratší.')}` },
  { o: 'Co je zvláštního na chování světla?', a: `${p('Chová se jako <b>vlnění</b> i jako <b>proud částic</b>, kterým říkáme fotony. Je to <b>dualismus</b>.')}${ul('vlnění: ohyb a interference (skládání vln)', 'částice: fotoefekt')}` },
  { o: 'Kteří fyzici zkoumali světlo z každé strany dualismu?', a: ul('<b>vlnění</b>: Christiaan Huygens, Thomas Young', '<b>částice (fotony)</b>: Isaac Newton, Albert Einstein') },
  { o: 'Jaké druhy světla vyzařuje Slunce?', a: `${ul('<b>viditelné světlo</b>', '<b>infračervené</b> (tepelné) záření', '<b>ultrafialové</b> záření')}${male('Slabě i rádiové vlny, rentgenové záření a záření gama.')}` },
  { o: 'Jaká je účinnost klasické žárovky, jaký jev využívá pro svou funkci?', a: p('<b>Jen asi 5 %</b>, zbytek se mění na teplo.', 'Svítí rozžhavené wolframové vlákno. Je to <b>teplotní záření</b>.') },
  { o: 'Co je to luminiscence?', a: p('<b>Studené světélkování</b>: látka vyzařuje světlo, aniž by se zahřála.', 'Svítí tak zářivky, LED a světlušky.') },
  { o: 'Co je to fotoefekt?', a: `${p('Světlo (fotony) dopadá na kov a <b>vyráží z jeho povrchu elektrony</b>.', 'Využití: fotobuňky, fotočlánky a solární články, čidla (třeba automatické dveře nebo osvětlení).')}${male('V solárním článku elektron z látky nevyletí, jen se v ní uvolní. Je to vnitřní fotoefekt.')}` },
  { o: 'Jaké druhy UV záření známe, označ, jaké jsou pro nás škodlivé.', a: `${ul('<b>UVA</b>: stárnutí kůže', '<b>UVB</b>: spálení kůže', '<b>UVC</b>: nejškodlivější, zadrží ho ale atmosféra')}${male('Škodlivé jsou všechny tři.')}` },
  { o: 'Jak můžeme pozorovat infračervené záření?', a: `${ul('<b>termokamerou</b> (termovizí)', 'přístrojem pro <b>noční vidění</b>', '<b>infračerveným teploměrem</b>')}${p('Kůží ho cítíme jako <b>teplo</b>.')}` },
]);
