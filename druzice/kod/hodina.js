import { hodinaPlanety, $, NB, klid, napis, dil, vybrano, jizda } from '../../spolecne/kod/planeta-hodina.js';
import { cislo } from '../../spolecne/kod/cisla.js';
import { PRVNI, PRELET, prelet, naElipse, osa, perioda, VYSKY, VISI, utece, ROKY, KUSY, pocitadlo } from './vypocet.js';
import { vytvorModel, TECKA } from './model.js';
import { otazka, pipani, kdy, spadne, gps, magionem, smeti, velikostKusu, ZAJIMAVE, NEVIME, obrZapis } from './schema.js';
import { OTAZKY } from './list.js';

const stav = { rozl: 0, cas: 0, kdo: 'sputnik2', blizko: 0, minut: 0, kolik: 0, spa: 2, misto: 0, pasy: 0, daleko: 0, chyba: 0, vis: 0, vyska: VISI[0], hodin: 0, otoc: 0, pocet: ROKY[0].n, rok: 0, oddal: 0, kus: 2 };
const jizdy = { rozl: jizda(stav, 'rozl', 0.5), cas: jizda(stav, 'cas', 0.1), blizko: jizda(stav, 'blizko', 0.7), misto: jizda(stav, 'misto', 0.13), daleko: jizda(stav, 'daleko', 0.6), otoc: jizda(stav, 'otoc', 0.7), pocet: jizda(stav, 'pocet', 6000), oddal: jizda(stav, 'oddal', 0.6) };
const LEGENDA = {
  sputnik: 'Koule a\u00a0antény mají správné rozměry. Díly uvnitř jsou zjednodušené, barvy jen pro rozlišení.',
  rodina: 'Všechny družice i\u00a0člověk jsou ve stejném měřítku. Tvary jsou zjednodušené.',
  drahy: 'Země a\u00a0výšky drah jsou ve správném poměru, družice jsou hodně zvětšené.',
  pasy: `Pásy nemají ostrý okraj a\u00a0mění se. Družice je zvětšená, odmlčela se ve výšce kolem 2\u00a0000\u00a0km, zdroje se v\u00a0tom liší.`,
  visi: 'Země a\u00a0výška jsou ve správném poměru, družice je zvětšená. Den trvá 12\u00a0sekund.',
  dnes: `Jedna tečka je ${TECKA} družic. Výšky jsou přibližné, polohy náhodné.`,
};
const pct = (x) => Math.round(x * 100), pust = (...k) => k.forEach((q) => jizdy[q].stuj()), hraj = (dt, ...k) => k.map((q) => jizdy[q].snimek(dt)).some(Boolean), kam = (q, x) => jizdy[q].na(x), sek = () => (2 * stav.cas - 1) * PRELET.T;
const vyskaE = () => naElipse(PRVNI.explorer, stav.misto * perioda(osa(PRVNI.explorer))).vyska;

// Přelet se zvukem: výška tónu jde podle stejného vzorce jako kresba, jen zrychleně. Kolikrát, říká popisek pod kresbou.
export const PREHRAT = 10; let zvukar = null, hraje = [];
const ticho = () => { for (const o of hraje) { try { o.stop(); } catch { /* už dohrál */ } } hraje = []; };
export function zahraj(Audio = window.AudioContext || window.webkitAudioContext) {
  if (!Audio) return null; ticho(); zvukar ||= new Audio(); zvukar.resume?.(); const t0 = zvukar.currentTime + 0.05, n = 200, f = new Float32Array(n).map((_, i) => prelet(((2 * i) / (n - 1) - 1) * PRELET.T).ton), o = zvukar.createOscillator(), g = zvukar.createGain();
  o.frequency.setValueCurveAtTime(f, t0, PREHRAT); g.gain.setValueAtTime(0, t0 - 0.05); for (let i = 0; i * 0.5 < PREHRAT; i++) { const t = t0 + i * 0.5; g.gain.setTargetAtTime(0.22, t, 0.012); g.gain.setTargetAtTime(0, t + 0.25, 0.012); }
  o.connect(g).connect(zvukar.destination); o.start(t0); o.stop(t0 + PREHRAT); hraje.push(o); return { od: f[0], po: f[n - 1], delka: PREHRAT };
}

const kresbaSpu = () => { dil('spu-r', pct(stav.rozl)); napis('spu-rv', stav.rozl < 0.02 ? 'celý' : stav.rozl > 0.98 ? 'na díly' : 'rozkládá se'); };
const kresbaPip = () => { dil('pip-t', Math.round(sek() / 10)); napis('pip-tv', kdy(sek())); napis('obr-pipani', pipani(sek(), H.odkryto())); };
const kresbaRod = () => vybrano('rod-kdo', stav.oko);
const kresbaDra = () => { dil('dra-m', Math.round(stav.minut)); napis('dra-mv', `${cislo(Math.round(stav.minut))}${NB}min`); };
const kresbaSpa = () => { dil('spa-h', stav.spa); napis('spa-hv', `${cislo(VYSKY[stav.spa])}${NB}km`); napis('obr-spadne', spadne(stav.spa, H.odkryto())); };
const kresbaPas = () => { const h = vyskaE(), n = pocitadlo(h); dil('pas-m', pct(stav.misto)); napis('pas-mv', `${cislo(Math.round(h / 10) * 10)}${NB}km`); napis('stitek-pocet', `${n}${NB}za${NB}sekundu`); };
const kresbaGps = () => { dil('gps-c', Math.round(stav.chyba * 1000)); const c = Math.round(stav.chyba * 1000); napis('gps-cv', c ? `o${NB}${cislo(Math.abs(c))}${NB}ms ${c < 0 ? 'pozadu' : 'napřed'}` : 'přesně'); $('gps-posuv').style.visibility = H.odkryto() >= 3 ? 'visible' : 'hidden'; napis('obr-gps', gps(H.odkryto(), stav.chyba)); };
const kresbaVis = () => { const u = utece(stav.vyska); dil('vis-h', stav.vis); napis('vis-hv', `${cislo(stav.vyska)}${NB}km`); napis('stitek-visi', Math.abs(u) < 0.01 ? 'visí na místě' : u > 0 ? 'předbíhá zem' : 'opožďuje se'); $('vis-otoc').textContent = stav.kruti ? `Dívat se z${NB}vesmíru` : `Otáčet se se${NB}Zemí`; };
const kresbaDne = () => { vybrano('dne-rok', String(stav.rok)); $('dne-dal').textContent = stav.zdalky ? 'Přiblížit' : 'Oddálit'; };
const kresbaSme = () => { dil('sme-k', stav.kus); napis('sme-kv', velikostKusu(KUSY[stav.kus])); $('sme-posuv').style.visibility = H.odkryto() >= 2 ? 'visible' : 'hidden'; napis('obr-smeti', smeti(stav.kus, H.odkryto())); };
const kNi = (k) => { stav.oko = k; if (k === 'vse') return kam('blizko', 0); if (stav.kdo !== k) { stav.kdo = k; jizdy.blizko.stuj(); stav.blizko = 0; } return kam('blizko', 1); };
const naRok = (i) => { stav.rok = i; kam('pocet', ROKY[i].n); }, dal = (ano) => { stav.zdalky = ano; kam('oddal', ano ? 1 : 0); }, kVysce = (i) => { stav.vis = i; stav.vyska = VISI[i]; };

// popisek družice míří od Země ven (kam = 1), popisek místa na zemi opačně, až za Zemi (záporné kam); otáčí se plynule, nepřeskakuje
const stranou = (p, kam = 1) => { if (H.model.zaZemi(p.dataset.kotva)) return false; const [x, y] = H.model.bod(p.dataset.kotva), [a, b] = H.model.V.naPlatne({ x: 0, y: 0, z: 0, isVector3: true }), r = Math.hypot(x - a, y - b) || 1; p.dataset.dx = (kam * 7 * (x - a)) / r + 0.001; p.dataset.dy = (kam * 7 * (y - b)) / r; return true; };
const H = hodinaPlanety({
  nazev: 'model', vytvorModel, stav, VRSTVY: [], MISTA: [], GLOB: {}, VRS: {}, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries([['z', ZAJIMAVE], ['n', NEVIME]].flatMap(([a, o]) => Object.entries(o).map(([k, v]) => [`${a}-${k}`, v]))), 'obr-zapis': obrZapis() },
  obrazovky: {
    glob: {}, vrstvy: {}, srovnani: {},
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-otazka', otazka(n > 0)); } },
    sputnik: { model: true, krok(n) { kam('rozl', n >= 1 ? 1 : 0); }, prekresli: () => kresbaSpu(), viditelny: (p) => H.odkryto() >= { 's-obal': 1, 's-anteny': 1, 's-baterie': 2, 's-vysilac': 3, 's-vetrak': 4 }[p.dataset.kotva] && (stav.rozl > 0.6 || p.dataset.kotva === 's-obal' || p.dataset.kotva === 's-anteny'), snimek(dt) { const d = hraj(dt, 'rozl'); kresbaSpu(); return d; } },
    pipani: { krok(n) { ticho(); pust('cas'); if (n === 1) { stav.cas = 0; kam('cas', 0.4); } else if (n === 2) { stav.cas = 0.4; kam('cas', 1); } else stav.cas = n ? 1 : 0; }, prekresli: () => kresbaPip(), snimek(dt) { const d = hraj(dt, 'cas'); kresbaPip(); return d; } },
    rodina: { model: true, krok(n) { kNi(['vse', 'sputnik2', 'explorer', 'vanguard', 'cubesat'][n]); }, prekresli: () => kresbaRod(), viditelny: (p) => stav.blizko < 0.05 || (p.dataset.kotva === `f-${stav.kdo}` && stav.blizko > 0.95), snimek(dt) { const d = hraj(dt, 'blizko'); kresbaRod(); return d; } },
    drahy: { model: true, toci: 'dra-toci', stojici: 'Spustit', krok(n) { stav.kolik = Math.min(3, n); }, prekresli: () => kresbaDra(), viditelny: (p) => stav.kolik >= { 'd-sputnik': 1, 'd-explorer': 2, 'd-vanguard': 3 }[p.dataset.kotva] && stranou(p), snimek(dt) { if (stav.toci) stav.minut = (stav.minut + dt * 7) % 270; kresbaDra(); return false; } },
    spadne: { krok(n) { stav.spa = [2, 2, 0, 5, 3][n]; }, prekresli: () => kresbaSpa() },
    pasy: { model: true, krok(n) { pust('misto'); stav.pasy = Math.max(0, n - 2); kam('daleko', n >= 3 ? 1 : 0); if (n < 2) stav.misto = 0; else if (n === 2) { stav.misto = 0; kam('misto', 0.5); } else stav.misto = 0.5; }, prekresli: () => kresbaPas(), viditelny: (p) => ({ 'p-explorer': H.odkryto() >= 1 && stav.daleko < 0.3 && !H.model.zaZemi('p-explorer'), 'p-vnitrni': stav.pasy >= 1 && stav.daleko > 0.9, 'p-vnejsi': stav.pasy >= 2 && stav.daleko > 0.9 })[p.dataset.kotva], snimek(dt) { const d = hraj(dt, 'misto', 'daleko'); kresbaPas(); return d; } },
    gps: { krok() { stav.chyba = 0; }, prekresli: () => kresbaGps() },
    visi: { model: true, toci: 'vis-toci', stojici: 'Spustit', krok(n) { kVysce([0, 0, 3, 5, 5][n]); stav.hodin = 0; stav.kruti = false; kam('otoc', 0); }, prekresli: () => kresbaVis(), viditelny: (p) => stranou(p, p.dataset.kotva === 'g-misto' ? -1.9 : 1), snimek(dt) { const d = hraj(dt, 'otoc'); if (stav.toci) stav.hodin += dt * 2; kresbaVis(); return d; } },
    magion: { prekresli: () => napis('obr-magion', magionem(H.odkryto())) },
    dnes: { model: true, krok(n) { naRok([0, 0, 2, 3, 3][n]); dal(n >= 4); }, prekresli: () => kresbaDne(), viditelny: () => stav.oddal > 0.9, snimek(dt) { const d = hraj(dt, 'pocet', 'oddal'), leti = Boolean(H.model) && !klid.matches; if (leti) stav.hodin += dt * 0.12; kresbaDne(); return d || leti; } },
    smeti: { krok(n) { stav.kus = [2, 2, 2, 4, 4][n]; }, prekresli: () => kresbaSme() },
  },
});
H.posuvnik('spu-r', (x) => { stav.rozl = x / 100; pust('rozl'); }); H.posuvnik('pip-t', (x) => { ticho(); pust('cas'); stav.cas = (x / 34 + 1) / 2; }); H.posuvnik('dra-m', (x) => { stav.minut = x; }); H.posuvnik('spa-h', (x) => { stav.spa = x; }); H.posuvnik('pas-m', (x) => { stav.misto = x / 100; pust('misto'); });
H.posuvnik('gps-c', (x) => { stav.chyba = x / 1000; }); H.posuvnik('vis-h', (x) => kVysce(x)); H.posuvnik('sme-k', (x) => { stav.kus = x; });
H.klik('pip-hraj', () => { zahraj(); pust('cas'); stav.cas = 0; if (klid.matches) stav.cas = 1; else kam('cas', 1); });
H.klik('rod-kdo', (k) => { if (k) kNi(k); }); H.klik('vis-otoc', () => { stav.kruti = !stav.kruti; kam('otoc', stav.kruti ? 1 : 0); }); H.klik('dne-rok', (i) => { if (i) naRok(Number(i)); }); H.klik('dne-dal', () => dal(!stav.zdalky));
H.spust();
