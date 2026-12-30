import { otazky, pevne } from '../../spolecne/kod/list.js';
import { linearni2d, kruhovy2d } from './schema.js';

const POPISY = ['silné zdi z betonu nebo olova, které chrání okolí před zářením', 'vzniká v něm plazma – zdroj nabitých částic pro urychlovač', 'velký kruhový urychlovač – částice obíhají stále po stejné dráze (např. LHC)', 'zařízení, které odsává vzduch a vytváří vakuum', 'kruhový urychlovač – částice obíhají po spirále v magnetickém poli mezi dvěma duantami („déčky“)', 'zachytí a změří částice, které vznikly při srážce'];

// Otázky z Vojtova listu 21. Odpovědi tu nejsou, stránka je dostane z databáze po zadání PINu (docs/odpovedi.md).
export const OTAZKY = otazky([
  { o: 'Co je urychlovač částic a k čemu slouží?' },
  { o: 'Které částice můžeme v urychlovači urychlit? Proč jen tyto?' },
  { o: 'Co částice urychluje? Co zakřivuje jejich dráhu do kruhu?' },
  { o: 'Existují dva základní typy urychlovačů. Napiš, jak se jmenují, a pojmenuj části označené písmeny.', vzdy: `<div class="typy"><div class="obr-listu">${linearni2d('pismena')}</div><div class="obr-listu">${kruhovy2d('pismena')}</div></div>` },
  { o: 'Proč musí být v trubici urychlovače vakuum? Proč urychlovač potřebuje stínění?' },
  { o: 'Kde se v Česku nachází nejvíce urychlovačů?' },
  { o: 'Kde je největší urychlovač na světě? Jak se jmenuje a co se v něm v roce 2012 podařilo objevit?' },
  { o: 'Co může vznikat při srážkách částic? Jak spolu souvisí energie a hmotnost?' },
  { o: 'Kde se urychlovače používají? Uveď alespoň tři příklady.' },
  { o: 'Trocha matematiky: Obvod největšího urychlovače LHC je asi 27 km. a)\u00a0Vypočítej jeho průměr (π\u00a0≐\u00a03,14). b)\u00a0Protony v\u00a0něm letí téměř rychlostí světla – asi 300\u00a0000 km za sekundu. Kolikrát oběhnou prstenec za 1\u00a0s?' },
  { o: 'Ke každému pojmu napiš písmeno správného popisu: cyklotron, synchrotron, iontový zdroj, vývěva, detektor, stínění', vzdy: pevne(`<div class="pojmy">${POPISY.map((t, i) => `<p><b>${'abcdef'[i]})</b> ${t}</p>`).join('')}</div>`) },
]);
