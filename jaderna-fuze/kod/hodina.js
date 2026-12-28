import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList, pevne } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { NB, START, RYCHLOST, krokSrazky } from './vypocet.js';
import { vytvorModel } from './model.js';
import { HVEZDA, reakce, srazka, teploty, tokamak2d, pole2d, OHREV, ELEKTRINA, HISTORIE, iter, CESKO, zapisKresba } from './schema.js';
import { OTAZKY } from './list.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement), barva = (n) => css.getPropertyValue(n).trim();
const klid = matchMedia('(prefers-reduced-motion: reduce)'), POHLED = { tokamak: 'stroj', pole: 'pole' };
const krokuVidet = (id) => new Set([...document.querySelectorAll(`#${id} [data-krok].odkryto`)].map((e) => +e.dataset.krok)).size;

// ---------- stav obrazovek ----------
const stav = { cast: 'vse', posun: 0, co: 'civky', leti: !klid.matches, rychlost: 20, srazka: { r: START, v: 0, stav: 'ceka' } };
let cast = '', ceka = false, posledni = 0, odkryto = 0, jede = null; // jede: kam se rozkládání samo dojede

let model = null;
try {
  model = vytvorModel($('platno'), { med: '#c9722c', kostra: barva('--m-kostra'), zem: barva('--m-zem'), inkoust: barva('--inkoust'), proud: barva('--proud'), jadro: barva('--jadro'), stin: 0.14, expozice: 1, okoli: 0.55 });
} catch (e) {
  document.body.classList.add('bez-modelu');
}

// ---------- kreslení, jen když je proč ----------
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
const viditelny = (p) => (cast === 'tokamak' ? stav.cast === 'vse' || p.dataset.typ === stav.cast : p.dataset.typ === stav.co);
const napis = (id, t) => { if ($(id).innerHTML !== t) $(id).innerHTML = t; };
function snimek(cas) {
  ceka = false; const dt = Math.min(Math.max(cas - posledni, 0), 100) / 1000; posledni = cas; let dal = false;
  if (POHLED[cast]) {
    if (cast === 'tokamak' && jede !== null) { const d = jede - stav.posun; stav.posun = klid.matches || Math.abs(d) < dt / 2.5 ? jede : stav.posun + (Math.sign(d) * dt) / 2.5; if (stav.posun === jede) jede = null; else dal = true; dil('tok-p', Math.round(stav.posun * 100)); napis('tok-pv', `${Math.round(stav.posun * 100)}${NB}%`); }
    const bezi = cast === 'pole' && stav.co === 'spolu' && stav.leti; if (bezi) { model?.krok(dt); dal = !!model; }
    if (model) { model.ukaz(stav); model.kresli(); umisti(model, cast, viditelny); } else nahrada();
  }
  if (cast === 'odpor' && ['leti', 'odraz'].includes(stav.srazka.stav)) {
    let s = stav.srazka; if (klid.matches) for (let i = 0; i < 4000 && !hotovo(s); i++) s = krokSrazky(s, 0.01); else s = krokSrazky(s, dt * 2.2);
    stav.srazka = s; dal = !hotovo(s); textySrazky();
  }
  if (dal && !ceka && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
}
const hotovo = (s) => s.stav === 'slouceno' || (s.stav === 'odraz' && s.r >= START);
document.addEventListener('visibilitychange', () => { if (!document.hidden) kresli(); });
const nahrada = () => napis('nahrada', (cast === 'tokamak' ? tokamak2d(stav.cast) : pole2d(stav.co)).replace('class="schema', 'class="nahradni schema') + '<p>3D model se tady nespustil, místo něj je kresba.</p>');
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
model?.ovladani.addEventListener('change', kresli);

// ---------- ovládání ----------
const kroky = { list: pracovniList($('list'), OTAZKY) };
$('tok-vyber').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { stav.cast = b.dataset.h; prekresli(); } });
$('tok-p').addEventListener('input', (e) => { stav.posun = +e.target.value / 100; jede = null; prekresli(); });
$('pol-vyber').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { stav.co = b.dataset.h; prekresli(); } });
$('pol-bezi').addEventListener('click', () => { stav.leti = !stav.leti; prekresli(); });
$('odp-v').addEventListener('input', (e) => { stav.rychlost = +e.target.value; if (!['leti', 'odraz'].includes(stav.srazka.stav) || hotovo(stav.srazka)) stav.srazka = { r: START, v: 0, stav: 'ceka' }; prekresli(); });
const vystrel = () => { stav.srazka = { r: START, v: RYCHLOST(stav.rychlost), stav: 'leti' }; };
$('odp-start').addEventListener('click', () => { vystrel(); prekresli(); });

// ---------- přepsání textů podle stavu ----------
const dil = (id, x) => { const e = $(id); e.value = x; e.style.setProperty('--dil', (e.value - e.min) / (e.max - e.min)); };
const vybrano = (id, h) => { for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.h === h); };
const CASTI = {
  vse: ['Celý tokamak', 'Prstenec plazmatu uvnitř komory, kolem něj cívky. ' + (model ? 'Vpředu je kus odříznutý, aby bylo vidět dovnitř.' : 'Kresba ukazuje řez.')],
  plazma: ['Plazma', 'Plyn tak horký, že se <b>elektrony odtrhly od jader</b>. I ve velkém tokamaku ho je jen pár gramů.'],
  komora: ['Komora', 'Ocelová nádoba ve tvaru pneumatiky. Je v ní <b>skoro vakuum</b>, aby plazma nic nechladilo.'],
  civky: ['Cívky', 'Silné <b>elektromagnety</b> kolem komory. Největší tokamaky je chladí na −269 °C, pak vedou proud bez odporu.'],
};
const POLE = {
  civky: ['Pole cívek', 'Cívky kolem prstence vytvoří pole, které běží <b>dokola</b>. Samo ale nestačí, plazma by pomalu uniklo.'],
  proud: ['Pole proudu', 'Plazma vede proud. Kolem proudu vzniká další pole, stejně jako <b>kolem drátu</b>.'],
  spolu: ['Obě pole dohromady', 'Siločáry se ovíjejí jako <b>pruhy na lízátku</b>. Jádra krouží kolem nich a ke stěně se nedostanou.'],
};
const LEGENDA = { tokamak: 'Zjednodušený model, díly navíc jsou vynechané.', pole: 'Šipky ukazují směr pole, červené dohodnutý směr proudu.' };
const RYCHLE = (x) => (x < 25 ? 'pomalu' : x < 50 ? 'rychleji' : x < 80 ? 'velmi rychle' : 'nejrychleji');
function textySrazky() {
  const s = stav.srazka, h = hotovo(s); napis('obr-srazka', srazka(s)); $('odp-start').disabled = ['leti', 'odraz'].includes(s.stav) && !h;
  napis('odp-text', s.stav === 'slouceno' ? 'Jádra se sloučila.' : s.stav === 'odraz' ? 'Odrazila se.' : s.stav === 'leti' ? 'Letí proti sobě.' : pevne('Zkus to pomalu a pak rychle.'));
}
function prekresli() {
  if (cast === 'tokamak') { vybrano('tok-vyber', stav.cast); const [n, t] = CASTI[stav.cast]; napis('tok-nadpis', n); napis('tok-text', pevne(t)); dil('tok-p', Math.round(stav.posun * 100)); napis('tok-pv', `${Math.round(stav.posun * 100)}${NB}%`); $('tok-p').parentElement.style.visibility = model ? '' : 'hidden'; }
  if (cast === 'pole') { vybrano('pol-vyber', stav.co); const [n, t] = POLE[stav.co]; napis('pol-nadpis', n); napis('pol-text', pevne(t)); $('pol-bezi').textContent = stav.leti ? 'Zastavit jádra' : 'Pustit jádra'; $('pol-bezi').style.visibility = model && stav.co === 'spolu' ? '' : 'hidden'; }
  if (POHLED[cast]) $('legenda').textContent = pevne(LEGENDA[cast]);
  if (cast === 'odpor') { dil('odp-v', stav.rychlost); napis('odp-vv', RYCHLE(stav.rychlost)); textySrazky(); }
  if (cast === 'reakce') napis('obr-reakce', reakce(Math.min(3, odkryto)));
  if (cast === 'otazka') napis('obr-teploty', teploty(Math.min(3, odkryto)));
  if (cast === 'iter') napis('obr-iter', iter(Math.min(2, odkryto)));
  kresli();
}

// ---------- části hodiny, které se nemění ----------
for (const [p, o] of [['h', HVEZDA], ['o', OHREV], ['e', ELEKTRINA], ['t', HISTORIE], ['c', CESKO]]) for (const [k, k2] of Object.entries(o)) $(`${p}-${k}`).innerHTML = k2;
$('obr-zapis').innerHTML = zapisKresba();

function velikost() { if (model && POHLED[cast]) model.velikost(scena.clientWidth, scena.clientHeight); kresli(); }
function podleKroku(id, n) {
  if (id === 'tokamak') { stav.cast = ['vse', 'plazma', 'komora', 'civky', 'vse'][n]; if (n < 4) { stav.posun = 0; jede = null; } else jede = 1; }
  if (id === 'pole') stav.co = ['civky', 'civky', 'proud', 'spolu', 'spolu'][n];
  if (id === 'odpor') { stav.rychlost = [20, 20, 90, 90][n]; if (n === 1 || n === 2) vystrel(); else if (!n) stav.srazka = { r: START, v: 0, stav: 'ceka' }; }
}
const rizeni = spustHodinu({
  kroky,
  pri(id) {
    cast = id; odkryto = krokuVidet(id); podleKroku(id, odkryto);
    if (POHLED[id]) { $(`misto-${id}`).append($('obr-model')); model?.pohled(POHLED[id]); velikost(); }
    prekresli();
  },
  zmena(id) { const n = krokuVidet(id); if (n !== odkryto) { odkryto = n; podleKroku(id, n); } prekresli(); },
});
for (const k of Object.values(kroky)) k.zmena = rizeni.obnov;
document.fonts.ready.then(() => { model?.prekresli(); kresli(); });
new ResizeObserver(velikost).observe(scena);
window.__hodina = { stav, model };
