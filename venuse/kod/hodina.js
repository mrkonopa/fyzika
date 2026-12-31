import { hodinaPlanety, $, NB, klid, napis, dil, jizda } from '../../spolecne/kod/planeta-hodina.js';
import { denRok, OTOCKA, obeh, slunecniDen, hodinovy, denniDoba } from '../../spolecne/kod/den.js';
import { cislo, datum, DEN, VRSTVY, vzduch, sila, tun, TLAK, naObloze, nazevNaObloze, pristi } from './vypocet.js';
import { vytvorModel } from './model.js';
import { nejteplejsi, sestup, sklenik, nakladaky, vaha, obloha, SONDY, NEVIME } from './schema.js';
import { OTAZKY } from './list.js';

const DNES = Date.now(), PRISTI = pristi(DNES), stav = { mraky: 100, vyska: 80, cas: 0, bezi: !klid.matches, plocha: 1, den: 0, zvetseni: 1, dny: 0 };
const jizdy = { mraky: jizda(stav, 'mraky', 55), vyska: jizda(stav, 'vyska', 12), plocha: jizda(stav, 'plocha', 18), den: jizda(stav, 'den', 34), zvetseni: jizda(stav, 'zvetseni', 5), dny: jizda(stav, 'dny', 110) };
const GLOB = {
  '': ['Zahalená planeta', 'Venuši zakrývají husté mraky. Povrch pod nimi dalekohledem neuvidíš.'],
  mraky: ['Bez mraků', 'Povrch zmapoval až radar sondy Magellan. Světlá místa bývají hrubší a radar odrážejí víc. Skutečné barvy to nejsou.'],
  maxwell: ['Maxwell Montes', 'Nejvyšší hory na Venuši. Sahají skoro 11 km nad průměrný povrch. Mount Everest má 8,8 km.'],
  maat: ['Maat Mons', 'Nejvyšší sopka na Venuši. Za chvíli si ji prohlédneme zblízka.'],
  venera: ['Veněra 13', 'Tady v roce 1982 přistála sovětská sonda a poslala odsud první barevné snímky povrchu.'],
};
const VRS = {
  '': ['Rozlož si Venuši', 'Klepni na vrstvu a dozvíš se, co o ní víme. Šrafované vrstvy nejsou jisté.', ''],
  kura: ['Kůra', 'Podle výpočtů z roku 2025 má v průměru asi 40 km, nejvýš 65 km. Na modelu má 40 km.', '<b>Není to jisté:</b> je to výpočet, na Venuši kůru nikdo nezměřil.'],
  plast: ['Plášť', 'Horká hornina, podobně jako v plášti Země. Z ní se taví láva, která vytékala ze sopek.', '<b>Jak to víme:</b> z velikosti a hmotnosti planety a z hornin, které zkoumaly sondy Veněra.'],
  jadro: ['Jádro', 'Hlavně železo. Poloměr má nejspíš kolem 3 200 km. Jestli je tekuté, nebo pevné, se neví.', '<b>Velikost není jistá:</b> na Venuši ještě nikdo neměřil otřesy.'],
};
const LEGENDA = { glob: 'Mapa je z radaru, barvy povrchu jsou odhad. Mraky jsou nakreslené.', vrstvy: 'Tloušťky jsou ve správném poměru, barvy jen pro rozlišení.', sopka: 'Skutečné výšky a radarový snímek sondy Magellan, barvy jsou odhad.', srovnani: (s) => (s.rychle ? 'Venuše se otočí za 243 dní, a to pozpátku. Země je teď tak rychlá, že splyne do pruhů.' : 'Velikosti jsou ve správném poměru. Venuše se točí hrozně pomalu, zrychli čas.') };

const dilMraky = () => { dil('glo-m', stav.mraky); napis('glo-mv', `${Math.round(stav.mraky)}${NB}%`); };
const kresbaVyska = () => { const { teplota, tlak } = vzduch(stav.vyska); dil('ovz-h', stav.vyska); napis('ovz-hv', `${Math.round(stav.vyska)}${NB}km`); napis('ovz-t', `${cislo(Math.round(teplota / 5) * 5, 0)}${NB}°C`); napis('ovz-p', tlak < 0.01 ? 'skoro nic' : `${cislo(tlak, tlak < 0.1 ? 2 : tlak < 10 ? 1 : 0)}krát`); napis('obr-sestup', sestup(stav.vyska)); };
const kresbaSklenik = () => { napis('obr-sklenik', sklenik(stav.cas, H.odkryto())); $('skl-start').textContent = stav.bezi ? 'Zastavit' : 'Pustit'; $('skl-start').style.visibility = H.odkryto() > 1 ? '' : 'hidden'; };
const newtony = (F) => `${cislo(F, 0)}${NB}N`;
const kresbaTlak = () => { const s = Math.round(stav.plocha) / 100; dil('tla-s', stav.plocha); napis('tla-sv', `${cislo(s, 2)}${NB}m²`); for (const [k, id] of [['zeme', 'tla-z'], ['venuse', 'tla-v']]) { const F = sila(TLAK[k], s); napis(id, newtony(F)); napis(`${id}t`, `jako ${vaha(tun(F))}`); } napis('obr-tlak', nakladaky(s)); };
const kresbaDen = () => { const t = stav.den; dil('den-d', t); napis('den-dv', `${Math.round(t)}.${NB}den`); napis('den-otocka', `${cislo(t / -OTOCKA.venuse, 1)}krát`); napis('den-rok', `${cislo(t / obeh('venuse'), 1)}krát`); napis('den-doba', denniDoba(hodinovy('venuse', t))); napis('obr-den', denRok('venuse', t, { nazev: 'Venuše', barva: '#d9b878' })); $('den-start').textContent = jizdy.den.jede() ? 'Zastavit' : 'Pustit čas'; };
const dilSopka = () => { dil('sop-z', stav.zvetseni); napis('sop-zv', stav.zvetseni === 1 ? 'skutečná' : `${cislo(stav.zvetseni, stav.zvetseni % 1 ? 1 : 0)}krát`); };
const kresbaObloha = () => { const c = DNES + Math.round(stav.dny) * DEN, q = naObloze(c); dil('obl-d', stav.dny); napis('obl-dv', Math.round(stav.dny) ? datum(c) : 'dnes'); napis('obl-n', nazevNaObloze(q.odSlunce) || 'není vidět'); napis('obl-v', `${Math.round(q.vzdalenost)}${NB}milionů${NB}km`); napis('obr-obloha', obloha(c)); $('obl-start').textContent = jizdy.dny.jede() ? 'Zastavit' : 'Pustit čas'; };
const KONEC = -OTOCKA.venuse;
const obrazovka = (co, vychozi, cile, kresba, dal = {}) => ({ krok(n) { if (!n) { stav[co] = vychozi; jizdy[co].stuj(); } else if (cile[n - 1] !== undefined) jizdy[co].na(cile[n - 1]); }, prekresli: () => kresba(), snimek(dt) { const d = jizdy[co].snimek(dt); kresba(); return d; }, ...dal });

const H = hodinaPlanety({
  nazev: 'celou Venuši', vytvorModel, stav, VRSTVY, MISTA: ['mraky', 'maxwell', 'maat', 'venera'], GLOB, VRS, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries(Object.entries(SONDY).map(([k, o]) => [`s-${k}`, o])), ...Object.fromEntries(Object.entries(NEVIME).map(([k, o]) => [`n-${k}`, o])), 'obr-zapis': '<img src="data/nahled-glob.webp" alt="Venuše bez mraků">' },
  naGlobu: {
    krok(n) { if (n) jizdy.mraky.na(0); else { stav.mraky = 100; jizdy.mraky.stuj(); } }, misto: () => jizdy.mraky.na(0), prekresli: dilMraky, snimek(dt) { const d = jizdy.mraky.snimek(dt); dilMraky(); return d; }, popisky: () => stav.mraky < 35,
  },
  obrazovky: {
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-nej', nejteplejsi(n > 0)); } },
    ovzdusi: obrazovka('vyska', 80, [60, 50, 0], () => kresbaVyska()),
    sklenik: { prekresli: () => kresbaSklenik(), snimek(dt) { if (!stav.bezi || H.odkryto() < 2) return false; stav.cas += dt; kresbaSklenik(); return true; } },
    tlak: obrazovka('plocha', 1, [1, 35], () => kresbaTlak()),
    den: obrazovka('den', 0, [slunecniDen('venuse'), obeh('venuse'), KONEC], () => kresbaDen()),
    sopka: obrazovka('zvetseni', 1, [10], () => dilSopka(), { model: true }),
    jitrenka: obrazovka('dny', 0, [undefined, PRISTI.vecer, PRISTI.blizko], () => kresbaObloha()),
  },
});
for (const [id, co] of [['glo-m', 'mraky'], ['ovz-h', 'vyska'], ['tla-s', 'plocha'], ['den-d', 'den'], ['sop-z', 'zvetseni'], ['obl-d', 'dny']]) H.posuvnik(id, (x) => { stav[co] = x; jizdy[co].stuj(); });
const pust = (id, co, konec) => $(id).addEventListener('click', () => { if (jizdy[co].jede()) jizdy[co].stuj(); else { if (stav[co] >= konec - 0.5) stav[co] = 0; jizdy[co].na(konec); } H.prekresli(); });
pust('den-start', 'den', KONEC); pust('obl-start', 'dny', 584);
$('skl-start').addEventListener('click', () => { stav.bezi = !stav.bezi; H.prekresli(); });
H.spust();
