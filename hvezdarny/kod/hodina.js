import { hodinaPlanety, $, NB, klid, napis, dil, vybrano, jizda } from '../../spolecne/kod/planeta-hodina.js';
import { cislo } from '../../spolecne/kod/cisla.js';
import { TADY, kdeHvezda, vidiVen, cas, strana, PRUMERY } from './vypocet.js';
import { vytvorModel } from './model.js';
import { otazka, dalekohled, prumerSlovy, svetlo, proc, hory, mihotani, tma, cesko, PLANET, radio, praha, ZAJIMAVE, NEVIME, obrZapis } from './schema.js';
import { OTAZKY } from './list.js';

const stav = { cas: -4, kopAz: 200, otevr: 0, pruhl: 0, sleduj: false, skrz: false, druh: 'cocka', prumer: 0, kdo: 'vse', blizko: 0, vyska: 500, cil: 500, t: 0, neklid: 60, kde: 2, mesto: 'ondrejov', sirka: TADY, obloha: 80 };
const jizdy = { cas: jizda(stav, 'cas', 0.55), kopAz: jizda(stav, 'kopAz', 45), otevr: jizda(stav, 'otevr', 0.6), pruhl: jizda(stav, 'pruhl', 1.6), blizko: jizda(stav, 'blizko', 0.7), vyska: jizda(stav, 'vyska', 1400), sirka: jizda(stav, 'sirka', 22) };
const LEGENDA = {
  kopule: 'Kopule, dalekohled i\u00a0člověk jsou zjednodušené, hvězda je ve skutečnosti nesmírně daleko.',
  velke: 'Zrcadla i\u00a0lidé jsou ve stejném měřítku. Stojany v\u00a0modelu chybí.',
  planetarium: 'Polohy hvězd jsou skutečné. Bližší polovina kopule je vynechaná a\u00a0svítí jen pár paprsků.',
};
const pust = (...k) => k.forEach((q) => jizdy[q].stuj()), hraj = (dt, ...k) => k.map((q) => jizdy[q].snimek(dt)).some(Boolean), kam = (q, x) => jizdy[q].na(x), kHvezde = () => kdeHvezda(stav.cas).azimut;

const kresbaHve = () => { const h = kdeHvezda(stav.cas); dil('hve-c', Math.round(stav.cas * 4)); napis('hve-cv', cas(stav.cas)); $('hve-sleduj').textContent = stav.sleduj ? 'Zastavit kopuli' : 'Pustit kopuli'; vybrano2('hve-skrz', stav.skrz); $('misto-hvezdarna').dataset.vidi = stav.otevr > 0.97 && vidiVen(stav.cas, stav.kopAz) ? 'ano' : 'ne'; $('misto-hvezdarna').dataset.strana = strana(h.azimut); };
const vybrano2 = (id, ano) => $(id).setAttribute('aria-pressed', ano);
const kresbaDal = () => { const n = H.odkryto(), k = stav.druh === 'cocka' ? Math.max(1, Math.min(2, n)) : Math.max(3, n); vybrano('dal-druh', stav.druh); napis('obr-dalekohledy', dalekohled(stav.druh, k)); };
const kresbaSve = () => { dil('sve-d', stav.prumer); napis('sve-dv', prumerSlovy(PRUMERY[stav.prumer])); napis('obr-svetlo', svetlo(stav.prumer)); };
const kresbaVel = () => vybrano('vel-kdo', stav.oko);
const kresbaHor = () => { const v = Math.round(stav.vyska / 5) * 5; dil('hor-v', Math.round(v / 100) * 100); napis('hor-vv', `${cislo(v)}${NB}m`); napis('obr-hory', hory(v)); };
const kresbaChv = () => { const n = H.odkryto(); dil('chv-s', stav.neklid); napis('chv-sv', stav.neklid < 15 ? 'klid' : stav.neklid < 50 ? 'mírný' : stav.neklid < 80 ? 'silný' : 'bouřlivý'); $('chv-posuv').style.visibility = n >= 2 ? 'visible' : 'hidden'; napis('obr-chveni', mihotani(stav.t, stav.neklid / 100, n)); };
const kresbaTma = () => { vybrano('tma-kde', String(stav.kde)); napis('obr-tma', tma(stav.kde, H.odkryto())); };
const kresbaCes = () => { vybrano('ces-kde', stav.mesto); napis('obr-cesko', cesko(stav.mesto)); };
const sirkaSlovy = (s) => (s < 1 ? 'na rovníku' : s > 89 ? 'na severním pólu' : `${cislo(Math.round(s))}${NB}stupňů${Math.abs(s - TADY) < 1 ? ', Česko' : ''}`);
const kresbaPla = () => { dil('pla-s', Math.round(stav.sirka)); napis('pla-sv', sirkaSlovy(stav.sirka)); };
const kNi = (k) => { stav.oko = k; if (k === 'vse') return kam('blizko', 0); if (stav.kdo !== k) { stav.kdo = k; jizdy.blizko.stuj(); stav.blizko = 0; } return kam('blizko', 1); };

const H = hodinaPlanety({
  nazev: 'model', vytvorModel, stav, VRSTVY: [], MISTA: [], GLOB: {}, VRS: {}, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries([['z', ZAJIMAVE], ['n', NEVIME], ['p', PLANET]].flatMap(([a, o]) => Object.entries(o).map(([k, v]) => [`${a}-${k}`, v]))), 'obr-zapis': obrZapis() },
  obrazovky: {
    glob: {}, vrstvy: {}, srovnani: {},
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-otazka', otazka(n > 0)); } },
    hvezdarna: {
      model: true, pohled: () => 'kopule',
      krok(n) { pust('cas', 'kopAz', 'otevr'); stav.sleduj = n >= 4; if (n < 3) stav.cas = -4; if (n < 1) stav.otevr = 0; if (n < 2) stav.kopAz = 200; kam('otevr', n >= 1 ? 1 : 0); if (n >= 2) kam('kopAz', kdeHvezda(-4).azimut); if (n === 3) { stav.kopAz = kdeHvezda(-4).azimut; stav.cas = -4; kam('cas', -2); } if (n >= 4) { stav.cas = -2; kam('kopAz', kdeHvezda(-2).azimut); kam('cas', 1); } },
      prekresli() { kam('pruhl', stav.skrz ? 1 : 0); kresbaHve(); },
      viditelny: (p) => ({ 'k-sterbina': H.odkryto() === 1 && stav.otevr > 0.95, 'k-osa': stav.skrz && stav.pruhl > 0.9 })[p.dataset.kotva] ?? true,
      snimek(dt) { const a = hraj(dt, 'otevr', 'pruhl'); let b; if (stav.sleduj) { b = hraj(dt, 'kopAz'); if (!b) { b = hraj(dt, 'cas'); stav.kopAz = kHvezde(); jizdy.kopAz.stuj(); } } else b = hraj(dt, 'kopAz', 'cas'); kresbaHve(); return a || b; },
    },
    dalekohledy: { krok(n) { stav.druh = n >= 3 ? 'zrcadlo' : 'cocka'; }, prekresli: () => kresbaDal() },
    svetlo: { krok(n) { stav.prumer = [0, 0, 1, 5, 7][n]; }, prekresli: () => kresbaSve() },
    proc: { prekresli: () => napis('obr-proc', proc(H.odkryto())) },
    velke: { model: true, krok(n) { kNi(['vse', 'ondrejov', 'vlt', 'keck', 'elt'][n]); }, prekresli: () => kresbaVel(), viditelny: (p) => stav.blizko < 0.05 || (p.dataset.kotva === `z-${stav.kdo}` && stav.blizko > 0.95), snimek(dt) { const d = hraj(dt, 'blizko'); kresbaVel(); return d; } },
    hory: { krok(n) { if (n < 2) { pust('vyska'); stav.vyska = 500; } else kam('vyska', [0, 0, 1070, 2635, 4200][n]); }, prekresli: () => kresbaHor(), snimek(dt) { const d = hraj(dt, 'vyska'); kresbaHor(); return d; } },
    chveni: { krok() { stav.neklid = 60; }, prekresli: () => kresbaChv(), snimek(dt) { const jede = H.odkryto() >= 2 && stav.neklid > 0 && !klid.matches; if (jede) { stav.t += dt; kresbaChv(); } return jede; } },
    tma: { krok(n) { stav.kde = [2, 2, 1, 0, 2][n]; }, prekresli: () => kresbaTma() },
    cesko: { krok(n) { stav.mesto = ['', 'ondrejov', 'praha', 'klet', 'brno'][n]; }, prekresli: () => kresbaCes() },
    planetarium: { model: true, toci: 'pla-toci', stojici: 'Otáčet oblohu', krok(n) { stav.toci = n === 2 && !klid.matches; if (n < 2) { pust('sirka'); stav.sirka = TADY; stav.obloha = 80; } else kam('sirka', [0, 0, TADY, 0, 90][n]); }, prekresli: () => kresbaPla(), viditelny: (p) => ({ 'p-stroj': H.odkryto() === 1, 'p-sever': stav.sirka > 14 && stav.sirka < 80 })[p.dataset.kotva] ?? true, snimek(dt) { const d = hraj(dt, 'sirka'); if (stav.toci && H.model) stav.obloha = (stav.obloha + dt * 6) % 360; kresbaPla(); return d; } },
    radio: { prekresli: () => napis('obr-radio', radio(H.odkryto())) },
    praha: { prekresli: () => napis('obr-praha', praha(H.odkryto())) },
  },
});
H.posuvnik('hve-c', (x) => { stav.cas = x / 4; pust('cas'); if (stav.sleduj) { pust('kopAz'); stav.kopAz = kHvezde(); } }); H.posuvnik('sve-d', (x) => { stav.prumer = x; }); H.posuvnik('hor-v', (x) => { stav.vyska = x; pust('vyska'); }); H.posuvnik('chv-s', (x) => { stav.neklid = x; }); H.posuvnik('pla-s', (x) => { stav.sirka = x; pust('sirka'); });
H.klik('hve-sleduj', () => { stav.sleduj = !stav.sleduj; pust('kopAz'); if (stav.sleduj) kam('kopAz', kHvezde()); }); H.klik('hve-skrz', () => { stav.skrz = !stav.skrz; });
H.klik('dal-druh', (k) => { if (k) stav.druh = k; }); H.klik('vel-kdo', (k) => { if (k) kNi(k); }); H.klik('tma-kde', (k) => { if (k) stav.kde = Number(k); }); H.klik('ces-kde', (k) => { if (k) stav.mesto = k; }); H.klik('pla-domu', () => kam('sirka', TADY));
H.spust();
