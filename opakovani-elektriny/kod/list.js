import { otazky } from '../../spolecne/kod/list.js';
import { obvod2d } from './schema.js';
import { trojuhelnik } from './vzorce.js';

const zn = (pismeno, jednotka) => `<dl class="znacky"><dt class="v">${pismeno}</dt><dd>značka veličiny</dd><dt>${jednotka[1]}</dt><dd>jednotka <b>${jednotka[0]}</b></dd></dl>`;
const radky = (r) => r.map((t) => `<p>${t}</p>`).join('');
const NIC = '…';
// Otázky z listu 3, základem odpovědí je Vojtovo řešení
export const OTAZKY = otazky([
  { o: 'Jakou má elektrické napětí značku a jednotku?', a: zn('U', ['volt', 'V']) },
  { o: 'Jakou má elektrický proud značku a jednotku?', a: zn('I', ['ampér', 'A']) },
  { o: 'Jakou má elektrický odpor značku a jednotku?', a: zn('R', ['ohm', 'Ω']) },
  { o: 'Čím větší odpor má vodič, tím … proud jím teče.', a: '<p>Tím <b>menší</b> proud jím teče.</p><p>Platí to při stejném napětí.</p>' },
  { o: 'Čím měříme proud a čím napětí? V jakém zapojení?', a: '<p>Proud měříme <b>ampérmetrem</b> v <b>sériovém</b> zapojení (v řadě).</p><p>Napětí měříme <b>voltmetrem</b> v <b>paralelním</b> zapojení (vedle).</p>' },
  { o: 'Jaké napětí je v zásuvce, v tužkové baterii a v akumulátoru auta?', a: '<ul><li>zásuvka <b>230 V</b></li><li>tužková baterie <b>1,5 V</b></li><li>akumulátor v autě <b>12 V</b></li></ul>' },
  { o: 'Nakresli základní obvod. Co v něm musí být a jaké podmínky musí splnit?', a: `<div class="vedle-sebe">${obvod2d({ jas: 1 })}<div><p><b>Musí v něm být</b> zdroj napětí, spotřebič, spínač a vodiče.</p><p><b>Podmínky:</b> obvod je uzavřený a je v něm zdroj napětí.</p></div></div>` },
  { o: 'Jakou má elektrická práce značku a jednotku?', a: zn('W', ['joule', 'J']) },
  { o: 'Jakou má výkon značku a jednotku?', a: `${zn('P', ['watt', 'W'])}<p class="male">Pozor: <span class="v">W</span> kurzívou je práce, W u čísla je watt.</p>` },
  { o: 'Doplň trojúhelník pro výpočet práce a výkonu.', vzdy: `<div class="dvojice">${trojuhelnik([NIC, NIC, NIC])}${trojuhelnik([NIC, NIC, NIC])}</div>`, a: `<div class="dvojice">${trojuhelnik(['W', 'P', 't'])}${trojuhelnik(['P', 'U', 'I'])}</div>` },
  { o: 'Urči příkon a odpor 12 V automobilové žárovky, kterou prochází proud 3 A.', a: radky(['<span class="v">P</span> = <span class="v">U</span> · <span class="v">I</span> = 12 V · 3 A = <b>36 W</b>', '<span class="v">R</span> = <span class="v">U</span> : <span class="v">I</span> = 12 V : 3 A = <b>4 Ω</b>', 'Příkon žárovky je 36 W, její odpor je 4 Ω.']) },
  { o: 'Spotřebičem na 28 V teče 60 s proud 200 mA. Jakou práci vykonají síly elektrického pole?', a: radky(['200 mA = 0,2 A', '<span class="v">W</span> = <span class="v">U</span> · <span class="v">I</span> · <span class="v">t</span> = 28 V · 0,2 A · 60 s = <b>336 J</b>', 'Síly elektrického pole vykonají práci 336 J.']) },
]);
