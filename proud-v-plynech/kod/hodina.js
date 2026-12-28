import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList, pevne } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { NB, cislo, zapalne, preskoci, elektronu, TRUBICE, napetiVyboje, zaokrouhli, sviti, DALEKO, vzdalenost } from './vypocet.js';
import { vytvorModel } from './model.js';
import { mezera2d, blesk2d, SKOKU, oblouk2d, OBLOUK, trubice2d, VYUZITI, trolej2d, krok2d, bourka2d, nosice2d, desky2d } from './schema.js';
import { OTAZKY } from './list.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement), barva = (n) => css.getPropertyValue(n).trim();
const klid = matchMedia('(prefers-reduced-motion: reduce)');
const S_MODELEM = ['podminky', 'srazky', 'jiskra'];
const krokuVidet = (id) => new Set([...document.querySelectorAll(`#${id} [data-krok].odkryto`)].map((e) => +e.dataset.krok)).size;

const MEZERA = 14, SLABE = 5, SILNE = 45; // pokus s deskami: mezera v mm, napětí v kV
const POKUSY = {
  nic: { kv: SLABE, proc: ['Nevede', 'Molekuly vzduchu nemají náboj. Volných částic s nábojem je tu tak málo, že proud nenaměříme.'] },
  svicka: { kv: SLABE, proc: ['Vede', 'V horkém plameni se z molekul uvolňují elektrony. Říká se tomu ionizace. Bez plamene proud přestane, je to nesamostatný výboj.'] },
  zaric: { kv: SLABE, proc: ['Vede', 'Záření vyráží z molekul elektrony. Když ho vypneme, proud zase přestane. I to je nesamostatný výboj.'] },
  napeti: { kv: SILNE, proc: ['Přeskočí jiskra', 'Silné elektrické pole rozežene elektrony tak, že samy vyrážejí další. Pomoc zvenku nepotřebují, je to samostatný výboj.'] },
};

// ---------- stav obrazovek ----------
const stav = { pod: { co: 'nic', zapnuto: false, proc: false }, jis: { kv: 10, mm: 10 }, tlak: 0, bourka: 9, skok: 0, faze: 0.45, oddaleni: 0 };
let cast = '', ceka = false, posledni = 0, odkryto = 0, hned = true;

let model = null;
try {
  model = vytvorModel($('platno'), { med: '#c9722c', kostra: barva('--m-kostra'), zem: barva('--m-zem'), pristroj: '#26395a', inkoust: barva('--inkoust'), drat: '#a0522d', proud: barva('--proud'), kladny: barva('--kladny'), zaporny: barva('--zaporny'), jiskra: barva('--jiskra'), zareni: '#8a3ffc', stin: 0.16, expozice: 1, okoli: 0.55 });
} catch (e) {
  document.body.classList.add('bez-modelu');
}

// co je zapojené na obrazovce, která je právě vidět
function zapojeni() {
  if (cast === 'srazky') { const n = krokuVidet('srazky'); return { cil: [0, 0, 0.85, 1.4, Infinity, Infinity][n], smery: n > 4 }; }
  if (cast === 'jiskra') return { kv: stav.jis.kv, mm: stav.jis.mm, zapnuto: true, co: 'nic', ionty: false };
  const { co, zapnuto, proc } = stav.pod; return { kv: POKUSY[co].kv, mm: MEZERA, zapnuto, co: co === 'napeti' ? 'nic' : co, ionty: proc };
}
const vede = (z) => (!z.zapnuto ? '' : preskoci(z.kv, z.mm) ? 'jiskra' : z.co !== 'nic' ? 'slabe' : '');

// ---------- kreslení, jen když je proč ----------
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
const viditelny = (p) => { const { kdy, od, co } = p.dataset, n = krokuVidet(cast); return (!kdy || n >= +kdy) && (!p.dataset.do || n <= +p.dataset.do) && (!od || (model && model.cas() >= +od)) && (!co || stav.pod.co === co); };
const napis = (id, t) => { if ($(id).innerHTML !== t) $(id).innerHTML = t; };
function snimek(cas) {
  ceka = false; const dt = Math.min(Math.max(cas - posledni, 0), 60) / 1000; posledni = cas; let jede = false; const hyb = !klid.matches && !hned;
  if (S_MODELEM.includes(cast)) {
    const z = zapojeni(); if (model) { model.ukaz(z, hned || klid.matches); jede = model.krok(dt, klid.matches); if (cast === 'srazky') napis('lav-n', `${elektronu(model.cas())}`); model.kresli(); umisti(model, cast, viditelny); } else nahrada(z);
  } else if (cast === 'blesk') {
    if (odkryto === 3) { stav.skok = hyb ? Math.min(SKOKU, stav.skok + dt * 1.7) : SKOKU; jede = stav.skok < SKOKU; }
    if (odkryto === 5 && !klid.matches) { stav.faze = (stav.faze + dt * 0.3) % 1; jede = true; }
    napis('obr-blesk', blesk2d({ krok: odkryto, skok: Math.floor(stav.skok), faze: stav.faze, id: 'b' }));
  } else if (cast === 'oblouk') {
    const cil = [0.3, 0, 1][Math.min(odkryto, 2)]; if (hyb && stav.oddaleni !== cil) { stav.oddaleni += Math.sign(cil - stav.oddaleni) * Math.min(Math.abs(cil - stav.oddaleni), dt * 0.7); jede = stav.oddaleni !== cil; } else stav.oddaleni = cil;
    napis('obr-oblouk', oblouk2d({ s: stav.oddaleni, zhavi: odkryto > 0, vede: odkryto > 1 }));
  }
  hned = false; if (jede && !ceka && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) kresli(); });
function nahrada(z) {
  const popis = '<p>3D model se tady nespustil, místo něj je kresba.</p>';
  if (cast === 'srazky') { napis('nahrada', desky2d({ srazky: krokuVidet('srazky'), trida: 'nahradni' }) + popis); napis('lav-n', ['1', '1', '1', '2', '4', '4'][krokuVidet('srazky')]); } else napis('nahrada', desky2d({ ...z, vede: vede(z), udaj: z.zapnuto ? `${cislo(z.kv, 0)}${NB}kV` : 'vypnuto', trida: 'nahradni' }) + popis);
}
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
model?.ovladani.addEventListener('change', kresli);

// ---------- pokus: vybrat, co je mezi deskami, zapnout zdroj, vysvětlit ----------
const K = Object.keys(POKUSY), s = stav.pod, kolikaty = () => K.indexOf(s.co), novy = (co) => { Object.assign(s, { co, zapnuto: false, proc: false }); hned = true; };
const podminky = {
  zmena() {}, popis: () => (!s.zapnuto ? 'Zapnout' : !s.proc ? 'Proč?' : 'Další pokus'), zbyva: () => !s.proc || kolikaty() < K.length - 1,
  dal() { if (!s.zapnuto) s.zapnuto = true; else if (!s.proc) s.proc = true; else novy(K[kolikaty() + 1]); prekresli(); },
  jdeZpet: () => s.zapnuto || kolikaty() > 0,
  zpet() { if (s.proc) s.proc = false; else if (s.zapnuto) novy(s.co); else { novy(K[kolikaty() - 1]); s.zapnuto = s.proc = true; } prekresli(); },
};
$('pod-vyber').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { novy(b.dataset.h); prekresli(); podminky.zmena(); } });
$('pod-zapni').addEventListener('click', () => { if (s.zapnuto) novy(s.co); else s.zapnuto = true; prekresli(); podminky.zmena(); });

const list2 = pracovniList($('list2'), OTAZKY.slice(5)); [...$('list2').querySelectorAll('.otazky button')].forEach((b, j) => { b.firstChild.textContent = j + 6; });
const kroky = { podminky, list: pracovniList($('list'), OTAZKY.slice(0, 5)), list2 };
for (const k of ['kv', 'mm']) $(`jis-${k}`).addEventListener('input', (e) => { stav.jis[k] = +e.target.value; prekresli(); });
$('tru-p').addEventListener('input', (e) => { stav.tlak = +e.target.value; prekresli(); });
$('bou-s').addEventListener('input', (e) => { stav.bourka = +e.target.value; prekresli(); });

// ---------- přepsání textů podle stavu ----------
const dil = (id, x) => { const e = $(id); e.value = x; e.style.setProperty('--dil', (e.value - e.min) / (e.max - e.min)); };
const sekund = (n) => `${n}${NB}${n === 1 ? 'sekundu' : n > 1 && n < 5 ? 'sekundy' : 'sekund'}`;
function prekresli() {
  if (cast === 'podminky') {
    const z = zapojeni(); for (const b of $('pod-vyber').children) b.setAttribute('aria-pressed', b.dataset.h === s.co); $('pod-zapni').textContent = s.zapnuto ? 'Vypnout zdroj' : 'Zapnout zdroj';
    napis('pod-kv', s.zapnuto ? `${cislo(z.kv, 0)}${NB}kV` : 'vypnuto'); napis('pod-proud', { '': 'neprochází', slabe: 'prochází', jiskra: 'prochází' }[vede(z)]);
    const [h, t] = POKUSY[s.co].proc; $('pod-proc').classList.toggle('odkryto', s.proc); $('pod-proc').firstElementChild.textContent = h; $('pod-proc').lastElementChild.textContent = pevne(t);
  }
  if (cast === 'jiskra') { const { kv, mm } = stav.jis; dil('jis-kv', kv); dil('jis-mm', mm); napis('jis-kvv', `${kv}${NB}kV`); napis('jis-mmv', `${mm}${NB}mm`); napis('jis-treba', `${cislo(zapalne(mm), 0)}${NB}kV`); napis('jis-stav', preskoci(kv, mm) ? 'jiskra' : 'nic'); }
  if (cast === 'trubice') {
    const kpa = TRUBICE.tlaky[stav.tlak], je = sviti(kpa), tlak = `${cislo(kpa)}${NB}kPa`; dil('tru-p', stav.tlak); napis('tru-pv', tlak); napis('tru-treba', `${cislo(zaokrouhli(napetiVyboje(kpa)), 0)}${NB}V`); napis('tru-stav', je ? 'svítí' : 'nesvítí');
    napis('obr-trubice', trubice2d({ kpa, sviti: je, tlak }));
  }
  if (cast === 'bourka') { const km = vzdalenost(stav.bourka); dil('bou-s', stav.bourka); napis('bou-sv', stav.bourka >= DALEKO ? `${sekund(stav.bourka)} a${NB}víc` : sekund(stav.bourka)); napis('bou-km', `${cislo(km, km < 2 ? 1 : 0)}${NB}km`); napis('obr-bourka', bourka2d(km)); }
  $('legenda').textContent = pevne({ podminky: s.proc && !s.co.includes('napeti') && s.co !== 'nic' ? 'Červené kuličky jsou kladné ionty, modré elektrony. Jsou zvětšené.' : 'Velikosti nejsou ve správném poměru.', srazky: 'Částice jsou zvětšené a zpomalené. Ne každá srážka ve skutečnosti elektron vyrazí.', jiskra: 'Mezera je zvětšená, desky jsou ve skutečnosti větší.' }[cast] ?? '');
  kresli();
}

// ---------- části hodiny, které se nemění ----------
$('o-mezera').innerHTML = mezera2d(); $('o-blesk').innerHTML = blesk2d({ krok: 4 }); $('p-trolej').innerHTML = trolej2d(); $('p-krok').innerHTML = krok2d(); $('obr-zapis').innerHTML = nosice2d();
for (const [k, f] of Object.entries(VYUZITI)) $(`v-${k}`).innerHTML = f();
for (const [k, f] of Object.entries(OBLOUK)) $(`ob-${k}`).innerHTML = f();

function velikost() { if (model && S_MODELEM.includes(cast)) model.velikost(scena.clientWidth, scena.clientHeight); kresli(); }
function podleKroku(id, n) {
  if (id === 'jiskra') Object.assign(stav.jis, [{ kv: 10, mm: 10 }, { kv: 30, mm: 10 }, { kv: 15, mm: 5 }, { kv: 15, mm: 5 }][n]);
  if (id === 'trubice') stav.tlak = [0, 0, 5, 5][n];
  if (id === 'blesk') stav.skok = 0;
  if (id === 'bourka' && !n) stav.bourka = 9;
}
const rizeni = spustHodinu({
  kroky,
  pri(id) {
    cast = id; odkryto = krokuVidet(id); hned = true; podleKroku(id, odkryto);
    if (S_MODELEM.includes(id)) { $(`misto-${id}`).append($('obr-model')); model?.pohled(id === 'srazky' ? 'lavina' : 'cely'); velikost(); }
    prekresli();
  },
  zmena(id) { const n = krokuVidet(id); if (n !== odkryto) { odkryto = n; podleKroku(id, n); } prekresli(); },
});
for (const k of Object.values(kroky)) k.zmena = rizeni.obnov;
document.fonts.ready.then(() => { model?.prekresli(); kresli(); });
new ResizeObserver(velikost).observe(scena);
window.__hodina = { stav, model, zapojeni, POKUSY };
