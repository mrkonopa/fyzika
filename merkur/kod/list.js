import { otazky, pevne } from '../../spolecne/kod/list.js';

// Znění otázek z Vojtova listu 4 doslova, odpovědi jsou v databázi (viz docs/odpovedi.md).
const veta = (r) => `<ul>${r.map((t) => `<li>${pevne(t)}</li>`).join('')}</ul>`, M = '<span class="mezera">………</span>';
export const OTAZKY = otazky([
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`Merkur je ${M} planeta Sluneční soustavy a je nejblíž ${M}.`, `Merkur nemá skoro žádnou ${M}, proto jsou rozdíly teplot obrovské.`, `Povrch Merkuru je plný ${M} – vypadá podobně jako ${M}.`, `Kolem Slunce oběhne za ${M} dní.`]) },
  { o: 'Která tělesa jsou na obrázku? Vyber: Země, Merkur, Měsíc (velikosti jsou ve správném poměru, pomůže ti tabulka).', vzdy: `<div class="telesa">${['a', 'b', 'c'].map((t, i) => `<figure><img src="data/list-${t}.webp" alt="těleso ${'ABC'[i]}" style="width:${[17, 6.5, 4.63][i]}rem"><figcaption>${'ABC'[i]}</figcaption></figure>`).join('')}</div>` },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Merkur má dva měsíce.', 'Na Merkuru je ve dne teplo, ale v noci obrovský mráz.', 'Merkur je největší planeta.', 'V kráterech u pólů Merkuru je vodní led.']) },
  { o: 'Trocha matematiky:', vzdy: '<p>a)\u00a0O\u00a0kolik °C se liší nejvyšší a\u00a0nejnižší teplota na Merkuru?</p><p>b)\u00a0Kolik „merkurských let“ by bylo patnáctiletému žákovi?</p>' },
  { o: 'Proč je na Merkuru v\u00a0noci tak velký mráz, když je planeta tak blízko Slunce?' },
]);
