import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList, pevne } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { NB, cislo, odporTeplo, odporSvetlo, SVETLO, dvojic, posunuti, kolektor, TRANZISTOR, kolikrat } from './vypocet.js';
import { vytvorModel } from './model.js';
import { VYROBKY, dira2d, cidlo2d, usmernovac2d, prubeh2d, PERIOD, led2d, clanek2d, tranzistor2d, HISTORIE, znacky2d, jednaZnacka, krystal2d, mriz2d, dioda2d } from './schema.js';
import { OTAZKY } from './list.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement), barva = (n) => css.getPropertyValue(n).trim();
const klid = matchMedia('(prefers-reduced-motion: reduce)');
const S_MODELEM = ['krystal', 'vedeni', 'primesi', 'dioda'], POHLED = { krystal: 'krystal', vedeni: 'mriz', primesi: 'mriz', dioda: 'dioda' };
const krokuVidet = (id) => new Set([...document.querySelectorAll(`#${id} [data-krok].odkryto`)].map((e) => +e.dataset.krok)).size;

const PRIMESI = {
  si: { valence: 4, proud: 'téměř žádný', proc: ['Vede jen nepatrně', 'Každý elektron má svoje místo ve vazbě. Při pokojové teplotě se jich uvolní jen málo.'] },
  fosfor: { valence: 5, proud: 'prochází', proc: ['Vodivost typu N', 'Čtyři elektrony fosforu jsou ve vazbách, pátý zbyl volný. Proud přenášejí hlavně elektrony. N je negativní, tedy záporný.'] },
  bor: { valence: 3, proud: 'prochází', proc: ['Vodivost typu P', 'Boru jeden elektron do čtvrté vazby chybí, a tak je tam díra. Proud přenášejí hlavně díry. P je pozitivní, tedy kladný.'] },
};

// ---------- stav obrazovek ----------
const stav = { pri: { druh: 'si', zapnuto: false, proc: false }, dioda: 'nic', c: 25, l: 3, usm: { druh: 'bez', t: 0.12, hraje: true }, ib: 0, skok: 0, faze: 0.5, tok: 0 };
let cast = '', ceka = false, posledni = 0, odkryto = 0, hned = true, pauza = 0;

let model = null;
try {
  model = vytvorModel($('platno'), { med: '#c9722c', kostra: barva('--m-kostra'), zem: barva('--m-zem'), pristroj: '#26395a', inkoust: barva('--inkoust'), drat: '#a0522d', proud: barva('--proud'), kladny: barva('--kladny'), zaporny: barva('--zaporny'), svetlo: barva('--svetlo'), stin: 0.16, expozice: 1, okoli: 0.55 });
} catch (e) {
  document.body.classList.add('bez-modelu');
}

// co ukazuje model na obrazovce, která je právě vidět
function zapojeni() {
  const n = krokuVidet(cast);
  if (cast === 'krystal') return { rust: [0, 0, 1, 2, 2][n] };
  if (cast === 'vedeni') return { druh: 'si', par: n > 0, zdroj: n > 2, proud: n > 3 };
  if (cast === 'primesi') { const { druh, zapnuto } = stav.pri; return { druh, par: false, zdroj: zapnuto, proud: zapnuto && druh !== 'si' }; }
  return { dioda: stav.dioda };
}

// ---------- kreslení, jen když je proč ----------
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
const viditelny = (p) => { const { kdy, od, co } = p.dataset, n = krokuVidet(cast); return (!kdy || n >= +kdy) && (!p.dataset.do || n <= +p.dataset.do) && (!od || (model && model.faze() >= +od)) && (!co || (co === 'proud' ? zapojeni().proud : stav.pri.druh === co)); };
const napis = (id, t) => { if ($(id).innerHTML !== t) $(id).innerHTML = t; };
const SKOKU = 5;
function snimek(cas) {
  ceka = false; const dt = Math.min(Math.max(cas - posledni, 0), 60) / 1000; posledni = cas; let jede = false; const hyb = !klid.matches && !hned;
  if (S_MODELEM.includes(cast)) {
    const z = zapojeni(); if (model) { model.ukaz(z, hned || klid.matches); jede = model.krok(dt, klid.matches); model.kresli(); umisti(model, cast, viditelny); } else nahrada(z);
  } else if (cast === 'dira') {
    const cil = [0, 1, SKOKU][Math.min(odkryto, 2)], dokola = odkryto > 2;
    if (!hyb) stav.skok = dokola ? 2 : cil; else if (dokola) { if (stav.skok < SKOKU) stav.skok = Math.min(SKOKU, stav.skok + dt * 0.95); else if ((pauza += dt) > 1.6) { stav.skok = 0; pauza = 0; } jede = true; } else if (stav.skok < cil) { stav.skok = Math.min(cil, stav.skok + dt * 0.95); jede = stav.skok < cil; } else stav.skok = cil;
    napis('obr-dira', dira2d({ skok: stav.skok, sipky: odkryto > 1, kremik: dokola }));
  } else if (cast === 'usmernovac') {
    const u = stav.usm; if (u.hraje && !klid.matches) { u.t = (u.t + dt / 7) % PERIOD; jede = true; $('usm-t').value = u.t * 100; $('usm-t').style.setProperty('--dil', u.t / PERIOD); }
    napis('obr-obvod', usmernovac2d(u)); napis('obr-prubeh', prubeh2d(u));
  } else if (cast === 'led') {
    if (hyb) { stav.faze = (stav.faze + dt * 0.24) % 1; stav.tok += dt * 45; } else if (klid.matches) { stav.faze = 0.5; stav.tok = 0; } jede = !klid.matches && odkryto > 0; napis('obr-led', led2d(stav.faze, stav.tok)); napis('obr-clanek', clanek2d(stav.faze, stav.tok));
  }
  hned = false; if (jede && !ceka && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) kresli(); });
const nahrada = (z) => napis('nahrada', { krystal: krystal2d, mriz: mriz2d, dioda: dioda2d }[POHLED[cast]](z) + '<p>3D model se tady nespustil, místo něj je kresba.</p>');
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
model?.ovladani.addEventListener('change', kresli);

// ---------- příměsi: vybrat atom, zapnout zdroj, vysvětlit ----------
const K = Object.keys(PRIMESI), s = stav.pri, kolikaty = () => K.indexOf(s.druh), novy = (druh) => { Object.assign(s, { druh, zapnuto: false, proc: false }); hned = true; };
const primesi = {
  zmena() {}, popis: () => (!s.zapnuto ? 'Zapnout' : !s.proc ? 'Proč?' : 'Další atom'), zbyva: () => !s.proc || kolikaty() < K.length - 1,
  dal() { if (!s.zapnuto) s.zapnuto = true; else if (!s.proc) s.proc = true; else novy(K[kolikaty() + 1]); prekresli(); },
  jdeZpet: () => s.zapnuto || kolikaty() > 0,
  zpet() { if (s.proc) s.proc = false; else if (s.zapnuto) novy(s.druh); else { novy(K[kolikaty() - 1]); s.zapnuto = s.proc = true; } prekresli(); },
};
$('pri-vyber').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { novy(b.dataset.h); prekresli(); primesi.zmena(); } });
$('pri-zapni').addEventListener('click', () => { if (s.zapnuto) novy(s.druh); else s.zapnuto = true; prekresli(); primesi.zmena(); });

const list2 = pracovniList($('list2'), OTAZKY.slice(6)); [...$('list2').querySelectorAll('.otazky button')].forEach((b, j) => { b.firstChild.textContent = j + 7; });
const kroky = { primesi, list: pracovniList($('list'), OTAZKY.slice(0, 6)), list2 };
$('cid-c').addEventListener('input', (e) => { stav.c = +e.target.value; prekresli(); }); $('cid-l').addEventListener('input', (e) => { stav.l = +e.target.value; prekresli(); });
$('tra-ib').addEventListener('input', (e) => { stav.ib = +e.target.value; prekresli(); });
$('dio-vyber').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { stav.dioda = b.dataset.h; prekresli(); } });
$('usm-vyber').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { stav.usm.druh = b.dataset.h; prekresli(); } });
$('usm-t').addEventListener('input', (e) => { stav.usm.t = +e.target.value / 100; stav.usm.hraje = false; prekresli(); });
$('usm-hraj').addEventListener('click', () => { stav.usm.hraje = !stav.usm.hraje; prekresli(); });

// ---------- přepsání textů podle stavu ----------
const dil = (id, x) => { const e = $(id); e.value = x; e.style.setProperty('--dil', (e.value - e.min) / (e.max - e.min)); };
const vybrano = (id, h) => { for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.h === h); };
const kohm = (r) => (r >= 1000 ? `víc než ${cislo(1000, 0)}${NB}kΩ` : `${cislo(r, r < 10 ? 1 : 0)}${NB}kΩ`);
function prekresli() {
  if (cast === 'primesi') {
    const q = PRIMESI[s.druh]; vybrano('pri-vyber', s.druh); $('pri-zapni').textContent = s.zapnuto ? 'Vypnout zdroj' : 'Zapnout zdroj'; napis('pri-val', `${q.valence}`); napis('pri-proud', s.zapnuto ? q.proud : 'vypnuto');
    const [h, t] = q.proc; $('pri-proc').classList.toggle('odkryto', s.proc); $('pri-proc').firstElementChild.textContent = h; $('pri-proc').lastElementChild.textContent = pevne(t);
  }
  if (cast === 'cidla') {
    const rc = odporTeplo(stav.c), lx = SVETLO[stav.l], rl = odporSvetlo(lx); dil('cid-c', stav.c); dil('cid-l', stav.l); napis('cid-cv', `${stav.c}${NB}°C`); napis('cid-rc', kohm(rc)); napis('cid-lv', lx ? `${lx}${NB}lx` : 'tma'); napis('cid-rl', kohm(rl));
    napis('obr-teplo', cidlo2d({ druh: 'teplo', dil: stav.c / 100, paru: 1 + dvojic(rc, 34, 3) })); napis('obr-svetlo', cidlo2d({ druh: 'svetlo', dil: stav.l / 5, paru: dvojic(rl, 1000, 1.5), tma: !lx }));
  }
  if (cast === 'dioda') { vybrano('dio-vyber', stav.dioda); napis('dio-stav', stav.dioda === 'propustny' ? 'svítí' : 'nesvítí'); }
  if (cast === 'usmernovac') { vybrano('usm-vyber', stav.usm.druh); dil('usm-t', stav.usm.t * 100); $('usm-hraj').textContent = stav.usm.hraje ? 'Zastavit' : 'Pustit'; }
  if (cast === 'tranzistor') { const ib = stav.ib / 10, ic = kolektor(ib); dil('tra-ib', stav.ib); napis('tra-ibv', `${cislo(ib)}${NB}mA`); napis('tra-ic', `${cislo(ic, 0)}${NB}mA`); napis('tra-stav', ic >= TRANZISTOR.max ? 'svítí naplno' : ic ? 'svítí' : 'nesvítí'); napis('obr-tranzistor', tranzistor2d({ ib })); }
  if (cast === 'otazka') for (const [k, f] of Object.entries(VYROBKY)) napis(`o-${k}`, f(odkryto > 0));
  $('legenda').textContent = pevne({ krystal: 'Velikosti nejsou ve správném poměru. Koule je jádro s vnitřními elektrony.', vedeni: odkryto > 2 ? 'Modrá kulička je elektron, červený kroužek díra. Hnědá šipka ukazuje směr proudu od + k −.' : 'Mřížka je rozložená do roviny, ve skutečnosti je prostorová.', primesi: s.zapnuto && s.druh !== 'si' ? (s.druh === 'bor' ? 'Červený kroužek je díra. Krystal jako celek nabitý není.' : 'Modrá kulička s minusem je volný elektron. Krystal jako celek nabitý není.') : { si: 'Mřížka je rozložená do roviny, ve skutečnosti je prostorová.', fosfor: 'P na kuličce je značka fosforu, ne typ polovodiče.', bor: 'B je značka boru.' }[s.druh], dioda: 'Hnědé šipky ukazují směr proudu od + k −. Skutečná dioda je maličká.' }[cast] ?? '');
  kresli();
}

// ---------- části hodiny, které se nemění ----------
for (const [k, f] of Object.entries(HISTORIE)) $(`h-${k}`).innerHTML = f();
$('obr-zapis').innerHTML = znacky2d(); $('dio-znacka').innerHTML = jednaZnacka('dioda'); $('his-krat').textContent = Math.round(kolikrat / 1e6) === 1 ? 'milionkrát' : `${cislo(kolikrat, 0)}krát`;

function velikost() { if (model && S_MODELEM.includes(cast)) model.velikost(scena.clientWidth, scena.clientHeight); kresli(); }
function podleKroku(id, n) {
  if (id === 'dioda') stav.dioda = ['nic', 'nic', 'propustny', 'zaverny', 'propustny'][n];
  if (id === 'usmernovac') { stav.usm.druh = ['bez', 'bez', 'jedna', 'ctyri', 'ctyri'][n]; }
  if (id === 'tranzistor') stav.ib = [0, 0, 5, 10, 10][n];
  if (id === 'cidla') { if (!n) { stav.c = 25; stav.l = 3; } if (n === 1) stav.c = 80; if (n > 1) stav.l = 5; }
  if (id === 'dira' && n !== 2) { stav.skok = n === 1 ? Math.min(stav.skok, 0) : 0; pauza = 0; }
}
const rizeni = spustHodinu({
  kroky,
  pri(id) {
    cast = id; odkryto = krokuVidet(id); hned = true; podleKroku(id, odkryto); if (id === 'usmernovac') Object.assign(stav.usm, { t: klid.matches ? 0.75 : 0.12, hraje: !klid.matches });
    if (S_MODELEM.includes(id)) { $(`misto-${id}`).append($('obr-model')); model?.pohled(POHLED[id]); velikost(); }
    prekresli();
  },
  zmena(id) { const n = krokuVidet(id); if (n !== odkryto) { odkryto = n; podleKroku(id, n); } prekresli(); },
});
for (const k of Object.values(kroky)) k.zmena = rizeni.obnov;
document.fonts.ready.then(() => { model?.prekresli(); kresli(); });
new ResizeObserver(velikost).observe(scena);
window.__hodina = { stav, model, zapojeni, PRIMESI };
