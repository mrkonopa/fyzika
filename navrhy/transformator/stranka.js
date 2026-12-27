import { vypocet, cislo, rovno, veta } from './vypocet.js';
import { vytvorModel } from './model.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement);
const barva = (n) => css.getPropertyValue(n).trim();
const zakladU = () => parseFloat(getComputedStyle(document.documentElement).fontSize);

const scena = $('scena'), osc = $('graf');
const stav = { N1: 300, N2: 1200, U1: 30 }; // příklad 1 z listu 9
const ZACATEK = 0.6; // fáze, ve které obraz stojí před spuštěním
let faze = ZACATEK, bezi = false, posledni = 0, ceka = false;

let model = null;
try {
  model = vytvorModel($('model'), {
    jadro: barva('--m-jadro'), izolace: barva('--m-izolace'), kostra: barva('--m-kostra'), zem: barva('--m-zem'),
    civky: [barva('--m-prim'), barva('--m-sek')], pole: barva('--m-pole'), poleZar: +barva('--m-pole-zar'),
    stin: +barva('--m-stin'), expozice: +barva('--m-expozice'), okoli: +barva('--m-okoli'),
    okraj: { x: +barva('--m-okraj-x'), y: +barva('--m-okraj-y') }, stred: +barva('--m-stred'),
  });
} catch (e) {
  document.body.classList.add('bez-modelu');
}

// ---------- popisky u modelu ----------
const popisky = [...document.querySelectorAll('[data-kotva]')];
const vodice = $('vodice');
for (const p of popisky) if (p.dataset.dx) {
  const svg = (n) => document.createElementNS('http://www.w3.org/2000/svg', n);
  p.cara = svg('path'); p.tecka = svg('circle'); vodice.append(p.cara, p.tecka);
}
function umistiPopisky() {
  // místa popisků platí pro pohled zepředu, při větším natočení by lezly přes sebe
  scena.classList.toggle('otoceno', model.natoceni() > 0.5);
  const u = zakladU();
  for (const p of popisky) {
    const [x, y] = model.bod(p.dataset.kotva);
    const px = x + (p.dataset.dx || 0) * u, py = y + (p.dataset.dy || 0) * u;
    p.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px) translate(-50%, -50%)`;
    if (!p.cara) continue;
    const w = p.offsetWidth / 2, h = p.offsetHeight / 2, bokem = Math.abs(px - x) > w;
    const kx = bokem ? px + Math.sign(x - px) * w : px, ky = bokem ? py : py + Math.sign(y - py) * h;
    p.cara.setAttribute('d', `M${kx},${ky} L${x},${y}`);
    p.tecka.setAttribute('cx', x); p.tecka.setAttribute('cy', y); p.tecka.setAttribute('r', 0.38 * u);
  }
}

// ---------- graf ----------
const OSA = [10, 100, 1000].flatMap((r) => [1, 1.5, 2, 3, 4, 5, 7.5].map((k) => k * r));
function graf({ U1max, U2max }) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2), w = osc.clientWidth, h = osc.clientHeight, u = zakladU();
  if (osc.width !== Math.round(w * dpr) || osc.height !== Math.round(h * dpr)) { osc.width = Math.round(w * dpr); osc.height = Math.round(h * dpr); }
  const c = osc.getContext('2d');
  c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
  const pis = 1.3 * u, P = 1.2 * u, T = 2.2 * u, B = 2.3 * u;
  const mez = OSA.find((m) => m >= Math.max(U1max, U2max) * 1.02);
  const cs = (n) => n.toLocaleString('cs-CZ');
  c.font = `500 ${pis}px Lexend, sans-serif`; c.lineCap = 'round'; c.lineJoin = 'round';
  const L = Math.max(5.4 * u, c.measureText(`−${cs(mez)}\u00a0V`).width + 0.8 * u);
  const X = (t) => L + (t / 0.04) * (w - L - P), Y = (n) => T + (1 - (n / mez + 1) / 2) * (h - T - B);
  // síť
  c.strokeStyle = barva('--g-sit'); c.lineWidth = Math.max(1, 0.06 * u);
  c.beginPath();
  for (let i = 0; i <= 8; i++) { const x = X(i * 0.005); c.moveTo(x, T); c.lineTo(x, h - B); }
  for (let i = -2; i <= 2; i++) { const y = Y((mez * i) / 2); c.moveTo(L, y); c.lineTo(w - P, y); }
  c.stroke();
  // osy
  c.strokeStyle = barva('--g-osa'); c.lineWidth = Math.max(1.5, 0.12 * u);
  c.beginPath(); c.moveTo(L, T); c.lineTo(L, h - B); c.moveTo(L, Y(0)); c.lineTo(w - P, Y(0)); c.stroke();
  c.fillStyle = barva('--g-text'); c.textBaseline = 'middle'; c.textAlign = 'right';
  c.fillText(`${cs(mez)}\u00a0V`, L - 0.5 * u, Y(mez) + 0.2 * u); c.fillText('0', L - 0.5 * u, Y(0)); c.fillText(`−${cs(mez)}\u00a0V`, L - 0.5 * u, Y(-mez) - 0.2 * u);
  c.textBaseline = 'alphabetic'; c.textAlign = 'center'; c.fillText('0,02\u00a0s', X(0.02), h - 0.5 * u);
  c.textAlign = 'right'; c.fillText('0,04\u00a0s', w - P, h - 0.5 * u);
  // křivky
  const krivka = (max, b, sirka) => {
    c.strokeStyle = b; c.lineWidth = sirka * u; c.beginPath();
    for (let i = 0; i <= 200; i++) { const t = (i / 200) * 0.04; c.lineTo(X(t), Y(max * Math.sin(100 * Math.PI * t))); }
    c.stroke();
  };
  const b1 = barva('--prim'), b2 = barva('--sek');
  krivka(U2max, b2, 0.42); krivka(U1max, b1, 0.22);
  // okamžik, ve kterém je právě model
  const t = (faze % (4 * Math.PI)) / (100 * Math.PI);
  c.strokeStyle = barva('--g-osa'); c.lineWidth = Math.max(1.5, 0.1 * u); c.setLineDash([0.4 * u, 0.4 * u]);
  c.beginPath(); c.moveTo(X(t), T); c.lineTo(X(t), h - B); c.stroke(); c.setLineDash([]);
  for (const [m, b, r] of [[U2max, b2, 0.62], [U1max, b1, 0.5]]) {
    c.fillStyle = b; c.beginPath(); c.arc(X(t), Y(m * Math.sin(100 * Math.PI * t)), r * u, 0, 7); c.fill();
    c.strokeStyle = barva('--g-pozadi'); c.lineWidth = 0.14 * u; c.stroke();
  }
  // popis přímo u křivek: U2 u prvního vrcholu, U1 u druhého; větší napětí nad křivkou, menší pod ní, když se tam vejde
  const jmeno = (zn, t0, max, b, vetsi) => {
    c.font = `italic 700 ${1.6 * u}px Lexend, sans-serif`; const w1 = c.measureText('U').width;
    c.font = `700 ${1.05 * u}px Lexend, sans-serif`; const w2 = c.measureText(zn).width;
    const vys = Y(max), y = !vetsi && Y(0) - vys > 2.2 * u ? vys + 1.85 * u : vys - 0.95 * u, x = X(t0) - (w1 + w2) / 2;
    c.textAlign = 'left'; c.lineWidth = 0.5 * u; c.strokeStyle = barva('--g-pozadi'); c.fillStyle = b;
    for (const f of ['strokeText', 'fillText']) {
      c.font = `italic 700 ${1.6 * u}px Lexend, sans-serif`; c[f]('U', x, y);
      c.font = `700 ${1.05 * u}px Lexend, sans-serif`; c[f](zn, x + w1 + 0.08 * u, y + 0.35 * u);
    }
  };
  jmeno('2', 0.005, U2max, b2, U2max >= U1max); jmeno('1', 0.025, U1max, b1, U1max >= U2max);
}

// ---------- kreslení jen když je proč ----------
function snimek(cas) {
  ceka = false;
  if (bezi) { faze += Math.min(cas - posledni, 100) * 0.0016; posledni = cas; }
  const v = vypocet(stav);
  if (model) { model.pole(faze); model.kresli(); umistiPopisky(); }
  graf(v);
  if (bezi) kresli();
}
function kresli() { if (!ceka) { ceka = true; requestAnimationFrame(snimek); } }

function prepocitej() {
  const { N1, N2, U1 } = stav, v = vypocet(stav), cs = (n) => n.toLocaleString('cs-CZ');
  const c2 = cislo(v.U2), cp = cislo(v.p);
  const zapis = (tridy, text) => document.querySelectorAll(tridy).forEach((e) => { e.textContent = text; });
  zapis('.h-N1', cs(N1)); zapis('.h-N2', cs(N2)); zapis('.h-U1', cs(U1)); zapis('.h-U2', c2.text); zapis('.r-U2', c2.presne ? '' : '≐\u00a0'); zapis('.h-p', cp.text);
  zapis('.r-p', rovno(cp));
  $('veta').textContent = veta(N1, N2);
  for (const id of ['N1', 'N2', 'U1']) {
    const e = $(id); e.style.setProperty('--dil', (e.value - e.min) / (e.max - e.min));
  }
  $('N1').setAttribute('aria-valuetext', `${N1} závitů`); $('N2').setAttribute('aria-valuetext', `${N2} závitů`); $('U1').setAttribute('aria-valuetext', `${U1} voltů`);
  if (model) { model.navin(0, N1); model.navin(1, N2); }
  kresli();
}

for (const id of ['N1', 'N2', 'U1']) { $(id).value = stav[id]; $(id).addEventListener('input', (e) => { stav[id] = +e.target.value; prepocitej(); }); }
$('spust').addEventListener('click', () => {
  bezi = !bezi; posledni = performance.now();
  $('spust').setAttribute('aria-pressed', bezi); $('spust-text').textContent = bezi ? 'Zastavit' : 'Spustit';
  kresli();
});
$('popisky').addEventListener('click', () => {
  const vyp = scena.classList.toggle('bez-popisku');
  $('popisky').setAttribute('aria-pressed', !vyp);
});
$('zpet').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
document.addEventListener('visibilitychange', () => { if (document.hidden && bezi) $('spust').click(); });

function velikost() { if (model) model.velikost($('model').clientWidth, $('model').clientHeight); kresli(); }
if (model) model.ovladani.addEventListener('change', kresli);
new ResizeObserver(velikost).observe(scena);
document.fonts.load('700 20px Lexend', 'Uěř0').then(kresli);
velikost(); prepocitej();
window.__hotovo = true;
