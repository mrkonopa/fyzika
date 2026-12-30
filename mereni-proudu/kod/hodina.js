import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { MAXIMA, FREKVENCE, NEJVIC, okamzite, perioda, proud, vykon, efektivni, jas, porovnej, cislo } from './vypocet.js';
import { vytvorModel } from './model.js';
import { graf, osa, OTAZKA, vykonovy, zapojeni, dveZarovky, konvice } from './schema.js';
import { ULOHY, OTAZKY } from './list.js';
import { priklady } from './priklady.js';

const $ = (id) => document.getElementById(id), NB = '\u00a0';
const css = getComputedStyle(document.documentElement);
const barva = (n) => css.getPropertyValue(n).trim();
const REZIM = { model: 'mereni', porovnani: 'porovnani' };

// ---------- stav: maximum a frekvence zdroje, stejnosměrné napětí vpravo, čas na osciloskopu ----------
const stav = { um: 30, f: 50, uss: 10, t: 0.002 }, OKNO = 0.04, ZPOMALENI = 250;
let cast = '', jede = false, posledni = 0, ceka = false;

let model = null;
try {
  model = vytvorModel($('platno'), { kostra: barva('--m-kostra'), zem: barva('--m-zem'), pristroj: '#33404f', inkoust: barva('--inkoust'), proud: '#a3551a', napeti: '#1a5fc4', stin: 0.16, expozice: 1, okoli: 0.55 });
} catch (e) {
  document.body.classList.add('bez-modelu');
}
const uef = () => Math.round(efektivni(stav.um)), volty = (n, m = 1) => `${cislo(n, m)}${NB}V`;
const krokuVidet = (id) => new Set([...document.querySelectorAll(`#${id} [data-krok].odkryto`)].map((e) => +e.dataset.krok)).size;

// ---------- 3D model, kreslí se jen když je proč ----------
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
const kresli = () => { if (!ceka) { ceka = true; requestAnimationFrame(snimek); } };
function snimek(cas) {
  ceka = false;
  if (cast === 'osciloskop' && jede) {
    stav.t += Math.min(Math.max(cas - posledni, 0), 300) / 1000 / ZPOMALENI; posledni = cas;
    if (stav.t >= OKNO) { stav.t = OKNO; stuj(); }
    osciloskop(); if (jede) kresli();
  }
  if (!REZIM[cast]) return;
  const jasSt = jas(efektivni(stav.um)), jasSs = jas(stav.uss), u = String(uef()), i = cislo(proud(efektivni(stav.um)));
  if (model) {
    model.ukaz({ u, i, jasSt, jasSs, um: stav.um, uss: stav.uss, max: NEJVIC }); model.kresli(); umisti(model, cast);
  } else $('nahrada').innerHTML = `${cast === 'model' ? zapojeni({ jas: jasSt, u: `${u}${NB}V`, i: `${i}${NB}A` }) : dveZarovky(jasSt, jasSs, `maximum ${volty(stav.um)}`, volty(stav.uss))}<p>3D model se tady nespustil, místo něj je plošná kresba.</p>`;
}
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
model?.ovladani.addEventListener('change', kresli);

// ---------- osciloskop ----------
function osciloskop() {
  const n = krokuVidet('osciloskop'), ms = stav.t * 1000, u = okamzite(stav.um, stav.f, stav.t), T = perioda(stav.f);
  $('obr-osc').innerHTML = graf({ um: stav.um, f: stav.f, okno: OKNO, krok: 0.005, rozsah: NEJVIC, osaU: [...[10, 20, 30].flatMap((h) => [h, -h]).filter((h) => n < 4 || Math.abs(h - uef()) > 5).map((h) => ({ h, t: volty(h) })), ...(n > 3 ? [{ h: uef(), t: volty(uef()), ef: true }] : [])], perioda: n > 2 ? `${cislo(T * 1000)}${NB}ms` : '', bod: n > 0 ? stav.t : undefined, vyska: 500 });
  $('cas').value = ms; $('cas').style.setProperty('--dil', ms / 40); $('cas-h').textContent = `${cislo(ms)}${NB}ms`;
  $('h-u').textContent = volty(+u.toFixed(1) || 0); $('h-um').textContent = volty(stav.um); $('h-T').textContent = `${cislo(T * 1000)}${NB}ms`; $('h-Ts').textContent = `${cislo(T, 3)}${NB}s`; $('h-f').textContent = `${stav.f}${NB}Hz`; $('h-U').textContent = volty(uef());
  $('spust').setAttribute('aria-pressed', jede); $('spust-text').textContent = jede ? 'Zastavit' : 'Spustit';
}
function stuj() { jede = false; if (cast === 'osciloskop') osciloskop(); }
$('spust').addEventListener('click', () => { if (jede) return stuj(); if (stav.t >= OKNO) stav.t = 0; jede = true; posledni = performance.now(); osciloskop(); kresli(); });
$('cas').addEventListener('input', (e) => { jede = false; stav.t = e.target.value / 1000; osciloskop(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) stuj(); });

// ---------- pokus se žárovkami ----------
function pokus() {
  $('uss').value = stav.uss; $('uss').style.setProperty('--dil', stav.uss / NEJVIC); $('uss-h').textContent = volty(stav.uss); $('verdikt').textContent = porovnej(stav.uss, stav.um);
  $('st-l').textContent = `střídavé, maximum ${volty(stav.um)}`; $('st-p').textContent = `stejnosměrné ${volty(stav.uss)}`;
  document.querySelectorAll('.h-U').forEach((e) => { e.textContent = volty(uef()); });
}
$('uss').addEventListener('input', (e) => { stav.uss = +e.target.value; pokus(); kresli(); });

// ---------- výběr maxima a frekvence, na všech obrazovkách společný ----------
for (const misto of document.querySelectorAll('[data-volba]')) {
  const co = misto.dataset.volba;
  for (const h of co === 'um' ? MAXIMA : FREKVENCE) { const b = document.createElement('button'); b.type = 'button'; b.dataset.h = h; b.textContent = `${h}${NB}${co === 'um' ? 'V' : 'Hz'}`; b.addEventListener('click', () => { stav[co] = h; prekresli(); }); misto.append(b); }
}
function prekresli() {
  for (const b of document.querySelectorAll('[data-volba] button')) b.setAttribute('aria-pressed', stav[b.parentElement.dataset.volba] === +b.dataset.h);
  pokus(); if (cast === 'osciloskop') osciloskop(); kresli();
}

// ---------- části hodiny ----------
const KONVICE = [120, 230].map((u) => ({ u, i: 2000 / u }));
$('obr-otazka').innerHTML = OTAZKA; $('obr-historie').innerHTML = konvice(KONVICE); $('obr-zapis').innerHTML = zapojeni();
$('h-ztraty').textContent = cislo((KONVICE[0].i / KONVICE[1].i) ** 2); // ztráty ve vodiči: P = R · I²
const sit = () => { $('obr-sit').innerHTML = graf({ um: 325, f: 50, okno: 0.05, krok: 0.01, osaU: osa(krokuVidet('sit') > 1 ? 325 : 0, 230), perioda: krokuVidet('sit') > 2 ? `20${NB}ms` : '', vyska: 640 }); };
let nakresleno = -1; // překlopení kopců se přehraje jen jednou, ne při každém dalším kroku
const vykonKresba = (n) => { if (n !== nakresleno) { nakresleno = n; $('obr-proc').innerHTML = vykonovy(n); } };
const kroky = { list: pracovniList($('list'), ULOHY), list2: pracovniList($('list2'), OTAZKY), priklady: priklady($('priklady')) };

function velikost() { if (model && REZIM[cast]) model.velikost(scena.clientWidth, scena.clientHeight); kresli(); }
let odkryto = 0;
const rizeni = spustHodinu({
  kroky,
  pri(id) {
    jede = false; cast = id; odkryto = krokuVidet(id);
    if (REZIM[id]) { $(`misto-${id}`).append($('obr-model')); model?.rezim(REZIM[id]); velikost(); }
    prekresli();
  },
  zmena(id) {
    const n = krokuVidet(id);
    if (id === 'porovnani' && n === 1 && odkryto === 0) stav.uss = uef(); // výsledek se rovnou nastaví i na posuvníku
    odkryto = n;
    if (id === 'osciloskop') osciloskop(); else if (id === 'proc') vykonKresba(Math.min(n, 2)); else if (id === 'sit') sit(); else if (id === 'porovnani') { pokus(); kresli(); }
  },
});
for (const k of Object.values(kroky)) k.zmena = rizeni.obnov;
new ResizeObserver(velikost).observe(scena);
document.fonts.load('700 20px Lexend', 'VA~0').catch(() => {}).then(() => { model?.prekresli(); kresli(); });
window.__hodina = { stav, model, vykon };
