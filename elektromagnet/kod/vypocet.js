// Zvonek s přerušovačem. Kotva visí na pružině, táhne ji elektromagnet a přerušovač jí při pohybu vypíná proud.
// x = kde je kotva: 0 = opřená o šroub, 1 = kladívko je na zvonu. Čas i síly jsou v poměrných jednotkách, děj je zpomalený.
export const KONTAKT = 0.4; // do téhle polohy se pérko kotvy ještě dotýká šroubu
const TUHOST = 8, PREDPETI = 0.3, TAH = 80, MEZERA = 2.45, TRENI = 1.2, NABEH = 0.32, ODRAZ = 0.15, DILEK = 1 / 480;
export const TEMPO = 0.7; // jak rychle běží čas výpočtu na obrazovce

// Co jde na zvonku změnit. smer: +1 baterie jako v listu, zbytek: kolik magnetismu zůstane jádru bez proudu, most: drát mimo přerušovač, ocel: kotva je z oceli
export const VARIANTY = {
  bezny: { smer: 1, zbytek: 0, most: false, ocel: true },
  privody: { smer: -1, zbytek: 0, most: false, ocel: true },
  tvrde: { smer: 1, zbytek: 0.75, most: false, ocel: true },
  most: { smer: 1, zbytek: 0, most: true, ocel: true },
  mosaz: { smer: 1, zbytek: 0, most: false, ocel: false },
};
export const klidovy = () => ({ x: 0, v: 0, m: 0, nej: 0, uderu: 0, rozdil: 0 });
export const kontakt = (x) => x < KONTAKT;
// proud teče, když držíme tlačítko a obvod je uzavřený přes přerušovač nebo přes drát mimo něj
export const teceProud = (s, stisk, va) => !!stisk && (va.most || kontakt(s.x));
export const pruzina = (x) => TUHOST * (x + PREDPETI);
export const tahMagnetu = (x, m, va) => (va.ocel ? (TAH * m * m) / (MEZERA - x) ** 2 : 0);

// posune zvonek o `cas` sekund na obrazovce; počítá se po stejných krátkých dílcích, výsledek tedy nezávisí na rychlosti počítače
export function posun(s, cas, stisk, va) {
  s.rozdil += cas * TEMPO;
  while (s.rozdil >= DILEK) {
    s.rozdil -= DILEK;
    // magnetismus jádra nabíhá a mizí s krátkým zpožděním, tvrdé oceli část zůstane
    s.nej = Math.max(s.nej, s.m);
    const cil = teceProud(s, stisk, va) ? 1 : s.nej * va.zbytek;
    s.m += ((cil - s.m) * DILEK) / NABEH;
    s.v += (tahMagnetu(s.x, s.m, va) - pruzina(s.x) - TRENI * s.v) * DILEK;
    s.x += s.v * DILEK;
    if (s.x >= 1) { s.x = 1; if (s.v > 0.8) { s.uderu++; s.v *= -ODRAZ; } else s.v = Math.min(s.v, 0); }
    if (s.x <= 0) { s.x = 0; s.v = Math.max(-s.v * 0.15, 0); if (s.v < 0.05) s.v = 0; }
  }
  return s;
}

// Kolik sponek elektromagnet v modelu udrží: s proudem a po jeho vypnutí. Počty jsou jen pro představu (viz zdroje.md).
export const SPONKY = { vzduch: { tece: 0, potom: 0 }, mekka: { tece: 11, potom: 0 }, tvrda: { tece: 9, potom: 6 } };
