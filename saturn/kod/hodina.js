import { hodinaPlanety, $, NB, klid, napis, dil, jizda, vybrano, pevne } from '../../spolecne/kod/planeta-hodina.js';
import { cislo, VRSTVY, obeh, KUSY, naklon, casRoku, METAN, TITAN, saturnskych, letText, modelPro, PAPIR } from './vypocet.js';
import { vytvorModel } from './model.js';
import { otazka, tloustka, zaokr, delka, mm, obihani, plavani, TELESA, titan, gejziry, fotoZeme, roky, SONDY, NEVIME } from './schema.js';
import { tloustkaModelu } from './vypocet.js';
import { OTAZKY } from './list.js';

const MES = ['leden', 'únor', 'březen', 'duben', 'květen', 'červen', 'červenec', 'srpen', 'září', 'říjen', 'listopad', 'prosinec'];
const LOG = Math.log10(3000) / 100, metru = (x) => zaokr(10 ** (x * LOG)), naPosuv = (m) => Math.log10(m) / LOG; // posuvník modelu jde od 1 m do 3 km
const stav = { tok: 0, letiKusy: !klid.matches, model: 0, hodin: 0, rok: 2017.8, naklon: 27, teleso: 'saturn', pad: 0, proud: 0, fouka: !klid.matches, zeme: false, mesic: null, uhel: 0, teplota: TITAN, gejzir: 0, vek: 40 };
const jizdy = { model: jizda(stav, 'model', 24), hodin: jizda(stav, 'hodin', 3), rok: jizda(stav, 'rok', 1.6), pad: jizda(stav, 'pad', 0.42), teplota: jizda(stav, 'teplota', 14), gejzir: jizda(stav, 'gejzir', 0.45), vek: jizda(stav, 'vek', 14) };
const GLOB = {
  '': ['Saturn', 'Obr z vodíku a helia, pevnou zem nemá. Vidíme jen mraky a kolem nich prstence.'],
  prstence: ['Prstence', 'Obrovské, ale neuvěřitelně tenké. Nejsou z jednoho kusu, je v nich spousta kousků ledu.'],
  mezera: ['Cassiniho mezera', 'Žlutě zvýrazněný pruh. Je v něm málo ledu a je široký přes 4 500 km. Objevil ho Giovanni Cassini, po něm se jmenuje i sonda.'],
  mraky: ['Mraky', 'Žlutavé jsou od krystalků čpavku. Na rovníku tu fouká vítr až 1 800 km/h.'],
  pol: ['Severní pól', 'Mraky tu tvoří obří šestiúhelník. Uprostřed se točí vír podobný hurikánu.'],
};
const VRS = {
  '': ['Rozlož si Saturn', 'Klepni na vrstvu a dozvíš se, co o ní víme. Hranice nejsou ostré, vrstvy do sebe pomalu přecházejí.', ''],
  plyn: ['Mraky a\u00a0plyn', 'Vodík a trochu helia. Mraky jsou jen tenká slupka nahoře.', '<b>Jak to víme:</b> v září 2017 tudy proletěla sonda Cassini a až do konce měřila složení plynu.'],
  kapalny: ['Kapalný vodík', 'Tlak roste a plyn houstne, až se chová jako kapalina. Hladina ale nikde není.', '<b>Jak to víme:</b> z výpočtů a z pokusů se stlačeným vodíkem.'],
  jadro: ['Rozmazané jádro', 'Kovový vodík, ve kterém jsou rozpuštěné horniny a led. Čím blíž ke středu, tím je jich víc.', '<b>Není to jisté:</b> vyšlo to z vlnek v prstencích. Saturn se chvěje a prstence to zapisují.'],
};
const MESICE = {
  '': ['Dva zvláštní měsíce', 'Titan je o kousek větší než planeta Merkur. Enceladus je proti němu drobek. Klepni a prohlédni si je.'],
  titan: ['Titan', 'Největší měsíc Saturnu. Jako jediný měsíc má hustý vzduch, zakrývá ho oranžová mlha.'],
  merkur: ['Merkur', 'Nejmenší planeta. Titan je o 6 % širší, ale Merkur má větší hmotnost, protože je z kamene a železa.'],
  mesic: ['Měsíc', 'Náš Měsíc. Titan je asi o polovinu širší.'],
  enceladus: ['Enceladus', 'Měří jen asi 500 km, Titan je desetkrát širší. Pod ledem má slaný oceán.'],
};
const LEGENDA = { glob: 'Pruhy i prstence jsou ze snímků sondy Cassini, místa zakrytá prstenci jsou dopočítaná.', kusy: 'Obraz podle měření, ne fotka. Kusy jsou nakreslené hustěji a Saturn blíž.', naklon: 'Tak Saturn vypadá při pohledu ze Země. Naklonění je spočítané pro dané datum.', vrstvy: 'Tloušťky jsou ve správném poměru, barvy jen pro rozlišení. Prstence jsou vynechané.', sest: 'Snímek sondy Cassini, barvy upravené. Šipky ukazují směr větru, ne jeho rychlost.', mesice: 'Velikosti jsou ve správném poměru.', srovnani: 'Velikosti jsou ve správném poměru, vzdálenost ne.' };

const tl = (id, co, a, b = 'Zastavit') => { $(id).textContent = jizdy[co].jede() ? b : a; }, posun = (s) => (s < 0 ? '−' : '') + cislo(Math.abs(s));
const kresbaTl = () => { const m = metru(stav.model); dil('tlo-m', stav.model); napis('tlo-mv', delka(m)); napis('tlo-t', mm(tloustkaModelu(m))); napis('obr-tloustka', tloustka(m)); };
const kresbaObih = () => { dil('obi-h', stav.hodin); napis('obi-hv', `${cislo(stav.hodin, 1)}${NB}h`); for (const k of KUSY) napis(`obi-${k.id}`, `${cislo(stav.hodin / obeh(k.r), 1)}krát`); napis('obr-obih', obihani(stav.hodin)); tl('obi-start', 'hodin', 'Pustit'); };
const panelNaklon = () => { const c = casRoku(stav.rok), d = new Date(c), n = naklon(c), a = Math.round(Math.abs(n)); stav.naklon = n; dil('nak-r', stav.rok); napis('nak-rv', `${MES[d.getUTCMonth()]} ${d.getUTCFullYear()}`); napis('nak-u', `${a}°`); napis('nak-s', a < 1 ? 'přesně z\u00a0boku' : n > 0 ? 'shora' : 'zdola'); tl('nak-start', 'rok', 'Pustit čas'); };
const kresbaPlav = () => { vybrano('pla-co', stav.teleso); napis('obr-plav', plavani(stav.teleso, stav.pad)); $('pla-start').textContent = stav.pad ? 'Vytáhnout' : 'Pustit do vody'; };
const kresbaTitan = () => { const t = Math.round(stav.teplota); dil('tit-t', stav.teplota); napis('tit-tv', `${posun(t)}${NB}°C`); napis('obr-titan', titan(stav.teplota, H.odkryto() > 2)); };
const kresbaGej = () => { const min = Math.round(stav.gejzir * 60); dil('gej-h', stav.gejzir); napis('gej-hv', `${Math.floor(min / 60)}${NB}h ${min % 60}${NB}min`); napis('obr-gejzir', gejziry(stav.gejzir, H.odkryto() > 2)); tl('gej-start', 'gejzir', 'Napouštět bazén'); };
const kresbaRoky = () => { dil('rok-v', stav.vek); napis('rok-vv', letText(Math.round(stav.vek))); napis('rok-s', cislo(saturnskych(Math.round(stav.vek)), 1)); napis('obr-roky', roky(stav.vek)); tl('rok-start', 'vek', 'Pustit čas'); };
// posuvník, který po kroku dojede na určené místo
const obrazovka = (co, vychozi, cile, kresba, dal = {}) => ({ krok(n) { if (!n) { stav[co] = vychozi; jizdy[co].stuj(); } else if (cile[n - 1] !== undefined) jizdy[co].na(cile[n - 1]); }, prekresli: () => kresba(), snimek(dt) { const d = jizdy[co].snimek(dt); kresba(); return d; }, ...dal });
// model, ve kterém se něco pořád hýbe
const bezi = (co, zapnuto, id, rychlost, dal = {}) => ({ model: true, prekresli() { $(id).textContent = stav[zapnuto] ? 'Zastavit' : 'Pustit'; }, snimek(dt) { if (!stav[zapnuto] || !H.model) return false; stav[co] += dt * rychlost; return true; }, ...dal });

const H = hodinaPlanety({
  nazev: 'celý Saturn', vytvorModel, stav, VRSTVY, MISTA: ['prstence', 'mezera', 'mraky', 'pol'], GLOB, VRS, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries([['s', SONDY], ['n', NEVIME]].flatMap(([z, o]) => Object.entries(o).map(([k, v]) => [`${z}-${k}`, v]))), 'obr-zapis': '<img src="data/nahled-glob.webp" alt="Saturn s prstenci">' },
  obrazovky: {
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-otazka', otazka(n > 0)); } },
    kusy: bezi('tok', 'letiKusy', 'kus-toci', 0.55),
    tloustka: obrazovka('model', 0, [naPosuv(100), naPosuv(modelPro(PAPIR))], () => kresbaTl()),
    obih: obrazovka('hodin', 0, [6, 24], () => kresbaObih()),
    naklon: obrazovka('rok', 2017.8, [2025.23, 2032.4, 2038.8], () => panelNaklon(), { model: true }),
    plav: { krok(n) { if (!n) { stav.pad = 0; stav.teleso = 'saturn'; jizdy.pad.stuj(); } else if (n === 1) { stav.teleso = 'saturn'; stav.pad = 0; jizdy.pad.na(1); } }, prekresli: () => kresbaPlav(), snimek(dt) { const d = jizdy.pad.snimek(dt); kresbaPlav(); return d; } },
    sest: bezi('proud', 'fouka', 'ses-toci', 0.03, { krok(n) { stav.zeme = n > 1; }, viditelny: (p) => stav.zeme || p.dataset.kotva !== 'sest-zeme' }),
    mesice: { model: true, krok(n) { zvol([null, 'titan', 'enceladus'][n] || null); }, prekresli() { const [n, t] = MESICE[stav.mesic || '']; napis('mesi-nadpis', n); napis('mesi-text', pevne(t)); vybrano('mesi-vyber', stav.mesic); }, viditelny: (p) => !stav.mesic || p.dataset.kotva === `m-${stav.mesic}` },
    titan: obrazovka('teplota', TITAN, [], () => kresbaTitan()),
    gejzir: obrazovka('gejzir', 0, [2.32], () => kresbaGej()),
    fotka: { prekresli() { const n = H.odkryto(); napis('obr-fotka', fotoZeme(n > 0, n > 1)); } },
    roky: obrazovka('vek', 40, [], () => kresbaRoky()),
  },
});
const zvol = (k) => { stav.mesic = k; H.model?.naMesic(k); };
for (const [id, co] of [['tlo-m', 'model'], ['obi-h', 'hodin'], ['nak-r', 'rok'], ['tit-t', 'teplota'], ['gej-h', 'gejzir'], ['rok-v', 'vek']]) H.posuvnik(id, (x) => { stav[co] = x; jizdy[co].stuj(); });
H.klik('mesi-vyber', (k) => zvol(stav.mesic === k ? null : k)); H.klik('pla-co', (k) => { stav.teleso = k; stav.pad = 0; jizdy.pad.na(1); });
const klep = (id, fce) => $(id).addEventListener('click', () => { fce(); H.prekresli(); }), pust = (id, co, konec, od = 0) => klep(id, () => { if (jizdy[co].jede()) jizdy[co].stuj(); else { if (stav[co] >= konec - 0.05) stav[co] = od; jizdy[co].na(konec); } });
pust('obi-start', 'hodin', 24); pust('nak-start', 'rok', 2040, 2003); pust('gej-start', 'gejzir', 3); pust('rok-start', 'vek', 90);
klep('kus-toci', () => { stav.letiKusy = !stav.letiKusy; }); klep('ses-toci', () => { stav.fouka = !stav.fouka; });
klep('pla-start', () => { if (stav.pad) { jizdy.pad.stuj(); stav.pad = 0; } else jizdy.pad.na(1); });
$('narovnat').addEventListener('click', () => { if (H.cast() === 'mesice') { zvol(null); H.prekresli(); } });
H.spust();
