import { Mesh, Vector3, Vector2, Quaternion, RingGeometry, IcosahedronGeometry, CylinderGeometry, SphereGeometry, BoxGeometry, MeshBasicMaterial, DoubleSide } from 'three';
import { zalozPlanetu, jemne } from '../../spolecne/kod/planeta3d.js';
import { srafy, miska } from '../../spolecne/kod/vesmir3d.js';
import { PLANETY, REZY, vPomeru } from './vypocet.js';

const rad = Math.PI / 180, MAPY = Object.fromEntries(PLANETY.map((p) => [p.id, `../${p.sk === 'kamenne' ? 'vesmir' : p.id}/data/${p.id}.webp`]));
const BARVA = { merkur: 0x9b938a, venuse: 0xc98a4a, zeme: 0x2f5f9f, mars: 0xb5603a, jupiter: 0xc9a27c, saturn: 0xd8c48c, uran: 0xa9dfe2, neptun: 0x5f97d6 };
const X = { merkur: -7.75, venuse: -7.25, zeme: -6.65, mars: -6.2, jupiter: -4.1, saturn: 1, uran: 5.1, neptun: 6.75 }, SKLON = { merkur: 0, venuse: 3, zeme: 23.4, mars: 25.2, jupiter: 3.1, saturn: 0, uran: 98, neptun: 28.3 };
const NATOCENI = { merkur: 0, venuse: 60, zeme: -90, mars: 90, jupiter: 120, saturn: 0, uran: 0, neptun: 0 }, PRSTENCE = [74000 / 60268, 140600 / 60268];
// kam se kamera dívá, když se vybere skupina: [x, y], polovina výšky a šířky záběru
export const ZABERY = { vse: [[-0.23, -0.4], [2.5, 7.75]], kamenne: [[-6.96, -0.05], [0.42, 1.08]], plynni: [[-0.75, -0.25], [2.2, 5.15]], ledovi: [[5.95, -0.12], [0.95, 1.75]] };
const R = 1.7, REZ_X = { zeme: -4.15, jupiter: 0, neptun: 4.15 }, OTEVRENI = -1.08;

export function vytvorModel(platno) {
  const zaber = { smer: new Vector3(0, 0.07, 1), cil: [...ZABERY.vse[0], 0], mira: ZABERY.vse[1], pridej: 0.6, meze: [0.5, 1.4] };
  const M = zalozPlanetu(platno, {
    polomer: 1, barva: BARVA.zeme, mapa: MAPY.zeme, mista: {}, celo: [0, 0], vrstvy: [{ id: 'nic', r: 1, r0: 0, barva: 0x555555, jiste: true }], posuny: { nic: 0 }, rychlost: 1,
    srovnani: PLANETY.map((p) => ({ id: p.id, km: p.prumer, x: X[p.id], mapa: MAPY[p.id], barva: BARVA[p.id], naklon: SKLON[p.id], den: p.den, natoceni: NATOCENI[p.id] })), miraSrovnani: zaber.mira,
    dalsi: { srovnani: zaber, rezy: { smer: new Vector3(0, 0.12, 1), mira: [2.15, 6.2], pridej: 0.8, meze: [0.4, 1.3], svetlo: [-0.45, 0.4], okoli: 0.8 }, pas: { smer: new Vector3(0.12, 0.1, 1), mira: [2.6, 4.4], pridej: 0.5, meze: [0.7, 1.2] } },
    ukaz(api, s) { if (api.jaky() === 'rezy') ukazRezy(s); if (api.jaky() === 'pas') ukazPas(s.pas); },
    kontrola: (api) => ({ skupina: vybrana, cil: api.ovladani.target.toArray(), vzdalenost: api.kamera.position.distanceTo(api.ovladani.target), prsten: PRSTENCE.map((q) => q * api.telesa.saturn.r), rezy: Object.fromEntries(Object.entries(rezy).map(([k, q]) => [k, { meritko: q.g.scale.x, otevreno: q.otevreno, vrstev: REZY[k].length }])), kameny: { videt: kameny.filter((m) => m.visible).length, celkem: kameny.length, krat: posledniPas }, cas: casPasu }),
  });
  const { V, pohledy, kotvy, telesa } = M;

  // ---------- prstence Saturnu se stínem planety ----------
  {
    const { g, r } = telesa.saturn, geo = new RingGeometry(PRSTENCE[0] * r, PRSTENCE[1] * r, 200, 1), p = geo.attributes.position, uv = geo.attributes.uv, mat = new MeshBasicMaterial({ color: 0xffffff, side: DoubleSide, transparent: true, depthWrite: false, opacity: 0 }), uS = { value: new Vector3(0, 1, 0) }, q = new Quaternion();
    for (let i = 0; i < p.count; i++) uv.setXY(i, (Math.hypot(p.getX(i), p.getY(i)) / r - PRSTENCE[0]) / (PRSTENCE[1] - PRSTENCE[0]), 0.5);
    geo.rotateX(-Math.PI / 2); const prsten = new Mesh(geo, mat); g.add(prsten); g.rotation.x = 26.7 * rad;
    mat.onBeforeCompile = (s) => {
      s.uniforms.uS = uS; s.vertexShader = `varying vec3 vP;\n${s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vP = position;')}`;
      s.fragmentShader = `varying vec3 vP; uniform vec3 uS;\n${s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>\n float b = dot(vP, uS); if (b < 0.0 && length(vP - b * uS) < ${r.toFixed(4)}) diffuseColor.rgb *= 0.06;`)}`;
    };
    prsten.onBeforeRender = () => { uS.value.copy(V.slunce.position).sub(V.slunce.target.position).normalize().applyQuaternion(prsten.getWorldQuaternion(q).invert()); };
    V.textura('../saturn/data/prstence.webp', true, (t) => { mat.map = t; mat.opacity = 1; mat.needsUpdate = true; });
  }

  // ---------- přiblížení na skupinu planet ----------
  let vybrana = 'vse', cesta = null; const smer = new Vector3(), odkud = new Vector3(), kam = new Vector3();
  const nastav = (k) => { vybrana = k; [zaber.cil[0], zaber.cil[1]] = ZABERY[k][0]; zaber.mira = ZABERY[k][1]; }, dalka = () => V.odstup(...zaber.mira) + (vybrana === 'vse' ? 0.6 : 0.15);
  M.vyber = (k, hned) => { if (k === vybrana && !cesta) return; nastav(k); if (hned) { cesta = null; M.vychozi(); return; } cesta = { od: M.ovladani.target.clone(), a: M.kamera.position.distanceTo(M.ovladani.target), t: 0 }; };
  M.krokZaberu = (dt, hned) => {
    if (!cesta) return false; cesta.t = hned ? 1 : Math.min(1, cesta.t + dt / 1.5); const e = jemne(cesta.t), b = dalka(), d = cesta.a * (b / cesta.a) ** e;
    smer.copy(M.kamera.position).sub(M.ovladani.target).normalize(); odkud.copy(cesta.od); kam.set(...zaber.cil); M.ovladani.minDistance = 0.1; M.ovladani.maxDistance = 200; M.ovladani.target.copy(odkud).lerp(kam, (cesta.a - d) / (cesta.a - b || 1) || e); M.kamera.position.copy(M.ovladani.target).addScaledVector(smer, d);
    if (cesta.t === 1) { cesta = null; M.ovladani.target.copy(kam); M.kamera.position.copy(kam).addScaledVector(smer, b); M.ovladani.minDistance = b * 0.5; M.ovladani.maxDistance = b * 1.4; } M.ovladani.update(); return !!cesta;
  };
  M.leti = () => !!cesta;

  // ---------- řezy: Země, Jupiter a Neptun ----------
  const rezy = Object.fromEntries(Object.entries(REZY).map(([id, vrstvy]) => {
    const g = V.skupina(pohledy.rezy), otoc = V.skupina(g), povrch = V.obrazek(MAPY[id], V.latka(BARVA[id])), vnitrek = V.skupina(otoc); g.position.x = REZ_X[id]; otoc.rotation.y = OTEVRENI - Math.atan(REZ_X[id] / 18); // stejný pohled na všechny tři
    for (const q of vrstvy) { const rez = q.jiste ? V.latka(q.barva) : V.latka(0xffffff, { map: srafy(q.barva) }); if (!q.jiste) rez.map.repeat.set(q.r0 ? 5 : 8, q.r0 ? 5 : 8); if (q.r0) miska(vnitrek, q.r * R, q.r0 * R, q.povrch ? povrch : rez, rez); else V.koule(vnitrek, q.r * R, rez, 64); }
    const cela = V.koule(otoc, R, povrch, 96), viko = miska(otoc, R, R * 0.985, povrch, V.latka(vrstvy[0].barva), false);
    vrstvy.forEach((q, i) => { const u = [[0.5, 0.2, -0.12, -0.9], [0.62, 0.32, 0, -0.75], [0.62, 0.05, -0.2]][['zeme', 'jupiter', 'neptun'].indexOf(id)][i], ro = ((q.r + q.r0) / 2) * R; kotvy[`${id}-${q.id}`] = () => otoc.localToWorld(new Vector3(0, ro * Math.sin(u), -ro * Math.cos(u))); });
    kotvy[`r-${id}`] = () => new Vector3(REZ_X[id], -R * g.scale.x, 0);
    return [id, { g, cela, viko, vnitrek, otevreno: 0 }];
  }));
  function ukazRezy({ otevreno = 0, real = 0 }) {
    ['zeme', 'jupiter', 'neptun'].forEach((id, i) => { const q = rezy[id], o = Math.max(0, Math.min(1, otevreno - i)), e = jemne(o); q.otevreno = o; q.cela.visible = !o; q.vnitrek.visible = o > 0; q.viko.visible = o > 0 && o < 1; q.viko.position.set(e * 2.4, e * 1.1, 0); q.viko.scale.setScalar(Math.max(0.001, 1 - e)); q.g.scale.setScalar(1 + (vPomeru(id) - 1) * jemne(real)); });
  }

  // ---------- pás planetek: jako ve filmu, nebo doopravdy ----------
  let seme = 11, casPasu = 0, posledniPas = 1; const nahoda = () => (seme = (seme * 16807) % 2147483647) / 2147483647, G = pohledy.pas, v = new Vector3();
  const tvary = [0, 1, 2, 3].map((n) => { const g = new IcosahedronGeometry(1, 3), p = g.attributes.position, sc = [1 + 0.35 * nahoda(), 0.8, 0.75 + 0.3 * nahoda()]; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + 0.2 * Math.sin(3.1 * v.x + n * 2) * Math.cos(2.7 * v.y - n) + 0.12 * Math.sin(5.3 * v.z + 4 * v.x + n * 5) + 0.05 * Math.sin(11 * v.y + 9 * v.z); p.setXYZ(i, v.x * k * sc[0], v.y * k * sc[1], v.z * k * sc[2]); } g.computeVertexNormals(); return g; });
  const latky = [0x8d8378, 0x9c7f66, 0x6f6a66].map((b) => V.latka(b, { flatShading: true }));
  const kameny = Array.from({ length: 150 }, (_, i) => { const m = new Mesh(tvary[i % 4], latky[i % 3]), r = i ? 0.1 + 0.32 * nahoda() ** 2 : 0.55; m.scale.setScalar(r); m.userData = { p: i ? new Vector3((nahoda() * 2 - 1) * 6.5, (nahoda() * 2 - 1) * 3.4, -7 + 9.5 * nahoda()) : new Vector3(1.9, -0.35, 0), o: [nahoda() - 0.5, nahoda() - 0.5].map((x) => x * 0.9), u: [nahoda() * 6, nahoda() * 6] }; const q = m.userData.p; if (i && q.z > -1.6 && Math.abs(q.y) < 0.75 && q.x < 0.6) q.y += Math.sign(q.y || 1) * 1.1; if (i && Math.hypot(q.x - 1.9, q.y + 0.35) < 1.1 && q.z > -1.5) q.z -= 3.5; G.add(m); return m; });
  // sonda podle Pioneeru 10: velká miska k Zemi, tělo a tyče s přístroji; velikost není ve správném poměru
  const sonda = V.skupina(G), bila = V.latka(0xe9edf2, { side: DoubleSide }), zlata = V.latka(0xd9a441), seda = V.latka(0x8d99ab), dil3 = (geo, mat, x, y, z, rz = 0) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); m.rotation.z = rz; sonda.add(m); return m; };
  dil3(new SphereGeometry(0.62, 40, 12, 0, Math.PI * 2, 0, 0.72), bila, 0.36, 0, 0, Math.PI / 2); dil3(new CylinderGeometry(0.2, 0.2, 0.24, 6), zlata, 0, 0, 0, Math.PI / 2); dil3(new CylinderGeometry(0.012, 0.012, 0.4, 8), seda, -0.34, 0, 0, Math.PI / 2); dil3(new CylinderGeometry(0.05, 0.05, 0.08, 16), bila, -0.54, 0, 0, Math.PI / 2);
  for (const [dy, dz] of [[0.95, 0], [-0.5, 0.75]]) { const t = dil3(new CylinderGeometry(0.014, 0.014, 1, 8), seda, 0.02, dy / 2, dz / 2); t.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), v.set(0, dy, dz).normalize()); t.scale.y = Math.hypot(dy, dz); dil3(new BoxGeometry(0.12, 0.2, 0.12), seda, 0.02, dy, dz); }
  sonda.rotation.set(0.25, 0.42, 0);
  const UHYB = new Vector2();
  function ukazPas(k = 0) {
    const e = jemne(k), krat = Math.exp(5 * e); posledniPas = krat;
    kameny.forEach((m, i) => { const { p, o, u } = m.userData; m.rotation.set(u[0] + o[0] * casPasu, u[1] + o[1] * casPasu, 0); if (i) { m.position.copy(p).multiplyScalar(krat); m.visible = m.position.length() < 22 && m.position.z < 5; } });
    kameny[0].position.copy(kameny[0].userData.p); UHYB.set(0.18 * Math.sin(casPasu * 0.5), 0.26 * Math.sin(casPasu * 0.83) * (1 - e)); sonda.position.set(-1.75 + UHYB.x, 0.15 + UHYB.y, 0); sonda.rotation.z = 0.12 * Math.cos(casPasu * 0.83) * (1 - e);
  }
  kotvy.sonda = () => sonda.position.clone().add(v.set(0, 0.95, 0)); kotvy.planetka = () => kameny[0].position.clone().add(v.set(0, -0.6, 0));
  { const otoc = M.otoc; M.otoc = (dt) => { if (M.jaky() === 'pas') casPasu += dt; else otoc(dt); }; }
  kotvy.skupina = () => new Vector3(-6.96, -0.16, 0);
  return M;
}
