import { hodinaPlanety, $, NB, klid, napis, dil, jizda } from '../../spolecne/kod/planeta-hodina.js';
import { cislo, DRAHA, CEFEIDA } from './vypocet.js';
import { vytvorModel } from './model.js';
import { otazka, svetlo, zaJakDlouho, popisDoby, ZASTAVKY, cefeida, sousede, SIRE, temna, noveUhly, pootoc, pole, ZOOM, ZAJIMAVE, NEVIME, obrZapis } from './schema.js';
import { OTAZKY } from './list.js';

const L = (o) => o.map(Math.log), LS = L(SIRE), LZ = L(ZOOM), KOLO = DRAHA.obeh, Z = Object.fromEntries(ZASTAVKY.map((z) => [z.id, z.s]));
const stav = { cas: 0, kde: false, halo: false, let: 0, t: 0, auto: false, sv: 0, d: 100000, bl: CEFEIDA.perioda * 0.25, jdou: !klid.matches, ls: LS[0], sr: 0, k: 0, lz: LZ[0] };
const jizdy = { let: jizda(stav, 'let', 0.22), t: jizda(stav, 't', 32), sv: jizda(stav, 'sv', 0.2), d: jizda(stav, 'd', 700000), ls: jizda(stav, 'ls', 0.9), sr: jizda(stav, 'sr', 0.09), k: jizda(stav, 'k', 0.35), lz: jizda(stav, 'lz', 1.5) };
let uhly = noveUhly();
const LEGENDA = {
  shora: 'Model skládá asi 60 tisíc teček, skutečných hvězd je mnohem víc. Barvy jsou zesílené, tvar ramen je přibližný.',
  zboku: 'Šířka a tloušťka jsou ve správném poměru. Jasy a barvy jsou zesílené.',
  pruh: 'Stejný model jako předtím, jen se díváme z jiného místa.',
  obeh: 'Čas je hodně zrychlený. Ramena se točí jako celek, hvězdy každá po svém.',
  srazka: 'Spočítáno z gravitace, je to ale jen jedna možnost. Začátek je zkrácený.',
};
const pct = (x) => Math.round(x * 100);
const kresbaPruh = () => { dil('pru-l', pct(stav.let)); napis('pru-lv', stav.let < 0.03 ? 'nad Galaxií' : stav.let > 0.97 ? 'ze Země' : 'letíme'); const n = H.odkryto(); $('pru-foto').style.visibility = n >= 4 ? 'visible' : 'hidden'; };
const kresbaSvetlo = () => { dil('sve-s', Math.round(stav.sv * 500)); napis('sve-sv', popisDoby(zaJakDlouho(stav.sv))); napis('obr-svetlo', svetlo(stav.sv)); };
const kresbaObeh = () => { dil('obe-t', Math.round(stav.t)); napis('obe-tv', stav.t < 0.5 ? 'teď' : `za ${cislo(stav.t, 0)}${NB}mil.${NB}let`); };
const kresbaHub = () => { const d = Math.round(stav.d / 50000) * 50000; dil('hub-d', d / 50000); napis('hub-dv', d < 1e6 ? `${cislo(d)}` : `${cislo(d / 1e6, 2)}${NB}milionu`); $('hub-posuv').style.visibility = H.odkryto() >= 3 ? 'visible' : 'hidden'; $('hub-toci').textContent = stav.jdou ? 'Zastavit' : 'Spustit'; napis('obr-hubble', cefeida(d, stav.bl, H.odkryto())); };
const kresbaSou = () => { const w = Math.exp(stav.ls); dil('sou-w', pct((stav.ls - LS[0]) / (LS[1] - LS[0]))); napis('sou-wv', w < 1e6 ? `${cislo(Math.round(w / 10000) * 10)}${NB}tisíc` : `${cislo(w / 1e6, 1)}${NB}milionu`); napis('obr-sousede', sousede(w, H.odkryto())); };
const kresbaSra = () => { dil('sra-s', pct(stav.sr)); napis('sra-sv', stav.sr < 0.2 ? `letí k${NB}sobě` : stav.sr < 0.33 ? 'první průlet' : stav.sr < 0.5 ? 'vrací se' : stav.sr < 0.8 ? 'spojují se' : 'jedna galaxie'); };
const kresbaTem = () => { const k = Math.round(stav.k * 50) / 50; dil('tem-k', Math.round(k * 50)); napis('tem-kv', k ? `${pct(k)}${NB}%` : 'žádná'); $('tem-toci').textContent = stav.jdou ? 'Zastavit' : 'Spustit'; napis('obr-temna', temna(uhly, k, H.odkryto())); };
const kresbaPole = () => { const w = Math.exp(stav.lz); dil('pol-z', pct((LZ[0] - stav.lz) / (LZ[0] - LZ[1]))); napis('pol-zv', `${cislo(Number((ZOOM[0] / w).toPrecision(2)))}×`); napis('obr-pole', pole(w, H.odkryto())); };

// popisek Slunce míří ven z Galaxie a popisek druhé hvězdy dovnitř, aby se nikdy nepotkaly
const stranou = (p) => { const [x, y] = H.model.bod(p.dataset.kotva), [a, b] = H.model.bod('s-stred'), r = Math.hypot(x - a, y - b) || 1, k = p.dataset.kotva === 'o-hvezda' ? -1 : 1; p.dataset.dx = (k * 8 * (x - a)) / r; p.dataset.dy = (k * 5 * (y - b)) / r; };
const pust = (...k) => k.forEach((q) => jizdy[q].stuj()), hraj = (dt, ...k) => k.map((q) => jizdy[q].snimek(dt)).some(Boolean);
const kam = (q, x) => jizdy[q].na(x);

const H = hodinaPlanety({
  nazev: 'model', vytvorModel, stav, VRSTVY: [], MISTA: [], GLOB: {}, VRS: {}, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries([['z', ZAJIMAVE], ['n', NEVIME]].flatMap(([a, o]) => Object.entries(o).map(([k, v]) => [`${a}-${k}`, v]))), 'obr-zapis': obrZapis() },
  obrazovky: {
    glob: {}, vrstvy: {}, srovnani: {},
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-otazka', otazka(n > 0)); } },
    shora: { model: true, krok(n) { stav.kde = n >= 3; }, viditelny: (p) => H.odkryto() >= ({ 's-slunce': 3 }[p.dataset.kotva] || 2) },
    zboku: { model: true, krok(n) { stav.halo = n >= 3; stav.kde = n >= 4; }, viditelny: (p) => H.odkryto() >= { 'b-disk': 1, 'b-vydut': 2, 'b-kupa': 3, 's-slunce': 4 }[p.dataset.kotva] },
    pruh: { model: true, krok(n) { pust('let'); if (n < 2) stav.let = 0; else kam('let', 1); }, prekresli: () => kresbaPruh(), viditelny: () => stav.let < 0.05, snimek(dt) { const d = hraj(dt, 'let'); kresbaPruh(); return d; } },
    svetlo: { krok(n) { pust('sv'); if (!n) stav.sv = 0; else kam('sv', [Z.zeme, Z.slunce, Z.voyager, 1][n - 1]); }, prekresli: () => kresbaSvetlo(), snimek(dt) { const d = hraj(dt, 'sv'); kresbaSvetlo(); return d; } },
    obeh: {
      model: true, toci: 'obe-toci', stojici: 'Roztočit', prekresli: () => kresbaObeh(), viditelny: (p) => { if (H.model) stranou(p); return p.dataset.kotva !== 'o-hvezda' || stav.auto; },
      krok(n) { pust('t'); stav.auto = n >= 4; if (n < 2) stav.t = 0; if (n === 2) kam('t', KOLO); },
      snimek(dt) { const d = hraj(dt, 't'); if (stav.toci && !d) { stav.t += dt * 12; if (stav.t > 2 * KOLO) stav.t -= 2 * KOLO; } kresbaObeh(); return d; },
    },
    hubble: { krok(n) { pust('d'); if (n < 4) stav.d = 100000; if (n === 4) kam('d', CEFEIDA.dalka); }, prekresli: () => kresbaHub(), snimek(dt) { const d = hraj(dt, 'd'); if (stav.jdou) stav.bl = (stav.bl + dt * 9) % (3 * CEFEIDA.perioda * 40); kresbaHub(); return d || stav.jdou; } },
    sousede: { krok(n) { pust('ls'); if (!n) stav.ls = LS[0]; else kam('ls', [Math.log(560000), Math.log(560000), LS[1], LS[1]][n - 1]); }, prekresli: () => kresbaSou(), snimek(dt) { const d = hraj(dt, 'ls'); kresbaSou(); return d; } },
    srazka: { model: true, krok(n) { pust('sr'); if (n < 2) stav.sr = 0; else kam('sr', n === 2 ? 0.42 : 1); }, prekresli: () => kresbaSra(), viditelny: () => stav.sr < 0.18, snimek(dt) { const d = hraj(dt, 'sr'); kresbaSra(); return d; } },
    temna: { krok(n) { pust('k'); if (n < 3) stav.k = 0; else kam('k', 1); }, prekresli: () => kresbaTem(), snimek(dt) { const d = hraj(dt, 'k'); if (stav.jdou) pootoc(uhly, dt, stav.k); kresbaTem(); return d || stav.jdou; } },
    pole: { krok(n) { pust('lz'); if (n < 2) stav.lz = LZ[0]; else kam('lz', n === 2 ? Math.log(40) : LZ[1]); }, prekresli: () => kresbaPole(), snimek(dt) { const d = hraj(dt, 'lz'); kresbaPole(); return d; } },
  },
});
H.posuvnik('pru-l', (x) => { stav.let = x / 100; pust('let'); }); H.posuvnik('sve-s', (x) => { stav.sv = x / 500; pust('sv'); }); H.posuvnik('obe-t', (x) => { stav.t = x; pust('t'); }); H.posuvnik('hub-d', (x) => { stav.d = x * 50000; pust('d'); });
H.posuvnik('sou-w', (x) => { stav.ls = LS[0] + ((LS[1] - LS[0]) * x) / 100; pust('ls'); }); H.posuvnik('sra-s', (x) => { stav.sr = x / 100; pust('sr'); }); H.posuvnik('tem-k', (x) => { stav.k = x / 50; pust('k'); }); H.posuvnik('pol-z', (x) => { stav.lz = LZ[0] - ((LZ[0] - LZ[1]) * x) / 100; pust('lz'); });
H.klik('hub-beh', () => { stav.jdou = !stav.jdou; }); H.klik('tem-beh', () => { stav.jdou = !stav.jdou; });
H.spust();
