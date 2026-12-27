// Stejnosměrný motor s jednou cívkou. u = natočení rotoru v radiánech při pohledu zepředu, kladně proti směru hodinových ručiček;
// při u = 0 míří konec A jádra doprava. Magnet má v základu severní pól vlevo, pole mezi póly tedy jde zleva doprava.
// Čas i síly jsou v poměrných jednotkách, motor je zpomalený.
const STUPEN = Math.PI / 180;
export const START = 140 * STUPEN;
export const MEZERA = 0.36, KARTAC = 0.2; // poloviční úhel mezery mezi půlkroužky a poloviční úhel, který zabere kartáč
export const MRTVA = MEZERA - KARTAC; // tak daleko od vodorovné polohy jsou oba kartáče jen nad mezerami
const SILA = 6.5, TRENI = 1.3, DILEK = 1 / 480;

// Co jde na motoru změnit. smer: +1 kladný pól baterie vlevo; pole: +1 severní pól magnetu vlevo; komutator: false = místo něj dva celé kroužky
export const VARIANTY = {
  bezny: { smer: 1, pole: 1, komutator: true },
  privody: { smer: -1, pole: 1, komutator: true },
  magnety: { smer: 1, pole: -1, komutator: true },
  oboji: { smer: -1, pole: -1, komutator: true },
  krouzky: { smer: 1, pole: 1, komutator: false },
};
// proud v cívce: +1 = teče od konce B ke konci A a severní pól má konec A, −1 = opačně, 0 = neteče
export function proud(u, zapnuto, va) {
  if (!zapnuto) return 0;
  if (!va.komutator) return va.smer;
  if (Math.abs(Math.sin(u)) < Math.sin(MRTVA)) return 0;
  return Math.sin(u) > 0 ? va.smer : -va.smer;
}
// otáčivý účinek magnetu na rotor, kladně proti směru hodinových ručiček
export const moment = (u, i, va) => -va.pole * i * Math.sin(u);
export const klidovy = (u = START) => ({ u, w: 0, z: u, rozdil: 0 });
export const otacek = (s) => Math.floor(Math.abs(s.u - s.z) / (2 * Math.PI) + 1e-6);
export const vMrtve = (u) => Math.abs(Math.sin(u)) <= Math.sin(MRTVA) + 1e-9;
// kolem vodorovné polohy se motor s jednou cívkou sám nerozběhne, při zapnutí ho proto kousek postrčíme
export const postrc = (s, va) => { if (va.komutator && Math.abs(s.w) < 1 && Math.abs(Math.sin(s.u)) < 0.35) s.w = -va.smer * va.pole * 1.3; return s; };
// motor dojel: nic ho netlačí a už se neotáčí
export const stoji = (s, zapnuto, va) => s.w === 0 && Math.abs(moment(s.u, proud(s.u, zapnuto, va), va)) < 0.03;

// posune rotor o `cas` sekund; počítá se po stejných krátkých dílcích, výsledek tedy nezávisí na rychlosti počítače
export function posun(s, cas, zapnuto, va) {
  s.rozdil += cas;
  while (s.rozdil >= DILEK) {
    s.rozdil -= DILEK;
    const m = moment(s.u, proud(s.u, zapnuto, va), va);
    s.w += (SILA * m - TRENI * s.w) * DILEK; s.u += s.w * DILEK;
    if (Math.abs(s.w) < 0.03 && Math.abs(m) < 0.03) s.w = 0;
  }
  return s;
}

// Faradayův pokus: drát visí ve rtuti, v ní stojí magnet severním pólem nahoru. fi = kde je konec drátu při pohledu shora (0 = vpravo, kladně k divákovi).
// Síla je proud × pole; pole u horního pólu míří od magnetu ven, proud teče drátem dolů (smer +1) nebo nahoru (−1).
export const OBEH = 1.5;
export function silaNaDrat(fi, smer) { // proud (0, −smer, 0) × pole (cos fi, 0, sin fi)
  const i = [0, -smer, 0], b = [Math.cos(fi), 0, Math.sin(fi)];
  return [i[1] * b[2] - i[2] * b[1], i[2] * b[0] - i[0] * b[2], i[0] * b[1] - i[1] * b[0]];
}
export const obeh = (fi, dt, smer) => { const f = silaNaDrat(fi, smer); return fi + OBEH * dt * (-Math.sin(fi) * f[0] + Math.cos(fi) * f[2]); };

// Koloběžka: e = energie v baterii, v = rychlost, obojí v dílech z celku. Část energie se vždy změní v teplo.
export const POHYB = 0.3; // pohybová energie při plné rychlosti
export const UCINNOST = 0.8, VRATI = 0.6;
export const pohybova = (v) => POHYB * v * v;
export function jizda(s, dt, rezim) {
  const pred = pohybova(s.v);
  if (rezim === 'jet' && s.e > 0.12) { s.v = Math.min(1, s.v + 0.55 * dt); s.e -= (pohybova(s.v) - pred) / UCINNOST + 0.012 * s.v * dt; }
  else if (rezim === 'brzdit') { s.v = Math.max(0, s.v - 0.4 * dt); s.e += (pred - pohybova(s.v)) * VRATI; }
  else s.v = Math.max(0, s.v - 0.06 * dt);
  return s;
}

// Střídavý motor: tři dvojice elektromagnetů ve statoru, proudy v nich jsou o třetinu periody posunuté. fi = kam míří jejich společné pole.
export const SKLUZ = 0.88; // rotor je pomalejší než pole, tady schválně víc, aby to bylo vidět
export const DVOJICE = [0, 1, 2].map((k) => (k * Math.PI) / 3);
export const proudDvojice = (k, fi) => Math.cos(fi - DVOJICE[k]);
