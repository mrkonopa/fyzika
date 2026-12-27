// Tyčový magnet na ose cívky. Rozměry jsou v jednotkách modelu, proud v dílcích stupnice.
export const CIVKA = { delka: 2.6, polomer: 0.95 }, MAGNET = { delka: 2.4 };
export const VENKU = -4, UVNITR = 0; // poloha středu magnetu, střed cívky je v nule
export const POMALU = 3; // za kolik sekund se magnet pomalu zasune
export const VYCHOZI = { zavity: 200, sila: 1, rychlost: 2 };
export const DORAZ = 10; // konec stupnice

// Jaká část pole magnetu prochází průměrným závitem cívky (0 až 1), když je střed magnetu v místě x.
// Tenký magnet s póly na koncích: závitem ve vzdálenosti z od středu magnetu prochází
// ½ · [(z + d/2) / √((z + d/2)² + r²) − (z − d/2) / √((z − d/2)² + r²)], zde zprůměrováno po délce cívky.
export function pole(x) {
  const h = (s) => Math.hypot(s, CIVKA.polomer), l = CIVKA.delka / 2, d = MAGNET.delka / 2;
  return (h(l - x + d) - h(-l - x + d) - h(l - x - d) + h(-l - x - d)) / (2 * CIVKA.delka);
}

// Plynulý pohyb: k = 0 až 1 je uplynulá část doby pohybu
export const draha = (od, kam, k) => od + ((kam - od) * (1 - Math.cos(Math.PI * k))) / 2;

// Dílek je zvolený tak, že pomalé zasunutí slabého magnetu do cívky se 100 závity vychýlí ručičku o 1 dílek.
const naDilky = (() => {
  let nej = 0; const n = 6000;
  for (let i = 0; i < n; i++) nej = Math.max(nej, (pole(draha(VENKU, UVNITR, (i + 1) / n)) - pole(draha(VENKU, UVNITR, i / n))) / (POMALU / n));
  return 1 / nej;
})();

// Faradayův zákon: napětí je úměrné počtu závitů a rychlosti změny pole. Odpor obvodu bereme jako stálý,
// takže stejně roste i proud. `pol` = +1, když je k cívce otočený severní pól, −1 jižní.
// Kladný proud teče z levého konce cívky do přístroje a vychýlí ručičku doprava.
export const proud = ({ zavity, sila }, predtim, ted, dt) => (naDilky * (zavity / 100) * sila * (ted.pol * pole(ted.x) - predtim.pol * pole(predtim.x))) / dt;

// Největší výchylka při jednom zasunutí
export const nejvic = ({ zavity, sila, rychlost }) => (zavity / 100) * sila * rychlost;
