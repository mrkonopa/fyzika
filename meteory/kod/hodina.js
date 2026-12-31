import { hodinaPlanety, $, NB, klid, napis, dil, jizda, vybrano } from '../../spolecne/kod/planeta-hodina.js';
import { cislo, VRSTVY, TELESA, hodiny, meteoroid, OBEH, bolid } from './vypocet.js';
import { vytvorModel } from './model.js';
import { otazka, jmena, zar, HORE, DOLE, teleso, smer, ROJE, celjabinsk, KONEC, krater, dino, vltaviny, POZNEJ, kamery, stari, ODKUD, dart, NEVIME } from './schema.js';
import { OTAZKY } from './list.js';

const ROK = Math.floor(OBEH), stav = { v: HORE, i: 0, h: -6, odkud: 'strana', cas: 0, tece: !klid.matches, t: 0, u: 0, dny: -ROK };
const jizdy = { v: jizda(stav, 'v', 9), h: jizda(stav, 'h', 1.5), t: jizda(stav, 't', 16), u: jizda(stav, 'u', 0.16), dny: jizda(stav, 'dny', 120) };
const GLOB = {
  '': ['Kam už to spadlo', 'Klepni na místo a dozvíš se, co se tam stalo.'],
  celjabinsk: ['Čeljabinsk', '15. února 2013 tu vysoko ve vzduchu vybuchl kámen velký jako dům. Zraněných bylo přes tisíc.'],
  tunguska: ['Tunguska', '30. června 1908 výbuch ve vzduchu porazil les na ploše přes 2 000 km². Kráter tam žádný není.'],
  barringer: ['Kráter v\u00a0Arizoně', 'Barringerův kráter je široký 1,2 km. Před 50 000 lety ho vyhloubil železný kámen.'],
  chicxulub: ['Konec dinosaurů', 'Před 66 miliony let sem dopadla planetka velká asi 10 km. Kráter Chicxulub je dnes zasypaný, zčásti pod mořem.'],
  hoba: ['Největší meteorit', 'Jmenuje se Hoba, leží v Namibii a váží asi 60 tun. Je ze železa a niklu.'],
  pribram: ['Příbram', '7. dubna 1959 odsud dostal svět první meteorit, u kterého se spočítalo, odkud přiletěl.'],
};
const VRS = {
  '': ['Rozlož si planetku', 'Tohle je Vesta, měří přes 500 km. Je uvnitř rozdělená na vrstvy, protože kdysi byla roztavená.', ''],
  kura: ['Kamenná kůra', 'Při srážkách z ní odletěly kusy. Je z ní asi 6 ze 100 meteoritů. Ostatní kamenné jsou hlavně z těles, která se nikdy neroztavila.', '<b>Jak to víme:</b> sonda Dawn zjistila, že povrch Vesty je ze stejné horniny jako tyhle meteority.'],
  plast: ['Kamenný plášť', 'Když byla planetka roztavená, těžké železo kleslo dolů a kámen zůstal nahoře.', '<b>Jak to víme:</b> padají k nám i vzácné smíšené meteority. Je v nich železo a mezi ním zelené krystaly z pláště.'],
  jadro: ['Železné jádro', 'Jádra měly i jiné planetky. Srážky je rozbily a jejich kusy jsou železné meteority.', '<b>Jak to víme:</b> sonda Dawn změřila, jak Vesta přitahuje. Jádro má poloměr asi 110 km.'],
};
const LEGENDA = {
  glob: 'Skutečná mapa NASA.', vrstvy: 'Skutečná mapa ze sondy Dawn. Hladká šedá místa byla ve stínu. Kůra a jádro jsou ve správném poměru, tloušťka kůry je odhad.',
  roj: (s) => (s.odkud === 'oci' ? 'Tohle vidí člověk, který stojí na louce a dívá se vzhůru.' : 'Velikosti ani vzdálenosti nesedí.'), draha: 'Dráhy jsou ve správném poměru, Slunce, planety a kámen jsou zvětšené. Planetky v pásu jsou jen naznačené.',
};

const tl = (id, co, a) => { $(id).textContent = jizdy[co].jede() ? 'Zastavit' : a; }, hotovo = (co, konec) => Math.abs(stav[co] - konec) < 1e-3, znovu = (co, konec, a) => (hotovo(co, konec) ? 'Pustit znovu' : a), vzd = (p) => Math.hypot(...p);
const kresbaZar = () => { dil('zar-v', -stav.v); napis('zar-vv', `${Math.round(stav.v)}${NB}km`); napis('obr-zar', zar(stav.v)); tl('zar-start', 'v', znovu('v', DOLE, 'Pustit pád')); };
const kresbaTeleso = () => { dil('tel-i', stav.i); napis('tel-iv', TELESA[stav.i].jak); napis('obr-teleso', teleso(stav.i)); };
const kresbaSmer = () => { dil('sme-h', stav.h); napis('sme-hv', `${hodiny(stav.h)}${NB}h`); napis('obr-smer', smer(stav.h)); tl('sme-start', 'h', znovu('h', 6, 'Pustit noc')); };
const kresbaCel = () => { dil('cel-t', stav.t); napis('cel-tv', `${Math.round(stav.t)}${NB}s`); napis('obr-celjabinsk', celjabinsk(stav.t)); tl('cel-start', 't', znovu('t', KONEC, 'Pustit čas')); };
const kresbaPribram = () => { dil('pri-u', stav.u); napis('pri-uv', `${Math.round(bolid(stav.u)[1])}${NB}km`); napis('obr-pribram', kamery(stav.u)); tl('pri-start', 'u', znovu('u', 1, 'Pustit let')); };
const kdy = (d) => { const m = Math.round(-d / 30.44); return m <= 0 ? 'dopad' : `${m > 1 && m < 5 ? 'zbývají' : 'zbývá'} ${m}${NB}${m === 1 ? 'měsíc' : m < 5 ? 'měsíce' : 'měsíců'}`; };
const panelDraha = () => { dil('dra-d', stav.dny); napis('dra-dv', kdy(stav.dny)); napis('dra-r', `${cislo(vzd(meteoroid(stav.dny)), 1)}krát Země`); tl('dra-start', 'dny', znovu('dny', 0, 'Pustit čas')); };
const obrazovka = (co, vychozi, cile, kresba, dal = {}) => ({ krok(n) { if (!n) { stav[co] = vychozi; jizdy[co].stuj(); } else if (cile[n - 1] !== undefined) jizdy[co].na(cile[n - 1]); }, prekresli: () => kresba(), snimek(dt) { const d = jizdy[co].snimek(dt); kresba(); return d; }, ...dal });
const poKrocich = (id, f) => ({ prekresli() { napis(`obr-${id}`, f(H.odkryto())); } });

const H = hodinaPlanety({
  nazev: 'celou Zemi', vytvorModel, stav, VRSTVY, MISTA: ['celjabinsk', 'tunguska', 'barringer', 'chicxulub', 'hoba', 'pribram'], GLOB, VRS, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries([['r', ROJE], ['p', POZNEJ], ['o', ODKUD], ['n', NEVIME]].flatMap(([z, o]) => Object.entries(o).map(([k, v]) => [`${z}-${k}`, v]))), 'obr-zapis': '<img src="data/foto-shora.webp" alt="Meteor nad Zemí vyfocený z Mezinárodní vesmírné stanice"><p class="pozn">Perseida vyfocená shora, z\u00a0vesmírné stanice. Foto: NASA</p>' },
  obrazovky: {
    srovnani: {},
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-otazka', otazka(n > 0)); } },
    jmena: poKrocich('jmena', jmena),
    zar: obrazovka('v', HORE, [undefined, 100, DOLE], () => kresbaZar()),
    teleso: { krok(n) { stav.i = [0, 1, 3, 6][Math.min(n, 3)]; }, prekresli: () => kresbaTeleso() },
    smer: obrazovka('h', -6, [undefined, 0, 6], () => kresbaSmer()),
    roj: { model: true, krok(n) { stav.odkud = n > 1 ? 'oci' : 'strana'; }, prekresli() { vybrano('roj-vyber', stav.odkud); $('roj-start').textContent = stav.tece ? 'Zastavit' : 'Pustit čas'; }, snimek(dt) { if (!stav.tece || !H.model) return false; stav.cas += dt; return true; }, viditelny: (p) => (p.dataset.kotva === 'r-bod') === (stav.odkud === 'oci') },
    celjabinsk: obrazovka('t', 0, [undefined, 90, KONEC], () => kresbaCel()),
    krater: poKrocich('krater', krater), dino: poKrocich('dino', dino), vltaviny: poKrocich('vltaviny', vltaviny),
    pribram: obrazovka('u', 0, [undefined, 0.5, 1], () => kresbaPribram()),
    draha: obrazovka('dny', -ROK, [-700, undefined, 0], () => panelDraha(), { model: true, viditelny: ({ dataset: { kotva: k } }) => { const blizko = stav.dny > -45; return k === 'd-kamen' ? !blizko : k === 'd-kamen2' ? blizko : k === 'd-slunce' ? vzd(meteoroid(stav.dny)) > 1.7 || blizko : true; } }),
    stari: poKrocich('stari', stari), dart: poKrocich('dart', dart),
  },
});
for (const [id, co, f = (x) => x] of [['zar-v', 'v', (x) => -x], ['sme-h', 'h'], ['cel-t', 't'], ['pri-u', 'u'], ['dra-d', 'dny']]) H.posuvnik(id, (x) => { stav[co] = f(x); jizdy[co].stuj(); });
H.posuvnik('tel-i', (x) => { stav.i = Math.round(x); }); H.klik('roj-vyber', (k) => { stav.odkud = k; });
const klep = (id, fce) => $(id).addEventListener('click', () => { fce(); H.prekresli(); }), pust = (id, co, konec, od) => klep(id, () => { if (jizdy[co].jede()) jizdy[co].stuj(); else { if (hotovo(co, konec)) stav[co] = od; jizdy[co].na(konec); } });
pust('zar-start', 'v', DOLE, HORE); pust('sme-start', 'h', 6, -6); pust('cel-start', 't', KONEC, 0); pust('pri-start', 'u', 1, 0); pust('dra-start', 'dny', 0, -ROK);
klep('roj-start', () => { if (klid.matches) stav.cas += 0.6; else stav.tece = !stav.tece; });
H.spust();
