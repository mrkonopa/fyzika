// Vesmírná mechanika: všechny dráhy se počítají z gravitačního zákona. Zdroje čísel jsou v zdroje.md.
export const RZ = 6371, GM = 398600.44, GML = 4902.8, RL = 1737.4, rad = Math.PI / 180;
export const kruhova = (r) => Math.sqrt(GM / r), unikova = (r) => Math.sqrt((2 * GM) / r), perioda = (a) => 2 * Math.PI * Math.sqrt(a ** 3 / GM); // km/s, km/s, s
export const gravitace = (h) => (RZ / (RZ + h)) ** 2; // jaký díl gravitace z povrchu zbývá ve výšce h km

// ---------- Newtonovo dělo: hora vysoká 200 km (přehnaná), Země bez vzduchu ----------
export const HORA = 200, RYCHLOSTI = [2, 4, 6, 7, 7.5, 7.9, 8.5, 9.5, 11.2, 12];
const krokDrahy = (s, dt, zrychleni) => { const f = (q) => [q[2], q[3], ...zrychleni(q)], p = (q, k, h) => q.map((x, i) => x + k[i] * h), a = f(s), b = f(p(s, a, dt / 2)), c = f(p(s, b, dt / 2)), d = f(p(s, c, dt)); return s.map((x, i) => x + (dt / 6) * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); };
const kZemi = ([x, y]) => { const r = Math.hypot(x, y) ** 3; return [(-GM * x) / r, (-GM * y) / r]; };
// výstřel vodorovně doprava z vrcholu hory nahoře na Zemi; body [x, y, čas]
export function vystrel(v) {
  const r0 = RZ + HORA, a = 1 / (2 / r0 - (v * v) / GM), unikne = v >= unikova(r0), T = unikne ? 9 * 3600 : perioda(a), body = [[0, r0, 0]]; let s = [0, r0, v, 0], t = 0, dopad = null;
  while (t < T) {
    const dt = Math.min(10, T - t), n = krokDrahy(s, dt, kZemi), r = Math.hypot(n[0], n[1]);
    if (r < RZ) { const p = Math.hypot(s[0], s[1]), k = (p - RZ) / (p - r); s = s.map((x, i) => x + (n[i] - x) * k); t += dt * k; dopad = Math.atan2(s[0], s[1]) * RZ; body.push([s[0], s[1], t]); break; }
    s = n; t += dt; body.push([s[0], s[1], t]);
  }
  return { v, body, dopad, unikne, doba: t, nej: unikne || dopad !== null ? null : 2 * a - r0 - RZ, osud: dopad !== null ? 'dopadne' : unikne ? 'unikne' : 'obíhá' };
}

// ---------- porovnání rychlostí (km/s) ----------
export const POROVNANI = [{ id: 'letadlo', v: 0.25 }, { id: 'kulka', v: 0.9 }, { id: 'prvni', v: kruhova(RZ) }, { id: 'druha', v: unikova(RZ) }];
export const kolemZeme = (v) => (2 * Math.PI * RZ) / v; // s

// ---------- pád jablka a Měsíce ----------
export const DM = 384400, TM = 27.32 * 86400, VM = (2 * Math.PI * DM) / TM, G0 = GM / RZ ** 2, GMESIC = VM ** 2 / DM; // km, s, km/s, km/s²
export const pad = (t, g = GMESIC) => 0.5 * g * t * t; // km
export const CASY = [1, 10, 60, 600, 3600];

// ---------- dráhy ve správném poměru ----------
export const DRAHY = { iss: { h: 400 }, gps: { h: 20200 }, geo: { h: 35786 }, mesic: { h: DM - RZ } };
for (const d of Object.values(DRAHY)) { d.r = RZ + d.h; d.v = kruhova(d.r); d.T = perioda(d.r); }

// ---------- Kepler: poloha na elipse, a = 1, doba oběhu 1, začátek v bodě nejblíž Slunci ----------
export function elipsa(e, t) {
  const M = 2 * Math.PI * (t - Math.floor(t)); let E = e > 0.8 ? Math.PI : M; for (let i = 0; i < 30; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const x = Math.cos(E) - e, y = Math.sqrt(1 - e * e) * Math.sin(E), r = Math.hypot(x, y); return { x, y, r, v: Math.sqrt(2 / r - 1) };
}
export const ELIPSY = [{ id: 'zeme', e: 0.0167 }, { id: 'merkur', e: 0.2056 }, { id: 'pluto', e: 0.2488 }, { id: 'vic', e: 0.5 }, { id: 'nejvic', e: 0.7 }]; // skutečné protažení, poslední dvě jsou na zkoušku
export const DILKU = 12; // na kolik stejně dlouhých úseků je oběh rozdělený
export const VYSKY = [0, 400, 1000, 5000, 20200, 35786], VAHA = 50; // km, kg
export const pomer = (e) => (1 + e) / (1 - e); // kolikrát rychleji letí v nejbližším bodě než v nejvzdálenějším

// ---------- jak dohonit stanici: loď i stanice na kruhu o poloměru 1, stanice je o NASKOK stupňů napřed ----------
export const NASKOK = 30;
export function honicka(co, t) { // t v obězích stanice
  const T = co === 'plyn' ? 1 + NASKOK / 360 : co === 'brzda' ? 1 - NASKOK / 360 : 1, a = Math.cbrt(T * T), e = Math.abs(1 - a) / a, st = 2 * Math.PI * t + NASKOK * rad;
  const p = elipsa(e, t / T + (co === 'brzda' ? 0.5 : 0)), z = co === 'brzda' ? -1 : 1; // při brzdění začíná loď v nejvzdálenějším bodě
  return { T, a, stanice: [Math.cos(st), Math.sin(st)], lod: [z * p.x * a, z * p.y * a], nej: co === 'brzda' ? a * (1 - e) : a * (1 + e), rychlost: Math.sqrt(2 - 1 / a) };
}
export const uhelMezi = ([a, b], [c, d]) => ((Math.atan2(d, c) - Math.atan2(b, a)) / rad + 540) % 360 - 180; // o kolik stupňů je druhý napřed

// ---------- raketa: Ciolkovského rovnice ----------
export const VYTOK = 3; // km/s
export const raketa = (palivo, u = VYTOK) => u * Math.log(1 / (1 - palivo));
export const SATURN = { vyska: 111, hmotnost: 2900, naklad: 45, casti: [
  { id: 's1', nazev: '1. stupeň', delka: 42, prumer: 10.1 }, { id: 's2', nazev: '2. stupeň', delka: 24.9, prumer: 10.1 }, { id: 's3', nazev: '3. stupeň', delka: 18.8, prumer: 6.6 }, { id: 'lod', nazev: 'loď Apollo', delka: 25, prumer: 3.9 }] };

// ---------- let kolem Měsíce s volným návratem: omezená úloha tří těles, Měsíc na kruhové dráze ----------
export const LET = { D: 398500, h: 6545 }; // vzdálenost Měsíce v den průletu a nejmenší výška nad jeho povrchem (Artemis II)
const w = Math.sqrt((GM + GML) / LET.D ** 3), xz = (-LET.D * GML) / (GM + GML), xm = LET.D + xz; LET.w = w;
function navrat(v) { // od Měsíce k Zemi v otáčivé soustavě; druhá půlka letu, první je její zrcadlo
  let s = [xm + RL + LET.h, 0, 0, v], t = 0, m = 1e9; const body = [[...s, 0]];
  const zr = ([x, y, a, b]) => { const r = Math.hypot(x - xz, y) ** 3, q = Math.hypot(x - xm, y) ** 3; return [2 * w * b + w * w * x - (GM * (x - xz)) / r - (GML * (x - xm)) / q, -2 * w * a + w * w * y - (GM * y) / r - (GML * y) / q]; };
  while (t < 6 * 86400) { const r = Math.hypot(s[0] - xz, s[1]), q = Math.hypot(s[0] - xm, s[1]), dt = Math.min(240, (0.02 * Math.min(r, q)) / Math.hypot(s[2], s[3])), n = krokDrahy(s, dt, zr), rr = Math.hypot(n[0] - xz, n[1]); if (rr > m && rr < 60000) break; m = Math.min(m, rr); s = n; t += dt; body.push([...s, t]); if (t > 86400 && rr > 600000) break; }
  return { nej: m - RZ, body };
}
{ // rychlost u Měsíce se dohledá tak, aby let začal i skončil 185 km nad Zemí
  let a = -1.41, b = -1.435; const f = (v) => navrat(v).nej - 185; let fa = f(a); for (let i = 0; i < 40; i++) { const c = (a + b) / 2, fc = f(c); if ((fc > 0) === (fa > 0)) { a = c; fa = fc; } else b = c; }
  LET.uMesice = (a + b) / 2; const druha = navrat(LET.uMesice).body, prvni = druha.slice(1).reverse().map(([x, y, p, q, t]) => [x, -y, -p, q, -t]); LET.pul = druha[druha.length - 1][4];
  LET.body = [...prvni, ...druha].map(([x, y, p, q, t]) => ({ t: t + LET.pul, x: x - xz, y, vx: p, vy: q })); // počátek v Zemi, t = 0 po zážehu u Země
}
LET.doba = 2 * LET.pul;
// stav v čase t (s): otaceni 0 = pohled z vesmíru (Měsíc obíhá), 1 = pohled, který se otáčí s Měsícem
export function let_(t, otaceni = 0) {
  const b = LET.body; let i = 1; while (i < b.length - 1 && b[i].t < t) i++; const p = b[i - 1], q = b[i], k = Math.max(0, Math.min(1, (t - p.t) / (q.t - p.t))), x = p.x + (q.x - p.x) * k, y = p.y + (q.y - p.y) * k;
  const vx = p.vx + (q.vx - p.vx) * k - w * (y), vy = p.vy + (q.vy - p.vy) * k + w * (x), u = w * (t - LET.pul) * (1 - otaceni), c = Math.cos(u), s = Math.sin(u);
  return { lod: [x * c - y * s, x * s + y * c], mesic: [LET.D * c, LET.D * s], zeme: Math.hypot(x, y), kMesici: Math.hypot(x - LET.D, y), rychlost: Math.hypot(vx, vy) };
}

// ---------- gravitační prak: Voyager 1 u Jupiteru ----------
export const PRAK = { vj: 13.06, gm: 1.26687e8, rp: 349000, prilet: [10.2, 7.7] }; // km/s, km³/s², km; přílet: rychlost od Slunce a ve směru letu Jupiteru
{ const [a, b] = PRAK.prilet, u = [a, b - PRAK.vj], vn = Math.hypot(...u), e = 1 + (PRAK.rp * vn * vn) / PRAK.gm, otoceni = 2 * Math.asin(1 / e), s = Math.atan2(u[1], u[0]), k = s + otoceni; Object.assign(PRAK, { vn, e, otoceni, osa: s + otoceni / 2 + Math.PI / 2, odlet: [vn * Math.cos(k), vn * Math.sin(k) + PRAK.vj], pred: Math.hypot(a, b) }); PRAK.po = Math.hypot(...PRAK.odlet); PRAK.zmena = 2 * vn * Math.sin(otoceni / 2); }
// poloha a rychlost sondy v čase t (s) od největšího přiblížení, vůči Jupiteru
export function prulet(t) {
  const { gm, rp, e, vn } = PRAK, a = gm / (vn * vn), n = Math.sqrt(gm / a ** 3), M = n * t; let H = Math.asinh(M / e); for (let i = 0; i < 40; i++) H -= (e * Math.sinh(H) - H - M) / (e * Math.cosh(H) - 1);
  const x = a * (e - Math.cosh(H)), y = a * Math.sqrt(e * e - 1) * Math.sinh(H), r = Math.hypot(x, y), d = n * a / (e * Math.cosh(H) - 1), vx = -d * Math.sinh(H), vy = d * Math.sqrt(e * e - 1) * Math.cosh(H);
  // osa x míří od Jupiteru k nejbližšímu bodu; sonda ho obletí proti směru hodin
  const o = PRAK.osa - Math.PI, c = Math.cos(o), s = Math.sin(o), poloha = [x * c - y * s, x * s + y * c], v = [vx * c - vy * s, vx * s + vy * c];
  return { poloha, v, r, vuciJupiteru: Math.hypot(...v), vuciSlunci: Math.hypot(v[0], v[1] + PRAK.vj) };
}

// ---------- tři stejně těžká tělesa: nechají se jen přitahovat ----------
export function triTelesa(kroku = 5200, dt = 0.0025, posun = 0) {
  const p = [[-0.97 + posun, 0.243], [0.9, -0.31], [0.05, 0.12]], v = [[0.32, 0.3], [0.34, 0.42], [-0.66, -0.72]], stopy = [[], [], []];
  const a = () => p.map((q, i) => p.reduce(([x, y], r, j) => { if (i === j) return [x, y]; const dx = r[0] - q[0], dy = r[1] - q[1], d = (dx * dx + dy * dy + 0.004) ** 1.5; return [x + dx / d, y + dy / d]; }, [0, 0]));
  let z = a(); for (let k = 0; k < kroku; k++) { p.forEach((q, i) => { v[i][0] += (z[i][0] * dt) / 2; v[i][1] += (z[i][1] * dt) / 2; q[0] += v[i][0] * dt; q[1] += v[i][1] * dt; }); z = a(); v.forEach((q, i) => { q[0] += (z[i][0] * dt) / 2; q[1] += (z[i][1] * dt) / 2; }); if (k % 12 === 0) stopy.forEach((s, i) => s.push([...p[i]])); }
  return stopy;
}
