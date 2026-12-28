import { otazky } from '../../spolecne/kod/list.js';
import { reakce2d } from './schema.js';

// Otázky z Vojtova listu 17 doslova, základem odpovědí je jeho řešení, čísla jsou ověřená v zdroje.md.
const p = (...r) => r.map((t) => `<p>${t}</p>`).join(''), ul = (...r) => `<ul>${r.map((t) => `<li>${t}</li>`).join('')}</ul>`, male = (t) => `<p class="male">${t}</p>`;
const typ = (t, popis) => `<div>${reakce2d({ typ: t })}<p>${popis}</p></div>`;
export const OTAZKY = otazky([
  { o: 'Jaké tři typy jaderných reakcí známe? Zakresli je.', a: `<div class="typy3">${typ('stepeni', '<b>Štěpení</b> těžkých jader: uran 235 po zásahu neutronem.')}${typ('fuze', '<b>Jaderná syntéza (fúze)</b>: slučování lehkých jader, z vodíku vzniká helium.')}${typ('premena', '<b>Radioaktivní přeměna</b> nestabilního jádra, tady vyletí částice alfa.')}</div>` },
  { o: 'Zapiš princip jaderné reakce a zákony, které ji doprovází.', a: `${p('Jádro se třeba po zásahu neutronem <b>přemění na jiná jádra</b> a uvolní se velká energie. Součet hmotností je po reakci o kousek menší: <b class="einstein"><span class="v">E</span> = <span class="v">m</span> · <span class="v">c</span><sup>2</sup></b>.', 'Platí zákon zachování:')}${ul('energie,', 'počtu nukleonů (součet horních čísel),', 'elektrického náboje (součet dolních čísel).')}` },
  { o: 'Může se jaderná reakce objevit v přírodě?', a: `${p('<b>Ano.</b>')}${ul('radioaktivní přeměna v horninách (uran, radon),', 'fúze ve hvězdách,', 'přírodní štěpný reaktor <b>Oklo</b> v Gabonu asi před 2 miliardami let.')}` },
  { o: 'K čemu lze jaderná reakce využít?', a: ul('<b>jaderné elektrárny</b>,', 'pohon ponorek a ledoborců,', 'výroba radionuklidů pro medicínu,', 'výzkum,', 'zbraně.') },
  { o: 'Co stojí za principem jaderné bomby?', a: `${p('<b>Neřízená řetězová štěpná reakce</b> uranu 235 nebo plutonia 239. Neutrony z každého štěpení způsobí několik dalších a obrovská energie se uvolní najednou.')}${male('V elektrárně je reakce řízená a uranu 235 je v palivu mnohem méně.')}` },
  { o: 'Kde byly použity jaderné bomby? Jaké následky měly na danou oblast?', a: `<div class="hustsi">${p('<b>Hirošima</b> (6. 8. 1945) a <b>Nagasaki</b> (9. 8. 1945) v Japonsku.')}${ul('Obě města byla z velké části zničená.', 'Do konce roku 1945 zemřelo asi 140 000 lidí v Hirošimě a 70 000 v Nagasaki.', 'Lidé umírali i na nemoc z ozáření, po letech na leukémii a další nádory.')}</div>` },
  { o: 'Kolik je na naší planetě v tento moment jaderných hlavic? Co by se stalo, kdyby jednotlivé státy navzájem jaderné hlavice odpálily?', a: `<div class="hustsi">${p('<b>Asi 12 200</b> (odhad SIPRI, leden 2026), z toho asi 86 % má Rusko a USA.', 'Jaderná válka by zničila města, zamořila Zemi radioaktivními látkami a způsobila <b>jadernou zimu</b>: ochlazení, neúrodu a hlad. Ohrozila by celé lidstvo.')}</div>` },
]);
