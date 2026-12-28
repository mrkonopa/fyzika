// Čidla, usměrňovač, tranzistor a čipy. Všechna čísla na obrazovkách se počítají tady, zdroje jsou v zdroje.md.
export const NB = '\u00a0';
export const cislo = (x, mist = 1) => { const [c, d] = Math.abs(x).toFixed(mist).split('.'), z = (d || '').replace(/0+$/, ''); return `${x < 0 && +Math.abs(x).toFixed(mist) ? '−' : ''}${c.replace(/\B(?=(\d{3})+(?!\d))/g, NB)}${z ? `,${z}` : ''}`; };

// ---------- termistor a fotorezistor: odpor jedné běžné součástky v kΩ ----------
export const TERMISTOR = { r25: 10, b: 3950 }; // odpor při 25 °C v kΩ, konstanta B v kelvinech
export const odporTeplo = (c) => TERMISTOR.r25 * Math.exp(TERMISTOR.b * (1 / (c + 273.15) - 1 / 298.15));
export const FOTO = { r10: 10, gama: 0.6, tma: 1000 }; // odpor při 10 lx v kΩ, sklon, odpor ve tmě v kΩ
export const SVETLO = [0, 1, 3, 10, 30, 100]; // lx
export const odporSvetlo = (lx) => (lx ? FOTO.r10 * (lx / 10) ** -FOTO.gama : FOTO.tma);
// kolik dvojic elektron a díra se nakreslí, jen pro představu: čím menší odpor, tím víc
export const dvojic = (kohm, od, krok) => Math.max(0, Math.round(krok * Math.log2(od / kohm)));

// ---------- usměrňovač: t v periodách, proud v dílech nejvyšší hodnoty, úbytek napětí na diodách je zanedbaný ----------
export const DIODY = ['bez', 'jedna', 'ctyri'];
export const zasuvka = (t) => Math.sin(2 * Math.PI * t);
export const zarovkou = (t, druh) => { const u = zasuvka(t); return druh === 'bez' ? u : druh === 'jedna' ? Math.max(0, u) : Math.abs(u); };
// posun nábojů od začátku (součet proudu za čas), podle něj se posouvají šipky
export const posunuti = (t, druh) => { const pul = Math.floor(2 * t), f = 2 * t - pul, kus = (1 - Math.cos(Math.PI * f)) / 2; return druh === 'bez' ? (pul % 2 ? 1 - kus : kus) : druh === 'jedna' ? Math.ceil(pul / 2) + (pul % 2 ? 0 : kus) : pul + kus; };

// ---------- tranzistor: proud kolektorem je násobek proudu báze, dokud víc nedovolí žárovka ----------
export const TRANZISTOR = { beta: 100, max: 100, krok: 0.1, nejvic: 1.5 }; // zesílení, mA
export const kolektor = (ib) => Math.min(TRANZISTOR.beta * ib, TRANZISTOR.max);

// ---------- elektronky a čipy ----------
export const ELEKTRONEK = 18000, TRANZISTORU = 19e9;
export const kolikrat = TRANZISTORU / ELEKTRONEK;
