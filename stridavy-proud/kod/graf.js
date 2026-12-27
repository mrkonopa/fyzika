// Graf proudu v čase. Kreslí se z téhož vzorce, podle kterého se hýbe ručička.
import { proud, nejvic, uhel, perioda } from './vypocet.js';
import { R_REZU, PUL_REZU } from './schema.js';
export const OKNO = 8; // sekund na šířku grafu
const css = getComputedStyle(document.documentElement);
const barva = (n) => css.getPropertyValue(n).trim();

// osa: 'otacky' = čtvrtiny otáčky, 'cas' = sekundy; meritko: 'kruh' = výška vlny stejná jako cívka v řezu, jinak společné pro všechny frekvence
export function nakresliGraf(platno, stav, t, { osa, meritko, znackaT, spojnice }) {
  const u = parseFloat(css.fontSize), dpr = Math.min(window.devicePixelRatio || 1, 2), w = platno.clientWidth, h = platno.clientHeight;
  if (!w || !h) return null;
  if (platno.width !== Math.round(w * dpr) || platno.height !== Math.round(h * dpr)) { platno.width = Math.round(w * dpr); platno.height = Math.round(h * dpr); }
  const c = platno.getContext('2d');
  c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h); c.lineJoin = 'round';
  const L = 1.4 * u, P = w - 9.4 * u, V = h - 2.3 * u, y0 = V / 2, od = Math.max(0, t - OKNO), X = (s) => L + ((s - od) / OKNO) * (P - L);
  const vyska = meritko === 'kruh' ? (R_REZU / PUL_REZU) * y0 : (0.6 * y0 * stav.f), k = vyska / nejvic(stav), Y = (s) => y0 - proud(stav, s) * k;
  const cara = (b, sirka, ...body) => { c.strokeStyle = b; c.lineWidth = sirka; c.beginPath(); body.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  const text = (co, x, y, zarovnat = 'center', b = '--inkoust', tucne = 500, vel = 1.4) => { c.fillStyle = barva(b); c.font = `${tucne} ${vel * u}px Lexend, sans-serif`; c.textAlign = zarovnat; c.textBaseline = 'middle'; c.fillText(co, x, y); };

  // mřížka po sekundách nebo po čtvrtinách otáčky
  const dilek = osa === 'otacky' ? perioda(stav.f) / 4 : 1;
  for (let n = Math.ceil(od / dilek - 1e-9); n * dilek <= od + OKNO + 1e-9; n++) {
    const x = X(n * dilek); cara(barva('--g-sit'), Math.max(1, 0.12 * u), [x, 0.2 * u], [x, V - 0.2 * u]);
    const cele = Math.floor(n / 4), popis = osa === 'otacky' ? (n ? `${cele || ''}${['', '¼', '½', '¾'][n % 4]}` : '0') : String(n);
    text(popis, x, V + 1.05 * u);
  }
  text(osa === 'otacky' ? 'otáčky' : 'čas v s', P + 1.5 * u, V + 1.05 * u, 'left');
  cara(barva('--inkoust'), Math.max(1, 0.14 * u), [L, 0.2 * u], [L, V - 0.2 * u]); cara(barva('--inkoust'), Math.max(1, 0.14 * u), [L, y0], [P + 0.4 * u, y0]);
  [['jedním', 0.5], ['opačným', 1.5]].forEach(([smer, kde]) => ['proud', smer, 'směrem'].forEach((s, i) => text(s, P + 1.5 * u, y0 * kde + (i - 1) * 1.7 * u, 'left', '--proud', 600)));

  // průběh od začátku až do teď
  const n = Math.max(2, Math.ceil(((t - od) / OKNO) * 500)), body = Array.from({ length: n + 1 }, (_, i) => { const s = od + ((t - od) * i) / n; return [X(s), Y(s)]; });
  if (t > 0) {
    c.globalAlpha = 0.13; c.fillStyle = barva('--proud'); c.beginPath(); c.moveTo(X(od), y0); body.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(X(t), y0); c.fill(); c.globalAlpha = 1;
    cara(barva('--proud'), 0.34 * u, ...body);
  }
  // spojnice od označené strany cívky v řezu: její výška je stejná jako výška bodu v grafu
  if (spojnice) { c.setLineDash([0.6 * u, 0.5 * u]); cara(barva('--inkoust'), 0.13 * u, [0, Y(t)], [X(t), Y(t)]); c.setLineDash([]); }
  c.fillStyle = barva('--proud'); c.beginPath(); c.arc(X(t), Y(t), 0.6 * u, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 0.16 * u; c.stroke();

  // značka jedné periody od vrcholu k vrcholu
  let T = null;
  if (znackaT) {
    const p = perioda(stav.f), prvni = Math.ceil((od + 0.02 * OKNO) / p - 0.25), a = (prvni + 0.25) * p;
    if (a + p <= t + 1e-9) {
      T = { od: a, do: a + p }; const [x1, x2] = [X(a), X(a + p)], y = 2.05 * u, s = 0.55 * u, ink = barva('--inkoust');
      c.setLineDash([0.45 * u, 0.4 * u]); for (const x of [x1, x2]) cara(ink, 0.13 * u, [x, 1.2 * u], [x, Y(a) - 0.4 * u]); c.setLineDash([]);
      cara(ink, 0.2 * u, [x1 + s, y], [x2 - s, y]); c.fillStyle = ink;
      for (const [x, m] of [[x1, 1], [x2, -1]]) { c.beginPath(); c.moveTo(x + 0.1 * m * u, y); c.lineTo(x + m * s * 1.7, y - s * 0.75); c.lineTo(x + m * s * 1.7, y + s * 0.75); c.fill(); }
      const xs = (x1 + x2) / 2; c.fillStyle = '#fff'; c.fillRect(xs - 0.9 * u, 0, 1.8 * u, 1.6 * u); c.fillStyle = ink; c.font = `italic 700 ${1.9 * u}px Lexend, sans-serif`; c.textAlign = 'center'; c.fillText('T', xs, 0.95 * u);
    }
  }
  return { T, konec: X(t), uhel: uhel(stav.f, t) };
}
