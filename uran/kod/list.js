import { otazky, pevne } from '../../spolecne/kod/list.js';

// Znění otázek z Vojtova listu 11 doslova, odpovědi jsou v databázi (viz docs/odpovedi.md).
const veta = (r) => `<ul>${r.map((t) => `<li>${pevne(t)}</li>`).join('')}</ul>`, M = '<span class="mezera">………</span>';
const osa = (u) => { const a = (u * Math.PI) / 180, s = Math.sin(a), c = Math.cos(a), f = (r) => [(100 + s * r).toFixed(1), (78 - c * r).toFixed(1)]; return `<line x1="100" y1="4" x2="100" y2="152" stroke="#8a97a8" stroke-width="2" stroke-dasharray="5 6"/><line x1="${f(-70)[0]}" y1="${f(-70)[1]}" x2="${f(70)[0]}" y2="${f(70)[1]}" stroke="#b86a00" stroke-width="6" stroke-linecap="round"/>`; };
const teleso = (n, k, u) => `<figure><svg viewBox="0 0 200 156" role="img" aria-label="${n} s nakreslenou osou" style="width:15rem">${osa(u)}<image href="data/koule-${k}.webp" x="52" y="30" width="96" height="96"/></svg><figcaption>${n}</figcaption></figure>`;
export const OTAZKY = otazky([
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`Uran je sedmá planeta od Slunce a patří mezi ${M}.`, `Modrozelenou barvu mu dává plyn ${M}.`, `Uran objevil v roce 1781 ${M}.`, `Jediná sonda, která Uran navštívila, je ${M}.`]) },
  { o: 'Porovnej sklon osy Země a Uranu. Co je na obrázku zvláštního? Napiš do rámečků.', vzdy: `<div class="telesa dve">${teleso('Země', 'zeme', 23.4)}${teleso('Uran', 'uran', 98)}</div>`, nech: true },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Uran byl první planeta objevená dalekohledem.', 'Uran má pevný kamenný povrch.', 'Póly Uranu mají střídavě 42\u00a0let den a 42\u00a0let noc.', 'Uran nemá žádné prstence.']) },
  { o: 'Trocha matematiky: Uran oběhne Slunce za 84\u00a0let. Kolik oběhů udělal od svého objevu (1781) do roku 2026?' },
  { o: 'Proč je Uran modrozelený?' },
]);
