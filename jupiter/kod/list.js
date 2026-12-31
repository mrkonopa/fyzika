import { otazky, pevne } from '../../spolecne/kod/list.js';

// Znění otázek z Vojtova listu 9 doslova, odpovědi jsou v databázi (viz docs/odpovedi.md). Obrázky jsou vlastní výřezy ze snímků NASA.
const veta = (r) => `<ul>${r.map((t) => `<li>${pevne(t)}</li>`).join('')}</ul>`, M = '<span class="mezera">………</span>';
export const OTAZKY = otazky([
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`Jupiter je ${M} planeta Sluneční soustavy.`, `Je složený hlavně z ${M} a ${M} – nemá pevný povrch.`, `Obří bouře na Jupiteru se jmenuje ${M}.`, `Čtyři největší měsíce objevil v roce 1610 ${M}.`]) },
  { o: 'Co je na obrázcích? Vyber z nabídky: Io, Velká rudá skvrna, Jupiter a Země.', vzdy: `<div class="telesa">${['a', 'b', 'c'].map((t, i) => `<figure><img src="data/list-${t}.webp" alt="obrázek ${'ABC'[i]}" style="width:15rem;border-radius:.6rem"><figcaption>${'ABC'[i]}</figcaption></figure>`).join('')}</div>`, nech: true },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Jupiter má pevný kamenný povrch.', 'Velká rudá skvrna je větší než Země.', 'Den na Jupiteru je kratší než na Zemi.', 'Ganymed je největší měsíc Sluneční soustavy.']) },
  { o: 'Trocha matematiky: Kolik Zemí (průměr 12\u00a0756\u00a0km) by se vešlo vedle sebe přes průměr Jupiteru (142\u00a0984\u00a0km)?' },
  { o: 'Proč by na Jupiteru nemohla přistát sonda ani člověk?' },
]);
