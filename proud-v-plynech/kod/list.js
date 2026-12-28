import { otazky } from '../../spolecne/kod/list.js';
import { nosice2d } from './schema.js';

// Otázky z Vojtova listu 12 doslova, základem odpovědí je jeho řešení.
const p = (...r) => r.map((t) => `<p>${t}</p>`).join(''), ul = (...r) => `<ul>${r.map((t) => `<li>${t}</li>`).join('')}</ul>`;
export const OTAZKY = otazky([
  { o: 'Je vzduch za běžných podmínek vodivý?', a: p('<b>Ne</b>, je to izolant.') },
  { o: 'Napiš podmínky, za kterých se plyn stává vodivým:', a: `${ul('<b>vysoká teplota</b>: plamen, rozžhavené těleso', '<b>ionizující záření</b>: ultrafialové, rentgenové, radioaktivní', '<b>silné elektrické pole</b>: vysoké napětí')}<p class="male">Při nízkém tlaku to jde snáz.</p>` },
  { o: 'Koho považujeme za objevitele ionizujícího záření? Co za to dostal?', a: p('<b>Wilhelm Conrad Röntgen</b> objevil v roce 1895 rentgenové záření.', 'V roce 1901 za to dostal <b>první Nobelovu cenu za fyziku</b>.') },
  { o: 'Které částice se účastní vedení elektrického proudu v plynech?', a: `${p('<b>volné elektrony a ionty</b>, kladné i záporné')}<div class="obr-listu">${nosice2d()}</div>` },
  { o: 'Proč je nebezpečné přibližovat se k vodičům, ve kterých je vysoké napětí (přetržené dráty vysokého napětí)?', a: p('V silném elektrickém poli kolem vodiče se vzduch <b>ionizuje a stane se vodivým</b>. Výboj může přeskočit na člověka <b>i bez dotyku</b>.', 'Kolem drátu, který leží na zemi, vzniká nebezpečné <b>krokové napětí</b>. Drž se daleko a poruchu nahlas.') },
  { o: 'Uveď příklady z praktického života vedení elektrického proudu v plynech.', a: ul('zářivky, výbojky (pouliční lampy), neonové reklamy', 'svařování obloukem, oblouková pec', 'blesk', 'jiskra zapalovací svíčky v autě') },
  { o: 'Jak vzniká blesk? O jaký druh vedení el. proudu v plynech se jedná?', a: p('V bouřkovém mraku se <b>oddělí kladné a záporné náboje</b>. Mezi mrakem a zemí vznikne velmi silné elektrické pole, vzduch se <b>ionizuje</b> a proběhne obrovský výboj.', 'Je to <b>samostatný výboj</b> v plynu, přesněji <b>jiskrový výboj</b>.') },
  { o: 'Co je to elektrický oblouk a k čemu nám je?', a: `${p('Je to samostatný výboj mezi dvěma blízkými elektrodami (uhlíky). Vydává <b>velmi jasné světlo</b> a má teplotu <b>tisíců °C</b>.')}${ul('svařování obloukem', 'obloukové pece na tavení kovů', 'dříve obloukové lampy a promítačky')}` },
  { o: 'Co je to elektrický výboj ve zředěných plynech a k čemu nám to je?', a: `${p('Je to výboj v trubici, ve které je plyn s nízkým tlakem. Plyn přitom svítí, říká se tomu <b>doutnavý výboj</b>.')}${ul('zářivky a úsporné žárovky', 'výbojky a neonové reklamy', 'doutnavky ve zkoušečkách')}` },
  { o: 'Na co si musíme kvůli tomuto jevu dávat pozor?', a: ul('<b>Vysoké napětí</b>: výboj přeskočí i bez dotyku. Nepřibližuj se k vodičům, nelez na stožáry ani na vagony pod trolejí.', '<b>Rozpojení obvodu</b>: oblouk vzniká i ve vypínačích, jističích a na sběračích vlaků.', '<b>Bouřka</b>: pozor na blesk.') },
]);
