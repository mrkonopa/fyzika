import { otazky } from '../../spolecne/kod/list.js';
import { schema, zn } from './schema.js';
const v = (p, i, t) => `<span class="v ${t || ''}">${p}${i ? `<sub>${i}</sub>` : ''}</span>`;
const zl = (a, b) => `<span class="zl"><span>${a}</span><span>${b}</span></span>`;
const N1 = v('N', 1, 'prim'), N2 = v('N', 2, 'sek'), U1 = v('U', 1, 'prim'), U2 = v('U', 2, 'sek'), p = v('p');

// Otázky z Vojtova listu 8, odpovědi vycházejí z jeho řešení.
export const OTAZKY = otazky([
  { o: 'Co je to transformátor?', a: '<p>Zařízení, které zvyšuje nebo snižuje střídavé napětí.</p><p>Střídavý proud v primární cívce vytváří proměnné magnetické pole. To se jádrem přenáší do sekundární cívky a vyvolá v ní napětí. Je to elektromagnetická indukce.</p>' },
  { o: 'Popiš transformátor.', vzdy: schema({ trida: 'velke' }), a: schema({ trida: 'velke', popisky: { vlevo: `primární cívka ${zn('N', 1)}`, vpravo: `sekundární cívka ${zn('N', 2)}`, u1: zn('U', 1), u2: zn('U', 2), jadro: 'jádro' } }) },
  { o: 'Napiš k jednotlivým značkám, co znamenají.', vzdy: `<dl class="znacky"><dt>${N1}</dt><dt>${N2}</dt><dt>${U1}</dt><dt>${U2}</dt><dt>${p}</dt></dl>`, a: `<dl class="znacky"><dt>${N1}</dt><dd>počet závitů primární cívky</dd><dt>${N2}</dt><dd>počet závitů sekundární cívky</dd><dt>${U1}</dt><dd>vstupní (primární) napětí</dd><dt>${U2}</dt><dd>výstupní (sekundární) napětí</dd><dt>${p}</dt><dd>transformační poměr</dd></dl>` },
  { o: 'Co je to transformační poměr?', a: `<p>Poměr výstupního a vstupního napětí. Je stejný jako poměr počtu závitů sekundární a primární cívky.</p><p>${p}&nbsp;&gt;&nbsp;1: transformátor napětí zvyšuje.<br>${p}&nbsp;&lt;&nbsp;1: transformátor napětí snižuje.</p>` },
  { o: 'Napiš vztah (vzorec) pro výpočet transformačního poměru.', a: `<div class="vzorec obri">${p} = ${zl(U2, U1)} = ${zl(N2, N1)}</div>` },
  { o: 'Na co se během práce transformátoru mění část elektrické energie? Jak tento problém řešíme?', a: '<p>Část energie se mění na teplo. Hřejí vodiče cívek, protože mají odpor, a jádro, protože v něm vznikají vířivé proudy.</p><p>Jádro se proto skládá z tenkých izolovaných plechů. Zbylé teplo odvádí vzduch (žebra, ventilátor) nebo olej.</p>' },
  { o: 'Kde všude můžeme najít transformátory?', a: '<ul><li>v nabíječkách a adaptérech, ve zdrojích elektroniky, v mikrovlnné troubě, ve svářečce, u domovního zvonku</li><li>v elektrárnách, kde zvyšují napětí pro dálkové vedení</li><li>v rozvodnách a trafostanicích ve městech a vesnicích</li><li>v elektrických lokomotivách na střídavý proud</li></ul>' },
]);
