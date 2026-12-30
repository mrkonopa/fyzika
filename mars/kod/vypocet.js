// Čísla a vzorce hodiny o Marsu. Zdroje jsou v zdroje.md, přepočítává je tests/mars.cjs.
import { vzdalenost, letSignalu } from '../../spolecne/kod/drahy.js';

export const NB = '\u00a0';
export const cislo = (x, mist = 0) => { const [c, d] = Math.abs(x).toFixed(mist).split('.'); return (x < 0 ? '−' : '') + c.replace(/\B(?=(\d{3})+(?!\d))/g, NB) + (d ? `,${d}` : ''); };

// ---------- tíhová síla a výskok ----------
export const G = { zeme: 10, mars: 3.7 }; // N/kg, jako v pracovním listu
export const tiha = (m, kde) => m * G[kde];
export const VYSKOK = 40; // cm na Zemi
const PRESNE = { zeme: 9.81, mars: 3.72 };
// stejný odraz (stejná rychlost) vynese tělo tím výš, čím je tíha menší: h = v² : (2 · g)
export const vyskok = (kde) => (VYSKOK * PRESNE.zeme) / PRESNE[kde];
export const dobaLetu = (kde) => 2 * Math.sqrt((2 * vyskok(kde)) / 100 / PRESNE[kde]); // sekundy
export const vyskaV = (kde, t) => { const v = Math.sqrt(2 * PRESNE.zeme * (VYSKOK / 100)); return Math.max(0, v * t - (PRESNE[kde] * t * t) / 2) * 100; }; // cm

// ---------- vrstvy, poloměry v km ----------
export const POLOMER = 3390;
export const VRSTVY = [
  { id: 'kura', nazev: 'kůra', r: 3390, r0: 3340, barva: 0xb5623a, jiste: true },
  { id: 'plast', nazev: 'plášť', r: 3340, r0: 1825, barva: 0xd98a3d, jiste: true },
  { id: 'tavenina', nazev: 'roztavený kámen', r: 1825, r0: 1675, barva: 0xd8452a, jiste: false },
  { id: 'jadro', nazev: 'tekuté jádro', r: 1675, r0: 613, barva: 0xf0b429, jiste: true },
  { id: 'vnitrni', nazev: 'pevný střed', r: 613, r0: 0, barva: 0x8d99a6, jiste: false },
];

// ---------- ozvěna otřesu ----------
export const UHEL = 27.5; // o kolik stupňů je ohnisko otřesu dál než seismometr
export const RYCHLOST = 4.5; // km/s, příčná vlna v plášti; zjednodušeno, ve skutečnosti se s hloubkou mění
const pul = (UHEL / 2) * (Math.PI / 180);
export const primaDraha = () => 2 * POLOMER * Math.sin(pul);
export const odrazDraha = (rj) => 2 * Math.sqrt(POLOMER ** 2 + rj ** 2 - 2 * POLOMER * rj * Math.cos(pul));
export const JADRO = 1825; // odtud se vlny odrážejí
export const casPrima = primaDraha() / RYCHLOST, casOdraz = (rj) => odrazDraha(rj) / RYCHLOST; // sekundy
export const NAMERENO = casOdraz(JADRO);
export const sedi = (rj) => Math.abs(rj - JADRO) <= 50;

// ---------- signál ----------
export const DEN = 86400000, DNI = 780; // za 780 dní se Země a Mars dostanou do stejné polohy
export const signal = (cas) => { const d = vzdalenost('zeme', 'mars', cas); return { d, s: letSignalu(d) }; };
export function krajni(od, dni = DNI) { let a = null, b = null; for (let i = 0; i <= dni; i++) { const { d } = signal(od + i * DEN); if (!a || d < a.d) a = { d, i }; if (!b || d > b.d) b = { d, i }; } return { nejbliz: a.i, nejdal: b.i }; }
export const minuty = (s) => { const c = Math.round(s); return `${Math.floor(c / 60)}${NB}min ${String(c % 60).padStart(2, '0')}${NB}s`; };
export const datum = (cas) => { const d = new Date(cas); return `${d.getUTCDate()}.${NB}${['ledna', 'února', 'března', 'dubna', 'května', 'června', 'července', 'srpna', 'září', 'října', 'listopadu', 'prosince'][d.getUTCMonth()]} ${d.getUTCFullYear()}`; };

// ---------- otáčení a měsíce ----------
export const DNY = { zeme: 24, mars: 24 + 40 / 60 }; // délka dne v hodinách
export const MESICE = { phobos: { osy: [25.9, 22.6, 18.32], draha: 9376, obeh: 7.65 }, deimos: { osy: [16.08, 11.78, 10.22], draha: 23458, obeh: 30.3 } }; // km, km od středu Marsu, hodiny

// ---------- Olympus Mons: výřez mapy ----------
export const HORA = { stupnu: 14, sirka: 18.65, delka: -133.8, km: (14 * Math.PI * 3396.19) / 180, vrchol: 21.2, everest: 8.8 };
