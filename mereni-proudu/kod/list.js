import { otazky } from '../../spolecne/kod/list.js';
import { graf, osa } from './schema.js';

const maly = (T, okno, krok) => graf({ um: 1, f: 1 / T, okno, krok, ms: false, co: 'proud', vyska: 330, x: 60, w: 340, popis: `Graf střídavého proudu, vrcholy jsou od sebe ${T.toLocaleString('cs-CZ')} s` });

// Otázky z Vojtova listu 7. Odpovědi tu nejsou, stránka je dostane z databáze po zadání PINu (docs/odpovedi.md).
export const ULOHY = otazky([
  { o: 'Napiš, jak dělíme střídavé napětí.' },
  { o: 'Efektivní napětí v síti je 230 V. Vypočítej maximální hodnotu.' },
  { o: 'Urči z grafů periodu a frekvenci střídavého proudu.', vzdy: `<div class="dvojice"><div>${maly(0.5, 1, 0.25)}</div><div>${maly(0.2, 0.4, 0.1)}</div></div>` },
  { o: 'Doplň do grafu efektivní hodnotu, urči periodu a frekvenci. Kde toto napětí najdeme?', vzdy: graf({ um: 325, f: 50, okno: 0.05, krok: 0.01, osaU: osa(325), perioda: '', vyska: 390 }) },
  { o: 'Jaké napětí se dříve používalo v Českých zemích, proč se přešlo na vyšší?' },
]);
// Otázky z druhé strany listu
export const OTAZKY = otazky([
  { o: 'Popiš graf střídavého proudu.' },
  { o: 'Co je frekvence střídavého proudu?' },
  { o: 'Co je efektivní hodnota elektrického napětí a proudu?' },
  { o: 'Načrtni graf síťového napětí.' },
  { o: 'Načrtni graf střídavého napětí, když voltmetr ukázal 60 V a frekvence je 20 Hz.' },
  { o: 'Jakou hodnotu ukáže ampérmetr, když maximální hodnota střídavého proudu je 60 mA?' },
  { o: 'Voltmetr ukázal 35 V. Jaké je maximální napětí?' },
  { o: 'Frekvence je 40 Hz a voltmetr ukázal 150 V. Jaká je perioda a jak bude vypadat graf?' },
]);
