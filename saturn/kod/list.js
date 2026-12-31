import { otazky, pevne } from '../../spolecne/kod/list.js';

// Znění otázek z Vojtova listu 10 doslova, odpovědi jsou v databázi (viz docs/odpovedi.md). Obrázky jsou vlastní výřezy ze snímků NASA.
const veta = (r) => `<ul>${r.map((t) => `<li>${pevne(t)}</li>`).join('')}</ul>`, M = '<span class="mezera">………</span>';
export const OTAZKY = otazky([
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`Prstence Saturnu jsou z kousků ${M} a ${M}.`, `Největší měsíc Saturnu se jmenuje ${M} a má jezera z kapalného ${M}.`, `Saturn obíhala 13\u00a0let sonda ${M}.`]) },
  { o: 'Co je na obrázcích? Vyber z nabídky: Saturn, Titan, Jupiter.', vzdy: `<div class="telesa">${['a', 'b', 'c'].map((t, i) => `<figure><img src="data/list-${t}.webp" alt="obrázek ${'ABC'[i]}" style="width:15rem;border-radius:.6rem"><figcaption>${'ABC'[i]}</figcaption></figure>`).join('')}</div>`, nech: true },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Prstence Saturnu jsou z pevného kovu.', 'Saturn má menší hustotu než voda.', 'Titan je větší než planeta Merkur.', 'Saturn je největší planeta.']) },
  { o: 'Trocha fyziky: Proč by Saturn plaval ve vodě? (hustota Saturnu 0,69\u00a0g/cm³, vody 1\u00a0g/cm³)' },
  { o: 'Kolik by ti bylo „saturnských let“? (rok na Saturnu = 29,4\u00a0pozemského roku)' },
]);
