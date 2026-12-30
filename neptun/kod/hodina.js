import { hodinaPlanety, $, NB, klid, napis, dil, jizda, vybrano, pevne } from '../../spolecne/kod/planeta-hodina.js';
import { cislo, VRSTVY, naskok, SETKANI, OD_SLUNCE, minut, svetla, odSlunce } from './vypocet.js';
import { vytvorModel, TRITON } from './model.js';
import { otazka, barva, poruchy, hledani, svetlo, cas, slunce, odkud, vitr, skvrna, gejzir, pluto, SONDY, NEVIME } from './schema.js';
import { OTAZKY } from './list.js';

const CELY = [-12, 0], stav = { zesileni: 1, rok: 1781, minuty: 0, krat: 1, hodin: 0, skvrna: 1989, den: 0, tMisto: null, tPohled: CELY, teplo: 0, rokP: 1960, zBoku: false };
const jizdy = { zesileni: jizda(stav, 'zesileni', 0.45), rok: jizda(stav, 'rok', 9), minuty: jizda(stav, 'minuty', 42), krat: jizda(stav, 'krat', 7), hodin: jizda(stav, 'hodin', 0.2), den: jizda(stav, 'den', 0.75), teplo: jizda(stav, 'teplo', 0.17), rokP: jizda(stav, 'rokP', 6) };
const GLOB = {
  '': ['Neptun v\u00a0roce 1989', 'Takhle ho uviděla sonda Voyager\u00a02. Pevnou zem nemá, jen mraky a pod nimi plyn.'],
  skvrna: ['Velká tmavá skvrna', 'Bouře široká jako celá Země. Dneska už na Neptunu není.'],
  skutr: ['Skútr', 'Bílý mrak na jihu. Obíhal planetu rychleji než velká skvrna, tak mu vědci dali přezdívku.'],
  rychle: ['Bílé mraky', 'Jsou to krystalky zmrzlého metanu, vysoko nad modrou vrstvou. Vítr je natáhne do dlouhých pruhů.'],
};
const VRS = {
  '': ['Rozlož si Neptun', 'Klepni na vrstvu a dozvíš se, co o ní víme. Hranice nejsou ostré, vrstvy do sebe pomalu přecházejí.', ''],
  plyn: ['Mraky a\u00a0plyn', 'Vodík, helium a trochu metanu. Pevný povrch nikde pod nimi není.', '<b>Jak to víme:</b> každý plyn pohlcuje ze světla jiné barvy. Zblízka mraky vyfotila sonda Voyager\u00a02.'],
  plast: ['Horký „led“', 'Voda, čpavek a metan. Vědci jim říkají led, ale je to horká a hustá kapalina. Je v\u00a0ní většina hmoty planety.', '<b>Není to jisté:</b> vychází to z\u00a0hmotnosti a velikosti planety. Vzorek nikdo nemá.'],
  jadro: ['Kamenné jádro', 'Kámen a železo. Podle výpočtů je velké asi jako Země.', '<b>Není to jisté:</b> různé modely vycházejí různě a ostrou hranici mít nemusí.'],
};
const MESIC = {
  '': ['Triton', 'Největší měsíc Neptunu, je o\u00a0něco menší než náš Měsíc. Pruhovaná část je prázdná, protože ji ještě nikdo neviděl.'],
  cepicka: ['Jižní čepička', 'Zmrzlý dusík. Na Zemi ho dýcháme, tady je z\u00a0něj led. Je tu asi −235\u00a0°C.'],
  meloun: ['Melounová kůra', 'Hrbolatá krajina vypadá jako slupka cukrového melounu. Jak vznikla, se přesně neví.'],
  pruhy: ['Tmavé pruhy', 'Nejspíš prach, který vynesly gejzíry a roznesl vítr. Skutečný snímek je na další obrazovce.'],
  sever: ['Neviděný sever', 'Když tudy sonda letěla, byla tu noc. Proto je mapa nahoře prázdná.'],
};
const LEGENDA = { glob: 'Barva je světlejší než na slavných fotkách, víc na další obrazovce. Útvary jsou z roku 1989 a trochu zesílené.', vrstvy: 'Tloušťky jsou ve správném poměru, barvy jen pro rozlišení.', srovnani: 'Velikosti jsou ve správném poměru, vzdálenost ne.', obeh: 'Měsíce jsou zvětšené a blíž než doopravdy. Rychlosti jsou ve správném poměru.', triton: 'Skutečná mapa ze snímků Voyageru 2. Ostrá je jen část, zbytek je focený z dálky.' };

const tl = (id, co, a, b = 'Zastavit') => { $(id).textContent = jizdy[co].jede() ? b : a; }, proc = (x) => `${Math.round(x * 100)}${NB}%`;
const kresbaBarva = () => { dil('bar-z', stav.zesileni); napis('bar-zv', proc(stav.zesileni)); napis('obr-barva', barva(stav.zesileni)); };
const kresbaPoruchy = () => { const r = Math.floor(stav.rok + 1e-6), v = naskok(stav.rok) > 0; dil('por-r', stav.rok); napis('por-rv', r); napis('por-k', v ? 'před Uranem' : 'za Uranem'); napis('por-c', v ? 'popohání' : 'brzdí'); napis('obr-poruchy', poruchy(stav.rok)); tl('por-start', 'rok', 'Pustit čas'); };
const kresbaSvetlo = () => { dil('sve-m', stav.minuty); napis('sve-mv', cas(stav.minuty)); napis('obr-svetlo', svetlo(stav.minuty)); tl('sve-start', 'minuty', 'Pustit světlo'); };
const kresbaSlunce = () => { dil('slu-k', stav.krat); napis('slu-kv', odkud(stav.krat)); napis('slu-d', `${cislo(stav.krat, stav.krat < 9.95 && stav.krat > 1 ? 1 : 0)}krát`); napis('slu-s', `${cislo(Math.round(1 / svetla(stav.krat)))}krát`); napis('obr-slunce', slunce(stav.krat)); };
const kresbaVitr = () => { dil('vit-t', stav.hodin); napis('vit-tv', `${Math.round(stav.hodin * 60)}${NB}min`); napis('obr-vitr', vitr(stav.hodin)); tl('vit-start', 'hodin', stav.hodin >= 0.995 ? 'Závodit znovu' : 'Odstartovat'); };
const kresbaSkvrna = () => { vybrano('skv-vyber', String(stav.skvrna)); napis('obr-skvrna', skvrna(stav.skvrna)); };
const panelObeh = () => { dil('obe-d', stav.den); napis('obe-dv', `${cislo(stav.den, 1)}${NB}${stav.den === 1 ? 'den' : Number.isInteger(+stav.den.toFixed(1)) && stav.den > 1.9 && stav.den < 4.1 ? 'dny' : Number.isInteger(+stav.den.toFixed(1)) ? 'dní' : 'dne'}`); tl('obe-start', 'den', 'Pustit čas'); };
const kresbaGejzir = () => { dil('gej-t', stav.teplo); napis('gej-tv', stav.teplo < 0.02 ? 'klid' : stav.teplo < 0.35 ? 'led se ohřívá' : stav.teplo < 0.68 ? 'tryská' : 'vítr roznáší prach'); napis('obr-gejzir', gejzir(stav.teplo)); tl('gej-start', 'teplo', stav.teplo >= 0.99 ? 'Pustit znovu' : 'Pustit gejzír'); };
const kresbaPluto = () => { const [n, p] = ['neptun', 'pluto'].map((k) => odSlunce(k, stav.rokP)); dil('plu-r', stav.rokP); napis('plu-rv', Math.floor(stav.rokP + 1e-6)); napis('plu-n', cislo(Math.round(n / 10) * 10)); napis('plu-p', cislo(Math.round(p / 10) * 10)); napis('obr-pluto', pluto(stav.rokP, stav.zBoku)); tl('plu-start', 'rokP', 'Pustit čas'); $('plu-bok').textContent = stav.zBoku ? 'Pohled shora' : 'Pohled z\u00a0boku'; };
// posuvník, který po kroku dojede na určené místo
const obrazovka = (co, vychozi, cile, kresba, dal = {}) => ({ krok(n) { if (!n) { stav[co] = vychozi; jizdy[co].stuj(); } else if (cile[n - 1] !== undefined) jizdy[co].na(cile[n - 1]); dal.priKroku?.(n); }, prekresli: () => kresba(), snimek(dt) { const d = jizdy[co].snimek(dt); kresba(); return d; }, ...dal });
// Triton se k místu natočí plynule
const natoc = (dt) => { const c = stav.tMisto ? [Math.max(-38, Math.min(38, TRITON[stav.tMisto].sirka * 0.8)), TRITON[stav.tMisto].delka] : CELY, p = stav.tPohled, d = c.map((x, i) => x - p[i]), m = Math.hypot(...d); if (m < 0.05 || klid.matches) { stav.tPohled = c; return false; } const k = Math.min(1, dt * 4 + (0.4 * dt * 60) / m); stav.tPohled = p.map((x, i) => x + d[i] * Math.min(1, k)); return true; };

const H = hodinaPlanety({
  nazev: 'celý Neptun', vytvorModel, stav, VRSTVY, MISTA: ['skvrna', 'skutr', 'rychle'], GLOB, VRS, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries([['s', SONDY], ['n', NEVIME]].flatMap(([z, o]) => Object.entries(o).map(([k, v]) => [`${z}-${k}`, v]))), 'obr-zapis': '<img src="data/nahled-glob.webp" alt="Neptun s tmavou skvrnou a bílými mraky">' },
  obrazovky: {
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-otazka', otazka(n > 0)); } },
    barva: obrazovka('zesileni', 1, [0], () => kresbaBarva()),
    poruchy: obrazovka('rok', 1781, [SETKANI, 1846.7], () => kresbaPoruchy()),
    hledani: { prekresli() { napis('obr-hledani', hledani(H.odkryto())); } },
    svetlo: obrazovka('minuty', 0, [minut(OD_SLUNCE.zeme), minut(OD_SLUNCE.neptun)], () => kresbaSvetlo()),
    slunce: obrazovka('krat', 1, [30], () => kresbaSlunce()),
    vitr: obrazovka('hodin', 0, [1], () => kresbaVitr()),
    skvrna: { krok(n) { stav.skvrna = [1989, 1994, 2018][Math.min(n, 2)]; }, prekresli: () => kresbaSkvrna() },
    obeh: obrazovka('den', 0, [5.9], () => panelObeh(), { model: true }),
    triton: { model: true, krok(n) { stav.tMisto = [null, 'cepicka', 'meloun', 'pruhy', 'sever'][n] || null; if (!n) stav.tPohled = CELY; }, prekresli() { const [n, t] = MESIC[stav.tMisto || '']; napis('tri-nadpis', n); napis('tri-text', pevne(t)); vybrano('tri-vyber', stav.tMisto); if (!H.model || klid.matches) natoc(1); }, snimek(dt) { return H.model ? natoc(dt) : false; }, viditelny: (p) => !stav.tMisto || p.dataset.kotva === `t-${stav.tMisto}` },
    gejzir: obrazovka('teplo', 0, [1], () => kresbaGejzir()),
    pluto: obrazovka('rokP', 1960, [1989, 2020], () => kresbaPluto(), { priKroku(n) { stav.zBoku = n > 2; } }),
  },
});
for (const [id, co] of [['bar-z', 'zesileni'], ['por-r', 'rok'], ['sve-m', 'minuty'], ['slu-k', 'krat'], ['vit-t', 'hodin'], ['obe-d', 'den'], ['gej-t', 'teplo'], ['plu-r', 'rokP']]) H.posuvnik(id, (x) => { stav[co] = x; jizdy[co].stuj(); });
H.klik('tri-vyber', (k) => { stav.tMisto = stav.tMisto === k ? null : k; });
H.klik('skv-vyber', (k) => { stav.skvrna = +k; });
const klep = (id, fce) => $(id).addEventListener('click', () => { fce(); H.prekresli(); }), pust = (id, co, konec, od) => klep(id, () => { if (jizdy[co].jede()) jizdy[co].stuj(); else { if (stav[co] >= konec - Math.abs(konec) * 1e-4 - 1e-6) stav[co] = od; jizdy[co].na(konec); } });
pust('por-start', 'rok', 1846.7, 1781); pust('sve-start', 'minuty', minut(OD_SLUNCE.neptun), 0); pust('vit-start', 'hodin', 1, 0); pust('obe-start', 'den', 12, 0); pust('gej-start', 'teplo', 1, 0); pust('plu-start', 'rokP', 2020, 1960);
klep('plu-bok', () => { stav.zBoku = !stav.zBoku; });
$('narovnat').addEventListener('click', () => { if (H.cast() === 'triton') { stav.tMisto = null; H.prekresli(); } });
H.spust();
