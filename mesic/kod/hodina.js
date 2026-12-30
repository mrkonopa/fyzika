import { hodinaPlanety, $, NB, klid, napis, dil, jizda } from '../../spolecne/kod/planeta-hodina.js';
import { cislo, VRSTVY, mesic, nazevFaze, uhelPo, dnyPri, osvetleno, MESIC, dobaLetu, nazevHladiny, MESICNI_DEN } from './vypocet.js';
import { vytvorModel } from './model.js';
import { mezera, shora, obehStrana, dvaMesice, vznik, popisVzniku, skok, priliv, POVRCH, LETY, NEVIME } from './schema.js';
import { OTAZKY } from './list.js';

const dnes = () => Math.min(29.5, dnyPri(mesic(Date.now()).uhel)), DNES = dnes(), KONEC = MESIC.faze;
const stav = { dny: DNES, den: 0, otaci: true, obeh: 0, zvetseni: 1, vznik: 0, skok: -1, m: 60, hodin: 0 };
const jizdy = { dny: jizda(stav, 'dny', 7), den: jizda(stav, 'den', 5), obeh: jizda(stav, 'obeh', 6), zvetseni: jizda(stav, 'zvetseni', 2), vznik: jizda(stav, 'vznik', 14), hodin: jizda(stav, 'hodin', 3.4) };
const GLOB = {
  '': ['Náš Měsíc', 'Světlá místa jsou staré vysočiny plné kráterů. Tmavým místům se říká moře, i když v nich voda nikdy nebyla.'],
  klid: ['Moře klidu', 'Měsíční moře jsou obrovské pláně ztuhlé lávy. Tady přistáli 20. července 1969 první lidé.'],
  kopernik: ['Koperník', 'Kráter široký asi 93 km. Kolem úplňku jeho světlé okolí najdeš i triedrem.'],
  tycho: ['Tycho', 'Mladý kráter se světlými paprsky. Je to materiál, který při nárazu vyletěl daleko do okolí.'],
  odvracena: ['Odvrácená strana', 'Ze Země ji nikdy neuvidíš. Moře tu skoro nejsou. Temná ale není, Slunce na ni svítí stejně často.'],
};
const VRS = {
  '': ['Rozlož si Měsíc', 'Klepni na vrstvu a dozvíš se, co o ní víme. Šrafované vrstvy nejsou jisté.', ''],
  kura: ['Kůra', 'Světlá hornina, v průměru asi 40 km. Na odvrácené straně bývá silnější.', '<b>Jak to víme:</b> dvě družice GRAIL v roce 2012 změřily, kde Měsíc přitahuje víc a kde míň.'],
  plast: ['Plášť', 'Největší část Měsíce, horká, ale pevná hornina.', '<b>Jak to víme:</b> astronauti Apolla tu nechali přístroje, které měřily otřesy.'],
  tavena: ['Zčásti roztavená vrstva', 'Hranice pláště a jádra. Část horniny je tu nejspíš roztavená.', '<b>Není to jisté:</b> vyšlo to až v roce 2011 z nového zpracování měření z Apolla.'],
  vnejsi: ['Vnější jádro', 'Nejspíš tekuté železo. Na vytvoření silného magnetického pole dnes nestačí.', '<b>Není to jisté:</b> poloměr asi 330 km vyšel z otřesů měřených v 70. letech.'],
  vnitrni: ['Vnitřní jádro', 'Nejspíš pevné železo, poloměr asi 240 km. Celé jádro je na tak velké těleso malé.', '<b>Není to jisté:</b> chtělo by to nové otřesoměry po celém Měsíci.'],
};
const LEGENDA = { glob: 'Skutečné černobílé snímky z družice Clementine, nádech barvy je přidaný.', faze: 'Měsíc, jak ho vidíme ze severní polokoule. Fáze pro dnešek je spočítaná.', vrstvy: 'Tloušťky jsou ve správném poměru, barvy jen pro rozlišení.', krater: 'Skutečné výšky a snímek z družice LRO.', srovnani: (s) => (s.rychle ? 'Měsíc se otočí za 27 dní, Merkur za 59 dní. Země je teď tak rychlá, že splyne do pruhů.' : 'Velikosti jsou ve správném poměru. Měsíc i Merkur se točí hrozně pomalu, zrychli čas.') };
const FAZE = {
  nov: 'Měsíc je mezi námi a\u00a0Sluncem. Osvětlenou stranu má od nás, proto ho nevidíme.', 'první čtvrť': 'Vidíme osvětlenou pravou půlku. Svítí večer a\u00a0zapadá kolem půlnoci.', 'úplněk': 'Země je mezi Sluncem a\u00a0Měsícem. Vidíme celou osvětlenou stranu a\u00a0svítí celou noc.', 'poslední čtvrť': 'Vidíme osvětlenou levou půlku. Vychází kolem půlnoci a\u00a0svítí k\u00a0ránu.',
  'dorůstá': 'Osvětlené části přibývá. Svítí pravá strana, tvar připomíná písmeno D.', 'couvá': 'Osvětlené části ubývá. Svítí levá strana, tvar připomíná písmeno C.',
};
const CTVRTE = [0, 90, 180, 270].map(dnyPri), dni = (x) => `${cislo(x, 1)}${NB}dne`;
const panelFaze = () => { const u = uhelPo(stav.dny), n = nazevFaze(u); dil('faz-d', stav.dny); napis('faz-dv', cislo(stav.dny, 1)); napis('obr-shora', shora(u)); napis('faz-n', `${n[0].toUpperCase()}${n.slice(1)}, svítí ${cislo(osvetleno(u) * 100)}${NB}%`); napis('faz-t', FAZE[n]); $('faz-start').textContent = jizdy.dny.jede() ? 'Zastavit' : 'Pustit'; };
const kresbaStrana = () => { dil('str-d', stav.den); napis('str-dv', dni(stav.den)); napis('obr-strana', obehStrana(stav.den, stav.otaci)); $('str-start').textContent = jizdy.den.jede() ? 'Zastavit' : 'Pustit oběh'; $('str-toci').textContent = stav.otaci ? 'Co kdyby se neotáčel?' : 'Zpátky na skutečnost'; };
const kresbaObeh = () => { dil('obe-d', stav.obeh); napis('obe-dv', dni(stav.obeh)); napis('obr-obeh', dvaMesice(stav.obeh)); $('obe-start').textContent = jizdy.obeh.jede() ? 'Zastavit' : 'Pustit'; };
const dilKrater = () => { dil('kra-z', stav.zvetseni); napis('kra-zv', stav.zvetseni === 1 ? 'skutečná' : `${cislo(stav.zvetseni, stav.zvetseni % 1 ? 1 : 0)}krát`); };
const kresbaVznik = () => { dil('vzn-t', stav.vznik); napis('vzn-tv', `${Math.round(stav.vznik)}${NB}%`); napis('obr-vznik', vznik(stav.vznik)); $('vzn-start').textContent = jizdy.vznik.jede() ? 'Zastavit' : 'Pustit'; };
const kresbaSkok = () => { dil('sko-m', stav.m); napis('sko-mv', `${stav.m}${NB}kg`); napis('obr-skok', skok(stav.skok, stav.m)); };
const kresbaPriliv = () => { dil('pri-h', stav.hodin); napis('pri-hv', `${cislo(stav.hodin, 1)}${NB}h`); napis('pri-n', nazevHladiny(stav.hodin)); napis('obr-priliv', priliv(stav.hodin)); $('pri-start').textContent = jizdy.hodin.jede() ? 'Zastavit' : 'Pustit den'; };
const skoc = () => { stav.skok = klid.matches ? null : 0; };
const obrazovka = (co, vychozi, cile, kresba, dal = {}) => ({ krok(n) { if (!n) { stav[co] = vychozi; jizdy[co].stuj(); } else if (cile[n - 1] !== undefined) { if (stav[co] > cile[n - 1]) stav[co] = 0; jizdy[co].na(cile[n - 1]); } }, prekresli: () => kresba(), snimek(dt) { const d = jizdy[co].snimek(dt); kresba(); return d; }, ...dal });

const H = hodinaPlanety({
  nazev: 'celý Měsíc', vytvorModel, stav, VRSTVY, MISTA: ['klid', 'kopernik', 'tycho', 'odvracena'], GLOB, VRS, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries([['p', POVRCH], ['l', LETY], ['n', NEVIME]].flatMap(([z, o]) => Object.entries(o).map(([k, v]) => [`${z}-${k}`, v]))), 'obr-zapis': '<img src="data/nahled-glob.webp" alt="Měsíc">' },
  obrazovky: {
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-mezera', mezera(n > 0)); } },
    faze: obrazovka('dny', DNES, [], () => panelFaze(), { model: true, krok(n) { if (!n) { stav.dny = DNES; jizdy.dny.stuj(); } else { const cil = CTVRTE[n - 1]; if (stav.dny > cil + 0.01) { if (n === 1) { jizdy.dny.na(KONEC - 0.001); return; } stav.dny = 0; } jizdy.dny.na(cil); } } }),
    strana: obrazovka('den', 0, [], () => kresbaStrana(), { krok(n) { if (!n) { stav.den = 0; stav.otaci = true; jizdy.den.stuj(); } else if (n < 3) { stav.otaci = n === 1; stav.den = 0; jizdy.den.na(MESIC.obeh); } else stav.otaci = true; } }),
    obeh: obrazovka('obeh', 0, [MESIC.obeh, MESIC.faze], () => kresbaObeh()),
    krater: obrazovka('zvetseni', 1, [], () => dilKrater(), { model: true }),
    vznik: obrazovka('vznik', 0, [27, 50, 100], () => kresbaVznik()),
    skok: { krok(n) { if (!n) stav.skok = -1; else if (n === 1 || n === 3) skoc(); }, prekresli: () => kresbaSkok(), snimek(dt) { if (stav.skok === null || stav.skok < 0) return false; stav.skok += dt; if (stav.skok > dobaLetu('mesic')) stav.skok = null; kresbaSkok(); return stav.skok !== null; } },
    priliv: obrazovka('hodin', 0, [0, 12.4, MESICNI_DEN], () => kresbaPriliv()),
  },
});
for (const [id, co] of [['faz-d', 'dny'], ['str-d', 'den'], ['obe-d', 'obeh'], ['kra-z', 'zvetseni'], ['vzn-t', 'vznik'], ['pri-h', 'hodin']]) H.posuvnik(id, (x) => { stav[co] = x; jizdy[co].stuj(); });
H.posuvnik('sko-m', (x) => { stav.m = x; });
const klep = (id, fce) => $(id).addEventListener('click', () => { fce(); H.prekresli(); }), pust = (id, co, konec) => klep(id, () => { if (jizdy[co].jede()) jizdy[co].stuj(); else { if (stav[co] >= konec - 0.05) stav[co] = 0; jizdy[co].na(konec); } });
pust('faz-start', 'dny', KONEC - 0.001); pust('str-start', 'den', MESIC.obeh); pust('obe-start', 'obeh', MESIC.faze); pust('vzn-start', 'vznik', 100); pust('pri-start', 'hodin', MESICNI_DEN);
klep('faz-dnes', () => { stav.dny = dnes(); jizdy.dny.stuj(); }); klep('str-toci', () => { stav.otaci = !stav.otaci; }); klep('sko-skoc', skoc);
H.spust();
