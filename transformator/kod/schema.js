// Plošné schéma transformátoru podle listu 8, otázka 2. Závity jsou jen naznačené.
const zn = (p, i, dal = '') => `<tspan font-style="italic">${p}</tspan><tspan font-size="70%" dy="5">${i}</tspan>${dal && `<tspan dy="-5">${dal}</tspan>`}`;

function civka(strana, n) {
  // strana −1 vlevo, +1 vpravo; přední části závitů přes nohu jádra
  const z = (x) => 320 + strana * x, dol = 212, nah = 98, krok = n > 1 ? Math.min(22, (dol - nah) / (n - 1)) : 0;
  const spodek = 155 + (krok * (n - 1)) / 2;
  let d = '';
  for (let i = 0; i < n; i++) { const y = spodek - i * krok; d += `M${z(108)} ${y} L${z(42)} ${y - 9} `; }
  const vrch = spodek - (n - 1) * krok - 18;
  const privody = `M${z(108)} ${spodek} C${z(135)} ${spodek} ${z(140)} 215 ${z(170)} 215 L${z(222)} 215 M${z(100)} ${vrch} C${z(135)} ${vrch} ${z(140)} 85 ${z(170)} 85 L${z(222)} 85`;
  const b = strana < 0 ? 'var(--prim)' : 'var(--sek)';
  return `<g stroke="${b}" fill="none" stroke-width="7" stroke-linecap="round"><path d="${privody}"/><path d="${d}"/></g>
    <g fill="var(--papir)" stroke="var(--inkoust)" stroke-width="4"><circle cx="${z(230)}" cy="215" r="8"/><circle cx="${z(230)}" cy="85" r="8"/></g>`;
}

// popisky: { vlevo, vpravo, u1, u2, jadro } jako hotové texty, chybějící se nekreslí
export function schema({ n1 = 4, n2 = 7, popisky = {}, trida = '' } = {}) {
  const t = (x, y, text, barva, dalsi = '') => (text ? `<text x="${x}" y="${y}" fill="${barva}" text-anchor="middle" ${dalsi}>${text}</text>` : '');
  return `<svg class="schema ${trida}" viewBox="-20 0 680 306" role="img" aria-label="Schéma transformátoru: vlevo primární cívka, vpravo sekundární cívka, mezi nimi společné jádro">
    <path fill-rule="evenodd" fill="#c3ccd5" stroke="#7b8794" stroke-width="2" d="M214 48H426V262H214Z M276 104V206H364V104Z"/>
    ${civka(-1, n1)}${civka(1, n2)}
    ${t(120, 30, popisky.vlevo, 'var(--prim)', 'class="ap"')}${t(520, 30, popisky.vpravo, 'var(--sek)', 'class="ap"')}
    ${t(90, 160, popisky.u1, 'var(--prim)', 'class="au"')}${t(550, 160, popisky.u2, 'var(--sek)', 'class="au"')}
    ${t(320, 242, popisky.jadro, 'var(--inkoust)', 'class="aj"')}
  </svg>`;
}
export { zn };
