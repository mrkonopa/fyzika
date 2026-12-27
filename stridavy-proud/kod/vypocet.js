// Cívka se rovnoměrně otáčí v magnetickém poli. Čas t je v sekundách, úhel v radiánech, proud v dílcích stupnice.
export const FREKVENCE = [0.25, 0.4, 0.5, 0.8, 1]; // otáčky za sekundu
export const POMALU = 0.25;
export const CITLIVE = 32, HRUBE = 8; // rozsah ampérmetru: kolik dílků připadá na jednu otáčku za sekundu

export const uhel = (f, t) => 2 * Math.PI * f * t;
export const perioda = (f) => 1 / f;

// Jaká část pole prochází cívkou: +1 a −1 = nejvíc (z jedné a z druhé strany), 0 = nic
export const pole = (f, t) => Math.cos(uhel(f, t));

// Faradayův zákon: proud je úměrný rychlosti, jakou se pole v cívce mění, tedy −d/dt cos(2πft) = 2πf · sin(2πft).
// Rychlejší otáčení proto znamená i větší proud. Komutátor každou půlotáčku prohodí konce cívky, a tak ven teče proud jen jedním směrem.
export const proud = ({ f, komutator = false, citlivost = CITLIVE }, t) => {
  const i = citlivost * f * Math.sin(uhel(f, t));
  return komutator ? Math.abs(i) : i;
};
export const nejvic = ({ f, citlivost = CITLIVE }) => citlivost * f;
