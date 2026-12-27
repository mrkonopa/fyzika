// Obvod s tužkovou baterií a žárovkou. Všechna čísla na obrazovce i svit žárovky se počítají tady.
export const BATERIE = { napeti: 1.54, odpor: 0.15 }, ZAROVKA = 5, AMPERMETR = 0.03, VOLTMETR = 10e6; // volty a ohmy
const PLNY = 1.5 ** 2 / ZAROVKA; // výkon, při kterém žárovka svítí naplno

const pristroj = (co) => ({ A: AMPERMETR, V: VOLTMETR })[co];
// rada: co je zapojené v řadě se žárovkou, vedle: co je připojené vedle ní ('A', 'V' nebo nic)
// vada: 'vodic' přerušený vodič, 'baterie' vyndaná, 'obraceni' obrácená baterie
export function obvod({ sepnuto = true, rada = '', vedle = '', vada = '' } = {}) {
  const zapojeno = sepnuto && vada !== 'vodic' && vada !== 'baterie', smer = vada === 'obraceni' ? -1 : 1;
  const par = vedle ? 1 / (1 / ZAROVKA + 1 / pristroj(vedle)) : ZAROVKA; // žárovka a přístroj vedle ní
  const i = zapojeno ? (smer * BATERIE.napeti) / (BATERIE.odpor + (pristroj(rada) || 0) + par) : 0, u = i * par;
  const udaj = (co, napeti) => (!co ? null : co === 'V' ? napeti : napeti / AMPERMETR);
  return { i, u, zarovkou: u / ZAROVKA, vedlejsi: vedle ? u / pristroj(vedle) : 0, jas: Math.min(1, u ** 2 / ZAROVKA / PLNY), udaje: { rada: udaj(rada, i * (pristroj(rada) || 0)), vedle: udaj(vedle, u) } };
}
export const NB = '\u00a0', cislo = (x, mist = 3, pevne = false) => x.toLocaleString('cs-CZ', { maximumFractionDigits: mist, minimumFractionDigits: pevne ? mist : 0 });
// co přístroj ukáže na displeji: napětí na desetiny, proud na setiny
export const displej = (co, x) => (co ? cislo(Math.abs(x) < 0.005 ? 0 : x, co === 'V' ? 1 : 2, true) : '');

export const proud = (u, r) => u / r, vykon = (u, i) => u * i, prace = (p, t) => p * t;

// Konvice a LED žárovka: příkon ve wattech, nejdelší čas na posuvníku v sekundách
export const SPOTREBICE = { konvice: { p: 2000, max: 200, krok: 10 }, zarovka: { p: 8, max: 50000, krok: 1800 } };
export const STEJNE = { konvice: 180, zarovka: 45000 }; // obě vyjdou na 360 kJ
