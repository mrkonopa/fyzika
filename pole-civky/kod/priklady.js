import { priklady as spolecne } from '../../spolecne/kod/priklady.js';
import { pevne } from '../../spolecne/kod/list.js';
import { civka, severVpravo } from './schema.js';

// Zadání: jak je cívka navinutá (vinuti) a kde má baterie kladný pól (plus: −1 vlevo, +1 vpravo).
// co = 'poly': hledá se severní pól; co = 'plus': póly jsou dané a hledá se kladný pól baterie. První dvě jsou obrázky a, b z listu 1.
export const LIST = [{ co: 'poly', vinuti: 1, plus: -1 }, { co: 'poly', vinuti: 1, plus: 1 }, { co: 'poly', vinuti: -1, plus: -1 }, { co: 'plus', vinuti: 1, plus: 1 }];
const mince = () => (Math.random() < 0.5 ? -1 : 1);
export function nahodny(minule) {
  let z; do z = { co: mince() > 0 ? 'poly' : 'plus', vinuti: mince(), plus: mince() }; while (JSON.stringify(z) === JSON.stringify(minule));
  return z;
}

const strana = (vpravo) => (vpravo ? 'vpravo' : 'vlevo'), kam = (vpravo) => (vpravo ? 'doprava' : 'doleva');
export function reseni(z) {
  const N = severVpravo(z), zleva = z.plus < 0, dolu = z.vinuti * -z.plus > 0;
  const proud = `předními závity jde <b>${dolu ? 'dolů' : 'nahoru'}</b>`;
  return z.co === 'poly'
    ? { N, dolu, kroky: [`Proud teče od + k −. Do cívky vchází ${zleva ? 'zleva' : 'zprava'} a ${proud}.`, `Prsty pravé ruky polož na závity, ať vpředu míří ${dolu ? 'dolů' : 'nahoru'}. Palec ukazuje <b>${kam(N)}</b>.`, `N je ${strana(N)}, S je ${strana(!N)}`] }
    : { N, dolu, kroky: [`Palec pravé ruky ukazuje k severnímu pólu, tedy <b>${kam(N)}</b>.`, `Prsty vpředu míří ${dolu ? 'dolů' : 'nahoru'}, proud tedy ${proud}. Do cívky musí vcházet ${zleva ? 'zleva' : 'zprava'}.`, `Kladný pól je ${strana(!zleva)}`] };
}

const ukaz = (z, hotovo, krok) => {
  const r = reseni(z), poly = z.co === 'poly';
  return {
    zadani: poly ? '<div class="cele">Kde má cívka severní pól?</div>' : '<div class="cele">Kde má baterie kladný pól?</div>',
    obrazek: poly || hotovo ? civka({ ...z, sipky: poly ? krok > 0 : true, poly: poly && !hotovo ? '?' : 'NS' }) : civka({ ...z, zdroj: 'neznamy', sipky: krok > 1, poly: 'NS' }),
    kroky: [pevne(r.kroky[0]), pevne(r.kroky[1]), `<span class="radek vysl"><b>${pevne(r.kroky[2])}</b></span>`],
  };
};
export const priklady = (koren) => spolecne(koren, { LIST, nahodny, ukaz, zListu: 2, bezPinu: 1 });
