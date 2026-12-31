// Vzorce a hodnoty k hodině První umělé družice. Kilometry, sekundy, kilogramy, pokud není napsáno jinak.
export const GM = 398600.44, RZ = 6371, C = 299792.458, DEN = 86164.1; // DEN je otočka Země vůči hvězdám
export const perioda = (a) => 2 * Math.PI * Math.sqrt(a ** 3 / GM), kruhova = (r) => Math.sqrt(GM / r);

// ---------- první družice: nejnižší a nejvyšší bod dráhy, sklon k rovníku ----------
export const PRVNI = { sputnik: { per: 215, apo: 939, sklon: 65.1 }, explorer: { per: 358, apo: 2550, sklon: 33.24 }, vanguard: { per: 654, apo: 3969, sklon: 34.25 } };
export const osa = (d) => RZ + (d.per + d.apo) / 2, vystr = (d) => (d.apo - d.per) / (2 * osa(d));
// poloha na elipse: Země v ohnisku, nejnižší bod na ose x; t v sekundách od průletu nejnižším bodem
export function naElipse(d, t) {
  const a = osa(d), e = vystr(d), M = ((2 * Math.PI * t) / perioda(a)) % (2 * Math.PI); let E = M; for (let i = 0; i < 12; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E), r = Math.hypot(x, y); return { x, y, r, vyska: r - RZ, v: Math.sqrt(GM * (2 / r - 1 / a)) };
}

// ---------- pípání při přeletu: družice letí přímo nad hlavou po kruhové dráze ----------
export const PRELET = { h: 500, f: 20005000, ton: 1000, T: 340 }; // f vysílače v hertzech, základní tón v reproduktoru, půlka přeletu v sekundách
export function prelet(t) {
  const r = RZ + PRELET.h, w = kruhova(r) / r, u = w * t, dalka = Math.sqrt(RZ * RZ + r * r - 2 * RZ * r * Math.cos(u)), vzdaluje = (RZ * r * Math.sin(u) * w) / dalka, posun = (-PRELET.f * vzdaluje) / C;
  return { uhel: u, dalka, vzdaluje, posun, ton: PRELET.ton + posun, nad: Math.asin((r * Math.cos(u) - RZ) / dalka) };
}

// ---------- jak dlouho družice vydrží: brzdí ji zbytky vzduchu ----------
export const VZDUCH = [[120, 2.222e-8], [150, 2.076e-9], [200, 2.541e-10], [250, 6.073e-11], [300, 1.916e-11], [350, 7.014e-12], [400, 2.803e-12], [450, 1.184e-12], [500, 5.215e-13], [600, 1.137e-13], [700, 3.07e-14], [800, 1.136e-14], [900, 5.759e-15], [1000, 3.561e-15]]; // US Standard Atmosphere 1976, kg/m³
export const hustota = (h) => { const i = Math.max(1, Math.min(VZDUCH.length - 1, VZDUCH.findIndex(([x]) => x >= h))), [a, p] = VZDUCH[i - 1], [b, q] = VZDUCH[i], k = (h - a) / (b - a); return p * (q / p) ** k; };
export const ODPOR = 83.6 / (2.2 * Math.PI * 0.29 ** 2); // Sputnik 1: hmotnost na plochu čelem k letu, kg/m²
export function klesani(h0) { // výška družice v čase na kruhové dráze, konec ve 120 km
  let h = h0, t = 0; const body = [[0, h0]]; for (let i = 0; i < 4000 && h > 120; i++) { const v = (Math.sqrt(GM * (RZ + h)) * 1e6 * hustota(h)) / ODPOR / 1000, dt = 1 / v; h = Math.max(120, h - v * dt); t += dt; body.push([t, h]); }
  return { body, doba: t };
}
export const VYSKY = [200, 300, 400, 500, 600, 800];
export const ROK = 365.25 * 86400;

// ---------- Explorer 1: počítač částic, který v hustém pásu nestíhal ----------
export const PASY = { vnitrni: [1000, 12000], vnejsi: [13000, 40000] }, PRAH = 2000; // výšky nad rovníkem; od PRAH výš hlásil nulu
export const pocitadlo = (h) => (h > PRAH ? 0 : 30);
export const silocara = (L, sirka) => L * Math.cos(sirka) ** 2; // vzdálenost od středu Země, L je vzdálenost nad rovníkem

// ---------- GPS v řezu Zemí ----------
export const RG = RZ + 20200, GPS = [118, 82, 44].map((s) => { const u = (s * Math.PI) / 180; return [RG * Math.cos(u), RG * Math.sin(u)]; }), TADY = [0.17, 1].map((x, i) => RZ * [Math.sin(0.17), Math.cos(0.17)][i]);
export const signal = (i) => Math.hypot(GPS[i][0] - TADY[0], GPS[i][1] - TADY[1]) / C; // jak dlouho letí signál, s
export const kruhGps = (i, chyba) => C * (signal(i) + chyba); // poloměr kruhu, když se hodiny mobilu pletou o chyba sekund
export function prusecik(i, j, chyba) { // ten průsečík dvou kruhů, který je blíž Zemi
  const [a, b] = [GPS[i], GPS[j]], r = kruhGps(i, chyba), s = kruhGps(j, chyba), dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), q = (r * r - s * s + d * d) / (2 * d), v = Math.sqrt(Math.max(0, r * r - q * q)), x = a[0] + (q * dx) / d, y = a[1] + (q * dy) / d;
  return [[x - (v * dy) / d, y + (v * dx) / d], [x + (v * dy) / d, y - (v * dx) / d]].sort((m, n) => Math.hypot(...m) - Math.hypot(...n))[0];
}

// ---------- družice, která visí ----------
export const VISI = [400, 2000, 8000, 20200, 30000, 35786, 42000, 50000];
export const obeh = (h) => perioda(RZ + h), utece = (h) => (360 / obeh(h) - 360 / DEN) * 3600; // o kolik stupňů za hodinu předběhne zem pod sebou (minus = opožďuje se)
export function talir(sirka, delka, druzice) { const k = Math.PI / 180, c = Math.cos(sirka * k) * Math.cos((druzice - delka) * k), r = RZ / (RZ + 35786); return Math.atan2(c - r, Math.sqrt(1 - c * c)) / k; } // výška nad obzorem ve stupních

// ---------- kolik jich je a co je smetí ----------
export const ROKY = [{ rok: 2016, n: 1400 }, { rok: 2020, n: 2300 }, { rok: 2023, n: 6800 }, { rok: 2026, n: 16000 }];
export const HUST = 2700, NARAZ = 10000, AUTO = 1000; // hliník kg/m³, rychlost srážky m/s, auto kg
export const uder = (cm) => { const m = (HUST * Math.PI * (cm / 100) ** 3) / 6, E = 0.5 * m * NARAZ ** 2; return { m, E, auto: Math.sqrt((2 * E) / AUTO) * 3.6 }; };
export const KUSY = [0.1, 0.3, 1, 3, 10];
