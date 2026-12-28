import { SphereGeometry, CylinderGeometry, ConeGeometry, CapsuleGeometry, LatheGeometry, ShapeGeometry, ExtrudeGeometry, Shape, InstancedMesh, Matrix4, Quaternion, Vector2, Vector3, DoubleSide } from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { dily } from '../../spolecne/kod/dily.js';

const st = (x) => (x * Math.PI) / 180;
// 84 míst pro palivové články: šestiúhelník se šesti místy na hraně, bez rohů a bez středu
export const KOS = []; for (let q = -5; q <= 5; q++) for (let r = -5; r <= 5; r++) { const s = -q - r, k = [q, r, s].map(Math.abs), nej = Math.max(...k); if (nej <= 5 && nej > 0 && k.filter((x) => x === 5).length < 2) KOS.push([q + r / 2, (r * Math.sqrt(3)) / 2]); }
export const H = 4.4, SACHTA = -2.3, CHODBA = 1.12, VRTY = Array.from({ length: 7 }, (_, i) => -1.45 + i * 0.62), CIL = 5; // úložiště: výška povrchu, šachta, chodba a vrty; do vrtu CIL jede náš kontejner
// cesta kontejneru: šachtou dolů, chodbou k vrtu a do vrtu; t je 0 až 1
export function kudy(t) { const a = Math.min(1, t / 0.6), b = Math.min(1, Math.max(0, (t - 0.6) / 0.3)), c = Math.max(0, (t - 0.9) / 0.1); return [SACHTA + (VRTY[CIL] - SACHTA) * b, H + 0.28 - (H + 0.28 - CHODBA) * a - (CHODBA - 0.57) * c, -0.2]; }
export const hloubka = (t) => 500 * Math.min(1, t / 0.6); // metrů pod povrchem

export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: 0, dosah: 5 }), { kamera, ovladani, pridej } = zaklad, S = dily(zaklad, barvy), { latka, skupina, valec, kvadr, M } = S, v = new Vector3(), mat4 = new Matrix4(), q0 = new Quaternion(), jedna = new Vector3(1, 1, 1);
  const kontejner = skupina(), uloziste = skupina(), zblizka = skupina(), pohledy = { kontejner, uloziste, zblizka }; let pohled = 'kontejner';
  const obe = (b, dalsi = {}) => latka(b, { side: DoubleSide, ...dalsi }), litina = obe(0x8b97a3, { roughness: 0.5, metalness: 0.3 }), rez = obe(0x5d6b79, { roughness: 0.7 }), palivo = latka(barvy.jadro, { emissive: 0xff8a00, emissiveIntensity: 0.25 }), jil = obe(0xc9a77c, { roughness: 0.95 }), rezJil = obe(0xb08d61, { roughness: 0.95 }), skala = obe(0x9aa3ad, { roughness: 0.95 }), rezSkala = obe(0x818b96, { roughness: 0.95 }), tmavy = latka(0x2b3a4b);
  function nadoba(g, profil, pul, m, mr) { const b = profil.map((q) => new Vector2(...q)); pridej(g, new LatheGeometry([...b, b[0]], 72, st(pul), st(360 - 2 * pul)), m); for (const u of [pul, 360 - pul]) { const c = pridej(g, new ShapeGeometry(new Shape(b)), mr); c.rotation.y = st(u - 90); } }
  const svazek = (g, body, r, vys, y) => { const m = new InstancedMesh(new CylinderGeometry(r, r, vys, 6), palivo, body.length); body.forEach(([x, z], i) => m.setMatrixAt(i, mat4.compose(v.set(x, y, z), q0, jedna))); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; g.add(m); return m; };

  // ---------- 1 kontejner na použité palivo, vysoký 4,2 m a široký 2,66 m ----------
  const REZ = 58; nadoba(kontejner, [[0, 0], [1.24, 0], [1.24, 3.86], [0.9, 3.86], [0.9, 0.36], [0, 0.36]], REZ, litina, rez); for (let i = 0; i < 13; i++) nadoba(kontejner, [[1.23, 0.42 + i * 0.25], [1.33, 0.44 + i * 0.25], [1.33, 0.5 + i * 0.25], [1.23, 0.52 + i * 0.25]], REZ, litina, rez);
  const clanky = svazek(kontejner, KOS.map(([x, z]) => [x * 0.152, z * 0.152]), 0.079, 3.0, 1.9);
  const vika = [[0.88, 3.5, 0.14], [0.98, 3.7, 0.14], [1.24, 3.9, 0.16]].map(([r, y, h], i) => { const g = skupina(kontejner); valec(g, r, h, [0, 0, 0], i === 2 ? litina : M.kov); g.userData.y = y + h / 2; for (let j = 0; j < 12; j++) valec(g, 0.035, h + 0.06, [(r - 0.09) * Math.cos(st(j * 30 + 15)), 0, (r - 0.09) * Math.sin(st(j * 30 + 15))], tmavy); return g; });
  const clovek = skupina(kontejner), obleceni = latka(0x1d55b0); clovek.position.set(2.35, 0, 0.7); { const t = pridej(clovek, new CapsuleGeometry(0.2, 0.42, 8, 20), obleceni); t.position.y = 1.13; for (const s of [-1, 1]) { valec(clovek, 0.085, 0.82, [s * 0.1, 0.41, 0], tmavy); const r = valec(clovek, 0.055, 0.62, [s * 0.27, 1.08, 0], obleceni); r.rotation.z = s * 0.14; } const hl = pridej(clovek, new SphereGeometry(0.14, 24, 18), latka(0xe8b98e)); hl.position.y = 1.62; }

  // ---------- 2 úložiště: přední stěna z jednoho tvaru se šachtou, chodbou a vrty, za ní plná skála ----------
  const W = 3.3, HL = 0.55, obrys = [[-W, 0], [W, 0], [W, H - 0.45], [SACHTA + 0.2, H - 0.45], [SACHTA + 0.2, 1.35], [2.75, 1.35], [2.75, 0.9]]; for (const x of [...VRTY].reverse()) obrys.push([x + 0.16, 0.9], [x + 0.16, 0.22], [x - 0.16, 0.22], [x - 0.16, 0.9]); obrys.push([SACHTA - 0.2, 0.9], [SACHTA - 0.2, H - 0.45], [-W, H - 0.45]);
  const celo = pridej(uloziste, new ExtrudeGeometry(new Shape(obrys.map((q) => new Vector2(...q))), { depth: HL, bevelEnabled: false }), skala); celo.position.z = -HL; kvadr(uloziste, [2 * W, H - 0.45, 2.2], [0, (H - 0.45) / 2, -HL - 1.1], rezSkala);
  for (const [y, h, b] of [[H - 0.28, 0.34, 0xb98f63], [H - 0.055, 0.11, 0x8fb872]]) { const m = latka(b, { roughness: 1 }), z = -(2.2 + HL) / 2, l = SACHTA - 0.2 + W, p = W - SACHTA - 0.2; kvadr(uloziste, [l, h, 2.2 + HL], [-W + l / 2, y, z], m); kvadr(uloziste, [p, h, 2.2 + HL], [W - p / 2, y, z], m); kvadr(uloziste, [0.4, h, 2.2], [SACHTA, y, -HL - 1.1], m); }
  for (const [i, x] of VRTY.entries()) { kvadr(uloziste, [0.32, 0.68, 0.3], [x, 0.56, -0.39], jil); if (i !== CIL) valec(uloziste, 0.075, 0.46, [x, 0.57, -0.2], palivo); }
  const nas = valec(uloziste, 0.08, 0.46, [0, 0, 0], palivo); for (const s of [-1, 1]) for (const z of [-0.02, -0.62]) { const n = valec(uloziste, 0.032, 0.94, [SACHTA + s * 0.25, H + 0.45, z], tmavy); n.rotation.z = s * 0.17; } for (const [y, l] of [[0.34, 0.54], [0.64, 0.44]]) for (const z of [-0.02, -0.62]) kvadr(uloziste, [l, 0.04, 0.04], [SACHTA, H + y, z], tmavy); kvadr(uloziste, [0.44, 0.06, 0.7], [SACHTA, H + 0.92, -0.32], tmavy); valec(uloziste, 0.2, 0.05, [SACHTA + 0.2, H + 1.04, -0.2], latka(0x8b97a3), 'z'); kvadr(uloziste, [0.6, 0.36, 0.55], [SACHTA + 1.15, H + 0.18, -0.4], latka(0xdfe4ea)); kvadr(uloziste, [0.68, 0.07, 0.63], [SACHTA + 1.15, H + 0.39, -0.4], tmavy); { const a = new Vector3(SACHTA + 0.33, H + 1.19, -0.2), b = new Vector3(SACHTA + 1.05, H + 0.4, -0.2), n = valec(uloziste, 0.012, a.distanceTo(b), a.clone().add(b).multiplyScalar(0.5).toArray(), tmavy); n.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), a.clone().sub(b).normalize()); } valec(uloziste, 0.012, 1, [SACHTA, H + 0.5, -0.2], tmavy).visible = false;
  const lano = valec(uloziste, 0.012, 1, [SACHTA, 0, -0.2], tmavy);
  for (const [x, z] of [[-0.6, -1.0], [0.25, -1.5]]) { kvadr(uloziste, [0.44, 0.3, 0.4], [x, H + 0.15, z], latka(0xe9d2b8)); const s = pridej(uloziste, new ConeGeometry(0.38, 0.26, 4), latka(0xb5533c)); s.rotation.y = Math.PI / 4; s.position.set(x, H + 0.43, z); }
  for (const [x, z, k] of [[1.0, -0.6, 1], [1.45, -1.3, 1.2], [1.95, -0.7, 0.9], [2.4, -1.5, 1.15], [2.8, -0.9, 1], [-1.4, -2.0, 1.1], [-3.0, -1.9, 1]]) { valec(uloziste, 0.035 * k, 0.16 * k, [x, H + 0.08 * k, z], latka(0x7a5a3c)); for (const [y, r] of [[0.3, 0.2], [0.5, 0.15]]) { const c = pridej(uloziste, new ConeGeometry(r * k, 0.34 * k, 18), latka(0x4f8a57)); c.position.set(x, H + y * k, z); } }

  // ---------- 3 zblízka: palivo, ocelový obal, jíl a skála ----------
  const RZ = 62, vrstvy = { skala: skupina(zblizka), jil: skupina(zblizka), obal: skupina(zblizka) }; nadoba(vrstvy.skala, [[0, 0], [2.0, 0], [2.0, 3.3], [1.22, 3.3], [1.22, 0.45], [0, 0.45]], RZ, skala, rezSkala); nadoba(vrstvy.jil, [[0, 0.47], [1.2, 0.47], [1.2, 3.28], [0.68, 3.28], [0.68, 0.9], [0, 0.9]], RZ, jil, rezJil); nadoba(vrstvy.obal, [[0, 0.92], [0.66, 0.92], [0.66, 3.2], [0, 3.2], [0, 3.04], [0.52, 3.04], [0.52, 1.08], [0, 1.08]], RZ, litina, rez);
  svazek(vrstvy.obal, [[0, 0], ...Array.from({ length: 6 }, (_, i) => [0.3 * Math.cos(st(i * 60)), 0.3 * Math.sin(st(i * 60))])], 0.135, 1.86, 2.05);

  // ---------- stav a pohledy ----------
  const SMER = { kontejner: new Vector3(0.1, 0.24, 1).normalize(), uloziste: new Vector3(0.1, 0.2, 1).normalize(), zblizka: new Vector3(0.05, 0.42, 1).normalize() }, CILE = { kontejner: [0.35, 2.55, 0], uloziste: [0, 2.75, -0.6], zblizka: [0, 2.7, 0] }, MIRY = { kontejner: [3.0, 3.2, 1.3], uloziste: [3.15, 3.75, 0.4], zblizka: [3.2, 3.4, 1.6] };
  const vychozi = () => { const tan = Math.tan((kamera.fov * Math.PI) / 360), [vys, sir, pred] = MIRY[pohled]; zaklad.pohled(SMER[pohled], new Vector3(...CILE[pohled]), Math.max(vys / tan, sir / (tan * kamera.aspect)) + pred); };
  const kotvy = { stena: [-1.0, 1.5, 0.72], clanky: [0.2, 1.6, 0.72], clovek: [2.35, 1.75, 0.7], budova: [SACHTA - 0.3, H + 0.9, -0.5], sachta: [SACHTA - 0.12, 2.6, -0.1], chodba: [0.4, 1.3, 0], hloubka: [W, 2.4, 0], vrt: [VRTY[0], 0.35, -0.2] };
  const kotva = { viko: () => [0.75, vika[1].position.y, 0.45], skala: () => [-1.6, 1.4, 0.86], jil: () => [0.95, 1.6 + vrstvy.jil.position.y, 0.5], obal: () => [-0.55, 2.4 + vrstvy.obal.position.y, 0.3], palivo: () => [0.12, 1.9 + vrstvy.obal.position.y, 0.42] };
  let posun = 0;
  return {
    ovladani, vychozi, velikost(a, b) { zaklad.velikost(a, b); vychozi(); },
    pohled(novy) { pohled = novy; for (const [k, g] of Object.entries(pohledy)) g.visible = k === novy; vychozi(); },
    // posun 0 až 1: zvednutá víka, cesta kontejneru nebo rozložené vrstvy
    ukaz(t) {
      posun = t; vika.forEach((g, i) => { g.position.y = g.userData.y + t * (0.25 + i * 0.5); });
      const [x, y, z] = kudy(t); nas.position.set(x, y, z); const dol = y + 0.23, hor = H + 1.04; lano.visible = t < 0.6; lano.scale.y = hor - dol; lano.position.y = (hor + dol) / 2;
      vrstvy.jil.position.y = t * 1.1; vrstvy.obal.position.y = t * 2.5;
    },
    bod: (n) => zaklad.naPlatne(v.set(...(kotva[n]?.() || kotvy[n]))), natoceni: () => zaklad.natoceni(SMER[pohled]), prekresli() { S.cedule.forEach((c) => c()); }, kresli: () => zaklad.kresli(),
    // pro kontrolu: co je vidět a kde to je
    kontrola: () => ({ pohled, posun, clanku: clanky.count, vika: vika.map((g) => g.position.y), nas: nas.position.toArray(), lano: lano.visible, vrstvy: Object.fromEntries(Object.entries(vrstvy).map(([k, g]) => [k, g.position.y])), viditelne: Object.keys(pohledy).filter((k) => pohledy[k].visible) }),
  };
}
