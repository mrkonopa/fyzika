import { hodinaPlanety, $, NB, klid, napis, dil, vybrano, jizda } from '../../spolecne/kod/planeta-hodina.js';
import { cislo } from '../../spolecne/kod/cisla.js';
import { RYCHLOSTI, CASY, VYSKY, ELIPSY, LET, let_, honicka } from './vypocet.js';
import { vytvorModel, STRELY, PRIBLIZENI } from './model.js';
import { otazka, rychlosti, padani, casem, vaha, kepler, setkani, akce, prak, PRULET, ZAJIMAVE, NEVIME, obrZapis } from './schema.js';
import { OTAZKY } from './list.js';

const DNI = LET.doba / 86400, V = (v) => RYCHLOSTI.indexOf(v), KROKY = [V(4), V(7), V(7.9), V(11.2)];
const stav = { v: V(4), let: 0, dal: 0, stare: [], cas: 0, vys: 0, hodin: 0, kolik: 0, kmesici: 0, el: 0, obeh: 0, jdou: !klid.matches, co: null, hon: 0, palivo: 0.5, rozl: 0, hori: null, den: 0, otoc: 0, sonda: 0, ram: 0 };
const jizdy = { let: jizda(stav, 'let', 0.5), dal: jizda(stav, 'dal', 0.7), kmesici: jizda(stav, 'kmesici', 0.5), hon: jizda(stav, 'hon', 0.16), palivo: jizda(stav, 'palivo', 0.3), rozl: jizda(stav, 'rozl', 0.6), den: jizda(stav, 'den', 0.13), otoc: jizda(stav, 'otoc', 0.7), sonda: jizda(stav, 'sonda', 0.16), ram: jizda(stav, 'ram', 0.9) };
const LEGENDA = {
  delo: 'Hora je 200\u00a0km vysoká, aby byl let vidět. Počítáme bez odporu vzduchu.',
  drahy: 'Země a dráhy jsou ve správném poměru. Družice jsou hodně zvětšené, Měsíc 2,5krát.',
  raketa: 'Saturn V, který vynesl i Apollo\u00a011. Délky stupňů odpovídají skutečnosti, oranžová barva je jen pro rozlišení.',
  mesic: 'Velikosti i\u00a0vzdálenosti jsou ve správném poměru, jen loď je zvětšená. Dráhu jsme spočítali z\u00a0gravitace Země a\u00a0Měsíce.',
};
const pct = (x) => Math.round(x * 100), pust = (...k) => k.forEach((q) => jizdy[q].stuj()), hraj = (dt, ...k) => k.map((q) => jizdy[q].snimek(dt)).some(Boolean), kam = (q, x) => jizdy[q].na(x);

// dělo: rychlost letu na obrazovce podle toho, jak dlouho koule doopravdy letí
const tempo = (i) => 1 / Math.max(1.4, Math.min(9, STRELY[i].doba / 760)), kol = (i) => (STRELY[i].nej ? 3 : 1);
const vystrel = (i) => { stav.v = i; stav.let = 0; if (klid.matches) { stav.let = 1; stav.leti = false; stav.dal = PRIBLIZENI[i]; pust('let', 'dal'); } else { jizdy.let.stuj(); stav.leti = true; kam('dal', PRIBLIZENI[i]); } };
const kresbaDelo = () => { dil('del-v', stav.v); const s = STRELY[stav.v]; napis('del-vv', `${cislo(s.v, s.v % 1 ? 1 : 0)}${NB}km/s`); napis('stitek-koule', stav.let < 0.02 ? 'koule' : s.unikne ? 'odlétá' : s.nej ? 'obíhá' : stav.let >= 1 ? 'dopadla' : 'padá'); };
const kresbaPad = () => { dil('pad-t', stav.cas); napis('pad-tv', casem(CASY[stav.cas])); $('pad-posuv').style.visibility = H.odkryto() >= 2 ? 'visible' : 'hidden'; napis('obr-padani', padani(stav.cas, H.odkryto())); };
const kresbaVah = () => { dil('vah-h', stav.vys); napis('vah-hv', stav.vys ? `${cislo(VYSKY[stav.vys])}${NB}km` : 'na zemi'); napis('obr-vaha', vaha(stav.vys, H.odkryto())); };
const kresbaDra = () => { dil('dra-h', Math.round(stav.hodin * 10)); napis('dra-hv', `${cislo(stav.hodin, 1)}${NB}h`); };
const ELNAZVY = ['Země, skoro kruh', 'Merkur', 'Pluto', 'zkouška', 'víc zkouška'];
const kresbaKep = () => { dil('kep-e', stav.el); napis('kep-ev', ELNAZVY[stav.el]); $('kep-toci').textContent = stav.jdou ? 'Zastavit' : 'Spustit'; napis('obr-kepler', kepler(ELIPSY[stav.el].e, stav.obeh, H.odkryto())); };
const kresbaSet = () => { vybrano('set-vyber', stav.co); napis('obr-setkani', setkani(stav.co, stav.hon * (stav.co ? honicka(stav.co, 0).T : 1), H.odkryto())); };
const kresbaAkc = () => { dil('akc-p', pct(stav.palivo)); napis('akc-pv', `${pct(stav.palivo)}${NB}%`); napis('obr-akce', akce(stav.palivo, H.odkryto())); };
const kresbaRak = () => { dil('rak-r', pct(stav.rozl)); napis('rak-rv', stav.rozl < 0.02 ? 'celá' : stav.rozl > 0.98 ? 'na díly' : 'rozkládá se'); };
const kresbaMes = () => { const q = let_(stav.den * LET.doba); dil('mes-d', Math.round(stav.den * 157)); napis('mes-dv', `${cislo(stav.den * DNI, 1)}${NB}dne`); napis('stitek-lod', `loď ${cislo(q.rychlost, 1)}${NB}km/s`); $('mes-otoc').textContent = stav.kruti ? `Dívat se z${NB}vesmíru` : `Otáčet se s${NB}Měsícem`; };
const kresbaPra = () => { dil('pra-s', pct(stav.sonda)); const h = ((2 * stav.sonda - 1) * PRULET) / 3600; napis('pra-sv', Math.abs(h) < 0.5 ? 'nejblíž' : h < 0 ? `za ${cislo(-h, 0)}${NB}h` : `před ${cislo(h, 0)}${NB}h`); $('pra-ram').textContent = stav.odSlunce ? `Dívat se z${NB}Jupiteru` : 'Dívat se od Slunce'; napis('obr-prak', prak(stav.sonda, stav.ram, H.odkryto())); };

// popisek družice vždycky na straně od Země, aby nepřekážel jiným
const stranou = (p) => { const [x, y] = H.model.bod(p.dataset.kotva), [a, b] = H.model.bod('o-zeme'); p.dataset.dx = x < a ? -5 : 5; p.dataset.dy = y < b ? -7 : 7; return true; };
const H = hodinaPlanety({
  nazev: 'model', vytvorModel, stav, VRSTVY: [], MISTA: [], GLOB: {}, VRS: {}, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries([['z', ZAJIMAVE], ['n', NEVIME]].flatMap(([a, o]) => Object.entries(o).map(([k, v]) => [`${a}-${k}`, v]))), 'obr-zapis': obrZapis() },
  obrazovky: {
    glob: {}, vrstvy: {}, srovnani: {},
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-otazka', otazka(n > 0)); } },
    delo: {
      model: true, prekresli: () => kresbaDelo(), viditelny: (p) => p.dataset.kotva !== 'd-hora' || stav.dal < 0.2,
      krok(n) { stav.stare = KROKY.slice(0, Math.max(0, n - 1)); if (n) vystrel(KROKY[n - 1]); else { stav.leti = false; stav.v = V(4); stav.let = 0; stav.dal = 0; pust('dal'); } },
      snimek(dt) { const d = hraj(dt, 'dal'); if (stav.leti) { stav.let = Math.min(kol(stav.v), stav.let + dt * tempo(stav.v)); if (stav.let >= kol(stav.v)) stav.leti = false; } kresbaDelo(); return d || stav.leti; },
    },
    rychlosti: { prekresli: () => napis('obr-rychlosti', rychlosti(H.odkryto())) },
    padani: { krok(n) { stav.cas = [0, 0, 0, 2, 4][n]; }, prekresli: () => kresbaPad() },
    vaha: { krok(n) { stav.vys = n ? 1 : 0; }, prekresli: () => kresbaVah() },
    drahy: {
      model: true, toci: 'dra-toci', stojici: 'Spustit', prekresli: () => kresbaDra(), viditelny: (p) => stav.kolik >= { 'o-iss': 1, 'o-gps': 2, 'o-geo': 3, 'o-mesic': 4 }[p.dataset.kotva] && (p.dataset.kotva === 'o-mesic' ? stav.kmesici > 0.8 : stav.kmesici < 0.25 && stranou(p)),
      krok(n) { stav.kolik = n; kam('kmesici', n >= 4 ? 1 : 0); }, snimek(dt) { const d = hraj(dt, 'kmesici'); if (stav.toci) { stav.hodin += dt * 0.75; if (stav.hodin > 24) stav.hodin -= 24; } kresbaDra(); return d; },
    },
    kepler: { krok(n) { if (n) stav.el = n === 4 ? 0 : 3; else stav.el = 0; }, prekresli: () => kresbaKep(), snimek(dt) { if (stav.jdou) stav.obeh = (stav.obeh + dt * 0.11) % 1; kresbaKep(); return stav.jdou; } },
    setkani: { krok(n) { pust('hon'); stav.hon = 0; stav.co = n === 2 || n === 4 ? 'plyn' : n === 3 ? 'brzda' : null; if (stav.co) kam('hon', 1); }, prekresli: () => kresbaSet(), snimek(dt) { const d = hraj(dt, 'hon'); kresbaSet(); return d; } },
    akce: { krok(n) { pust('palivo'); if (n < 4) stav.palivo = 0.5; else kam('palivo', 0.9); }, prekresli: () => kresbaAkc(), snimek(dt) { const d = hraj(dt, 'palivo'); kresbaAkc(); return d; } },
    raketa: { model: true, krok(n) { stav.hori = [null, 's1', 's2', 's3', null][n]; kam('rozl', n >= 1 ? 1 : 0); }, prekresli: () => kresbaRak(), viditelny: (p) => (p.dataset.kotva === 'r-clovek' ? stav.rozl < 0.02 : H.odkryto() >= { 'r-s1': 1, 'r-s2': 2, 'r-s3': 3, 'r-kapsle': 4 }[p.dataset.kotva]), snimek(dt) { const d = hraj(dt, 'rozl'); kresbaRak(); return d; } },
    kmesici: { model: true, pohled: () => 'mesic', krok(n) { pust('den'); stav.kruti = false; kam('otoc', 0); if (n < 2) stav.den = 0; else kam('den', n === 2 ? 0.25 : 1); }, prekresli: () => kresbaMes(), viditelny: () => true, snimek(dt) { const d = hraj(dt, 'den', 'otoc'); kresbaMes(); return d; } },
    prak: { krok(n) { pust('sonda'); stav.odSlunce = n >= 2; kam('ram', n >= 2 ? 1 : 0); if (!n) stav.sonda = 0; else { stav.sonda = 0; kam('sonda', 1); } }, prekresli: () => kresbaPra(), snimek(dt) { const d = hraj(dt, 'sonda', 'ram'); kresbaPra(); return d; } },
  },
});
H.posuvnik('del-v', (x) => vystrel(x)); H.posuvnik('pad-t', (x) => { stav.cas = x; }); H.posuvnik('vah-h', (x) => { stav.vys = x; }); H.posuvnik('dra-h', (x) => { stav.hodin = x / 10; }); H.posuvnik('kep-e', (x) => { stav.el = x; }); H.posuvnik('akc-p', (x) => { stav.palivo = x / 100; pust('palivo'); });
H.posuvnik('rak-r', (x) => { stav.rozl = x / 100; pust('rozl'); }); H.posuvnik('mes-d', (x) => { stav.den = x / 157; pust('den'); }); H.posuvnik('pra-s', (x) => { stav.sonda = x / 100; pust('sonda'); });
H.klik('del-pal', () => vystrel(stav.v)); H.klik('kep-toci', () => { stav.jdou = !stav.jdou; });
H.klik('set-vyber', (co) => { pust('hon'); stav.co = co; stav.hon = 0; kam('hon', 1); });
H.klik('mes-otoc', () => { stav.kruti = !stav.kruti; kam('otoc', stav.kruti ? 1 : 0); }); H.klik('pra-ram', () => { stav.odSlunce = !stav.odSlunce; kam('ram', stav.odSlunce ? 1 : 0); });
H.spust();
