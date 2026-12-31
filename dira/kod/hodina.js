import { hodinaPlanety, $, NB, klid, napis, dil, jizda, vybrano } from '../../spolecne/kod/planeta-hodina.js';
import { cislo, polomer, stlacene, rychlost, tempo, cvrkot } from './vypocet.js';
import { vytvorModel, ZACATEK, KONEC, SPLYNE } from './model.js';
import { otazka, stlaceni, popisDelky, kudy, velikosti, sit, rozmaz, NEJDAL, cas, spageta, VZNIK, ZAJIMAVE, NEVIME, obrZapis } from './schema.js';
import { OTAZKY } from './list.js';

export const DIRY = [8.9, 62, 4.3e6, 6.5e9]; // Gaia BH27, zbytek po srážce GW150914, Sagittarius A*, M87*
const LM = DIRY.map(Math.log10), OD = LM[0], DO = LM[3], SPADY = { mala: 10, velka: 4.3e6 };
const stav = { cas: 0, ohyb: 1, uni: 'zeme', st: 0, b: 6, vse: false, zmena: 0, let: 0.12, lm: OD, rok: 1995, dira: false, km: 500, sc: 0, hA: 0, hB: 0, jdou: !klid.matches, spa: 'mala', pad: 0, zbyva: ZACATEK };
const jizdy = { ohyb: jizda(stav, 'ohyb', 0.35), st: jizda(stav, 'st', 0.4), b: jizda(stav, 'b', 2.2), zmena: jizda(stav, 'zmena', 0.45), lm: jizda(stav, 'lm', 2.6), km: jizda(stav, 'km', 4200), sc: jizda(stav, 'sc', 0.4), pad: jizda(stav, 'pad', 0.35) };
const LEGENDA = {
  vzhled: 'Ohyb světla je spočítaný podle Einsteinovy teorie. Barvy plynu jsou jen pro představu.',
  vysavac: 'Velikosti ani vzdálenosti nejsou ve správném poměru. Černá díra by měřila jen 6 km, tady je hodně zvětšená.',
  stred: 'Dráhy a časy jsou podle měření, hvězdy a díra jsou hodně zvětšené. Barvy jsou jen pro rozlišení.',
  vlny: 'Vlny jsou zhuštěné a čas asi 30× zpomalený. Zvuk hraje ve skutečném tempu, třikrát za sebou.',
};
const kresbaVzhled = () => { const o = Math.round(stav.ohyb * 100); dil('vzh-o', o); napis('vzh-ov', o === 100 ? 'jako ve skutečnosti' : o ? `${o}${NB}%` : 'vypnutý'); };
const kresbaUnik = () => { const r = stlacene(stav.uni, stav.st); dil('uni-s', Math.round(stav.st * 100)); vybrano('uni-co', stav.uni); napis('uni-sv', popisDelky(2 * r)); napis('obr-unik', stlaceni(stav.uni, r, stav.st)); };
const kresbaPaprsky = () => { const b = Math.round(stav.b * 10) / 10; dil('pap-b', Math.round(b * 10)); napis('pap-bv', `${cislo(b, 1)}${NB}poloměru`); napis('obr-paprsky', kudy(b, stav.vse)); };
const kresbaVys = () => { dil('vys-z', Math.round(stav.zmena * 100)); const h = stav.zmena > 0.97; napis('vys-zv', h ? 'černá díra' : stav.zmena < 0.03 ? 'Slunce' : 'výměna'); napis('vys-st', h ? `černá${NB}díra` : 'Slunce'); napis('vys-s', h ? 'žádné' : 'svítí'); };
const kolikSlunci = (m) => (m >= 1e9 ? `${cislo(m / 1e9, 1)}${NB}mld.${NB}Sluncí` : m >= 1e6 ? `${cislo(m / 1e6, 1)}${NB}mil.${NB}Sluncí` : `${cislo(m < 10 ? Math.round(m * 10) / 10 : Number(m.toPrecision(2)), m < 10 ? 1 : 0)}${NB}${m < 10 ? 'Slunce' : 'Sluncí'}`);
const kresbaVel = () => { const m = 10 ** stav.lm; dil('vel-m', Math.round(((stav.lm - OD) / (DO - OD)) * 100)); napis('vel-mv', kolikSlunci(m)); napis('vel-d', popisDelky(2 * polomer(m))); napis('obr-velikosti', velikosti(m)); };
const kresbaStred = () => { dil('str-r', Math.round(stav.rok * 10) / 10); napis('str-rv', String(Math.floor(stav.rok))); napis('str-v', `${cislo(Math.round(rychlost('s2', stav.rok) / 1e5) * 100)}${NB}km/s`); };
const kresbaFotka = () => {
  const km = Math.round(stav.km / 100) * 100; dil('fot-d', km); napis('fot-dv', `${cislo(km)}${NB}km`); napis('obr-sit', sit(km));
  const o = $('fot-img'), s = Math.min(0.4, rozmaz(km)); o.style.filter = s ? `blur(${(s * (o.parentElement.clientWidth || 400)).toFixed(1)}px)` : 'none';
};
const vyska = (s) => 1 + 9 * 10 ** (-4 * s), denne = Math.log10(9 / (1 / (1 - 1 / 24 ** 2) - 1)) / 4; // v této výšce uplyne za hodinu u díry daleko od ní celý den
const kresbaCas = () => { const r = vyska(stav.sc), v = r - 1; dil('cas-r', Math.round(stav.sc * 100)); napis('cas-rv', `${cislo(v, v >= 1 ? 1 : v >= 0.1 ? 2 : v >= 0.01 ? 3 : 4)}${NB}poloměru`); $('cas-toci').textContent = stav.jdou ? 'Zastavit' : 'Spustit'; napis('obr-cas', cas(r, stav.hA, stav.hB)); };
const kresbaSpa = () => { const m = SPADY[stav.spa], r = polomer(m) * 10 ** (2.5 * (1 - stav.pad)); dil('spa-s', Math.round(stav.pad * 100)); vybrano('spa-co', stav.spa); napis('spa-sv', stav.pad > 0.995 ? 'na horizontu' : r / polomer(m) < 9.95 ? `${cislo(r / polomer(m), 1)}${NB}poloměru` : `${cislo(r / polomer(m), 0)}${NB}poloměrů`); napis('obr-spageta', spageta(m, r)); };
const kmity = (z) => Math.min(250, cvrkot.kmitocet(z)); // nejvyšší naměřený kmitočet srážky
const kresbaVlny = () => { const z = stav.zbyva, po = z <= SPLYNE; dil('vln-t', Math.round((ZACATEK - z) * 1000)); napis('vln-tv', po ? 'srazily se' : `${cislo(z, 2)}${NB}s`); napis('vln-f', po ? '–' : cislo(kmity(z) / 2, 0)); napis('vln-st', po ? `jedna${NB}větší` : `dvě${NB}černé${NB}díry`); };

const pust = (...k) => k.forEach((q) => jizdy[q].stuj()), hraj = (dt, ...k) => k.map((q) => jizdy[q].snimek(dt)).some(Boolean);
const bezi = (dt) => { if (stav.toci) stav.cas += dt; };

// Srážka jako zvuk: výška tónu jde podle stejného vzorce jako model, ve skutečném tempu, třikrát za sebou.
let zvukar = null;
export function zahraj(Audio = window.AudioContext || window.webkitAudioContext) {
  if (!Audio) return null; zvukar ||= new Audio(); zvukar.resume?.(); const t0 = zvukar.currentTime + 0.05, n = 120, L = ZACATEK - SPLYNE, f = new Float32Array(n), g = new Float32Array(n);
  for (let i = 0; i < n; i++) { const z = ZACATEK - (L * i) / (n - 1); f[i] = kmity(z); g[i] = 0.5 * (kmity(z) / 250) ** 0.6667; }
  for (let k = 0; k < 3; k++) { const o = zvukar.createOscillator(), h = zvukar.createGain(), t = t0 + k * 0.9; o.frequency.setValueCurveAtTime(f, t, L); h.gain.setValueAtTime(0, t0 - 0.05); h.gain.setValueCurveAtTime(g, t, L); h.gain.setTargetAtTime(0, t + L + 0.001, 0.008); o.connect(h).connect(zvukar.destination); o.start(t); o.stop(t + L + 0.1); }
  return { od: f[0], po: f[n - 1], delka: L };
}

const H = hodinaPlanety({
  nazev: 'model', vytvorModel, stav, VRSTVY: [], MISTA: [], GLOB: {}, VRS: {}, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries([['v', VZNIK], ['z', ZAJIMAVE], ['n', NEVIME]].flatMap(([a, o]) => Object.entries(o).map(([k, v]) => [`${a}-${k}`, v]))), 'obr-zapis': obrZapis() },
  obrazovky: {
    glob: {}, vrstvy: {}, srovnani: {},
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-otazka', otazka(n > 0)); } },
    vzhled: {
      model: true, toci: 'vzh-toci', stojici: 'Rozhýbat', prekresli: () => kresbaVzhled(), viditelny: (p) => H.odkryto() > ['d-stin', 'd-disk', 'd-zadni', 'd-letik'].indexOf(p.dataset.kotva),
      krok(n) { pust('ohyb'); stav.ohyb = 1; if (n === 3) { stav.ohyb = 0; jizdy.ohyb.na(1); } },
      snimek(dt) { bezi(dt); const d = hraj(dt, 'ohyb'); kresbaVzhled(); return d; },
    },
    unik: { krok(n) { pust('st'); stav.uni = n === 4 ? 'slunce' : 'zeme'; if (n < 2) stav.st = 0; else jizdy.st.na(n === 2 ? 0.5 : 1); }, prekresli: () => kresbaUnik(), snimek(dt) { const d = hraj(dt, 'st'); kresbaUnik(); return d; } },
    paprsky: { krok(n) { pust('b'); stav.vse = n === 4; if (!n) stav.b = 6; else jizdy.b.na([6, 2.8, 2.2, 6][n - 1]); }, prekresli: () => kresbaPaprsky(), snimek(dt) { const d = hraj(dt, 'b'); kresbaPaprsky(); return d; } },
    vysavac: {
      model: true, toci: 'vys-toci', stojici: 'Rozhýbat', prekresli: () => kresbaVys(),
      krok(n) { pust('zmena'); if (!n) stav.zmena = 0; else jizdy.zmena.na(1); },
      snimek(dt) { bezi(dt); if (stav.toci) stav.let += dt * 0.1; const d = hraj(dt, 'zmena'); kresbaVys(); return d; },
    },
    velikosti: { krok(n) { pust('lm'); if (n < 2) stav.lm = OD; else jizdy.lm.na(LM[n - 1]); }, prekresli: () => kresbaVel(), snimek(dt) { const d = hraj(dt, 'lm'); kresbaVel(); return d; } },
    stred: {
      model: true, toci: 'str-toci', stojici: 'Rozhýbat', prekresli: () => kresbaStred(), viditelny: (p) => H.odkryto() >= (p.dataset.kotva === 's-dira' ? 3 : 2),
      krok(n) { stav.dira = n > 2; if (n < 2) stav.rok = 1995; if (n === 2) stav.rok = klid.matches ? 2018.4 : 2014; },
      snimek(dt) { if (stav.toci) { stav.rok += dt * 1.1; if (stav.rok > 2035) stav.rok = 1995; } kresbaStred(); return false; },
    },
    fotka: { krok(n) { pust('km'); if (n < 2) stav.km = 500; else jizdy.km.na(NEJDAL); }, prekresli: () => kresbaFotka(), snimek(dt) { const d = hraj(dt, 'km'); kresbaFotka(); return d; } },
    cas: {
      krok(n) { pust('sc'); stav.hA = stav.hB = 0; if (!n || n === 3) stav.sc = 0; else jizdy.sc.na(n === 1 ? 0.6 : denne); }, prekresli: () => kresbaCas(),
      snimek(dt) { const d = hraj(dt, 'sc'); if (stav.jdou) { stav.hA = (stav.hA + dt / 72) % 1; stav.hB = (stav.hB + (dt / 72) * tempo(vyska(stav.sc))) % 1; } kresbaCas(); return d || stav.jdou; },
    },
    spageta: { krok(n) { pust('pad'); stav.spa = n === 3 ? 'velka' : 'mala'; if (!n || n === 3) stav.pad = 0; if (n) jizdy.pad.na([0.35, 1, 1][n - 1]); }, prekresli: () => kresbaSpa(), snimek(dt) { const d = hraj(dt, 'pad'); kresbaSpa(); return d; } },
    vlny: {
      model: true, toci: 'vln-toci', stojici: 'Přehrát', prekresli: () => kresbaVlny(),
      krok(n) { stav.zbyva = klid.matches && n > 1 ? 0.02 : ZACATEK; },
      snimek(dt) { if (stav.toci) { stav.zbyva -= dt / 30; if (stav.zbyva < -KONEC) stav.zbyva = ZACATEK; } kresbaVlny(); return false; },
    },
  },
});
H.posuvnik('vzh-o', (x) => { stav.ohyb = x / 100; pust('ohyb'); }); H.posuvnik('uni-s', (x) => { stav.st = x / 100; pust('st'); }); H.posuvnik('pap-b', (x) => { stav.b = x / 10; pust('b'); }); H.posuvnik('vys-z', (x) => { stav.zmena = x / 100; pust('zmena'); });
H.posuvnik('vel-m', (x) => { stav.lm = OD + ((DO - OD) * x) / 100; pust('lm'); }); H.posuvnik('str-r', (x) => { stav.rok = x; }); H.posuvnik('fot-d', (x) => { stav.km = x; pust('km'); }); H.posuvnik('cas-r', (x) => { stav.sc = x / 100; pust('sc'); });
H.posuvnik('spa-s', (x) => { stav.pad = x / 100; pust('pad'); }); H.posuvnik('vln-t', (x) => { stav.zbyva = ZACATEK - x / 1000; });
H.klik('uni-co', (k) => { stav.uni = k; }); H.klik('spa-co', (k) => { stav.spa = k; }); H.klik('cas-beh', () => { stav.jdou = !stav.jdou; }); H.klik('vln-zvuk', (k) => { if (k) window.__zvuk = zahraj(); });
addEventListener('resize', () => { if (!$('fotka').hidden) kresbaFotka(); });
H.spust();
