import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList, pevne } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { NB, cislo, delkaText, PULENI, kousek, prirovnani, JADRO_ZLATA, uhel, PRIROVNANI, zvetsenyAtom, NEJVIC, UKOLY, rozbor, ATOMY, IZOTOPY, castic, PROTONU, NEUTRONU, ELEKTRONU } from './vypocet.js';
import { vytvorModel } from './model.js';
import { drat2d, OBJEVY, rozptyl2d, drahaVedle, alfaPosun, KRAT, velikost2d, sily2d, znacka2d, izotop2d, MODELY, bohr2d, pokus2d, atom2d, orbital2d } from './schema.js';
import { OTAZKY } from './list.js';
import { HLEDANI } from './orbitaly.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement), barva = (n) => css.getPropertyValue(n).trim();
const klid = matchMedia('(prefers-reduced-motion: reduce)');
const POHLED = { pokus: 'pokus', bohr: 'atom', stavba: 'atom', orbitaly: 'orbital' }, S_MODELEM = Object.keys(POHLED);
const krokuVidet = (id) => new Set([...document.querySelectorAll(`#${id} [data-krok].odkryto`)].map((e) => +e.dataset.krok)).size;

// ---------- stav obrazovek ----------
const LITHIUM = { p: 3, n: 4, e: 3 }, VODIK = { p: 1, n: 0, e: 1 };
const stav = { pul: 0, strili: false, roz: { rezim: 'pudink', kolik: 1, faze: 0 }, vel: 'hrasek', sta: { ...VODIK, ukol: 0 }, sil: { co: 'obal', x: 2 }, zna: 'li', izo: 'vodik', orb: { co: 's1', kolik: 0 } };
let cast = '', ceka = false, posledni = 0, odkryto = 0, hned = true;

let model = null;
try {
  model = vytvorModel($('platno'), { med: '#c9722c', kostra: barva('--m-kostra'), zem: barva('--m-zem'), inkoust: barva('--inkoust'), proud: barva('--proud'), kladny: barva('--kladny'), zaporny: barva('--zaporny'), stin: 0.16, expozice: 1, okoli: 0.55 });
} catch (e) {
  document.body.classList.add('bez-modelu');
}

// co ukazuje model na obrazovce, která je právě vidět
function zapojeni() {
  if (cast === 'pokus') return { strili: stav.strili };
  if (cast === 'bohr') return { ...LITHIUM, stoji: krokuVidet(cast) > 3, toci: false };
  if (cast === 'orbitaly') return { co: stav.orb.co, hledani: HLEDANI[stav.orb.kolik], bublina: krokuVidet(cast) > 2 || stav.orb.co === 'neon' };
  const { p, n, e } = stav.sta; return { p, n, e, stoji: false, toci: true };
}

// ---------- kreslení, jen když je proč ----------
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
const viditelny = (p) => (!p.dataset.kdy || krokuVidet(cast) >= +p.dataset.kdy) && (!p.dataset.orb || (p.dataset.orb === 'neon') === (stav.orb.co === 'neon')) && (p.dataset.kotva !== 'elektron' || model.dojel()); // elektron dostane popisek, až se zastaví
const napis = (id, t) => { if ($(id).innerHTML !== t) $(id).innerHTML = t; };
const DOBA = 3.2; let cestaKlic = '', cesta = []; // za kolik sekund částice proletí obrázkem
function snimek(cas) {
  ceka = false; const dt = Math.min(Math.max(cas - posledni, 0), 60) / 1000; posledni = cas; let jede = false;
  if (S_MODELEM.includes(cast)) {
    const z = zapojeni(); if (model) { model.ukaz(z, hned || klid.matches); jede = model.krok(dt, klid.matches); model.kresli(); umisti(model, cast, viditelny); } else nahrada(z);
  } else if (cast === 'rozptyl') {
    const r = stav.roz, klic = `${r.rezim} ${r.kolik}`; if (klic !== cestaKlic) { cestaKlic = klic; cesta = drahaVedle(r.kolik, r.rezim); }
    r.faze = klid.matches ? 0.3 : (r.faze + dt / DOBA) % 1; $('roz-alfa')?.setAttribute('transform', alfaPosun(cesta[Math.min(cesta.length - 1, Math.round(r.faze * (cesta.length - 1)))])); jede = !klid.matches;
  }
  hned = false; if (jede && !ceka && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) kresli(); });
const nahrada = (z) => napis('nahrada', ({ pokus: pokus2d, orbitaly: orbital2d }[cast] || atom2d)(z).replace('class="schema', 'class="nahradni schema') + '<p>3D model se tady nespustil, místo něj je kresba.</p>');
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
model?.ovladani.addEventListener('change', kresli);

// ---------- ovládání ----------
const ukoly = { zmena() {}, popis: () => 'Další úkol', zbyva: () => stav.sta.ukol < UKOLY.length - 1, dal() { stav.sta.ukol++; prekresli(); }, jdeZpet: () => stav.sta.ukol > 0, zpet() { stav.sta.ukol--; prekresli(); } };
const list2 = pracovniList($('list2'), OTAZKY.slice(6)); [...$('list2').querySelectorAll('.otazky button')].forEach((b, j) => { b.firstChild.textContent = j + 7; });
const kroky = { stavba: ukoly, list: pracovniList($('list'), OTAZKY.slice(0, 6)), list2 };
const posuvnik = (id, zmen) => $(id).addEventListener('input', (e) => { zmen(+e.target.value); prekresli(); }), vyber = (id, zmen) => $(id).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { zmen(b.dataset.h); prekresli(); } });
posuvnik('pul-n', (x) => { stav.pul = x; }); posuvnik('roz-b', (x) => { stav.roz.kolik = x; }); posuvnik('sil-x', (x) => { stav.sil.x = x; });
vyber('roz-vyber', (h) => { stav.roz.rezim = h; stav.roz.faze = 0; }); vyber('vel-vyber', (h) => { stav.vel = h; }); vyber('sil-vyber', (h) => { stav.sil.co = h; }); vyber('zna-vyber', (h) => { stav.zna = h; }); vyber('izo-vyber', (h) => { stav.izo = h; }); vyber('orb-vyber', (h) => { stav.orb.co = h; }); posuvnik('orb-n', (x) => { stav.orb.kolik = x; });
$('strilet').addEventListener('click', () => { stav.strili = !stav.strili; prekresli(); });
$('sta-pocty').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const { c, o } = b.dataset, s = stav.sta; s[c] = Math.max(0, Math.min(NEJVIC[c], s[c] + +o)); prekresli(); });

// ---------- přepsání textů podle stavu ----------
const dil = (id, x) => { const e = $(id); e.value = x; e.style.setProperty('--dil', (e.value - e.min) / (e.max - e.min)); };
const vybrano = (id, h) => { for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.h === h); };
const znak = (zn, A, Z) => `<div class="znak"><span class="cis">${A}</span><span>${zn}</span><span class="cis">${Z}</span></div>`;
function prekresli() {
  if (cast === 'otazka') { dil('pul-n', stav.pul); napis('pul-nv', `${stav.pul}krát`); napis('pul-jako', pevne(prirovnani(kousek(stav.pul)))); napis('obr-drat', drat2d(stav.pul)); }
  if (cast === 'pokus') { $('strilet').textContent = stav.strili ? 'Zastavit' : 'Střílet částice alfa'; $('strilet').setAttribute('aria-pressed', stav.strili); }
  if (cast === 'rozptyl') {
    const { rezim, kolik } = stav.roz, u = rezim === 'pudink' ? 0 : uhel(kolik * JADRO_ZLATA); vybrano('roz-vyber', rezim); dil('roz-b', kolik);
    napis('roz-bv', rezim === 'pudink' ? '' : kolik ? `${cislo(kolik)}× šířka jádra vedle` : 'přesně na jádro'); napis('roz-u', rezim === 'pudink' ? `skoro${NB}vůbec` : kolik ? `o${NB}${cislo(u, 0)}°` : 'o 180°, vrátí se'); napis('obr-rozptyl', rozptyl2d({ rezim, kolik, svazek: odkryto > 3 }));
    napis('roz-pozn', pevne(rezim === 'jadro' ? `Celý atom je asi ${KRAT}krát širší než tenhle obrázek. Částice je zvětšená.` : 'Obrázek ukazuje jen malý kousek atomu. Částice je zvětšená.'));
  }
  if (cast === 'velikost') { const d = PRIROVNANI[stav.vel][1]; vybrano('vel-vyber', stav.vel); napis('vel-j', delkaText(d)); napis('vel-a', delkaText(zvetsenyAtom(d))); napis('obr-velikost', velikost2d(stav.vel)); }
  if (cast === 'stavba') {
    const s = stav.sta, r = rozbor(s), i = s.ukol, [ukol, splneno] = UKOLY[i]; for (const c of ['p', 'n', 'e']) napis(`sta-${c}`, String(s[c]));
    for (const b of $('sta-pocty').querySelectorAll('button')) { const x = s[b.dataset.c] + +b.dataset.o; b.disabled = x < 0 || x > NEJVIC[b.dataset.c]; }
    napis('sta-znak', r.prvek ? znak(r.prvek[0], r.nukleonu, s.p) : ''); napis('sta-jmeno', r.prvek ? `${r.prvek[1]}${NB}${r.nukleonu}` : 'bez protonů'); napis('sta-druh', pevne(r.naboj && r.prvek ? `${r.druh} (náboj ${Math.abs(r.naboj)}${r.naboj > 0 ? '+' : '−'})` : r.druh)); napis('sta-jadro', r.prvek ? `jádro ${r.stabilni ? 'je stabilní' : 'je nestabilní'}` : '');
    napis('sta-kolik', `${i + 1} z${NB}${UKOLY.length}`); napis('sta-ukol', pevne(ukol)); napis('sta-ok', splneno(s) ? 'Splněno!' : '');
  }
  if (cast === 'sily') { const { co, x } = stav.sil; vybrano('sil-vyber', co); dil('sil-x', x); $('sil-posuv').style.visibility = co === 'jadro' ? '' : 'hidden'; napis('sil-xv', x === 1 ? 'dotýkají se' : `${cislo(x)}× šířka protonu`); napis('obr-sily', sily2d(stav.sil)); }
  if (cast === 'znacka') { const [, , p, A] = ATOMY[stav.zna]; vybrano('zna-vyber', stav.zna); napis('zna-p', String(p)); napis('zna-n', odkryto > 2 ? String(A - p) : '?'); napis('zna-e', String(p)); napis('zna-vyp', `${A}${NB}−${NB}${p}${NB}=${NB}${A - p}`); napis('obr-znacka', znacka2d({ id: stav.zna, krok: odkryto })); }
  if (cast === 'izotopy') {
    const { znacka, p, druhy } = IZOTOPY[stav.izo]; vybrano('izo-vyber', stav.izo); $('izo-karty').className = `trojice ${['', 'nuklid', 'izotop', 'prvek'][odkryto]}`;
    napis('izo-karty', druhy.map(([A, jmeno, stab]) => `<div><div class="kresba">${izotop2d(p, A)}</div><h2><sup>${A}</sup>${znacka}${NB} ${jmeno}</h2><p>${castic(p, PROTONU)}, ${castic(A - p, NEUTRONU)}, ${castic(p, ELEKTRONU)}</p><p><b>${stab ? 'stabilní' : 'nestabilní, časem se rozpadá'}</b></p></div>`).join(''));
  }
  if (cast === 'orbitaly') { vybrano('orb-vyber', stav.orb.co); dil('orb-n', stav.orb.kolik); napis('orb-nv', `${cislo(HLEDANI[stav.orb.kolik], 0)}krát`); }
  $('legenda').textContent = pevne({ pokus: 'Odražených částic je tu mnohem víc než v pokusu, jinak bychom čekali dlouho.' + (model ? ' Zelené tečky jsou záblesky.' : ''), bohr: 'Velikosti ani vzdálenosti nejsou ve správném poměru, barvy jsou jen pro rozlišení.', stavba: 'Velikosti ani vzdálenosti nejsou ve správném poměru, barvy jsou jen pro rozlišení.', orbitaly: 'Každá tečka je jedno místo, kde jsme elektron našli. Jádro je mnohem zvětšené a každý tvar je zvětšený jinak.' }[cast] || '');
  kresli();
}

// ---------- části hodiny, které se nemění ----------
for (const [k, o] of Object.entries(OBJEVY)) $(`o-${k}`).innerHTML = o; for (const [k, o] of Object.entries(MODELY)) $(`m-${k}`).innerHTML = o;
$('obr-zapis').innerHTML = bohr2d();

function velikost() { if (model && S_MODELEM.includes(cast)) model.velikost(scena.clientWidth, scena.clientHeight); kresli(); }
function podleKroku(id, n) {
  if (id === 'otazka') stav.pul = n ? PULENI : 0;
  if (id === 'pokus') stav.strili = n > 0;
  if (id === 'rozptyl') Object.assign(stav.roz, { rezim: n > 1 ? 'jadro' : 'pudink', kolik: [1, 1, 1, 0, 1][n], faze: 0 });
  if (id === 'orbitaly') Object.assign(stav.orb, { co: ['s1', 's1', 's1', 's1', 'p2', 'neon'][n], kolik: [0, 2, 7, 7, 7, 7][n] });
  if (id === 'sily') Object.assign(stav.sil, { co: n > 1 ? 'jadro' : 'obal', x: n > 2 ? 1 : 2 });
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
window.__hodina = { stav, model, zapojeni, UKOLY };
