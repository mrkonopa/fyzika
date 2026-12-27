// Plošné kresby. Všechny průběhy se počítají ze stejných vzorců jako 3D model.
import { DORAZ, UHEL_DILKU } from '../../spolecne/kod/ampermetr.js';
import { uhel, proud, nejvic, perioda } from './vypocet.js';
const ink = 'var(--inkoust)';
export const R_REZU = 62, PUL_REZU = 105; // poloměr cívky v řezu a polovina výšky celé kresby

const pul = (znak, y, h) => `<rect x="22" y="${y}" width="156" height="${h}" fill="var(--${znak === 'N' ? 'sever' : 'jih'})"/><text x="100" y="${y + h / 2 + 7}" text-anchor="middle" fill="#fff">${znak}</text>`;
// Řez kolmo na osu otáčení, pohled od ampérmetru. Kolečka jsou obě strany cívky, plné je označená strana.
export function rez(rezim, fi) {
  const st = ((-fi * 180) / Math.PI) % 360;
  if (rezim === 'magnet') {
    const civka = (y) => `<rect x="70" y="${y}" width="60" height="34" fill="var(--m-jadro)"/>${[0, 1, 2].map((i) => `<path d="M62 ${y + 7 + i * 10}H138" stroke="var(--proud)" stroke-width="6" stroke-linecap="round"/>`).join('')}`;
    return `<g class="rez">${civka(0)}${civka(166)}<g transform="rotate(${st.toFixed(2)} 100 100)"><path d="M42 100A58 58 0 0 1 158 100Z" fill="var(--sever)"/><path d="M42 100A58 58 0 0 0 158 100Z" fill="var(--jih)"/><text x="100" y="76" text-anchor="middle" fill="#fff">N</text><text x="100" y="140" text-anchor="middle" fill="#fff">S</text></g><circle cx="100" cy="100" r="5" fill="#fff"/></g>`;
  }
  const cary = [40, 70, 100, 130, 160].map((x) => `<path d="M${x} 24V176" stroke="var(--pole)" stroke-width="2"/><path d="M${x - 5} 32h10l-5 12z" fill="var(--pole)"/>`).join('');
  return `<g class="rez">${cary}${pul('N', 0, 24)}${pul('S', 176, 24)}<g transform="rotate(${st.toFixed(2)} 100 100)"><path d="M${100 - R_REZU} 100H${100 + R_REZU}" stroke="var(--proud)" stroke-width="7"/><circle cx="${100 - R_REZU}" cy="100" r="9" fill="#fff" stroke="${ink}" stroke-width="4"/><circle cx="${100 + R_REZU}" cy="100" r="11" fill="${ink}"/></g><circle cx="100" cy="100" r="4" fill="${ink}"/></g>`;
}
export const rezSvg = (rezim, fi) => `<svg viewBox="0 ${100 - PUL_REZU} 200 ${2 * PUL_REZU}" role="img" aria-label="Pohled podél osy otáčení">${rez(rezim, fi)}</svg>`;

// Náhrada 3D modelu: řez a ampérmetr
export function nahrada(rezim, fi, dilky) {
  const u = Math.max(-DORAZ, Math.min(DORAZ, dilky)) * UHEL_DILKU, bod = (d, r) => { const f = (d * UHEL_DILKU * Math.PI) / 180; return `${(340 + r * Math.sin(f)).toFixed(1)} ${(135 - r * Math.cos(f)).toFixed(1)}`; };
  return `<svg class="schema nahradni" viewBox="0 ${100 - PUL_REZU} 440 ${2 * PUL_REZU}" role="img" aria-label="Cívka v magnetickém poli a ampérmetr">${rez(rezim, fi)}
    <circle cx="340" cy="112" r="80" fill="#fff" stroke="${ink}" stroke-width="5"/><path d="${[-10, -5, 0, 5, 10].map((d) => `M${bod(d, 74)}L${bod(d, 86)}`).join('')}" stroke="${ink}" stroke-width="4"/>
    <g transform="rotate(${u.toFixed(1)} 340 135)"><path d="M340 135V72" stroke="${ink}" stroke-width="5" stroke-linecap="round"/></g><circle cx="340" cy="135" r="6" fill="${ink}"/><text x="340" y="178" text-anchor="middle" fill="${ink}">A</text></svg>`;
}

// Průběh proudu v čase, dvě periody. co: { perioda, max, smery, znacky: popisky na ose }
const prubeh = (x, y, w, v, stav, od, kam) => { const m = nejvic(stav), n = 160; return Array.from({ length: n + 1 }, (_, i) => `${i ? 'L' : 'M'}${(x + (i / n) * w).toFixed(1)} ${(y - (proud(stav, od + ((kam - od) * i) / n) / m) * v).toFixed(1)}`).join(''); };
export function graf({ perioda: sPeriodou = true, max = false, smery = true, osa = [], cas = 'čas', trida = '', krok = 0 } = {}) {
  const x = 70, w = 500, y = 165, v = 95, T = w / 2, stav = { f: 1 };
  const k = krok ? ` data-krok="${krok}"` : '';
  return `<svg class="schema prubeh ${trida}" viewBox="0 0 660 330" role="img" aria-label="Graf střídavého proudu: dvě periody sinusovky">
    <path d="M${x} 306V26M${x} ${y}H${x + w + 40}" stroke="${ink}" stroke-width="4"/><path d="M${x - 9} 30L${x} 12L${x + 9} 30ZM${x + w + 36} ${y - 9}L${x + w + 54} ${y}L${x + w + 36} ${y + 9}Z" fill="${ink}"/>
    <path d="${prubeh(x, y, w, v, stav, 0, 2)}" fill="none" stroke="var(--proud)" stroke-width="8" stroke-linejoin="round"/>
    <text x="${x - 18}" y="34" text-anchor="end" fill="var(--proud)" class="vel">I</text><text x="${x + w + 50}" y="${y - 18}" text-anchor="end" fill="${ink}">${cas}</text>
    ${osa.map((t, i) => { const px = x + ((i + 1) * w) / osa.length; return `<path d="M${px} ${y - 9}V${y + v + 10}" stroke="${ink}" stroke-width="2.5" stroke-dasharray="6 7"/><text x="${px}" y="${y + v + 40}" text-anchor="middle" fill="${ink}">${t}</text>`; }).join('')}
    ${sPeriodou ? `<g${k}><path d="M${x + T / 4} ${y - v - 8}V30M${x + (5 * T) / 4} ${y - v - 8}V30" stroke="${ink}" stroke-width="3" stroke-dasharray="7 6"/><path d="M${x + T / 4 + 16} 42H${x + (5 * T) / 4 - 16}" stroke="${ink}" stroke-width="4"/><path d="M${x + T / 4 + 20} 33L${x + T / 4 + 3} 42L${x + T / 4 + 20} 51ZM${x + (5 * T) / 4 - 20} 33L${x + (5 * T) / 4 - 3} 42L${x + (5 * T) / 4 - 20} 51Z" fill="${ink}"/><text x="${x + (3 * T) / 4}" y="32" text-anchor="middle" fill="${ink}" class="vel">T</text></g>` : ''}
    ${max ? `<text x="${x - 14}" y="${y - v + 8}" text-anchor="end" fill="${ink}">max</text><path d="M${x - 8} ${y - v}h16" stroke="${ink}" stroke-width="4"/>` : ''}
    ${smery ? `<text x="${x + 14}" y="${y + v + 40}" fill="${ink}" class="male">pod osou teče proud opačným směrem</text>` : ''}
  </svg>`;
}
// malé grafy k porovnání: střídavý, stálý z baterie, tepavý z dynama
export function maly(druh) {
  const x = 8, w = 214, y = druh === 'stridavy' ? 40 : 66, v = druh === 'stridavy' ? 30 : 48;
  const d = druh === 'baterie' ? `M${x} ${y - v * 0.75}H${x + w}` : prubeh(x, y, w, v, { f: 1, komutator: druh === 'dynamo' }, 0, 2);
  return `<svg viewBox="0 0 240 80" role="img" aria-label="${{ stridavy: 'Sinusovka nad osou i pod osou', baterie: 'Rovná čára nad osou', dynamo: 'Oblouky jen nad osou' }[druh]}"><path d="M${x} 4V76M${x} ${y}H234" stroke="${ink}" stroke-width="2.5"/><path d="${d}" fill="none" stroke="var(--proud)" stroke-width="5" stroke-linejoin="round"/></svg>`;
}

// Zásuvka a štítek spotřebiče
export const ZASUVKA = `<svg class="schema" viewBox="0 0 900 380" role="img" aria-label="Zásuvka a štítek s údaji 230 V, vlnka, 50 Hz">
  <rect x="60" y="30" width="320" height="320" rx="34" fill="#f4f7fa" stroke="${ink}" stroke-width="6"/><circle cx="220" cy="190" r="122" fill="#dfe6ee" stroke="${ink}" stroke-width="5"/>
  <circle cx="162" cy="190" r="17" fill="${ink}"/><circle cx="278" cy="190" r="17" fill="${ink}"/><circle cx="220" cy="112" r="15" fill="#c9ced3" stroke="${ink}" stroke-width="5"/>
  <rect x="470" y="62" width="390" height="256" rx="16" fill="#fff" stroke="${ink}" stroke-width="6"/><path d="M470 128H860" stroke="${ink}" stroke-width="4"/>
  <text x="665" y="106" text-anchor="middle" fill="${ink}" class="sti">Varná konvice</text><text x="665" y="208" text-anchor="middle" fill="${ink}" class="hod">230 V ~ 50 Hz</text><text x="665" y="280" text-anchor="middle" fill="${ink}" class="sti">2 000 W</text></svg>`;
export { uhel, perioda };
