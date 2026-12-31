import { otazky } from '../../spolecne/kod/list.js';
import { radaList } from './schema.js';

// Znění otázek je z Vojtova listu 3. Odpovědi jsou v databázi, viz docs/odpovedi.md.
const veta = (r) => `<ul>${r.map((t) => `<li>${t}</li>`).join('')}</ul>`;
export const OTAZKY = otazky([
  { o: 'Napiš jména planet podle pořadí od Slunce (velikosti nejsou ve správném poměru).', vzdy: radaList(), nech: true },
  { o: 'Rozděl planety do skupin.', vzdy: veta(['Kamenné planety', 'Plynní obři', 'Ledoví obři']) },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Ve Sluneční soustavě je 8\u00a0planet.', 'Saturn je kamenná planeta.', 'Pás planetek leží mezi Marsem a\u00a0Jupiterem.', 'Pluto je od roku 2006 trpasličí planeta.', 'Na Jupiter by mohla přistát sonda jako na Mars.']) },
  { o: 'Trocha matematiky: Postavíme model, ve kterém je 1\u00a0AU (150\u00a0milionů km) = 1\u00a0metr. Jak daleko od „Slunce“ bude Jupiter (779\u00a0milionů km) a\u00a0Neptun (4\u00a0515\u00a0milionů km)?' },
  { o: 'Proč nemůže sonda přistát na Jupiteru nebo Saturnu?' },
]);
