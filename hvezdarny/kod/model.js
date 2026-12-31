import { Mesh, Group, Vector3, Color, SphereGeometry, CylinderGeometry, BoxGeometry, TorusGeometry, CircleGeometry, InstancedMesh, Matrix4, Matrix3, BufferGeometry, BufferAttribute, Points, LineSegments, ShaderMaterial, MeshBasicMaterial, DoubleSide, BackSide, AdditiveBlending } from 'three';
import { zalozPlanetu } from '../../spolecne/kod/planeta3d.js';
import { HVEZDY, SPOJNICE } from '../../spolecne/kod/hvezdy.js';
import { TADY, STERBINA, TUBUS, ZRCADLA, dilky, kObzoru, smerHvezdy, otoc, naSmer, kdeHvezda, vidiVen, POLARKA } from './vypocet.js';

const meze = (x) => Math.max(0, Math.min(1, x)), jemne = (x) => { const q = meze(x); return q * q * (3 - 2 * q); }, mix = (a, b, k) => a + (b - a) * k, rad = Math.PI / 180, TAU = 2 * Math.PI, SVISLE = new Vector3(0, 1, 0);
export const KDE = { ondrejov: 2.6, vlt: 9.6, keck: 20.9, elt: 48.5 }; // střed zrcadla od člověka v metrech
const VYSKA = { ondrejov: 1.3, vlt: 4.4, keck: 5.7, elt: 20.6 }, ZABER = { vse: [21.4, 37, 34], ondrejov: [1.72, 2.5], vlt: [5, 6], keck: [6.4, 7], elt: [23.6, 23] };
export const JASNE = 4.6; // nejslabší hvězda v modelu planetária

export function vytvorModel(platno) {
  const dalsi = {
    kopule: { smer: new Vector3(0.42, 0.5, 1), cil: [0.1, 0.3, 0], mira: [1.36, 1.72], pridej: 1, meze: [0.45, 1.5], okoli: 0.75 },
    velke: { smer: new Vector3(-0.12, 0.1, 1), cil: [34, 19.6, 0], mira: ZABER.vse.slice(0, 2), pridej: 1, meze: [0.03, 1.3], okoli: 0.95 },
    planetarium: { smer: new Vector3(0, 0.09, 1), cil: [0, 0.42, 0], mira: [0.68, 1.2], pridej: 1, meze: [0.45, 1.5], okoli: 0.9 },
  };
  const M = zalozPlanetu(platno, {
    polomer: 1, barva: 0x2a4a80, mapa: '../mesic/data/koule-zeme.webp', mista: {}, celo: [0, 0], vrstvy: [{ id: 'nic', r: 1, r0: 0, barva: 0x555555, jiste: true }], posuny: { nic: 0 }, rychlost: 1, srovnani: [], miraSrovnani: [1, 1], dalsi,
    ukaz(api, s) { ({ kopule: () => ukazKopule(s), velke: () => ukazVelke(s), planetarium: () => ukazPlanetarium(s) })[api.jaky()]?.(); },
    kontrola: () => ({
      kopule: { dalekohled: v.set(0, 1, 0).applyQuaternion(tubus.quaternion).toArray(), sterbina: strecha.rotation.y, uzaver: kridla[1].position.x, paprsek: paprsek.visible, delka: paprsek.scale.y },
      velke: Object.fromEntries(Object.entries(zrc).map(([k, g]) => [k, { dilku: g.userData.dilku, prumer: g.userData.prumer }])),
      planetarium: { polarka: v.fromArray(smerHvezdy(POLARKA.ra, POLARKA.de)).applyMatrix3(obzor.value).toArray(), hvezd: hvezdy.geometry.attributes.position.count },
    }),
  }), { V, pohledy, kotvy } = M, v = new Vector3();
  const plna = (c, dal) => new MeshBasicMaterial({ color: c, ...dal }), dej = (rodic, geo, mat, x = 0, y = 0, z = 0) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); rodic.add(m); return m; };
  const tyc = (rodic, a, b, r, mat) => { const d = b.clone().sub(a), m = dej(rodic, new CylinderGeometry(r, r, d.length(), 14), mat); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(SVISLE, d.normalize()); return m; };
  const lesk = (c, dal) => V.latka(c, { roughness: 0.35, metalness: 0.2, ...dal });
  const byl = {}; function zaber(k, klic, cil, mira) { // přejetí kamery na jiný výřez; co si člověk natočil sám, zůstane
    const p = dalsi[k]; if (byl[k] === klic) return; const prvni = byl[k] === undefined, stara = V.odstup(...p.mira) + p.pridej; byl[k] = klic; p.mira[0] = mira[0]; p.mira[1] = mira[1]; p.pridej = mira[2] ?? p.pridej;
    const o = M.ovladani, c = M.kamera, nova = V.odstup(...p.mira) + p.pridej, smer = c.position.clone().sub(o.target), d = prvni ? nova : (smer.length() / stara) * nova; p.cil[0] = cil[0]; p.cil[1] = cil[1]; p.cil[2] = cil[2];
    o.target.set(...cil); o.minDistance = 0; o.maxDistance = Infinity; c.position.copy(o.target).add(smer.setLength(d)); o.minDistance = nova * p.meze[0]; o.maxDistance = nova * p.meze[1]; o.update();
  }
  const clovek = (rodic, x, y, z, k = 1, b = 0xffd23f) => { const g = new Group(), m = plna(b); dej(g, new CylinderGeometry(0.24, 0.18, 1.35, 16), m, 0, 0.68); dej(g, new SphereGeometry(0.15, 16, 12), m, 0, 1.57); g.position.set(x, y, z); g.scale.setScalar(k); rodic.add(g); return g; };

  // ---------- hvězdárna: kopule se štěrbinou, dalekohled na ose rovnoběžné s osou Země; 1 jednotka = poloměr kopule ----------
  const gk = pohledy.kopule, zed = V.latka(0xe9e2d4), plech = lesk(0xdfe6ee, { side: DoubleSide }), kov = lesk(0x8794a6), tma = V.latka(0x26334d, { side: DoubleSide }), strecha = new Group(), uzaver = new Group(), STRED = 0.12; gk.add(strecha);
  dej(gk, new CylinderGeometry(3.1, 3.1, 0.04, 80), V.latka(0x2f5d3c), 0, -0.68); dej(gk, new CylinderGeometry(0.98, 0.98, 0.66, 80, 1, true), zed, 0, -0.33); dej(gk, new CylinderGeometry(0.95, 0.95, 0.66, 80, 1, true), V.latka(0x5a6378, { side: BackSide }), 0, -0.33); dej(gk, new TorusGeometry(0.99, 0.035, 12, 90).rotateX(Math.PI / 2), kov, 0, 0.01); dej(gk, new CylinderGeometry(0.95, 0.95, 0.02, 80), V.latka(0x7a5b43), 0, -0.3);
  dej(gk, new BoxGeometry(0.22, 0.4, 0.04), V.latka(0x7a4a2c), 0.5, -0.46, 0.86).rotation.y = 0.53; for (const u of [-0.5, -1.1, 1.25, 2.2, 3.6]) dej(gk, new BoxGeometry(0.16, 0.18, 0.03), V.latka(0xffd98a, { emissive: 0x6b4a10 }), 0.972 * Math.sin(u), -0.3, 0.972 * Math.cos(u)).rotation.y = u;
  clovek(gk, -0.75, -0.66, 1.15, 0.17);
  // plášť je koule s vodorovnou osou x: dvě čepičky po stranách, mezi nimi pás. Úhel v pásu: 0 = dopředu, 90° = nahoru. Štěrbinu zakrývají dvě křídla, která odjíždějí do stran.
  const PUL = Math.PI / 2, SIR = Math.asin(STERBINA), KONEC = 108 * rad, kus = (rodic, r, od, po, a, b, mat) => { const m = new Mesh(new SphereGeometry(r, 48, 24, PUL - b, b - a, od, po - od).rotateZ(-PUL), mat); rodic.add(m); return m; };
  kus(strecha, 1, 0.001, PUL - SIR, 0, Math.PI, plech); kus(strecha, 1, PUL + SIR, Math.PI - 0.001, 0, Math.PI, plech); kus(strecha, 1, PUL - SIR, PUL + SIR, KONEC, Math.PI, plech);
  const kridla = [-1, 1].map((s) => kus(uzaver, 1.02, s > 0 ? PUL - SIR - 0.03 : PUL, s > 0 ? PUL : PUL + SIR + 0.03, 0.02, KONEC + 0.05, lesk(0xb9c6d6, { side: DoubleSide }))); strecha.add(uzaver);
  for (const s of [-1, 1]) dej(strecha, new TorusGeometry(Math.sqrt(1 - STERBINA ** 2) + 0.006, 0.012, 8, 80, Math.PI).rotateY(PUL), kov, s * (STERBINA + 0.004));
  // dalekohled: podstavec, šikmá osa k Polárce, tubus
  const osaSm = v.fromArray(naSmer(0, TADY)).clone(), tubus = new Group(); tyc(gk, new Vector3(0, -0.3, -0.02), new Vector3(0, STRED - 0.1, -0.02), 0.09, kov); tyc(gk, new Vector3(0, STRED, 0).addScaledVector(osaSm, -0.24), new Vector3(0, STRED, 0).addScaledVector(osaSm, 0.26), 0.04, lesk(0x3b4a63)); gk.add(tubus); tubus.position.y = STRED;
  dej(tubus, new CylinderGeometry(TUBUS, TUBUS, 0.78, 40, 1, true), lesk(0xf5f7fa, { side: DoubleSide }), 0, 0.12); dej(tubus, new CylinderGeometry(TUBUS * 0.55, TUBUS * 0.45, 0.14, 28), lesk(0x3b4a63), 0, -0.33); for (const y of [-0.2, 0.1, 0.5]) dej(tubus, new TorusGeometry(TUBUS + 0.004, 0.01, 8, 40).rotateX(Math.PI / 2), lesk(0x3d63b8), 0, y); dej(tubus, new CircleGeometry(TUBUS - 0.004, 32).rotateX(-PUL), V.latka(0x9fd0ff, { emissive: 0x1b4a7a }), 0, 0.46);
  const paprsek = new Group(); gk.add(paprsek); const zare = dej(paprsek, new CylinderGeometry(TUBUS * 0.9, TUBUS * 0.9, 1, 32, 1, true).translate(0, 0.5, 0), plna(0xffe27a, { transparent: true, opacity: 0.34, side: DoubleSide, depthWrite: false })), hvezda = dej(gk, new SphereGeometry(0.045, 20, 14), plna(0xffe9a0)); dej(hvezda, new SphereGeometry(0.085, 20, 14), plna(0xffe27a, { transparent: true, opacity: 0.28, depthWrite: false }));
  const cil = new Vector3(), DAL = 1.95;
  function ukazKopule(s) {
    const h = kdeHvezda(s.cas), otevreno = jemne(s.otevr); cil.fromArray(naSmer(h.azimut, h.vyska)); tubus.quaternion.setFromUnitVectors(SVISLE, cil); strecha.rotation.y = Math.PI - s.kopAz * rad; kridla.forEach((m, i) => { m.position.x = (i ? 1 : -1) * otevreno * (STERBINA + 0.045); });
    const ven = otevreno > 0.97 && vidiVen(s.cas, s.kopAz), od = 0.52; hvezda.position.copy(cil).multiplyScalar(DAL); hvezda.position.y += STRED; paprsek.visible = otevreno > 0.6; paprsek.position.copy(cil).multiplyScalar(ven ? od : 0.985); paprsek.position.y += ven ? STRED : STRED * 0.9; paprsek.quaternion.copy(tubus.quaternion); paprsek.scale.y = ven ? DAL - od - 0.05 : DAL - 1.03; zare.material.color.setHex(ven ? 0xffe27a : 0xff7a5c);
    const q = s.pruhl; for (const m of [plech, ...kridla.map((x) => x.material)]) { m.transparent = q > 0.01; m.opacity = 1 - 0.78 * q; m.depthWrite = q < 0.01; }
  }
  kotvy['k-hvezda'] = () => v.copy(hvezda.position); kotvy['k-sterbina'] = () => strecha.localToWorld(v.set(STERBINA, Math.sin(62 * rad), Math.cos(62 * rad))); kotvy['k-osa'] = () => v.set(0, STRED, 0).addScaledVector(osaSm, 0.26); kotvy['k-dalekohled'] = () => v.copy(cil).multiplyScalar(0.42).setY(cil.y * 0.42 + STRED);

  // ---------- zrcadla největších dalekohledů vedle sebe: 1 jednotka = 1 metr ----------
  const gz = pohledy.velke, zrc = {}, sest = (r) => new CylinderGeometry(r, r, 0.12, 6).rotateX(PUL).rotateZ(Math.PI / 6), ZRC = [0xbcd6f2, 0xa9c8ea, 0xcfe2f7]; dej(gz, new BoxGeometry(72, 0.2, 16), V.latka(0x1c2a44), 33, -0.1, 0);
  for (const [k, z] of Object.entries(ZRCADLA)) {
    const g = new Group(); g.position.set(KDE[k], VYSKA[k], 0); g.rotation.x = -0.1; gz.add(g); zrc[k] = g; g.userData = { dilku: z.dilku || 1, prumer: z.d }; clovek(gz, KDE[k] - z.d / 2 - (k === 'ondrejov' ? 0.6 : 1.1), 0, 1.6);
    if (z.dilku) { const b = dilky(z, k === 'elt' ? 61 : 1), im = new InstancedMesh(sest(z.hrana * 0.975), lesk(0xffffff, { roughness: 0.3 }), b.length), m4 = new Matrix4(), c = new Color(); b.forEach(([x, y, r], i) => { im.setMatrixAt(i, m4.makeTranslation(x, y, (r * r) / (k === 'elt' ? 140 : 36))); im.setColorAt(i, c.setHex(ZRC[(i * 7) % 3])); }); g.add(im); }
    else { const m = dej(g, new CylinderGeometry(z.d / 2, z.d / 2, 0.16, 90).rotateX(PUL), lesk(ZRC[0], { roughness: 0.25 })); dej(g, new TorusGeometry(z.d / 2, 0.03 * Math.sqrt(z.d), 12, 100), kov, 0, 0, 0.08); dej(g, new CircleGeometry(z.d * 0.07, 40), plna(0x1c2a44), 0, 0, 0.09); m.renderOrder = 0; }
  }
  function ukazVelke(s) { const q = jemne(s.blizko), k = s.kdo, A = ZABER.vse; if (!k || k === 'vse') return zaber('velke', 'vse', [34, 19.6, 0], [A[0], A[1], 1]); const [a, b] = ZABER[k]; zaber('velke', `${k}${s.blizko}`, [mix(34, KDE[k], q), mix(19.6, VYSKA[k] - ({ elt: 1.6, ondrejov: 0.22 }[k] || 0), q), 0], [A[0] * (a / A[0]) ** q, A[1] * (b / A[1]) ** q, 1]); }
  for (const k of Object.keys(ZRCADLA)) kotvy[`z-${k}`] = () => v.set(KDE[k], k === 'elt' ? 0.05 : VYSKA[k] + ZRCADLA[k].d / 2 + 0.1, 0.4); kotvy['z-clovek'] = () => v.set(KDE.ondrejov - 1.6, 1.8, 1.6);

  // ---------- planetárium: kopule zevnitř, na ní skutečné hvězdy; bližší polovina je odříznutá ----------
  const gp = pohledy.planetarium, obzor = { value: new Matrix3() }, bod = { value: 1 };
  dej(gp, new SphereGeometry(1.012, 96, 48, 0, TAU, 0, PUL), plna(0x101b38, { side: BackSide })); dej(gp, new CylinderGeometry(1.012, 1.012, 0.16, 96, 1, true), V.latka(0x2b3a58, { side: BackSide }), 0, -0.08); dej(gp, new CylinderGeometry(1.012, 1.012, 0.02, 96), V.latka(0x39281f), 0, -0.17); dej(gp, new TorusGeometry(1.005, 0.008, 8, 120).rotateX(PUL), plna(0x5f7fb5), 0, 0);
  for (let r = 0; r < 3; r++) { const n = 9 + r * 4, R = 0.42 + r * 0.17; for (let i = 0; i < n; i++) { const u = (i / n) * TAU + 0.2, g = new Group(); g.position.set(R * Math.sin(u), -0.16, R * Math.cos(u)); g.rotation.y = u + Math.PI; dej(g, new BoxGeometry(0.075, 0.03, 0.07), V.latka(0xa83246), 0, 0.03); dej(g, new BoxGeometry(0.075, 0.09, 0.018), V.latka(0xc13b52), 0, 0.075, -0.036).rotation.x = -0.35; gp.add(g); } }
  dej(gp, new CylinderGeometry(0.035, 0.06, 0.16, 24), kov, 0, -0.09); const stroj = new Group(); gp.add(stroj); dej(stroj, new SphereGeometry(0.062, 32, 24), lesk(0x3a4660), 0, 0.04, 0); for (let i = 0; i < 40; i++) { const y = 1 - (2 * (i + 0.5)) / 40, r = Math.sqrt(1 - y * y), u = i * 2.39996; dej(stroj, new SphereGeometry(0.0065, 8, 6), plna(0xffe9a0), 0.061 * r * Math.cos(u), 0.04 + 0.061 * y, 0.061 * r * Math.sin(u)); }
  // hvězda se kreslí, jen když je nad obzorem a dívá se na ni zevnitř kopule
  const vrchol = 'uniform mat3 obzor; uniform float bod; attribute float vel; varying float sviti; varying float jas; void main() { vec3 q = obzor * position; vec4 w = modelMatrix * vec4(q, 1.0); sviti = min(q.y - 0.004, dot(cameraPosition - w.xyz, -normalize(q))); jas = vel; gl_Position = projectionMatrix * viewMatrix * w; gl_PointSize = bod * (2.6 + 8.4 * vel); }';
  const latka = (frag, dal) => new ShaderMaterial({ uniforms: { obzor, bod }, vertexShader: vrchol, fragmentShader: `varying float sviti; varying float jas; void main() { if (sviti < 0.0) discard; ${frag} }`, transparent: true, depthWrite: false, ...dal });
  const vyber = HVEZDY.filter((h) => h.m <= JASNE), geoH = new BufferGeometry(); geoH.setAttribute('position', new BufferAttribute(new Float32Array(vyber.flatMap((h) => smerHvezdy(h.ra, h.de))), 3)); geoH.setAttribute('vel', new BufferAttribute(new Float32Array(vyber.map((h) => meze((JASNE - h.m) / 5.5) ** 1.25)), 1));
  const hvezdy = new Points(geoH, latka('float r = length(gl_PointCoord - 0.5) * 2.0; if (r > 1.0) discard; gl_FragColor = vec4(1.0, 0.96, 0.86, (1.0 - r * r * r) * (0.72 + 0.28 * jas));', { blending: AdditiveBlending })); hvezdy.frustumCulled = false; gp.add(hvezdy);
  const useky = ['UMa', 'UMi', 'Cas', 'Ori', 'Cyg', 'Lyr', 'Leo', 'Boo', 'Gem', 'Tau', 'Aql', 'Peg', 'And', 'Aur', 'Per', 'Cep'].flatMap((k) => SPOJNICE[k].flatMap((l) => l.slice(1).flatMap((q, i) => [smerHvezdy(...l[i]), smerHvezdy(...q)]))), geoS = new BufferGeometry(); geoS.setAttribute('position', new BufferAttribute(new Float32Array(useky.flat()), 3)); geoS.setAttribute('vel', new BufferAttribute(new Float32Array(useky.length), 1));
  const spoje = new LineSegments(geoS, latka('gl_FragColor = vec4(0.56, 0.75, 1.0, 0.42);')); spoje.frustumCulled = false; gp.add(spoje);
  const svetla = Array.from({ length: 7 }, () => dej(gp, new CylinderGeometry(0.004, 0.002, 1, 8, 1, true).translate(0, 0.5, 0), plna(0xffe9a0, { transparent: true, opacity: 0.28, depthWrite: false }))), jasne = HVEZDY.slice(0, 60), pol = dej(gp, new TorusGeometry(0.035, 0.0045, 8, 40), plna(0xffd23f));
  function ukazPlanetarium(s) {
    const m = kObzoru(s.sirka, s.obloha); obzor.value.set(...m); bod.value = Math.max(0.8, (platno.clientHeight || 500) / 520) * Math.min(window.devicePixelRatio || 1, 2); const p = otoc(m, smerHvezdy(POLARKA.ra, POLARKA.de)); pol.position.set(...p); pol.lookAt(0, 0, 0); pol.visible = p[1] > -0.02;
    let i = 0; for (const h of jasne) { if (i === svetla.length) break; const d = otoc(m, smerHvezdy(h.ra, h.de)); if (d[1] < 0.12 || d[2] > 0.15) continue; const l = svetla[i++]; l.visible = true; l.position.set(0, 0.04, 0); v.set(d[0], d[1] - 0.04, d[2]); l.scale.y = v.length(); l.quaternion.setFromUnitVectors(SVISLE, v.normalize()); } for (; i < svetla.length; i++) svetla[i].visible = false;
    stroj.rotation.set(0, 0, 0); stroj.rotateX((s.sirka - 90) * rad); stroj.rotateY(s.obloha * rad);
  }
  kotvy['p-polarka'] = () => v.copy(pol.position); kotvy['p-sever'] = () => v.set(0, 0, -1); kotvy['p-stroj'] = () => v.set(0, 0.04, 0.06); kotvy['p-divaci'] = () => v.set(0.62, -0.1, 0.42);
  return M;
}
