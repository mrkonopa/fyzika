import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList, pevne } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { DORAZ } from '../../spolecne/kod/ampermetr.js';
import { pole, draha, proud, VENKU, UVNITR, POMALU, VYCHOZI } from './vypocet.js';
import { vytvorModel } from './model.js';
import { nakresliZaznam, OKNO } from './graf.js';
import { pokus } from './schema.js';
import { VYUZITI } from './ilustrace.js';
import { OTAZKY } from './list.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement);
const barva = (n) => css.getPropertyValue(n).trim();
const S_MODELEM = ['model', 'princip', 'smer', 'vetsi'];

// ---------- stav pokusu ----------
const stav = { ...VYCHOZI };
let cast = '', x = VENKU, rychlost = 0, uhel = 0, dilky = 0; // uhel: 0 = severní pól k cívce, π = jižní
let ukoly = [], ukol = null, dokola = false, cil = null, cas = 0, dozvuk = 0, zaznam = [], nejvyssi = 0;
const pol = () => Math.cos(uhel);

let model = null;
try {
  model = vytvorModel($('platno'), {
    kostra: barva('--m-kostra'), zem: barva('--m-zem'), civka: '#b8692e', pristroj: '#4b5a6d', inkoust: barva('--inkoust'), rucka: barva('--inkoust'),
    sever: '#cf2a2a', jih: '#1f5fc0', pole: barva('--pole'), proud: barva('--proud'), stin: 0.16, expozice: 1, okoli: 0.55,
  });
} catch (e) {
  document.body.classList.add('bez-modelu');
}

// ---------- pohyb a výpočet ----------
// Jeden malý krok času: posune magnet a z rozdílu pole spočítá proud. Totéž číslo ukazuje ručička, graf i tabulka.
function krok(dt) {
  const predtim = { x, pol: pol() };
  if (cil !== null) { // tažení: magnet plynule dojíždí za prstem
    const w = 18; rychlost += (w * w * (cil - x) - 2 * w * rychlost) * dt; x += rychlost * dt;
  } else if (ukol || (ukol = dalsiUkol())) {
    ukol.t += dt; const k = Math.min(1, ukol.t / ukol.trva);
    if (ukol.typ === 'posun') x = draha(ukol.od, ukol.do, k);
    if (ukol.typ === 'otoc') uhel = draha(ukol.od, ukol.do, k);
    if (k === 1) { const hotovy = ukol; ukol = null; hotovy.konec?.(); }
  }
  dilky = proud(stav, predtim, { x, pol: pol() }, dt);
  if (Math.abs(dilky) > Math.abs(nejvyssi)) nejvyssi = dilky;
  cas += dt;
}
function dalsiUkol() {
  if (!ukoly.length && dokola) ukoly = [posun(x > -2 ? VENKU : UVNITR), { typ: 'stoj', trva: 0.5 }];
  const u = ukoly.shift(); if (!u) return null;
  u.t = 0; if (u.typ !== 'stoj') nejvyssi = 0;
  u.od = u.typ === 'otoc' ? uhel : x; if (u.typ === 'posun') u.trva = Math.max(0.05, (POMALU * Math.abs(u.do - u.od)) / (UVNITR - VENKU) / stav.rychlost);
  return u;
}
const posun = (kam, konec) => ({ typ: 'posun', do: kam, konec });
const neco = () => ukol || ukoly.length || dokola || cil !== null && (Math.abs(cil - x) > 0.001 || Math.abs(rychlost) > 0.01);

// ---------- kreslení jen když je proč ----------
let ceka = false, posledni = 0;
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
const kresli = () => { if (!ceka) { ceka = true; requestAnimationFrame(snimek); } };
function snimek(t) {
  ceka = false;
  if (!S_MODELEM.includes(cast)) return;
  const jede = neco();
  if (jede) dozvuk = 1.2; // po zastavení ještě chvíli zapisuje, aby bylo vidět nulu
  if (jede || dozvuk > 0) {
    let dt = Math.min(Math.max(t - posledni, 0), 300) / 1000; if (!jede) dozvuk -= dt;
    for (; dt > 1e-6; dt -= 0.004) { krok(Math.min(dt, 0.004)); if (!zaznam.length || cas - zaznam[zaznam.length - 1].t > 0.012) zaznam.push({ t: cas, pole: stav.sila * pol() * pole(x), proud: dilky }); }
    while (zaznam.length && zaznam[0].t < cas - OKNO - 0.1) zaznam.shift();
  } else { dilky = 0; rychlost = 0; }
  posledni = t;
  if (model) { model.magnet({ x, otoceni: uhel, sila: stav.sila }); model.ukaz({ dilky, cary: cast === 'princip', sipky: cast === 'princip' || cast === 'smer' }); model.kresli(); umisti(model, cast, (p) => !p.id.startsWith('st-proud') || Math.abs(dilky) > 0.5); }
  else $('nahrada').innerHTML = pokus({ x, dilky, pol: pol() >= 0 ? 1 : -1, sila: stav.sila, zavitu: stav.zavity / 25 }) + '<p>3D model se tady nespustil, místo něj je plošná kresba.</p>';
  if (cast === 'princip') nakresliZaznam($('zaznam'), zaznam, cas);
  if (jede || dozvuk > 0) kresli(); else tlacitka();
}
function rozjed() { posledni = performance.now(); dozvuk = 1.2; tlacitka(); kresli(); }
function zastav() { ukoly = []; ukol = null; dokola = false; cil = null; rychlost = 0; dilky = 0; dozvuk = 0; }
function proved(seznam) { zastav(); ukoly = seznam; rozjed(); }

// ---------- tlačítka u modelu ----------
const venku = () => (ukol?.typ === 'posun' ? ukol.do : ukoly.find((u) => u.typ === 'posun')?.do ?? cil ?? x) < -2;
function tlacitka() {
  $('zasun').textContent = venku() ? 'Zasunout' : 'Vysunout';
  $('spust').setAttribute('aria-pressed', dokola); $('spust-text').textContent = dokola ? 'Zastavit' : 'Sem a\u00a0tam';
}
$('zasun').addEventListener('click', () => {
  const dovnitr = venku(), kraj = dovnitr ? VENKU : UVNITR;
  if (cast === 'princip') prepni(false);
  // po ručním tažení se magnet nejdřív vrátí na začátek dráhy, aby šly pokusy porovnat
  proved([...(Math.abs(x - kraj) > 0.05 ? [posun(kraj), { typ: 'stoj', trva: 0.4 }] : []), posun(dovnitr ? UVNITR : VENKU, () => zapisPokus(dovnitr))]);
});
const semATam = () => { zastav(); dokola = true; rozjed(); };
$('spust').addEventListener('click', () => { if (dokola) { zastav(); rozjed(); } else { if (cast === 'princip') prepni(false); semATam(); } });
$('otocit').addEventListener('click', () => proved([...(x > VENKU + 0.05 ? [posun(VENKU)] : []), { typ: 'otoc', do: Math.cos(uhel) > 0 ? Math.PI : 0, trva: 0.7 }]));
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) { zastav(); tlacitka(); } });

// tažení magnetu: prst nebo myš na magnetu ho posouvá, jinde otáčí modelem
if (model) {
  const platno = $('platno'), misto = (e) => { const r = platno.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  let chytil = null, posunuti = 0;
  scena.addEventListener('pointerdown', (e) => {
    if (e.target !== platno || !e.isPrimary || !model.naMagnetu(...misto(e))) return;
    e.stopPropagation(); e.preventDefault();
    chytil = e.pointerId; platno.setPointerCapture(chytil); if (cast === 'princip') prepni(false);
    zastav();
    posunuti = x - model.naOse(...misto(e)); cil = x; platno.classList.add('tahne'); rozjed();
  }, true);
  scena.addEventListener('pointermove', (e) => {
    if (chytil === null) { if (e.target === platno && e.pointerType === 'mouse' && !e.buttons) platno.classList.toggle('nadMagnetem', model.naMagnetu(...misto(e))); return; }
    if (e.pointerId !== chytil) return;
    e.stopPropagation(); cil = Math.max(VENKU - 0.1, Math.min(UVNITR, model.naOse(...misto(e)) + posunuti)); kresli();
  }, true);
  const pust = (e) => { if (e.pointerId !== chytil) return; e.stopPropagation(); chytil = null; platno.classList.remove('tahne'); tlacitka(); };
  scena.addEventListener('pointerup', pust, true); scena.addEventListener('pointercancel', pust, true);
  model.ovladani.addEventListener('change', kresli);
}

// ---------- co když: hýbe se, nebo stojí ----------
for (const b of document.querySelectorAll('[data-pokus]')) b.addEventListener('click', () => {
  const stoji = b.dataset.pokus === 'stoji';
  prepni(stoji);
  if (stoji) { zaznam = []; cas = 0; } // celý pokus se vejde do záznamu: pole naroste, proud jen chvilku teče a pak je nula
  if (stoji) proved([posun(UVNITR), { typ: 'stoj', trva: 5 }]); else semATam();
});
function prepni(stoji) {
  if ($('kdyz-stoji').hidden === !stoji) return;
  document.querySelectorAll('[data-pokus]').forEach((o) => o.setAttribute('aria-pressed', (o.dataset.pokus === 'stoji') === stoji));
  $('kdyz-stoji').hidden = !stoji; $('kdyz-hybe').hidden = stoji; rizeni.obnov();
}

// ---------- směr proudu: čtyři pokusy ----------
const znamenko = (p, dovnitr) => Math.sign(proud(stav, { x: dovnitr ? -2 : -1, pol: p }, { x: dovnitr ? -1 : -2, pol: p }, 1));
const budik = (d) => `<svg viewBox="0 0 100 76" aria-hidden="true"><path d="M16 42 A44 44 0 0 1 84 42" fill="none" stroke="var(--inkoust)" stroke-width="4"/><path d="M50 7V17M17 36L25 43M83 36L75 43" stroke="var(--inkoust)" stroke-width="4"/><g transform="rotate(${d * 30} 50 70)"><path d="M50 70V24" stroke="var(--proud)" stroke-width="6" stroke-linecap="round"/></g><circle cx="50" cy="70" r="5" fill="var(--proud)"/></svg><div>${d > 0 ? 'doprava' : 'doleva'}</div>`;
$('smery').innerHTML = [[1, 'sever', 'N', 'severní'], [-1, 'jih', 'S', 'jižní']].map(([p, b, z, slovo], r) => `<tr><th scope="row"><b class="${b}">${z}</b><br>${slovo} pól u&nbsp;cívky</th>${[true, false].map((d, s) => `<td><div data-krok="${2 * r + s + 1}" id="smer-${2 * r + s + 1}">${budik(znamenko(p, d))}</div></td>`).join('')}</tr>`).join('');

// ---------- větší proud: záznam pokusů ----------
let pokusy = [];
function zapisPokus(dovnitr) {
  if (cast === 'smer') { $(`smer-${(pol() > 0 ? 0 : 2) + (dovnitr ? 1 : 2)}`).classList.add('odkryto'); rizeni.obnov(); }
  if (cast === 'vetsi' && dovnitr) { pokusy.push({ ...stav, nej: Math.abs(nejvyssi) }); if (pokusy.length > 4) pokusy.shift(); ukazPokusy(); }
}
const krat = (n) => `${n}×`;
function ukazPokusy() {
  $('pokusy').innerHTML = pokusy.length ? pokusy.map((p) => { const n = Math.round(p.nej * 10) / 10, pres = p.nej > DORAZ + 0.05; return `<span>${p.zavity}&nbsp;závitů, rychlost&nbsp;${krat(p.rychlost)}, magnet&nbsp;${krat(p.sila)}</span><i style="--dil:${Math.min(1, p.nej / DORAZ)}"></i><b class="proud cis">${pres ? 'přes 10 dílků' : `${n.toLocaleString('cs-CZ')}&nbsp;${n === 1 ? 'dílek' : Number.isInteger(n) && n < 5 ? 'dílky' : Number.isInteger(n) ? 'dílků' : 'dílku'}`}</b>`; }).join('') : '<p>Tady se po každém zasunutí magnetu zapíše největší výchylka ručičky.</p><p>Měň vždy jen jednu věc.</p>';
}
function prepocitej() {
  for (const id of ['rychlost', 'zavity', 'sila']) {
    const e = $(id), text = id === 'zavity' ? `${stav.zavity}\u00a0závitů` : krat(stav[id]);
    e.value = stav[id]; e.style.setProperty('--dil', (e.value - e.min) / (e.max - e.min)); e.setAttribute('aria-valuetext', text);
    document.querySelectorAll(`.h-${id}`).forEach((o) => { o.textContent = text; });
  }
  model?.navin(stav.zavity); kresli();
}
for (const id of ['rychlost', 'zavity', 'sila']) $(id).addEventListener('input', (e) => { zastav(); x = VENKU; stav[id] = +e.target.value; tlacitka(); prepocitej(); });

// ---------- části hodiny ----------
$('obr-otazka').innerHTML = pokus({ x: -2.9, otazka: true, pohyb: 1, trida: 'velke', popisky: { civka: 'cívka', pristroj: 'ampérmetr' } });
$('obr-zapis').innerHTML = pokus({ x: -2.9, dilky: 4, pohyb: 1, popisky: { magnet: 'magnet', civka: 'cívka', pristroj: 'ampérmetr' } });
$('karty').innerHTML = VYUZITI.map(([obr, nazev, jak], i) => `<div class="karta">${obr}<h2>${pevne(nazev)}</h2><p data-krok="${i + 1}">${pevne(jak)}</p></div>`).join('');
const kroky = { list: pracovniList($('list'), OTAZKY) };

function velikost() { if (model && S_MODELEM.includes(cast)) model.velikost(scena.clientWidth, scena.clientHeight); kresli(); }
const rizeni = spustHodinu({
  kroky,
  pri(id) {
    zastav(); cast = id;
    if (!S_MODELEM.includes(id)) return;
    $(`misto-${id}`).append($('obr-model')); $('obr-model').dataset.cast = id;
    Object.assign(stav, VYCHOZI); x = VENKU; uhel = 0; zaznam = []; cas = 0; pokusy = []; ukazPokusy();
    tlacitka(); velikost(); prepocitej();
  },
});
kroky.list.zmena = rizeni.obnov;
new ResizeObserver(velikost).observe(scena);
document.fonts.load('700 20px Lexend', 'NSA0ě').catch(() => {}).then(() => { model?.prekresli(); kresli(); });
// skoc: pro kontrolu posune běžící pohyb do dané části dráhy
window.__hodina = { stav, model, skoc: (k) => { if (ukol) { ukol.t = k * ukol.trva; if (ukol.typ === 'posun') x = draha(ukol.od, ukol.do, k); } }, ted: () => ({ x, uhel, dilky, nejvyssi, cas, jede: !!neco() || dozvuk > 0 }), zaznam: () => zaznam };
