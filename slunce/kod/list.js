import { otazky, pevne } from '../../spolecne/kod/list.js';

// Znění otázek z Vojtova listu 2 doslova, odpovědi jsou v databázi (viz docs/odpovedi.md).
const veta = (r) => `<ul>${r.map((t) => `<li>${pevne(t)}</li>`).join('')}</ul>`, M = '<span class="mezera">………</span>';
export const OTAZKY = otazky([
  { o: 'Doplň do vět chybějící slova.', vzdy: veta([`Slunce je ${M}, kolem které obíhá Země i ostatní planety.`, `Skládá se hlavně z ${M} a ${M}.`, `Energii získává ${M} – slučováním jader vodíku na helium.`, `Tmavší a chladnější místa na povrchu Slunce se jmenují ${M}.`, `Asi za 5 miliard let se Slunce nafoukne na ${M}.`]) },
  { o: 'Popiš stavbu Slunce. Nápověda: jádro, fotosféra, sluneční skvrna, protuberance, konvektivní vrstva, vrstva v\u00a0zářivé rovnováze.', vzdy: '<img class="stavba" src="data/stavba.svg" alt="Rozříznuté Slunce s\u00a0písmeny A až F">' },
  { o: 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', vzdy: veta(['Slunce je planeta.', 'Slunce je největší hvězda ve vesmíru.', 'Světlo ze Slunce k nám letí asi 8 minut.', 'Povrch Slunce je teplejší než jeho jádro.', 'Sluneční skvrny jsou chladnější než okolní povrch.', 'Do Slunce se můžeme bezpečně dívat přes obyčejné sluneční brýle.']) },
  { o: 'Trocha matematiky: Světlo letí rychlostí asi 300 000\u00a0km za sekundu. Za jak dlouho doletí ze Slunce na Zemi (150 000 000\u00a0km)?' },
  { o: 'Proč se nesmíme dívat přímo do Slunce? Jak ho můžeme pozorovat bezpečně?' },
  { o: 'Co by se stalo na Zemi, kdyby Slunce přestalo svítit?' },
]);
