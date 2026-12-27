// Plošné kresby: pokus s drátem a kompasem, cívka s baterií, mapa indukčních čar a značka cívky.
import { CIVKA, cary, pole } from './vypocet.js';
import { KRUHY } from './rozmery.js';
const ink = 'var(--inkoust)', med = 'var(--med)', NB = '\u00a0';
const hrot = (x, y, uhel, barva = 'var(--proud)', v = 1) => `<path d="M${-13 * v} ${-11 * v}L${13 * v} 0L${-13 * v} ${11 * v}Z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${uhel.toFixed(1)})" fill="${barva}"/>`;
const text = (x, y, t, { b = ink, a = 'middle', c = '' } = {}) => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${b}"${c ? ` class="${c}"` : ''}>${t}</text>`;

// střelka: červená půlka je severní pól, úhel ve stupních od svislice doprava
export const strelka = (r) => `<path d="M${-0.24 * r} 0L0 ${-0.84 * r}L${0.24 * r} 0Z" fill="var(--sever)"/><path d="M${-0.24 * r} 0L0 ${0.84 * r}L${0.24 * r} 0Z" fill="var(--jih)"/><circle r="${0.08 * r}" fill="#fff"/>`;
export const kompas = (x, y, r, uhel, trida = '') => `<g transform="translate(${x} ${y})"${trida ? ` class="${trida}"` : ''}><circle r="${r}" fill="#fff" stroke="${ink}" stroke-width="5"/><g class="strelka" transform="rotate(${uhel.toFixed(1)})">${strelka(r)}</g></g>`;

// Pokus shora: drát vede nad kompasem od jihu k severu, po zapnutí se střelka odkloní na západ (doleva).
export const OTAZKA = `<svg class="schema" viewBox="0 0 1240 470" role="img" aria-label="Drát nad kompasem, zapojený přes vypínač k baterii">
  <circle cx="330" cy="225" r="122" fill="#fff" stroke="${ink}" stroke-width="7"/>${Array.from({ length: 12 }, (_, i) => `<path d="M330 113V${i % 3 ? 123 : 132}" stroke="${ink}" stroke-width="4" transform="rotate(${i * 30} 330 225)"/>`).join('')}
  <g class="otoc" style="transform-origin: 330px 225px"><g transform="translate(330 225)">${strelka(116)}</g></g>
  <path d="M590 430H330V25H900V170M900 270V430H760" fill="none" stroke="${med}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
  <g data-krok="1">${hrot(330, 385, -90, 'var(--proud)', 1.7)}${hrot(330, 62, -90, 'var(--proud)', 1.7)}${hrot(640, 25, 0, 'var(--proud)', 1.7)}</g>
  <circle cx="900" cy="170" r="12" fill="${ink}"/><circle cx="900" cy="270" r="12" fill="${ink}"/><path class="paka" style="transform-origin: 900px 270px" d="M900 270V166" stroke="${ink}" stroke-width="10" stroke-linecap="round"/>
  <rect x="590" y="400" width="18" height="60" fill="#aeb8c2"/><rect x="604" y="386" width="160" height="80" rx="8" fill="#33475f"/><rect x="604" y="386" width="54" height="80" rx="8" fill="#c98a2b"/><text x="631" y="438" text-anchor="middle" fill="#fff" style="font-size:40px">+</text><text x="738" y="438" text-anchor="middle" fill="#fff" style="font-size:40px">−</text>
  ${text(186, 233, 'kompas', { a: 'end' })}${text(930, 228, 'vypínač', { a: 'start' })}${text(684, 370, 'baterie')}${text(480, 232, 'drát nad kompasem', { a: 'start', b: 'var(--proud)' })}<path d="M470 222H346" stroke="var(--proud)" stroke-width="4"/>${text(1215, 60, 'pohled shora', { a: 'end', b: 'var(--tlum)' })}
</svg>`;

// Cívka s baterií ze strany. vinuti = +1: zleva doprava jde drát v předních závitech dolů, −1: nahoru. plus = −1 kladný pól vlevo, +1 vpravo.
export const severVpravo = ({ vinuti, plus }) => vinuti * -plus > 0;
export function civka({ vinuti = 1, plus = -1, zdroj = true, sipky = false, poly = '', znacky = true, magnetka = null, jadro = false, popis = 'Cívka připojená k baterii' } = {}) {
  const n = 7, x0 = 132, p = 48, H = 84, D = 216, dolu = vinuti > 0, proud = -plus; // proud +1 teče cívkou zleva doprava
  let vzadu = '', vpredu = '', hroty = '';
  for (let i = 0; i < n; i++) {
    const a = x0 + i * p, b = a + p / 2, c = a + p, z = dolu ? [a, D, b, H] : [b, H, c, D], f = dolu ? [b, H, c, D] : [a, D, b, H];
    vzadu += `M${z[0]} ${z[1]}L${z[2]} ${z[3]}`; vpredu += `M${f[0]} ${f[1]}L${f[2]} ${f[3]}`;
    if (sipky) { const u = (Math.atan2((f[3] - f[1]) * proud, (f[2] - f[0]) * proud) * 180) / Math.PI; hroty += hrot((f[0] + f[2]) / 2, 150, u, 'var(--proud)', 1.05); }
  }
  const konec = x0 + n * p, N = severVpravo({ vinuti, plus }), s = 300 + plus * 16, m = 300 - plus * 16;
  const pol = (x, jeN) => (poly === '?' ? text(x, 170, '?', { c: 'polus' }) : poly === 'NS' || (poly === 'N' && jeN) ? text(x, 170, jeN ? 'N' : 'S', { b: `var(--${jeN ? 'sever' : 'jih'})`, c: 'polus' }) : '');
  return `<svg class="schema civka" viewBox="${zdroj ? 30 : 96} 66 ${magnetka !== null ? 690 : zdroj ? 540 : 408} ${zdroj ? 336 : 290}" role="img" aria-label="${popis}">
    <path d="${vzadu}" stroke="${med}" stroke-width="7" stroke-linecap="round" opacity=".38" fill="none"/>${jadro ? '<rect class="jadro" x="100" y="100" width="400" height="100" rx="4" fill="#8b97a3"/>' : '<rect x="108" y="96" width="384" height="108" rx="6" fill="#dfe9f3" fill-opacity=".72" stroke="#8fa3b8" stroke-width="3"/>'}
    <path d="${vpredu}" stroke="${med}" stroke-width="10" stroke-linecap="round" fill="none"/>
    <path d="M${x0} ${D}V350${zdroj ? 'H284' : ''}M${konec} ${D}V350${zdroj ? 'H316' : ''}" stroke="${med}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" fill="none"/>
    ${zdroj === 'neznamy' ? `<rect x="262" y="312" width="76" height="76" rx="8" fill="#fff" stroke="${ink}" stroke-width="5"/>${text(300, 366, '?', { c: 'polus' })}` : zdroj ? `<path d="M${s} 306V394" stroke="${ink}" stroke-width="6"/><path d="M${m} 326V374" stroke="${ink}" stroke-width="15"/>${znacky ? text(s + plus * 26, 322, '+', { c: 'vznak' }) + text(m - plus * 28, 322, '−', { c: 'vznak' }) : ''}` : ''}
    ${hroty}${sipky ? `${hrot(x0, 288, proud > 0 ? -90 : 90, 'var(--proud)', 1.3)}${hrot(konec, 288, proud > 0 ? 90 : -90, 'var(--proud)', 1.3)}` : ''}
    ${pol(62, !N)}${pol(538, N)}${magnetka === null ? '' : kompas(650, 150, 52, magnetka)}
  </svg>`;
}

// tyčový magnet do náhradní kresby
export const magnet = `<svg class="schema" viewBox="30 66 540 336" role="img" aria-label="Tyčový magnet, severní pól vpravo"><rect x="110" y="170" width="190" height="120" fill="var(--jih)"/><rect x="300" y="170" width="190" height="120" fill="var(--sever)"/>${text(205, 249, 'S', { b: '#fff', c: 'polus' })}${text(395, 249, 'N', { b: '#fff', c: 'polus' })}</svg>`;

// schematická značka cívky
export const znacka = `<svg class="schema znacka" viewBox="0 0 400 130" role="img" aria-label="Značka cívky: čtyři oblouky za sebou"><path d="M20 90H88${'a28 28 0 0 1 56 0'.repeat(4)}H380" fill="none" stroke="${ink}" stroke-width="8" stroke-linejoin="round"/></svg>`;

// Mapa pole v rovině osy cívky. 1 m = MERITKO bodů kresby, střed cívky je uprostřed.
export const MAPA = { w: 940, h: 640, meritko: 4100 };
const { w: W, h: HH, meritko: K } = MAPA, bod = ([x, r]) => `${(W / 2 + x * K).toFixed(1)} ${(HH / 2 - r * K).toFixed(1)}`;
export const uhelV = (px, py) => { const [u, v] = pole((px - W / 2) / K, (HH / 2 - py) / K); return (Math.atan2(u, v) * 180) / Math.PI; };
export function mapa(pocet) {
  const a = CIVKA.polomer * K, b = (CIVKA.delka / 2) * K, cx = W / 2, cy = HH / 2, n = 9, dil = (2 * b) / n;
  const linky = cary(pocet, { x: (0.85 * W) / K, r: (0.85 * HH) / K }).map(({ cela, body }, j) => [1, -1].map((s) => {
    const q = body.filter((_, i) => i % 4 === 0 || i === body.length - 1).map(([x, r]) => [x, s * r]), sip = (i) => { const [x, r] = q[i], [x2, r2] = q[Math.min(q.length - 1, i + 1)], [x1, r1] = q[Math.max(0, i - 1)]; return hrot(W / 2 + x * K, HH / 2 - r * K, (Math.atan2(-(r2 - r1), x2 - x1) * 180) / Math.PI, 'var(--pole)', 0.95); };
    // šipky uvnitř cívky jsou střídavě posunuté, aby se neslily
    const cil = ((j % 3) - 1) * -0.022, vCivce = q.map((_, i) => i).filter((i) => Math.abs(q[i][1]) < CIVKA.polomer && Math.abs(q[i][0]) < CIVKA.delka / 2), uvnitr = vCivce.reduce((n, i) => (Math.abs(q[i][0] - cil) < Math.abs(q[n][0] - cil) ? i : n));
    return `<path class="cara" d="M${q.map(bod).join('L')}${cela ? 'Z' : ''}" fill="none" stroke="var(--pole)" stroke-width="4.5"/>${sip(uvnitr)}${cela ? sip(q.reduce((n, [, r], i) => (Math.abs(r) > Math.abs(q[n][1]) ? i : n), 0)) : sip(Math.floor(q.length * 0.1)) + sip(Math.floor(q.length * 0.9))}`;
  }).join('')).join('');
  const zavity = Array.from({ length: n }, (_, i) => { const x = cx - b + (i + 0.5) * dil; return [`M${x - dil * 0.5} ${cy + a}L${x} ${cy - a}`, `M${x} ${cy - a}L${x + dil * 0.5} ${cy + a}`]; });
  return `<path d="${zavity.map((z) => z[0]).join('')}" stroke="${med}" stroke-width="6" stroke-linecap="round" opacity=".3"/><rect x="${cx - b - 8}" y="${cy - a + 5}" width="${2 * b + 16}" height="${2 * a - 10}" fill="#eef3f8" fill-opacity=".7" stroke="#8fa3b8" stroke-width="3"/><path d="${zavity.map((z) => z[1]).join('')}" stroke="${med}" stroke-width="8" stroke-linecap="round"/>${linky}
    <g class="poly"><circle cx="${cx + b + 40}" cy="${cy}" r="27" fill="#fff"/><circle cx="${cx - b - 40}" cy="${cy}" r="27" fill="#fff"/>${text(cx + b + 40, cy + 18, 'N', { b: 'var(--sever)', c: 'polus' })}${text(cx - b - 40, cy + 18, 'S', { b: 'var(--jih)', c: 'polus' })}</g>`;
}

// náhradní kresba k drátu: pohled shora, proud vede k nám (nahoru) nebo od nás
export function shora(proud) {
  const s = Math.sign(proud), k = 78, uhel = (f) => (s ? (Math.atan2(s * Math.cos(f), s * Math.sin(f)) * 180) / Math.PI : 0);
  return `<svg class="schema nahradni" viewBox="-330 -200 660 400" role="img" aria-label="Kompasy kolem drátu shora">${s ? KRUHY.map((r) => `<circle r="${r * k}" fill="none" stroke="var(--pole)" stroke-width="4"/>${[0, 180].map((u) => { const f = ((u + 45) * Math.PI) / 180; return hrot(r * k * Math.sin(f), r * k * Math.cos(f), (Math.atan2(-Math.sin(f) * s, Math.cos(f) * s) * 180) / Math.PI, 'var(--pole)', 0.8); }).join('')}`).join('') : ''}
    <circle r="17" fill="${med}"/>${s > 0 ? '<circle r="5" fill="#fff"/>' : s < 0 ? '<path d="M-9 -9L9 9M9 -9L-9 9" stroke="#fff" stroke-width="4"/>' : ''}${Array.from({ length: 8 }, (_, i) => { const f = (i * Math.PI) / 4; return kompas((KRUHY[2] * k * Math.sin(f)).toFixed(1), (KRUHY[2] * k * Math.cos(f)).toFixed(1), 25, uhel(f)); }).join('')}</svg>`;
}
export const stupne = (n) => `${Math.round(n)}°`, nb = NB;
