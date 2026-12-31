import { hodinaPlanety, $, NB, klid, napis, dil, jizda, vybrano, pevne } from '../../spolecne/kod/planeta-hodina.js';
import { cislo, VRSTVY, START, LET, OBRATKA, otocekHaumey } from './vypocet.js';
import { vytvorModel, CERES } from './model.js';
import { otazka, podminky, kulata, uklid, bydleni, zaber, hledani, let_, srdce, opar, sul, eris, SONDY, NEVIME } from './schema.js';
import { OTAZKY } from './list.js';

const CELA = [4, 20], stav = { teleso: 'zeme', km: 10, vaha: 'zeme', pohled: 0, deska: 0, strida: false, cas: 0, cesta: 0, roky: 0, den: 0, cMisto: null, cPohled: CELA, sul: 0, hodin: 0 };
const jizdy = { km: jizda(stav, 'km', 190), pohled: jizda(stav, 'pohled', 0.3), cesta: jizda(stav, 'cesta', 0.13), roky: jizda(stav, 'roky', 110000), den: jizda(stav, 'den', 1.1), sul: jizda(stav, 'sul', 0.16), hodin: jizda(stav, 'hodin', 1.5) };
const GLOB = {
  '': ['Pluto v\u00a0roce 2015', 'Opravdová mapa ze sondy New Horizons, jediné, která tu kdy byla. Proletěla kolem a letěla dál.'],
  srdce: ['Srdce', 'Levá půlka je obrovská pláň ze zmrzlého dusíku. Měří přes 1 000 km, Česko by se do ní na délku vešlo dvakrát.'],
  velryba: ['Velryba', 'Tmavá oblast u rovníku. Tmavě červenou barvu dělají látky podobné dehtu, které vznikají, když na led svítí Slunce.'],
  hory: ['Ledové hory', 'Jsou z vodního ledu a vysoké několik kilometrů. V takovém mrazu je led tvrdý jako kámen.'],
  prazdno: ['Prázdné místo', 'Když sonda letěla kolem, byla na jihu dlouhá polární noc. Skoro nic tam neviděla, a tak je mapa prázdná.'],
};
const VRS = {
  '': ['Rozlož si Pluto', 'Klepni na vrstvu a dozvíš se, co o ní víme. Dovnitř se nikdo nepodíval, je to výpočet.', ''],
  led: ['Ledová kůra', 'Vodní led tvrdý jako kámen. Na něm leží tenčí vrstva zmrzlého dusíku a metanu, z té je srdce.', '<b>Jak to víme:</b> sonda poznala druhy ledu podle toho, jaké světlo pohlcují.'],
  ocean: ['Možná oceán', 'Pod ledem možná je slaná voda, která ještě nestihla zmrznout. Hluboká by byla přes 100 km.', '<b>Není to jisté:</b> ukazují na to jen praskliny v ledu a poloha srdce.'],
  jadro: ['Kamenné jádro', 'Kámen zabírá asi 70 % průměru. Slabě hřeje, protože v něm jsou radioaktivní prvky.', '<b>Jak to víme:</b> Pluto je na samotný led moc těžké. Přesná velikost jádra je odhad.'],
};
const NACERES = {
  '': ['Ceres', 'Jediná trpasličí planeta v pásu planetek. Měří 939 km, to je asi jako z\u00a0Prahy do Říma.'],
  occator: ['Bílé skvrny', 'Leží na dně kráteru Occator. Sonda je viděla svítit už z dálky a vědci nevěděli, co to je. Přijdeme na to na další obrazovce.'],
  ahuna: ['Osamělá hora', 'Ahuna Mons je vysoká asi 4 km a široko daleko nic podobného není. Nejspíš je to ledová sopka, ze které vytékalo slané bahno.'],
  kerwan: ['Velký kráter', 'Kerwan je široký 280 km, ale skoro ho nevidíš. V povrchu je hodně ledu, a tak se kráter časem rozlezl a zarovnal.'],
};
const LEGENDA = {
  glob: 'Skutečná mapa NASA, barvy jsou zesílené. Šrafovaná místa nikdo neviděl.', vrstvy: 'Tloušťky jsou odhad, barvy jen pro rozlišení.', dvojice: 'Velikosti i vzdálenost jsou ve správném poměru. Charon má černobílou mapu.', ceres: 'Skutečná mapa ze sondy Dawn, je černobílá a trochu obarvená.', haumea: 'Povrch nikdo neviděl. Tvar je z měření v roce 2017, novější vychází o něco kratší.',
  srovnani: (s) => (s.rychle ? 'Měsíc se otočí za 27 dní, Eris za 16 dní. Ostatní jsou teď tak rychlé, že splynou do pruhů.' : 'Velikosti sedí, vzdálenosti ne. Šrafovaný povrch nikdo neviděl. Měsíc se točí pomalu, zrychli čas.'),
};

const tl = (id, co, a, b = 'Zastavit') => { $(id).textContent = jizdy[co].jede() ? b : a; }, znovu = (co, konec, a) => (stav[co] >= konec * 0.999 ? 'Pustit znovu' : a);
const kresbaKulata = () => { const km = Math.round(stav.km / 10) * 10; dil('kul-d', km); napis('kul-dv', `${cislo(km)}${NB}km`); napis('obr-kulata', kulata(km)); tl('kul-start', 'km', stav.km > 999 ? 'Začít od malého' : 'Nechat růst'); };
const kresbaBydleni = () => { const A = zaber(stav.pohled); dil('byd-z', stav.pohled); napis('byd-zv', stav.pohled < 0.12 ? 'zblízka' : stav.pohled > 0.93 ? 'zdálky' : `${cislo(Math.round(A))}krát Země`); napis('obr-bydleni', bydleni(stav.pohled)); tl('byd-start', 'pohled', stav.pohled > 0.99 ? 'Zpátky ke Slunci' : 'Couvat od Slunce'); };
const kresbaHledani = () => { vybrano('hle-vyber', String(stav.deska)); napis('obr-hledani', hledani(stav.deska, H.odkryto())); $('hle-start').textContent = stav.strida ? 'Zastavit' : 'Střídat samo'; };
const rokLetu = () => START + LET * stav.cesta, kresbaLet = () => { const r = rokLetu(); dil('let-r', stav.cesta); napis('let-rv', Math.floor(r + 1e-6)); napis('obr-let', let_(r)); tl('let-start', 'cesta', znovu('cesta', 1, 'Odstartovat')); };
const kresbaSrdce = () => { const t = Math.round(stav.roky / 10000) * 10; dil('srd-t', stav.roky); napis('srd-tv', t >= 1000 ? 'milion let' : t ? `${t}${NB}000 let` : '0 let'); napis('obr-srdce', srdce(stav.roky)); tl('srd-start', 'roky', znovu('roky', 2 * OBRATKA, 'Pustit čas')); };
const dny = (x) => { const c = +x.toFixed(1); return `${cislo(c, Number.isInteger(c) ? 0 : 1)}${NB}${!Number.isInteger(c) ? 'dne' : c === 1 ? 'den' : c > 1 && c < 5 ? 'dny' : 'dní'}`; }, hod = (x) => { const c = Math.round(x); return `${c}${NB}${c === 1 ? 'hodina' : c > 1 && c < 5 ? 'hodiny' : 'hodin'}`; };
const panelDvojice = () => { dil('dvo-d', stav.den); napis('dvo-dv', dny(stav.den)); tl('dvo-start', 'den', znovu('den', 12.8, 'Pustit čas')); };
const kresbaSul = () => { dil('sul-t', stav.sul); napis('sul-tv', stav.sul < 0.3 ? 'voda stoupá' : stav.sul < 0.55 ? 'kaluž' : stav.sul < 0.92 ? 'vypařování' : 'sůl'); napis('obr-sul', sul(stav.sul)); tl('sul-start', 'sul', znovu('sul', 1, 'Pustit vodu')); };
const panelHaumea = () => { const n = otocekHaumey(stav.hodin); dil('hau-h', stav.hodin); napis('hau-hv', hod(stav.hodin)); napis('hau-o', `${cislo(n, n < 0.05 ? 0 : 1)}krát`); tl('hau-start', 'hodin', znovu('hodin', 24, 'Pustit den')); };
const obrazovka = (co, vychozi, cile, kresba, dal = {}) => ({ krok(n) { if (!n) { stav[co] = vychozi; jizdy[co].stuj(); } else if (cile[n - 1] !== undefined) jizdy[co].na(cile[n - 1]); dal.priKroku?.(n); }, prekresli: () => kresba(), snimek(dt) { const d = jizdy[co].snimek(dt); kresba(); return d; }, ...dal });
// Ceres se k místu natočí plynule, kratší cestou
const natoc = (dt) => { const c = stav.cMisto ? [CERES[stav.cMisto].sirka * 0.8, CERES[stav.cMisto].delka] : CELA, p = stav.cPohled, d = [c[0] - p[0], ((c[1] - p[1] + 540) % 360) - 180], m = Math.hypot(...d); if (m < 0.05 || klid.matches) { stav.cPohled = c; return false; } const k = Math.min(1, dt * 4 + (0.4 * dt * 60) / m); stav.cPohled = p.map((x, i) => x + d[i] * k); return true; };

const H = hodinaPlanety({
  nazev: 'celé Pluto', vytvorModel, stav, VRSTVY, MISTA: ['srdce', 'velryba', 'hory', 'prazdno'], GLOB, VRS, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries([['s', SONDY], ['n', NEVIME]].flatMap(([z, o]) => Object.entries(o).map(([k, v]) => [`${z}-${k}`, v]))), 'obr-zapis': '<img src="data/foto-pluto.webp" alt="Pluto se světlým srdcem">' },
  obrazovky: {
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-otazka', otazka(n > 0)); } },
    podminky: { krok(n) { stav.teleso = ['zeme', 'mesic', 'planetka', 'pluto'][Math.min(n, 3)]; }, prekresli() { vybrano('pod-vyber', stav.teleso); napis('obr-podminky', podminky(stav.teleso)); } },
    kulata: obrazovka('km', 10, [undefined, 400, 1000], () => kresbaKulata()),
    uklid: { krok(n) { stav.vaha = n > 1 ? 'pluto' : 'zeme'; }, prekresli() { vybrano('ukl-vyber', stav.vaha); napis('obr-uklid', uklid(stav.vaha)); } },
    bydleni: obrazovka('pohled', 0, [0, 0.8, 1], () => kresbaBydleni()),
    hledani: { krok(n) { stav.strida = false; if (!n) stav.deska = 0; }, prekresli: () => kresbaHledani(), snimek(dt) { if (!stav.strida) return false; stav.cas += dt; if (stav.cas > 0.7) { stav.cas = 0; stav.deska = 1 - stav.deska; kresbaHledani(); } return true; } },
    let: obrazovka('cesta', 0, [0.002, 1], () => kresbaLet()),
    srdce: obrazovka('roky', 0, [undefined, 500000, 1000000], () => kresbaSrdce()),
    opar: { prekresli() { napis('obr-opar', opar(H.odkryto())); } },
    dvojice: obrazovka('den', 0, [6.4, 12.8], () => panelDvojice(), { model: true }),
    ceres: { model: true, krok(n) { stav.cMisto = [null, 'occator', 'ahuna', 'kerwan'][n] || null; if (!n) stav.cPohled = CELA; }, prekresli() { const [n, t] = NACERES[stav.cMisto || '']; napis('cer-nadpis', n); napis('cer-text', pevne(t)); vybrano('cer-vyber', stav.cMisto); if (!H.model || klid.matches) natoc(1); }, snimek(dt) { return H.model ? natoc(dt) : false; }, viditelny: (p) => !stav.cMisto || p.dataset.kotva === `c-${stav.cMisto}` },
    sul: obrazovka('sul', 0, [1], () => kresbaSul()),
    haumea: obrazovka('hodin', 0, [24], () => panelHaumea(), { model: true }),
    eris: { prekresli() { napis('obr-eris', eris(H.odkryto())); } },
  },
});
for (const [id, co] of [['kul-d', 'km'], ['byd-z', 'pohled'], ['let-r', 'cesta'], ['srd-t', 'roky'], ['dvo-d', 'den'], ['sul-t', 'sul'], ['hau-h', 'hodin']]) H.posuvnik(id, (x) => { stav[co] = x; jizdy[co].stuj(); });
H.klik('pod-vyber', (k) => { stav.teleso = k; }); H.klik('ukl-vyber', (k) => { stav.vaha = k; }); H.klik('hle-vyber', (k) => { stav.deska = +k; stav.strida = false; }); H.klik('cer-vyber', (k) => { stav.cMisto = stav.cMisto === k ? null : k; });
const klep = (id, fce) => $(id).addEventListener('click', () => { fce(); H.prekresli(); }), pust = (id, co, konec, od) => klep(id, () => { if (jizdy[co].jede()) jizdy[co].stuj(); else { if (stav[co] >= konec * 0.999) stav[co] = od; jizdy[co].na(konec); } });
pust('kul-start', 'km', 1000, 10); pust('byd-start', 'pohled', 1, 0); pust('let-start', 'cesta', 1, 0); pust('srd-start', 'roky', 2 * OBRATKA, 0); pust('dvo-start', 'den', 12.8, 0); pust('sul-start', 'sul', 1, 0); pust('hau-start', 'hodin', 24, 0);
klep('hle-start', () => { if (klid.matches) stav.deska = 1 - stav.deska; else stav.strida = !stav.strida; stav.cas = 0; });
$('narovnat').addEventListener('click', () => { if (H.cast() === 'ceres') { stav.cMisto = null; H.prekresli(); } });
H.spust();
