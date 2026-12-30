import { otazky } from '../../spolecne/kod/list.js';

// Metodický list NEZkreslené vědy „Skladování energie“ (Mgr. Jan Podpěra), doslova. Odpovědi tu nejsou, stránka je dostane z databáze po zadání PINu (docs/odpovedi.md).
export const OTAZKY = otazky([
  { o: 'Jaké znáte druhy elektráren?' },
  { o: 'Který druh elektráren nepoužívá pro výrobu elektrické energie generátor?' },
  { o: 'Jaký je princip tepelné a jaderné elektrárny?' },
  { o: 'Jaký je princip vodních elektráren?' },
  { o: 'Jaký je princip větrných elektráren?' },
  { o: 'Jaké znáte druhy baterií?' },
  { o: 'Jaké známe nejefektivnější řešení ukládání velkého množství energie?' },
  { o: 'Kde se nachází největší přečerpávací vodní elektrárna v České republice?' },
  { o: 'Na jakém principu pracuje přečerpávací vodní elektrárna?' },
  { o: 'Jak můžeme elektrickou energii skladovat pomocí stlačeného vzduchu?' },
  { o: 'Jak můžeme skladovat elektrickou energii v setrvačnících?' },
  { o: 'Jaká je účinnost výroby elektrické energie pomocí setrvačníků?' },
  { o: 'Jaké jsou nároky na setrvačníky?' },
  { o: 'Jaké jsou výhody ukládání elektrické energie do setrvačníků?' },
]);
// Doplňovačka ze stejného listu: nápověda, počet písmen a kolikáté písmeno patří do tajenky
export const DOPLNOVACKA = [
  { pismen: 9, t: 0, o: 'Stroj, který přeměňuje mechanickou energii na elektrickou energii.' },
  { pismen: 4, t: 2, o: 'Jeden ze zdrojů energie pro tepelné elektrárny.' },
  { pismen: 10, t: 3, o: 'Zařízení, ve kterém se může schovat velké množství kinetické energie.' },
  { pismen: 10, t: 5, o: 'Přečerpávací elektrárna v České republice. Leží u Vltavy. Byla vybudována v roce 1947.' },
  { pismen: 7, t: 0, o: 'Další zdroj energie pro tepelné elektrárny. Jedná se o obnovitelný zdroj energie.' },
  { pismen: 8, t: 1, o: 'První jaderná elektrárna v České republice. Leží nedaleko Třebíče.' },
  { pismen: 8, t: 0, o: 'Druh elektrárny, který nepoužívá turbínu. Pracuje na principu fotoefektu.' },
];
