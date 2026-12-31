import { hodinaPlanety, $, NB, klid, napis, dil, jizda, vybrano } from '../../spolecne/kod/planeta-hodina.js';
import { cislo, podle, KONEC, ROK, hodin, minuta, teplota, AU } from './vypocet.js';
import { vytvorModel } from './model.js';
import { otazka, poradi, cesta, jupiter, graf, exo, snih, mesice, pravidla, NEVIME, radaZapis } from './schema.js';
import { OTAZKY } from './list.js';

const stav = { sk: 'vse', s: 0, vuz: 'auto', otevreno: 0, real: 0, vybrana: 'zeme', d: 150, pas: 0 };
const jizdy = { s: jizda(stav, 's', 1100), d: jizda(stav, 'd', 240), otevreno: jizda(stav, 'otevreno', 0.8), real: jizda(stav, 'real', 0.6), pas: jizda(stav, 'pas', 0.45) };
const LEGENDA = {
  srovnani: () => (stav.rychle ? 'Merkur se otočí za 59 dní, Venuše za 243 dní a pozpátku. Kdo je rychlý, splynul do pruhů.' : stav.sk === 'kamenne' ? 'Velikosti jsou ve správném poměru, vzdálenosti ne. Merkur a Venuše se točí pomalu, zrychli čas.' : stav.sk === 'vse' ? 'Velikosti planet jsou ve správném poměru, vzdálenosti mezi nimi ne.' : 'Přiblíženo. Planety ve skupině jsou velikostí ve správném poměru, vzdálenosti ne.'),
  rezy: () => (stav.real > 0.5 ? 'Teď jsou velikosti ve správném poměru.' : 'Planety jsou nakreslené stejně velké. Barvy ukazují látku, šrafovaná vrstva je nejistá.'),
  pas: () => (stav.pas > 0.5 ? 'Další planetky jsou tak daleko, že je na obraze nevidíš.' : 'Takhle to kreslí filmy. Kameny ani sonda nejsou ve správném poměru.'),
};
const cas = (h) => (h < 1 ? `${cislo(h * 60, h * 60 < 10 ? 1 : 0)}${NB}min` : h < 48 ? `${cislo(h, 1)}${NB}h` : h < ROK ? `${cislo(h / 24, 0)}${NB}dní` : `${cislo(h / ROK, h / ROK < 10 ? 1 : 0)}${NB}let`);
const kresbaCesta = () => { const m = minuta(stav.s); dil('ces-s', stav.s); napis('ces-sv', `${cislo(Math.round(stav.s))}${NB}mil. km`); napis('ces-t', stav.s ? cas(hodin(stav.s, stav.vuz)) : `0${NB}min`); napis('ces-m', m ? m.nazev : '–'); vybrano('ces-vyber', stav.vuz); napis('obr-cesta', cesta(stav.s, stav.vuz)); };
const kresbaGraf = () => { const p = podle[stav.vybrana]; vybrano('gra-vyber', p.id); napis('gra-p', `${cislo(p.prumer)}${NB}km`); napis('gra-h', `${cislo(p.hustota, 2)}${NB}g/cm³`); napis('obr-graf', graf(H.odkryto(), p.id)); };
const kresbaSnih = () => { dil('sni-d', stav.d); napis('sni-dv', `${Math.round(stav.d)}${NB}mil. km`); napis('sni-t', `${cislo(Math.round(teplota(stav.d / AU)))}${NB}°C`); napis('obr-snih', snih(stav.d, H.odkryto())); };
const poKrocich = (id, f) => ({ prekresli() { napis(`obr-${id}`, f(H.odkryto())); } });
const obrazovka = (co, vychozi, krok, kresba) => ({ krok(n) { if (!n) { stav[co] = vychozi; jizdy[co].stuj(); } krok(n); }, prekresli: () => kresba(), snimek(dt) { const d = jizdy[co].snimek(dt); kresba(); return d; } });

const H = hodinaPlanety({
  nazev: 'všechny planety', vytvorModel, stav, VRSTVY: [], MISTA: [], GLOB: {}, VRS: {}, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries(Object.entries(NEVIME).map(([k, v]) => [`n-${k}`, v])), 'obr-zapis': `${radaZapis()}<p class="pozn">Mapy planet: NASA a\u00a0USGS, upraveno</p>` },
  obrazovky: {
    glob: {}, vrstvy: {},
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-otazka', otazka(n > 0)); } },
    poradi: poKrocich('poradi', poradi),
    srovnani: {
      model: true, toci: 'sro-toci',
      krok(n) { stav.sk = ['vse', 'kamenne', 'plynni', 'ledovi'][n]; if (!n) stav.rychle = false; H.model?.vyber(stav.sk, klid.matches); },
      prekresli() { vybrano('sro-vyber', stav.sk); $('sro-rychle').textContent = stav.rychle ? 'Zpomalit čas' : `Zrychlit čas 250krát`; },
      snimek: (dt) => (H.model ? H.model.krokZaberu(dt, klid.matches) : false),
      viditelny: (p) => !H.model.leti() && p.dataset.sk.split(' ').includes(stav.sk),
    },
    cesta: obrazovka('s', 0, (n) => { if (n) { stav.vuz = ['auto', 'letadlo', 'svetlo'][n - 1]; stav.s = 0; jizdy.s.na(KONEC); } else stav.vuz = 'auto'; }, () => kresbaCesta()),
    jupiter: poKrocich('jupiter', jupiter),
    rezy: {
      model: true, krok(n) { jizdy.otevreno.na(Math.min(n, 3)); if (!n) { stav.otevreno = 0; jizdy.otevreno.stuj(); } if (n < 4) { stav.real = 0; jizdy.real.stuj(); } else jizdy.real.na(1); },
      prekresli() { $('rez-velikost').textContent = stav.real > 0.5 ? 'Stejně velké' : 'Skutečné velikosti'; },
      snimek(dt) { const p = stav.real > 0.5, a = jizdy.otevreno.snimek(dt), b = jizdy.real.snimek(dt); if (p !== stav.real > 0.5) H.prekresli(); return a || b; },
      viditelny: (p) => (p.dataset.vzdy ? true : stav.real < 0.02 && stav.otevreno >= +p.dataset.n),
    },
    graf: { prekresli: () => kresbaGraf() },
    snih: obrazovka('d', 150, (n) => { if (n) jizdy.d.na([60, 405, 600][n - 1]); }, () => kresbaSnih()),
    pas: {
      model: true, toci: 'pas-toci', stojici: 'Pustit', krok(n) { if (!n) { stav.pas = 0; jizdy.pas.stuj(); } else jizdy.pas.na(1); },
      prekresli() { vybrano('pas-vyber', stav.pas > 0.5 ? 'opravdu' : 'film'); }, snimek(dt) { const p = stav.pas > 0.5, d = jizdy.pas.snimek(dt); if (p !== stav.pas > 0.5) H.prekresli(); return d; },
      viditelny: (p) => (p.dataset.kotva === 'planetka' ? stav.pas > 0.95 : true),
    },
    mesice: poKrocich('mesice', mesice), pravidla: poKrocich('pravidla', pravidla), exo: poKrocich('exo', exo),
  },
});
H.posuvnik('ces-s', (x) => { stav.s = x; jizdy.s.stuj(); }); H.klik('ces-vyber', (k) => { stav.vuz = k; });
H.posuvnik('sni-d', (x) => { stav.d = x; jizdy.d.stuj(); }); H.klik('gra-vyber', (k) => { stav.vybrana = k; });
H.klik('sro-vyber', (k) => { stav.sk = k; H.model?.vyber(k, klid.matches); });
$('rez-velikost').addEventListener('click', () => { jizdy.real.na(stav.real > 0.5 ? 0 : 1); if (stav.otevreno < 3) jizdy.otevreno.na(3); H.prekresli(); });
H.klik('pas-vyber', (k) => { jizdy.pas.na(k === 'film' ? 0 : 1); });
H.spust();
