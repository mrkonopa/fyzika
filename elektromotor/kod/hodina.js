import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList, pevne } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { START, VARIANTY, SKLUZ, proud, klidovy, posun, stoji, otacek, vMrtve, postrc, obeh, jizda } from './vypocet.js';
import { vytvorModel } from './model.js';
import { OTAZKA, VYUZITI, KOLOBEZKA, motor2d, stridavy, faraday2d, tok } from './schema.js';
import { OTAZKY } from './list.js';
import { priklady } from './priklady.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement), barva = (n) => css.getPropertyValue(n).trim();
const klid = matchMedia('(prefers-reduced-motion: reduce)');
const S_MODELEM = ['otoci', 'komutator', 'casti', 'pokus', 'faraday'], S_MOTOREM = ['otoci', 'komutator', 'pokus'];
const krokuVidet = (id) => new Set([...document.querySelectorAll(`#${id} [data-krok].odkryto`)].map((e) => +e.dataset.krok)).size;

// Co ukázat u pokusů s motorem: výsledek a důvod
const PROC = {
  privody: ['Ano, na druhou stranu', 'Proud v cívce teče opačně, takže se vymění póly rotoru. Magnet ho táhne na opačnou stranu.'],
  magnety: ['Ano, na druhou stranu', 'Póly rotoru zůstaly stejné, ale magnet je má obráceně. Táhne ho na opačnou stranu.'],
  oboji: ['Ano, stejně jako předtím', 'Vyměnily se póly rotoru i magnetu. Proto motor s elektromagnetem ve statoru jede i na střídavý proud.'],
  krouzky: ['Ne, jen se pootočí', 'Proud v cívce teče pořád stejně a póly se nevymění. Rotor se zastaví u opačných pólů magnetu.'],
};
const PORADI = Object.keys(PROC);

// ---------- stav obrazovek ----------
const stav = { rozlozeno: false, varianta: PORADI[0], proc: false, spusteno: false, fProud: false, fSmer: 1, tocise: false, rezim: '' };
// motor: s = výpočet, cil = kam rotor dojede v krocích výkladu, bezi = točí se podle výpočtu
const mo = { s: klidovy(), zapnuto: false, bezi: false, cil: START };
const fa = { fi: 0.9 }, st = { fi: 0.6, u: 0.6, uDC: klidovy() }, jz = { e: 0.9, v: 0, cesta: 0 };
let cast = '', ceka = false, posledni = 0;
const va = () => VARIANTY[cast === 'pokus' ? stav.varianta : cast === 'otoci' ? 'krouzky' : 'bezny'];

let model = null;
try {
  model = vytvorModel($('platno'), { med: '#c9722c', kostra: barva('--m-kostra'), zem: barva('--m-zem'), inkoust: barva('--inkoust'), sever: barva('--sever'), jih: barva('--jih'), proud: '#5b2a86', stin: 0.16, expozice: 1, okoli: 0.55 });
} catch (e) {
  document.body.classList.add('bez-modelu');
}

const kamSeToci = () => (Math.abs(mo.s.w) > 0.4 ? Math.sign(mo.s.w) : 0);
function proModel() {
  if (cast === 'faraday') return { fi: fa.fi, zapnuto: stav.fProud, smer: stav.fSmer };
  const v = va(); return { u: mo.s.u, i: proud(mo.s.u, mo.zapnuto, v), zapnuto: mo.zapnuto, smer: v.smer, pole: v.pole, komutator: v.komutator, kam: kamSeToci(), rozlozeno: cast === 'casti' && stav.rozlozeno };
}

// ---------- pohyb: motor buď dojíždí do polohy kroku, nebo běží výpočet ----------
function krokMotoru(dt) {
  if (mo.bezi) {
    posun(mo.s, dt, mo.zapnuto, va());
    if (stoji(mo.s, mo.zapnuto, va())) { mo.cil = mo.s.u; mo.bezi = mo.zapnuto && va().komutator; }
    return mo.bezi;
  }
  if (mo.s.u === mo.cil) { mo.s.w = 0; return false; }
  const d = mo.cil - mo.s.u, o = dt * 1.5; if (klid.matches || Math.abs(d) <= o) { mo.s.u = mo.cil; mo.s.w = 0; } else { mo.s.u += Math.sign(d) * o; mo.s.w = Math.sign(d) * 1.5; } return true;
}
function doKlidu(u = START) { mo.s = klidovy(u); mo.zapnuto = mo.bezi = false; mo.cil = u; }
function zapni(ano) {
  mo.zapnuto = ano; mo.bezi = true; if (!ano) return;
  mo.s.z = mo.s.u; postrc(mo.s, va());
}
// dopočítá pohyb rovnou do konce (při omezeném pohybu)
function dojed() { for (let i = 0; i < 1200 && !stoji(mo.s, mo.zapnuto, va()); i++) posun(mo.s, 1 / 60, mo.zapnuto, va()); mo.bezi = false; mo.cil = mo.s.u; }

const ANIMACE = {
  typy(dt) {
    if (stav.tocise) { st.fi += 2.4 * dt; st.u += 2.4 * SKLUZ * dt; posun(st.uDC, dt, true, VARIANTY.privody); }
    $('obr-ss').innerHTML = motor2d({ u: st.uDC.u, zapnuto: stav.tocise, varianta: 'privody', popis: 'Stejnosměrný motor zepředu: magnet, rotor s cívkou, komutátor a kartáče' }); $('obr-st').innerHTML = stridavy(st); return stav.tocise;
  },
  generator(dt) {
    jizda(jz, dt, stav.rezim); jz.cesta += jz.v * dt; if (jz.v === 0) stav.rezim = stav.rezim === 'jet' ? 'jet' : '';
    // řídítka jsou vlevo: koloběžka jede doleva, silnice pod ní ubíhá doprava a kola se točí proti směru hodinových ručiček
    const g = $('obr-kolobezka'), tece = stav.rezim && jz.v > 0 ? stav.rezim : ''; $('g-energie').setAttribute('width', (258 * jz.e).toFixed(1)); $('g-cesta').setAttribute('transform', `translate(${((jz.cesta * 520) % 100).toFixed(1)} 0)`);
    for (const k of g.querySelectorAll('.kolo-t')) k.setAttribute('transform', `rotate(${(-(jz.cesta * 414) % 360).toFixed(1)})`);
    if (g.dataset.tok !== tece) { g.dataset.tok = tece; $('g-tok').innerHTML = tok(tece); }
    udaje(); return jz.v > 0 || stav.rezim === 'jet';
  },
};

// ---------- kdy je který popisek vidět ----------
const viditelny = (p) => {
  const k = p.dataset.kdy; if (!k) return true;
  if (/^d\d$/.test(k)) return krokuVidet(cast) >= +k[1] && (cast !== 'casti' || model?.stoji() !== false);
  return k === 'stojiF' ? !stav.fProud : stav.varianta === k;
};

// ---------- kreslení, jen když je proč ----------
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
let hned = true; // po příchodu na obrazovku je model rovnou v cílové poloze
const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
function snimek(cas) {
  ceka = false; const dt = Math.min(Math.max(cas - posledni, 0), 60) / 1000; posledni = cas; let jede = false;
  if (ANIMACE[cast]) jede = ANIMACE[cast](dt);
  else if (S_MODELEM.includes(cast)) {
    if (S_MOTOREM.includes(cast)) jede = krokMotoru(dt);
    else if (cast === 'faraday' && stav.fProud) { fa.fi = obeh(fa.fi, dt, stav.fSmer); jede = true; }
    const p = proModel(); udaje();
    if (model) { model.ukaz(p, hned || klid.matches); hned = false; jede = model.krok(dt) || jede; model.kresli(); umisti(model, cast, viditelny); } else nahrada(p);
  }
  if (jede && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) kresli(); });
let nahradni = '';
function nahrada(p) {
  const obr = cast === 'faraday' ? faraday2d(p) + `<p>${p.zapnuto ? `Drát krouží kolem magnetu, shora viděno ${p.smer > 0 ? 'po směru' : 'proti směru'} hodinových ručiček.` : 'Proud neteče, drát visí v klidu.'}</p>` : motor2d({ u: mo.s.u, zapnuto: mo.zapnuto, varianta: cast === 'pokus' ? stav.varianta : cast === 'otoci' ? 'krouzky' : 'bezny' }) + (cast === 'casti' ? '<p>Dokola je stator, uprostřed rotor s cívkou. Zlaté půlkroužky jsou komutátor, tmavé obdélníky kartáče.</p>' : '');
  const cele = `${obr.replace('class="schema', 'class="schema nahradni')}<p>3D model se tady nespustil, místo něj je plošná kresba.</p>`;
  if (cele !== nahradni) $('nahrada').innerHTML = pevne(nahradni = cele);
}
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
model?.ovladani.addEventListener('change', kresli);

// ---------- tlačítka ----------
const volba = (id, akce) => $(id).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { akce(b.dataset.h); prekresli(); } });
const naTl = (id, akce) => $(id).addEventListener('click', () => { akce(); prekresli(); });
naTl('znovu', () => { doKlidu(); zapni(true); });
naTl('spust', () => { if (mo.zapnuto && mo.bezi) zapni(false); else zapni(true); });
naTl('rozloz', () => { stav.rozlozeno = !stav.rozlozeno; });
volba('f-proud', (h) => { stav.fProud = h === '1'; }); naTl('f-smer', () => { stav.fSmer = -stav.fSmer; });
naTl('roztoc', () => { stav.tocise = !stav.tocise; if (stav.tocise) postrc(st.uDC, VARIANTY.privody); });
volba('jizda', (h) => { if (h === 'jet' && jz.e < 0.5) jz.e = 0.9; stav.rezim = h === 'brzdit' && jz.v === 0 ? '' : h; });
const novyPokus = (v) => { doKlidu(); Object.assign(stav, { varianta: v, proc: false, spusteno: false }); };
volba('varianty', (h) => { novyPokus(h); pokus.zmena(); });
$('zapni').addEventListener('click', () => { spustPokus(!mo.zapnuto); prekresli(); pokus.zmena(); });
function spustPokus(ano) { if (ano) stav.spusteno = true; zapni(ano); }
// „Dál“ u pokusů: zapnout → proč → další pokus
const poradi = () => PORADI.indexOf(stav.varianta);
const pokus = {
  zmena() {}, popis: () => (!stav.spusteno ? 'Zapnout' : !stav.proc ? 'Proč?' : 'Další pokus'),
  zbyva: () => !stav.proc || poradi() < PORADI.length - 1,
  dal() { if (!stav.spusteno) spustPokus(true); else if (!stav.proc) stav.proc = true; else novyPokus(PORADI[poradi() + 1]); prekresli(); },
  jdeZpet: () => stav.proc || stav.spusteno || poradi() > 0,
  zpet() { if (stav.proc) stav.proc = false; else if (stav.spusteno) novyPokus(stav.varianta); else { novyPokus(PORADI[poradi() - 1]); stav.spusteno = stav.proc = true; } prekresli(); },
};

// údaje, které se mění i během pohybu
const napis = (id, t) => { if ($(id).textContent !== t) $(id).textContent = t; };
function udaje() {
  const i = proud(mo.s.u, mo.zapnuto, va()), w = mo.s.w; napis('k-proud', i ? 'teče' : 'neteče'); $('k-proud').className = i ? 'proud' : '';
  if (cast === 'pokus') { napis('smer', Math.abs(w) < 0.4 ? 'stojí' : !va().komutator ? 'kývá se' : w < 0 ? 'po směru hodin' : 'proti směru hodin'); napis('otacky', stav.spusteno ? String(otacek(mo.s)) : '–'); }
  if (cast === 'komutator') { const kde = mo.bezi ? faze(mo.s.u) : krokuVidet('komutator'); document.querySelectorAll('#komutator .retez li').forEach((li, j) => li.classList.toggle('ted', j + 1 === kde)); }
  if (cast === 'generator') napis('g-stav', pevne(jz.v === 0 ? 'stojí' : stav.rezim === 'jet' ? 'jede, motor bere energii z baterie' : stav.rezim === 'brzdit' ? 'brzdí, motor pracuje jako generátor' : 'jede setrvačností'));
}
// ve které části půlotáčky rotor je: 1 přitažení, 2 mezera, 3 přepnutí, 4 odpuzení (točí se po směru hodinových ručiček)
function faze(u) { const zbyva = ((u % Math.PI) + Math.PI) % Math.PI; return vMrtve(u) ? 2 : zbyva > Math.PI * 0.8 ? 3 : zbyva > Math.PI / 2 ? 4 : 1; }
function prekresli() {
  for (const [id, h] of [['varianty', stav.varianta], ['f-proud', +stav.fProud], ['jizda', stav.rezim]]) for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.h === String(h));
  $('znovu').disabled = krokuVidet('otoci') < 4; $('spust').textContent = mo.zapnuto && mo.bezi ? 'Zastavit motor' : 'Spustit motor';
  $('rozloz').textContent = stav.rozlozeno ? 'Složit motor' : 'Rozložit motor'; $('roztoc').textContent = stav.tocise ? 'Zastavit' : 'Roztočit oba motory'; $('zapni').textContent = mo.zapnuto ? 'Vypnout proud' : 'Zapnout proud';
  $('proc').classList.toggle('odkryto', stav.proc); $('proc').firstElementChild.textContent = PROC[stav.varianta][0]; $('proc').lastElementChild.textContent = pevne(PROC[stav.varianta][1]);
  $('legenda').hidden = cast === 'casti'; udaje(); kresli();
}

// ---------- části hodiny ----------
for (const [k, o] of Object.entries(OTAZKA)) $(`o-${k}`).innerHTML = o;
for (const [k, o] of Object.entries(VYUZITI)) $(`v-${k}`).innerHTML = o;
$('obr-kolobezka').innerHTML = KOLOBEZKA; $('obr-zapis').innerHTML = motor2d({ u: 2.65 });
const kroky = { pokus, list: pracovniList($('list'), OTAZKY), priklady: priklady($('priklady')) };

function velikost() { if (model && S_MODELEM.includes(cast)) model.velikost(scena.clientWidth, scena.clientHeight); kresli(); }
// poloha rotoru po jednotlivých krocích výkladu komutátoru (ve stupních)
const KROKY = [140, 32, 0, -24, -70].map((x) => (x * Math.PI) / 180);
function naKrok(n) { mo.bezi = false; mo.zapnuto = n > 0; mo.cil = KROKY[n]; if (Math.abs(mo.s.u - mo.cil) > 2 * Math.PI) mo.s.u = mo.cil + ((mo.s.u - mo.cil) % (2 * Math.PI)); }
function naKrokOtoceni(n, ihned) {
  if (n < 4) { doKlidu(); mo.zapnuto = n === 3; return; }
  if (!mo.zapnuto || ihned) { doKlidu(); } zapni(true); if (ihned || klid.matches) dojed();
}
let odkryto = 0;
const rizeni = spustHodinu({
  kroky,
  pri(id) {
    cast = id; odkryto = krokuVidet(id); hned = true; doKlidu(); stav.tocise = false;
    if (id === 'otoci') naKrokOtoceni(odkryto, true);
    if (id === 'komutator') { naKrok(odkryto); mo.s.u = mo.cil; }
    if (id === 'casti') { doKlidu(0.5); stav.rozlozeno = odkryto > 0; }
    if (id === 'pokus') novyPokus(stav.varianta);
    if (id === 'faraday') { fa.fi = 0.9; stav.fProud = false; stav.fSmer = 1; }
    if (id === 'generator') { Object.assign(jz, { e: 0.9, v: 0 }); stav.rezim = ''; }
    if (S_MODELEM.includes(id)) { $(`misto-${id}`).append($('obr-model')); model?.rezim(id); velikost(); }
    prekresli();
  },
  zmena(id) {
    const n = krokuVidet(id), dopredu = n > odkryto, jinak = n !== odkryto; odkryto = n;
    if (id === 'otazka') $('otazka').classList.toggle('ukazano', n > 0);
    if (id === 'otoci' && jinak) naKrokOtoceni(n, !dopredu);
    if (id === 'komutator' && jinak) naKrok(n);
    if (id === 'casti' && jinak) stav.rozlozeno = n > 0;
    if (id === 'faraday' && jinak) stav.fProud = n > 1;
    if (id === 'generator' && dopredu && n < 3) stav.rezim = n === 1 ? 'jet' : jz.v > 0 ? 'brzdit' : '';
    prekresli();
  },
});
for (const k of Object.values(kroky)) k.zmena = rizeni.obnov;
new ResizeObserver(velikost).observe(scena);
document.fonts.load('700 20px Lexend', 'NS+−').catch(() => {}).then(() => { model?.prekresli(); kresli(); });
window.__hodina = { stav, mo, fa, st, jz, model, VARIANTY };
