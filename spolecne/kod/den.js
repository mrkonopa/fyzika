// Otáčení a oběh planety dohromady: jak dlouho trvá otočka, rok a den od východu do východu Slunce.
import { rok, vystrednost } from './drahy.js';
import { svg, cara, tvar, kruh, text, f1, rada, hrot, INK } from './kresby.js';

const rad = Math.PI / 180;
export const OTOCKA = { merkur: 58.646, venuse: -243.02, zeme: 0.99727 }; // dny vůči hvězdám, záporná = pozpátku
export const obeh = (kdo) => rok(kdo);
export const slunecniDen = (kdo) => 1 / Math.abs(1 / OTOCKA[kdo] - 1 / rok(kdo));
// kde je planeta na dráze po t dnech: začíná nejdál od Slunce; vrací úhel od Slunce ve stupních a vzdálenost v poloosách
export function naDraze(kdo, t) {
  const e = vystrednost(kdo), M = Math.PI + (2 * Math.PI * t) / rok(kdo); let E = M; for (let i = 0; i < 12; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  return { uhel: Math.atan2(Math.sqrt(1 - e * e) * Math.sin(E), Math.cos(E) - e) / rad, r: 1 - e * Math.cos(E) };
}
const na180 = (x) => ((((x + 180) % 360) + 360) % 360) - 180;
// kam se od středu planety dívá vlaječka: v čase 0 tam právě vychází Slunce
export const vlajka = (kdo, t) => naDraze(kdo, 0).uhel + 180 - 90 * Math.sign(OTOCKA[kdo]) + (360 * t) / OTOCKA[kdo];
// jak je Slunce vysoko: 0 = poledne, −90 = právě vychází, 90 = právě zapadá, 180 = půlnoc
export const hodinovy = (kdo, t) => na180((vlajka(kdo, t) - naDraze(kdo, t).uhel - 180) * Math.sign(OTOCKA[kdo]));
export const denniDoba = (h) => (Math.abs(h + 90) < 7 ? 'Slunce vychází' : Math.abs(h - 90) < 7 ? 'Slunce zapadá' : Math.abs(h) < 7 ? 'je poledne' : Math.abs(h) > 173 ? 'je půlnoc' : Math.abs(h) > 90 ? 'je noc' : 'je den');

// Pohled shora na severní pól. Planeta je proti dráze velmi zvětšená.
export function denRok(kdo, t, { barva, nazev }) {
  const e = vystrednost(kdo), A = 318, B = A * Math.sqrt(1 - e * e), SX = 560 + A * e, SY = 462, R = 104, { uhel, r } = naDraze(kdo, t), u = uhel * rad, x = SX + A * r * Math.cos(u), y = SY - A * r * Math.sin(u), w = vlajka(kdo, t), kSlunci = Math.atan2(SY - y, SX - x) / rad;
  const stopa = Math.min(1, t / rok(kdo)), body = rada(61, (i) => { const q = naDraze(kdo, (rok(kdo) * stopa * i) / 60); return `${i ? 'L' : 'M'}${f1(SX + A * q.r * Math.cos(q.uhel * rad))} ${f1(SY - A * q.r * Math.sin(q.uhel * rad))}`; });
  const smer = Math.sign(OTOCKA[kdo]), oblouk = (od, q) => `${f1(q * Math.cos(od * rad))} ${f1(-q * Math.sin(od * rad))}`;
  return svg(1120, 924, `${nazev} obíhá kolem Slunce a otáčí se, na povrchu stojí vlaječka`, `<rect width="1120" height="924" rx="14" fill="#0b1222"/>
    <ellipse cx="560" cy="${SY}" rx="${A}" ry="${f1(B)}" fill="none" stroke="#5f7596" stroke-width="4" stroke-dasharray="3 13" stroke-linecap="round"/>${t > 0 ? cara(body, '#ffd23f', 6) : ''}
    ${kruh(SX, SY, 52, '#ffc93c', '#fff1b8', 6)}${text(SX, SY + 92, 'Slunce', '#fff')}
    <g transform="translate(${f1(x)} ${f1(y)})">${kruh(0, 0, R, barva, '#fff', 3)}<g transform="rotate(${f1(-w)})">${rada(5, (i) => kruh([48, -40, -10, 20, -62][i], [30, 44, -58, -34, -18][i], [13, 17, 12, 9, 10][i], 'rgb(0 0 0 / .16)'))}</g>
      <g transform="rotate(${f1(kSlunci)})">${tvar(`M0 ${-R}A${R} ${R} 0 0 0 0 ${R}Z`, 'rgb(5 9 20 / .74)')}</g>
      <g transform="rotate(${f1(90 - w)}) translate(0 ${-R})">${cara('M0 6V-52', '#fff', 7)}${tvar('M3 -56L44 -42L3 -27Z', '#e8402a', '#fff', 3)}</g>
      ${cara(`M${oblouk(uhel - 60 * smer, R * 0.56)}A${f1(R * 0.56)} ${f1(R * 0.56)} 0 0 ${smer > 0 ? 0 : 1} ${oblouk(uhel + 60 * smer, R * 0.56)}`, '#fff', 6)}${hrot(R * 0.56 * Math.cos((uhel + 68 * smer) * rad), -R * 0.56 * Math.sin((uhel + 68 * smer) * rad), -(uhel + 68 * smer) - 90 * smer, '#fff', 1.2)}</g>`);
}
