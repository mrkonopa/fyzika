import { hodinaPlanety, $, NB, klid, napis, dil, jizda, vybrano, pevne } from '../../spolecne/kod/planeta-hodina.js';
import { cislo, VRSTVY, SKLON, BARVY, projde, vyskaSlunce, casRoku, doZmeny, ROKY, poklesy, jas, doba, narazi, vyskaPoCase, obehu } from './vypocet.js';
import { vytvorModel } from './model.js';
import { otazka, barva, obdobi, srazka, diamanty, teplo, zakryt, utes, obehy, SONDY, NEVIME } from './schema.js';
import { OTAZKY } from './list.js';

const stav = { metan: 0, sklon: SKLON.zeme, uhel: 0, tociOsy: !klid.matches, rok: 1986, naraz: 0, tlak: 0, hvezda: -56000, mesic: null, otoceni: 0, tociMesice: false, vyska: 20, cas: 0, obeh: 1781 };
const jizdy = { metan: jizda(stav, 'metan', 0.4), sklon: jizda(stav, 'sklon', 38), rok: jizda(stav, 'rok', 6), naraz: jizda(stav, 'naraz', 0.17), tlak: jizda(stav, 'tlak', 0.2), hvezda: jizda(stav, 'hvezda', 13000), cas: jizda(stav, 'cas', 105), obeh: jizda(stav, 'obeh', 36) };
const GLOB = {
  '': ['Uran', 'Ledový obr ležící na boku. Pevnou zem nemá, vidíme jen mlhu nad mraky.'],
  prstence: ['Prstence', 'Je jich 13 a jsou úzké a tmavé skoro jako uhlí. Proto se o nich dlouho nevědělo. Tady jsou nakreslené silnější.'],
  cepicka: ['Polární čepička', 'Světlejší mlha kolem severního pólu. Teď je tam jaro, Slunce svítí na pól pořád a čepička se zvětšuje.'],
  mraky: ['Mraky', 'Skoro žádné. Voyager\u00a02 jich v\u00a0roce 1986 viděl na celé planetě jen pár.'],
};
const VRS = {
  '': ['Rozlož si Uran', 'Klepni na vrstvu a dozvíš se, co o ní víme. Hranice nejsou ostré, vrstvy do sebe pomalu přecházejí.', ''],
  plyn: ['Mraky a\u00a0plyn', 'Vodík, helium a trochu metanu. Pevný povrch nikde pod nimi není.', '<b>Jak to víme:</b> metan a vodík prozradilo světlo, každý plyn z něj pohlcuje jiné barvy. Zblízka je změřila sonda Voyager\u00a02.'],
  plast: ['Horký „led“', 'Voda, čpavek a metan. Vědci jim říkají led, ale je to horká a hustá kapalina.', '<b>Není to jisté:</b> vychází to z hmotnosti a velikosti planety. Kolik je tam doopravdy ledu a kolik kamene, se neví.'],
  jadro: ['Kamenné jádro', 'Kámen a železo. Je malé, zabírá asi pětinu poloměru.', '<b>Není to jisté:</b> je to jen výpočet, podle některých modelů ostré jádro ani nemá.'],
};
const MESICE = {
  '': ['Pět velkých měsíců', 'Šedá část jsou skutečné snímky sondy Voyager\u00a02. Pruhovaná je prázdná, protože ji ještě nikdo neviděl.'],
  miranda: ['Miranda', 'Nejmenší z pěti, měří 472\u00a0km. Vypadá, jako by ji někdo slepil z kousků. Jmenuje se podle hry Bouře.'],
  ariel: ['Ariel', 'Nejsvětlejší z pěti. Celým povrchem se táhnou hluboká údolí. Ariel je duch vzduchu ze hry Bouře.'],
  umbriel: ['Umbriel', 'Nejtmavší z pěti a plný starých kráterů. Jméno nemá od Shakespeara, ale z básně Alexandera Popea.'],
  titania: ['Titania', 'Největší měsíc Uranu, měří 1\u00a0578\u00a0km. To je na šířku necelá polovina našeho Měsíce. Titania je královna víl ze Snu noci svatojánské.'],
  oberon: ['Oberon', 'Nejvzdálenější z pěti. Na dně kráterů má něco tmavého. Oberon je král víl ze Snu noci svatojánské.'],
};
const LEGENDA = { glob: 'Barva je ze snímku sondy Voyager 2. Pruhy a mraky jsou zesílené, doopravdy skoro nejsou vidět.', osy: 'Planety jsou nakreslené stejně velké. Šipka je konec osy, nad kterým se planeta točí proti směru hodinek.', vrstvy: 'Tloušťky jsou ve správném poměru, barvy jen pro rozlišení. Prstence jsou vynechané.', mesice: 'Skutečné mapy ze snímků Voyageru 2. Velikosti jsou ve správném poměru.', srovnani: 'Velikosti jsou ve správném poměru, vzdálenost ne.' };

const tl = (id, co, a, b = 'Zastavit') => { $(id).textContent = jizdy[co].jede() ? b : a; }, posun = (s) => (s < 0 ? '−' : '') + cislo(Math.abs(s));
const kresbaBarva = () => { dil('bar-m', stav.metan); napis('bar-mv', stav.metan < 0.02 ? 'žádný' : `${Math.round(stav.metan * 100)}${NB}%`); napis('bar-c', `${Math.round(100 * projde(BARVY[0].k, stav.metan))}${NB}%`); napis('bar-b', `${Math.round(100 * projde(BARVY[4].k, stav.metan))}${NB}%`); napis('obr-barva', barva(stav.metan)); };
const panelOsy = () => { dil('osy-s', stav.sklon); napis('osy-sv', `${Math.round(stav.sklon)}°`); $('osy-toci').textContent = stav.tociOsy ? 'Zastavit' : 'Otáčet'; };
const kresbaObdobi = () => { const v = vyskaSlunce(casRoku(stav.rok)), a = Math.round(v), k = Math.round(doZmeny(stav.rok)); dil('obd-r', stav.rok); napis('obd-rv', Math.floor(stav.rok)); napis('obd-p', a > 2 ? 'den' : a < -2 ? 'noc' : vyskaSlunce(casRoku(stav.rok + 0.5)) > v ? 'svítá' : 'stmívá se'); napis('obd-z', `${k}${NB}${k === 1 ? 'rok' : k > 1 && k < 5 ? 'roky' : 'let'}`); napis('obr-obdobi', obdobi(stav.rok)); tl('obd-start', 'rok', 'Pustit čas'); };
const kresbaSrazka = () => { dil('sra-t', stav.naraz); napis('sra-tv', stav.naraz < 0.3 ? 'před srážkou' : stav.naraz < 0.42 ? 'náraz' : stav.naraz < 0.8 ? 'překlápí se' : 'po srážce'); napis('obr-srazka', srazka(stav.naraz)); tl('sra-start', 'naraz', stav.naraz >= 0.99 ? 'Pustit znovu' : 'Pustit srážku'); };
const kresbaDia = () => { dil('dia-t', stav.tlak); napis('dia-tv', stav.tlak < 0.2 ? 'malý' : stav.tlak < 0.5 ? 'velký' : 'obrovský'); napis('obr-diamanty', diamanty(stav.tlak)); };
const kresbaZakryt = () => { dil('zak-h', stav.hvezda); const j = jas(stav.hvezda); napis('zak-hv', j === 1 ? 'svítí' : j ? 'pohasla' : 'za Uranem'); napis('zak-n', `${poklesy(stav.hvezda)}krát`); napis('obr-zakryt', zakryt(stav.hvezda, H.odkryto() > 1)); tl('zak-start', 'hvezda', 'Pustit hvězdu'); };
const kresbaUtes = () => { const T = doba(stav.vyska), c = Math.min(stav.cas, T), min = Math.floor(c / 60 + 1e-6), v = 0.074 * c * 3.6; dil('ute-v', stav.vyska); napis('ute-vv', `${stav.vyska}${NB}km`); napis('ute-c', `${min}${NB}min ${Math.floor(c % 60)}${NB}s`); napis('ute-r', `${Math.round(v)}${NB}km/h`); napis('obr-utes', utes(stav.vyska, c)); tl('ute-start', 'cas', stav.cas >= T - 0.5 ? 'Skočit znovu' : 'Skočit'); };
const kresbaObehy = () => { const r = Math.floor(stav.obeh + 1e-6); dil('obe-r', stav.obeh); napis('obe-rv', r); napis('obe-l', `${r - 1781}${NB}let`); napis('obe-n', cislo(obehu(r), 1)); napis('obr-obehy', obehy(stav.obeh)); tl('obe-start', 'obeh', 'Pustit čas'); };
// posuvník, který po kroku dojede na určené místo
const obrazovka = (co, vychozi, cile, kresba, dal = {}) => ({ krok(n) { if (!n) { stav[co] = vychozi; jizdy[co].stuj(); } else if (cile[n - 1] !== undefined) jizdy[co].na(cile[n - 1]); }, prekresli: () => kresba(), snimek(dt) { const d = jizdy[co].snimek(dt); kresba(); return d; }, ...dal });

const H = hodinaPlanety({
  nazev: 'celý Uran', vytvorModel, stav, VRSTVY, MISTA: ['prstence', 'cepicka', 'mraky'], GLOB, VRS, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries([['s', SONDY], ['n', NEVIME]].flatMap(([z, o]) => Object.entries(o).map(([k, v]) => [`${z}-${k}`, v]))), 'obr-zapis': '<img src="data/nahled-glob.webp" alt="Uran s prstenci leží na boku">' },
  obrazovky: {
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-otazka', otazka(n > 0)); } },
    barva: obrazovka('metan', 0, [1], () => kresbaBarva()),
    osy: { model: true, krok(n) { if (!n) { stav.sklon = SKLON.zeme; jizdy.sklon.stuj(); } else if (n === 2) jizdy.sklon.na(SKLON.uran); }, prekresli: () => panelOsy(), snimek(dt) { const d = jizdy.sklon.snimek(dt); panelOsy(); if (!stav.tociOsy || !H.model) return d; stav.uhel += dt * 0.6; return true; } },
    obdobi: obrazovka('rok', 1986, [2007.95, 2030.3, 2050.1], () => kresbaObdobi()),
    srazka: obrazovka('naraz', 0, [1], () => kresbaSrazka()),
    diamanty: obrazovka('tlak', 0, [0.5, 1], () => kresbaDia()),
    teplo: { prekresli() { const n = H.odkryto(); napis('obr-teplo', teplo(n > 0, n > 1)); } },
    zakryt: obrazovka('hvezda', -56000, [56000], () => kresbaZakryt()),
    mesice: { model: true, krok(n) { if (!n) { stav.otoceni = 0; stav.tociMesice = false; } zvol([null, 'miranda', 'titania'][n] || null); }, prekresli() { const [n, t] = MESICE[stav.mesic || '']; napis('mes-nadpis', n); napis('mes-text', pevne(t)); vybrano('mes-vyber', stav.mesic); $('mes-toci').textContent = stav.tociMesice ? 'Zastavit' : 'Otáčet'; }, snimek(dt) { if (!stav.tociMesice || !H.model) return false; stav.otoceni += dt * 0.45; return true; }, viditelny: (p) => !stav.mesic || p.dataset.kotva === `m-${stav.mesic}` },
    utes: { krok(n) { if (!n) { stav.vyska = 20; stav.cas = 0; jizdy.cas.stuj(); } else if (n === 1) { stav.cas = 0; jizdy.cas.na(doba(stav.vyska)); } }, prekresli: () => kresbaUtes(), snimek(dt) { const d = jizdy.cas.snimek(dt); kresbaUtes(); return d; } },
    obehy: obrazovka('obeh', 1781, [2026], () => kresbaObehy()),
  },
});
const zvol = (k) => { stav.mesic = k; H.model?.naMesic(k); };
for (const [id, co] of [['bar-m', 'metan'], ['osy-s', 'sklon'], ['obd-r', 'rok'], ['sra-t', 'naraz'], ['dia-t', 'tlak'], ['zak-h', 'hvezda'], ['obe-r', 'obeh']]) H.posuvnik(id, (x) => { stav[co] = x; jizdy[co].stuj(); });
H.posuvnik('ute-v', (x) => { stav.vyska = x; stav.cas = 0; jizdy.cas.stuj(); });
H.klik('mes-vyber', (k) => zvol(stav.mesic === k ? null : k));
const klep = (id, fce) => $(id).addEventListener('click', () => { fce(); H.prekresli(); }), pust = (id, co, konec, od = () => 0) => klep(id, () => { const k = konec(); if (jizdy[co].jede()) jizdy[co].stuj(); else { if (stav[co] >= k - Math.abs(k) * 1e-3) stav[co] = od(); jizdy[co].na(k); } });
pust('obd-start', 'rok', () => 2070, () => 1986); pust('sra-start', 'naraz', () => 1); pust('zak-start', 'hvezda', () => 56000, () => -56000); pust('ute-start', 'cas', () => doba(stav.vyska)); pust('obe-start', 'obeh', () => 2033, () => 1781);
klep('osy-toci', () => { stav.tociOsy = !stav.tociOsy; }); klep('mes-toci', () => { stav.tociMesice = !stav.tociMesice; });
$('narovnat').addEventListener('click', () => { if (H.cast() === 'mesice') { zvol(null); H.prekresli(); } });
H.spust();
