import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList, pevne } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { NB, konecDeje, SKOKU } from './vypocet.js';
import { vytvorModel } from './model.js';
import { prstenec, KCEMU, vPoli, linearni2d, kruhovy2d, cyklotron2d, POTREBY, LHCOBR, priklad, detektor2d, HIGGS, CESKO, VYUZITI, zapisKresba } from './schema.js';
import { OTAZKY } from './list.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement), barva = (n) => css.getPropertyValue(n).trim();
const klid = matchMedia('(prefers-reduced-motion: reduce)'), S_MODELEM = ['typy', 'cyklotron', 'srazka'];
const krokuVidet = (id) => new Set([...document.querySelectorAll(`#${id} [data-krok].odkryto`)].map((e) => +e.dataset.krok)).size;

// ---------- stav obrazovek ----------
const stav = { typ: 'linearni', leti: !klid.matches, posun: 0, castice: 'proton', pole: 'elektricke', t: 0, bezi: false, cislo: 0, faze: 0 };
let cast = '', ceka = false, posledni = 0, odkryto = 0, jede = null; // jede: kam magnet sám dojede
const pohledNa = () => ({ typy: stav.typ, cyklotron: 'cyklotron', srazka: 'detektor' })[cast];

let model = null;
try {
  model = vytvorModel($('platno'), { med: '#c9722c', kostra: barva('--m-kostra'), zem: barva('--m-zem'), inkoust: barva('--inkoust'), proud: barva('--proud'), jadro: barva('--jadro'), stin: 0.14, expozice: 1, okoli: 0.55 });
} catch (e) {
  document.body.classList.add('bez-modelu');
}

// ---------- kreslení, jen když je proč ----------
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
const viditelny = (p) => (p.dataset.typ === 'uvnitr' ? stav.posun > 0.8 : !p.dataset.typ || p.dataset.typ === stav.typ);
const napis = (id, t) => { if ($(id).innerHTML !== t) $(id).innerHTML = t; };
function snimek(cas) {
  ceka = false; const dt = Math.min(Math.max(cas - posledni, 0), 100) / 1000; posledni = cas; let dal = false;
  if (S_MODELEM.includes(cast)) {
    if (cast === 'cyklotron' && jede !== null) { const d = jede - stav.posun; stav.posun = klid.matches || Math.abs(d) < dt / 1.8 ? jede : stav.posun + (Math.sign(d) * dt) / 1.8; if (stav.posun === jede) jede = null; else dal = true; dil('cyk-p', Math.round(stav.posun * 100)); napis('cyk-pv', `${Math.round(stav.posun * 100)}${NB}%`); }
    if (cast === 'srazka' && stav.faze > 0 && stav.faze < 2) { stav.faze = klid.matches ? 2 : Math.min(2, stav.faze + dt * (stav.faze < 1 ? 1.1 : 1.4)); dal = stav.faze < 2; textySrazky(); }
    if (cast !== 'srazka' && stav.leti && model) { model.krok(dt); dal = true; }
    if (model) { model.ukaz({ posun: stav.posun, cislo: Math.max(1, stav.cislo), faze: stav.faze, cela: !stav.leti }); model.kresli(); umisti(model, cast, viditelny); } else nahrada();
  }
  if (cast === 'castice' && stav.bezi) { const k = konecDeje(stav.pole, stav.castice); stav.t = klid.matches ? k : Math.min(k, stav.t + dt); if (stav.t === k) stav.bezi = false; dal = stav.bezi; textyPole(); }
  if (dal && !ceka && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) kresli(); });
const nahrada = () => napis('nahrada', (cast === 'typy' ? (stav.typ === 'linearni' ? linearni2d() : kruhovy2d()) : cast === 'cyklotron' ? cyklotron2d(SKOKU, true) : detektor2d(Math.max(1, stav.cislo), stav.faze >= 1)).replace('class="schema', 'class="nahradni schema') + '<p>3D model se tady nespustil, místo něj je kresba.</p>');
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
model?.ovladani.addEventListener('change', kresli);

// ---------- ovládání ----------
const kroky = { list: pracovniList($('list'), OTAZKY) };
const klik = (id, fce) => $(id).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { fce(b.dataset.h); prekresli(); } });
klik('typ-vyber', (h) => { stav.typ = h; model?.pohled(h); });
const pustCastici = () => { stav.t = 0; stav.bezi = true; };
klik('cas-pole', (h) => { stav.pole = h; pustCastici(); }); klik('cas-druh', (h) => { stav.castice = h; pustCastici(); });
$('cas-start').addEventListener('click', () => { pustCastici(); prekresli(); });
for (const id of ['typ-bezi', 'cyk-bezi']) $(id).addEventListener('click', () => { stav.leti = !stav.leti; prekresli(); });
$('cyk-p').addEventListener('input', (e) => { stav.posun = +e.target.value / 100; jede = null; prekresli(); });
const srazit = () => { stav.cislo++; stav.faze = 0.001; };
$('sra-start').addEventListener('click', () => { srazit(); prekresli(); });

// ---------- přepsání textů podle stavu ----------
const dil = (id, x) => { const e = $(id); e.value = x; e.style.setProperty('--dil', (e.value - e.min) / (e.max - e.min)); };
const vybrano = (id, h) => { for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.h === h); };
const TYPY = {
  linearni: ['Lineární urychlovač', 'Částice letí <b>rovně</b> řadou elektrod. V každé mezeře ji elektrické pole postrčí. Na konci narazí do terče.'],
  kruhovy: ['Kruhový urychlovač', '<b>Magnety</b> ohýbají dráhu do kruhu, takže částice projde urychlovací částí mnohokrát. Dva svazky proti sobě se srazí v detektoru.'],
};
const DEJ = {
  elektricke: { proton: 'Proton se rozjede k záporné desce a&nbsp;<b>zrychluje</b>.', elektron: 'Elektron se rozjede opačně, ke kladné desce. I on <b>zrychluje</b>.', neutron: 'Neutron nemá náboj. Pole s ním <b>nic neudělá</b>.' },
  magneticke: { proton: 'Protonu pole <b>zatáčí dráhu</b>. Rychlost mu nezmění.', elektron: 'Elektron má opačný náboj, a tak zatáčí <b>na druhou stranu</b>.', neutron: 'Neutron nemá náboj. Letí dál <b>rovně</b>.' },
};
const LEGENDA = { typy: { linearni: 'Červené elektrody jsou kladné, modré záporné. Napětí se střídá.', kruhovy: 'Obě barvy kuliček jsou protony. Magnety jsou jen kreslené průhledné a je jich mnohem víc.' }, cyklotron: 'Červený duant je kladný, modrý záporný. Dráha je zjednodušená.', srazka: 'Skutečné detektory jsou mnohem složitější. Tečky jsou částice bez náboje.' };
function textySrazky() { const f = stav.faze; $('sra-start').disabled = f > 0 && f < 2; napis('sra-text', f === 0 ? 'Protony čekají.' : f < 1 ? 'Protony letí proti sobě.' : f < 2 ? 'Srážka!' : pevne('Zelené stopy až ven jsou miony, těžší příbuzní elektronů.')); }
function textyPole() { napis('obr-pole', vPoli(stav.pole, stav.castice, stav.t)); $('cas-start').disabled = stav.bezi; }
function prekresli() {
  if (cast === 'castice') { vybrano('cas-pole', stav.pole); vybrano('cas-druh', stav.castice); napis('cas-text', pevne(DEJ[stav.pole][stav.castice])); napis('cas-pozn', pevne(stav.pole === 'elektricke' ? 'Šipky ukazují směr pole. Ve skutečnosti elektron zrychluje mnohem víc.' : 'Křížky znamenají, že pole míří od nás. Poloměry nejsou ve správném poměru.')); textyPole(); }
  if (cast === 'typy') { vybrano('typ-vyber', stav.typ); const [n, t] = TYPY[stav.typ]; napis('typ-nadpis', n); napis('typ-text', pevne(t)); }
  if (cast === 'cyklotron') { dil('cyk-p', Math.round(stav.posun * 100)); napis('cyk-pv', `${Math.round(stav.posun * 100)}${NB}%`); $('cyk-p').parentElement.style.visibility = model ? '' : 'hidden'; }
  for (const id of ['typ-bezi', 'cyk-bezi']) { $(id).textContent = stav.leti ? 'Zastavit' : 'Pustit částice'; $(id).style.visibility = model ? '' : 'hidden'; }
  if (cast === 'srazka') textySrazky();
  if (S_MODELEM.includes(cast)) $('legenda').textContent = pevne(cast === 'typy' ? (model || stav.typ === 'linearni' ? LEGENDA.typy[stav.typ] : 'Ve skutečnosti je magnetů mnohem víc.') : LEGENDA[cast]);
  if (cast === 'priklad') napis('obr-priklad', priklad(odkryto));
  if (cast === 'otazka') $('otazka').classList.toggle('znam', odkryto > 0);
  kresli();
}

// ---------- části hodiny, které se nemění ----------
for (const [p, o] of [['k', KCEMU], ['p', POTREBY], ['l', LHCOBR], ['h', HIGGS], ['c', CESKO], ['v', VYUZITI]]) for (const [k, k2] of Object.entries(o)) $(`${p}-${k}`).innerHTML = k2;
$('obr-prstenec').innerHTML = prstenec(); $('obr-zapis').innerHTML = zapisKresba(); $('s-cyklotron').innerHTML = cyklotron2d(SKOKU); $('s-synchrotron').innerHTML = kruhovy2d('nic');

function velikost() { if (model && S_MODELEM.includes(cast)) model.velikost(scena.clientWidth, scena.clientHeight); kresli(); }
function podleKroku(id, n) {
  if (id === 'castice') { [stav.pole, stav.castice] = [['elektricke', 'proton'], ['elektricke', 'proton'], ['magneticke', 'proton'], ['magneticke', 'neutron'], ['magneticke', 'neutron']][n]; if (n > 0 && n < 4) pustCastici(); else if (!n) { stav.t = 0; stav.bezi = false; } }
  if (id === 'typy') { const h = n < 1 ? 'linearni' : 'kruhovy'; if (h !== stav.typ) { stav.typ = h; model?.pohled(h); } }
  if (id === 'cyklotron') { if (!n) { stav.posun = 0; jede = null; } else jede = 1; }
  if (id === 'srazka') { if (!n) { stav.faze = 0; } else if (n === 1) srazit(); }
}
const rizeni = spustHodinu({
  kroky,
  pri(id) {
    cast = id; odkryto = krokuVidet(id); podleKroku(id, odkryto);
    if (S_MODELEM.includes(id)) { $(`misto-${id}`).append($('obr-model')); model?.pohled(pohledNa()); velikost(); }
    prekresli();
  },
  zmena(id) { const n = krokuVidet(id); if (n !== odkryto) { odkryto = n; podleKroku(id, n); } prekresli(); },
});
for (const k of Object.values(kroky)) k.zmena = rizeni.obnov;
document.fonts.ready.then(() => { model?.prekresli(); kresli(); });
new ResizeObserver(velikost).observe(scena);
window.__hodina = { stav, model };
