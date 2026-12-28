// Přeskok jiskry, lavina elektronů, zředěný plyn a vzdálenost bouřky. Všechna čísla na obrazovkách se počítají tady, zdroje jsou v zdroje.md.
export const NB = '\u00a0';
export const cislo = (x, mist = 1) => { const [c, d] = Math.abs(x).toFixed(mist).split('.'), z = (d || '').replace(/0+$/, ''); return `${x < 0 && +Math.abs(x).toFixed(mist) ? '−' : ''}${c.replace(/\B(?=(\d{3})+(?!\d))/g, NB)}${z ? `,${z}` : ''}`; };

// ---------- jiskra mezi dvěma deskami ve vzduchu ----------
export const PEVNOST = 3; // průrazná pevnost vzduchu, kV na 1 mm
export const zapalne = (mm) => PEVNOST * mm; // kV
export const preskoci = (kv, mm) => kv >= zapalne(mm);

// ---------- lavina: při každé srážce přibude elektron; t = kolik srážek má první elektron za sebou ----------
export const SRAZEK = 4;
export const elektronu = (t) => 2 ** Math.min(SRAZEK, Math.floor(t));

// ---------- zředěný vzduch v trubici: Paschenův zákon ----------
export const PASCHEN = { a: 112.5, b: 2737.5, gama: 0.01 }; // 1/(kPa·cm), V/(kPa·cm)
export const TRUBICE = { delka: 30, zdroj: 10000, tlaky: [100, 30, 10, 3, 1, 0.5, 0.2] }; // cm, V, kPa
export const napetiVyboje = (kpa, cm = TRUBICE.delka) => { const { a, b, gama } = PASCHEN, x = kpa * cm; return (b * x) / (Math.log(a * x) - Math.log(Math.log(1 + 1 / gama))); }; // V
export const zaokrouhli = (x) => { const r = 10 ** (Math.floor(Math.log10(x)) - 1); return Math.round(x / r) * r; }; // na dvě platné číslice
export const sviti = (kpa) => TRUBICE.zdroj >= napetiVyboje(kpa);

// ---------- bouřka: světlo vidíme hned, zvuk dorazí později ----------
export const ZVUK = 340, DALEKO = 30; // m/s, s
export const vzdalenost = (s) => (ZVUK * s) / 1000; // km
