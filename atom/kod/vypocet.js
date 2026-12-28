// Půlení zlata, rozptyl částic alfa, skládání atomu a izotopy. Všechna čísla na obrazovkách se počítají tady, zdroje jsou v zdroje.md.
export const NB = '\u00a0';
export const cislo = (x, mist = 1) => { const [c, d] = Math.abs(x).toFixed(mist).split('.'), z = (d || '').replace(/0+$/, ''); return `${x < 0 && +Math.abs(x).toFixed(mist) ? '−' : ''}${c.replace(/\B(?=(\d{3})+(?!\d))/g, NB)}${z ? `,${z}` : ''}`; };
const platne = (x, n = 2) => +x.toPrecision(n), mist = (x) => (x >= 10 ? 0 : x >= 1 ? 1 : 2);

// ---------- délky v metrech ----------
export function delkaText(l) {
  const x = platne(l), [q, j] = x >= 1000 ? [1e3, 'km'] : x >= 1 ? [1, 'm'] : x >= 0.01 ? [1e-2, 'cm'] : x >= 1e-4 ? [1e-3, 'mm'] : x >= 1e-6 ? [1e-6, 'µm'] : [1e-9, 'nm'], y = platne(x / q);
  return `${cislo(y, mist(y))}${NB}${j}`;
}

// ---------- 1 půlení zlatého drátku ----------
export const DRATEK = 0.01, ZLATO = 0.288e-9, PULENI = 25; // délka drátku, vzdálenost sousedních atomů zlata, po kolika půleních zbyde jeden atom
export const kousek = (n) => DRATEK / 2 ** n, atomu = (n) => kousek(n) / ZLATO;
const JAKO = [[7e-3, 'šířka malíčku'], [3e-3, 'zrnko hrachu'], [2e-3, 'hlavička špendlíku'], [9e-4, 'zrnko máku'], [2e-4, 'zrnko písku'], [3e-5, 'tloušťka vlasu'], [8e-6, 'buňka v těle'], [3e-7, 'bakterie'], [2.5e-8, 'virus'], [4e-9, 'velká molekula'], [1.7e-9, 'šířka vlákna DNA'], [4e-10, 'pár atomů vedle sebe'], [0, 'jeden atom zlata']];
export const prirovnani = (l) => JAKO.find(([od]) => l >= od)[1];

// ---------- 3 pokus se zlatou fólií ----------
// směry, do kterých částice po průletu fólií letí (stupně); odražených je tu mnohem víc než v pokusu
export const SMERY = [1, -2, 0, 2, -1, 24, 1, -1, 2, 0, 141, -2, 1, 0, -38, 2, -1, 1, 0, -2, 57, 1, 0, -1, -128, 2, 0, -2, 1, 13, -1, 0, 2, 1, -19, 0, -1, 1, 152, -2, 1, 2, 0, -27, -1, 1, 0, 2, 41, -2];
export const jak = (u) => (Math.abs(u) < 5 ? 'rovne' : Math.abs(u) < 90 ? 'odchylka' : 'zpet');

// ---------- 4 rozptyl částice alfa na jádru zlata, délky ve fm ----------
export const E2 = 1.44, ENERGIE = 7.7, ZL = 79; // e²/(4πε₀) v MeV·fm, energie částice alfa z pokusu v MeV, protonové číslo zlata
export const NEJBLIZ = (2 * ZL * E2) / ENERGIE; // kam nejblíž se dostane při přímém zásahu
export const ATOM_ZLATA = 288000, JADRO_ZLATA = 2 * 1.2 * Math.cbrt(197); // průměry
export const uhel = (b) => (2 * Math.atan(NEJBLIZ / (2 * b)) * 180) / Math.PI; // o kolik stupňů se odchýlí, když míří o b vedle
// místa na dráze po stejných časech; částice letí zleva doprava ve výšce b nad středem jádra
export function draha(b, okno, bodu = 240) {
  const k = Math.max(b, 0.02), konec = 2 * Math.atan((2 * k) / NEJBLIZ), r = (f) => 1 / ((NEJBLIZ / (2 * k * k)) * (Math.cos(f) - 1) + Math.sin(f) / k);
  let a = 0, z = konec / 2; for (let i = 0; i < 80; i++) { const s = (a + z) / 2; if (r(s) > okno) a = s; else z = s; } // úhel, kde částice vletí do okna
  const N = 6000, f = Array.from({ length: N + 1 }, (_, i) => z + ((konec - 2 * z) * i) / N), cas = [0]; for (let i = 1; i <= N; i++) cas.push(cas[i - 1] + ((r((f[i] + f[i - 1]) / 2) ** 2) * (f[i] - f[i - 1])) / k);
  const body = []; for (let i = 0, j = 0; i <= bodu; i++) { const t = (cas[N] * i) / bodu; while (j < N - 1 && cas[j + 1] < t) j++; const q = Math.min(1, Math.max(0, (t - cas[j]) / (cas[j + 1] - cas[j]))), u = f[j] + (f[j + 1] - f[j]) * q; body.push([-r(u) * Math.cos(u), r(u) * Math.sin(u)]); }
  return body;
}

// ---------- 5 velikosti ----------
export const ATOM = 1e-10, JADRO = 1e-15, POMER = Math.round(ATOM / JADRO); // řádové velikosti v metrech
export const PRIROVNANI = { mak: ['zrnko máku', 0.001], hrasek: ['hrášek', 0.005], mic: ['tenisový míček', 0.067] };
export const zvetsenyAtom = (d) => d * POMER; // jak velký by byl atom, kdyby mělo jádro průměr d

// ---------- 7 skládání atomu ----------
export const PRVKY = [null, ['H', 'vodík', 'vodíku'], ['He', 'helium', 'helia'], ['Li', 'lithium', 'lithia'], ['Be', 'beryllium', 'beryllia'], ['B', 'bor', 'boru'], ['C', 'uhlík', 'uhlíku'], ['N', 'dusík', 'dusíku'], ['O', 'kyslík', 'kyslíku'], ['F', 'fluor', 'fluoru'], ['Ne', 'neon', 'neonu']];
export const NEJVIC = { p: 10, n: 12, e: 10 };
const STABILNI = [[], [0, 1], [1, 2], [3, 4], [5], [5, 6], [6, 7], [7, 8], [8, 9, 10], [10], [10, 11, 12]]; // počty neutronů, se kterými je jádro stabilní
export const stabilni = (p, n) => STABILNI[p].includes(n);
export const vrstvy = (e) => [Math.min(2, e), Math.max(0, e - 2)]; // do první vrstvy se vejdou 2 elektrony, do druhé 8
export function rozbor({ p, n, e }) {
  const naboj = p - e;
  return { naboj, prvek: PRVKY[p], nukleonu: p + n, stabilni: p > 0 && stabilni(p, n), druh: !p ? 'zatím to není atom' : naboj === 0 ? 'atom, navenek neutrální' : naboj > 0 ? 'kladný iont' : 'záporný iont' };
}
export const UKOLY = [
  ['Postav atom helia 4.', (s) => s.p === 2 && s.n === 2 && s.e === 2],
  ['Postav atom uhlíku 12.', (s) => s.p === 6 && s.n === 6 && s.e === 6],
  ['Změň uhlík 12 na jeho izotop uhlík 13.', (s) => s.p === 6 && s.n === 7 && s.e === 6],
  ['Postav kladný iont lithia.', (s) => s.p === 3 && s.e < 3 && stabilni(s.p, s.n)],
  ['Postav částici alfa.', (s) => s.p === 2 && s.n === 2 && s.e === 0],
];
// poloha N kuliček o průměru 1 namačkaných do koule; malé jádro je zepředu (z osy z) rozvolněné, aby každá kulička byla vidět a šly spočítat
const pamet = new Map();
export function shluk(N) {
  if (pamet.has(N)) return pamet.get(N);
  const zlaty = Math.PI * (3 - Math.sqrt(5)), vedle = N > 24 ? 0 : N > 14 ? 0.72 : 0.87, b = Array.from({ length: N }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y * y), r = 0.62 * Math.cbrt(i + 0.6); return N === 1 ? [0, 0, 0] : [r * q * Math.cos(i * zlaty), r * y, r * q * Math.sin(i * zlaty)]; });
  for (let k = 0; k < (vedle ? 600 : 220); k++) {
    const stah = vedle && k > 400 ? 0.997 : 0.985; for (const p of b) { p[0] *= stah; p[1] *= stah; p[2] *= stah; }
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const p = b[i], q = b[j]; let x = q[0] - p[0], y = q[1] - p[1], d = x * x + y * y; if (d > 1) continue;
      if (d < vedle * vedle) { d = Math.sqrt(d) || 1e-3; const o = (vedle - d) / (2 * d); p[0] -= x * o; p[1] -= y * o; q[0] += x * o; q[1] += y * o; x = q[0] - p[0]; y = q[1] - p[1]; }
      const z = q[2] - p[2]; d = x * x + y * y + z * z; if (d < 1) { d = Math.sqrt(d) || 1e-3; const o = (1 - d) / (2 * d); p[0] -= x * o; p[1] -= y * o; p[2] -= z * o; q[0] += x * o; q[1] += y * o; q[2] += z * o; }
    }
  }
  const s = [0, 1, 2].map((m) => b.reduce((a, p) => a + p[m], 0) / N); for (const p of b) for (let m = 0; m < 3; m++) p[m] -= s[m];
  pamet.set(N, b); return b;
}
export const sirka = (N) => Math.max(...shluk(N).map(([x, y]) => Math.hypot(x, y))) + 0.5; // poloměr shluku zepředu
// které kuličky jsou protony: v malém jádře každý další co nejdál od předchozích, ve velkém náhodně, ale vždycky stejně
const slozeni = new Map();
export function protony(p, n) {
  const N = p + n, klic = `${p} ${n}`; if (slozeni.has(klic)) return slozeni.get(klic);
  const b = shluk(Math.max(1, N)), je = Array(N).fill(false), dal = Array(N).fill(9), nahoda = (i) => { const x = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); }; let k = N - 1;
  if (N > 24) for (const i of je.map((_, i) => i).sort((c, d) => nahoda(c) - nahoda(d)).slice(0, p)) je[i] = true;
  else for (let i = 0; i < p; i++) { je[k] = true; for (let j = 0; j < N; j++) dal[j] = je[j] ? -1 : Math.min(dal[j], Math.hypot(...b[j].map((x, m) => x - b[k][m]))); k = dal.indexOf(Math.max(...dal)); }
  slozeni.set(klic, je); return je;
}

// ---------- 8 síly: vzdálenost středů dvou protonů v šířkách protonu ----------
export const PROTON = 1.7, DOSAH = 2; // průměr protonu a dosah jaderné síly ve fm
export const odpor = (x) => 1 / (x * x); // elektrická síla proti té, která působí při dotyku
export const drzi = (x) => x * PROTON < DOSAH;

// ---------- 9 a 10 zápis a izotopy: [značka, název, protonů, nukleonů] ----------
export const ATOMY = { he: ['He', 'helium', 2, 4], li: ['Li', 'lithium', 3, 7], c: ['C', 'uhlík', 6, 12], fe: ['Fe', 'železo', 26, 56], au: ['Au', 'zlato', 79, 197], u: ['U', 'uran', 92, 238] };
export const IZOTOPY = {
  vodik: { znacka: 'H', p: 1, jmeno: 'vodík', druhy: [[1, 'vodík 1 (protium)', true], [2, 'vodík 2 (deuterium)', true], [3, 'vodík 3 (tritium)', false]] },
  uhlik: { znacka: 'C', p: 6, jmeno: 'uhlík', druhy: [[12, 'uhlík 12', true], [13, 'uhlík 13', true], [14, 'uhlík 14', false]] },
  uran: { znacka: 'U', p: 92, jmeno: 'uran', druhy: [[234, 'uran 234', false], [235, 'uran 235', false], [238, 'uran 238', false]] },
};
export const castic = (n, [jeden, dva, pet]) => `${n}${NB}${n === 1 ? jeden : n > 1 && n < 5 ? dva : pet}`;
export const PROTONU = ['proton', 'protony', 'protonů'], NEUTRONU = ['neutron', 'neutrony', 'neutronů'], ELEKTRONU = ['elektron', 'elektrony', 'elektronů'];
