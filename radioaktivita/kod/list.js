import { otazky } from '../../spolecne/kod/list.js';
import { pronik2d } from './schema.js';

// Otázky z Vojtova listu 16 doslova, základem odpovědí je jeho řešení.
const p = (...r) => r.map((t) => `<p>${t}</p>`).join(''), ul = (...r) => `<ul>${r.map((t) => `<li>${t}</li>`).join('')}</ul>`, male = (t) => `<p class="male">${t}</p>`;
export const OTAZKY = otazky([
  { o: 'Co je to radioaktivita?', a: p('<b>Samovolná přeměna nestabilních atomových jader.</b> Jádra při ní vysílají radioaktivní záření.', 'Objevil ji <b>Henri Becquerel</b> v roce 1896, zkoumali ji manželé <b>Curieovi</b>.') },
  { o: 'Jaké známe radionuklidy?', a: `${p('Jsou to nuklidy s nestabilním (radioaktivním) jádrem:')}${ul('<b>uran 235</b> a <b>uran 238</b>', '<b>radon 222</b> a <b>radium 226</b>', '<b>uhlík 14</b>', '<b>jod 131</b> a <b>cesium 137</b>')}` },
  { o: 'Jaké 4 typy záření rozlišujeme?', a: ul('<b class="kladny">alfa (α)</b>: jádra helia', '<b class="zaporny">beta (β)</b>: rychlé elektrony', '<b class="gama">gama (γ)</b>: elektromagnetické vlnění', '<b class="neutron">neutronové (n)</b>: volné neutrony') },
  { o: 'Nakresli a popiš pronikavost jednotlivých typů záření.', a: `<div class="sobr">${pronik2d()}<div><p><b class="kladny">α</b> zastaví list papíru</p><p><b class="zaporny">β</b> zastaví několik milimetrů hliníku</p><p><b class="gama">γ</b> zeslabí silná deska z olova nebo betonu</p><p><b class="neutron">n</b> zastaví voda nebo beton</p></div></div>` },
  { o: 'Jaké výhody v jakých oborech může mít radioaktivita?', a: `<div class="obory">${ul('<b>medicína</b>: ozařování nádorů, sterilizace nástrojů, vyšetření PET', '<b>energetika</b>: jaderné elektrárny', '<b>průmysl</b>: kontrola svarů, měření tloušťky', '<b>archeologie</b>: stáří podle uhlíku 14', '<b>zemědělství a potraviny</b>: ozařování, šlechtění rostlin', '<b>domácnost</b>: hlásiče kouře')}${male('Rentgen do medicíny patří taky, ale jeho záření vzniká elektřinou, ne přeměnou jader.')}</div>` },
  { o: 'Jaké nevýhody má radioaktivita?', a: ul('Ničí živé buňky a poškozuje DNA: nemoc z ozáření, rakovina.', 'Odpad zůstává nebezpečný <b>desítky tisíc let</b>.', 'Hrozí havárie (Černobyl, Fukušima) a zneužití (jaderné zbraně).', 'Záření <b>nevidíme ani necítíme</b>.') },
]);
