// Hvězdárny a planetária: vzorce společné pro 3D model, kresby i test. Směry: x východ, y nahoru, z jih.
import { HVEZDY } from '../../spolecne/kod/hvezdy.js';

const rad = Math.PI / 180, meze = (x, a, b) => Math.max(a, Math.min(b, x));

// ---------- obloha nad obzorem ----------
export const TADY = 50, HODINA = 15; // zeměpisná šířka Česka ve stupních; o kolik stupňů se za hodinu otočí obloha
// matice 3 × 3 po řádcích: ze směru ke hvězdě (rektascenze, deklinace) na směr nad obzorem; sirka a cas ve stupních
export const kObzoru = (sirka, cas) => { const f = sirka * rad, l = cas * rad, sf = Math.sin(f), cf = Math.cos(f), sl = Math.sin(l), cl = Math.cos(l); return [-sl, cl, 0, cf * cl, cf * sl, sf, sf * cl, sf * sl, -cf]; };
export const smerHvezdy = (ra, de) => { const a = ra * rad, d = de * rad; return [Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)]; };
export const otoc = (m, [x, y, z]) => [0, 3, 6].map((i) => m[i] * x + m[i + 1] * y + m[i + 2] * z);
export const vyskaAzimut = ([x, y, z]) => ({ vyska: Math.asin(meze(y, -1, 1)) / rad, azimut: (Math.atan2(x, -z) / rad + 360) % 360 }); // azimut od severu přes východ
export const naSmer = (azimut, vyska) => { const a = azimut * rad, h = vyska * rad; return [Math.sin(a) * Math.cos(h), Math.sin(h), -Math.cos(a) * Math.cos(h)]; };

// ---------- hvězdárna: hvězda, dalekohled a štěrbina ----------
export const HVEZDA = { de: 20 }, STERBINA = 0.17, TUBUS = 0.075, KOPULE = { od: -5, po: 5 }; // hvězda, která vrcholí o půlnoci 60° nad jihem; polovina šířky štěrbiny a poloměr tubusu v poloměrech kopule
export const kdeHvezda = (hodin) => vyskaAzimut(otoc(kObzoru(TADY, hodin * HODINA), smerHvezdy(0, HVEZDA.de)));
export const vidiVen = (hodin, kopule) => { const h = kdeHvezda(hodin), d = naSmer(h.azimut - kopule, h.vyska); return Math.abs(d[0]) < STERBINA && -d[2] > -STERBINA; }; // střed paprsku projde štěrbinou
export const cas = (hodin) => { const m = Math.round((((hodin % 24) + 24) % 24) * 60) % 1440; return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
export const strana = (azimut) => ['sever', 'severovýchod', 'východ', 'jihovýchod', 'jih', 'jihozápad', 'západ', 'severozápad'][Math.round(azimut / 45) % 8];

// ---------- chod paprsků (délky jen pro kresbu, zákon odrazu a lomu tenkou čočkou platí přesně) ----------
export const cocka = (f, y) => ({ smernice: -y / f }); // rovnoběžný paprsek ve výšce y za čočkou míří do ohniska
export const parabola = (f, y) => (y * y) / (4 * f); // o kolik je okraj zrcadla blíž k ohnisku než střed
export const odraz = ([dx, dy], [nx, ny]) => { const k = 2 * (dx * nx + dy * ny); return [dx - k * nx, dy - k * ny]; };

// ---------- kolik světla ----------
export const DETSKY = 0.05, PRUMERY = [0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10]; // metry
export const kratVic = (d) => (d / DETSKY) ** 2;

// ---------- zrcadla ----------
export const ZRCADLA = { ondrejov: { d: 2 }, vlt: { d: 8.2 }, keck: { d: 10, dilku: 36, hrana: 0.9 }, elt: { d: 39, dilku: 798, hrana: 0.725 } }; // hrana = strana šestiúhelníku v metrech
// středy šestiúhelníků, z nichž je zrcadlo složené: od středu ven, uprostřed zůstává díra
export function dilky({ dilku, hrana }, vynech) {
  const s = hrana * Math.sqrt(3) + 0.012, b = [], N = 24; for (let q = -N; q <= N; q++) for (let r = -N; r <= N; r++) b.push([s * (q + r / 2), (s * r * Math.sqrt(3)) / 2]);
  return b.map(([x, y]) => [x, y, Math.hypot(x, y)]).sort((a, c) => a[2] - c[2]).slice(vynech, vynech + dilku);
}

// ---------- vzduch nad horou ----------
export const zbyvaVzduchu = (vyska) => (1 - (0.0065 * vyska) / 288.15) ** 5.255; // podíl vzduchu nad místem ve výšce v metrech, standardní atmosféra
export const MISTA = [['Ondřejov', 500], ['Kleť', 1070], ['Paranal', 2635], ['Mauna Kea', 4200]];

// ---------- neklidný vzduch: kam dopadnou paprsky jedné hvězdy ----------
export const PAPRSKU = 26;
export const chveni = (i, t, sila, oprava) => { const a = i * 2.39996, r = Math.sqrt((i + 0.5) / PAPRSKU), z = sila * (oprava ? 0.12 : 1), k = 0.55 * Math.sin(1.7 * t + 3 * a) + 0.45 * Math.sin(2.9 * t + 7 * r + a), c = 0.55 * Math.cos(1.3 * t + 5 * a + 1) + 0.45 * Math.sin(2.3 * t + 9 * r + 2 * a); return [z * k, z * c]; };

// ---------- hvězdy na obloze podle toho, jak je kolem světla ----------
export const OBLOHY = [{ id: 'jizerka', mez: 5.72, asi: 1900 }, { id: 'mesto', mez: 3.75, asi: 200 }, { id: 'velkomesto', mez: 1.85, asi: 20 }], VECER = 80; // nejslabší viditelná hvězda; hvězdný čas ve stupních = zimní večer, Orion na jihu
export const nadObzorem = (mez, sirka = TADY, hodiny = VECER) => { const m = kObzoru(sirka, hodiny), o = []; for (const h of HVEZDY) { if (h.m > mez) break; const d = otoc(m, smerHvezdy(h.ra, h.de)); if (d[1] > 0) o.push({ ...vyskaAzimut(d), m: h.m, d }); } return o; };
export const POLARKA = HVEZDY.filter((h) => h.de > 89)[0];
