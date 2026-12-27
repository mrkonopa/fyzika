import { spustHodinu } from '../../spolecne/ovladani.js';
import { vypocet, cislo, rovno, veta } from './vypocet.js';
import { vytvorModel } from './model.js';
import { nakresliGraf } from './graf.js';
import { schema, zn } from './schema.js';
import { otazka, cesta, rez } from './ilustrace.js';
import { priklady } from './priklady.js';
import { pracovniList } from './list.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement);
const barva = (n) => css.getPropertyValue(n).trim();
const klid = matchMedia('(prefers-reduced-motion: reduce)');

// ---------- společný stav modelu ----------
const PRIKLAD = { N1: 300, N2: 1200, U1: 30 }; // příklad 1 z listu 9
const stav = { ...PRIKLAD };
const ZACATEK = 0.6; // fáze, ve které obraz stojí před spuštěním
let cast = '', faze = ZACATEK, bezi = false, posledni = 0, ceka = false, stejnosmerny = false, rozlozeno = 0;
const RAMCE = {
  model: { x: 1.5, y: 0.75, stred: 0 },
  princip: { x: 1.6, y: 0.5, stred: -0.1 },
  napeti: { x: 1.6, y: 0.5, stred: -0.1 },
};

let model = null;
try {
  model = vytvorModel($('platno'), {
    jadro: barva('--m-jadro'), izolace: barva('--m-izolace'), kostra: barva('--m-kostra'), zem: barva('--m-zem'),
    civky: [barva('--m-prim'), barva('--m-sek')], pole: barva('--inkoust'), poleZar: 0, proud: barva('--m-proud'),
    stin: 0.16, expozice: 1, okoli: 0.55,
  });
} catch (e) {
  document.body.classList.add('bez-modelu');
}
$('nahrada').innerHTML = schema({ trida: 'velke', popisky: { vlevo: `primární cívka ${zn('N', 1)}`, vpravo: `sekundární cívka ${zn('N', 2)}`, u1: zn('U', 1), u2: zn('U', 2), jadro: 'jádro' } }) + '<p>3D model se tady nespustil, místo něj je schéma.</p>';

// ---------- popisky u modelu ----------
const scena = $('scena'), vodice = $('vodice');
const popisky = [...document.querySelectorAll('[data-kotva]')];
for (const p of popisky) if (p.dataset.dx) {
  const svg = (n) => document.createElementNS('http://www.w3.org/2000/svg', n);
  p.cara = svg('path'); p.tecka = svg('circle'); vodice.append(p.cara, p.tecka);
}
function umistiPopisky() {
  const u = parseFloat(css.fontSize);
  // místa popisků platí pro pohled zepředu, při větším natočení by lezly přes sebe
  scena.classList.toggle('otoceno', model.natoceni() > 0.5);
  for (const p of popisky) {
    const videt = p.dataset.v.split(' ').includes(cast) && (!p.dataset.rozebrany || rozlozeno > 0.5);
    p.hidden = !videt;
    if (p.cara) p.cara.style.display = p.tecka.style.display = videt ? '' : 'none';
    if (!videt) continue;
    const [x, y] = model.bod(p.dataset.kotva);
    const px = x + (p.dataset.dx || 0) * u, py = y + (p.dataset.dy || 0) * u;
    p.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px) translate(-50%, -50%)`;
    if (!p.cara) continue;
    const w = p.offsetWidth / 2, h = p.offsetHeight / 2, bokem = Math.abs(px - x) > w;
    const kx = bokem ? px + Math.sign(x - px) * w : px, ky = bokem ? py : py + Math.sign(y - py) * h;
    p.cara.setAttribute('d', `M${kx},${ky} L${x},${y}`);
    p.tecka.setAttribute('cx', x); p.tecka.setAttribute('cy', y); p.tecka.setAttribute('r', 0.38 * u);
  }
}

// ---------- kreslení jen když je proč ----------
const sModelem = () => cast in RAMCE;
function snimek(cas) {
  ceka = false;
  if (!sModelem()) return;
  if (bezi) { faze += Math.min(cas - posledni, 300) * 0.0016; posledni = cas; }
  if (model) { model.pole(faze, { stejnosmerny: cast === 'princip' && stejnosmerny, proud: cast === 'princip', videt: cast !== 'model' }); model.kresli(); umistiPopisky(); }
  const osc = cast === 'napeti' ? $('graf-napeti') : cast === 'princip' ? $('graf-princip') : null;
  if (osc) nakresliGraf(osc, { ...vypocet(stav), U1: stav.U1, faze, stejnosmerny: cast === 'princip' && stejnosmerny });
  if (bezi) kresli();
}
function kresli() { if (!ceka) { ceka = true; requestAnimationFrame(snimek); } }

function prepocitej() {
  const { N1, N2, U1 } = stav, v = vypocet(stav), cs = (n) => n.toLocaleString('cs-CZ');
  const dc = cast === 'princip' && stejnosmerny, c2 = dc ? { text: '0', presne: true } : cislo(v.U2), cp = cislo(v.p);
  const zapis = (tridy, text) => document.querySelectorAll(tridy).forEach((e) => { e.textContent = text; });
  zapis('.h-N1', cs(N1)); zapis('.h-N2', cs(N2)); zapis('.h-U1', cs(U1)); zapis('.h-U2', c2.text); zapis('.h-p', cp.text);
  zapis('.r-U2', c2.presne ? '' : '≐\u00a0'); zapis('.r-p', rovno(cp));
  $('veta').textContent = veta(N1, N2);
  for (const [id, jednotka] of [['N1', 'závitů'], ['N2', 'závitů'], ['U1', 'voltů']]) {
    const e = $(id); e.value = stav[id]; e.style.setProperty('--dil', (e.value - e.min) / (e.max - e.min)); e.setAttribute('aria-valuetext', `${stav[id]} ${jednotka}`);
  }
  if (model) { model.navin(0, N1); model.navin(1, N2); }
  kresli();
}
for (const id of ['N1', 'N2', 'U1']) $(id).addEventListener('input', (e) => { stav[id] = +e.target.value; prepocitej(); });

// ---------- tlačítka u modelu ----------
function spust(ano) {
  bezi = ano; posledni = performance.now();
  $('spust').setAttribute('aria-pressed', bezi); $('spust-text').textContent = bezi ? 'Zastavit' : 'Spustit';
  kresli();
}
$('spust').addEventListener('click', () => spust(!bezi));
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
document.addEventListener('visibilitychange', () => { if (document.hidden && bezi) spust(false); });

let pohyb = 0;
function rozeber(cil, hned) {
  const od = rozlozeno, t0 = performance.now(), muj = ++pohyb;
  $('rozebrat').setAttribute('aria-pressed', cil === 1); $('rozebrat').textContent = cil ? 'Složit' : 'Rozebrat';
  const krok = (t) => {
    if (muj !== pohyb) return;
    const k = hned || klid.matches ? 1 : Math.min(1, (t - t0) / 900), e = k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) ** 2;
    rozlozeno = od + (cil - od) * e;
    if (model) model.rozeber(rozlozeno);
    kresli();
    if (k < 1) requestAnimationFrame(krok);
  };
  krok(t0);
}
$('rozebrat').addEventListener('click', () => rozeber(rozlozeno > 0.5 ? 0 : 1));

for (const b of document.querySelectorAll('[data-zdroj]')) b.addEventListener('click', () => {
  stejnosmerny = b.dataset.zdroj === 'ss';
  document.querySelectorAll('[data-zdroj]').forEach((x) => x.setAttribute('aria-pressed', x === b));
  $('kdyz-st').hidden = stejnosmerny; $('kdyz-ss').hidden = !stejnosmerny;
  prepocitej(); rizeni.obnov();
});

// ---------- plechy ----------
const plechy = $('plechy');
function ukazRez() {
  const n = +plechy.value;
  $('rez').innerHTML = rez(n);
  $('kolik-plechu').textContent = n === 1 ? 'jeden kus' : `${n}\u00a0${n < 5 ? 'plechy' : 'plechů'}`;
  plechy.style.setProperty('--dil', (n - plechy.min) / (plechy.max - plechy.min));
  $('teploty').style.setProperty('--teplo', Math.sqrt(1 / n));
}
plechy.addEventListener('input', ukazRez);

// ---------- části hodiny ----------
$('obr-otazka').innerHTML = otazka; $('obr-cesta').innerHTML = cesta;
$('obr-zapis').innerHTML = schema({ popisky: { vlevo: `primární cívka ${zn('N', 1)}`, vpravo: `sekundární cívka ${zn('N', 2)}`, u1: zn('U', 1), u2: zn('U', 2), jadro: 'jádro' } });
const kroky = { list: pracovniList($('list')), priklady: priklady($('priklady')) };
ukazRez();

function velikost() { if (model && sModelem()) { model.ramec(RAMCE[cast]); model.velikost(scena.clientWidth, scena.clientHeight); } kresli(); }
const rizeni = spustHodinu({
  kroky,
  pri(id) {
    if (bezi) spust(false);
    cast = id;
    $('kap').textContent = id === 'priklady' ? '9' : '8';
    if (!sModelem()) return;
    $(`misto-${id}`).append($('obr-model'));
    $('obr-model').dataset.cast = id;
    if (id === 'princip') Object.assign(stav, PRIKLAD);
    if (id !== 'model' && rozlozeno) rozeber(0, true);
    velikost(); prepocitej();
  },
});
kroky.list.zmena = kroky.priklady.zmena = rizeni.obnov;
if (model) model.ovladani.addEventListener('change', kresli);
new ResizeObserver(velikost).observe(scena);
document.fonts.load('700 20px Lexend', 'Uěř0').then(kresli);
window.__hodina = { stav, model, faze: () => faze, rozlozeno: () => rozlozeno };
