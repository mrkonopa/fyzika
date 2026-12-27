// Plošné kresby: jeřáb na vrakovišti, zvonek, trvalý magnet a elektromagnet, obrázky k využití.
import { civka as cihla } from '../../pole-civky/kod/schema.js';
import { CEP, KOTVA_Y, KLADIVKO_Y, KLADIVKO_R, PERKO, zRamene, konecPerka, HROT, ZVON, ZVON_R, OSA, CIVKA, JADRO, DRZAK, DOLE, TLACITKO, BATERIE } from './rozmery.js';
const ink = 'var(--inkoust)', med = 'var(--med)', ocel = '#7f8c99';
const hrot = (x, y, uhel, barva = 'var(--proud)', v = 1) => `<path class="hrot" d="M${-13 * v} ${-11 * v}L${13 * v} 0L${-13 * v} ${11 * v}Z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${uhel})" fill="${barva}"/>`;
const text = (x, y, t, { b = ink, a = 'middle', c = '' } = {}) => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${b}"${c ? ` class="${c}"` : ''}>${t}</text>`;

// cívka s ocelovým jádrem a zdrojem (kreslí se stejně jako v hodině 1)
export const elektromagnet = (co) => cihla({ jadro: true, popis: 'Cívka s ocelovým jádrem připojená ke zdroji', ...co });

// ---------- jeřáb s elektromagnetem ----------
const auto = `<path d="M-150 40V8Q-150 -8 -132 -10L-92 -15L-52 -62Q-46 -70 -34 -70H44Q56 -70 62 -62L92 -16L136 -8Q150 -5 150 10V40Z" fill="#b9562c"/><path d="M-72 -17L-42 -52H-6V-17ZM8 -17V-52H42L66 -17Z" fill="#dfe9f3"/><path d="M-150 22H150" stroke="#8d3f1d" stroke-width="5"/>${[-88, 90].map((x) => `<circle cx="${x}" cy="42" r="30" fill="#2b3a4b"/><circle cx="${x}" cy="42" r="13" fill="#c9ced3"/>`).join('')}`;
export const OTAZKA = `<svg class="schema" viewBox="0 0 1240 500" role="img" aria-label="Jeřáb drží na laně auto přitažené ke kulatému magnetu">
  <path d="M0 470H1240" stroke="${ink}" stroke-width="6"/>
  <g stroke="#c98a2b" stroke-width="16" stroke-linecap="round" fill="none"><path d="M250 330L640 40"/><path d="M190 250L640 40" stroke-width="6"/></g><rect x="120" y="230" width="190" height="130" rx="10" fill="#c98a2b"/><rect x="232" y="250" width="60" height="56" fill="#dfe9f3"/><rect x="100" y="372" width="240" height="26" fill="#2b3a4b"/><rect x="82" y="398" width="276" height="72" rx="36" fill="#2b3a4b"/>${[120, 186, 254, 320].map((x) => `<circle cx="${x}" cy="434" r="21" fill="#8b97a3"/>`).join('')}
  <path d="M640 40V150" stroke="${ink}" stroke-width="7"/><circle cx="640" cy="40" r="17" fill="${ink}"/><path d="M640 128L572 176M640 128L708 176" stroke="${ink}" stroke-width="6"/><rect x="540" y="172" width="200" height="44" rx="8" fill="#5a6876"/><rect x="600" y="158" width="80" height="16" fill="${med}"/>
  <g class="auto"><g transform="translate(640 288)">${auto}</g></g>
  <g data-krok="1">${text(780, 204, 'elektromagnet', { a: 'start' })}<path d="M770 195H744" stroke="${ink}" stroke-width="4"/></g>
  <g data-krok="1" transform="translate(1010 330)"><rect x="-64" y="-56" width="250" height="112" rx="10" fill="#fff" stroke="${ink}" stroke-width="5"/>${text(61, -14, 'proud')}<g class="zap">${text(61, 32, 'zapnutý', { b: 'var(--proud)' })}</g><g class="vyp">${text(61, 32, 'vypnutý')}</g></g>
</svg>`;

// ---------- zvonek ----------
const K = 118, sx = (x) => 390 + x * K, sy = (y) => 322 - y * K, p2 = ([x, y]) => `${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`;
const NAZVY = { zvon: 'zvon', kladivko: 'kladívko', kotva: 'kotva', prerusovac: 'přerušovač', elektromagnet: 'elektromagnet', zdroj: 'zdroj', tlacitko: 'tlačítko' };
// kde je u kterého dílu číslo a kde jméno: [místo na dílu, místo popisku, zarovnání]
const POPISKY = { kladivko: [[-1.03, 1.52], [-1.4, 1.95], 'end'], zvon: [[1.2, 1.9], [1.75, 2.25], 'start'], prerusovac: [[-1.72, 0.76], [-1.92, 1.02], 'middle'], kotva: [[-0.86, -0.32], [-1.3, -0.42], 'end'], elektromagnet: [[1.3, 0.33], [2.36, 0.5], 'middle'], zdroj: [[-1.15, -2.2], [-1.15, -2.62], 'middle'], tlacitko: [[1.5, -1.8], [1.5, -1.42], 'middle'] };
export function zvonek({ x = 0, stisk = false, tece = false, smer = 1, most = false, jadro = 'mekka', mosaz = false, popisky = false } = {}) {
  const L = CIVKA.stred - CIVKA.delka / 2, P = CIVKA.stred + CIVKA.delka / 2, n = 9, d = CIVKA.delka / n, plus = smer > 0 ? 0 : 1, [b0, b1] = BATERIE, stred = (b0 + b1) / 2, kon = konecPerka(x), kl = zRamene([0, KLADIVKO_Y], x), sipka = (a, b, uhel) => (tece ? hrot(sx(a), sy(b), smer > 0 ? uhel : uhel + 180, 'var(--proud)', 1.1) : '');
  const zavity = (y1, y2, o) => Array.from({ length: n }, (_, i) => `M${p2([L + (i + o) * d, y1])}L${p2([L + (i + o + 0.5) * d, y2])}`).join(''), kontakt = kon === HROT;
  const jmeno = ([klic, [m, t, a]]) => { const [mx, my] = [sx(m[0]), sy(m[1])], [tx, ty] = [sx(t[0]), sy(t[1])]; return `<path d="M${mx} ${my}L${a === 'end' ? tx + 6 : a === 'start' ? tx - 6 : tx} ${a === 'middle' ? (ty > my ? ty - 24 : ty + 8) : ty - 8}" stroke="${ink}" stroke-width="3"/><circle cx="${mx}" cy="${my}" r="6" fill="${ink}"/>${text(tx, ty, popisky === '?' ? '?' : NAZVY[klic], { a, c: 'popis' })}`; };
  return `<svg class="schema zvonek" viewBox="${popisky ? 64 : 84} ${popisky ? 22 : 26} ${popisky ? 740 : 604} ${popisky ? 624 : 574}" role="img" aria-label="Schéma elektrického zvonku s přerušovačem">
    <g fill="none" stroke="${med}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><path d="M${p2([b0, DOLE])}H${sx(-2.4)}V${sy(HROT[1])}H${sx(DRZAK)}"/><path d="M${p2(CEP)}H${sx(L)}V${sy(OSA - CIVKA.R)}"/><path d="M${p2([P, OSA - CIVKA.R])}V${sy(-0.95)}H${sx(2.4)}V${sy(DOLE)}H${sx(TLACITKO[1])}"/><path d="M${p2([TLACITKO[0], DOLE])}H${sx(b1)}"/><path d="${zavity(OSA - CIVKA.R, OSA + CIVKA.R, 0)}" opacity=".4"/></g>
    ${most ? `<path class="most" d="M${p2([DRZAK, HROT[1]])}V${sy(CEP[1])}H${sx(CEP[0])}" fill="none" stroke="var(--prim)" stroke-width="8" stroke-linejoin="round"/>` : ''}
    <rect x="${sx(JADRO[0])}" y="${sy(OSA + 0.19)}" width="${(JADRO[1] - JADRO[0]) * K}" height="${0.38 * K}" fill="${jadro === 'tvrda' ? '#4d5862' : ocel}"/>
    <path d="${zavity(OSA + CIVKA.R, OSA - CIVKA.R, 0.5)}" fill="none" stroke="${med}" stroke-width="8" stroke-linecap="round"/>
    <circle cx="${sx(ZVON[0])}" cy="${sy(ZVON[1])}" r="${ZVON_R * K}" fill="#b4c4d4" stroke="${ink}" stroke-width="5"/><circle cx="${sx(ZVON[0])}" cy="${sy(ZVON[1])}" r="9" fill="${ink}"/>
    <path d="M${p2(CEP)}L${p2(kl)}" stroke="${ink}" stroke-width="8"/><path d="M${p2(zRamene([0, KOTVA_Y - 0.4], x))}L${p2(zRamene([0, KOTVA_Y + 0.4], x))}" stroke="${mosaz ? '#d9a83a' : ocel}" stroke-width="21"/><circle cx="${sx(kl[0])}" cy="${sy(kl[1])}" r="${KLADIVKO_R * K}" fill="${ink}"/><circle cx="${sx(CEP[0])}" cy="${sy(CEP[1])}" r="12" fill="${ink}"/>
    <path class="perko" d="M${p2(zRamene(PERKO[0], x))}L${p2(kon)}" stroke="#a87a1c" stroke-width="7" stroke-linecap="round"/>
    <path d="M${sx(HROT[0] - 1.02)} ${sy(HROT[1])}H${sx(HROT[0] - 0.12)}" stroke="#a87a1c" stroke-width="15"/><path d="M${sx(HROT[0] - 0.13)} ${sy(HROT[1]) - 8}L${p2(HROT)}V${sy(HROT[1])}L${sx(HROT[0] - 0.13)} ${sy(HROT[1]) + 8}Z" fill="#a87a1c"/><rect x="${sx(DRZAK) - 14}" y="${sy(HROT[1]) - 24}" width="28" height="48" fill="${ink}"/>
    <rect x="${sx(b0)}" y="${sy(DOLE) - 32}" width="${(b1 - b0) * K}" height="64" rx="7" fill="#33475f"/><rect x="${plus ? sx(stred + 0.45) : sx(b0)}" y="${sy(DOLE) - 32}" width="${(b1 - stred - 0.45) * K}" height="64" rx="7" fill="#c98a2b"/>${[b0 + 0.28, b1 - 0.28].map((q, i) => `<text x="${sx(q)}" y="${sy(DOLE) + 13}" text-anchor="middle" style="fill:#fff;font-size:38px">${i === plus ? '+' : '−'}</text>`).join('')}
    <circle cx="${sx(TLACITKO[0])}" cy="${sy(DOLE)}" r="9" fill="${ink}"/><circle cx="${sx(TLACITKO[1])}" cy="${sy(DOLE)}" r="9" fill="${ink}"/><path class="paka2" d="M${p2([TLACITKO[1], DOLE])}L${p2(stisk ? [TLACITKO[0], DOLE] : [TLACITKO[0] + 0.04, DOLE + 0.28])}" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>
    ${sipka(-2.4, -0.7, -90)}${sipka(2.4, -1.45, 90)}${sipka(0.62, DOLE, 180)}${sipka(-0.42, CEP[1], 0)}${most ? sipka(DRZAK, -0.35, 90) : ''}${tece && kontakt && !most ? sipka(...zRamene([0, 0.33], x), 90) : ''}
    ${popisky ? Object.entries(POPISKY).map(jmeno).join('') : ''}</svg>`;
}

// ---------- trvalý magnet a elektromagnet se sponkami (hodina 2, rozdíly) ----------
const sponka = (x, y, u) => `<path d="M4 6V44A7 7 0 0 1 -10 44V-2A9 9 0 0 1 8 -2V50A11 11 0 0 1 -14 50V10" transform="translate(${x} ${y}) rotate(${u})" fill="none" stroke="#5f7284" stroke-width="4"/>`;
const hrst = (x, y) => [[-26, 14], [-9, 5], [9, -4], [26, -14]].map(([d, u]) => sponka(x + d, y, u)).join('');
export const trvaly = `<svg class="schema" viewBox="24 46 512 296" role="img" aria-label="Tyčový magnet se sponkami na obou koncích"><rect x="90" y="96" width="190" height="84" fill="var(--jih)"/><rect x="280" y="96" width="190" height="84" fill="var(--sever)"/>${text(185, 156, 'S', { b: '#fff', c: 'polus' })}${text(375, 156, 'N', { b: '#fff', c: 'polus' })}${hrst(126, 186)}${hrst(434, 186)}</svg>`;
export function vypinany({ tece, smer, jadro = 'mekka', drzi = tece }) {
  const N = smer > 0; if (jadro === 'vzduch') drzi = false;
  return `<svg class="schema" viewBox="24 46 512 296" role="img" aria-label="${jadro === 'vzduch' ? 'Cívka bez jádra' : 'Cívka s ocelovým jádrem'}, proud je ${tece ? 'zapnutý' : 'vypnutý'}, sponky ${drzi ? 'drží' : 'leží dole'}"><g fill="none" stroke="${med}" stroke-width="7" stroke-linejoin="round"><path d="M170 190V292H254M390 190V292H350M296 292H270"/></g>
    ${Array.from({ length: 8 }, (_, i) => `<path d="M${170 + i * 27.5} 190L${184 + i * 27.5} 62" stroke="${med}" stroke-width="6" opacity=".4"/>`).join('')}${jadro === 'vzduch' ? '' : `<rect x="90" y="96" width="380" height="60" fill="${jadro === 'tvrda' ? '#4d5862' : ocel}"/>`}${Array.from({ length: 8 }, (_, i) => `<path d="M${184 + i * 27.5} 62L${197.5 + i * 27.5} 190" stroke="${med}" stroke-width="9" stroke-linecap="round"/>`).join('')}
    <path d="M${N ? 256 : 272} 266V318" stroke="${ink}" stroke-width="6"/><path d="M${N ? 272 : 256} 277V307" stroke="${ink}" stroke-width="13"/>${text(N ? 236 : 292, 276, '+', { c: 'vznak' })}<circle cx="298" cy="292" r="7" fill="${ink}"/><circle cx="350" cy="292" r="7" fill="${ink}"/><path d="M298 292L${tece ? '350 292' : '342 262'}" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>
    ${tece ? hrot(170, 236, N ? -90 : 90) + hrot(390, 236, N ? 90 : -90) : ''}
    ${drzi ? `${text(60, 144, N ? 'S' : 'N', { b: `var(--${N ? 'jih' : 'sever'})`, c: 'polus' })}${text(500, 144, N ? 'N' : 'S', { b: `var(--${N ? 'sever' : 'jih'})`, c: 'polus' })}${hrst(112, 162)}${hrst(448, 162)}` : [[102, 280, 80], [154, 320, 100], [92, 306, 70], [466, 284, 95], [506, 304, 78], [462, 324, 100]].map(([x, y, u]) => sponka(x, y, u)).join('')}</svg>`;
}

// ---------- využití: šest malých obrázků ----------
const obr = (popis, vnitrek) => `<svg class="schema" viewBox="0 0 300 170" role="img" aria-label="${popis}">${vnitrek}</svg>`;
const mala = (x, y, n = 5, d = 13, h = 44) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * d} ${y}L${x + i * d + d * 0.55} ${y + h}" stroke="${med}" stroke-width="6" stroke-linecap="round"/>`).join('');
export const VYUZITI = {
  jerab: obr('Kulatý magnet jeřábu a pod ním kusy oceli', `<path d="M150 0V34M150 34L108 62M150 34L192 62" stroke="${ink}" stroke-width="5"/><rect x="84" y="62" width="132" height="32" rx="6" fill="#5a6876"/><path d="M96 98L140 96L132 122L104 118ZM146 97H202L196 112H150ZM118 124L176 116L188 134L126 142ZM196 114L214 100L210 130Z" fill="${ocel}" stroke="${ink}" stroke-width="3"/><path d="M60 166H240" stroke="${ink}" stroke-width="4"/>`),
  rele: obr('Relé: malá cívka přitahuje kotvu, ta spíná kontakty', `<rect x="30" y="66" width="92" height="22" fill="${ocel}"/>${mala(42, 55)}<path d="M136 150V58" stroke="${ink}" stroke-width="8"/><path d="M136 26V60" stroke="#a87a1c" stroke-width="7"/><path d="M136 30H164" stroke="#a87a1c" stroke-width="7"/><circle cx="168" cy="30" r="8" fill="#a87a1c"/><circle cx="188" cy="30" r="8" fill="#a87a1c"/><path d="M196 30H270V120M136 150H270" stroke="${med}" stroke-width="8" fill="none"/><circle cx="270" cy="120" r="24" fill="#fff" stroke="${ink}" stroke-width="5"/><text x="270" y="130" text-anchor="middle" style="font-size:28px">M</text><path d="M46 100V140M98 100V140" stroke="${med}" stroke-width="3"/>`),
  jistic: obr('Jistič s páčkou v poloze vypnuto', `<rect x="96" y="6" width="108" height="158" rx="8" fill="#eef3f8" stroke="${ink}" stroke-width="5"/><rect x="122" y="54" width="56" height="62" rx="4" fill="#fff" stroke="${ink}" stroke-width="4"/><rect x="132" y="86" width="36" height="24" fill="${ink}"/><circle cx="150" cy="26" r="9" fill="#a9b6c3"/><circle cx="150" cy="144" r="9" fill="#a9b6c3"/>`),
  zamek: obr('Elektromagnet na rámu dveří drží ocelovou destičku', `<path d="M70 168V12H230V168" fill="none" stroke="${ink}" stroke-width="10"/><rect x="82" y="44" width="136" height="124" fill="#d9b98c"/><circle cx="98" cy="112" r="7" fill="${ink}"/><rect x="118" y="18" width="92" height="16" fill="${med}"/><rect x="118" y="34" width="92" height="12" fill="${ocel}"/>`),
  mr: obr('Tunel magnetické rezonance s lehátkem', `<circle cx="150" cy="82" r="76" fill="#eef3f8" stroke="${ink}" stroke-width="5"/><circle cx="150" cy="82" r="55" fill="none" stroke="${med}" stroke-width="9"/><circle cx="150" cy="82" r="39" fill="#fff" stroke="${ink}" stroke-width="4"/><rect x="104" y="98" width="92" height="12" rx="4" fill="${ink}"/><path d="M122 96Q150 74 178 96Z" fill="#8fa3b8"/><path d="M150 112V166M116 166H184" stroke="${ink}" stroke-width="7"/>`),
  vlak: obr('Vlak se vznáší nad kolejí', `<path d="M20 98Q22 40 96 36H290V98Z" fill="#1d55b0"/><path d="M50 74Q62 52 100 50H116V74Z" fill="#dfe9f3"/>${[134, 176, 218, 260].map((x) => `<rect x="${x}" y="52" width="28" height="22" fill="#dfe9f3"/>`).join('')}${[60, 130, 200].map((x) => mala(x, 104, 4, 12, 16)).join('')}<rect x="10" y="138" width="280" height="16" fill="${ocel}"/>`),
};
