import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList, pevne } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { NB, cislo, polohova, naKWh, mobilu, pohybova, SETRVACNIK, PODILY, PRVNI_DVA, UCINNOST } from './vypocet.js';
import { DNY, ROK } from './data.js';
import { vytvorModel } from './model.js';
import { elektrarna2d, ikona, graf, precerpavaci2d, vodaVeVysce, uloziste2d, setrvacnik2d } from './schema.js';
import { OTAZKY, DOPLNOVACKA } from './list.js';
import { doplnovacka } from './krizovka.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement), barva = (n) => css.getPropertyValue(n).trim();
const klid = matchMedia('(prefers-reduced-motion: reduce)');
const S_MODELEM = ['nadrze', 'chod'];
const krokuVidet = (id) => new Set([...document.querySelectorAll(`#${id} [data-krok].odkryto`)].map((e) => +e.dataset.krok)).size;

// Druhy elektráren: jak se energie mění a co roztáčí generátor
const DRUHY = {
  tepelna: { retez: ['chemická energie paliva', 'teplo', 'pohybová energie páry a turbíny', 'elektrická energie'], proc: 'Generátor roztáčí <b>pára</b>. Vzniká teplem ze spalování uhlí, plynu nebo biomasy.', pozn: 'Zjednodušeno: pára se za turbínou ochladí na vodu a vrací se do kotle. Kolo turbíny a generátor kreslíme zepředu, hřídel z boku.' },
  jaderna: { retez: ['jaderná energie uranu', 'teplo', 'pohybová energie páry a turbíny', 'elektrická energie'], proc: 'Generátor roztáčí zase <b>pára</b>. Jiný je jen zdroj tepla: štěpení uranu.', pozn: 'Zjednodušeno: ve skutečnosti má elektrárna několik oddělených okruhů s vodou. Kolo turbíny a generátor kreslíme zepředu, hřídel z boku.' },
  vodni: { retez: ['polohová energie vody', 'pohybová energie vody a turbíny', 'elektrická energie'], proc: 'Generátor roztáčí padající <b>voda</b>. Nic se nespaluje a nic se neohřívá.', pozn: 'Bílé šipky: voda. Oranžové šipky: elektrická energie. Kolo turbíny a generátor kreslíme zepředu, hřídel z boku.' },
  vetrna: { retez: ['pohybová energie větru', 'pohybová energie rotoru', 'elektrická energie'], proc: 'Generátor roztáčí <b>vítr</b>. Lopatky rotoru jsou vlastně jeho turbína.', pozn: 'Modré šipky: vítr. Ve skutečnosti je generátor schovaný v gondole nahoře na stožáru. Rotor kreslíme zepředu, hřídel z boku.' },
  slunecni: { retez: ['energie světla', 'elektrická energie'], proc: '<b>Nic, generátor tu není.</b> Proud vzniká přímo v panelech, když na ně dopadá světlo.', pozn: 'Panely dávají stejnosměrný proud, střídač z něj udělá střídavý pro síť.' },
};
// Situace přečerpávací elektrárny: kam teče voda (1 dolů, −1 nahoru), jak se mění horní nádrž a proč
const SITUACE = {
  moc: { smer: -1, od: 0.3, kam: 1, vecer: false, proc: ['Elektřina se ukládá', 'Stroj si bere elektřinu ze sítě a tlačí vodu nahoru. Elektrická energie se mění na polohovou energii vody.'] },
  malo: { smer: 1, od: 0.9, kam: 0.04, vecer: true, proc: ['Elektřina se vrací', 'Voda teče dolů a roztáčí turbínu s generátorem. Polohová energie vody se mění na elektrickou.'] },
  plna: { smer: 0, od: 1, vecer: false, proc: ['Není kam čerpat', 'I když je elektřiny pořád moc, víc vody se nahoru nevejde. Úložiště je plné.'] },
  prazdna: { smer: 0, od: 0, vecer: true, proc: ['Není co pustit dolů', 'Večer by se elektřina hodila, ale úložiště je prázdné. Čeká se na další přebytek.'] },
};
const ULOZISTE = {
  vzduch: { start: 0.12, tam: '<b>Ukládá:</b> elektromotor pohání kompresor a ten tlačí vzduch do podzemí.', zpet: '<b>Vrací:</b> stlačený vzduch proudí ven a roztáčí turbínu s generátorem.', druh: 'Energie je schovaná ve <b>stlačeném vzduchu</b>, třeba ve starém dole.' },
  setrvacnik: { start: 0, tam: '<b>Ukládá:</b> elektromotor roztočí těžký kotouč.', zpet: '<b>Vrací:</b> kotouč se točí dál a pohání stejný stroj, který teď pracuje jako generátor.', druh: 'Energie je schovaná v&nbsp;<b>pohybu</b> kotouče. Říká se jí pohybová (kinetická).' },
  baterie: { start: 0.12, tam: '<b>Ukládá:</b> proud ze sítě spustí v akumulátoru chemickou změnu.', zpet: '<b>Vrací:</b> chemická změna běží opačně a akumulátor dodává proud.', druh: 'Energie je schovaná jako <b>chemická</b>. Tak to funguje v mobilu i v elektromobilu.' },
};

// ---------- stav obrazovek ----------
const stav = { druhy: { co: 'tepelna', proc: false }, den: 'duben', chod: { co: 'moc', provedeno: false, proc: false }, kolik: { v: 1, h: 100 }, uloziste: { co: 'vzduch', krok: 0, plno: 0.12 }, setrvacnik: 1500, faze: 0, uhel: 0 };
let cast = '', ceka = false, posledni = 0;

let model = null;
try {
  model = vytvorModel($('platno'), { med: '#c9722c', kostra: barva('--m-kostra'), zem: barva('--m-zem'), proud: '#5b2a86', voda: '#2f86c9', energie: '#e8590c', sever: barva('--sever'), jih: barva('--jih'), stin: 0.16, expozice: 1, okoli: 0.55 });
} catch (e) {
  document.body.classList.add('bez-modelu');
}

// co model ukazuje na obrazovce, která je právě vidět
function proModel() {
  if (cast !== 'chod') return { smer: 0, od: 0.6, kam: 0.6, vecer: false };
  const s = SITUACE[stav.chod.co]; return { smer: stav.chod.provedeno ? s.smer : 0, od: s.od, kam: s.kam ?? s.od, vecer: s.vecer };
}
const tece = () => { const p = proModel(); return p.smer && (model ? model.tece() : true) ? p.smer : 0; };
const viditelny = (p) => { const k = p.dataset.kdy, m = tece(); return /^d\d$/.test(k) ? krokuVidet(cast) >= +k[1] : k === 'cerpa' ? m < 0 : m > 0; };

// ---------- kreslení, jen když je proč ----------
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
let hned = true, tekla = 0; // po příchodu na obrazovku je model rovnou v cílové poloze
const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
const smerUloz = () => { const u = stav.uloziste, d = [0, 1, -1][u.krok]; return d > 0 ? +(u.plno < 1) : d < 0 ? -(u.plno > 0.03) : 0; };
function snimek(cas) {
  ceka = false; const dt = Math.min(Math.max(cas - posledni, 0), 60) / 1000; posledni = cas; let jede = false; const hyb = !klid.matches;
  if (cast === 'druhy') {
    if (hyb) { stav.faze = (stav.faze + dt * 0.7) % 1; stav.uhel = (stav.uhel + dt * 80) % 360; jede = true; }
    $('obr-druhy').innerHTML = elektrarna2d(stav.druhy.co, stav);
  } else if (cast === 'uloziste') {
    const u = stav.uloziste, d = smerUloz(), kotouc = u.co === 'setrvacnik';
    if (hyb) {
      if (d) { u.plno = Math.max(0.03, Math.min(1, u.plno + (d * dt) / 14)); stav.faze = (stav.faze + dt * 0.7) % 1; }
      if (kotouc ? u.plno > 0 : d) { stav.uhel = (stav.uhel + dt * (kotouc ? 40 + 300 * Math.sqrt(u.plno) : d * 150) + 360) % 360; jede = true; }
      if (d && !smerUloz()) prekresli();
    }
    $('obr-uloziste').innerHTML = uloziste2d(u.co, { smer: smerUloz(), plno: u.plno, faze: stav.faze, uhel: stav.uhel });
  } else if (cast === 'setrvacnik') {
    if (hyb && stav.setrvacnik > 0) { stav.uhel = (stav.uhel + dt * 260 * (stav.setrvacnik / SETRVACNIK.otacky)) % 360; jede = true; }
    $('obr-setrvacnik').innerHTML = setrvacnik2d(stav.uhel, pohybova(stav.setrvacnik) / SETRVACNIK.energie);
  } else if (S_MODELEM.includes(cast)) {
    const p = proModel(); if (model) { model.ukaz(p, hned, klid.matches); hned = false; jede = model.krok(dt, klid.matches); if (tece() !== tekla) napisChod(); model.kresli(); umisti(model, cast, viditelny); } else nahrada(p);
  }
  if (jede && !ceka && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) kresli(); });
let nahradni = '';
function nahrada(p) {
  const cele = `${precerpavaci2d({ smer: p.smer, naplneni: p.smer ? (p.od + p.kam) / 2 : p.od, vecer: p.vecer, popisy: cast === 'nadrze' }).replace('class="schema', 'class="schema nahradni')}<p>3D model se tady nespustil, místo něj je kresba.</p>`;
  if (cele !== nahradni) $('nahrada').innerHTML = nahradni = cele;
}
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
model?.ovladani.addEventListener('change', kresli);

// ---------- výběr a kroky na jednotlivých obrazovkách ----------
const naKlik = (id, f) => $(id).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { f(b.dataset.h); prekresli(); api[id]?.zmena(); } });
const vyberem = (klice, s, nove) => ({ poradi: () => klice.indexOf(s.co), dalsi: () => nove(klice[klice.indexOf(s.co) + 1]), predchozi: () => nove(klice[klice.indexOf(s.co) - 1]) });
const kresleni = (a) => Object.fromEntries(Object.entries(a).map(([k, f]) => [k, k === 'dal' || k === 'zpet' ? () => { f(); prekresli(); } : f]));

const novyDruh = (co) => Object.assign(stav.druhy, { co, proc: false }), D = Object.keys(DRUHY), vD = vyberem(D, stav.druhy, novyDruh);
const druhy = kresleni({ zmena() {}, popis: () => (stav.druhy.proc ? 'Další elektrárna' : 'Co ji roztáčí?'), zbyva: () => !stav.druhy.proc || vD.poradi() < D.length - 1, dal() { if (stav.druhy.proc) vD.dalsi(); else stav.druhy.proc = true; }, jdeZpet: () => stav.druhy.proc || vD.poradi() > 0, zpet() { if (stav.druhy.proc) stav.druhy.proc = false; else { vD.predchozi(); stav.druhy.proc = true; } } });

const novaSituace = (co) => { Object.assign(stav.chod, { co, provedeno: false, proc: false }); hned = true; }, S = Object.keys(SITUACE), vS = vyberem(S, stav.chod, novaSituace);
const chod = kresleni({ zmena() {}, popis: () => (!stav.chod.provedeno ? 'Co udělá?' : !stav.chod.proc ? 'Proč?' : 'Další situace'), zbyva: () => !stav.chod.proc || vS.poradi() < S.length - 1,
  dal() { const s = stav.chod; if (!s.provedeno) s.provedeno = true; else if (!s.proc) s.proc = true; else vS.dalsi(); }, jdeZpet: () => stav.chod.provedeno || vS.poradi() > 0,
  zpet() { const s = stav.chod; if (s.proc) s.proc = false; else if (s.provedeno) novaSituace(s.co); else { vS.predchozi(); s.provedeno = s.proc = true; } } });

const novaUloz = (co) => { const u = stav.uloziste; Object.assign(u, { co, krok: 0, plno: ULOZISTE[co].start }); }, U = Object.keys(ULOZISTE), vU = vyberem(U, stav.uloziste, novaUloz);
// při vracení se začíná z plného úložiště; bez pohybu je vidět prostředek děje
const naKrok = (k) => { const u = stav.uloziste; u.krok = k; if (k === 0) u.plno = ULOZISTE[u.co].start; if (k === 1 && klid.matches) u.plno = 0.6; if (k === 2) u.plno = klid.matches ? 0.6 : 1; };
const uloziste = kresleni({ zmena() {}, popis: () => ['Uložit energii', 'Vrátit energii', 'Další úložiště'][stav.uloziste.krok], zbyva: () => stav.uloziste.krok < 2 || vU.poradi() < U.length - 1, dal() { if (stav.uloziste.krok < 2) naKrok(stav.uloziste.krok + 1); else vU.dalsi(); }, jdeZpet: () => stav.uloziste.krok > 0 || vU.poradi() > 0, zpet() { if (stav.uloziste.krok) naKrok(stav.uloziste.krok - 1); else { vU.predchozi(); naKrok(2); } } });

const list2 = pracovniList($('list2'), OTAZKY.slice(7)); [...$('list2').querySelectorAll('.otazky button')].forEach((b, j) => { b.firstChild.textContent = j + 8; });
const kroky = { druhy, chod, uloziste, list: pracovniList($('list'), OTAZKY.slice(0, 7)), list2, krizovka: doplnovacka($('krizovka'), DOPLNOVACKA) };
const api = { 'druhy-vyber': druhy, 'chod-vyber': chod, 'uloziste-vyber': uloziste };
naKlik('druhy-vyber', novyDruh); naKlik('chod-vyber', novaSituace); naKlik('uloziste-vyber', novaUloz); naKlik('den-vyber', (d) => { stav.den = d; });
$('chod-zkus').addEventListener('click', () => { if (stav.chod.provedeno) novaSituace(stav.chod.co); else stav.chod.provedeno = true; prekresli(); chod.zmena(); });
$('uloziste-zkus').addEventListener('click', () => { naKrok(stav.uloziste.krok === 1 ? 2 : 1); prekresli(); uloziste.zmena(); });
for (const k of ['v', 'h']) $(`kolik-${k}`).addEventListener('input', (e) => { stav.kolik[k] = +e.target.value; prekresli(); });
$('set-n').addEventListener('input', (e) => { stav.setrvacnik = +e.target.value; prekresli(); });

// ---------- přepsání textů podle stavu ----------
const napis = (id, t) => { if ($(id).innerHTML !== t) $(id).innerHTML = t; }, dil = (id, x) => { const e = $(id); e.value = x; e.style.setProperty('--dil', (e.value - e.min) / (e.max - e.min)); };
const vybrano = (id, h) => { for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.h === h); };
const energie = (kwh) => (kwh >= 1e6 ? `${cislo(kwh / 1e6, 2)}${NB}GWh` : `${cislo(kwh / 1000, 0)}${NB}MWh`);
const milionu = (x) => (x >= 1e6 ? `${cislo(x / 1e6, x < 1e7 ? 1 : 0)}${NB}${x >= 5e6 || (x / 1e6) % 1 ? 'milionů' : 'miliony'}` : cislo(x, 0));
function napisChod() {
  const m = tece(), s = stav.chod; tekla = m;
  napis('chod-stav', m < 0 ? 'čerpá' : m > 0 ? 'vyrábí' : s.provedeno && SITUACE[s.co].smer ? `stojí, horní nádrž je${NB}${SITUACE[s.co].smer < 0 ? 'plná' : 'prázdná'}` : 'stojí');
  napis('chod-voda', m < 0 ? 'nahoru' : m > 0 ? 'dolů' : 'stojí'); napis('chod-el', m < 0 ? 'ze sítě' : m > 0 ? 'do sítě' : 'žádná');
}
function prekresli() {
  if (cast === 'druhy') {
    const { co, proc } = stav.druhy, d = DRUHY[co]; vybrano('druhy-vyber', co); napis('druhy-retez', d.retez.map((x) => `<li>${pevne(x)}</li>`).join(''));
    $('druhy-proc').firstElementChild.innerHTML = pevne(d.proc); napis('druhy-pozn', pevne(d.pozn)); for (const id of ['druhy-retez', 'druhy-proc']) $(id).classList.toggle('skryto', !proc);
  }
  if (cast === 'den') { const n = krokuVidet('den'); vybrano('den-vyber', stav.den); napis('obr-den', graf(DNY[stav.den], { cerpani: n > 0, vyroba: n > 1 })); napis('den-popis', pevne(DNY[stav.den].popis).replace(/(\d\.) /, `$1${NB}`)); }
  if (cast === 'chod') {
    const s = stav.chod; vybrano('chod-vyber', s.co); $('chod-zkus').textContent = s.provedeno ? 'Vrátit na začátek' : 'Co elektrárna udělá?';
    const [h, t] = SITUACE[s.co].proc; $('chod-proc').classList.toggle('odkryto', s.proc); $('chod-proc').firstElementChild.textContent = h; $('chod-proc').lastElementChild.textContent = pevne(t); if (model) model.ukaz(proModel(), hned, klid.matches); napisChod();
  }
  $('legenda').hidden = cast === 'nadrze'; scena.classList.toggle('vecer', S_MODELEM.includes(cast) && proModel().vecer);
  if (cast === 'kolik') { const { v, h } = stav.kolik, j = polohova(v * 1e6, h), kwh = naKWh(j); dil('kolik-v', v); dil('kolik-h', h); napis('kolik-vv', v < 1 ? `${cislo(v * 1e6, 0)}${NB}m³` : `${cislo(v)}${NB}${v % 1 ? 'milionu' : v === 1 ? 'milion' : 'miliony'}${NB}m³`); napis('kolik-hv', `${h}${NB}m`); napis('kolik-e', energie(kwh)); napis('kolik-m', milionu(mobilu(j))); napis('obr-kolik', vodaVeVysce(v * 1e6, h, kwh, energie(kwh))); }
  if (cast === 'uloziste') { const u = stav.uloziste, q = ULOZISTE[u.co]; vybrano('uloziste-vyber', u.co); $('uloziste-zkus').textContent = u.krok === 1 ? 'Vrátit' : u.krok === 2 ? 'Uložit znovu' : 'Uložit'; for (const [id, t, n] of [['uloz-tam', q.tam, 1], ['uloz-druh', q.druh, 1], ['uloz-zpet', q.zpet, 2]]) { napis(id, pevne(t)); $(id).classList.toggle('skryto', u.krok < n); } }
  if (cast === 'setrvacnik') { dil('set-n', stav.setrvacnik); napis('set-nv', cislo(stav.setrvacnik, 0)); napis('set-e', `${cislo(pohybova(stav.setrvacnik), 2)}${NB}kWh`); }
  kresli();
}

// ---------- části hodiny, které se nemění ----------
$('prehled').innerHTML = PODILY.map((p, i) => `<div class="radek-p"><div class="ik">${ikona(p.co)}</div><div class="pve"><h2>${p.jmeno}</h2>${p.cim ? `<p>${pevne(p.cim)}</p>` : ''}</div><div class="mira"><div data-krok="${i < 2 ? 1 : 2}" style="width:${p.podil}%"></div></div><p class="cis" data-krok="${i < 2 ? 1 : 2}">${p.podil}${NB}%</p></div>`).join('');
$('prvni-dva').textContent = `${PRVNI_DVA}${NB}%`; $('rok').textContent = ROK;
const VRACENI = [['voda', 'přečerpávací elektrárna', 'Uloží nejvíc energie, na několik hodin provozu. Potřebuje kopec a vodu.'], ['baterie', 'akumulátor', 'V mobilu, v autě, v domě i v síti. Časem stárne.'], ['setrvacnik', 'setrvačník', 'Rychlá pomoc na sekundy a minuty. Pomalu se sám zastavuje.'], ['vzduch', 'stlačený vzduch', 'Vzduch se při stlačení zahřeje a teplo uniká. Novější elektrárny ho schovávají.']];
$('vraceni').innerHTML = VRACENI.map(([k, j, t], i) => { const [a, b] = UCINNOST[k]; return `<div data-krok="${i + 1}"><div class="pve"><h2>${j}</h2>${k === 'baterie' ? '<p>lithium‑iontový</p>' : ''}</div><div class="mira"><div class="do" style="width:${b}%"></div><div style="width:${a}%"></div></div><p class="cislo cis">${a === b ? `asi${NB}${a}` : `${a} až${NB}${b}`}${NB}%</p><p class="fakt">${pevne(t)}</p></div>`; }).join('');
$('obr-zapis').innerHTML = precerpavaci2d({ popisy: true, naplneni: 0.5 });

function velikost() { if (model && S_MODELEM.includes(cast)) model.velikost(scena.clientWidth, scena.clientHeight); kresli(); }
let odkryto = 0;
function podleKroku(id, n) {
  if (id === 'den') stav.den = n > 2 ? 'leden' : 'duben';
  if (id === 'kolik') Object.assign(stav.kolik, [{ v: 1, h: 100 }, { v: 2, h: 100 }, { v: 2, h: 200 }, { v: 2, h: 200 }, { v: 2.7, h: 510 }][n]);
  if (id === 'setrvacnik') stav.setrvacnik = n > 0 ? 3000 : 1500;
}
const rizeni = spustHodinu({
  kroky,
  pri(id) {
    cast = id; odkryto = krokuVidet(id); hned = true; podleKroku(id, odkryto);
    if (id === 'chod') novaSituace(stav.chod.co);
    if (id === 'uloziste') naKrok(stav.uloziste.krok);
    if (S_MODELEM.includes(id)) { $(`misto-${id}`).append($('obr-model')); velikost(); }
    prekresli();
  },
  zmena(id) { const n = krokuVidet(id); if (n !== odkryto) { odkryto = n; podleKroku(id, n); } prekresli(); },
});
for (const k of Object.values(kroky)) k.zmena = rizeni.obnov;
new ResizeObserver(velikost).observe(scena);
window.__hodina = { stav, model, tece, SITUACE, ULOZISTE };
