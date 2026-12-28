import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList, pevne } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { NB, cislo, REAKCE, soucet, PREDTIM, POTOM, UHLI_TUN, KONEC, vlna, celkem, verdikt, SRAZEK, rychlost, rychlostSlovy } from './vypocet.js';
import { vytvorModel } from './model.js';
import { rovnice, peleta, uhli, reakce2d, vaha, retez2d, rizeni2d, moderator2d, PRIRODA, VYUZITI, palivo, DOM, OBLAK, JERAB, hlavice2d } from './schema.js';
import { OTAZKY } from './list.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement), barva = (n) => css.getPropertyValue(n).trim();
const klid = matchMedia('(prefers-reduced-motion: reduce)');
const POHLED = { typy: 'reakce', retez: 'retez' }, S_MODELEM = Object.keys(POHLED), TYPY = Object.keys(REAKCE);
const krokuVidet = (id) => new Set([...document.querySelectorAll(`#${id} [data-krok].odkryto`)].map((e) => +e.dataset.krok)).size;

// ---------- stav obrazovek ----------
const stav = { typ: { typ: 'stepeni', hraje: false }, ret: { rezim: 'volna', x: 0, jede: false }, riz: 1, mod: 0 };
let cast = '', ceka = false, posledni = 0, odkryto = 0;

let model = null;
try {
  model = vytvorModel($('platno'), { med: '#c9722c', kostra: barva('--m-kostra'), zem: barva('--m-zem'), inkoust: barva('--inkoust'), proud: barva('--proud'), kladny: barva('--kladny'), zaporny: barva('--zaporny'), jadro: barva('--jadro'), stin: 0.16, expozice: 1, okoli: 0.55 });
} catch (e) {
  document.body.classList.add('bez-modelu');
}

// co ukazuje model na obrazovce, která je právě vidět
const zapojeni = () => (cast === 'typy' ? { typ: stav.typ.typ, hraje: stav.typ.hraje } : { rezim: stav.ret.rezim, generace: stav.ret.x });

// ---------- kreslení, jen když je proč ----------
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
const viditelny = (p) => { const { typ, faze } = p.dataset; if (typ === 'tyce') return stav.ret.rezim === 'rizena'; if (typ === 'rozstepene') return stav.ret.x >= 1.3; return !typ || (typ === stav.typ.typ && faze === model.faze()); };
const napis = (id, t) => { if ($(id).innerHTML !== t) $(id).innerHTML = t; };
const RYCHLOST = 0.75; // kolik vln štěpení proběhne v modelu za sekundu
function snimek(cas) {
  ceka = false; const dt = Math.min(Math.max(cas - posledni, 0), 60) / 1000; posledni = cas; let jede = false;
  if (S_MODELEM.includes(cast)) {
    if (cast === 'retez' && stav.ret.jede) { stav.ret.x = klid.matches ? KONEC : Math.min(KONEC, stav.ret.x + dt * RYCHLOST); if (stav.ret.x >= KONEC) stav.ret.jede = false; textyRetezu(); jede = stav.ret.jede; }
    const z = zapojeni(); if (model) { model.ukaz(z); jede = model.krok(dt, klid.matches) || jede; model.kresli(); umisti(model, cast, viditelny); } else nahrada(z);
  }
  if (jede && !ceka && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) kresli(); });
const nahrada = (z) => napis('nahrada', (cast === 'typy' ? reakce2d({ typ: z.typ, faze: z.hraje ? 'po' : 'pred' }) : retez2d(z)).replace('class="schema', 'class="nahradni schema') + '<p>3D model se tady nespustil, místo něj je kresba.</p>');
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
model?.ovladani.addEventListener('change', kresli);

// ---------- ovládání ----------
const kroky = { list: pracovniList($('list'), OTAZKY) };
const posuvnik = (id, zmen) => $(id).addEventListener('input', (e) => { zmen(+e.target.value); prekresli(); }), vyber = (id, zmen) => $(id).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { zmen(b.dataset.h); prekresli(); } });
const prehraj = (typ) => { Object.assign(stav.typ, { typ, hraje: true }); model?.znovu(); };
vyber('typ-vyber', prehraj); $('typ-hraj').addEventListener('click', () => { prehraj(stav.typ.typ); prekresli(); });
vyber('ret-vyber', (h) => { Object.assign(stav.ret, { rezim: h, x: 0, jede: true }); }); posuvnik('ret-x', (x) => { Object.assign(stav.ret, { x, jede: false }); });
$('ret-hraj').addEventListener('click', () => { const r = stav.ret; if (r.x >= KONEC) r.x = 0; r.jede = !r.jede; prekresli(); });
posuvnik('riz-k', (x) => { stav.riz = x; }); posuvnik('mod-n', (x) => { stav.mod = x; });

// ---------- přepsání textů podle stavu ----------
const dil = (id, x) => { const e = $(id); e.value = x; e.style.setProperty('--dil', (e.value - e.min) / (e.max - e.min)); };
const vybrano = (id, h) => { for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.h === h); };
const POPIS = {
  stepeni: ['Štěpení', 'Neutron zasáhne velké jádro. To se rozkmitá, protáhne a rozdělí na dvě menší.', 'Uran se může rozdělit i na jiné dvojice jader.'],
  fuze: ['Fúze (jaderná syntéza)', 'Dvě malá jádra se srazí a spojí se do jednoho většího.', 'Kreslíme fúzi, kterou zkoušejí vědci na Zemi. Ve Slunci je to složitější.'],
  premena: ['Radioaktivní přeměna', 'Nestabilní jádro se změní samo, nic do něj nemusí narazit.', 'Tohle je přeměna alfa. Přeměnu beta znáš z hodiny o radioaktivitě.'],
};
function textyRetezu() {
  const { rezim, x, jede } = stav.ret; vybrano('ret-vyber', rezim); dil('ret-x', x); napis('ret-xv', x < 1 ? 'začátek' : `${Math.min(6, Math.floor(x + 1e-9))}.`); napis('ret-ted', String(vlna(rezim, x))); napis('ret-celkem', `${celkem(rezim, x)} ze 150`);
  const t = jede ? 'Zastavit' : x >= KONEC ? 'Znovu' : 'Spustit reakci'; if ($('ret-hraj').textContent !== t) $('ret-hraj').textContent = t;
}
function prekresli() {
  if (cast === 'typy') { const { typ, hraje } = stav.typ, [nadpis, co, pozn] = POPIS[typ]; vybrano('typ-vyber', typ); $('typ-hraj').textContent = hraje ? 'Přehrát znovu' : 'Přehrát reakci'; napis('typ-nadpis', nadpis); napis('typ-text', pevne(co)); napis('typ-rovnice', rovnice(typ)); napis('typ-pozn', pevne(pozn)); }
  if (cast === 'retez') textyRetezu();
  if (cast === 'rizeni') { dil('riz-k', stav.riz); napis('riz-kv', cislo(stav.riz, 2)); napis('riz-text', { stejne: 'Reakce běží pořád stejně.', hasne: 'Reakce vyhasíná.', roste: 'Reakce sílí.' }[verdikt(stav.riz)]); napis('obr-rizeni', rizeni2d(stav.riz)); }
  if (cast === 'moderator') { dil('mod-n', stav.mod); napis('mod-nv', String(stav.mod)); napis('mod-v', `asi ${rychlostSlovy(rychlost(stav.mod))}`); napis('obr-moderator', moderator2d(stav.mod)); }
  if (cast === 'zakony') [...$('zak-radky').children].forEach((e, i) => e.classList.toggle('znam', i < odkryto));
  if (cast === 'hlavice') napis('obr-hlavice', hlavice2d(odkryto));
  $('legenda').textContent = pevne({ typy: 'Protony jsou červené, neutrony šedé. Barvy jsou jen pro rozlišení.', retez: 'Oranžové je jádro uranu 235, tmavá tečka je neutron. Ve skutečném palivu je jader nesrovnatelně víc.' }[cast] || '');
  kresli();
}

// ---------- části hodiny, které se nemění ----------
for (const [p, o] of [['o', { peleta: peleta(), uhli: uhli() }], ['p', PRIRODA], ['u', VYUZITI], ['b', { reaktor: palivo(4), bomba: palivo(90) }], ['h', { dom: DOM, oblak: OBLAK, jerab: JERAB }]]) for (const [k, k2] of Object.entries(o)) $(`${p}-${k}`).innerHTML = k2;
$('obr-vaha').innerHTML = vaha(); $('obr-zapis').innerHTML = TYPY.map((typ) => reakce2d({ typ })).join(''); $('hm-pred').textContent = cislo(PREDTIM, 2); $('hm-po').textContent = cislo(POTOM, 2); $('hm-uhli').textContent = `${cislo(UHLI_TUN, 0)}${NB}tun`;
const UKRYTE = { stepeni: 1, fuze: 0, premena: 0 };
$('zak-radky').innerHTML = TYPY.map((typ, i) => {
  const { pred, po } = REAKCE[typ], cleny = (strana, f) => strana.map((q) => { const x = f(q); return q[4] > 1 ? `${q[4]}${NB}·${NB}${x}` : String(x); }).join(' + '), [Z, A] = soucet(pred);
  const cela = rovnice(typ), taj = rovnice(typ, UKRYTE[typ]); return `<div class="zakon" data-typ="${typ}"><div class="obal"><div class="rovnice pred-odkrytim">${taj}</div><div class="rovnice po-odkryti">${cela}</div></div><div class="soucty" data-krok="${i + 1}"><p><span>nukleony</span><b>${pevne(`${cleny(pred, (q) => q[2] + q[3])} = ${cleny(po, (q) => q[2] + q[3])}`)}</b></p><p class="kladny"><span>protony</span><b>${pevne(`${cleny(pred, (q) => q[2])} = ${cleny(po, (q) => q[2])}`)}</b></p></div></div>`;
}).join('');

function velikost() { if (model && S_MODELEM.includes(cast)) model.velikost(scena.clientWidth, scena.clientHeight); kresli(); }
function podleKroku(id, n) {
  if (id === 'typy') { if (n) prehraj(TYPY[Math.min(n, 3) - 1]); else Object.assign(stav.typ, { typ: 'stepeni', hraje: false }); }
  if (id === 'retez') Object.assign(stav.ret, { rezim: n >= 2 ? 'rizena' : 'volna', x: n === 3 ? KONEC : 0, jede: n === 1 || n === 2 });
  if (id === 'rizeni') stav.riz = [1, 1, 0.8, 1.5, 1][n];
  if (id === 'moderator') stav.mod = [0, 0, 7, SRAZEK, SRAZEK][n];
}
const rizeni = spustHodinu({
  kroky,
  pri(id) {
    cast = id; odkryto = krokuVidet(id); podleKroku(id, odkryto);
    if (S_MODELEM.includes(id)) { $(`misto-${id}`).append($('obr-model')); model?.pohled(POHLED[id]); velikost(); }
    prekresli();
  },
  zmena(id) { const n = krokuVidet(id); if (n !== odkryto) { odkryto = n; podleKroku(id, n); } prekresli(); },
});
for (const k of Object.values(kroky)) k.zmena = rizeni.obnov;
document.fonts.ready.then(() => { model?.prekresli(); kresli(); });
new ResizeObserver(velikost).observe(scena);
window.__hodina = { stav, model, zapojeni };
