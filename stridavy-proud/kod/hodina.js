import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { FREKVENCE, POMALU, CITLIVE, HRUBE, uhel, perioda, proud } from './vypocet.js';
import { vytvorModel } from './model.js';
import { nakresliGraf, OKNO } from './graf.js';
import { rezSvg, nahrada, graf, maly, ZASUVKA } from './schema.js';
import { OTAZKY } from './list.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement);
const barva = (n) => css.getPropertyValue(n).trim();
const S_MODELEM = ['model', 'princip', 'perioda', 'elektrarna', 'druhy'];

// ---------- stav: všechno na obrazovce se počítá z času t ----------
const stav = { f: POMALU, komutator: false, citlivost: CITLIVE };
let cast = '', rezim = 'krouzky', t = 0, jede = false, zastavka = Infinity, ctvrtin = 0, vGrafu = null;

let model = null;
try {
  model = vytvorModel($('platno'), {
    kostra: barva('--m-kostra'), zem: barva('--m-zem'), civka: '#b8692e', pristroj: '#4b5a6d', inkoust: barva('--inkoust'), rucka: barva('--inkoust'), znacka: barva('--inkoust'), zelezo: '#c3cbd4',
    sever: '#cf2a2a', jih: '#1f5fc0', pole: barva('--pole'), proud: barva('--proud'), stin: 0.16, expozice: 1, okoli: 0.55,
  });
} catch (e) {
  document.body.classList.add('bez-modelu');
}

// ---------- kreslení jen když je proč ----------
let ceka = false, posledni = 0;
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
const kresli = () => { if (!ceka) { ceka = true; requestAnimationFrame(snimek); } };
function snimek(cas) {
  ceka = false;
  if (!S_MODELEM.includes(cast)) return;
  if (jede) { t = Math.min(zastavka, t + Math.min(Math.max(cas - posledni, 0), 300) / 1000); if (t === zastavka) stuj(); }
  posledni = cas;
  const fi = uhel(stav.f, t), dilky = proud(stav, t), sipky = ['princip', 'elektrarna', 'druhy'].includes(cast);
  if (model) {
    model.ukaz({ uhel: fi, dilky, cary: cast === 'princip', znacka: cast !== 'model', ukazSipky: sipky }); model.kresli();
    umisti(model, cast, (p) => (!p.dataset.r || p.dataset.r === rezim) && (p.id !== 'st-proud' || Math.abs(dilky) > 1));
  } else $('nahrada').innerHTML = `${nahrada(rezim, fi, dilky)}<p>3D model se tady nespustil, místo něj je plošná kresba.</p>`;
  if (cast !== 'model') {
    $('rez').innerHTML = rezSvg(rezim, fi);
    vGrafu = nakresliGraf($('graf'), stav, t, { osa: cast === 'perioda' ? 'cas' : 'otacky', meritko: cast === 'perioda' ? 'spolecne' : 'kruh', znackaT: cast === 'perioda' && !!document.querySelector('#perioda [data-krok="1"].odkryto'), spojnice: cast !== 'perioda' && rezim === 'krouzky' });
  }
  if (jede) kresli();
}
// Zastavit znamená zastavit čas: proud zůstane takový, jaký byl v tu chvíli za otáčení.
function stuj() { jede = false; zastavka = Infinity; tlacitka(); }
function rozjed(kam = Infinity) { zastavka = kam; jede = true; posledni = performance.now(); tlacitka(); kresli(); }
function tlacitka() {
  $('spust').setAttribute('aria-pressed', jede); $('spust-text').textContent = jede ? 'Zastavit' : 'Roztočit';
  $('stoji').hidden = jede || t === 0;
}
$('spust').addEventListener('click', () => { if (jede) { stuj(); kresli(); } else rozjed(); });
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
document.addEventListener('visibilitychange', () => { if (document.hidden && jede) stuj(); });
model?.ovladani.addEventListener('change', kresli);

// ---------- co se otáčí, kroužky nebo komutátor ----------
function prepni(novy) {
  rezim = novy; stav.komutator = novy === 'komutator'; model?.rezim(novy);
  document.querySelectorAll(`#${cast} [data-rezim]`).forEach((b) => b.setAttribute('aria-pressed', b.dataset.rezim === novy));
  document.querySelectorAll('[data-pro]').forEach((e) => { e.hidden = e.dataset.pro !== novy; });
  $('maly-ss').innerHTML = maly(novy === 'komutator' ? 'dynamo' : 'baterie');
  kresli();
}
for (const b of document.querySelectorAll('[data-rezim]')) b.addEventListener('click', () => prepni(b.dataset.rezim));

// ---------- jak vzniká: každý krok otočí cívku o čtvrtinu ----------
const odkrytych = () => Math.min(4, document.querySelectorAll('#princip .ctvrtiny .odkryto').length);
function krokPrincipu() {
  const n = odkrytych(), q = perioda(stav.f) / 4;
  if (n === ctvrtin) return;
  const vpred = n > ctvrtin; ctvrtin = n; stuj(); t = (vpred ? n - 1 : n) * q;
  if (vpred) rozjed(n * q); else { tlacitka(); kresli(); }
}

// ---------- perioda a frekvence ----------
const cislo = (n) => n.toLocaleString('cs-CZ');
function nastavFrekvenci(i) {
  const e = $('frekvence'); stav.f = FREKVENCE[i];
  e.value = i; e.style.setProperty('--dil', i / (FREKVENCE.length - 1)); e.setAttribute('aria-valuetext', `${cislo(stav.f)} ${stav.f === 1 ? 'otáčka' : 'otáčky'} za sekundu`);
  const zapis = { otacky: cislo(stav.f), frekvence: `${cislo(stav.f)}\u00a0Hz`, perioda: `${cislo(perioda(stav.f))}\u00a0s` };
  for (const [k, text] of Object.entries(zapis)) document.querySelectorAll(`.h-${k}`).forEach((o) => { o.textContent = text; });
  t = OKNO; tlacitka(); kresli(); // graf rovnou ukáže celých osm sekund
}
$('frekvence').addEventListener('input', (e) => nastavFrekvenci(+e.target.value));

// ---------- části hodiny ----------
$('obr-otazka').innerHTML = ZASUVKA;
$('obr-sit').innerHTML = graf({ osa: ['0,01', '0,02', '0,03', '0,04'], cas: 'čas v\u00a0s', krok: 1, smery: false });
$('obr-zapis').innerHTML = graf({});
$('maly-st').innerHTML = maly('stridavy');
const kroky = { list: pracovniList($('list'), OTAZKY) };

function velikost() { if (model && S_MODELEM.includes(cast)) model.velikost(scena.clientWidth, scena.clientHeight); kresli(); }
const rizeni = spustHodinu({
  kroky,
  pri(id) {
    stuj(); cast = id;
    if (!S_MODELEM.includes(id)) return;
    $(`misto-${id}`).append($('obr-model')); $('obr-model').dataset.cast = id; if (id !== 'model') $(`graf-${id}`).append($('obr-graf'));
    stav.f = POMALU; stav.citlivost = id === 'perioda' ? HRUBE : CITLIVE; ctvrtin = id === 'princip' ? odkrytych() : 0;
    t = id === 'druhy' || id === 'elektrarna' ? OKNO : ctvrtin * perioda(POMALU) / 4;
    $('tempo').hidden = id === 'perioda';
    prepni(id === 'elektrarna' ? 'magnet' : 'krouzky'); if (id === 'perioda') nastavFrekvenci(0);
    tlacitka(); velikost();
  },
  zmena(id) { if (id === 'princip') krokPrincipu(); else if (id === 'perioda') kresli(); },
});
kroky.list.zmena = rizeni.obnov;
new ResizeObserver(velikost).observe(scena); new ResizeObserver(kresli).observe($('graf'));
document.fonts.load('700 20px Lexend', 'NSA0ě').catch(() => {}).then(() => { model?.prekresli(); kresli(); });
// cas: pro kontrolu nastaví čas pokusu
window.__hodina = { stav, model, cas: (s) => { t = s; tlacitka(); kresli(); }, ted: () => ({ t, jede, rezim, dilky: proud(stav, t), graf: vGrafu }) };
