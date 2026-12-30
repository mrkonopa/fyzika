// Vstup do vesmíru: planety stojí tam, kde dnes opravdu jsou. Klepnutím na planetu se k ní doletí a dá se otevřít její hodina.
import { PLANETY, vzdalenost, poloha, AU, letSignalu, rok } from '../../spolecne/kod/drahy.js';
import { NB, cislo, minuty, datum, DEN } from '../../mars/kod/vypocet.js';
import { vytvorModel } from './model.js';
import { TEMATA, PLANETA } from './temata.js';

const $ = (id) => document.getElementById(id), klid = matchMedia('(prefers-reduced-motion: reduce)');
const nazev = (k) => (k === 'slunce' ? 'Slunce' : TEMATA[PLANETA[k] - 1][0]), VSE = ['slunce', ...PLANETY], RYCHLOST = 12; // dní za sekundu
const DNES = Date.now(), MEZ = 40 * 365.25; // dál než 40 let se neběhá, dráhy platí pro roky 1800 až 2050
const stav = { den: 0, bezi: !klid.matches, vybrana: null, q: 0, chceQ: 0 };
let ceka = false, posledni = 0, model = null;
try { model = vytvorModel($('platno')); } catch (e) { $('nahrada').src = 'data/nahled.webp'; $('nahrada').hidden = false; stav.bezi = false; document.body.classList.add('bez-modelu'); }

// ---------- popisky planet jsou tlačítka ----------
const popisky = Object.fromEntries(VSE.map((k) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k; b.textContent = nazev(k); b.addEventListener('click', () => vyber(k)); $('planety').append(b); return [k, b]; }));
const scena = $('scena'); let okraj = 8;
function umisti() {
  const W = scena.clientWidth, H = scena.clientHeight, vlez = (px, w) => (px > -w && px < W ? Math.max(4, Math.min(W - w - 4, px)) : px), hotove = VSE.filter((k) => model.videt(k)).map((k) => { const { x, y, r } = model.bod(k); return [x - r, y - r, x + r, y + r]; }), poradi = [...VSE].sort((a, b) => (b === stav.vybrana) - (a === stav.vybrana) || !!TEMATA[PLANETA[b] - 1]?.[1] - !!TEMATA[PLANETA[a] - 1]?.[1]);
  for (const k of poradi) {
    const b = popisky[k], { x, y, r } = model.bod(k), w = b.offsetWidth, h = b.offsetHeight, u = h * 0.22;
    // popisek pod planetou, nad ní, vpravo, vlevo, nebo šikmo: první místo, kde nikomu nepřekáží
    // zblízka popisek není potřeba, jméno stojí vpravo a zakrýval by prstence
    const misto = model.videt(k) && !(model.zblizka() && k === stav.vybrana) && [[vlez(x - w / 2, w), y + r - u], [vlez(x - w / 2, w), y - r - h + u], [x + r, y - h / 2], [x - r - w, y - h / 2], [vlez(x - w / 2, w), y + r + h * 0.4], [x + r * 0.7, y + r * 0.7 - u], [x - r * 0.7 - w, y + r * 0.7 - u], [x + r * 0.7, y - r * 0.7 - h + u], [x - r * 0.7 - w, y - r * 0.7 - h + u]].find(([px, py]) => px >= 0 && py >= 0 && px + w <= W && py + h <= H && !hotove.some((o) => px + okraj < o[2] + 2 && px + w - okraj > o[0] - 2 && py + u < o[3] - 1 && py + h - u > o[1] + 1));
    b.style.visibility = misto ? '' : 'hidden'; if (misto) { const [px, py] = misto; b.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px)`; hotove.push([px + okraj, py + u, px + w - okraj, py + h - u]); }
  }
}

// ---------- kreslení ----------
const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
function snimek(cas) {
  ceka = false; const dt = Math.min(Math.max(cas - posledni, 0), 100) / 1000; posledni = cas; let dal = false;
  if (stav.bezi) { stav.den += dt * (stav.vybrana ? RYCHLOST / 12 : RYCHLOST); if (stav.den > MEZ) stav.den = 0; dal = true; texty(); }
  if (stav.q !== stav.chceQ) { const k = dt / 1.6, d = stav.chceQ - stav.q; stav.q = klid.matches || Math.abs(d) <= k ? stav.chceQ : stav.q + Math.sign(d) * k; dal = true; }
  if (model) { model.ukaz(DNES + stav.den * DEN, stav.q * stav.q * (3 - 2 * stav.q), dt); model.kresli(); umisti(); dal = dal || model.leti(); }
  if (dal && !ceka && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) kresli(); });
model?.ovladani.addEventListener('change', kresli);

// ---------- texty ----------
const napis = (id, t) => { if ($(id).innerHTML !== t) $(id).innerHTML = t; }, mil = (x) => `${cislo(x)}${NB}mil.${NB}km`;
const doba = (dni) => (dni < 700 ? `${cislo(dni)}${NB}dní` : `${cislo(dni / 365.25, dni < 12000 ? 1 : 0)}${NB}let`), let_ = (s) => (s < 3600 ? minuty(s) : `${Math.floor(s / 3600)}${NB}h ${String(Math.round((s % 3600) / 60)).padStart(2, '0')}${NB}min`);
function texty() {
  const cas = DNES + stav.den * DEN, k = stav.vybrana; napis('datum', datum(cas)); napis('jmeno', k ? nazev(k) : 'Sluneční soustava');
  if (!k) napis('udaje', model ? '<p>Planety stojí tam, kde v&nbsp;tenhle den opravdu jsou. Klepni na některou a&nbsp;doletíš k&nbsp;ní.</p>' : '<p>3D model se tady nespustil. Klepni na jméno planety a&nbsp;uvidíš, jak je dnes daleko.</p>');
  else if (k === 'slunce') { const d = vzdalenost('zeme', 'zeme', cas) || Math.hypot(...poloha('zeme', cas)) * AU; napis('udaje', `<dt>od Země</dt><dd>${mil(d)}</dd><dt>světlo k&nbsp;nám letí</dt><dd>${let_(letSignalu(d))}</dd>`); }
  else { const s = Math.hypot(...poloha(k, cas)) * AU, z = vzdalenost('zeme', k, cas); napis('udaje', `<dt>od Slunce</dt><dd>${mil(s)}</dd>${k === 'zeme' ? '' : `<dt>od Země</dt><dd>${mil(z)}</dd><dt>světlo k&nbsp;nám letí</dt><dd>${let_(letSignalu(z))}</dd>`}<dt>oběhne Slunce za</dt><dd>${doba(rok(k))}</dd>`); }
}
const LEGENDA = ['Vzdálenosti jsou stlačené, planety zvětšené.', 'Vzdálenosti jsou ve správném poměru, planety zvětšené.'], POZN = { venuse: 'Tohle je povrch pod mraky, jak ho změřil radar.', uran: 'Na Uranu nejsou skoro žádné skvrny, proto je hladký.' };
function prekresli() {
  const k = stav.vybrana, t = k && (k === 'slunce' ? TEMATA[1] : TEMATA[PLANETA[k] - 1]), h = $('hodina');
  h.hidden = !k; if (k) { h.textContent = t[1] ? `Otevřít hodinu: ${t[0]}` : 'Hodina se připravuje'; if (t[1]) h.href = t[1]; else h.removeAttribute('href'); }
  $('bezi').textContent = stav.bezi ? 'Zastavit' : 'Pustit čas'; $('vzdalenosti').setAttribute('aria-pressed', stav.chceQ === 1); $('legenda').textContent = !model ? 'Obrázek ze 30. prosince 2026. Vzdálenosti jsou stlačené, planety zvětšené.' : POZN[k] || LEGENDA[stav.chceQ]; $('cela').style.visibility = k ? '' : 'hidden';
  for (const b of Object.values(popisky)) b.setAttribute('aria-pressed', b.dataset.k === k); texty(); kresli();
}
function vyber(k) { stav.vybrana = k; if (k === 'slunce') model?.vyber(null, klid.matches); else model?.vyber(k, klid.matches); prekresli(); }
$('cela').addEventListener('click', () => vyber(null));
$('bezi').addEventListener('click', () => { stav.bezi = !stav.bezi; prekresli(); });
$('dnes').addEventListener('click', () => { stav.den = 0; stav.bezi = false; prekresli(); });
$('vzdalenosti').addEventListener('click', () => { stav.chceQ = 1 - stav.chceQ; prekresli(); });
$('temata').innerHTML = TEMATA.map(([n, a], i) => `<li>${a ? `<a href="${a}">` : '<span>'}<b>${i + 1}</b>${n}${a ? '</a>' : '</span>'}</li>`).join('');

function velikost() { if (!model) return; okraj = parseFloat(getComputedStyle(popisky.mars).paddingLeft); model.velikost(scena.clientWidth, scena.clientHeight); if (stav.vybrana && stav.vybrana !== 'slunce') { model.ukaz(DNES + stav.den * DEN, stav.q); model.vyber(stav.vybrana, true); } kresli(); }
new ResizeObserver(velikost).observe(scena);
document.fonts.ready.then(kresli); prekresli();
window.__vesmir = { stav, model, vyber, DNES };
