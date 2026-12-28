import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList, pevne } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { NB, cislo, ROKY, vykonPo, KONEC, STROP } from './vypocet.js';
import { vytvorModel, hloubka } from './model.js';
import { elektrarny, NEVYHODY, CESTA, kontejner2d, uloziste2d, bariery2d, zbytky, osa, CERNOBYL, reaktor2, graf, FUKUSIMA, MY, obeti, zapisKresba } from './schema.js';
import { OTAZKY } from './list.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement), barva = (n) => css.getPropertyValue(n).trim();
const klid = matchMedia('(prefers-reduced-motion: reduce)'), S_MODELEM = ['uloziste'];
const krokuVidet = (id) => new Set([...document.querySelectorAll(`#${id} [data-krok].odkryto`)].map((e) => +e.dataset.krok)).size;

// ---------- stav obrazovek ----------
const stav = { co: 'kontejner', posun: 0, roky: 0, t: 0, bezi: false };
let cast = '', ceka = false, posledni = 0, odkryto = 0, jede = null; // jede: kam se posuvník sám dojede

let model = null;
try {
  model = vytvorModel($('platno'), { med: '#c9722c', kostra: barva('--m-kostra'), zem: barva('--m-zem'), inkoust: barva('--inkoust'), proud: barva('--proud'), jadro: barva('--jadro'), stin: 0.16, expozice: 1, okoli: 0.55 });
} catch (e) {
  document.body.classList.add('bez-modelu');
}

// ---------- kreslení, jen když je proč ----------
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
const viditelny = (p) => p.dataset.typ === stav.co;
const napis = (id, t) => { if ($(id).innerHTML !== t) $(id).innerHTML = t; };
function snimek(cas) {
  ceka = false; const dt = Math.min(Math.max(cas - posledni, 0), 100) / 1000; posledni = cas; let dal = false;
  if (cast === 'uloziste') {
    if (jede !== null) { const d = jede - stav.posun; stav.posun = klid.matches || Math.abs(d) < dt / 4 ? jede : stav.posun + Math.sign(d) * dt / 4; if (stav.posun === jede) jede = null; else dal = true; textyUloziste(); }
    if (model) { model.ukaz(stav.posun); model.kresli(); umisti(model, cast, viditelny); } else nahrada();
  }
  if (cast === 'voda' && stav.bezi) { stav.t = klid.matches ? KONEC : Math.min(KONEC, stav.t + dt); if (stav.t >= KONEC) stav.bezi = false; else dal = true; textyVody(); }
  if (dal && !ceka && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) kresli(); });
const nahrada = () => napis('nahrada', { kontejner: () => kontejner2d(stav.posun), uloziste: () => uloziste2d(stav.posun), zblizka: () => bariery2d() }[stav.co]().replace('class="schema', 'class="nahradni schema') + '<p>3D model se tady nespustil, místo něj je kresba.</p>');
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
model?.ovladani.addEventListener('change', kresli);

// ---------- ovládání ----------
const kroky = { list: pracovniList($('list'), OTAZKY) };
const ukazCo = (co) => { stav.co = co; stav.posun = 0; jede = null; model?.pohled(co); };
$('ulo-vyber').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { ukazCo(b.dataset.h); prekresli(); } });
$('ulo-p').addEventListener('input', (e) => { stav.posun = +e.target.value / 100; jede = null; prekresli(); });
$('sta-r').addEventListener('input', (e) => { stav.roky = +e.target.value; prekresli(); });
$('vod-start').addEventListener('click', () => { Object.assign(stav, { t: 0, bezi: true }); prekresli(); });

// ---------- přepsání textů podle stavu ----------
const dil = (id, x) => { const e = $(id); e.value = x; e.style.setProperty('--dil', (e.value - e.min) / (e.max - e.min)); };
const vybrano = (id, h) => { for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.h === h); };
const POPIS = {
  kontejner: ['Otevřít víka', 'Kontejner v suchém skladu', 'Je asi 4 metry vysoký a plný váží přes 100 tun. Tlustá litinová stěna zadrží záření, palivo chladí jen vzduch kolem.', (t) => `${Math.round(t * 100)}${NB}%`],
  uloziste: ['Cesta kontejneru', 'Hlubinné úložiště', 'Kontejnery pojedou šachtou <b>asi 500 metrů</b> pod zem a skončí ve vrtech v pevné skále.', (t) => `${cislo(Math.round(hloubka(t) / 10) * 10, 0)}${NB}m`],
  zblizka: ['Rozložit vrstvy', 'Tři vrstvy ochrany', 'Palivo obklopí <b>ocelový obal</b>, kolem něj <b>jíl</b>, který nepropustí vodu, a nakonec <b>skála</b>.', (t) => `${Math.round(t * 100)}${NB}%`],
};
const LEGENDA = { kontejner: 'Podle typu používaného v Dukovanech, vnitřek je zjednodušený.', uloziste: 'Kontejnery a stavby jsou proti hloubce hodně zvětšené.', zblizka: 'Tloušťky vrstev nejsou ve správném poměru.' };
function textyUloziste() { dil('ulo-p', Math.round(stav.posun * 100)); napis('ulo-pv', POPIS[stav.co][3](stav.posun)); }
const procenta = (x) => (x >= STROP ? `přes ${cislo(STROP, 0)}${NB}%` : `${cislo(x, 0)}${NB}%`);
function textyVody() { for (const typ of ['vver', 'rbmk']) { const v = vykonPo(typ, stav.t), ted = stav.t > 0 || stav.bezi ? v : 100; napis(`vod-${typ}`, reaktor2(typ, ted)); napis(`vod-${typ}v`, procenta(ted)); } napis('vod-graf', graf(stav.t)); $('vod-start').disabled = stav.bezi; }
function prekresli() {
  if (cast === 'uloziste') { const [posuv, n, t] = POPIS[stav.co]; vybrano('ulo-vyber', stav.co); napis('ulo-nadpis', pevne(n)); napis('ulo-text', pevne(t)); $('ulo-p').previousElementSibling.previousElementSibling.textContent = posuv; $('ulo-p').parentElement.style.visibility = !model && stav.co === 'zblizka' ? 'hidden' : ''; $('legenda').textContent = pevne(LEGENDA[stav.co]); textyUloziste(); }
  if (cast === 'stari') { const r = ROKY[stav.roky]; dil('sta-r', stav.roky); napis('sta-rv', r ? `${cislo(r, 0)}${NB}let` : 'hned po vyjmutí'); napis('obr-stari', zbytky(r)); }
  if (cast === 'osa') napis('obr-osa', osa(Math.min(4, odkryto)));
  if (cast === 'umrti') napis('obr-umrti', obeti(Math.min(3, odkryto)));
  if (cast === 'otazka') $('otazka').classList.toggle('znam', odkryto > 0);
  if (cast === 'voda') textyVody();
  kresli();
}

// ---------- části hodiny, které se nemění ----------
for (const [p, o] of [['n', NEVYHODY], ['c', CESTA], ['k', CERNOBYL], ['f', FUKUSIMA], ['m', MY]]) for (const [k, k2] of Object.entries(o)) $(`${p}-${k}`).innerHTML = k2;
$('obr-elektrarny').innerHTML = elektrarny(); $('obr-zapis').innerHTML = zapisKresba();

function velikost() { if (model && S_MODELEM.includes(cast)) model.velikost(scena.clientWidth, scena.clientHeight); kresli(); }
function podleKroku(id, n) {
  if (id === 'uloziste') { ukazCo(['kontejner', 'kontejner', 'uloziste', 'zblizka', 'uloziste'][n]); if (n === 4) stav.posun = 1; else if (n) jede = 1; }
  if (id === 'stari') stav.roky = [0, 4, 7, 7][n];
  if (id === 'voda') Object.assign(stav, { t: 0, bezi: n >= 3 });
}
const rizeni = spustHodinu({
  kroky,
  pri(id) {
    cast = id; odkryto = krokuVidet(id); podleKroku(id, odkryto);
    if (S_MODELEM.includes(id)) { $(`misto-${id}`).append($('obr-model')); velikost(); }
    prekresli();
  },
  zmena(id) { const n = krokuVidet(id); if (n !== odkryto) { odkryto = n; podleKroku(id, n); } prekresli(); },
});
for (const k of Object.values(kroky)) k.zmena = rizeni.obnov;
document.fonts.ready.then(() => { model?.prekresli(); kresli(); });
new ResizeObserver(velikost).observe(scena);
window.__hodina = { stav, model };
