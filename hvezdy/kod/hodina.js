import { hodinaPlanety, $, NB, klid, napis, dil, jizda, vybrano } from '../../spolecne/kod/planeta-hodina.js';
import { cislo, HVEZDY, slovo, nejbliz, kmit, doba, HMOTY, polomerJadra, perioda, SVETLO } from './vypocet.js';
import { vytvorModel, TEMPO } from './model.js';
import { otazka, rovnovaha, zivotnost, leta, svetlo, blikani, ZAJIMAVE, TIPY, NEVIME, obrZapis } from './schema.js';
import { OTAZKY } from './list.js';

const TED = new Date().getFullYear();
const stav = { cas: 0, t: 5500, x: 1, u: 0, pusteno: false, z: 0, typ: 'slunce', c: 0, hm: 5, s: 0, maj: 0, uhel: 0.6, hv: 0, k: 0, co: 'hvezda', neklid: 0.6, blik: 0, fouka: !klid.matches };
const jizdy = { lt: jizda(stav, 'lt', 0.9), x: jizda(stav, 'x', 0.35), z: jizda(stav, 'z', 0.6), c: jizda(stav, 'c', 0.42), hm: jizda(stav, 'hm', 6), s: jizda(stav, 's', 0.4), maj: jizda(stav, 'maj', 0.8), k: jizda(stav, 'k', 0.45), neklid: jizda(stav, 'neklid', 0.6) };
stav.lt = Math.log(stav.t);
const LEGENDA = {
  barvy: 'Barvy jsou zesílené, ve skutečnosti jsou bledší. Velikost hvězdy se tady nemění.',
  velikosti: 'Velikosti i dráhy planet jsou ve správném poměru, vzdálenosti hvězd ne. Nejmenší hvězdy jsou zvětšené aspoň na tečku.',
  zivot: 'Velikosti nejsou ve správném poměru a čas je hodně zrychlený. Barvy plynu jsou jen pro rozlišení.',
  pulsar: 'Otáčení je hodně zpomalené, zmenšení není ve správném poměru. Magnetická osa míří jinam než osa otáčení.',
};
const kresbaBarvy = () => { const t = Math.round(Math.exp(stav.lt) / 100) * 100, k = nejbliz(t); stav.t = t; dil('bar-t', t); napis('bar-tv', `${cislo(t)}${NB}°C`); napis('bar-s', slovo(t)); napis('bar-h', k ? HVEZDY[k].jm : '–'); };
const kresbaRov = () => { dil('rov-x', Math.round(stav.x * 100)); napis('rov-xv', `${Math.round(stav.x * 100)}${NB}%`); napis('obr-rovnovaha', rovnovaha(stav.x, H.odkryto(), stav.u)); };
const VELKE = [`Sirius, 1,7${NB}× Slunce`, `Arktur, 25${NB}× Slunce`, `Rigel, 74${NB}× Slunce`, `Betelgeuze, 700${NB}× Slunce`, 'Betelgeuze místo Slunce'];
const kresbaVel = () => { dil('vel-z', Math.round(stav.z * 25)); napis('vel-zv', VELKE[Math.min(4, Math.round(stav.z))]); };
const kresbaZivot = () => {
  dil('ziv-c', Math.round(stav.c * 100)); vybrano('ziv-typ', stav.typ); const velka = stav.typ !== 'slunce', c = stav.c;
  const f = c < 0.45 ? 'mlhovina' : c < 0.9 ? 'rodí se hvězda' : c < 1.4 ? 'hvězda' : c < 2.1 ? (velka ? 'veleobr' : 'červený obr') : c < 2.55 ? (velka ? 'supernova' : 'odhazuje plyn') : { slunce: 'bílý trpaslík', tezka: 'neutronová hvězda', nejtezsi: 'černá díra' }[stav.typ];
  napis('ziv-cv', f); napis('ziv-st', f);
};
const kresbaHmota = () => { const i = Math.round(stav.hm), m = HMOTY[i]; dil('hmo-m', i); napis('hmo-mv', `${cislo(m, m % 1 ? 1 : 0)}${NB}× Slunce`); napis('hmo-d', leta(doba(m))); napis('obr-hmota', zivotnost(m)); };
const cas = (p) => (p >= 3600 ? `${cislo(p / 3600, p < 7000 ? 1 : 0)}${NB}h` : p >= 60 ? `${cislo(p / 60, 0)}${NB}min` : p >= 1 ? `${cislo(p, 0)}${NB}s` : `${cislo(p, p < 0.1 ? 2 : 1)}${NB}s`);
const kresbaPul = () => { const r = polomerJadra(stav.s), d = 2 * r, z = d > 1000 ? 100 : d > 100 ? 10 : 1; dil('pul-s', Math.round(stav.s * 100)); napis('pul-sv', `${cislo(Math.round(d / z) * z)}${NB}km`); napis('pul-p', cas(perioda(r))); napis('pul-j', stav.maj < 0.5 ? '–' : H.model?.majak?.() > 0.3 ? 'ano, bliklo' : 'ne'); };
const kresbaSvetlo = () => { dil('sve-h', stav.hv); napis('sve-hv', HVEZDY[SVETLO[stav.hv]].jm); napis('sve-d', `${cislo(HVEZDY[SVETLO[stav.hv]].ly, HVEZDY[SVETLO[stav.hv]].ly % 1 ? 1 : 0)}${NB}${HVEZDY[SVETLO[stav.hv]].ly % 1 ? 'roku' : 'let'}`); napis('obr-svetlo', svetlo(stav.hv, H.odkryto(), stav.k, TED)); };
const kresbaBlik = () => { dil('bli-n', Math.round(stav.neklid * 100)); napis('bli-nv', stav.co === 'vesmir' ? 'žádný' : stav.neklid < 0.2 ? 'klidný' : stav.neklid < 0.65 ? 'neklidný' : 'divoký'); vybrano('bli-co', stav.co); $('bli-toci').textContent = stav.fouka ? 'Zastavit' : 'Rozhýbat'; napis('obr-blikani', blikani(stav.co, stav.co === 'vesmir' ? 0 : stav.neklid, stav.blik)); };
const pust = (...k) => k.forEach((q) => jizdy[q].stuj()), hraj = (dt, ...k) => k.map((q) => jizdy[q].snimek(dt)).some(Boolean);
const bezi = (dt) => { if (stav.toci) stav.cas += dt; };
// vychýlená hvězda se sama vrátí do rovnováhy
const kmitej = (dt) => { if (!stav.pusteno) return false; if (klid.matches) { stav.x = 1; stav.u = 0; stav.pusteno = false; return false; } [stav.x, stav.u] = kmit(stav.x, stav.u, dt); if (Math.abs(stav.x - 1) < 0.004 && Math.abs(stav.u) < 0.01) { stav.x = 1; stav.u = 0; stav.pusteno = false; } return true; };

const H = hodinaPlanety({
  nazev: 'hvězdu', vytvorModel, stav, VRSTVY: [], MISTA: [], GLOB: {}, VRS: {}, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries([['z', ZAJIMAVE], ['t', TIPY], ['n', NEVIME]].flatMap(([a, o]) => Object.entries(o).map(([k, v]) => [`${a}-${k}`, v]))), 'obr-zapis': obrZapis() },
  obrazovky: {
    glob: {}, vrstvy: {}, srovnani: {},
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-otazka', otazka(n > 0)); } },
    barvy: {
      model: true, toci: 'bar-toci', stojici: 'Rozhýbat', prekresli: () => kresbaBarvy(),
      krok(n) { if (!n) { stav.lt = Math.log(5500); pust('lt'); } else jizdy.lt.na(Math.log(HVEZDY[['betelgeuze', 'slunce', 'sirius', 'bellatrix'][n - 1]].t)); },
      snimek(dt) { bezi(dt); const d = hraj(dt, 'lt'); kresbaBarvy(); return d; },
    },
    rovnovaha: {
      krok(n) { stav.pusteno = false; stav.u = 0; pust('x'); stav.x = 1; if (n === 3) { stav.x = 0.8; stav.pusteno = true; }},
      prekresli: () => kresbaRov(), snimek(dt) { const d = hraj(dt, 'x') || kmitej(dt); kresbaRov(); return d; },
    },
    velikosti: {
      model: true, toci: 'vel-toci', stojici: 'Rozhýbat', prekresli: () => kresbaVel(), viditelny: (p) => (p.dataset.kotva[0] === 'd' ? H.model.drahaVidet() : H.model.hvezdaVidet(p.dataset.kotva.slice(2))),
      krok(n) { if (!n) { stav.z = 0; pust('z'); } else jizdy.z.na(n); },
      snimek(dt) { bezi(dt); const d = hraj(dt, 'z'); kresbaVel(); return d; },
    },
    zivot: {
      model: true, toci: 'ziv-toci', stojici: 'Rozhýbat', prekresli: () => kresbaZivot(),
      krok(n) { if (!n) { stav.c = 0; pust('c'); } else jizdy.c.na([0.001, 1, 2, 3][n - 1]); if (n < 2) { stav.c = 0; pust('c'); } },
      snimek(dt) { bezi(dt); const d = hraj(dt, 'c'); kresbaZivot(); return d; },
    },
    hmota: { krok(n) { if (!n) { stav.hm = 5; pust('hm'); } else jizdy.hm.na([11, 1, 15][n - 1]); }, prekresli: () => kresbaHmota(), snimek(dt) { const d = hraj(dt, 'hm'); kresbaHmota(); return d; } },
    pulsar: {
      model: true, toci: 'pul-toci', stojici: 'Rozhýbat', prekresli: () => kresbaPul(), viditelny: (p) => (p.dataset.kotva === 'p-kulka' ? stav.s > 0.95 : true),
      krok(n) { pust('s', 'maj'); if (!n) stav.s = stav.maj = 0; else { jizdy.s.na(1); if (n < 3) stav.maj = 0; else jizdy.maj.na(1); } },
      snimek(dt) { if (stav.toci) { stav.cas += dt; stav.uhel += dt * 2 * Math.PI * TEMPO(stav.s); } const d = hraj(dt, 's', 'maj'); kresbaPul(); return d; },
    },
    svetlo: { krok(n) { pust('k'); stav.k = 0; stav.hv = n ? n : 0; if (n) jizdy.k.na(1); }, prekresli: () => kresbaSvetlo(), snimek(dt) { const d = hraj(dt, 'k'); kresbaSvetlo(); return d; } },
    blikani: { krok(n) { pust('neklid'); stav.co = ['vesmir', 'hvezda', 'hvezda', 'planeta'][n]; stav.neklid = n < 2 ? 0.45 : 0.8; }, prekresli: () => kresbaBlik(), snimek(dt) { const b = stav.fouka && stav.co !== 'vesmir'; if (b) stav.blik += dt; kresbaBlik(); return b; } },
  },
});
H.posuvnik('bar-t', (x) => { stav.lt = Math.log(x); pust('lt'); }); H.posuvnik('rov-x', (x) => { stav.x = x / 100; stav.u = 0; stav.pusteno = false; pust('x'); }); H.posuvnik('vel-z', (x) => { stav.z = x / 25; pust('z'); }); H.posuvnik('ziv-c', (x) => { stav.c = x / 100; pust('c'); });
H.posuvnik('hmo-m', (x) => { stav.hm = x; pust('hm'); }); H.posuvnik('pul-s', (x) => { stav.s = x / 100; pust('s'); }); H.posuvnik('sve-h', (x) => { stav.hv = x; stav.k = 0; if (H.odkryto()) jizdy.k.na(1); }); H.posuvnik('bli-n', (x) => { stav.neklid = x / 100; if (stav.co === 'vesmir') stav.co = 'hvezda'; });
H.klik('rov-pust', () => { stav.u = 0; stav.pusteno = true; pust('x'); }); H.klik('ziv-typ', (k) => { stav.typ = k; }); H.klik('bli-co', (k) => { stav.co = k; }); H.klik('bli-beh', () => { stav.fouka = !stav.fouka; });
H.spust();
