import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList, pevne } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { NB, cislo, frekvence, frekvenceText, delkaText, zpomaleni, DRUHY, druh, zPosuvniku, naPosuvnik, prirovnani, jmenoBarvy, barvaVlny, podil, zar, VLAKNO, SLUNCE, WOLFRAM, SVETLA, fotonu, vyrazi } from './vypocet.js';
import { vytvorModel } from './model.js';
import { UVOD, spektrum2d, vlnka2d, PRIKLADY, zareni2d, SVITI, sterbiny2d, FYZICI, slunce2d, kuze2d, mistnost2d, zapis2d, vlna2d, hranol2d, fotoefekt2d } from './schema.js';
import { OTAZKY } from './list.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement), barva = (n) => css.getPropertyValue(n).trim();
const klid = matchMedia('(prefers-reduced-motion: reduce)');
const POHLED = { vlna: 'vlna', barvy: 'hranol', fotoefekt: 'foto' }, S_MODELEM = Object.keys(POHLED);
const krokuVidet = (id) => new Set([...document.querySelectorAll(`#${id} [data-krok].odkryto`)].map((e) => +e.dataset.krok)).size;

const POPIS = {
  radio: ['Rádiové vlny', 'Mají největší vlnovou délku ze všech.', 'Přenášejí rozhlas a hlas z vysílaček.'],
  mikro: ['Mikrovlny', 'V troubě rozhýbou molekuly vody v jídle a to se ohřeje.', 'Přenášejí Wi-Fi, mobilní signál a data z družic.'],
  infra: ['Infračervené záření', 'Vydává ho každé teplé těleso, i my. Cítíme ho jako teplo.', 'Využívá ho dálkový ovladač a termokamera.'],
  svetlo: ['Viditelné světlo', 'Jediný druh, který naše oči vidí. Je to jen úzký proužek.', 'Vidíme díky němu a rostliny z něj berou energii.'],
  uv: ['Ultrafialové záření (UV)', 'Opaluje, ale taky pálí kůži a škodí očím.', 'Ničí bakterie, a tak se jím dezinfikuje.'],
  rtg: ['Rentgenové záření', 'Svaly a kůží projde snadno, kosti ho zadrží víc.', 'Lékař díky němu uvidí zlomeninu.'],
  gama: ['Záření gama', 'Vychází z jader atomů. Má nejvíc energie a je nebezpečné.', 'Lékaři jím ničí nádory.'],
};

// ---------- stav obrazovek ----------
const stav = { lam: 3, spe: naPosuvnik(DRUHY[0].typ), nm: 580, c: 500, ste: { druh: 'dve', nm: 650, faze: 0, fotonu: 0 }, fot: { svetlo: 'cervene', hodne: false, sviti: false }, inf: { kamerou: false, t: 70 } };
const FOTONU = 2500, ZA_SEKUNDU = 14; // kolik fotonů dopadne, začíná se pomalu
let cast = '', ceka = false, posledni = 0, odkryto = 0, hned = true, bezi = 0;

let model = null;
try {
  model = vytvorModel($('platno'), { med: '#c9722c', kostra: barva('--m-kostra'), zem: barva('--m-zem'), inkoust: barva('--inkoust'), proud: barva('--proud'), kladny: barva('--kladny'), zaporny: barva('--zaporny'), stin: 0.16, expozice: 1, okoli: 0.55 });
} catch (e) {
  document.body.classList.add('bez-modelu');
}

// co ukazuje model na obrazovce, která je právě vidět
function zapojeni() {
  const n = krokuVidet(cast);
  if (cast === 'vlna') return { lam: stav.lam, magn: n > 1, delka: n > 2 };
  if (cast === 'barvy') return { rozklad: n > 0, nm: stav.nm };
  return { ...stav.fot };
}

// ---------- kreslení, jen když je proč ----------
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
const viditelny = (p) => { const { kdy, co } = p.dataset; return (!kdy || krokuVidet(cast) >= +kdy) && (!co || Boolean(model?.leti())); };
const napis = (id, t) => { if ($(id).innerHTML !== t) $(id).innerHTML = t; };
function snimek(cas) {
  ceka = false; const dt = Math.min(Math.max(cas - posledni, 0), 60) / 1000; posledni = cas; let jede = false;
  if (S_MODELEM.includes(cast)) {
    const z = zapojeni(); if (model) { model.ukaz(z, hned || klid.matches); jede = model.krok(dt, klid.matches); model.kresli(); umisti(model, cast, viditelny); } else nahrada(z);
  } else if (cast === 'sterbiny') {
    const s = stav.ste, slabe = s.druh === 'slabe'; if (klid.matches) { s.faze = 0.3; s.fotonu = FOTONU; } else { s.faze = (s.faze + dt * 0.7) % 1; if (slabe && s.fotonu < FOTONU) { bezi += dt; s.fotonu = Math.min(FOTONU, Math.floor(ZA_SEKUNDU * bezi + 3.2 * bezi ** 2.6)); } jede = true; }
    napis('obr-sterbiny', sterbiny2d({ sterbin: s.druh === 'jedna' ? 1 : 2, nm: s.nm, faze: s.faze, fotony: slabe ? s.fotonu : null }));
  }
  hned = false; if (jede && !ceka && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) kresli(); });
const nahrada = (z) => napis('nahrada', { vlna: vlna2d, barvy: hranol2d, fotoefekt: (q) => fotoefekt2d({ ...q, leti: q.sviti && vyrazi(q.svetlo) }) }[cast](z).replace('class="schema', 'class="nahradni schema') + '<p>3D model se tady nespustil, místo něj je kresba.</p>');
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
model?.ovladani.addEventListener('change', kresli);

// ---------- spektrum: sedm druhů po jednom ----------
const kolikaty = () => druh(zPosuvniku(stav.spe)), jdiNa = (i) => { stav.spe = naPosuvnik(DRUHY[i].typ); prekresli(); };
const spektrum = { zmena() {}, popis: () => 'Další druh', zbyva: () => kolikaty() < DRUHY.length - 1, dal() { jdiNa(kolikaty() + 1); }, jdeZpet: () => kolikaty() > 0, zpet() { jdiNa(kolikaty() - 1); } };
$('spe-l').addEventListener('input', (e) => { stav.spe = +e.target.value; prekresli(); spektrum.zmena(); });
$('obr-spektrum').addEventListener('click', (e) => { const g = e.target.closest('.z-pas'); if (g) { jdiNa(DRUHY.findIndex((d) => d.id === g.dataset.id)); spektrum.zmena(); } });

const list2 = pracovniList($('list2'), OTAZKY.slice(5)); [...$('list2').querySelectorAll('.otazky button')].forEach((b, j) => { b.firstChild.textContent = j + 6; });
const kroky = { spektrum, list: pracovniList($('list'), OTAZKY.slice(0, 5)), list2 };
const posuvnik = (id, zmen) => $(id).addEventListener('input', (e) => { zmen(+e.target.value); prekresli(); }), vyber = (id, zmen) => $(id).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { zmen(b.dataset.h); prekresli(); } });
posuvnik('vln-l', (x) => { stav.lam = x; }); posuvnik('bar-nm', (x) => { stav.nm = x; }); posuvnik('zar-c', (x) => { stav.c = x; }); posuvnik('ste-nm', (x) => { stav.ste.nm = x; }); posuvnik('inf-t', (x) => { stav.inf.t = x; });
const pokus = (h) => { stav.ste.druh = h; stav.ste.fotonu = 0; bezi = 0; };
vyber('ste-vyber', pokus); vyber('fot-vyber', (h) => { stav.fot.svetlo = h; stav.fot.sviti = true; }); vyber('inf-vyber', (h) => { stav.inf.kamerou = h === 'kamerou'; });
$('fot-sila').addEventListener('click', () => { stav.fot.hodne = !stav.fot.hodne; stav.fot.sviti = true; prekresli(); });

// ---------- přepsání textů podle stavu ----------
const dil = (id, x) => { const e = $(id); e.value = x; e.style.setProperty('--dil', (e.value - e.min) / (e.max - e.min)); };
const vybrano = (id, h) => { for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.h === h); };
const LAMPY = { cervene: 'červené světlo', modre: 'modré světlo', uv: 'UV záření' };
function prekresli() {
  if (cast === 'vlna') { dil('vln-l', stav.lam); napis('vln-lv', `${cislo(stav.lam)}${NB}m`); napis('vln-f', frekvenceText(frekvence(stav.lam))); }
  if (cast === 'spektrum') {
    const lam = zPosuvniku(stav.spe), id = DRUHY[druh(lam)].id, [jmeno, co, uziti] = POPIS[id]; dil('spe-l', stav.spe); $('spe-l').setAttribute('aria-valuetext', `${delkaText(lam)}, ${jmeno}`);
    napis('obr-spektrum', spektrum2d({ lam })); napis('obr-druh', PRIKLADY[id]); napis('obr-vlnka', vlnka2d({ lam })); napis('spe-jmeno', jmeno); napis('spe-text', pevne(co)); napis('spe-uziti', pevne(uziti)); napis('spe-lam', delkaText(lam)); napis('spe-jako', prirovnani(lam)); napis('spe-f', frekvenceText(frekvence(lam)));
  }
  if (cast === 'barvy') { const b = barvaVlny(stav.nm); dil('bar-nm', stav.nm); $('bar-vzorek').style.background = b; napis('bar-nmv', `${stav.nm}${NB}nm`); napis('bar-jmeno', jmenoBarvy(stav.nm)); napis('bar-stitek', `${jmenoBarvy(stav.nm)}, ${stav.nm}${NB}nm`); }
  if (cast === 'zarovka') { const p = 100 * podil(stav.c); dil('zar-c', stav.c); napis('zar-cv', `${cislo(stav.c, 0)}${NB}°C`); napis('zar-jak', zar(stav.c)); napis('zar-p', p < 0.5 ? `skoro${NB}nic` : `asi${NB}${cislo(p, 0)}${NB}%`); napis('obr-zarovka', zareni2d({ c: stav.c })); }
  if (cast === 'sterbiny') { vybrano('ste-vyber', stav.ste.druh); dil('ste-nm', stav.ste.nm); napis('ste-nmv', `${jmenoBarvy(stav.ste.nm)}, ${stav.ste.nm}${NB}nm`); }
  if (cast === 'fotoefekt') { const { svetlo, hodne, sviti } = stav.fot, leti = vyrazi(svetlo); vybrano('fot-vyber', svetlo); $('fot-sila').textContent = hodne ? 'Svítit slabě' : 'Svítit silně'; napis('fot-e', `${cislo(fotonu(svetlo))}${NB}eV`); napis('fot-stav', sviti ? (leti ? 'vyletují' : 'nevyletují') : 'lampa nesvítí'); napis('fot-lampa', LAMPY[svetlo]); }
  if (cast === 'slunce') napis('obr-slunce', slunce2d({ krok: Math.min(4, odkryto) }));
  if (cast === 'uv') napis('obr-uv', kuze2d({ krok: Math.min(3, odkryto) }));
  if (cast === 'infra') { const { kamerou, t } = stav.inf; vybrano('inf-vyber', kamerou ? 'kamerou' : 'ocima'); dil('inf-t', t); napis('inf-tv', kamerou ? `${t}${NB}°C` : '?'); napis('obr-infra', mistnost2d({ termokamera: kamerou, hrnek: t })); }
  $('legenda').textContent = pevne({ vlna: model ? `Šipky ukazují, jak silné je pole a kam míří. Vlna je tu asi ${zpomaleni} milionkrát zpomalená.` : 'Čárky od osy ukazují, jak silné je pole a kam míří.', barvy: 'Rozdíl mezi barvami je zvětšený, skutečný hranol je ohne víc podobně. Odstíny jsou přibližné.', fotoefekt: 'UV záření okem nevidíme, jeho barva je jen pro rozlišení. Velikosti nejsou ve správném poměru.' }[cast] || '');
  kresli();
}

// ---------- části hodiny, které se nemění ----------
for (const [k, o] of Object.entries(UVOD)) $(`o-${k}`).innerHTML = o; for (const [k, o] of Object.entries(SVITI)) $(`l-${k}`).innerHTML = o; for (const [k, o] of Object.entries(FYZICI)) $(`f-${k}`).innerHTML = o;
$('obr-zapis').innerHTML = zapis2d();

function velikost() { if (model && S_MODELEM.includes(cast)) model.velikost(scena.clientWidth, scena.clientHeight); kresli(); }
function podleKroku(id, n) {
  if (id === 'vlna' && !n) stav.lam = 3;
  if (id === 'barvy') stav.nm = [580, 580, 400, 580, 580][n];
  if (id === 'zarovka') stav.c = [500, VLAKNO, VLAKNO, WOLFRAM + 78, VLAKNO][n];
  if (id === 'sterbiny') { if (!n) stav.ste.nm = 650; const h = ['dve', 'dve', 'jedna', 'slabe', 'slabe'][n]; if (h !== stav.ste.druh || !n) pokus(h); }
  if (id === 'fotoefekt') Object.assign(stav.fot, { sviti: n > 0, svetlo: n > 1 ? 'uv' : 'cervene', hodne: n === 1 || n === 4 });
  if (id === 'infra') { if (!n) stav.inf.t = 70; stav.inf.kamerou = n > 1; }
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
window.__hodina = { stav, model, zapojeni, POPIS, FOTONU, SLUNCE };
