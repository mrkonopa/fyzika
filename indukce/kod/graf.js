// Záznam posledních osmi sekund: nahoře magnetické pole v cívce, dole proud, který ukazuje ručička.
import { DORAZ } from '../../spolecne/kod/ampermetr.js';
export const OKNO = 8;
const css = getComputedStyle(document.documentElement);
const barva = (n) => css.getPropertyValue(n).trim();

export function nakresliZaznam(platno, zaznam, ted) {
  const u = parseFloat(css.fontSize), dpr = Math.min(window.devicePixelRatio || 1, 2), w = platno.clientWidth, h = platno.clientHeight;
  if (!w || !h) return;
  if (platno.width !== Math.round(w * dpr) || platno.height !== Math.round(h * dpr)) { platno.width = Math.round(w * dpr); platno.height = Math.round(h * dpr); }
  const c = platno.getContext('2d');
  c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h); c.lineJoin = 'round';
  const L = 11.5 * u, P = 0.6 * u, mezera = 0.9 * u, V = (h - mezera - 0.4 * u) / 2, od = Math.max(0, ted - OKNO);
  const X = (t) => L + ((t - od) / OKNO) * (w - L - P);
  [['pole', '--pole', 0.72, ['magnetické', 'pole v cívce']], ['proud', '--proud', DORAZ, ['proud']]].forEach(([co, b, mez, popis], i) => {
    const y0 = 0.2 * u + i * (V + mezera), Y = (n) => y0 + V / 2 - (Math.max(-mez, Math.min(mez, n)) / mez) * (V / 2 - 0.15 * u);
    c.fillStyle = '#fff'; c.strokeStyle = barva('--g-sit'); c.lineWidth = Math.max(1, 0.12 * u); c.strokeRect(L, y0, w - L - P, V);
    c.strokeStyle = barva('--inkoust'); c.lineWidth = Math.max(1, 0.08 * u); c.beginPath(); c.moveTo(L, Y(0)); c.lineTo(w - P, Y(0)); c.stroke();
    c.fillStyle = barva('--inkoust'); c.font = `500 ${1.4 * u}px Lexend, sans-serif`; c.textBaseline = 'middle'; c.textAlign = 'right'; c.fillText('0', L - 0.5 * u, Y(0));
    c.fillStyle = barva(b); c.font = `600 ${1.4 * u}px Lexend, sans-serif`; c.textAlign = 'left'; popis.forEach((t, j) => c.fillText(t, 0, Y(0) + (j - (popis.length - 1) / 2) * 1.7 * u));
    c.strokeStyle = barva(b); c.lineWidth = 0.32 * u; c.beginPath(); for (const z of zaznam) if (z.t >= od) c.lineTo(X(z.t), Y(z[co])); c.stroke();
    const k = zaznam[zaznam.length - 1];
    if (k) { c.fillStyle = barva(b); c.beginPath(); c.arc(X(k.t), Y(k[co]), 0.5 * u, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 0.14 * u; c.stroke(); }
  });
}
