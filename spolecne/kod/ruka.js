// Pravá ruka, která objímá válec: osa x = palec, prsty se ohýbají od osy y k ose z (pravidlo pravé ruky).
// Tvar je složený z kapslí a hladce spojený, povrch se z něj spočítá na mřížce.
import { BufferGeometry, BufferAttribute, CylinderGeometry, Group, Mesh, MeshStandardMaterial, Vector3 } from 'three';

const naVal = (s, uhel, r) => [s, r * Math.cos(uhel), r * Math.sin(uhel)];
const hladce = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - (h * h * k) / 4; };

// `valec` = poloměr toho, co ruka drží. Vrací kosti po částech a klouby prstů (i pro kontrolu v testu).
export function kostra(valec) {
  const TL = 0.21, deg = Math.PI / 180, prsty = [];
  const zapesti = (klub, i) => { const [s, y, z] = klub, u = -44 * deg; return [s * 0.72, y + 1.55 * Math.sin(u) + 0.04 * i, z - 1.55 * Math.cos(u)]; };
  [[0.92, 0.6, 0.46], [1, 0.68, 0.48], [0.94, 0.63, 0.47], [0.76, 0.48, 0.42]].forEach((clanky, i) => {
    const s = (1.5 - i) * 0.46, t = TL * (i === 3 ? 0.88 : 1), body = []; let u = (-30 + 3 * Math.abs(i - 1)) * deg;
    const delkaU = clanky.map((d) => 2 * Math.asin(Math.min(0.95, d / 2 / (valec + t + 0.04)))), r = (valec + t + 0.03) / Math.cos(Math.max(...delkaU) / 2);
    body.push(naVal(s, u, r)); for (const d of clanky) { u += 2 * Math.asin(Math.min(0.95, d / 2 / r)); body.push(naVal(s, u, r)); }
    prsty.push({ body, t });
  });
  const [k0] = prsty[0].body, klub = prsty[0].body[0], z = prsty.map((p, i) => zapesti(p.body[0], i)), smes = (a, b, q) => a.map((v, i) => v + (b[i] - v) * q), plus = (a, ...b) => a.map((v, i) => v + b[i]);
  const palec = [plus(smes(klub, z[0], 0.82), 0.12, 0.05, 0.1), plus(smes(klub, z[0], 0.42), 0.62, 0.16, 0.02), plus(smes(klub, z[0], 0.2), 1.25, 0.2, 0.02), plus(smes(klub, z[0], 0.14), 1.78, 0.2, 0.02)];
  const stred = z.reduce((a, b) => a.map((v, i) => v + b[i] / 4), [0, 0, 0]);
  return { k0, prsty, zapesti: z, palec, stred };
}

function vzdalenost(K) {
  const kapsle = (a, b, ra, rb) => { const d = b.map((v, i) => v - a[i]), dd = d[0] ** 2 + d[1] ** 2 + d[2] ** 2; return (x, y, z) => { const px = x - a[0], py = y - a[1], pz = z - a[2], t = Math.max(0, Math.min(1, (px * d[0] + py * d[1] + pz * d[2]) / dd)); return Math.hypot(px - t * d[0], py - t * d[1], pz - t * d[2]) - ra - (rb - ra) * t; }; };
  const prsty = K.prsty.map(({ body, t }) => [0, 1, 2].map((i) => kapsle(body[i], body[i + 1], t * (1.06 - 0.06 * i), t * (1 - 0.07 * i))));
  const dlan = K.prsty.map(({ body }, i) => kapsle(body[0], K.zapesti[i], 0.225, 0.27));
  const palec = [kapsle(K.palec[0], K.palec[1], 0.33, 0.27), kapsle(K.palec[1], K.palec[2], 0.25, 0.225), kapsle(K.palec[2], K.palec[3], 0.225, 0.19)];
  return (x, y, z) => {
    let d = dlan[0](x, y, z); for (let i = 1; i < 4; i++) d = hladce(d, dlan[i](x, y, z), 0.3);
    let p = palec[0](x, y, z); for (let i = 1; i < 3; i++) p = hladce(p, palec[i](x, y, z), 0.1);
    d = hladce(d, p, 0.28);
    let f = Infinity; for (const c of prsty) { let g = c[0](x, y, z); for (let i = 1; i < 3; i++) g = hladce(g, c[i](x, y, z), 0.05); f = f === Infinity ? g : hladce(f, g, 0.03); }
    return hladce(d, f, 0.16);
  };
}

// povrch, kde je vzdálenost nulová: v každé buňce, kterou prochází, leží jeden bod (metoda „surface nets“)
function povrch(f, od, kam, krok) {
  const n = kam.map((v, i) => Math.ceil((v - od[i]) / krok) + 1), [nx, ny, nz] = n, h = new Float32Array(nx * ny * nz), ix = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) h[ix(i, j, k)] = f(od[0] + i * krok, od[1] + j * krok, od[2] + k * krok);
  const bod = new Int32Array(nx * ny * nz).fill(-1), poz = [], nor = [], ploch = [], e = 0.01;
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let m = 0, s = [0, 0, 0]; const roh = (c) => h[ix(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))];
    for (let c = 0; c < 8; c++) for (const b of [1, 2, 4]) if (!(c & b)) { const u = roh(c), w = roh(c | b); if (u < 0 !== w < 0) { const t = u / (u - w); m++; s = s.map((v, q) => v + ((c >> q) & 1) + (b === 1 << q ? t : 0)); } }
    if (!m) continue;
    const p = s.map((v, q) => od[q] + ([i, j, k][q] + v / m) * krok), g = [f(p[0] + e, p[1], p[2]) - f(p[0] - e, p[1], p[2]), f(p[0], p[1] + e, p[2]) - f(p[0], p[1] - e, p[2]), f(p[0], p[1], p[2] + e) - f(p[0], p[1], p[2] - e)], l = Math.hypot(...g) || 1;
    bod[ix(i, j, k)] = poz.length / 3; poz.push(...p); nor.push(...g.map((v) => v / l));
  }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const u = h[ix(i, j, k)] < 0;
    for (const [d, a, b] of [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[0, 1, 0], [0, 0, 1], [1, 0, 0]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]]]) {
      if (u === h[ix(i + d[0], j + d[1], k + d[2])] < 0) continue;
      const v = (p, q) => bod[ix(i - p * a[0] - q * b[0], j - p * a[1] - q * b[1], k - p * a[2] - q * b[2])], c = [v(0, 0), v(1, 0), v(1, 1), v(0, 1)];
      if (c.includes(-1)) continue;
      ploch.push(...(u ? [c[0], c[1], c[2], c[0], c[2], c[3]] : [c[0], c[2], c[1], c[0], c[3], c[2]]));
    }
  }
  const geo = new BufferGeometry(); geo.setAttribute('position', new BufferAttribute(new Float32Array(poz), 3)); geo.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3)); geo.setIndex(ploch);
  return geo;
}

export function ruka(valec, { barva = 0xf6c453, rukav = 0x33475f } = {}) {
  const K = kostra(valec), body = [...K.prsty.flatMap((p) => p.body), ...K.zapesti, ...K.palec], kraj = (m) => [0, 1, 2].map((i) => m(...body.map((b) => b[i])));
  const g = new Group(), dil = (geo, mat) => { const m = new Mesh(geo, mat); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  dil(povrch(vzdalenost(K), kraj(Math.min).map((v) => v - 0.45), kraj(Math.max).map((v) => v + 0.45), 0.06), new MeshStandardMaterial({ color: barva, roughness: 0.62 }));
  // rukáv navazuje na zápěstí a míří dozadu
  const smer = new Vector3(-0.12, -0.42, -1).normalize(), z = new Vector3(...K.stred), rukavec = dil(new CylinderGeometry(0.66, 0.6, 1.5, 40), new MeshStandardMaterial({ color: rukav, roughness: 0.8 }));
  rukavec.scale.z = 0.74; rukavec.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), smer); rukavec.position.copy(z).addScaledVector(smer, 0.72);
  g.userData.kostra = K;
  return g;
}
