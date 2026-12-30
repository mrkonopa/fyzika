// Popisky u 3D modelu. data-kotva = bod na modelu, data-dx/dy = posun v rem, data-v = na kterých obrazovkách je vidět.
export function popiskyModelu(scena, vodice, css) {
  const popisky = [...scena.querySelectorAll('[data-kotva]')];
  const svg = (n) => document.createElementNS('http://www.w3.org/2000/svg', n);
  for (const p of popisky) if (p.dataset.dx) { p.cara = svg('path'); p.tecka = svg('circle'); vodice.append(p.cara, p.tecka); }
  return function umisti(model, cast, ukaz = () => true) {
    const u = parseFloat(css.fontSize);
    // místa popisků platí pro pohled zepředu, při větším natočení by lezly přes sebe
    scena.classList.toggle('otoceno', model.natoceni() > 0.5);
    for (const p of popisky) {
      const videt = p.dataset.v.split(' ').includes(cast) && ukaz(p);
      p.hidden = !videt;
      if (p.cara) p.cara.style.display = p.tecka.style.display = videt ? '' : 'none';
      if (!videt) continue;
      const [x, y] = model.bod(p.dataset.kotva);
      const w = p.offsetWidth / 2, h = p.offsetHeight / 2, k = 0.6 * u;
      let px = x + (p.dataset.dx || 0) * u, py = y + (p.dataset.dy || 0) * u;
      if (p.cara || (x > 0 && y > 0 && x < scena.clientWidth && y < scena.clientHeight)) { // popisek zůstane celý v rámu, i když se jeho bod posune ke kraji
        px = Math.max(w + k, Math.min(scena.clientWidth - w - k, px)); py = Math.max(h + k, Math.min(scena.clientHeight - h - k, py));
      }
      p.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px) translate(-50%, -50%)`;
      if (!p.cara) continue;
      const bokem = Math.abs(px - x) > w;
      const kx = bokem ? px + Math.sign(x - px) * w : px, ky = bokem ? py : py + Math.sign(y - py) * h;
      p.cara.setAttribute('d', `M${kx},${ky} L${x},${y}`);
      p.tecka.setAttribute('cx', x); p.tecka.setAttribute('cy', y); p.tecka.setAttribute('r', 0.38 * u);
    }
  };
}
