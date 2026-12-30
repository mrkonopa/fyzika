import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList, pevne } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { NB, cislo, VRSTVY, tiha, G, casOdraz, NAMERENO, JADRO, sedi, signal as spojeni, krajni, minuty, datum, DEN, dobaLetu } from './vypocet.js';
import { vytvorModel } from './model.js';
import { skok, ozvena, OSA, CERVENY, sila, signal, pruzkum, NEVIME } from './schema.js';
import { OTAZKY } from './list.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement), klid = matchMedia('(prefers-reduced-motion: reduce)'), S_MODELEM = ['glob', 'hora', 'vrstvy', 'srovnani', 'mesice'];
const krokuVidet = (id) => new Set([...document.querySelectorAll(`#${id} [data-krok].odkryto`)].map((e) => +e.dataset.krok)).size;

// ---------- stav obrazovek ----------
const DNES = Date.now(), { nejbliz, nejdal } = krajni(DNES), MISTA = ['olympus', 'marineris', 'cepicka', 'jezero'];
const stav = { misto: null, toci: !klid.matches, zvetseni: 1, rozlozeno: 0, vrstva: null, rj: 1200, tOzv: -1, m: 50, den: 0, faze: 0, mesice: 'mesice', tSkok: -1 };
let cast = '', ceka = false, posledni = 0, odkryto = 0, jede = null, jedeHora = null; // jede, jedeHora: kam posuvník sám dojede
const pohledNa = () => (cast === 'mesice' ? stav.mesice : cast);

let model = null;
try { model = vytvorModel($('platno')); } catch (e) { document.body.classList.add('bez-modelu'); }

// ---------- kreslení, jen když je proč ----------
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
const viditelny = (p) => {
  const k = p.dataset.kotva;
  if (cast === 'glob') return model.videt(k) && !(model.letiNekam() && stav.misto) && (!stav.misto || stav.misto === k);
  if (cast === 'vrstvy') return stav.rozlozeno > 0.75;
  return !p.dataset.typ || p.dataset.typ === stav.mesice;
};
const napis = (id, t) => { if ($(id).innerHTML !== t) $(id).innerHTML = t; };
const posun = (ted, cil, krok) => (klid.matches || Math.abs(cil - ted) <= krok ? cil : ted + Math.sign(cil - ted) * krok);
function snimek(cas) {
  ceka = false; const dt = Math.min(Math.max(cas - posledni, 0), 100) / 1000; posledni = cas; let dal = false;
  if (S_MODELEM.includes(cast)) {
    if (cast === 'vrstvy' && jede !== null) { stav.rozlozeno = posun(stav.rozlozeno, jede, dt / 1.8); if (stav.rozlozeno === jede) jede = null; else dal = true; dilRozlozeni(); }
    if (cast === 'hora' && jedeHora !== null) { stav.zvetseni = posun(stav.zvetseni, jedeHora, dt * 3); if (stav.zvetseni === jedeHora) jedeHora = null; else dal = true; dilHory(); }
    if (model) {
      if (cast === 'glob' && model.letiNekam()) dal = model.krokLetu(dt, klid.matches) || dal;
      if (stav.toci && ['glob', 'srovnani', 'mesice'].includes(cast) && !(cast === 'glob' && stav.misto)) { model.otoc(dt); dal = true; }
      model.ukaz({ rozlozeno: stav.rozlozeno, zvetseni: stav.zvetseni, cesko: cast === 'hora' && odkryto >= 2, vrstva: stav.vrstva, jede: cast === 'vrstvy' && dal });
      model.kresli(); umisti(model, cast, viditelny);
    } else nahrada();
  }
  if (cast === 'otazka' && stav.tSkok >= 0) { const k = dobaLetu('mars'); stav.tSkok = klid.matches ? k / 2 : stav.tSkok + dt; if (klid.matches || stav.tSkok >= k + 0.25) stav.tSkok = -2; else dal = true; kresbaSkok(); }
  if (cast === 'ozvena' && stav.tOzv >= 0) { stav.tOzv = klid.matches ? OSA.max : stav.tOzv + dt * 230; if (stav.tOzv >= OSA.max) stav.tOzv = -2; else dal = true; kresbaOzvena(); }
  if (cast === 'signal' && !klid.matches) { stav.faze = (stav.faze + dt / (3 + spojeni(kdy()).d / 60)) % 1; dal = true; kresbaSignal(); }
  if (dal && !ceka && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) kresli(); });
const OBRAZKY = { glob: 'glob', hora: 'hora', vrstvy: 'vrstvy', srovnani: 'srovnani', mesice: 'mesice' };
const nahrada = () => napis('nahrada', `<img class="nahradni" src="data/nahled-${OBRAZKY[cast]}.webp" alt=""><p>3D model se tady nespustil, místo něj je obrázek.</p>`);
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (cast === 'glob') { stav.misto = null; } if (model) { model.vychozi(); prekresli(); } });
model?.ovladani.addEventListener('change', kresli);

// ---------- ovládání ----------
const kroky = { list: pracovniList($('list'), OTAZKY) };
const klik = (id, fce) => $(id).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { fce(b.dataset.h); prekresli(); } });
const let_ = (h) => { stav.misto = h; model?.let(h); }, kdy = () => DNES + stav.den * DEN;
klik('glo-mista', let_);
const tocit = (id) => $(id).addEventListener('click', () => { if (cast === 'glob' && stav.misto) { stav.misto = null; stav.toci = true; model?.vychozi(); } else stav.toci = !stav.toci; prekresli(); });
for (const id of ['glo-toci', 'sro-toci', 'mes-toci']) tocit(id);
$('hor-z').addEventListener('input', (e) => { stav.zvetseni = +e.target.value; jedeHora = null; prekresli(); });
$('vrs-r').addEventListener('input', (e) => { stav.rozlozeno = +e.target.value / 100; jede = null; prekresli(); });
klik('vrs-vyber', (h) => { stav.vrstva = stav.vrstva === h ? null : h; if (stav.vrstva && stav.rozlozeno < 1) jede = 1; });
$('ozv-r').addEventListener('input', (e) => { stav.rj = +e.target.value; stav.tOzv = -2; prekresli(); });
$('ozv-start').addEventListener('click', () => { stav.tOzv = 0; prekresli(); });
$('sil-m').addEventListener('input', (e) => { stav.m = +e.target.value; prekresli(); });
$('sig-d').addEventListener('input', (e) => { stav.den = +e.target.value; prekresli(); });
klik('sig-kdy', (h) => { stav.den = { dnes: 0, nejbliz, nejdal }[h]; });
klik('mes-vyber', (h) => { stav.mesice = h; model?.pohled(h); });

// ---------- texty ----------
const dil = (id, x) => { const e = $(id); e.value = x; e.style.setProperty('--dil', (e.value - e.min) / (e.max - e.min)); };
const vybrano = (id, h) => { for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.h === h); };
const GLOB = {
  '': ['Skutečný povrch', 'Model je potažený mapou ze snímků sond Viking a hory na něm jsou podle naměřených výšek. Mars máme zmapovaný celý.'],
  olympus: ['Olympus Mons', 'Největší sopka ve Sluneční soustavě. Dnes nesoptí. Vpravo od ní stojí v řadě tři další obří sopky.'],
  marineris: ['Valles Marineris', 'Soustava kaňonů dlouhá asi 4 000 km. To je asi jako z Prahy do Astany v Kazachstánu. Hluboká je až 7 km.'],
  cepicka: ['Polární čepička', 'Je z vodního ledu. V zimě na ni napadne ještě vrstva suchého ledu, tedy zmrzlého oxidu uhličitého.'],
  jezero: ['Kráter Jezero', 'Kdysi v něm opravdu bylo jezero. V únoru 2021 tu přistálo vozítko Perseverance a hledá stopy dávného života.'],
};
const VRS = {
  '': ['Rozlož si Mars', 'Klepni na vrstvu a dozvíš se, co o ní víme. Šrafované vrstvy ještě nejsou jisté.', ''],
  kura: ['Kůra', 'Tvrdá slupka z hornin. V průměru je silná 24 až 72 km, na modelu jsme zvolili 50 km.', '<b>Jak to víme:</b> sonda InSight zachytila otřesy, které se odrazily od jejího spodku.'],
  plast: ['Plášť', 'Horká, ale pevná hornina. Tvoří většinu Marsu.', '<b>Jak to víme:</b> otřesy jím procházejí a podle toho, jak rychle, se pozná, z čeho je.'],
  tavenina: ['Roztavený kámen?', 'Nejspíš tu je asi 150 km silná vrstva roztavené horniny. Přišly na ni dvě studie v roce 2023.', '<b>Není to jisté:</b> vychází z výpočtů, které líp sedí k naměřeným časům vln.'],
  jadro: ['Tekuté jádro', 'Roztavené železo s příměsí lehčích prvků, třeba síry. Sahá asi do poloviny Marsu.', '<b>Jak to víme:</b> jeden druh vln tekutinou neprojde a odrazí se.'],
  vnitrni: ['Pevný střed?', 'Úplně uprostřed je možná pevná koule o poloměru asi 600 km. Popsala ji studie z roku 2025.', '<b>Není to jisté:</b> starší výzkumy ji nenašly.'],
};
const LEGENDA = { glob: 'Barvy jsou přibližné, nerovnosti zvýrazněné.', hora: 'Skutečné výšky naměřila laserem sonda Mars Global Surveyor.', vrstvy: 'Tloušťky jsou ve správném poměru, barvy jen pro rozlišení.', srovnani: 'Velikosti jsou ve správném poměru, vzdálenost ne.', mesice: 'Phobos má skutečný tvar, Deimos zjednodušený. Pruhovaná místa v mapě chybí.', drahy: 'Vzdálenosti jsou ve správném poměru, měsíce jsou zvětšené.' };
const dilRozlozeni = () => { dil('vrs-r', Math.round(stav.rozlozeno * 100)); napis('vrs-rv', `${Math.round(stav.rozlozeno * 100)}${NB}%`); };
const dilHory = () => { dil('hor-z', stav.zvetseni); napis('hor-zv', stav.zvetseni === 1 ? 'skutečná' : `${cislo(stav.zvetseni, stav.zvetseni % 1 ? 1 : 0)}krát`); };
const kresbaSkok = () => napis('obr-skok', skok(stav.tSkok >= 0 ? stav.tSkok : stav.tSkok === -2 ? null : -1));
const kresbaOzvena = () => { napis('obr-ozvena', ozvena(stav.rj, stav.tOzv >= 0 ? stav.tOzv : stav.tOzv === -2 ? null : 0, odkryto >= 1, odkryto >= 1 && sedi(stav.rj))); $('ozv-start').disabled = stav.tOzv >= 0; };
const kresbaSignal = () => napis('obr-signal', signal(kdy(), klid.matches ? 0.5 : stav.faze));

function prekresli() {
  if (cast === 'otazka') { $('otazka').classList.toggle('znam', odkryto > 0); kresbaSkok(); }
  if (cast === 'glob') { const [n, t] = GLOB[stav.misto || '']; napis('glo-nadpis', n); napis('glo-text', pevne(t)); vybrano('glo-mista', stav.misto); $('glo-toci').textContent = stav.misto ? 'Zpátky na celý Mars' : stav.toci ? 'Zastavit' : 'Otáčet'; }
  if (cast === 'hora') dilHory();
  if (cast === 'vrstvy') { dilRozlozeni(); for (const p of scena.querySelectorAll('[data-v=vrstvy]')) p.classList.toggle('je', p.dataset.typ === stav.vrstva); vybrano('vrs-vyber', stav.vrstva); const [n, t, j] = VRS[stav.vrstva || '']; napis('vrs-nadpis', n); napis('vrs-text', pevne(t)); napis('vrs-jak', pevne(j)); }
  if (cast === 'ozvena') { dil('ozv-r', stav.rj); napis('ozv-rv', `${cislo(stav.rj)}${NB}km`); napis('ozv-text', pevne(sedi(stav.rj) ? `<b class="gama">Sedí!</b> Vlny se odrážejí asi ${cislo(stav.rj)} km od středu. Je to jádro i s roztavenou vrstvou.` : `Ozvěna by přišla za ${minuty(casOdraz(stav.rj))}, ale zachycená ozvěna přišla za ${minuty(NAMERENO)}. Jádro musí být <b>${stav.rj < JADRO ? 'větší' : 'menší'}</b>.`)); kresbaOzvena(); }
  if (cast === 'sila') { dil('sil-m', stav.m); napis('sil-mv', `${stav.m}${NB}kg`); for (const [id, k] of [['sil-z', 'zeme'], ['sil-r', 'mars']]) napis(id, `<span>${stav.m}${NB}kg · ${cislo(G[k], k === 'mars' ? 1 : 0)}${NB}N/kg = <b>${cislo(tiha(stav.m, k), tiha(stav.m, k) % 1 > 0.01 && tiha(stav.m, k) % 1 < 0.99 ? 1 : 0)}${NB}N</b></span>`); napis('obr-sila', sila(stav.m)); }
  if (cast === 'signal') { dil('sig-d', stav.den); napis('sig-datum', datum(kdy())); napis('sig-dv', ''); const { d, s } = spojeni(kdy()); napis('sig-s', `${cislo(d)}${NB}mil.${NB}km`); napis('sig-t', minuty(s)); vybrano('sig-kdy', { 0: 'dnes', [nejbliz]: 'nejbliz', [nejdal]: 'nejdal' }[stav.den]); kresbaSignal(); }
  if (cast === 'mesice') vybrano('mes-vyber', stav.mesice);
  for (const id of ['sro-toci', 'mes-toci']) $(id).textContent = stav.toci ? 'Zastavit' : cast === 'mesice' && stav.mesice === 'drahy' ? 'Pustit' : 'Otáčet';
  for (const id of ['glo-toci', 'sro-toci', 'mes-toci']) $(id).style.visibility = model ? '' : 'hidden';
  for (const id of ['hor-z', 'vrs-r']) $(id).parentElement.style.visibility = model ? '' : 'hidden';
  if (cast === 'pruzkum') napis('obr-pruzkum', pruzkum(odkryto));
  if (S_MODELEM.includes(cast)) $('legenda').textContent = pevne(LEGENDA[pohledNa()]);
  kresli();
}

// ---------- části hodiny, které se nemění ----------
$('vrs-vyber').innerHTML = VRSTVY.map((q) => `<button type="button" data-h="${q.id}" class="${q.jiste ? '' : 'nejiste'}" style="--c:#${q.barva.toString(16).padStart(6, '0')}"><i></i>${q.nazev}</button>`).join('');
for (const [k, o] of Object.entries(CERVENY)) $(`c-${k}`).innerHTML = o;
for (const [k, o] of Object.entries(NEVIME)) $(`n-${k}`).innerHTML = o;
$('obr-zapis').innerHTML = '<img src="data/nahled-glob.webp" alt="Mars">';

function velikost() { if (model && S_MODELEM.includes(cast) && scena.clientWidth) { const m = stav.misto; model.velikost(scena.clientWidth, scena.clientHeight); if (cast === 'glob' && m) { model.let(m); model.krokLetu(0, true); } } kresli(); }
function podleKroku(id, n) {
  if (id === 'otazka') stav.tSkok = n ? 0 : -1;
  if (id === 'glob') { if (n) let_(MISTA[n - 1]); else { stav.misto = null; stav.toci = !klid.matches; model?.vychozi(); } }
  if (id === 'hora') { if (!n) { stav.zvetseni = 1; jedeHora = null; } else jedeHora = n === 1 ? 5 : 3; }
  if (id === 'vrstvy') { if (!n) { stav.rozlozeno = 0; stav.vrstva = null; jede = null; } else { jede = 1; stav.vrstva = n === 1 ? null : VRSTVY[n - 2].id; } }
  if (id === 'ozvena') { if (!n) { stav.tOzv = 0; stav.rj = 1200; } if (n >= 2) { stav.rj = JADRO; if (n === 2) stav.tOzv = 0; } else if (n === 1) { stav.rj = 1200; stav.tOzv = -2; } }
  if (id === 'signal') stav.den = [0, nejbliz, nejdal, nejdal][n];
  if (id === 'mesice') { const h = n >= 3 ? 'drahy' : 'mesice'; if (h !== stav.mesice) { stav.mesice = h; model?.pohled(h); } }
}
const rizeni = spustHodinu({
  kroky,
  pri(id) {
    cast = id; odkryto = krokuVidet(id);
    if (S_MODELEM.includes(id)) { $(`misto-${id}`).append($('obr-model')); podleKroku(id, odkryto); model?.pohled(pohledNa()); velikost(); if (id === 'glob' && stav.misto) { model?.let(stav.misto); model?.krokLetu(0, true); } } else podleKroku(id, odkryto);
    prekresli();
  },
  zmena(id) { const n = krokuVidet(id); if (n !== odkryto) { odkryto = n; podleKroku(id, n); } prekresli(); },
});
for (const k of Object.values(kroky)) k.zmena = rizeni.obnov;
document.fonts.ready.then(() => { model?.prekresli(); kresli(); });
new ResizeObserver(velikost).observe(scena);
window.__hodina = { stav, model, nejbliz, nejdal };
