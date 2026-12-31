import { hodinaPlanety, $, NB, napis, dil, jizda, vybrano } from '../../spolecne/kod/planeta-hodina.js';
import { cislo, pasmo, daleko, hodin, varovani, RYCHLE } from './vypocet.js';
import { vytvorModel } from './model.js';
import { otazka, trefa, cekani, praha, cesta, doba, PLANETY, SKODY, TIPY, NEVIME, obrZapis } from './schema.js';
import { OTAZKY } from './list.js';

const stav = { cas: 0, vyska: 60, jen: null, ocas: 0, el: 0, zar: 0, kp: 2, pol: 'sever', plyn: 'kyslik', x: 0, h: 400, kpp: 1, v: 1000, k: 0 };
const jizdy = { vyska: jizda(stav, 'vyska', 170), ocas: jizda(stav, 'ocas', 0.45), prask: jizda(stav, 'ocas', 2.2), el: jizda(stav, 'el', 1.2), zar: jizda(stav, 'zar', 0.7), kp: jizda(stav, 'kp', 2.4), x: jizda(stav, 'x', 0.55), h: jizda(stav, 'h', 130), kpp: jizda(stav, 'kpp', 2.4), v: jizda(stav, 'v', 900), k: jizda(stav, 'k', 0.4) };
const LEGENDA = {
  zaves: 'Výšky jsou ve správném poměru, letadlo a stanice jsou zvětšené. Závěs bývá dlouhý tisíce kilometrů, tady je jen kousek.',
  vitr: 'Země je dvakrát zvětšená. Žluté tečky jsou částice ze Slunce, zelené elektrony, modré čáry magnetické pole.',
  oval: () => (stav.pol === 'jih' ? 'Pohled na jih v tutéž chvíli. U jižního pólu je v lednu den, a tak tam záři nikdo nevidí.' : 'Půlnoc 19. ledna 2026. Ovál je zjednodušený, okraj podle průměrů NOAA.'),
};
const POPIS = { dusik: `svítí dusík: modrá a${NB}fialová`, zelena: 'svítí kyslík: zelená', cervena: 'svítí kyslík: červená' };
const kresbaZaves = () => { const h = Math.round(stav.vyska), q = pasmo(h); dil('zav-h', h); napis('zav-hv', `${h}${NB}km`); napis('zav-p', q ? POPIS[q.id] : h < 80 ? 'tady záře nesvítí' : 'skoro nic, vzduchu je málo'); };
const kresbaVitr = () => { dil('vit-o', Math.round(stav.ocas * 100)); napis('vit-ov', stav.ocas < 0.3 ? 'povolený' : stav.ocas < 0.8 ? 'natažený' : 'napnutý'); };
const kresbaTrefa = () => { vybrano('tre-vyber', stav.plyn); napis('obr-trefa', trefa(stav.plyn, stav.x)); };
const kresbaCekani = () => { const h = Math.round(stav.h); dil('cek-h', h); napis('cek-hv', `${h}${NB}km`); napis('obr-cekani', cekani(h)); };
const kdeOkraj = (kp) => { const km = Math.round((daleko(kp) * 111.2) / 10) * 10; return `${cislo(km)}${NB}km`; };
const kresbaOval = () => { dil('ova-k', Math.round(stav.kp)); napis('ova-kv', Math.round(stav.kp)); vybrano('ova-vyber', stav.pol); napis('ova-d', kdeOkraj(Math.round(stav.kp))); };
const kresbaPraha = () => { const n = Math.round(stav.kpp); dil('pra-k', n); napis('pra-kv', n); napis('pra-d', kdeOkraj(n)); napis('obr-praha', praha(Math.round(stav.kpp * 10) / 10)); };
const kresbaCesta = () => { const v = Math.round(stav.v / 10) * 10; dil('ces-v', v); napis('ces-vv', `${cislo(v)}${NB}km/s`); napis('ces-d', doba(hodin(v))); napis('ces-m', `${Math.round(varovani(v))}${NB}min`); napis('obr-cesta', cesta(v, H.odkryto(), stav.k)); };
const pust = (...k) => k.forEach((q) => jizdy[q].stuj()), hraj = (dt, ...k) => k.map((q) => jizdy[q].snimek(dt)).some(Boolean);
const bezi = (dt) => { if (stav.toci) stav.cas += dt; };

const H = hodinaPlanety({
  nazev: 'záři', vytvorModel, stav, VRSTVY: [], MISTA: [], GLOB: {}, VRS: {}, LEGENDA, OTAZKY,
  OBRAZKY: { 'p-uran': PLANETY.uran, 'p-mars': PLANETY.mars, ...Object.fromEntries([['s', SKODY], ['t', TIPY], ['n', NEVIME]].flatMap(([a, o]) => Object.entries(o).map(([k, v]) => [`${a}-${k}`, v]))), 'obr-zapis': obrZapis() },
  obrazovky: {
    glob: {}, vrstvy: {}, srovnani: {},
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-otazka', otazka(n > 0)); } },
    zaves: {
      model: true, toci: 'zav-toci', stojici: 'Rozhýbat', prekresli: () => kresbaZaves(),
      krok(n) { stav.jen = [null, 'zelena', 'cervena', 'dusik', null][n]; if (!n) { stav.vyska = 60; pust('vyska'); } else jizdy.vyska.na([130, 280, 90, 10][n - 1]); },
      snimek(dt) { bezi(dt); const d = hraj(dt, 'vyska'); kresbaZaves(); return d; },
    },
    vitr: {
      model: true, toci: 'vit-toci', stojici: 'Rozhýbat', prekresli: () => kresbaVitr(),
      krok(n) { pust('ocas', 'prask', 'el', 'zar'); if (n < 2) { stav.ocas = 0; stav.el = stav.zar = 0; } if (n === 2) { jizdy.ocas.na(1); stav.el = stav.zar = 0; } if (n > 2) { jizdy.prask.na(0); jizdy.el.na(1); jizdy.zar.na(n > 3 ? 1 : 0); } },
      snimek(dt) { bezi(dt); const d = hraj(dt, 'ocas', 'prask', 'el', 'zar'); kresbaVitr(); return d; },
      viditelny: (p) => H.odkryto() >= +p.dataset.od && !(p.dataset.az && H.odkryto() > +p.dataset.az),
    },
    trefa: { krok(n) { if (!n) { stav.x = 0; pust('x'); } else jizdy.x.na(n); }, prekresli: () => kresbaTrefa(), snimek(dt) { const d = hraj(dt, 'x'); kresbaTrefa(); return d; } },
    cekani: { krok(n) { if (!n) { stav.h = 400; pust('h'); } else jizdy.h.na([280, 130, 90][n - 1]); }, prekresli: () => kresbaCekani(), snimek(dt) { const d = hraj(dt, 'h'); kresbaCekani(); return d; } },
    oval: {
      model: true, toci: 'ova-toci', stojici: 'Rozhýbat', prekresli: () => kresbaOval(), viditelny: (p) => !!H.model?.videt(p.dataset.kotva),
      krok(n) { stav.pol = n > 3 ? 'jih' : 'sever'; if (!n) { stav.kp = 2; pust('kp'); } else jizdy.kp.na([2, 6, 9, 6][n - 1]); },
      snimek(dt) { bezi(dt); const d = hraj(dt, 'kp'); kresbaOval(); return d; },
    },
    praha: { krok(n) { if (!n) { stav.kpp = 1; pust('kpp'); } else jizdy.kpp.na([4, 8, 9][n - 1]); }, prekresli: () => kresbaPraha(), snimek(dt) { const d = hraj(dt, 'kpp'); kresbaPraha(); return d; } },
    cesta: {
      krok(n) { pust('v', 'k'); if (n < 2) stav.k = 0; if (n < 4) stav.v = 1000; if (n > 1) { if (n !== 3) stav.k = 0; jizdy.k.na(1); } if (n === 4) jizdy.v.na(RYCHLE); },
      prekresli: () => kresbaCesta(), snimek(dt) { const d = hraj(dt, 'v', 'k'); kresbaCesta(); return d; },
    },
  },
});
H.posuvnik('zav-h', (x) => { stav.vyska = x; stav.jen = null; pust('vyska'); }); H.posuvnik('vit-o', (x) => { stav.ocas = x / 100; pust('ocas', 'prask'); }); H.posuvnik('cek-h', (x) => { stav.h = x; pust('h'); });
H.posuvnik('ova-k', (x) => { stav.kp = x; pust('kp'); }); H.posuvnik('pra-k', (x) => { stav.kpp = x; pust('kpp'); }); H.posuvnik('ces-v', (x) => { stav.v = x; pust('v'); });
H.klik('tre-vyber', (k) => { stav.plyn = k; if (H.odkryto()) { stav.x = 0; jizdy.x.na(H.odkryto()); } }); H.klik('ova-vyber', (k) => { stav.pol = k; });
H.spust();
