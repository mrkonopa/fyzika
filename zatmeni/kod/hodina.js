import { hodinaPlanety, $, NB, napis, dil, jizda, vybrano } from '../../spolecne/kod/planeta-hodina.js';
import { cislo, pohled, MISTA, OD, hodiny, silvestr, stavMesice, NOVY, HRANICE, mimo } from './vypocet.js';
import { vytvorModel } from './model.js';
import { otazka, obloha, proc, prstenec, ruda, kdy, HISTORIE, NEVIME, obrZapis } from './schema.js';
import { OTAZKY } from './list.js';

const NEJ = { praha: 20.197, londyn: 20.222, burgos: 20.488, island: 19.81 }; // kdy je kde zatmění největší
const stav = { uhel: 40, t: OD, misto2: 'praha', ts: 19.25, cm: 60, km: 384400, tm: 16, kruh: 0, nov: 0, narozen: 2012 };
const jizdy = { uhel: jizda(stav, 'uhel', 60), t: jizda(stav, 't', 0.13), ts: jizda(stav, 'ts', 0.2), cm: jizda(stav, 'cm', 28), km: jizda(stav, 'km', 16000), tm: jizda(stav, 'tm', 0.35), kruh: jizda(stav, 'kruh', 1), nov: jizda(stav, 'nov', 1.6) };
const faze = (u) => { const x = ((u % 360) + 360) % 360, k = Math.min(x, 360 - x); return k < 9 ? 'nov' : k > 171 ? 'úplněk' : Math.abs(x - 90) < 9 ? 'první čtvrť' : Math.abs(x - 270) < 9 ? 'poslední čtvrť' : x < 180 ? 'dorůstá' : 'couvá'; };
const LEGENDA = {
  rada: 'Velikosti ani vzdálenosti nejsou ve správném poměru.',
  stin: 'Čím tmavší místo, tím víc Slunce tam chybí. Po žluté čáře běžel střed stínu.',
  silvestr: 'Velikost Měsíce a stínu je ve správném poměru, barvy jsou jen přibližné.',
  sklon: 'Náklon dráhy je zvětšený. O kolik stín mine Zemi, je ve správném poměru k Zemi.',
};
const kresbaRada = () => { dil('rad-u', Math.round(stav.uhel)); napis('rad-uv', faze(stav.uhel)); };
const kresbaStin = () => { const q = pohled(MISTA.praha, stav.t); dil('sti-t', stav.t); napis('sti-tv', hodiny(stav.t)); napis('sti-p', q.vyska < -0.83 ? 'Slunce zapadlo' : `${Math.round(q.cast * 100)}${NB}%`); };
const kresbaMesto = () => { const q = pohled(MISTA[stav.misto2], stav.ts); vybrano('mes-vyber', stav.misto2); dil('mes-t', stav.ts); napis('mes-tv', hodiny(stav.ts)); napis('mes-p', q.vyska < -0.83 ? 'zapadlo' : `${Math.floor(q.cast * 100 + 1e-9)}${NB}%`); napis('obr-mesto', obloha(stav.misto2, stav.ts)); };
const kresbaProc = () => { dil('pro-d', Math.round(stav.cm)); napis('pro-dv', `${Math.round(stav.cm)}${NB}cm`); napis('obr-proc', proc(stav.cm, H.odkryto())); };
const kresbaPrsten = () => { dil('prs-d', stav.km); napis('prs-dv', `${cislo(Math.round(stav.km / 100) * 100)}${NB}km`); napis('prs-j', stav.km < HRANICE ? 'úplné' : 'prstencové'); napis('obr-prstenec', prstenec(stav.km)); };
const kresbaSilvestr = () => { dil('sil-t', stav.tm); napis('sil-tv', hodiny(stav.tm)); napis('sil-s', stavMesice(stav.tm)); };
const kresbaSklon = () => { const i = Math.round(stav.nov), n = NOVY[i]; dil('skl-n', i); napis('skl-nv', n.den); napis('skl-j', n.trefil ? 'trefí Zemi' : Math.abs(n.g) < 2 ? 'těsně vedle' : n.g > 0 ? 'mine severně' : 'mine jižně'); };
const kresbaKdy = () => { dil('kdy-r', stav.narozen); napis('kdy-rv', stav.narozen); napis('obr-kdy', kdy(H.odkryto(), stav.narozen)); };
const poKrocich = (id, f) => ({ prekresli() { napis(`obr-${id}`, f(H.odkryto())); } });
// obrazovka s posuvníkem: krok 0 vrátí výchozí hodnotu, další kroky k něčemu dojedou
const obrazovka = (co, vychozi, cile, kresba, dal = {}) => ({ krok(n) { if (!n) { stav[co] = vychozi; jizdy[co].stuj(); } else if (cile[n - 1] !== undefined) jizdy[co].na(cile[n - 1]); }, prekresli: () => kresba(), snimek(dt) { const d = jizdy[co].snimek(dt); kresba(); return d; }, ...dal });
const mesto = (k) => { stav.misto2 = k; if (H.odkryto()) jizdy.ts.na(NEJ[k]); };

const H = hodinaPlanety({
  nazev: 'zatmění', vytvorModel, stav, VRSTVY: [], MISTA: [], GLOB: {}, VRS: {}, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries(Object.entries(HISTORIE).map(([k, v]) => [`h-${k}`, v])), ...Object.fromEntries(Object.entries(NEVIME).map(([k, v]) => [`n-${k}`, v])), 'obr-zapis': obrZapis() },
  obrazovky: {
    glob: {}, vrstvy: {}, srovnani: {},
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-otazka', otazka(n > 0)); } },
    rada: obrazovka('uhel', 40, [0, 180], kresbaRada, { model: true }),
    stin: obrazovka('t', OD, [NEJ.island, NEJ.praha, NEJ.burgos], kresbaStin, { model: true, viditelny: (p) => !!H.model?.videt(p.dataset.kotva) }),
    mesto: { krok(n) { if (!n) { stav.misto2 = 'praha'; stav.ts = 19.25; jizdy.ts.stuj(); } else { stav.misto2 = ['praha', 'londyn', 'burgos'][n - 1]; jizdy.ts.na(NEJ[stav.misto2]); } }, prekresli: () => kresbaMesto(), snimek(dt) { const d = jizdy.ts.snimek(dt); kresbaMesto(); return d; } },
    proc: obrazovka('cm', 60, [110, 60, 107], () => kresbaProc()),
    prstenec: obrazovka('km', 384400, [360000, 405000, 384400], () => kresbaPrsten()),
    silvestr: { ...obrazovka('tm', 16, [16.8, 17.87], () => kresbaSilvestr(), { model: true }), krok(n) { if (!n) { stav.tm = 16; stav.kruh = 0; jizdy.tm.stuj(); jizdy.kruh.stuj(); } else { if (n < 3) jizdy.tm.na([16.8, 17.87][n - 1]); jizdy.kruh.na(n > 2 ? 1 : 0); if (n > 2) jizdy.tm.na(16.6); } }, snimek(dt) { const a = jizdy.tm.snimek(dt), b = jizdy.kruh.snimek(dt); kresbaSilvestr(); return a || b; } },
    ruda: poKrocich('ruda', ruda),
    sklon: obrazovka('nov', 0, [1, 5, 7], () => kresbaSklon(), { model: true, viditelny: (p) => +p.dataset.strana === (mimo(stav.nov) < 0 ? -1 : 1) }),
    kdy: { prekresli: () => kresbaKdy() },
  },
});
H.posuvnik('rad-u', (x) => { stav.uhel = x; jizdy.uhel.stuj(); }); H.posuvnik('sti-t', (x) => { stav.t = x; jizdy.t.stuj(); }); H.posuvnik('mes-t', (x) => { stav.ts = x; jizdy.ts.stuj(); }); H.posuvnik('pro-d', (x) => { stav.cm = x; jizdy.cm.stuj(); });
H.posuvnik('prs-d', (x) => { stav.km = x; jizdy.km.stuj(); }); H.posuvnik('sil-t', (x) => { stav.tm = x; jizdy.tm.stuj(); }); H.posuvnik('skl-n', (x) => { jizdy.nov.na(x); }); H.posuvnik('kdy-r', (x) => { stav.narozen = x; });
H.klik('rad-vyber', (k) => { jizdy.uhel.na(k === 'mesic' ? 180 : stav.uhel > 180 ? 360 : 0); }); H.klik('mes-vyber', mesto);
H.spust();
