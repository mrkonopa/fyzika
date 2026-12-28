import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList, pevne } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { NB, cislo, NUKLIDY, doba, zbyva, KONEC, projde, zbylyUhlik, OTZI, PRIKLADY } from './vypocet.js';
import { vytvorModel, PRUHY } from './model.js';
import { VECI, OBJEVY, DRUHY, VYUZITI, OCHRANA, znacka, rovnice, pronik2d, stineni2d, graf2d, jadra2d, premena2d, stari2d, davka2d, rada2d } from './schema.js';
import { OTAZKY } from './list.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement), barva = (n) => css.getPropertyValue(n).trim();
const klid = matchMedia('(prefers-reduced-motion: reduce)');
const POHLED = { premena: 'premena', pronika: 'pronika', polocas: 'jadra' }, S_MODELEM = Object.keys(POHLED);
const krokuVidet = (id) => new Set([...document.querySelectorAll(`#${id} [data-krok].odkryto`)].map((e) => +e.dataset.krok)).size;

// ---------- stav obrazovek ----------
const stav = { pre: { typ: 'alfa', hraje: false }, sti: { latka: 'olovo', cm: 0 }, pol: { nuklid: 'jod', x: 0, jede: false }, sta: 0 };
let cast = '', ceka = false, posledni = 0, odkryto = 0, hned = true;

let model = null;
try {
  model = vytvorModel($('platno'), { med: '#c9722c', kostra: barva('--m-kostra'), zem: barva('--m-zem'), inkoust: barva('--inkoust'), proud: barva('--proud'), kladny: barva('--kladny'), zaporny: barva('--zaporny'), neutron: '#6d7a88', gama: '#0f8a58', jadro: barva('--jadro'), stin: 0.16, expozice: 1, okoli: 0.55 });
} catch (e) {
  document.body.classList.add('bez-modelu');
}

// co ukazuje model na obrazovce, která je právě vidět
function zapojeni() {
  if (cast === 'premena') return { typ: stav.pre.typ, hraje: stav.pre.hraje };
  if (cast === 'pronika') return { pruhu: Math.min(PRUHY.length, krokuVidet(cast)) };
  return { polocasu: stav.pol.x };
}

// ---------- kreslení, jen když je proč ----------
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
const viditelny = (p) => (!p.dataset.kdy || krokuVidet(cast) >= +p.dataset.kdy) && (!p.dataset.typ || (p.dataset.typ === stav.pre.typ && (p.dataset.faze === 'po') === model.po()));
const napis = (id, t) => { if ($(id).innerHTML !== t) $(id).innerHTML = t; };
const RYCHLOST = 0.42; // kolik poločasů uběhne v modelu za sekundu
function snimek(cas) {
  ceka = false; const dt = Math.min(Math.max(cas - posledni, 0), 60) / 1000; posledni = cas; let jede = false;
  if (S_MODELEM.includes(cast)) {
    if (cast === 'polocas' && stav.pol.jede) { stav.pol.x = klid.matches ? KONEC : Math.min(KONEC, stav.pol.x + dt * RYCHLOST); if (stav.pol.x >= KONEC) stav.pol.jede = false; textyPolocasu(); jede = stav.pol.jede; }
    const z = zapojeni(); if (model) { model.ukaz(z, hned || klid.matches); jede = model.krok(dt, klid.matches) || jede; model.kresli(); umisti(model, cast, viditelny); } else nahrada(z);
  }
  hned = false; if (jede && !ceka && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) kresli(); });
const nahrada = (z) => napis('nahrada', { premena: premena2d, pronika: pronik2d, polocas: jadra2d }[cast](z).replace('class="schema', 'class="nahradni schema') + '<p>3D model se tady nespustil, místo něj je kresba.</p>');
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
model?.ovladani.addEventListener('change', kresli);

// ---------- ovládání ----------
const kroky = { list: pracovniList($('list'), OTAZKY) };
const posuvnik = (id, zmen) => $(id).addEventListener('input', (e) => { zmen(+e.target.value); prekresli(); }), vyber = (id, zmen) => $(id).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { zmen(b.dataset.h); prekresli(); } });
const prehraj = (typ) => { Object.assign(stav.pre, { typ, hraje: true }); model?.znovu(); };
vyber('pre-vyber', prehraj); $('pre-hraj').addEventListener('click', () => { prehraj(stav.pre.typ); prekresli(); });
vyber('sti-vyber', (h) => { stav.sti.latka = h; }); posuvnik('sti-d', (x) => { stav.sti.cm = x; });
vyber('pol-vyber', (h) => { stav.pol.nuklid = h; }); posuvnik('pol-x', (x) => { Object.assign(stav.pol, { x, jede: false }); });
$('pol-hraj').addEventListener('click', () => { const p = stav.pol; if (p.x >= KONEC) p.x = 0; p.jede = !p.jede; prekresli(); });
posuvnik('sta-r', (x) => { stav.sta = x; });

// ---------- přepsání textů podle stavu ----------
const dil = (id, x) => { const e = $(id); e.value = x; e.style.setProperty('--dil', (e.value - e.min) / (e.max - e.min)); };
const vybrano = (id, h) => { for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.h === h); };
const POPIS = {
  alfa: ['Přeměna alfa', 'Velké jádro vyhodí dva protony a dva neutrony najednou.', 'Nakreslený je uran 238.'],
  beta: ['Přeměna beta', 'Neutron se změní na proton. Vznikne při tom rychlý elektron a vyletí z jádra.', 'Nakreslený je uhlík 14. Vyletí i antineutrino, to tu chybí.'],
  gama: ['Záření gama', 'Jádro se zbaví přebytečné energie. Protony i neutrony mu zůstanou.', 'Nakreslené je baryum 137, které vzniklo z cesia 137.'],
  neutrony: ['Neutronové záření', 'Neutrony vyletují hlavně při štěpení velkých jader v reaktoru.', 'Nakreslený je uran 236, jedno z možných štěpení.'],
};
function textyPolocasu() {
  const { nuklid, x, jede } = stav.pol, n = NUKLIDY[nuklid]; vybrano('pol-vyber', nuklid); dil('pol-x', x); napis('pol-xv', doba(x * n.T, n.cas)); napis('pol-n', String(zbyva(x))); napis('obr-graf', graf2d(x));
  const t = jede ? 'Zastavit' : x >= KONEC ? 'Znovu' : 'Spustit čas'; if ($('pol-hraj').textContent !== t) $('pol-hraj').textContent = t;
}
function prekresli() {
  if (cast === 'premena') { const { typ, hraje } = stav.pre, [nadpis, co, pozn] = POPIS[typ]; vybrano('pre-vyber', typ); $('pre-hraj').textContent = hraje ? 'Přehrát znovu' : 'Přehrát přeměnu'; napis('pre-nadpis', nadpis); napis('pre-text', pevne(co)); napis('pre-rovnice', rovnice(typ)); napis('pre-pozn', pevne(pozn)); }
  if (cast === 'stineni') { const { latka, cm } = stav.sti; vybrano('sti-vyber', latka); dil('sti-d', cm); napis('sti-dv', `${cislo(cm)}${NB}cm`); const p = projde(latka, cm); napis('sti-p', p < 1 ? `méně než 1${NB}%` : `${cislo(p, p < 20 ? 1 : 0)}${NB}%`); napis('obr-stineni', stineni2d(latka, cm)); }
  if (cast === 'polocas') textyPolocasu();
  if (cast === 'nuklidy') $('nuk-tab').classList.toggle('odkryte', odkryto > 0);
  if (cast === 'stari') { dil('sta-r', stav.sta); napis('sta-rv', `${cislo(stav.sta, 0)}${NB}lety`); napis('sta-p', `${cislo(zbylyUhlik(stav.sta), 0)}${NB}%`); napis('obr-stari', stari2d(stav.sta, odkryto)); }
  if (cast === 'davka') napis('obr-davka', davka2d(odkryto > 0));
  $('legenda').textContent = pevne({ premena: 'Protony jsou červené, neutrony šedé, elektron modrý. Barvy jsou jen pro rozlišení.', pronika: 'Tloušťky ani velikosti nejsou ve správném poměru, barvy jsou jen pro rozlišení.', polocas: 'Oranžová jádra se ještě nepřeměnila, šedá už ano. Ve skutečnosti by počet trochu kolísal.' }[cast] || '');
  kresli();
}

// ---------- části hodiny, které se nemění ----------
for (const [p, o] of [['v', VECI], ['o', OBJEVY], ['d', DRUHY], ['u', VYUZITI], ['c', OCHRANA]]) for (const [k, k2] of Object.entries(o)) $(`${p}-${k}`).innerHTML = k2;
$('obr-znacka').innerHTML = znacka(); $('obr-zapis').innerHTML = pronik2d();
{ // délka pruhu jde po násobcích deseti, jinak by se krátké poločasy vedle uranu ztratily
  const vteriny = ({ T, cas }) => Math.log10(T * (cas === 'den' ? 1 : 365.25)), nej = vteriny(NUKLIDY.uran238);
  $('nuk-tab').innerHTML = `<div class="hlavicka"><span></span><span>nuklid</span><span>poločas přeměny</span><span>kde ho potkáš</span></div>${Object.values(NUKLIDY).map((n) => `<div><span class="znak"><span class="cis">${n.A}</span><span>${n.zn}</span><span class="cis">${n.Z}</span></span><b>${pevne(n.jmeno)}</b><span class="pas" data-krok="1"><i style="width:${(100 * vteriny(n) / nej).toFixed(1)}%"></i><b>${doba(n.T, n.cas)}</b></span><span>${pevne(n.kde)}</span></div>`).join('')}`;
}
$('poc-ulohy').innerHTML = PRIKLADY.map((u, i) => `<div class="priklad"><p>${pevne(u.otazka)}</p><div class="reseni" data-krok="${i + 1}">${rada2d(u)}<p class="radek"><span>${pevne(u.postup)}</span><b>${pevne(u.vysledek)}</b></p></div></div>`).join('');

function velikost() { if (model && S_MODELEM.includes(cast)) model.velikost(scena.clientWidth, scena.clientHeight); kresli(); }
function podleKroku(id, n) {
  if (id === 'premena') { if (n && n < 5) prehraj(PRUHY[n - 1]); else if (!n) Object.assign(stav.pre, { typ: 'alfa', hraje: false }); else prehraj('alfa'); }
  if (id === 'stineni') Object.assign(stav.sti, { latka: 'olovo', cm: [0, 0.7, 1.4, 1.4][n] });
  if (id === 'polocas') Object.assign(stav.pol, { nuklid: 'jod', x: [0, 0, 1, 2][n], jede: n === 1 });
  if (id === 'stari') stav.sta = [0, 0, 5700, 11400, OTZI][n];
}
const rizeni = spustHodinu({
  kroky,
  pri(id) {
    cast = id; odkryto = krokuVidet(id); hned = true; podleKroku(id, odkryto);
    if (S_MODELEM.includes(id)) { $(`misto-${id}`).append($('obr-model')); model?.pohled(POHLED[id]); velikost(); }
    prekresli();
  },
  zmena(id) { const n = krokuVidet(id); if (n !== odkryto) { odkryto = n; podleKroku(id, n); } prekresli(); },
});
for (const k of Object.values(kroky)) k.zmena = rizeni.obnov;
document.fonts.ready.then(() => { model?.prekresli(); kresli(); });
new ResizeObserver(velikost).observe(scena);
window.__hodina = { stav, model, zapojeni };
