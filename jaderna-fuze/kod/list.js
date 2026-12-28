import { otazky } from '../../spolecne/kod/list.js';

// Otázky z Vojtova listu 20 doslova. Řešení k tomuhle listu není, odpovědi jsou psané ze zdrojů v zdroje.md.
const p = (...r) => r.map((t) => `<p>${t}</p>`).join(''), ul = (...r) => `<ul>${r.map((t) => `<li>${t}</li>`).join('')}</ul>`, male = (t) => `<p class="male">${t}</p>`;
export const OTAZKY = otazky([
  { o: 'Co je ve hvězdách – co je to fúze?', a: `${p('Fúze je <b>slučování lehkých jader v těžší</b>. Uvolní se při něm hodně energie.', 'Ve hvězdách se slučují <b>jádra vodíku na helium</b>. Proto Slunce svítí a hřeje.')}` },
  { o: 'Jaké prvky se slučují při jaderné syntéze, co vzniká?', a: `${p('Na Zemi se slučují dva druhy vodíku, <b>deuterium a tritium</b>.', 'Vzniká <b>helium</b>, volný <b>neutron</b> a <b>energie</b>.')}${male('Ve Slunci se slučuje obyčejný vodík a taky z něj vzniká helium.')}` },
  { o: 'Co je za problém? Proč se to nemůže stát samo od sebe?', a: p('Jádra mají <b>kladný náboj a odpuzují se</b>.', 'Aby se spojila, musí do sebe narazit <b>obrovskou rychlostí</b>. Tak rychlá jsou jen při teplotě mnoha milionů stupňů.') },
  { o: 'Jak tento problém umíme překonat? Jak se takové zařízení jmenuje?', a: `${p('Palivo zahřejeme asi na <b>150 milionů °C</b> a držíme ho <b>magnetickým polem</b>.', 'Takové zařízení se jmenuje <b>tokamak</b>.')}${male('Zkouší se i stlačení kuličky paliva silnými lasery.')}` },
  { o: 'Co vzniká ve fúzním reaktoru – co je to?', a: `${p('<b>Plazma</b>. Je to plyn tak horký, že se elektrony odtrhly od jader. Proto vede proud a působí na něj magnetické pole.')}${male('Slučováním v něm vzniká helium a neutrony.')}` },
  { o: 'Jak je možné udržet, tak „horkou“ věc uvnitř reaktoru?', a: `${p('Drží ji <b>silné magnetické pole</b>, takže se plazma <b>nedotýká stěn</b>.')}${ul('Pole vytvářejí cívky kolem komory a proud v plazmatu.', 'V komoře je skoro vakuum, plazmatu je v ní jen pár gramů.')}` },
  { o: 'Kdy bude možné tuto technologii využívat? Od kdy na tom pracujeme?', a: `${p('Pracujeme na tom <b>od 50. let 20. století</b>, první tokamak spustili v Moskvě v roce 1958.', 'První fúzní elektrárny se čekají <b>nejdřív kolem poloviny století</b>. Přesně to neví nikdo.')}${male('Velký pokusný tokamak ITER ve Francii má začít v&nbsp;roce&nbsp;2034.')}` },
  { o: 'Jaký je rozdíl mezi fúzí a štěpením?', a: `${ul('<b>Fúze</b>: lehká jádra se spojují. Palivem je vodík, běží ve hvězdách.', '<b>Štěpení</b>: těžké jádro se rozpadne. Palivem je uran, běží v dnešních jaderných elektrárnách.')}${p('Energie se uvolní v obou případech.')}` },
  { o: 'Jaké jsou výhody fúzní elektrárny?', a: ul('paliva je dost: <b>deuterium z vody, tritium z lithia</b>,', '<b>nevypouští oxid uhličitý</b>,', 'reakce se <b>nemůže vymknout</b>, při poruše sama zhasne,', '<b>nevzniká odpad</b> nebezpečný desítky tisíc let.') },
  { o: 'Jaké jsou nevýhody fúzní elektrárny?', a: ul('<b>zatím nefunguje</b>, víc energie spotřebuje, než vyrobí,', 'je <b>velmi složitá a drahá</b>,', 'neutrony <b>poškozují stěny</b> a dělají z nich radioaktivní odpad,', 'tritium je <b>radioaktivní</b> a musí se vyrábět.') },
]);
