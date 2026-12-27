import { otazky } from '../../spolecne/kod/list.js';
import { graf } from './schema.js';

const zl = (a, b) => `<span class="zl"><span>${a}</span><span>${b}</span></span>`, V = (z) => `<span class="v">${z}</span>`;
// Otázky z Vojtova listu 6, odpovědi vycházejí z jeho řešení.
export const OTAZKY = otazky([
  { o: 'Kdy vzniká v cívce střídavý proud?', a: '<ul><li>Když se cívka otáčí v magnetickém poli, tedy mezi póly magnetu.</li><li>Když se magnet otáčí v blízkosti cívky. Tak pracuje alternátor v elektrárně.</li></ul>' },
  { o: 'Proč se tomuto proudu říká střídavý?', a: '<p>Protože se v něm pravidelně (periodicky) mění směr i velikost proudu.</p>' },
  { o: 'Popiš, jak se s časem mění velikost střídavého proudu.', a: `<p>Velikost se mění pravidelně: roste od nuly do maxima a klesá zpátky na nulu. Pak proud změní směr a totéž proběhne opačně. Průběh se jmenuje sinusoida.</p>${graf({ max: true })}` },
  { o: 'Co je to perioda střídavého proudu?', a: '<p>Doba, za kterou proběhne jeden kmit. Pak se průběh proudu opakuje.</p>' },
  { o: 'Napiš značku a jednotku periody.', a: `<dl class="znacky"><dt>${V('T')}</dt><dd>značka periody</dd><dt>s</dt><dd>jednotka, sekunda</dd></dl>` },
  { o: 'Co je to frekvence střídavého proudu?', a: '<p>Počet period (kmitů) za jednu sekundu.</p>' },
  { o: 'Napiš značku a jednotku frekvence.', a: `<dl class="znacky"><dt>${V('f')}</dt><dd>značka frekvence</dd><dt>Hz</dt><dd>jednotka, hertz</dd></dl>` },
  { o: 'Napiš vztah pro výpočet periody a frekvence střídavého proudu.', a: `<div class="dvojice"><div><p>perioda</p><div class="vzorec obri">${V('T')}= ${zl('1', V('f'))}</div></div><div><p>frekvence</p><div class="vzorec obri">${V('f')}= ${zl('1', V('T'))}</div></div></div>` },
  { o: 'Jaký je rozdíl mezi střídavým a stejnosměrným proudem, jaké jsou jejich zdroje?', a: '<p><b>Střídavý proud</b> pravidelně mění směr i velikost. Zdrojem je alternátor v elektrárně, doma zásuvka (230 V, 50 Hz).</p><p><b>Stejnosměrný proud</b> teče pořád stejným směrem. Zdrojem je baterie, článek, akumulátor, solární článek nebo dynamo s komutátorem.</p>' },
]);
