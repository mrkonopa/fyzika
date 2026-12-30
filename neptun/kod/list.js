import { otazky, pevne } from '../../spolecne/kod/list.js';

// Znění otázek z Vojtova listu 12 doslova, odpovědi jsou v databázi (viz docs/odpovedi.md).
const veta = (r) => `<ul>${r.map((t) => `<li>${pevne(t)}</li>`).join('')}</ul>`, M = '<span class="mezera">………</span>';
const radek = (n) => `<tr><th>${pevne(n)}</th><td>${M}</td><td>${M}</td></tr>`;
export const OTAZKY = otazky([
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`Neptun je ${M} a nejvzdálenější planeta Sluneční soustavy.`, `Byl objeven v roce 1846 díky ${M}.`, `Největší měsíc Neptunu se jmenuje ${M} a obíhá ${M}.`, `Na Neptunu fouká nejsilnější ${M} ve Sluneční soustavě.`]) },
  { o: 'Porovnej ledové obry – doplň tabulku.', vzdy: `<table class="tabulka"><thead><tr><th></th><th>Uran</th><th>Neptun</th></tr></thead><tbody>${['Pořadí od Slunce', 'Kdy a jak objeven', 'Zvláštnost'].map(radek).join('')}</tbody></table>` },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Neptun uvidíme za jasné noci pouhým okem.', 'Neptun navštívila sonda Voyager 2.', 'Na Neptunu skoro nefouká vítr.', 'Triton obíhá kolem Neptunu pozpátku.']) },
  { o: 'Trocha matematiky: Neptun je asi 4 500 000 000\u00a0km od Slunce. Jak dlouho k němu letí světlo (300 000\u00a0km/s)?' },
  { o: 'Jak mohli astronomové najít planetu „na papíře“, dřív než ji uviděli?' },
]);
