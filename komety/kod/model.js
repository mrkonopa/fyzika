import { Mesh, Vector3, Points, BufferGeometry, BufferAttribute, PointsMaterial, SphereGeometry, MeshBasicMaterial, Line, LineBasicMaterial, Sprite, SpriteMaterial, CanvasTexture, AdditiveBlending, RingGeometry, TubeGeometry, CatmullRomCurve3 } from 'three';
import { zalozPlanetu } from '../../spolecne/kod/planeta3d.js';
import { naKouli } from '../../spolecne/kod/vesmir3d.js';
import { draha as drahaPlanety, poloha as kdePlaneta } from '../../spolecne/kod/drahy.js';
import { VRSTVY, POLOMER, povrch as tvarJadra, poloha, vRoce, obrys, vProstoru, zrnko, TLAKY, STARI, cinnost, plyn, HALLEY } from './vypocet.js';

export const MISTA = { hlava: { sirka: 18, delka: 12, vzd: 0.85 }, telo: { sirka: -8, delka: 172, vzd: 0.9 }, krk: { sirka: 42, delka: 78, vzd: 0.88 }, philae: { sirka: 4, delka: -14, vzd: 0.7 } };
const PRULET = Date.UTC(1986, 1, 9), ZRN = 90, PLYNU = 700, A = 1.5, B = 0.17; // A, B: kolik dílků modelu má 1 AU zblízka a u celé dráhy
const zaRok = (rok) => Date.UTC(1986, 1, 9) + (rok - HALLEY.posledni) * 365.25 * 86400000;

export function vytvorModel(platno) {
  const M = zalozPlanetu(platno, {
    polomer: POLOMER, barva: 0x8c8378, mapa: 'data/jadro.webp', svahy: 'data/jadro-n.webp', mista: MISTA, celo: [14, 62], vrstvy: VRSTVY, posuny: { prach: -2.7, led: 0.15, nitro: 3.1 }, rozlozeno: [0.2, 3],
    srovnani: [{ id: 'nic', km: 1, x: 0, mapa: 'data/jadro.webp', barva: 0x8c8378, den: 1 }], miraSrovnani: [2, 2],
    dalsi: {
      ohon: { smer: new Vector3(0, 1.15, 1), cil: [0, 0, 0.05], mira: [2.15, 2.9], pridej: 0.5, meze: [0.35, 1.3], uhly: [0.05, 1.45] },
      draha: { smer: new Vector3(0, 0.62, 1), cil: [-0.4, -0.2, 0.25], mira: [3.35, 5.9], pridej: 0.8, meze: [0.3, 1.3], uhly: [0.05, 1.5] },
    },
    ukaz(api, s) { const p = api.jaky(); if (p === 'ohon') ukazOhon(s.den, s.ohony); if (p === 'draha') ukazDrahu(s.rok); },
    kontrola: () => ({ ohon: { hlava: hlava.position.toArray(), prach: Array.from(prach.geometry.attributes.position.array.slice(0, prach.geometry.drawRange.count * 3)), plyn: Array.from(plynny.geometry.attributes.position.array.slice(0, 30)), videt: [plynny.visible, prach.visible], zeme: zeme.position.toArray(), A }, draha: { kometa: bodDrahy.position.toArray(), B, neptun: planety.neptun.position.toArray(), afel: vDraze(obrysHvezdny[200]).toArray() } }),
  });
  const { V, pohledy, kotvy, glob } = M, v = new Vector3(), q = new Vector3();

  // ---------- tvar jádra: každý bod koule se posune na povrch dvojitého tělesa ----------
  const naPovrchu = (d, osa) => { const [x, y, z] = osa ? [d.y, d.x, d.z] : [d.x, d.y, d.z]; return tvarJadra([x, y, z]) / POLOMER; };
  const zdeformuj = (koren, osa) => koren.traverse((m) => {
    if (!m.isMesh) return; m.updateMatrix();
    if (m.geometry.type === 'ShapeGeometry') { // plocha řezu dostane stejné dělení jako plášť, jinak by se po zdeformování protínaly
      const o = m.geometry.attributes.position, r = Array.from({ length: o.count }, (_, i) => Math.hypot(o.getX(i), o.getY(i))), ven = Math.max(...r), dov = Math.min(...r); m.geometry = new RingGeometry(dov > ven * 0.99 ? 0 : dov, ven, 128, 6); const q = m.geometry.attributes, u = q.uv; for (let i = 0; i < u.count; i++) u.setXY(i, q.position.getX(i), q.position.getY(i));
    }
    const p = m.geometry.attributes.position, n = m.geometry.attributes.normal, plocha = m.geometry.type === 'SphereGeometry', e = 0.004, d = new Vector3(), t1 = new Vector3(), t2 = new Vector3(), a = new Vector3(), b = new Vector3(), c = new Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i); const r = v.length(); if (!r) continue; d.copy(v).applyMatrix4(m.matrix).normalize(); const k = naPovrchu(d, osa); p.setXYZ(i, v.x * k, v.y * k, v.z * k);
      if (plocha) { // kolmice ze dvou sousedních bodů, na švu mapy proto není vidět spára
        t1.set(Math.abs(d.y) > 0.9 ? 1 : 0, Math.abs(d.y) > 0.9 ? 0 : 1, 0).cross(d).normalize(); t2.copy(d).cross(t1); a.copy(d).multiplyScalar(k); b.copy(d).addScaledVector(t1, e).normalize(); b.multiplyScalar(naPovrchu(b, osa)).sub(a); c.copy(d).addScaledVector(t2, e).normalize(); c.multiplyScalar(naPovrchu(c, osa)).sub(a); b.cross(c).normalize(); if (b.dot(d) < 0) b.negate(); n.setXYZ(i, b.x, b.y, b.z);
      }
    }
    p.needsUpdate = n.needsUpdate = true; m.geometry.computeBoundingSphere();
  });
  zdeformuj(pohledy.glob); zdeformuj(pohledy.vrstvy, true);
  for (const [k, m] of Object.entries(MISTA)) kotvy[k] = () => { const d = naKouli(m.sirka, m.delka, 1); return glob.localToWorld(d.multiplyScalar(2 * naPovrchu(d))); };
  const S = 2 / POLOMER, nahore = tvarJadra([1, 0, 0], true) / POLOMER, dole = tvarJadra([-1, 0, 0], true) / POLOMER;
  for (const w of VRSTVY) { const x = () => pohledy.vrstvy.children[VRSTVY.indexOf(w)].position.x; kotvy[`v-${w.id}`] = () => new Vector3(x(), w.id === 'nitro' ? -w.r * S * dole : ((w.r + w.r0) / 2) * S * nahore, 0); }

  // ---------- společné kousky ----------
  const zare = (stred, kraj) => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, stred); g.addColorStop(0.25, kraj); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new SpriteMaterial({ map: new CanvasTexture(c), blending: AdditiveBlending, depthWrite: false }); };
  const sprite = (kam, mat, d) => { const s = new Sprite(mat); s.scale.setScalar(d); kam.add(s); return s; }, cara = (kam, body, barva, sila = 1) => { const g = new BufferGeometry().setFromPoints(body), l = new Line(g, new LineBasicMaterial({ color: barva, transparent: true, opacity: sila })); kam.add(l); return l; };
  const trubka = (kam, body, barva, r, sila = 1) => { const m = new Mesh(new TubeGeometry(new CatmullRomCurve3(body), body.length * 2, r, 5), new MeshBasicMaterial({ color: barva, transparent: true, opacity: sila })); kam.add(m); return m; };
  const tecka = (kam, r, barva) => { const m = new Mesh(new SphereGeometry(r, 20, 14), new MeshBasicMaterial({ color: barva })); kam.add(m); return m; };
  const body = (kam, n, velikost) => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('color', new BufferAttribute(new Float32Array(n * 3), 3)); const p = new Points(g, new PointsMaterial({ size: velikost, sizeAttenuation: false, vertexColors: true, blending: AdditiveBlending, transparent: true, depthWrite: false })); p.frustumCulled = false; kam.add(p); return p; };
  let seme = 11; const nahoda = () => (seme = (seme * 16807) % 2147483647) / 2147483647;

  // ---------- ohon zblízka: rovina dráhy komety leží vodorovně, nejbližší bod míří k nám ----------
  const P = vProstoru([1, 0]), Q = vProstoru([0, 1]), W = [P[1] * Q[2] - P[2] * Q[1], P[2] * Q[0] - P[0] * Q[2], P[0] * Q[1] - P[1] * Q[0]], skal = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const zPlochy = ([x, y], h = 0) => new Vector3(y * A, h * A, x * A), zProstoru = (b) => zPlochy([skal(b, P), skal(b, Q)], skal(b, W));
  const O = pohledy.ohon; tecka(O, 0.075, 0xffd98a); sprite(O, zare('rgba(255,235,180,1)', 'rgba(255,190,70,.55)'), 0.62);
  for (const [k, b] of [['merkur', 0x5d6f8c], ['venuse', 0x5d6f8c], ['zeme', 0x6fb1e8], ['mars', 0x5d6f8c]]) trubka(O, drahaPlanety(k, PRULET, 160).map(zProstoru), b, k === 'zeme' ? 0.0065 : 0.0045, k === 'zeme' ? 0.95 : 0.8);
  trubka(O, Array.from({ length: 121 }, (_, i) => zPlochy(poloha(-160 + (i * 320) / 120).p)), 0xffffff, 0.006, 0.6);
  const zeme = tecka(O, 0.045, 0x8fc6f5), hlava = sprite(O, zare('rgba(255,255,255,1)', 'rgba(190,225,255,.5)'), 0.3), prach = body(O, ZRN * TLAKY.length, 2.2), plynny = body(O, PLYNU, 2), rozptyl = Array.from({ length: PLYNU }, () => [nahoda() ** 0.8, nahoda() + nahoda() - 1, nahoda() + nahoda() - 1]), chveni = Array.from({ length: ZRN * TLAKY.length }, () => [nahoda(), nahoda() - 0.5, nahoda() - 0.5]);
  function ukazOhon(den, co = 'oba') {
    const k = poloha(den), h = zPlochy(k.p), smer = h.clone().normalize(), sila = cinnost(k.r); hlava.position.copy(h); hlava.scale.setScalar(0.1 + 0.26 * Math.sqrt(sila)); zeme.position.copy(zProstoru(kdePlaneta('zeme', PRULET + den * 86400000)));
    const p = prach.geometry.attributes.position, b = prach.geometry.attributes.color; let n = 0;
    for (let i = 0; i < ZRN; i++) for (let j = 0; j < TLAKY.length; j++) { // prach vypuštěný v posledních 60 dnech
      const c = chveni[i * TLAKY.length + j], t = ((i + c[0]) / ZRN) * STARI, z = zrnko(den, t, TLAKY[j] + c[1] * 0.058), s = cinnost(poloha(den - t).r) * (1 - t / STARI) * (1 - 0.5 * (j / TLAKY.length)) * 0.5; if (s < 0.004) continue;
      v.copy(zPlochy(z, c[2] * 0.0006 * t)); p.setXYZ(n, v.x, v.y, v.z); b.setXYZ(n, s, s * 0.82, s * 0.5); n++;
    }
    prach.geometry.setDrawRange(0, n); p.needsUpdate = b.needsUpdate = true; prach.visible = co !== 'plyn';
    const g = plynny.geometry.attributes.position, e = plynny.geometry.attributes.color, L = plyn(k.r) * A; q.set(-smer.z, 0, smer.x);
    for (let i = 0; i < PLYNU; i++) { const [u, x, y] = rozptyl[i], s = (0.35 + 0.65 * Math.sqrt(sila)) * (1 - u) ** 1.3 * 0.34; g.setXYZ(i, h.x + smer.x * u * L + q.x * x * 0.07 * (0.15 + u), h.y + y * 0.07 * (0.15 + u), h.z + smer.z * u * L + q.z * x * 0.07 * (0.15 + u)); e.setXYZ(i, s * 0.3, s * 0.68, s); }
    g.needsUpdate = e.needsUpdate = true; plynny.visible = co !== 'prach' && L > 0;
  }
  kotvy['o-slunce'] = () => new Vector3(0, 0, 0); kotvy['o-kometa'] = () => hlava.position.clone(); kotvy['o-zeme'] = kotvy['o-zeme2'] = () => zeme.position.clone();

  // ---------- celá dráha: rovina planet leží vodorovně, nejvzdálenější bod je vlevo ----------
  const D = V.skupina(pohledy.draha), afel = vProstoru([-1, 0]), nat = Math.PI - Math.atan2(afel[1], afel[0]), cn = Math.cos(nat), sn = Math.sin(nat), vDraze = ([x, y, z]) => new Vector3((x * cn - y * sn) * B, z * B, -(x * sn + y * cn) * B), obrysHvezdny = obrys(400).map(vProstoru);
  tecka(D, 0.05, 0xffd98a); sprite(D, zare('rgba(255,235,180,1)', 'rgba(255,190,70,.5)'), 0.42);
  const planety = Object.fromEntries([['zeme', 0x6fb1e8, 0.03], ['jupiter', 0xd9b48a, 0.07], ['saturn', 0xd8c08a, 0.065], ['uran', 0x9fd6dc, 0.055], ['neptun', 0x5c86e0, 0.055]].map(([k, b, r]) => { trubka(D, drahaPlanety(k, PRULET, 160).map(vDraze), b, 0.008, 0.75); return [k, tecka(D, r, b)]; }));
  trubka(D, obrysHvezdny.map(vDraze), 0xffd23f, 0.012); const bodDrahy = sprite(D, zare('rgba(255,255,255,1)', 'rgba(255,240,190,.6)'), 0.34), ocas = body(D, 160, 2);
  function ukazDrahu(rok) {
    const k = vRoce(rok), b = vDraze(vProstoru(k.p)), s = b.clone().normalize(), sila = cinnost(k.r); bodDrahy.position.copy(b); for (const [x, m] of Object.entries(planety)) m.position.copy(vDraze(kdePlaneta(x, zaRok(rok))));
    const g = ocas.geometry.attributes.position, e = ocas.geometry.attributes.color; for (let i = 0; i < 160; i++) { const u = i / 160, w = Math.sqrt(sila) * (1 - u) * 0.8; g.setXYZ(i, b.x + s.x * u * 0.55, b.y + s.y * u * 0.55, b.z + s.z * u * 0.55); e.setXYZ(i, w * 0.6, w * 0.8, w); } g.needsUpdate = e.needsUpdate = true; ocas.visible = sila > 0;
  }
  kotvy['h-slunce'] = () => new Vector3(0, 0, 0); kotvy['h-kometa'] = () => bodDrahy.position.clone(); for (const k of ['jupiter', 'saturn', 'uran', 'neptun']) kotvy[`h-${k}`] = () => planety[k].position.clone();
  return M;
}
