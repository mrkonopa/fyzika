// Rozkládací reaktor: rozměry dílů a dráha, po které vyjíždějí. Počítá z toho 3D model i náhradní kresba.
import { InstancedMesh, CylinderGeometry, LatheGeometry, Matrix4, Quaternion, Vector2, Vector3, Color, DoubleSide } from 'three';
import { MISTA, DILY as SEZNAM, NADOBA, poloha, zvetseni } from './dily.js';

const KROK = 0.235, SEDA = new Color(0xdde3e9), DILY = Object.fromEntries(SEZNAM.map((d) => [d.id, d]));
export function rozkladaciReaktor({ S, pridej, reaktor, nadoba, oblouk, barvy }) {
  const { latka, skupina, valec } = S, cely = skupina(reaktor), mat4 = new Matrix4(), q0 = new Quaternion(), v = new Vector3(), jedna = new Vector3(1, 1, 1);
  const latky = {}, barva = (dil, b, dalsi = {}) => { const m = latka(b, { roughness: 0.5, side: DoubleSide, ...dalsi }); (latky[dil] ||= []).push([m, m.color.clone(), m.emissiveIntensity]); return m; };
  const mnoho = (g, geo, m, mista) => { const x = new InstancedMesh(geo, m, mista.length); mista.forEach((p, i) => x.setMatrixAt(i, mat4.compose(v.set(...p), q0, jedna))); x.frustumCulled = false; x.castShadow = x.receiveShadow = true; g.add(x); return x; };
  const otoc = (g, profil, m) => pridej(g, new LatheGeometry(profil.map((q) => new Vector2(...q)), 72), m);
  const skupiny = { nadoba: skupina(cely) }; for (const d of SEZNAM) skupiny[d.id] = skupina(cely);
  const osy = MISTA.map(([x, y]) => [x * KROK, y * KROK]), sTyci = MISTA.map((q, i) => q[2] && osy[i]).filter(Boolean);

  // tlaková nádoba s výřezem vpředu, hrdla pro vodu
  { const g = skupiny.nadoba, R = NADOBA.vnitrni, V = NADOBA.r, kov = barva('nadoba', 0xaab4be, { metalness: 0.35, roughness: 0.4 }), rez = barva('nadoba', 0x6f7c89);
    nadoba(g, [...oblouk(V, 1, 1, -90, 0), [V, NADOBA.h], [R, NADOBA.h], [R, 1], ...oblouk(R, 1, 0.84, 0, -90)], 84, kov, rez);
    for (const [s, y] of [[-1, 3.5], [1, 4.3]]) { const h = pridej(g, new CylinderGeometry(0.33, 0.33, 0.6, 36, 1, true), kov); h.rotation.z = Math.PI / 2; h.position.set(s * (V + 0.24), y, 0); const o = pridej(g, new CylinderGeometry(0.37, 0.37, 0.1, 36, 1, true), rez); o.rotation.z = Math.PI / 2; o.position.set(s * (V + 0.5), y, 0); } }
  // víko, svorníky po obvodu a nad ním pohony tyčí
  { const g = skupiny.viko, { y, h } = DILY.viko, kov = barva('viko', 0xc3ccd5, { metalness: 0.3, roughness: 0.45 }), tmava = barva('viko', 0x5b6876, { metalness: 0.4, roughness: 0.4 }), svetla = barva('viko', 0xe2e7ec, { metalness: 0.3, roughness: 0.4 });
    otoc(g, [[2, y], [2.25, y], [2.25, y + 0.22], ...oblouk(1.97, y + 0.22, 0.82, 0, 90), ...oblouk(1.81, y + 0.22, 0.68, 90, 0), [2, y]], kov);
    const kruh = (r, n, vys) => Array.from({ length: n }, (_, i) => [r * Math.cos((i * 2 * Math.PI) / n), vys, r * Math.sin((i * 2 * Math.PI) / n)]);
    mnoho(g, new CylinderGeometry(0.05, 0.05, 0.5, 10), tmava, kruh(2.12, 54, y + 0.25)); mnoho(g, new CylinderGeometry(0.085, 0.085, 0.1, 6), tmava, kruh(2.12, 54, y + 0.28));
    mnoho(g, new CylinderGeometry(0.07, 0.07, 1.25, 14), svetla, sTyci.map(([x, z]) => [x, y + h - 0.625, z])); mnoho(g, new CylinderGeometry(0.095, 0.095, 0.4, 14), tmava, sTyci.map(([x, z]) => [x, y + h - 0.45, z])); }
  // blok ochranných trubek: dvě desky a mezi nimi trubky pro tyče
  { const g = skupiny.trubky, { y, h, r } = DILY.trubky, kov = barva('trubky', 0x9aa9b8, { metalness: 0.35 }), deska = barva('trubky', 0x74869a, { metalness: 0.3 });
    for (const [vys, t] of [[y + 0.06, 0.12], [y + h * 0.55, 0.07], [y + h - 0.06, 0.12]]) valec(g, r, t, [0, vys, 0], deska); mnoho(g, new CylinderGeometry(0.082, 0.082, h + 0.04, 16), kov, sTyci.map(([x, z]) => [x, y + h / 2 + 0.02, z])); }
  // regulační tyče: dole část, která pohlcuje neutrony, nad ní závěs
  { const g = skupiny.tyce, { y, h } = DILY.tyce, tmava = barva('tyce', 0x2b3a4b), kov = barva('tyce', 0xa9b4bf, { metalness: 0.5, roughness: 0.35 });
    mnoho(g, new CylinderGeometry(0.06, 0.06, 2.2, 14), tmava, sTyci.map(([x, z]) => [x, y + 1.1, z])); mnoho(g, new CylinderGeometry(0.03, 0.03, h - 2.2, 10), kov, sTyci.map(([x, z]) => [x, y + 2.2 + (h - 2.2) / 2, z])); mnoho(g, new CylinderGeometry(0.075, 0.075, 0.09, 6), kov, sTyci.map(([x, z]) => [x, y + 2.24, z])); }
  // palivové články, všech 163
  { const g = skupiny.palivo, { y, h } = DILY.palivo, palivo = barva('palivo', barvy.jadro, { emissive: 0xff8a00, emissiveIntensity: 0.22 }), kov = barva('palivo', 0x8b97a3, { metalness: 0.4 });
    mnoho(g, new CylinderGeometry(0.136, 0.136, h - 0.24, 6), palivo, osy.map(([x, z]) => [x, y + h / 2, z])); for (const s of [0.06, h - 0.06]) mnoho(g, new CylinderGeometry(0.1, 0.1, 0.12, 6), kov, osy.map(([x, z]) => [x, y + s, z])); }
  // šachta: válec s děrovaným dnem, vpředu s výřezem
  { const g = skupiny.sachta, { y, h, r } = DILY.sachta, kov = barva('sachta', 0x8996a3, { metalness: 0.3 }), rez = barva('sachta', 0x55626f), dira = barva('sachta', 0x2b3a4b);
    nadoba(g, [[r, y + 0.35], [r, y + h], [r - 0.06, y + h], [r - 0.06, y + 0.35]], 66, kov, rez); otoc(g, [...oblouk(r, y + 0.35, 0.35, -90, 0), ...oblouk(r - 0.06, y + 0.35, 0.29, 0, -90)], kov);
    const diry = [[0, 0]]; for (const [R, n] of [[0.32, 6], [0.64, 12], [0.96, 18], [1.28, 24]]) for (let i = 0; i < n; i++) diry.push([R * Math.cos((i * 2 * Math.PI) / n), R * Math.sin((i * 2 * Math.PI) / n)]);
    for (const [dno, o] of [[0.29, 0.012], [0.35, -0.012]]) { const R = dno === 0.29 ? r - 0.06 : r, d = new InstancedMesh(new CylinderGeometry(0.075, 0.075, 0.01, 18), dira, diry.length), q = new Quaternion(), n = new Vector3(), nahoru = new Vector3(0, 1, 0);
      diry.forEach(([x, z], i) => { const k = Math.sqrt(1 - (x * x + z * z) / R ** 2); n.set((-x * dno) / (R * R * k), 1, (-z * dno) / (R * R * k)).normalize(); d.setMatrixAt(i, mat4.compose(v.set(x, y + 0.35 - dno * k, z).addScaledVector(n, o), q.setFromUnitVectors(nahoru, n), jedna)); }); d.frustumCulled = false; g.add(d); } }

  let t = 0, vybrany = '';
  const kde = (id) => (id === 'nadoba' ? [0, 0, 0] : poloha(DILY[id], t));
  const kotvy = { nadoba: [-1.9, 1.05, 0.85], viko: [-1.75, 5.35, 0.9], trubky: [-0.9, 3.75, 1.2], tyce: [0.9, 4.4, 0.9], palivo: [-0.7, 1.5, 1.45], sachta: [-1.35, 2.7, 0.9] };
  return {
    ukaz(novy, dil) {
      t = novy; for (const d of SEZNAM) skupiny[d.id].position.set(...kde(d.id)); cely.scale.setScalar(zvetseni(t));
      if (dil !== vybrany) { vybrany = dil; for (const [id, l] of Object.entries(latky)) for (const [m, b, zar] of l) { const pryc = dil && dil !== id; m.color.copy(b); if (pryc) m.color.lerp(SEDA, 0.74); m.emissiveIntensity = pryc ? 0 : zar; } }
    },
    bod(id) { const p = kde(id), z = zvetseni(t); return kotvy[id].map((q, i) => (q + p[i]) * z); },
    kontrola: () => ({ t, vybrany, polohy: Object.fromEntries(SEZNAM.map((d) => [d.id, skupiny[d.id].position.toArray()])), clanku: osy.length, tyci: sTyci.length, pestre: Object.keys(latky).filter((id) => latky[id].every(([m, b]) => m.color.equals(b))), meritko: cely.scale.x }),
  };
}
