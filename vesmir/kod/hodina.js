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
const scena = $('scena'), jmena = Object.fromEntries(VSE.map((k) => [k, { s: 0, videt: false, pauza: 0 }])), PAUZA = klid.matches ? 0 : 0.35; // s = na které straně planety jméno stojí
let okraj = 8, minulyDen = null;
// Jméno drží na jedné straně své planety a nikdy nepřeskočí: když by se s jiným překrylo, zeslábne a vrátí se, až je místo.
// Za běhu času stojí všechna pod planetou a Slunce jméno nemá (planety by přes něj pořád chodily). Ve stoje se hledá strana, kde nic nezakrývá.
function umisti(dt) {
  const W = scena.clientWidth, H = scena.clientHeight, leti = model.leti(), pohyb = stav.bezi || stav.q !== stav.chceQ || leti, znovu = minulyDen === null || Math.abs(stav.den - minulyDen) > 3, vidim = VSE.filter((k) => model.videt(k)), bod = Object.fromEntries(vidim.map((k) => [k, model.bod(k)])); minulyDen = stav.den;
  const vlez = (px, w) => (px > -w && px < W ? Math.max(4, Math.min(W - w - 4, px)) : px), miry = Object.fromEntries(vidim.map((k) => [k, [popisky[k].offsetWidth, popisky[k].offsetHeight]]));
  const mista = (k, { x, y, r }) => { const [w, h] = miry[k], u = h * 0.22, X = vlez(x - w / 2, w); return [[X, y + r - u], [X, y - r - h + u], [x + r, y - h / 2], [x - r - w, y - h / 2], [X, y + r + h * 0.4], [x + r * 0.7, y + r * 0.7 - u], [x - r * 0.7 - w, y + r * 0.7 - u], [x + r * 0.7, y - r * 0.7 - h + u], [x - r * 0.7 - w, y - r * 0.7 - h + u]]; };
  const ram = (k, s, b) => { const [px, py] = mista(k, b)[s], [w, h] = miry[k], u = h * 0.22; return px >= 0 && py + u >= 2 && px + w <= W && py + h - u <= H - 2 ? [px + okraj, py + u, px + w - okraj, py + h - u] : null; }, kryje = (a, o) => a[0] < o[2] + 2 && a[2] > o[0] - 2 && a[1] < o[3] + 1 && a[3] > o[1] - 1;
  const hotova = [], volno = (k, s, B = bod) => { const a = ram(k, s, B[k]); return !!a && !hotova.some((o) => { const q = ram(o, jmena[o].s, B[o]); return q && kryje(a, q); }) && (pohyb || !vidim.some((o) => { const { x, y, r } = B[o]; return a[0] < x + r + 2 && a[2] > x - r - 2 && a[1] < y + r - 1 && a[3] > y - r + 1; })); };
  // za běhu se jméno vrátí, jen když mu místo vydrží aspoň tři sekundy
  const vydrzi = (k) => { for (let t = 0; t <= 3; t += 0.5) { const cas = DNES + (stav.den + t * RYCHLOST) * DEN, B = {}; for (const o of [k, ...hotova]) B[o] = t ? model.bod(o, cas, stav.q) : bod[o]; if (!volno(k, 0, B)) return false; } return true; };
  let ceka = false; if (znovu) for (const q of Object.values(jmena)) { q.videt = false; q.pauza = 0; }
  const poradi = [...VSE].sort((a, b) => (b === stav.vybrana) - (a === stav.vybrana) || jmena[b].videt - jmena[a].videt || !!TEMATA[PLANETA[b] - 1]?.[1] - !!TEMATA[PLANETA[a] - 1]?.[1] || (stav.bezi ? VSE.indexOf(b) - VSE.indexOf(a) : 0));
  for (const k of poradi) {
    const b = popisky[k], q = jmena[k];
    // zblízka popisek není potřeba, jméno stojí vpravo a zakrýval by prstence
    if (!bod[k] || (model.zblizka() && k === stav.vybrana) || (stav.bezi && k === 'slunce')) q.videt = false;
    else if (q.videt) { if ((stav.bezi && q.s) || !volno(k, q.s)) { q.videt = false; q.pauza = PAUZA; ceka = true; } }
    else if ((q.pauza -= dt) > 0 || (leti && !znovu)) ceka = true;
    else { const s = stav.bezi ? (vydrzi(k) ? 0 : -1) : Array.from({ length: 9 }, (_, i) => i).find((i) => volno(k, i)) ?? -1; if (s >= 0) { q.s = s; q.videt = true; } }
    if (q.videt) hotova.push(k); b.style.visibility = q.videt ? '' : 'hidden'; b.style.opacity = q.videt ? 1 : 0;
    if (bod[k]) { const [px, py] = mista(k, bod[k])[q.s]; b.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px)`; }
  }
  return ceka;
}

// ---------- kreslení ----------
const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
function snimek(cas) {
  ceka = false; const dt = Math.min(Math.max(cas - posledni, 0), 100) / 1000; posledni = cas; let dal = false;
  if (stav.bezi) { stav.den += dt * (stav.vybrana ? RYCHLOST / 12 : RYCHLOST); if (stav.den > MEZ) stav.den = 0; dal = true; texty(); }
  if (stav.q !== stav.chceQ) { const k = dt / 1.6, d = stav.chceQ - stav.q; stav.q = klid.matches || Math.abs(d) <= k ? stav.chceQ : stav.q + Math.sign(d) * k; dal = true; }
  if (model) { model.ukaz(DNES + stav.den * DEN, stav.q * stav.q * (3 - 2 * stav.q), dt); model.kresli(); dal = umisti(dt) || dal || model.leti(); }
  if (dal && !ceka && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) kresli(); });
model?.ovladani.addEventListener('change', kresli);
// klepnout jde i přímo na planetu, tažením se jen otáčí
{ let od = null; const platno = $('platno'); platno.addEventListener('pointerdown', (e) => { od = [e.clientX, e.clientY, e.timeStamp]; }); platno.addEventListener('pointerup', (e) => { if (!od || !model || Math.hypot(e.clientX - od[0], e.clientY - od[1]) > 8 || e.timeStamp - od[2] > 600) return; const o = platno.getBoundingClientRect(), x = e.clientX - o.left, y = e.clientY - o.top, [k] = VSE.filter((k) => model.videt(k)).map((k) => { const b = model.bod(k), d = Math.hypot(b.x - x, b.y - y); return [k, d, Math.max(b.r, 24)]; }).filter(([, d, r]) => d <= r).sort((a, b) => a[1] - b[1])[0] || []; if (k && k !== stav.vybrana) vyber(k); }); }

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
$('temata').style.setProperty('--radku', Math.ceil(TEMATA.length / 4));
$('temata').innerHTML = TEMATA.map(([n, a, c], i) => `<li>${a ? `<a href="${a}">` : '<span>'}<b>${c || i + 1}</b>${n}${a ? '</a>' : '</span>'}</li>`).join('');

function velikost() { if (!model) return; minulyDen = null; okraj = parseFloat(getComputedStyle(popisky.mars).paddingLeft); model.velikost(scena.clientWidth, scena.clientHeight); if (stav.vybrana && stav.vybrana !== 'slunce') { model.ukaz(DNES + stav.den * DEN, stav.q); model.vyber(stav.vybrana, true); } kresli(); }
new ResizeObserver(velikost).observe(scena);
document.fonts.ready.then(() => { minulyDen = null; kresli(); }); prekresli();
window.__vesmir = { stav, model, vyber, DNES };
