import { otazky } from '../../spolecne/kod/list.js';

// Metodický list NEZkreslené vědy „Skladování energie“ (Mgr. Jan Podpěra), doslova. Základem odpovědí je Vojtovo řešení.
const p = (...r) => r.map((t) => `<p>${t}</p>`).join('');
export const OTAZKY = otazky([
  { o: 'Jaké znáte druhy elektráren?', a: '<ul><li><b>tepelné</b> (uhelné, plynové)</li><li><b>jaderné</b></li><li><b>vodní</b></li><li><b>větrné</b></li><li><b>sluneční</b> (fotovoltaické)</li><li><b>geotermální</b> (využívají teplo Země)</li></ul>' },
  { o: 'Který druh elektráren nepoužívá pro výrobu elektrické energie generátor?', a: p('<b>Sluneční (fotovoltaické)</b> elektrárny.', 'Proud vzniká přímo ve fotovoltaických článcích.') },
  { o: 'Jaký je princip tepelné a jaderné elektrárny?', a: p('<b>Teplo</b> přemění vodu na <b>páru</b>. Pára roztočí <b>turbínu</b> a ta <b>generátor</b>.', 'V tepelné elektrárně vzniká teplo spalováním paliva, v jaderné štěpením uranu.') },
  { o: 'Jaký je princip vodních elektráren?', a: p('Padající <b>voda</b> roztáčí <b>turbínu</b> a ta pohání <b>generátor</b>.') },
  { o: 'Jaký je princip větrných elektráren?', a: p('<b>Vítr</b> roztáčí lopatky <b>rotoru</b> a ten pohání <b>generátor</b>.') },
  { o: 'Jaké znáte druhy baterií?', a: '<ul><li><b>olověné</b> (autobaterie)</li><li><b>lithium-iontové</b> (mobil, elektromobil)</li><li><b>NiMH</b> (nabíjecí tužkové)</li><li><b>alkalické</b> (jednorázové tužkové)</li></ul><p class="male">Bateriím, které jdou znovu nabít, se říká akumulátory.</p>' },
  { o: 'Jaké známe nejefektivnější řešení ukládání velkého množství energie?', a: p('<b>Přečerpávací vodní elektrárny.</b>') },
  { o: 'Kde se nachází největší přečerpávací vodní elektrárna v České republice?', a: p('<b>Dlouhé Stráně</b> v Jeseníkách, nedaleko Pradědu.') },
  { o: 'Na jakém principu pracuje přečerpávací vodní elektrárna?', a: p('Když je elektřiny <b>přebytek</b>, čerpá vodu do <b>horní nádrže</b>.', 'Když jí je <b>nedostatek</b>, teče voda dolů přes <b>turbínu</b> a vyrábí elektřinu.') },
  { o: 'Jak můžeme elektrickou energii skladovat pomocí stlačeného vzduchu?', a: p('Přebytečnou elektřinou se <b>stlačí vzduch</b> do podzemních prostor.', 'Stlačený vzduch pak pohání <b>turbínu s generátorem</b>.') },
  { o: 'Jak můžeme skladovat elektrickou energii v setrvačnících?', a: p('<b>Elektromotor</b> roztočí těžký setrvačník.', 'Setrvačník se točí dál a pohání <b>generátor</b>. Je to tentýž stroj, motor pracuje jako generátor.') },
  { o: 'Jaká je účinnost výroby elektrické energie pomocí setrvačníků?', a: p('Vysoká, <b>asi 85 až 90 %</b>.', 'Setrvačník ale pomalu ztrácí energii třením.') },
  { o: 'Jaké jsou nároky na setrvačníky?', a: '<ul><li><b>pevný</b> a vyvážený kotouč (ocel, uhlíková vlákna)</li><li>vysoké otáčky</li><li><b>vakuum</b> a magnetická ložiska, aby se nebrzdil</li><li>bezpečný <b>kryt</b></li></ul>' },
  { o: 'Jaké jsou výhody ukládání elektrické energie do setrvačníků?', a: '<ul><li><b>rychle</b> se nabije i vybije, hned dodá velký výkon</li><li>vydrží <b>mnoho cyklů</b></li><li>má vysokou <b>účinnost</b></li></ul>' },
]);

// Doplňovačka ze stejného listu: slovo a pořadí písmene, které patří do tajenky
export const DOPLNOVACKA = [
  { slovo: 'GENERÁTOR', t: 0, o: 'Stroj, který přeměňuje mechanickou energii na elektrickou energii.' },
  { slovo: 'PLYN', t: 2, o: 'Jeden ze zdrojů energie pro tepelné elektrárny.' },
  { slovo: 'SETRVAČNÍK', t: 3, o: 'Zařízení, ve kterém se může schovat velké množství kinetické energie.' },
  { slovo: 'ŠTĚCHOVICE', t: 5, o: 'Přečerpávací elektrárna v České republice. Leží u Vltavy. Byla vybudována v roce 1947.' },
  { slovo: 'BIOMASA', t: 0, o: 'Další zdroj energie pro tepelné elektrárny. Jedná se o obnovitelný zdroj energie.' },
  { slovo: 'DUKOVANY', t: 1, o: 'První jaderná elektrárna v České republice. Leží nedaleko Třebíče.' },
  { slovo: 'SLUNEČNÍ', t: 0, o: 'Druh elektrárny, který nepoužívá turbínu. Pracuje na principu fotoefektu.' },
];
