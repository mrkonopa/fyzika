import { otazky } from '../../spolecne/kod/list.js';
import { obvod2d } from './schema.js';

// Otázky z Vojtova listu 11. Odpovědi tu nejsou, stránka je dostane z databáze po zadání PINu (docs/odpovedi.md).
export const OTAZKY = otazky([
  { o: 'Napiš příklad kapaliny, která nevede elektrický proud:' },
  { o: 'Napiš příklad kapaliny, která vede elektrický proud:' },
  { o: 'Za jakých podmínek vedou kapaliny elektrický proud?' },
  { o: 'Jak nazýváme sloučeniny, které obsahují volné ionty?' },
  { o: 'Jaké známe elektrody?' },
  { o: 'Popiš na obrázku elektrody, vyznač směr elektrického proudu v obvodu a směr iontů v elektrolytu. Napiš, o jaký elektrolyt se jedná.', vzdy: `<div class="obr-listu">${obvod2d({ ionty: 4, jas: 0.9 })}</div>` },
  { o: 'Jaký je rozdíl mezi vedením elektřiny v kovech a elektrolytech?' },
  { o: 'K čemu můžeme vedení elektrického proudu v kapalině využít?' },
  { o: 'Na co si musíme kvůli tomuto jevu dávat pozor?' },
]);
