import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList, pevne } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { VARIANTY, SPONKY, klidovy, kontakt, teceProud, posun } from './vypocet.js';
import { vytvorModel } from './model.js';
import { OTAZKA, VYUZITI, trvaly, vypinany, elektromagnet, zvonek } from './schema.js';
import { OTAZKY } from './list.js';
import { priklady } from './priklady.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement), barva = (n) => css.getPropertyValue(n).trim();
const klid = matchMedia('(prefers-reduced-motion: reduce)');
const S_MODELEM = ['model', 'ocel', 'zvonek', 'deje', 'pokus'], SE_ZVONKEM = ['zvonek', 'deje', 'pokus'];
const krokuVidet = (id) => new Set([...document.querySelectorAll(`#${id} [data-krok].odkryto`)].map((e) => +e.dataset.krok)).size;

// Co ukázat u pokusů se zvonkem: výsledek a důvod
const PROC = {
  privody: ['Ano, zvoní dál', 'Elektromagnetu se jen prohodí póly. Ocelovou kotvu přitáhne severní i jižní pól.'],
  tvrde: ['Ne, udeří jen jednou', 'Jádro zůstane zmagnetované i bez proudu a kotvu už nepustí.'],
  most: ['Ne, udeří jen jednou', 'Proud teče drátem i po odtržení kotvy. Elektromagnet ji drží, dokud nepustíme tlačítko.'],
  mosaz: ['Ne, vůbec neudeří', 'Proud teče, ale mosaz není magnetická. Elektromagnet ji nepřitáhne.'],
};
const PORADI = Object.keys(PROC);

// ---------- stav obrazovek ----------
const stav = {
  tece: false, jadro: true, // elektromagnet se sponkami
  oTece: false, zmagnetovano: false, // dvě jádra vedle sebe; tvrdé si magnetismus pamatuje
  rTece: true, rSmer: 1, // srovnání s trvalým magnetem
  varianta: PORADI[0], proc: false, spusteno: false, // pokusy se zvonkem
};
// zvonek: poloha kotvy x, tlačítko, běžící výpočet a krátká stopa po úderu
const zv = { x: 0, cil: 0, stisk: false, bezi: false, dobeh: false, s: klidovy(), zvuk: 0 };
const va = () => VARIANTY[cast === 'pokus' ? stav.varianta : 'bezny'];
const tece = () => teceProud({ x: zv.x }, zv.stisk, va());
let cast = '', ceka = false, posledni = 0;

let model = null;
try {
  model = vytvorModel($('platno'), { med: '#c9722c', kostra: barva('--m-kostra'), zem: barva('--m-zem'), inkoust: barva('--inkoust'), prim: barva('--prim'), proud: '#5b2a86', stin: 0.16, expozice: 1, okoli: 0.55 });
} catch (e) {
  document.body.classList.add('bez-modelu');
}

// kolik sponek drží jádro z dané oceli
const drzi = (co, proud, bylo = false) => SPONKY[co][proud ? 'tece' : 'potom'] * (proud || bylo ? 1 : 0);
function proModel() {
  if (cast === 'model') return { tece: stav.tece, sJadrem: stav.jadro, drzi: [drzi(stav.jadro ? 'mekka' : 'vzduch', stav.tece)] };
  if (cast === 'ocel') return { tece: stav.oTece, drzi: [drzi('mekka', stav.oTece, stav.zmagnetovano), drzi('tvrda', stav.oTece, stav.zmagnetovano)] };
  const v = va(); return { x: zv.x, stisk: zv.stisk, tece: tece(), smer: v.smer, most: v.most, jadro: v.zbytek ? 'tvrda' : 'mekka', mosaz: !v.ocel, zvuk: zv.zvuk };
}

// ---------- pohyb zvonku: buď dojíždí do polohy kroku, nebo běží výpočet ----------
function krokZvonku(dt) {
  let jede = false; const drive = zv.x, uderu = zv.s.uderu;
  if (zv.bezi || zv.dobeh) {
    posun(zv.s, dt, zv.stisk, va()); zv.x = zv.s.x; jede = true;
    if (zv.s.uderu > uderu) zv.zvuk = 1;
    zv.dobeh = !zv.bezi && (Math.abs(zv.s.v) > 1e-3 || (zv.x > 0 && zv.x < 1) || (zv.x === 1 && zv.s.m > 0.02 && !va().zbytek));
    if (!zv.bezi && !zv.dobeh) zv.cil = zv.x;
  } else if (zv.x !== zv.cil) {
    const d = zv.cil - zv.x, o = dt * 1.5; zv.x = klid.matches || Math.abs(d) <= o ? zv.cil : zv.x + Math.sign(d) * o; jede = true;
    if (zv.x === 1 && drive < 1) zv.zvuk = 1;
  }
  if (zv.zvuk > 0) { zv.zvuk = klid.matches && !zv.bezi ? 0 : Math.max(0, zv.zvuk - dt * 1.7); jede = true; }
  return jede;
}
function stiskni(ano) { zv.stisk = zv.bezi = ano; if (ano) { zv.s = Object.assign(klidovy(), { x: zv.x < 1 ? zv.x : 0 }); } else zv.dobeh = true; }
function zvonekDoKlidu() { Object.assign(zv, { x: 0, cil: 0, stisk: false, bezi: false, dobeh: false, zvuk: 0, s: klidovy() }); }

// ---------- kdy je který popisek vidět ----------
const stojiZvonek = () => !zv.bezi && !zv.dobeh && zv.x === zv.cil, sponkyStoji = () => !model || model.stoji?.() !== false;
const viditelny = (p) => {
  const k = p.dataset.kdy; if (!k) return true;
  if (/^d\d$/.test(k)) return krokuVidet('zvonek') >= +k[1];
  return ({ jadro: () => stav.jadro, poly: () => stav.tece && stav.jadro, stoji: sponkyStoji, mezera: () => stojiZvonek() && zv.stisk && !kontakt(zv.x) })[k]?.() ?? stav.varianta === k;
};

// ---------- 3D model, kreslí se jen když je proč ----------
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
let hned = true; // po příchodu na obrazovku je model rovnou v cílové poloze
const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
function snimek(cas) {
  ceka = false; if (!S_MODELEM.includes(cast)) return;
  const dt = Math.min(Math.max(cas - posledni, 0), 60) / 1000; posledni = cas;
  let jede = SE_ZVONKEM.includes(cast) && krokZvonku(dt);
  const p = proModel(); udaje();
  if (model) { model.ukaz(p, hned || klid.matches); hned = false; jede = model.krok(dt) || jede; model.kresli(); umisti(model, cast, viditelny); } else nahrada(p);
  if (jede && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) kresli(); });
let nahradni = '';
function nahrada(p) {
  const pocet = (n) => `<p>Drží sponek: ${n}</p>`;
  const obr = cast === 'model' ? vypinany({ tece: p.tece, smer: 1, jadro: p.sJadrem ? 'mekka' : 'vzduch' }) + pocet(p.drzi[0])
    : cast === 'ocel' ? `<div class="dvojice">${['mekka', 'tvrda'].map((j, i) => `<div><p><b>${i ? 'tvrdá' : 'měkká'} ocel</b></p>${vypinany({ tece: p.tece, smer: 1, jadro: j, drzi: p.drzi[i] > 0 })}${pocet(p.drzi[i])}</div>`).join('')}</div>`
    : zvonek({ ...p, popisky: cast === 'zvonek' && krokuVidet('zvonek') > 4 });
  const cele = `${obr.replaceAll('class="schema', 'class="schema nahradni')}<p>3D model se tady nespustil, místo něj je plošná kresba.</p>`;
  if (cele !== nahradni) $('nahrada').innerHTML = nahradni = cele;
}
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
model?.ovladani.addEventListener('change', kresli);

// ---------- tlačítka ----------
const volba = (id, akce) => $(id).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { akce(b.dataset.h); prekresli(); } });
volba('m-proud', (h) => { stav.tece = h === '1'; }); volba('m-jadro', (h) => { stav.jadro = h === '1'; });
volba('o-proud', (h) => zapniOcel(h === '1'));
function zapniOcel(ano) { stav.oTece = ano; stav.zmagnetovano ||= ano; }
$('r-proud').addEventListener('click', () => { stav.rTece = !stav.rTece; prekresli(); }); $('r-poly').addEventListener('click', () => { stav.rSmer = -stav.rSmer; prekresli(); });
$('zvonit').addEventListener('click', () => { stiskni(!zv.bezi); prekresli(); });
const novyPokus = (v) => { zvonekDoKlidu(); Object.assign(stav, { varianta: v, proc: false, spusteno: false }); };
volba('varianty', (h) => { novyPokus(h); pokus.zmena(); });
$('stisk').addEventListener('click', () => { spustPokus(!zv.bezi); prekresli(); pokus.zmena(); });
function spustPokus(ano) { if (ano) { zv.x = va().zbytek ? 0 : zv.x; stav.spusteno = true; } stiskni(ano); }
// „Dál“ u pokusů: stisknout tlačítko → proč → další pokus
const poradi = () => PORADI.indexOf(stav.varianta);
const pokus = {
  zmena() {}, popis: () => (!stav.spusteno ? 'Stisknout' : !stav.proc ? 'Proč?' : 'Další pokus'),
  zbyva: () => !stav.proc || poradi() < PORADI.length - 1,
  dal() { if (!stav.spusteno) spustPokus(true); else if (!stav.proc) stav.proc = true; else novyPokus(PORADI[poradi() + 1]); prekresli(); },
  jdeZpet: () => stav.proc || stav.spusteno || poradi() > 0,
  zpet() { if (stav.proc) stav.proc = false; else if (stav.spusteno) novyPokus(stav.varianta); else { novyPokus(PORADI[poradi() - 1]); stav.spusteno = stav.proc = true; } prekresli(); },
};

// údaje, které se mění i během zvonění
function udaje() {
  const t = tece(); $('obvod').textContent = !zv.stisk ? 'vypnutý' : t ? 'uzavřený, proud teče' : 'přerušený'; $('obvod').className = t ? 'proud' : '';
  $('udery').textContent = stav.spusteno ? zv.s.uderu : '–';
  const kde = !zv.bezi ? krokuVidet('deje') : !kontakt(zv.x) && zv.s.v >= 0 ? 3 : zv.s.v < 0 ? 4 : zv.x > 0 ? 2 : 1;
  document.querySelectorAll('#deje .retez li').forEach((li, i) => li.classList.toggle('ted', i + 1 === kde));
}
let kresleno = '';
function prekresli() {
  for (const [id, h] of [['m-proud', +stav.tece], ['m-jadro', +stav.jadro], ['o-proud', +stav.oTece], ['varianty', stav.varianta]]) for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.h === String(h));
  const r = `${stav.rTece}${stav.rSmer}`; if (r !== kresleno) { kresleno = r; $('obr-vypinany').innerHTML = vypinany({ tece: stav.rTece, smer: stav.rSmer }); }
  $('r-proud').textContent = stav.rTece ? 'Vypnout proud' : 'Zapnout proud';
  $('zvonit').textContent = zv.bezi ? 'Pustit tlačítko' : pevne('Držet tlačítko a zvonit'); $('stisk').textContent = zv.bezi ? 'Pustit tlačítko' : 'Stisknout tlačítko';
  $('proc').classList.toggle('odkryto', stav.proc); $('proc').firstElementChild.textContent = PROC[stav.varianta][0]; $('proc').lastElementChild.textContent = pevne(PROC[stav.varianta][1]);
  udaje(); if (S_MODELEM.includes(cast)) kresli();
}

// ---------- části hodiny ----------
$('obr-otazka').innerHTML = OTAZKA; $('obr-trvaly').innerHTML = trvaly; $('obr-zapis').innerHTML = elektromagnet({ sipky: true, poly: 'NS' });
for (const [k, o] of Object.entries(VYUZITI)) $(`v-${k}`).innerHTML = o;
const kroky = { pokus, list: pracovniList($('list'), OTAZKY), priklady: priklady($('priklady')) };

function velikost() { if (model && S_MODELEM.includes(cast)) model.velikost(scena.clientWidth, scena.clientHeight); kresli(); }
// poloha zvonku po jednotlivých krocích výkladu: [kam dojede kotva, stisknuté tlačítko]
const KROKY = [[0, false], [0, true], [0.36, true], [1, true], [0, true]];
const naKrok = (n) => { zv.bezi = zv.dobeh = false; [zv.cil, zv.stisk] = KROKY[n]; };
let odkryto = 0;
const rizeni = spustHodinu({
  kroky,
  pri(id) {
    cast = id; odkryto = krokuVidet(id); hned = true; zvonekDoKlidu();
    if (id === 'ocel') { stav.oTece = odkryto === 1; stav.zmagnetovano = odkryto > 0; }
    if (id === 'deje') { naKrok(odkryto); zv.x = zv.cil; }
    if (id === 'pokus') novyPokus(stav.varianta);
    if (S_MODELEM.includes(id)) { $(`misto-${id}`).append($('obr-model')); model?.rezim(id); velikost(); }
    prekresli();
  },
  zmena(id) {
    const n = krokuVidet(id), dopredu = n > odkryto, jinak = n !== odkryto; odkryto = n;
    if (id === 'otazka') $('otazka').classList.toggle('vypnuto', n > 1);
    // výklad si rovnou nastaví model, tlačítka fungují dál
    if (id === 'model' && dopredu && n === 3) Object.assign(stav, { tece: true, jadro: true });
    if (id === 'ocel' && dopredu && n < 3) zapniOcel(n === 1);
    if (id === 'deje' && jinak) naKrok(n);
    if (S_MODELEM.includes(id)) prekresli();
  },
});
for (const k of Object.values(kroky)) k.zmena = rizeni.obnov;
new ResizeObserver(velikost).observe(scena);
document.fonts.load('700 20px Lexend', 'A+−0').catch(() => {}).then(() => { model?.prekresli(); kresli(); });
window.__hodina = { stav, zv, model, VARIANTY };
