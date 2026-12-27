import { otazky } from '../../spolecne/kod/list.js';
import { graf, osa } from './schema.js';

const zl = (a, b) => `<span class="zl"><span>${a}</span><span>${b}</span></span>`, V = (z, i = '') => `<span class="v">${z}${i ? `<sub>${i}</sub>` : ''}</span>`;
const NB = '\u00a0', radek = (t) => `<div class="vzorec">${t}</div>`;
const maly = (T, okno, krok) => graf({ um: 1, f: 1 / T, okno, krok, ms: false, co: 'proud', vyska: 330, x: 60, w: 340, popis: `Graf střídavého proudu, vrcholy jsou od sebe ${T.toLocaleString('cs-CZ')} s` });
const DVA = (a = '', b = '') => `<div class="dvojice"><div>${maly(0.5, 1, 0.25)}${a}</div><div>${maly(0.2, 0.4, 0.1)}${b}</div></div>`;
const sit = (uef) => graf({ um: 325, f: 50, okno: 0.05, krok: 0.01, osaU: osa(325, uef), perioda: uef ? `20${NB}ms` : '', vyska: 390 });

// Úlohy z první strany Vojtova listu 7, odpovědi vycházejí z jeho řešení.
export const ULOHY = otazky([
  { o: 'Napiš, jak dělíme střídavé napětí.', a: `<ul><li><b>maximální</b> (amplituda) ${V('U', 'm')}: největší hodnota, vrchol křivky</li><li><b>efektivní</b> ${V('U')}: tu ukáže voltmetr</li><li><b>okamžité</b> ${V('u')}: napětí v jednom okamžiku</li></ul>` },
  { o: 'Efektivní napětí v síti je 230 V. Vypočítej maximální hodnotu.', a: `${radek(`${V('U')} = 0,7 · ${V('U', 'm')}`)}${radek(`${V('U', 'm')} = ${V('U')} : 0,7 = 230${NB}V : 0,7 ≐ <b>329${NB}V</b>`)}<p>Číslo 0,7 je zaokrouhlené. Přesnější výpočet:</p>${radek(`${V('U', 'm')} = √2 · 230${NB}V ≐ <b>325${NB}V</b>`)}<p>Proto je v grafech 325${NB}V.</p>` },
  { o: 'Urči z grafů periodu a frekvenci střídavého proudu.', vzdy: DVA(), a: DVA(...[['0,5', '2'], ['0,2', '5']].map(([T, f]) => `<div class="vzorec">${V('T')} = ${T}${NB}s</div><div class="vzorec">${V('f')} = ${zl('1', V('T'))} = ${zl('1', `${T}${NB}s`)} = <b>${f}${NB}Hz</b></div>`)) },
  { o: 'Doplň do grafu efektivní hodnotu, urči periodu a frekvenci. Kde toto napětí najdeme?', vzdy: sit(), a: `${sit(230)}${radek(`${V('T')} = 20${NB}ms = 0,02${NB}s, ${V('f')} = 1 : 0,02${NB}s = <b>50${NB}Hz</b>`)}${radek(`${V('U')} = 0,7 · 325${NB}V = 227,5${NB}V ≐ <b>230${NB}V</b>`)}<p>Toto napětí je v${NB}zásuvce.</p>` },
  { o: 'Jaké napětí se dříve používalo v Českých zemích, proč se přešlo na vyšší?', a: '<p>Dříve 220 V, ještě dříve i 120 V. Dnes je v zásuvce 230 V, 50 Hz.</p><p>Při vyšším napětí stačí pro stejný příkon menší proud. Vedení se méně zahřívá, ztráty jsou menší a stačí tenčí vodiče. Na 230 V se napětí v Evropě sjednotilo.</p>' },
]);

// Otázky z druhé strany listu 7
export const OTAZKY = otazky([
  { o: 'Popiš graf střídavého proudu.', a: `<p>Je to sinusoida. Proud roste od nuly do maxima, klesá zpátky na nulu, změní směr a totéž proběhne opačně. Vše se opakuje s periodou ${V('T')}.</p>${graf({ um: 1, f: 50, okno: 0.04, krok: 0.01, co: 'proud', perioda: '<tspan font-style="italic">T</tspan>', vyska: 400 })}` },
  { o: 'Co je frekvence střídavého proudu?', a: `<p>Počet period (kmitů) za jednu sekundu. Jednotka je hertz (Hz).</p><div class="vzorec obri">${V('f')} = ${zl('1', V('T'))}</div>` },
  { o: 'Co je efektivní hodnota elektrického napětí a proudu?', a: `<p>Hodnota stejnosměrného napětí (proudu), které by v rezistoru za stejnou dobu vyvinulo stejné teplo.</p>${radek(`${V('U')} = 0,7 · ${V('U', 'm')}`)}${radek(`${V('I')} = 0,7 · ${V('I', 'm')}`)}<p>Voltmetr i ampérmetr ukazují efektivní hodnotu.</p>` },
  { o: 'Načrtni graf síťového napětí.', a: `${sit(230)}<p>${V('U')} = 230${NB}V, ${V('U', 'm')} ≐ 325${NB}V, ${V('f')} = 50${NB}Hz, ${V('T')} = 20${NB}ms.</p>` },
  { o: 'Načrtni graf střídavého napětí, když voltmetr ukázal 60 V a frekvence je 20 Hz.', a: `${radek(`${V('U', 'm')} = 60${NB}V : 0,7 ≐ <b>85,7${NB}V</b>`)}${radek(`${V('T')} = 1 : 20${NB}Hz = 0,05${NB}s = <b>50${NB}ms</b>`)}${graf({ um: 60 / 0.7, f: 20, okno: 0.1, krok: 0.025, osaU: osa(60 / 0.7, 60), perioda: `50${NB}ms` })}` },
  { o: 'Jakou hodnotu ukáže ampérmetr, když maximální hodnota střídavého proudu je 60 mA?', a: `${radek(`${V('I')} = 0,7 · ${V('I', 'm')} = 0,7 · 60${NB}mA = <b>42${NB}mA</b>`)}<p>Ampérmetr ukáže 42 mA.</p>` },
  { o: 'Voltmetr ukázal 35 V. Jaké je maximální napětí?', a: `${radek(`${V('U', 'm')} = ${V('U')} : 0,7 = 35${NB}V : 0,7 = <b>50${NB}V</b>`)}<p>Maximální napětí je 50 V.</p>` },
  { o: 'Frekvence je 40 Hz a voltmetr ukázal 150 V. Jaká je perioda a jak bude vypadat graf?', a: `${radek(`${V('T')} = 1 : 40${NB}Hz = 0,025${NB}s = <b>25${NB}ms</b>`)}${radek(`${V('U', 'm')} = 150${NB}V : 0,7 ≐ <b>214,3${NB}V</b>`)}${graf({ um: 150 / 0.7, f: 40, okno: 0.05, krok: 0.0125, osaU: osa(150 / 0.7, 150), perioda: `25${NB}ms` })}` },
]);
