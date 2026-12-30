import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList, pevne } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { NB, obvod, displej, cislo, proud, prace, SPOTREBICE, STEJNE } from './vypocet.js';
import { vytvorModel } from './model.js';
import { OTAZKA, VELICINY, ZNACKY, KONVICE, LEDZAROVKA, obvod2d, vodic2d } from './schema.js';
import { TROJUHELNIKY, trojuhelnik, vzorec } from './vzorce.js';
import { OTAZKY } from './list.js';
import { priklady } from './priklady.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement), barva = (n) => css.getPropertyValue(n).trim();
const klid = matchMedia('(prefers-reduced-motion: reduce)');
const S_MODELEM = ['obvod', 'pokus', 'mereni', 'spatne'];
const krokuVidet = (id) => new Set([...document.querySelectorAll(`#${id} [data-krok].odkryto`)].map((e) => +e.dataset.krok)).size;

// Pokusy: co se s obvodem stane, výsledek a důvod
const POKUSY = {
  spinac: { uprava: { sepnuto: false }, proc: ['Obvod je přerušený', 'Přes rozepnutý spínač proud neteče.'] },
  vodic: { uprava: { vada: 'vodic' }, proc: ['Obvod je přerušený', 'Stačí jedno přerušené místo a proud neteče v celém obvodu.'] },
  baterie: { uprava: { vada: 'baterie' }, proc: ['Chybí zdroj napětí', 'Obvod je sice sepnutý, ale bez napětí proud neteče.'] },
  obraceni: { uprava: { vada: 'obraceni' }, proc: ['Proud teče opačně', 'Žárovce je směr proudu jedno. LED svítí jen při jednom směru.'] },
};
const krat = Math.round(obvod({ vedle: 'A' }).i / obvod().i / 10) * 10;
const SPATNE = {
  radaV: { uprava: { rada: 'V' }, proc: ['Proud skoro neteče', 'Voltmetr má obrovský odpor a proud skoro nepustí. Ukáže napětí baterie.'] },
  vedleA: { uprava: { vedle: 'A' }, proc: ['Vznikl zkrat', `Ampérmetr má skoro nulový odpor. Proud teče přes něj místo přes žárovku a je asi ${krat}krát větší. Baterie se zahřívá a v přístroji se může přepálit pojistka.`] },
  oba: { uprava: { rada: 'V', vedle: 'A' }, proc: ['Proud skoro neteče', 'Voltmetr v řadě proud skoro nepustí, a tak ampérmetr ukáže nulu.'] },
};

// ---------- stav obrazovek ----------
const stav = { sepnuto: false, pokus: { co: 'spinac', provedeno: false, proc: false }, spatne: { co: 'radaV', provedeno: false, proc: false }, ohm: { u: 6, r: 6, faze: 0 }, vzorec: [-1, -1, -1], cas: { konvice: 0, zarovka: 0 } };
let cast = '', ceka = false, posledni = 0;

let model = null;
try {
  model = vytvorModel($('platno'), { med: '#c9722c', kostra: barva('--m-kostra'), zem: barva('--m-zem'), inkoust: barva('--inkoust'), proud: '#5b2a86', napeti: '#1450ab', pristroj: 0x33404f, stin: 0.16, expozice: 1, okoli: 0.55 });
} catch (e) {
  document.body.classList.add('bez-modelu');
}

// co je zapojené na obrazovce, která je právě vidět, a co z toho vychází
function proModel() {
  const n = krokuVidet(cast); let p = { sepnuto: true, rada: '', vedle: '', vada: '' }, dily = 4;
  if (cast === 'obvod') { dily = Math.min(4, n); p.sepnuto = stav.sepnuto; }
  if (cast === 'pokus' && stav.pokus.provedeno) Object.assign(p, POKUSY[stav.pokus.co].uprava);
  if (cast === 'mereni') Object.assign(p, { rada: n > 0 ? 'A' : '', vedle: n > 1 ? 'V' : '' });
  if (cast === 'spatne') Object.assign(p, SPATNE[stav.spatne.co].uprava, { sepnuto: stav.spatne.provedeno });
  const v = obvod({ ...p, sepnuto: p.sepnuto && dily > 3 }); return { ...p, dily, ...v, texty: { rada: displej(p.rada, v.udaje.rada), vedle: displej(p.vedle, v.udaje.vedle) } };
}

// ---------- kdy je který popisek vidět ----------
const viditelny = (p) => {
  const k = p.dataset.kdy, s = proModel(); if (!k) return true;
  if (/^d\d$/.test(k)) return krokuVidet(cast) >= +k[1];
  if (k === 'pojmy') return !stav.pokus.provedeno;
  return cast === 'pokus' ? stav.pokus.provedeno && stav.pokus.co === k : k === `rada${s.rada}` || k === `vedle${s.vedle}`;
};

// ---------- kreslení, jen když je proč ----------
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
let hned = true; // po příchodu na obrazovku je model rovnou v cílové poloze
const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
function snimek(cas) {
  ceka = false; const dt = Math.min(Math.max(cas - posledni, 0), 60) / 1000; posledni = cas; let jede = false;
  if (cast === 'ohm') {
    const o = stav.ohm, i = proud(o.u, o.r); if (!klid.matches) { o.faze = (o.faze + dt * 0.06 * i) % 1; jede = i > 0; }
    $('obr-ohm').innerHTML = vodic2d({ r: o.r, faze: o.faze, tece: i > 0 });
  } else if (S_MODELEM.includes(cast)) {
    const p = proModel(); if (model) { model.ukaz(p, hned || klid.matches); hned = false; jede = model.krok(dt, klid.matches); model.kresli(); umisti(model, cast, viditelny); } else nahrada(p);
  }
  if (jede && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) kresli(); });
let nahradni = '';
function nahrada(p) {
  const cele = `${obvod2d({ ...p, sZarovkou: true, udaje: { rada: p.rada && `${p.texty.rada}${NB}${p.rada}`, vedle: p.vedle && `${p.texty.vedle}${NB}${p.vedle}` } }).replace('class="schema', 'class="schema nahradni')}<p>3D model se tady nespustil, místo něj je schéma.</p>`;
  if (cele !== nahradni) $('nahrada').innerHTML = nahradni = cele;
}
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
model?.ovladani.addEventListener('change', kresli);

// ---------- pokusy: „Dál“ postupně provede pokus, ukáže důvod a otevře další ----------
function pokusy(id, SEZNAM, slovo) {
  const s = stav[id], poradi = Object.keys(SEZNAM), kde = () => poradi.indexOf(s.co), nove = (co) => Object.assign(s, { co, provedeno: false, proc: false });
  $(`${id}-vyber`).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { nove(b.dataset.h); prekresli(); api.zmena(); } });
  $(`${id}-zkus`).addEventListener('click', () => { if (s.provedeno) nove(s.co); else s.provedeno = true; prekresli(); api.zmena(); });
  const api = {
    zmena() {}, nove, popis: () => (!s.provedeno ? slovo : !s.proc ? 'Proč?' : 'Další pokus'),
    zbyva: () => !s.proc || kde() < poradi.length - 1,
    dal() { if (!s.provedeno) s.provedeno = true; else if (!s.proc) s.proc = true; else nove(poradi[kde() + 1]); prekresli(); },
    jdeZpet: () => s.proc || s.provedeno || kde() > 0,
    zpet() { if (s.proc) s.proc = false; else if (s.provedeno) s.provedeno = false; else { nove(poradi[kde() - 1]); s.provedeno = s.proc = true; } prekresli(); },
  };
  return api;
}
const kroky = { pokus: pokusy('pokus', POKUSY, 'Zkusit'), spatne: pokusy('spatne', SPATNE, 'Zapnout'), list: pracovniList($('list'), OTAZKY), priklady: priklady($('priklady')) };

// ---------- ostatní tlačítka a posuvníky ----------
$('sepni').addEventListener('click', () => { stav.sepnuto = !stav.sepnuto; prekresli(); });
for (const k of ['u', 'r']) $(`ohm-${k}`).addEventListener('input', (e) => { stav.ohm[k] = +e.target.value; prekresli(); });
for (const k of Object.keys(SPOTREBICE)) $(`cas-${k}`).addEventListener('input', (e) => { stav.cas[k] = +e.target.value; prekresli(); });
document.querySelectorAll('.tro').forEach((d, j) => d.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { const q = +b.dataset.j; stav.vzorec[j] = stav.vzorec[j] === q ? -1 : q; prekresli(); } }));

// ---------- přepsání textů podle stavu ----------
const napis = (id, t) => { if ($(id).innerHTML !== t) $(id).innerHTML = t; }, dil = (id, x) => { const e = $(id); e.value = x; e.style.setProperty('--dil', (e.value - e.min) / (e.max - e.min)); };
const kj = (w) => (w < 1000 ? `${cislo(w, 0)}${NB}J` : `${cislo(w / 1000, 1)}${NB}kJ`), MAXW = 420000;
const doba = (s) => (s < 60 ? `${s}${NB}s` : s < 3600 ? `${Math.floor(s / 60)}${NB}min${s % 60 ? ` ${s % 60}${NB}s` : ''}` : `${cislo(s / 3600, 1)}${NB}h`);
function prekresli() {
  if (cast === 'obvod') { const n = krokuVidet('obvod'); $('sepni').disabled = n < 4; $('sepni').textContent = stav.sepnuto ? 'Rozepnout spínač' : 'Sepnout spínač'; }
  for (const [id, SEZNAM, slova] of [['pokus', POKUSY, ['Zkusit', 'Vrátit zpátky']], ['spatne', SPATNE, ['Zapnout proud', 'Vypnout proud']]]) if (cast === id) {
    const s = stav[id], v = proModel(); for (const b of $(`${id}-vyber`).children) b.setAttribute('aria-pressed', b.dataset.h === s.co);
    $(`${id}-zkus`).textContent = slova[+s.provedeno]; napis(`${id}-stav`, v.jas > 0.05 ? 'svítí' : 'nesvítí');
    const [h, t] = SEZNAM[s.co].proc; $(`${id}-proc`).classList.toggle('odkryto', s.proc); $(`${id}-proc`).firstElementChild.textContent = h; $(`${id}-proc`).lastElementChild.textContent = pevne(t);
    if (id === 'spatne') { const c = { A: '–', V: '–' }; for (const k of ['rada', 'vedle']) if (v[k]) c[v[k]] = `${v.texty[k]}${NB}${v[k]}`; napis('sp-a', c.A); napis('sp-v', c.V); }
  }
  if (cast === 'mereni') { const v = proModel(); napis('m-a', v.rada ? `${v.texty.rada}${NB}A` : '–'); napis('m-v', v.vedle ? `${v.texty.vedle}${NB}V` : '–'); }
  if (cast === 'znacky') { const n = krokuVidet('znacky'), v = obvod({ rada: n > 4 ? 'A' : '', vedle: n > 5 ? 'V' : '' }); $('obr-znacky').innerHTML = obvod2d({ dily: Math.min(4, n), sepnuto: n > 3, rada: n > 4 ? 'A' : '', vedle: n > 5 ? 'V' : '', i: n > 3 ? v.i : 0, jas: n > 3 ? v.jas : 0, sirka: 720 }); }
  if (cast === 'ohm') { const { u, r } = stav.ohm; dil('ohm-u', u); dil('ohm-r', r); napis('ohm-uv', `${cislo(u)}${NB}V`); napis('ohm-rv', `${cislo(r)}${NB}Ω`); const i = proud(u, r), zaokr = Math.abs(i * 100 - Math.round(i * 100)) > 1e-9; napis('ohm-vypocet', `<span class="v">I</span> = ${cislo(u)}${NB}V : ${cislo(r)}${NB}Ω ${zaokr ? '≐' : '='} <b>${cislo(i, 2)}${NB}A</b>`); $('ohm-pruh').style.width = `${(i / 6) * 100}%`; }
  if (cast === 'vzorce') { const n = krokuVidet('vzorce'); document.querySelectorAll('.tro').forEach((d, j) => { const videt = n > j, h = stav.vzorec[j]; d.querySelector('.obr').innerHTML = trojuhelnik(videt ? TROJUHELNIKY[j] : ['…', '…', '…'], videt ? h : -1); d.querySelectorAll('button').forEach((b, q) => { b.disabled = !videt; b.setAttribute('aria-pressed', videt && q === h); }); d.querySelector('.vysl').innerHTML = videt ? vzorec(TROJUHELNIKY[j], Math.max(0, h)) : '&nbsp;'; }); }
  if (cast === 'prace') for (const [k, { p }] of Object.entries(SPOTREBICE)) { const t = stav.cas[k], w = prace(p, t); dil(`cas-${k}`, t); napis(`doba-${k}`, doba(t)); napis(`prace-${k}`, kj(w)); $(`pruh-${k}`).style.height = `${Math.min(100, (w / MAXW) * 100).toFixed(2)}%`; }
  kresli();
}

// ---------- části hodiny ----------
for (const [k, o] of Object.entries(OTAZKA)) $(`o-${k}`).innerHTML = o;
for (const [k, o] of Object.entries(VELICINY)) $(`v-${k}`).innerHTML = o;
for (const e of document.querySelectorAll('[data-znacka]')) e.innerHTML = ZNACKY[e.dataset.znacka];
$('p-konvice').innerHTML = KONVICE; $('p-zarovka').innerHTML = LEDZAROVKA;
{ const v = obvod({ rada: 'A', vedle: 'V' }); $('obr-zapis').innerHTML = obvod2d({ rada: 'A', vedle: 'V', i: v.i, jas: v.jas, popisy: { rada: 'v řadě', vedle: 'vedle' } }); }

function velikost() { if (model && S_MODELEM.includes(cast)) model.velikost(scena.clientWidth, scena.clientHeight); kresli(); }
let odkryto = 0;
const rizeni = spustHodinu({
  kroky,
  pri(id) {
    cast = id; odkryto = krokuVidet(id); hned = true;
    if (id === 'obvod') stav.sepnuto = odkryto > 4;
    if (id === 'pokus' || id === 'spatne') kroky[id].nove(stav[id].co);
    if (id === 'ohm') naOhm(odkryto);
    if (id === 'prace') naPraci(odkryto);
    if (S_MODELEM.includes(id)) { $(`misto-${id}`).append($('obr-model')); model?.rezim(id === 'mereni' || id === 'spatne' ? 'mereni' : 'obvod'); velikost(); }
    prekresli();
  },
  zmena(id) {
    const n = krokuVidet(id), jinak = n !== odkryto; odkryto = n;
    if (jinak && id === 'obvod') stav.sepnuto = n > 4;
    if (jinak && id === 'ohm') naOhm(n);
    if (jinak && id === 'prace') naPraci(n);
    prekresli();
  },
});
function naOhm(n) { Object.assign(stav.ohm, [{ u: 6, r: 6 }, { u: 6, r: 18 }, { u: 12, r: 6 }, { u: 12, r: 6 }][n]); }
function naPraci(n) { stav.cas.konvice = n > 0 ? STEJNE.konvice : 0; stav.cas.zarovka = n > 1 ? STEJNE.zarovka : n > 0 ? STEJNE.konvice : 0; }
for (const k of Object.values(kroky)) k.zmena = rizeni.obnov;
new ResizeObserver(velikost).observe(scena);
document.fonts.load('700 20px Lexend', 'AV+−0123456789,').catch(() => {}).then(() => { model?.prekresli(); kresli(); });
window.__hodina = { stav, model, obvod, proModel, POKUSY, SPATNE };
