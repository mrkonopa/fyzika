// Plošná kresba pokusu: magnet, cívka a ampérmetr. Poloha magnetu a výchylka jsou ze stejného výpočtu jako 3D model.
import { DORAZ } from '../../spolecne/kod/ampermetr.js';
import { CIVKA, MAGNET } from './vypocet.js';
const ink = 'var(--inkoust)', M = 200 / CIVKA.delka, CX = 430, CY = 92;

// popisky: { magnet, civka, pristroj }; pohyb: +1 šipka doprava, −1 doleva; otazka: magnet je zakrytý otazníkem, dokud se neodkryje
export function pokus({ x = -4, dilky = 0, pol = 1, sila = 1, zavitu = 8, popisky = {}, pohyb = 0, otazka = false, trida = '' } = {}) {
  const sm = CX + x * M, w = MAGNET.delka * M, h = 44 * Math.sqrt(sila), u = Math.max(-DORAZ, Math.min(DORAZ, dilky)) * 6;
  const zavity = (strana) => Array.from({ length: zavitu }, (_, i) => { const c = 334 + (i * 192) / (zavitu - 1 || 1); return `M${c} ${CY - 60} A 11 60 0 0 ${strana} ${c} ${CY + 60}`; }).join(' ');
  const t = (px, py, text, barva = ink) => (text ? `<text x="${px}" y="${py}" text-anchor="middle" fill="${barva}">${text}</text>` : '');
  const pul = (s, barva, znak) => `<rect x="${s > 0 ? sm : sm - w / 2}" y="${CY - h / 2}" width="${w / 2}" height="${h}" fill="var(--${barva})"/><text x="${sm + (s * w) / 4}" y="${CY + 10}" text-anchor="middle" fill="#fff" style="font-weight:700">${znak}</text>`;
  const cislice = [-10, -5, 0, 5, 10].map((d) => { const f = (d * 6 * Math.PI) / 180; return `M${CX + 46 * Math.sin(f)} ${262 - 46 * Math.cos(f)} L${CX + 54 * Math.sin(f)} ${262 - 54 * Math.cos(f)}`; }).join(' ');
  return `<svg class="schema pokus ${trida}" viewBox="10 0 620 322" role="img" aria-label="Pokus: magnet u cívky, na kterou je připojený ampérmetr">
    <path d="M334 ${CY + 60} V262 H${CX - 62} M526 ${CY + 60} V262 H${CX + 62}" fill="none" stroke="var(--proud)" stroke-width="6" stroke-linejoin="round"/>
    <path d="${zavity(0)}" fill="none" stroke="var(--proud)" stroke-width="5" opacity=".55"/>
    <g${otazka ? ' data-krok="1"' : ''}>${pul(1, pol > 0 ? 'sever' : 'jih', pol > 0 ? 'N' : 'S')}${pul(-1, pol > 0 ? 'jih' : 'sever', pol > 0 ? 'S' : 'N')}${pohyb ? `<path transform="translate(${sm} ${CY - 52}) scale(${pohyb} 1)" d="M-52 -4H26V-14L54 0L26 14V4H-52Z" fill="${ink}"/>` : ''}</g>${otazka ? `<text class="otaz" x="${sm}" y="${CY + 34}" text-anchor="middle" fill="${ink}">?</text>` : ''}
    <path d="${zavity(1)}" fill="none" stroke="var(--proud)" stroke-width="6"/>
    <circle cx="${CX}" cy="258" r="61" fill="#fff" stroke="${ink}" stroke-width="5"/><path d="${cislice}" stroke="${ink}" stroke-width="3.5"/>
    <g class="rucka" transform="rotate(${u.toFixed(1)} ${CX} 262)"><path d="M${CX} 262V216" stroke="${ink}" stroke-width="5" stroke-linecap="round"/></g><circle cx="${CX}" cy="262" r="6" fill="${ink}"/><text x="${CX}" y="303" text-anchor="middle" fill="${ink}" style="font-weight:700">A</text>
    ${t(sm, CY + 62, popisky.magnet)}${t(CX, 24, popisky.civka, 'var(--proud)')}${popisky.pristroj ? `<text x="${CX - 78}" y="300" text-anchor="end" fill="${ink}">${popisky.pristroj}</text>` : ''}
  </svg>`;
}
