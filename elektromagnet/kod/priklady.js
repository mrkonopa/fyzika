import { priklady as spolecne } from '../../spolecne/kod/priklady.js';
import { pevne } from '../../spolecne/kod/list.js';
import { reseni } from '../../pole-civky/kod/priklady.js';
import { elektromagnet } from './schema.js';

// Póly elektromagnetu jsou dané, hledá se kladný pól zdroje. První dva obrázky jsou z listu 2, u dalších je cívka navinutá opačně.
export const LIST = [{ vinuti: 1, plus: -1 }, { vinuti: 1, plus: 1 }, { vinuti: -1, plus: -1 }, { vinuti: -1, plus: 1 }].map((z) => ({ co: 'plus', ...z }));
export function nahodny(minule) { const jine = LIST.filter((z) => z.vinuti !== minule.vinuti || z.plus !== minule.plus); return jine[Math.floor(Math.random() * jine.length)]; }
const ukaz = (z, hotovo, krok) => {
  const r = reseni(z);
  return {
    zadani: '<div class="cele">Kde má zdroj kladný pól?</div>', obrazek: elektromagnet({ ...z, zdroj: hotovo || 'neznamy', sipky: krok > 1, poly: 'NS' }),
    kroky: [pevne(r.kroky[0]), pevne(r.kroky[1]), `<span class="radek vysl"><b>${pevne(r.kroky[2])}</b></span>`],
  };
};
export const priklady = (koren) => spolecne(koren, { LIST, nahodny, ukaz, zListu: 2, bezPinu: 1 });
