import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList, pevne } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { NB, cislo, POKUS, TELO, vodivostKapaliny, proudKapalinou, jas, MAX, vyloucenaMed } from './vypocet.js';
import { vytvorModel } from './model.js';
import { obvod2d, rozpousteni2d, vodic2d, pokovovani2d, VYUZITI, POZOR } from './schema.js';
import { OTAZKY } from './list.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement), barva = (n) => css.getPropertyValue(n).trim();
const klid = matchMedia('(prefers-reduced-motion: reduce)');
const S_MODELEM = ['pokus', 'chod', 'sul'];
const krokuVidet = (id) => new Set([...document.querySelectorAll(`#${id} [data-krok].odkryto`)].map((e) => +e.dataset.krok)).size;

const KAPALINY = {
  destilovana: { jmeno: 'destilovaná voda', proc: ['Nevede', 'Je v ní jen čistá voda. Chybí částice s nábojem, které by proud přenesly.'] },
  cukr: { jmeno: 'voda s cukrem', proc: ['Nevede', 'Cukr se rozpustil na celé molekuly. Ty náboj nemají, takže proud nepřenesou.'] },
  vodovod: { jmeno: 'voda z vodovodu', proc: ['Vede, ale málo', 'Je v ní trochu rozpuštěných minerálů. Žárovce to nestačí, ale ampérmetr proud ukáže.'] },
  sul: { jmeno: 'slaná voda', proc: ['Vede dobře', 'Sůl se ve vodě rozpadla na částice s nábojem. Říká se jim ionty.'] },
};

// ---------- stav obrazovek ----------
const stav = { pokus: { co: 'destilovana', sepnuto: false, proc: false }, sul: 0, kov: { i: 0.5, t: 30 }, faze: 0, rozpusteno: { sul: 0, cukr: 0 } };
let cast = '', ceka = false, posledni = 0, odkryto = 0;

let model = null;
try {
  model = vytvorModel($('platno'), { med: '#c9722c', kostra: barva('--m-kostra'), zem: barva('--m-zem'), pristroj: '#26395a', inkoust: barva('--inkoust'), drat: '#a0522d', proud: barva('--proud'), voda: '#7cc0e8', kladny: barva('--kladny'), zaporny: barva('--zaporny'), stin: 0.16, expozice: 1, okoli: 0.55 });
} catch (e) {
  document.body.classList.add('bez-modelu');
}

// co je zapojené na obrazovce, která je právě vidět
function zapojeni() {
  const n = krokuVidet('chod'), [vodivost, sepnuto, paru] = cast === 'pokus' ? [vodivostKapaliny(stav.pokus.co), stav.pokus.sepnuto, 0] : cast === 'chod' ? [vodivostKapaliny('sul'), n > 1, 10] : [vodivostKapaliny('sul', stav.sul), true, stav.sul];
  const i = sepnuto ? proudKapalinou(vodivost) : 0; return { i, max: MAX, jas: jas(i), sepnuto, paru, sipky: cast === 'chod' && n > 4 };
}

// ---------- kreslení, jen když je proč ----------
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
let hned = true;
const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
const viditelny = (p) => !p.dataset.kdy || krokuVidet(cast) >= +p.dataset.kdy;
function snimek(cas) {
  ceka = false; const dt = Math.min(Math.max(cas - posledni, 0), 60) / 1000; posledni = cas; let jede = false; const hyb = !klid.matches;
  if (S_MODELEM.includes(cast)) {
    const z = zapojeni(); if (model) { model.ukaz(z, hned || klid.matches); hned = false; jede = model.krok(dt, klid.matches); model.kresli(); umisti(model, cast, viditelny); } else nahrada(z);
  } else if (cast === 'ionty') {
    for (const [co, n] of [['sul', 1], ['cukr', 2]]) { const cil = +(odkryto >= n), r = stav.rozpusteno; if (r[co] !== cil) { r[co] = hyb && !hned ? (cil > r[co] ? Math.min(cil, r[co] + dt / 2.2) : cil) : cil; jede ||= r[co] !== cil; } $(`obr-${co}`).innerHTML = rozpousteni2d(co, r[co]); }
    hned = false;
  } else if (cast === 'rozdil') {
    if (hyb) { stav.faze = (stav.faze + dt * 0.09) % 1; jede = true; } for (const co of ['kov', 'elektrolyt']) $(`obr-${co}`).innerHTML = vodic2d(co, stav.faze);
  } else if (cast === 'pokoveni') {
    const { i, t } = stav.kov, tece = i > 0; if (hyb && tece) { stav.faze = (stav.faze + dt * (0.05 + 0.2 * i)) % 1; jede = true; }
    $('obr-pokoveni').innerHTML = pokovovani2d(Math.min(1, vyloucenaMed(i, t) / 0.6), stav.faze, tece);
  }
  if (jede && !ceka && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) kresli(); });
let nahradni = '';
function nahrada(z) {
  const n = krokuVidet('chod'), je = cast === 'chod', cele = `${obvod2d({ jas: z.jas, sepnuto: z.sepnuto, ionty: Math.ceil(z.paru / 2.5), proud: z.sipky, smery: je && n > 2, popisy: je && n > 0, bubliny: z.i > 0.001 && (!je || n > 3), udaj: `${cislo(z.i * 1000, 0)}${NB}mA`, trida: 'nahradni' })}<p>3D model se tady nespustil, místo něj je kresba.</p>`;
  if (cele !== nahradni) $('nahrada').innerHTML = nahradni = cele;
}
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
model?.ovladani.addEventListener('change', kresli);

// ---------- pokus: vybrat kapalinu, sepnout, vysvětlit ----------
const K = Object.keys(KAPALINY), s = stav.pokus, kolikata = () => K.indexOf(s.co), nova = (co) => { Object.assign(s, { co, sepnuto: false, proc: false }); hned = true; };
const pokus = {
  zmena() {}, popis: () => (!s.sepnuto ? 'Sepnout' : !s.proc ? 'Proč?' : 'Další kapalina'), zbyva: () => !s.proc || kolikata() < K.length - 1,
  dal() { if (!s.sepnuto) s.sepnuto = true; else if (!s.proc) s.proc = true; else nova(K[kolikata() + 1]); prekresli(); },
  jdeZpet: () => s.sepnuto || kolikata() > 0,
  zpet() { if (s.proc) s.proc = false; else if (s.sepnuto) nova(s.co); else { nova(K[kolikata() - 1]); s.sepnuto = s.proc = true; } prekresli(); },
};
$('pokus-vyber').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { nova(b.dataset.h); prekresli(); pokus.zmena(); } });
$('pokus-zkus').addEventListener('click', () => { if (s.sepnuto) nova(s.co); else s.sepnuto = true; prekresli(); pokus.zmena(); });

const list2 = pracovniList($('list2'), OTAZKY.slice(5)); [...$('list2').querySelectorAll('.otazky button')].forEach((b, j) => { b.firstChild.textContent = j + 6; });
const kroky = { pokus, list: pracovniList($('list'), OTAZKY.slice(0, 5)), list2 };
$('sul-g').addEventListener('input', (e) => { stav.sul = +e.target.value; prekresli(); });
for (const k of ['i', 't']) $(`kov-${k}`).addEventListener('input', (e) => { stav.kov[k] = +e.target.value; prekresli(); });

// ---------- přepsání textů podle stavu ----------
const napis = (id, t) => { if ($(id).innerHTML !== t) $(id).innerHTML = t; }, dil = (id, x) => { const e = $(id); e.value = x; e.style.setProperty('--dil', (e.value - e.min) / (e.max - e.min)); };
const sviti = (z) => (z.jas <= 0 ? 'nesvítí' : z.jas < 0.5 ? 'svítí slabě' : 'svítí'), mA = (i) => `${cislo(i * 1000, 0)}${NB}mA`;
function prekresli() {
  const z = S_MODELEM.includes(cast) ? zapojeni() : null;
  if (cast === 'pokus') {
    for (const b of $('pokus-vyber').children) b.setAttribute('aria-pressed', b.dataset.h === s.co); $('pokus-zkus').textContent = s.sepnuto ? 'Rozepnout' : 'Sepnout spínač';
    napis('pokus-sviti', sviti(z)); napis('pokus-ma', mA(z.i)); napis('kapalina', pevne(KAPALINY[s.co].jmeno));
    const [h, t] = KAPALINY[s.co].proc; $('pokus-proc').classList.toggle('odkryto', s.proc); $('pokus-proc').firstElementChild.textContent = h; $('pokus-proc').lastElementChild.textContent = pevne(t);
  }
  if (cast === 'sul') { dil('sul-g', stav.sul); napis('sul-gv', `${stav.sul}${NB}g`); napis('sul-ma', mA(z.i)); napis('sul-sviti', sviti(z)); }
  if (cast === 'pokoveni') { const { i, t } = stav.kov; dil('kov-i', i); dil('kov-t', t); napis('kov-iv', `${cislo(i)}${NB}A`); napis('kov-tv', `${t}${NB}min`); const m = vyloucenaMed(i, t); napis('kov-m', `${cislo(m, m < 0.2 ? 2 : 1)}${NB}g`); }
  $('legenda').textContent = pevne({ pokus: 'Velikosti nejsou ve správném poměru.', chod: `${krokuVidet('chod') > 4 ? 'Hnědé šipky: proud. ' : ''}Ionty jsou zvětšené a zrychlené, vodu mezi nimi nekreslíme.`, sul: 'Jedna dvojice iontů v modelu = 1\u00a0g\u00a0soli. Ve skutečnosti jich je nesmírně víc.' }[cast] ?? '');
  kresli();
}

// ---------- části hodiny, které se nemění ----------
$('o-destilovana').innerHTML = obvod2d({ jas: 0, popis: 'Destilovaná voda: spínač je sepnutý, žárovka nesvítí' }); $('o-slana').innerHTML = obvod2d({ jas: 1, popis: 'Slaná voda: spínač je sepnutý, žárovka svítí' });
for (const [k, f] of Object.entries(VYUZITI)) $(`v-${k}`).innerHTML = f();
for (const [k, f] of Object.entries(POZOR)) $(`p-${k}`).innerHTML = f();
$('mokra-proud').textContent = `${cislo((TELO.zasuvka / TELO.mokra) * 1000, 0)}${NB}mA`; $('sucha-pruh').style.width = '100%'; $('mokra-pruh').style.width = `${(TELO.mokra / TELO.sucha) * 100}%`;
$('obr-zapis').innerHTML = obvod2d({ jas: 0.9, ionty: 4, proud: true, smery: true, popisy: true });

function velikost() { if (model && S_MODELEM.includes(cast)) model.velikost(scena.clientWidth, scena.clientHeight); kresli(); }
function podleKroku(id, n) {
  if (id === 'sul') stav.sul = [0, 2, POKUS.sul, POKUS.sul][n];
  if (id === 'pokoveni') Object.assign(stav.kov, [{ i: 0.5, t: 0 }, { i: 0.5, t: 30 }, { i: 1, t: 30 }, { i: 1, t: 60 }, { i: 1, t: 60 }][n]);
}
const rizeni = spustHodinu({
  kroky,
  pri(id) {
    cast = id; odkryto = krokuVidet(id); hned = true; podleKroku(id, odkryto);
    if (S_MODELEM.includes(id)) { $(`misto-${id}`).append($('obr-model')); model?.pohled(id === 'chod' ? 'kadinka' : 'cely'); velikost(); }
    prekresli();
  },
  zmena(id) { const n = krokuVidet(id); if (n !== odkryto) { odkryto = n; podleKroku(id, n); } prekresli(); },
});
for (const k of Object.values(kroky)) k.zmena = rizeni.obnov;
document.fonts.ready.then(() => { model?.prekresli(); kresli(); });
new ResizeObserver(velikost).observe(scena);
window.__hodina = { stav, model, zapojeni, KAPALINY };
