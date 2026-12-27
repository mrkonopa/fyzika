import { otazky } from '../../spolecne/kod/list.js';
import { motor2d } from './schema.js';

const strom = (dily) => `<div class="stromy"><div><h3>elektromotor</h3><ul>${dily[0].map((t) => `<li>${t}</li>`).join('')}</ul></div><div><h3>typ</h3><ul>${dily[1].map((t) => `<li>${t}</li>`).join('')}</ul></div></div>`;
const NIC = '&nbsp;';
// Otázky z listu 4, základem odpovědí je Vojtovo řešení
export const OTAZKY = otazky([
  { o: 'Vysvětli, proč se cívka s proudem otáčí v magnetickém poli.', a: `<div class="sobr">${motor2d({ u: 2.65 })}<div><p>Cívkou prochází proud, proto se kolem ní vytvoří magnetické pole. Cívka se chová jako magnet.</p><p>Její póly jsou přitahovány a odpuzovány póly magnetu (statoru), a proto se cívka otáčí.</p></div></div>` },
  { o: 'K jaké přeměně energie dochází v elektromotoru?', a: '<p><b>Elektrická energie</b> se mění na <b>pohybovou</b> (mechanickou), část i na teplo.</p>' },
  { o: 'Komu se podařilo uvést vodič do trvalého pohybu?', a: '<p><b>Michaelu Faradayovi</b> v roce 1821. Vodič s proudem obíhal kolem magnetu.</p>' },
  { o: 'Ze kterých částí se skládá a na jaké typy můžeme rozdělit elektromotor?', vzdy: strom([[NIC, NIC, NIC, NIC], [NIC, NIC]]), a: `${strom([['stator (magnet)', 'rotor (kotva s cívkou)', 'komutátor', 'kartáče (uhlíky)'], ['stejnosměrný', 'střídavý']])}<p>Komutátor a kartáče nemají všechny motory. Střídavý motor na obrázku v listu je nemá.</p>` },
  { o: 'Co je to stator a rotor?', a: '<p><b>Stator</b> je nepohyblivá část motoru. Je to trvalý magnet nebo elektromagnet a vytváří magnetické pole.</p><p><b>Rotor</b> je otáčivá část motoru, kotva s cívkou na hřídeli. Otáčí se v magnetickém poli statoru.</p>' },
  { o: 'K čemu slouží komutátor?', a: '<p>Po každé půlotáčce obrací směr proudu v cívce rotoru, aby se rotor otáčel stále stejným směrem.</p>' },
  { o: 'Napiš příklady využití elektromotoru.', a: '<ul><li><b>Domácnost:</b> pračka, vysavač, mixér, fén, ventilátor, lednička (kompresor), myčka</li><li><b>Doprava:</b> elektromobil, koloběžka, elektrokolo, tramvaj, trolejbus, vlak, metro</li><li><b>Nářadí a hračky:</b> vrtačka, bruska, pila, aku šroubovák, modely, drony</li><li><b>Průmysl:</b> čerpadla, výtahy, jeřáby, dopravníky, roboti</li><li><b>V autě:</b> startér, stěrače, stahování oken, ventilátor topení</li></ul>' },
  { o: 'Může mít elektromotor i jiné využití?', a: '<p>Ano. Když jím otáčíme, pracuje jako <b>generátor</b> (dynamo) a vyrábí elektrický proud.</p><p>Například elektromobil nebo tramvaj při brzdění.</p>' },
  { o: 'Co je to „rekuperace“?', a: '<p>Zpětné získávání energie při brzdění.</p><p>Elektromotor pracuje jako generátor a vyrobená elektrická energie se vrací do baterie nebo do sítě (tramvaj, vlak, elektromobil).</p>' },
]);
