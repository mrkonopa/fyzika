import { hodinaPlanety, $, NB, klid, napis, dil, jizda, vybrano } from '../../spolecne/kod/planeta-hodina.js';
import { cislo, VRSTVY, zhubne, letSvetla, KM_AU, skvrn, OD_ROKU, DO_ROKU, OTOCKA, OBR, KONEC, polomer, obrazek } from './vypocet.js';
import { vytvorModel } from './model.js';
import { otazka, bezpecne, dirka, micek, fuze, cesta, letCesty, bublani, skvrna, dvoje, cyklus, vyron, NEJVIC, korona, zavod, cas, barva, kolikVzduchu, zivot, SONDY, NEVIME } from './schema.js';
import { OTAZKY } from './list.js';

const stav = { metru: 1, chuze: 0, fuze: 0, tik: 0, cesta: 0, var: 0, zakryt: 0, uv: 0, rok: 2019, den: 0, zemi: 0, mesic: 0, hodin: 0, vyska: 60, kosmos: false, vek: 0 };
const jizdy = { metru: jizda(stav, 'metru', 1), chuze: jizda(stav, 'chuze', 60), fuze: jizda(stav, 'fuze', 0.42), cesta: jizda(stav, 'cesta', 0.13), var: jizda(stav, 'var', 1.6), zakryt: jizda(stav, 'zakryt', 0.6), uv: jizda(stav, 'uv', 0.7), rok: jizda(stav, 'rok', 1.6), den: jizda(stav, 'den', 6), zemi: jizda(stav, 'zemi', 14), mesic: jizda(stav, 'mesic', 0.25), hodin: jizda(stav, 'hodin', 13), vyska: jizda(stav, 'vyska', 18), vek: jizda(stav, 'vek', 1) };
const GLOB = {
  '': ['Slunce 23.\u00a0října 2014', 'Je to koule žhavého plynu, pevnou zem nemá. Okraj vypadá tmavší, protože se tam díváme šikmo a vidíme jen chladnější vrchní vrstvu.'],
  obri: ['Obří skvrna', 'V\u00a0roce 2014 byla největší za 24 let. Na šířku by se do ní vešlo asi 10 Zemí.'],
  mala: ['Malá skvrna', 'Vedle obří vypadá jako smítko. Skvrny vydrží pár dní až měsíců a pak zmizí.'],
  zrnka: ['Zrnka', 'Vršky horkých bublin. Jedno je široké asi 1 000 až 1 500 km, víc než dvakrát tolik co Česko.'],
};
const VRS = {
  '': ['Rozlož si Slunce', 'Klepni na vrstvu a dozvíš se, co se v ní děje. Všechny jsou z\u00a0plynu, jen různě horkého a hustého.', ''],
  fotosfera: ['Fotosféra, viditelný povrch', 'Vrstva, ze které k\u00a0nám letí světlo. Má asi 5 500\u00a0°C a tmavé skvrny.', '<b>Jak to víme:</b> teplotu prozradí barvy ve světle. Doopravdy je tenká jen pár set kilometrů, na modelu je zesílená.'],
  konvektivni: ['Konvektivní vrstva', 'Plyn tu bublá jako polévka v\u00a0hrnci. Horký stoupá, nahoře vychladne a klesá zpátky.', '<b>Jak to víme:</b> Slunce se chvěje. Z\u00a0vln na povrchu se dá zjistit, co je pod ním, podobně jako u zemětřesení.'],
  zariva: ['Vrstva v\u00a0zářivé rovnováze', 'Energii tu nese světlo. Pořád naráží, a tak se ven dostává strašně pomalu.', '<b>Jak to víme:</b> taky z\u00a0chvění Slunce. Hranice vychází asi v\u00a00,7 poloměru.'],
  jadro: ['Jádro', 'Sluneční elektrárna. Má asi 15 milionů\u00a0°C a jen tady se slučuje vodík na helium.', '<b>Jak to víme:</b> ze slučování vylétají neutrina, částice, které proletí celým Sluncem. Chytáme je v\u00a0podzemí.'],
};
const LEGENDA = { glob: 'Přivrácená strana je skutečný snímek (NASA/SDO). Barvu a zrnka jsme přidali, zadní strana je dokreslená.', vrstvy: 'Vrstvy jsou ve správném poměru, jen fotosféra je zesílená. Barvy jsou pro rozlišení.', srovnani: (s) => (s.rychle ? 'Slunce se na rovníku otočí za 25 dní. Jupiter a Země jsou teď tak rychlé, že splynou do pruhů.' : 'Země je tečka v\u00a0kroužku, velikosti sedí, vzdálenosti ne. Slunce se točí hrozně pomalu, zrychli čas.'), otocka: 'Body jsou přidané, na začátku stojí v\u00a0jedné řadě.' };

const tl = (id, co, a, b = 'Zastavit') => { $(id).textContent = jizdy[co].jede() ? b : a; }, sklon = (x, a, b, c) => (x === 1 ? a : Number.isInteger(x) && x > 1 && x < 5 ? b : c);
const kresbaDirka = () => { dil('dir-m', stav.metru); napis('dir-mv', `${cislo(stav.metru, 1)}${NB}m`); napis('dir-o', `${cislo(obrazek(stav.metru), 0)}${NB}mm`); napis('obr-dirka', dirka(stav.metru)); };
const kresbaMic = () => { dil('mic-x', stav.chuze); napis('mic-xv', `${Math.round(stav.chuze)}${NB}m`); napis('obr-mic', micek(stav.chuze)); tl('mic-start', 'chuze', stav.chuze > 719 ? 'Jít znovu' : 'Vyrazit'); };
const kresbaFuze = () => { dil('fuz-p', stav.fuze); napis('fuz-pv', stav.fuze < 0.02 ? 'před srážkou' : stav.fuze < 0.5 ? 'letí k\u00a0sobě' : 'sloučeno'); napis('fuz-t', `${cislo((stav.tik * zhubne) / 1e6, 0)}${NB}mil.${NB}t`); napis('obr-fuze', fuze(stav.fuze)); tl('fuz-start', 'fuze', stav.fuze > 0.99 ? 'Srazit znovu' : 'Srazit'); };
const kresbaCesta = () => { const p = stav.cesta; dil('ces-p', p); napis('ces-pv', p < 0.005 ? 'start v\u00a0jádru' : p < 0.88 ? 'bloudí' : p < 1 ? 'bublá nahoru' : p < 1.98 ? 'letí k\u00a0Zemi' : 'je u\u00a0nás'); napis('ces-u', `${cislo(letCesty(p))}${NB}let`); napis('ces-l', p <= 1 ? '0\u00a0min' : p > 1.98 ? '8\u00a0min 20\u00a0s' : `${Math.floor(((p - 1) * letSvetla(KM_AU)) / 60)}${NB}min`); napis('obr-cesta', cesta(p)); tl('ces-start', 'cesta', p > 1.99 ? 'Pustit znovu' : 'Pustit'); };
const kresbaVar = () => { dil('var-t', stav.var); napis('var-tv', `${cislo(stav.var, 0)}${NB}min`); napis('obr-var', bublani(stav.var)); tl('var-start', 'var', 'Pustit var'); };
const kresbaSkvrna = () => { dil('skv-z', stav.zakryt); napis('skv-zv', `${Math.round(stav.zakryt * 100)}${NB}%`); napis('obr-skvrna', skvrna(stav.zakryt)); };
const kresbaUv = () => { dil('uv-u', stav.uv); napis('uv-uv', stav.uv < 0.03 ? 'běžné světlo' : stav.uv > 0.97 ? 'ultrafialové' : 'něco mezi'); napis('obr-uv', dvoje(stav.uv)); };
const kresbaCyklus = () => { const r = Math.round(stav.rok); dil('cyk-r', r); napis('cyk-rv', r); napis('cyk-s', cislo(skvrn(r), 0)); napis('obr-cyklus', cyklus(r)); tl('cyk-start', 'rok', 'Pustit roky'); };
const panelOtocka = () => { dil('oto-d', stav.den); const d = Math.round(stav.den); napis('oto-dv', `${d}${NB}${sklon(d, 'den', 'dny', 'dní')}`); tl('oto-start', 'den', 'Pustit čas'); };
const kresbaOblouk = () => { const n = Math.round(stav.zemi); dil('obl-n', n); napis('obl-nv', n ? `${n}${NB}${sklon(n, 'Země', 'Země', 'Zemí')}` : 'žádná'); napis('obr-oblouk', vyron(n)); };
const kresbaKorona = () => { dil('kor-m', stav.mesic); napis('kor-mv', stav.mesic >= 0.999 ? 'celé Slunce' : stav.mesic < 0.17 ? 'ještě nic' : 'část Slunce'); napis('obr-korona', korona(stav.mesic)); tl('kor-start', 'mesic', stav.mesic >= 0.999 ? 'Pustit znovu' : 'Pustit zatmění'); };
const kresbaVitr = () => { dil('vit-h', stav.hodin); napis('vit-hv', cas(stav.hodin)); napis('obr-vitr', zavod(stav.hodin)); tl('vit-start', 'hodin', stav.hodin > 107.9 ? 'Závodit znovu' : 'Odstartovat'); };
const kresbaBarva = () => { dil('bar-v', stav.vyska); napis('bar-vv', stav.kosmos ? 'z\u00a0kosmu' : `${Math.round(stav.vyska)}°`); napis('bar-k', kolikVzduchu(stav.kosmos ? null : stav.vyska)); napis('obr-barva', barva(stav.kosmos ? null : stav.vyska)); $('bar-kosmos').textContent = stav.kosmos ? 'Zpátky na zem' : 'Vyletět do vesmíru'; };
const kresbaZivot = () => { const t = stav.vek, r = polomer(t); dil('ziv-t', t); napis('ziv-tv', t < 0.05 ? 'dnes' : `za ${cislo(t, 1)}${NB}mld.${NB}let`); napis('ziv-r', r < 0.1 ? 'asi 100krát menší' : r < 1.05 ? 'jako dnes' : `${cislo(r, r < 9.95 ? 1 : 0)}krát širší`); napis('obr-zivot', zivot(t)); tl('ziv-start', 'vek', t > KONEC - 0.01 ? 'Pustit znovu' : 'Pustit čas'); };
// posuvník, který po kroku dojede na určené místo
const obrazovka = (co, vychozi, cile, kresba, dal = {}) => ({ krok(n) { if (!n) { stav[co] = vychozi; jizdy[co].stuj(); } else if (cile[n - 1] !== undefined) jizdy[co].na(cile[n - 1]); dal.priKroku?.(n); }, prekresli: () => kresba(), snimek(dt) { const d = jizdy[co].snimek(dt); kresba(); return d; }, ...dal });

const H = hodinaPlanety({
  nazev: 'celé Slunce', vytvorModel, stav, VRSTVY, MISTA: ['obri', 'mala', 'zrnka'], GLOB, VRS, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries([['s', SONDY], ['n', NEVIME]].flatMap(([z, o]) => Object.entries(o).map(([k, v]) => [`${z}-${k}`, v]))), 'obr-zapis': '<img src="data/nahled-glob.webp" alt="Slunce s obří tmavou skvrnou">' },
  obrazovky: {
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-otazka', otazka(n > 0)); } },
    bezpecne: { prekresli() { napis('obr-bezpecne', bezpecne(H.odkryto())); } },
    dirka: obrazovka('metru', 1, [1, 2], () => kresbaDirka()),
    mic: obrazovka('chuze', 0, [24, 123, 711], () => kresbaMic()),
    fuze: obrazovka('fuze', 0, [1], () => kresbaFuze(), { snimek(dt) { const d = jizdy.fuze.snimek(dt); if (!klid.matches && H.odkryto() > 1) stav.tik += dt; kresbaFuze(); return d || (!klid.matches && H.odkryto() > 1); }, priKroku(n) { if (n < 2) stav.tik = 0; else if (!stav.tik) stav.tik = klid.matches ? 1 : 0; } }),
    cesta: obrazovka('cesta', 0, [0.88, 2], () => kresbaCesta()),
    var: obrazovka('var', 0, [10], () => kresbaVar()),
    skvrna: obrazovka('zakryt', 0, [0, 1], () => kresbaSkvrna()),
    uv: obrazovka('uv', 0, [1], () => kresbaUv()),
    cyklus: obrazovka('rok', 2019, [2024, DO_ROKU], () => kresbaCyklus()),
    otocka: obrazovka('den', 0, [OTOCKA.rovnik], () => panelOtocka(), { model: true }),
    oblouk: obrazovka('zemi', 0, [1, NEJVIC], () => kresbaOblouk()),
    korona: obrazovka('mesic', 0, [1], () => kresbaKorona()),
    vitr: obrazovka('hodin', 0, [1, 18, 108], () => kresbaVitr()),
    barva: obrazovka('vyska', 60, [undefined, 0], () => kresbaBarva(), { priKroku(n) { stav.kosmos = n === 1; if (n < 2) { stav.vyska = 60; jizdy.vyska.stuj(); } } }),
    zivot: obrazovka('vek', 0, [5, OBR, KONEC], () => kresbaZivot()),
  },
});
for (const [id, co] of [['dir-m', 'metru'], ['mic-x', 'chuze'], ['fuz-p', 'fuze'], ['ces-p', 'cesta'], ['var-t', 'var'], ['skv-z', 'zakryt'], ['uv-u', 'uv'], ['cyk-r', 'rok'], ['oto-d', 'den'], ['obl-n', 'zemi'], ['kor-m', 'mesic'], ['vit-h', 'hodin'], ['bar-v', 'vyska'], ['ziv-t', 'vek']]) H.posuvnik(id, (x) => { stav[co] = x; jizdy[co].stuj(); if (co === 'vyska') stav.kosmos = false; });
const klep = (id, fce) => $(id).addEventListener('click', () => { fce(); H.prekresli(); }), pust = (id, co, konec, od) => klep(id, () => { if (jizdy[co].jede()) jizdy[co].stuj(); else { if (stav[co] >= konec - Math.abs(konec) * 1e-4 - 1e-6) stav[co] = od; jizdy[co].na(konec); } });
pust('mic-start', 'chuze', 720, 0); pust('fuz-start', 'fuze', 1, 0); pust('ces-start', 'cesta', 2, 0); pust('var-start', 'var', 20, 0); pust('cyk-start', 'rok', DO_ROKU, OD_ROKU); pust('oto-start', 'den', 36, 0); pust('kor-start', 'mesic', 1, 0); pust('vit-start', 'hodin', 108, 0); pust('ziv-start', 'vek', KONEC, 0);
klep('bar-kosmos', () => { stav.kosmos = !stav.kosmos; jizdy.vyska.stuj(); });
H.spust();
