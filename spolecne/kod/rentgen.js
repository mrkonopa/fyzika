import { f1 } from './kresby.js';

// Rentgenový snímek ruky: měkké tkáně šedě, kosti bíle
const NOC = '#17212e';
const PRSTY = [[-62, 118, -118, 66, [0.5]], [-34, 92, -56, 6, [0.36, 0.68]], [-6, 84, -10, -12, [0.36, 0.68]], [22, 92, 36, 4, [0.36, 0.68]], [48, 108, 80, 38, [0.36, 0.68]]]; // kořen, špička a klouby každého prstu
const ruka = (x, y, v = 1) => `<g transform="translate(${x} ${y}) scale(${v})"><g stroke="#4f6a86" stroke-linecap="round" stroke-linejoin="round" fill="none">${PRSTY.map(([a, b, c, d]) => `<path d="M${a} ${b}L${c} ${d}" stroke-width="30"/>`).join('')}<path d="M-40 120L-20 110L20 110L36 124L28 176L-34 176Z" stroke-width="36" fill="#4f6a86"/><path d="M-3 180V232" stroke-width="64" stroke-linecap="butt"/></g>
  <g stroke="#f4f8fb" stroke-linecap="round" fill="none">${PRSTY.map(([a, b, c, d, kl]) => { const q = [0.04, ...kl, 0.98]; return q.slice(1).map((k, i) => { const o = q[i] + 0.07, z = k - 0.05; return `<path d="M${f1(a + (c - a) * o)} ${f1(b + (d - b) * o)}L${f1(a + (c - a) * z)} ${f1(b + (d - b) * z)}" stroke-width="${10 - i * 1.5}"/>`; }).join(''); }).join('')}
  ${PRSTY.map(([a, b], i) => `<path d="M${f1(a * 0.93)} ${b + 10}L${[-26, -18, -5, 9, 22][i]} 160" stroke-width="10"/>`).join('')}<path d="M-14 192V232M12 192V232" stroke-width="13" stroke-linecap="butt"/></g><g fill="#f4f8fb">${[[-22, 172], [-7, 170], [8, 171], [21, 174], [-12, 184], [6, 185]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="7"/>`).join('')}</g></g>`;
export const snimekRuky = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${NOC}"/><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 250 260">${ruka(140, 28)}</svg>`;
