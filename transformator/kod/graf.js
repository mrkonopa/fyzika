// Graf napětí na obou cívkách během dvou period střídavého proudu (50 Hz).
const OSA = [10, 100, 1000].flatMap((r) => [1, 1.5, 2, 3, 4, 5, 7.5].map((k) => k * r));
const css = getComputedStyle(document.documentElement);
const barva = (n) => css.getPropertyValue(n).trim();

export function nakresliGraf(osc, { U1max, U2max, faze, stejnosmerny = false, U1 = 0 }) {
  const u = parseFloat(css.fontSize), dpr = Math.min(window.devicePixelRatio || 1, 2), w = osc.clientWidth, h = osc.clientHeight;
  if (!w || !h) return;
  if (osc.width !== Math.round(w * dpr) || osc.height !== Math.round(h * dpr)) { osc.width = Math.round(w * dpr); osc.height = Math.round(h * dpr); }
  const c = osc.getContext('2d');
  c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
  const P = 1.2 * u, T = 2.2 * u, B = 2.3 * u, cs = (n) => n.toLocaleString('cs-CZ');
  const mez = OSA.find((m) => m >= Math.max(U1max, U2max) * 1.02);
  c.font = `500 ${1.3 * u}px Lexend, sans-serif`; c.lineCap = 'round'; c.lineJoin = 'round';
  const L = Math.max(5.4 * u, c.measureText(`−${cs(mez)}\u00a0V`).width + 0.8 * u);
  const X = (t) => L + (t / 0.04) * (w - L - P), Y = (n) => T + (1 - (n / mez + 1) / 2) * (h - T - B);
  c.strokeStyle = barva('--g-sit'); c.lineWidth = Math.max(1, 0.06 * u);
  c.beginPath();
  for (let i = 0; i <= 8; i++) { const x = X(i * 0.005); c.moveTo(x, T); c.lineTo(x, h - B); }
  for (let i = -2; i <= 2; i++) { const y = Y((mez * i) / 2); c.moveTo(L, y); c.lineTo(w - P, y); }
  c.stroke();
  c.strokeStyle = barva('--inkoust'); c.lineWidth = Math.max(1.5, 0.12 * u);
  c.beginPath(); c.moveTo(L, T); c.lineTo(L, h - B); c.moveTo(L, Y(0)); c.lineTo(w - P, Y(0)); c.stroke();
  c.fillStyle = barva('--inkoust'); c.textBaseline = 'middle'; c.textAlign = 'right';
  c.fillText(`${cs(mez)}\u00a0V`, L - 0.5 * u, Y(mez) + 0.2 * u); c.fillText('0', L - 0.5 * u, Y(0)); c.fillText(`−${cs(mez)}\u00a0V`, L - 0.5 * u, Y(-mez) - 0.2 * u);
  c.textBaseline = 'alphabetic'; c.textAlign = 'center'; c.fillText('0,02\u00a0s', X(0.02), h - 0.5 * u);
  c.textAlign = 'right'; c.fillText('0,04\u00a0s', w - P, h - 0.5 * u);

  const b1 = barva('--prim'), b2 = barva('--sek');
  const f1 = stejnosmerny ? () => U1 : (t) => U1max * Math.sin(100 * Math.PI * t), f2 = stejnosmerny ? () => 0 : (t) => U2max * Math.sin(100 * Math.PI * t);
  for (const [f, b, sirka] of [[f2, b2, 0.42], [f1, b1, 0.22]]) {
    c.strokeStyle = b; c.lineWidth = sirka * u; c.beginPath();
    for (let i = 0; i <= 200; i++) { const t = (i / 200) * 0.04; c.lineTo(X(t), Y(f(t))); }
    c.stroke();
  }
  // okamžik, ve kterém je právě model
  const t = (faze % (4 * Math.PI)) / (100 * Math.PI);
  c.strokeStyle = barva('--inkoust'); c.lineWidth = Math.max(1.5, 0.1 * u); c.setLineDash([0.4 * u, 0.4 * u]);
  c.beginPath(); c.moveTo(X(t), T); c.lineTo(X(t), h - B); c.stroke(); c.setLineDash([]);
  for (const [f, b, r] of [[f2, b2, 0.62], [f1, b1, 0.5]]) {
    c.fillStyle = b; c.beginPath(); c.arc(X(t), Y(f(t)), r * u, 0, 7); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 0.14 * u; c.stroke();
  }
  // popis přímo u křivek: větší napětí nad křivkou, menší pod ní, když se tam vejde
  const jmeno = (zn, t0, hodnota, b, vetsi, pod = false) => {
    const velke = `italic 700 ${1.6 * u}px Lexend, sans-serif`, male = `700 ${1.05 * u}px Lexend, sans-serif`;
    c.font = velke; const w1 = c.measureText('U').width; c.font = male; const w2 = c.measureText(zn).width;
    const vys = Y(hodnota), y = pod || (!vetsi && Y(0) - vys > 2.2 * u) ? vys + 1.85 * u : vys - 0.95 * u, x = X(t0) - (w1 + w2) / 2;
    c.textAlign = 'left'; c.lineWidth = 0.5 * u; c.strokeStyle = '#fff'; c.fillStyle = b;
    for (const f of ['strokeText', 'fillText']) { c.font = velke; c[f]('U', x, y); c.font = male; c[f](zn, x + w1 + 0.08 * u, y + 0.35 * u); }
  };
  if (stejnosmerny) { jmeno('2', 0.025, 0, b2, true, true); jmeno('1', 0.025, U1, b1, true); }
  else { jmeno('2', 0.005, U2max, b2, U2max >= U1max); jmeno('1', 0.025, U1max, b1, U1max >= U2max); }
}
