import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { ZAVITY, NEJVIC, vychylka } from './vypocet.js';
import { vytvorModel } from './model.js';
import { OTAZKA, civka, magnet, mapa, uhelV, strelka, shora, znacka, stupne } from './schema.js';
import { OTAZKY } from './list.js';
import { priklady } from './priklady.js';

const $ = (id) => document.getElementById(id), NB = '\u00a0';
const css = getComputedStyle(document.documentElement), barva = (n) => css.getPropertyValue(n).trim();
const klid = matchMedia('(prefers-reduced-motion: reduce)');
const S_MODELEM = ['vodic', 'civka', 'ruka', 'sila'];
const krokuVidet = (id) => new Set([...document.querySelectorAll(`#${id} [data-krok].odkryto`)].map((e) => +e.dataset.krok)).size;

// ---------- stav obrazovek ----------
const stav = {
  drat: 0, // proud v drátu: 0 vypnutý, 1 nahoru, −1 dolů
  coJe: 'civka', // cívka s proudem, bez proudu, tyčový magnet
  smer: 1, // cívka u pravidla pravé ruky: 1 = proud zleva doprava, tedy severní pól vpravo
  zavity: 20, proud: 1, jadro: false, // síla pole
  car: 3, magnetka: { x: 712, y: 150 }, // mapa čar
};
let cast = '', ceka = false, posledni = 0;

let model = null;
try {
  model = vytvorModel($('platno'), { med: '#c9722c', kostra: barva('--m-kostra'), zem: barva('--m-zem'), inkoust: barva('--inkoust'), sever: barva('--sever'), jih: barva('--jih'), pole: '#12865a', proud: '#5b2a86', stin: 0.16, expozice: 1, okoli: 0.55 });
} catch (e) {
  document.body.classList.add('bez-modelu');
}

// co má model na dané obrazovce ukazovat
function proModel() {
  if (cast === 'vodic') return { proud: stav.drat, ruka: krokuVidet('vodic') > 2 && !!stav.drat };
  if (cast === 'civka') return { proud: stav.coJe === 'civka' ? 1 : 0, zavity: 20, magnet: stav.coJe === 'magnet' };
  if (cast === 'ruka') return { proud: stav.smer, zavity: 10, ruka: krokuVidet('ruka') > 1 };
  return { proud: stav.proud, zavity: stav.zavity, sJadrem: stav.jadro, uhel: vychylka(stav), text: `${stav.proud.toLocaleString('cs-CZ')}${NB}A` };
}
const stoji = () => !model || model.stoji();
const poly = () => (cast === 'civka' ? stav.coJe !== 'bez' : krokuVidet('ruka') > 2);
const viditelny = (p) => ({ proud: () => !!stav.drat && stoji(), stoji, poly: () => poly() && stoji(), jadro: () => stav.jadro, civka: () => stav.coJe !== 'magnet' })[p.dataset.kdy]?.() ?? true;

// ---------- 3D model, kreslí se jen když je proč ----------
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
let hned = true; // po příchodu na obrazovku je model rovnou v cílové poloze
const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
function snimek(cas) {
  ceka = false; if (!S_MODELEM.includes(cast)) return;
  const p = proModel();
  if (!model) { nahrada(p); return; }
  model.ukaz(p, hned || klid.matches); hned = false;
  const jede = model.krok(Math.min(Math.max(cas - posledni, 0), 60) / 1000); posledni = cas;
  model.kresli(); umisti(model, cast, viditelny);
  if (jede && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
}
function nahrada(p) {
  const veta = '<p>3D model se tady nespustil, místo něj je plošná kresba.</p>';
  if (cast === 'vodic') $('nahrada').innerHTML = `${shora(p.proud)}<p>${p.proud ? `Pohled shora, proud teče ${p.proud > 0 ? `k${NB}nám` : 'od nás'}.` : 'Pohled shora, proud je vypnutý.'}</p>${veta}`;
  else $('nahrada').innerHTML = (p.magnet ? magnet : civka({ zdroj: cast !== 'civka' || !!p.proud, plus: -Math.sign(p.proud || 1), sipky: !!p.proud, poly: cast === 'sila' || !poly() ? '' : 'NS', magnetka: cast === 'sila' ? p.uhel : null })).replace('class="schema', 'class="schema nahradni') + veta;
}
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
model?.ovladani.addEventListener('change', kresli);

// ---------- tlačítka a posuvník ----------
for (const n of ZAVITY) { const b = document.createElement('button'); b.type = 'button'; b.dataset.h = n; b.textContent = n; $('zavity').append(b); }
const volba = (id, co, prevod) => $(id).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { stav[co] = prevod(b.dataset.h); prekresli(); } });
volba('proud-dratu', 'drat', Number); volba('co-je', 'coJe', String); volba('zavity', 'zavity', Number); volba('jadro', 'jadro', (h) => h === '1'); volba('hustota', 'car', Number);
$('prohodit').addEventListener('click', () => { stav.smer = -stav.smer; prekresli(); });
$('proud').addEventListener('input', (e) => { stav.proud = +e.target.value; prekresli(); });

let nakresleno = 0;
function prekresli() {
  for (const [id, h] of [['proud-dratu', stav.drat], ['co-je', stav.coJe], ['zavity', stav.zavity], ['jadro', +stav.jadro], ['hustota', stav.car]]) for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.h === String(h));
  const N = stav.smer > 0 || cast === 'civka';
  $('pol-p').textContent = N ? 'N' : 'S'; $('pol-l').textContent = N ? 'S' : 'N';
  for (const [id, sever] of [['pol-p', N], ['pol-l', !N]]) { const c = $(id).parentElement.classList; c.toggle('sever', sever); c.toggle('jih', !sever); }
  $('r-kam').textContent = stav.smer > 0 ? 'dolů' : 'nahoru'; $('r-pol').textContent = stav.smer > 0 ? 'vpravo' : 'vlevo';
  $('proud').value = stav.proud; $('proud').style.setProperty('--dil', stav.proud / NEJVIC); $('proud-h').textContent = `${stav.proud.toLocaleString('cs-CZ')}${NB}A`; $('h-uhel').textContent = stupne(vychylka(stav));
  if (nakresleno !== stav.car) { nakresleno = stav.car; $('mapa-cary').innerHTML = mapa(stav.car); }
  $('magnetka').setAttribute('transform', `translate(${stav.magnetka.x} ${stav.magnetka.y})`); $('magnetka').querySelector('.strelka').setAttribute('transform', `rotate(${uhelV(stav.magnetka.x, stav.magnetka.y).toFixed(1)})`);
  if (S_MODELEM.includes(cast)) kresli();
}

// ---------- magnetka na mapě čar, táhne se prstem nebo myší ----------
$('magnetka').innerHTML = `<circle r="46" fill="#fff" fill-opacity=".9" stroke="var(--inkoust)" stroke-width="5"/><g class="strelka">${strelka(44)}</g>`;
{
  const svg = $('mapa'), r = 48; let posun = null;
  const misto = (e) => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  // magnetka zůstane celá v rámečku, i když má na iPadu jiný tvar
  const vMape = () => { const o = svg.getBoundingClientRect(), a = misto({ clientX: o.left, clientY: o.top }), b = misto({ clientX: o.right, clientY: o.bottom }), m = stav.magnetka; m.x = Math.max(a.x + r, Math.min(b.x - r, m.x)); m.y = Math.max(a.y + r, Math.min(b.y - r, m.y)); };
  svg.addEventListener('pointerdown', (e) => { const q = misto(e), { x, y } = stav.magnetka; posun = Math.hypot(q.x - x, q.y - y) < 70 ? { x: x - q.x, y: y - q.y } : { x: 0, y: 0 }; svg.setPointerCapture(e.pointerId); tahni(e); });
  svg.addEventListener('pointermove', (e) => { if (posun) tahni(e); });
  for (const u of ['pointerup', 'pointercancel']) svg.addEventListener(u, () => { posun = null; });
  function tahni(e) { const q = misto(e); stav.magnetka = { x: q.x + posun.x, y: q.y + posun.y }; vMape(); prekresli(); }
}

// ---------- části hodiny ----------
$('obr-otazka').innerHTML = OTAZKA; $('obr-znacka').innerHTML = znacka; $('obr-zapis').innerHTML = civka({ sipky: true, poly: 'NS' });
const kroky = { list: pracovniList($('list'), OTAZKY), priklady: priklady($('priklady')) };

function velikost() { if (model && S_MODELEM.includes(cast)) model.velikost(scena.clientWidth, scena.clientHeight); kresli(); }
let odkryto = 0;
const rizeni = spustHodinu({
  kroky,
  pri(id) {
    cast = id; odkryto = krokuVidet(id); hned = true;
    if (S_MODELEM.includes(id)) { $(`misto-${id}`).append($('obr-model')); model?.rezim(id); velikost(); }
    prekresli();
  },
  zmena(id) {
    const n = krokuVidet(id), dopredu = n > odkryto; odkryto = n;
    if (id === 'otazka') $('otazka').classList.toggle('zapnuto', n > 0);
    // výklad si rovnou nastaví model, tlačítka fungují dál
    if (id === 'vodic' && dopredu) stav.drat = n === 1 ? 0 : stav.drat || 1;
    if (id === 'civka' && dopredu) stav.coJe = n === 3 ? 'magnet' : n === 4 ? 'bez' : 'civka';
    if (S_MODELEM.includes(id)) prekresli();
  },
});
for (const k of Object.values(kroky)) k.zmena = rizeni.obnov;
new ResizeObserver(velikost).observe(scena);
document.fonts.load('700 20px Lexend', 'A+−0').catch(() => {}).then(() => { model?.prekresli(); kresli(); });
window.__hodina = { stav, model, vychylka };
