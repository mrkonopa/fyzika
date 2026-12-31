import { Mesh, Group, Vector3, Color, CatmullRomCurve3, TubeGeometry, SphereGeometry, CylinderGeometry, ConeGeometry, TorusGeometry, BoxGeometry, LatheGeometry, IcosahedronGeometry, ShapeGeometry, Shape, Vector2, BufferGeometry, BufferAttribute, Points, PointsMaterial, CanvasTexture, MeshBasicMaterial, DoubleSide } from 'three';
import { zalozPlanetu } from '../../spolecne/kod/planeta3d.js';
import { RZ, PRVNI, naElipse, osa, perioda, PASY, silocara, pocitadlo, obeh, DEN, ROKY } from './vypocet.js';

const meze = (x) => Math.max(0, Math.min(1, x)), jemne = (x) => { const q = meze(x); return q * q * (3 - 2 * q); }, mix = (a, b, k) => a + (b - a) * k, rad = Math.PI / 180, TAU = 2 * Math.PI, SVISLE = new Vector3(0, 1, 0);
export const RODINA = { sputnik: -3.7, sputnik2: -1.1, explorer: 1.0, vanguard: 2.05, telstar: 3.1, cubesat: 4.2 }, OKO = 1.35; // kde družice stojí a jak vysoko mají střed, v metrech
const ZABER = { sputnik: [1.45, 1.6], sputnik2: [2.55, 1.9], explorer: [1.25, 0.8], vanguard: [0.5, 0.6], telstar: [0.62, 0.8], cubesat: [0.17, 0.25] }; // kolik je na výšku a na šířku vidět zblízka
const MIRY = { sputnik: { od: [4.4, 7.1, -3.6], do: [1.75, 3.5, -0.1] }, pasy: { od: [1.55, 2.0, 0], do: [4.6, 7.4, 0] }, dnes: { od: [1.5, 1.9, 0], do: [6.9, 7.2, 0] } }; // [výška, šířka, posun středu do strany]
export const TECKA = 10; // kolik družic znamená jedna tečka

export function vytvorModel(platno) {
  const dalsi = {
    sputnik: { smer: new Vector3(0.35, 0.28, 1), cil: [MIRY.sputnik.od[2], 0, 0], mira: MIRY.sputnik.od.slice(0, 2), pridej: 1, meze: [0.35, 1.4], okoli: 0.95 },
    rodina: { smer: new Vector3(0.05, 0.1, 1), cil: [-0.1, 1.85, 0], mira: [2.3, 5.6], pridej: 1, meze: [0.03, 1.3], okoli: 0.95 },
    drahy: { smer: new Vector3(0.35, 0.5, 1), cil: [0, 0, 0], mira: [1.65, 1.95], pridej: 0.8, meze: [0.4, 1.4] },
    pasy: { smer: new Vector3(0.25, 0.22, 1), cil: [0, 0, 0], mira: MIRY.pasy.od.slice(0, 2), pridej: 0.8, meze: [0.35, 1.4], okoli: 0.7 },
    visi: { smer: new Vector3(0, 0.8, 1), cil: [0, 0, 0], mira: [1.4, 1.6], pridej: 0.8, meze: [0.35, 1.4] },
    dnes: { smer: new Vector3(0.2, 0.42, 1), cil: [0, 0, 0], mira: MIRY.dnes.od.slice(0, 2), pridej: 0.8, meze: [0.35, 1.4] },
  };
  const M = zalozPlanetu(platno, {
    polomer: 1, barva: 0x2a4a80, mapa: '../zeme/data/zeme.webp', mista: {}, celo: [0, 0], vrstvy: [{ id: 'nic', r: 1, r0: 0, barva: 0x555555, jiste: true }], posuny: { nic: 0 }, rychlost: 1, srovnani: [], miraSrovnani: [1, 1],
    dalsi,
    ukaz(api, s) { ({ sputnik: () => ukazSputnik(s), rodina: () => ukazRodinu(s), drahy: () => ukazDrahy(s), pasy: () => ukazPasy(s), visi: () => ukazVisi(s), dnes: () => ukazDnes(s) })[api.jaky()]?.(); },
    kontrola: () => ({
      dily: Object.fromEntries(Object.entries(dily).map(([k, g]) => [k, g.position.toArray()])), rodina: { cil: dalsi.rodina.cil.slice(), mira: dalsi.rodina.mira.slice() },
      drahy: Object.fromEntries(Object.entries(obeznice).map(([k, o]) => [k, { r: o.telo.getWorldPosition(new Vector3()).length(), videt: o.obal.visible }])),
      pasy: { explorer: letec.getWorldPosition(new Vector3()).toArray(), vnitrni: pasV.visible, vnejsi: pasN.visible }, visi: { druzice: visac.getWorldPosition(new Vector3()).toArray(), misto: kolik.getWorldPosition(new Vector3()).toArray(), pod: pod.getWorldPosition(new Vector3()).toArray(), otoceni: gv.rotation.y },
      dnes: { tecek: roj.geometry.drawRange.count, vysky: vyskyTecek(roj.geometry.drawRange.count) },
    }),
  }), { V, pohledy, kotvy } = M, v = new Vector3();
  const plna = (c, dal) => new MeshBasicMaterial({ color: c, ...dal }), dej = (rodic, geo, mat, x = 0, y = 0, z = 0) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); rodic.add(m); return m; };
  const tyc = (rodic, a, b, r, mat) => { const d = b.clone().sub(a), m = dej(rodic, new CylinderGeometry(r, r, d.length(), 10), mat); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(SVISLE, d.normalize()); return m; };
  const zemekoule = (rodic) => V.koule(rodic, 1, M.povrch, 96), lesk = (c, dal) => V.latka(c, { roughness: 0.28, metalness: 0.35, ...dal });
  // plynulé přejetí kamery na jiný výřez; co si člověk natočil sám, zůstane
  const byl = {}; function zaber(k, klic, cil, mira) {
    const p = dalsi[k]; if (byl[k] === klic) return; const prvni = byl[k] === undefined, stara = V.odstup(...p.mira) + p.pridej; byl[k] = klic; p.mira[0] = mira[0]; p.mira[1] = mira[1]; p.pridej = mira[2] ?? p.pridej;
    const o = M.ovladani, c = M.kamera, nova = V.odstup(...p.mira) + p.pridej, smer = c.position.clone().sub(o.target), d = prvni ? nova : (smer.length() / stara) * nova; p.cil[0] = cil[0]; p.cil[1] = cil[1]; p.cil[2] = cil[2];
    o.target.set(...cil); o.minDistance = 0; o.maxDistance = Infinity; c.position.copy(o.target).add(smer.setLength(d)); o.minDistance = nova * p.meze[0]; o.maxDistance = nova * p.meze[1]; o.update();
  }
  const couvni = (k, x) => { const a = MIRY[k].od, b = MIRY[k].do, q = jemne(x); zaber(k, x, [mix(a[2], b[2], q), 0, 0], [a[0] * (b[0] / a[0]) ** q, a[1] * (b[1] / a[1]) ** q]); };

  // ---------- Sputnik 1 rozložený: osa leží vodorovně, předek vpravo; 1 jednotka = poloměr koule 29 cm ----------
  const gs = pohledy.sputnik, dily = {}, obal = lesk(0xd9dfe8, { side: DoubleSide }), kov = V.latka(0x8f99a8, { roughness: 0.5, metalness: 0.2 }), uvnitr = V.latka(0x6d7788, { side: DoubleSide });
  for (const k of ['predek', 'zadek', 'baterie', 'vysilac', 'vetrak']) { dily[k] = new Group(); gs.add(dily[k]); }
  const priruba = (g, s) => { const m = dej(g, new TorusGeometry(1.03, 0.045, 12, 90).rotateY(Math.PI / 2), kov, s * 0.03); for (let i = 0; i < 36; i++) { const u = (i / 36) * TAU; dej(g, new CylinderGeometry(0.022, 0.022, 0.07, 8).rotateZ(Math.PI / 2), uvnitr, s * 0.07, 1.03 * Math.cos(u), 1.03 * Math.sin(u)); } return m; };
  for (const [k, s] of [['predek', 1], ['zadek', -1]]) { const g = dily[k]; dej(g, new SphereGeometry(1, 72, 36, 0, TAU, 0, Math.PI / 2).rotateZ((-s * Math.PI) / 2), obal); dej(g, new SphereGeometry(0.965, 48, 24, 0, TAU, 0, Math.PI / 2).rotateZ((-s * Math.PI) / 2), uvnitr); priruba(g, s); }
  { const g = dily.predek; for (let i = 0; i < 4; i++) { const u = (i / 4) * TAU + Math.PI / 4, L = (i % 2 ? 2.9 : 2.4) / 0.29, od = new Vector3(0.55, 0.86 * Math.cos(u), 0.86 * Math.sin(u)), sm = new Vector3(-Math.cos(35 * rad), Math.sin(35 * rad) * Math.cos(u), Math.sin(35 * rad) * Math.sin(u)); tyc(g, od.clone().addScaledVector(sm, -0.12), od.clone().addScaledVector(sm, 0.5), 0.05, kov); tyc(g, od, od.clone().addScaledVector(sm, L), 0.022, lesk(0xe8edf4)); } }
  { const hrany = (r, n, d = 0) => Array.from({ length: n }, (_, i) => new Vector2(r * Math.cos((i / n) * TAU + d), r * Math.sin((i / n) * TAU + d))), g = dily.baterie, zl = V.latka(0xffb84d, { emissive: 0x4a2c05, side: DoubleSide, flatShading: true }); // osmihran s dírou jako velká matice
    for (const x of [-0.42, 0.42]) { const cel = new Shape(hrany(0.8, 8)); cel.holes.push(new Shape(hrany(0.36, 28))); dej(g, new ShapeGeometry(cel).rotateY(Math.PI / 2), zl, x); }
    dej(g, new CylinderGeometry(0.8, 0.8, 0.84, 8, 1, true).rotateZ(Math.PI / 2), zl); dej(g, new CylinderGeometry(0.36, 0.36, 0.84, 28, 1, true).rotateZ(Math.PI / 2), V.latka(0xa8701f, { side: DoubleSide })); }
  { const g = dily.vysilac, m = V.latka(0x5fb0ff, { emissive: 0x0b2c52 }); dej(g, new CylinderGeometry(0.3, 0.3, 0.8, 32).rotateZ(Math.PI / 2), m); for (const x of [-0.3, -0.1, 0.1, 0.3]) dej(g, new TorusGeometry(0.305, 0.02, 8, 40).rotateY(Math.PI / 2), V.latka(0x2a4f7d), x); for (const [y, z] of [[0.13, 0.1], [-0.13, 0.1], [0, -0.15]]) dej(g, new CylinderGeometry(0.05, 0.05, 0.16, 14).rotateZ(Math.PI / 2), V.latka(0xeaf2ff), 0.46, y, z); }
  { const g = dily.vetrak, m = V.latka(0x7be0a4, { emissive: 0x0f3a22, side: DoubleSide }); dej(g, new TorusGeometry(0.52, 0.05, 12, 60).rotateY(Math.PI / 2), m); dej(g, new CylinderGeometry(0.11, 0.11, 0.2, 24).rotateZ(Math.PI / 2), m); for (let i = 0; i < 6; i++) { const l = dej(new Group(), new BoxGeometry(0.02, 0.4, 0.2), m, 0, 0.28, 0), o = new Group(); l.rotation.y = 0.6; o.add(l); o.rotation.x = (i / 6) * TAU; g.add(o); } }
  const KAM = { predek: 1.9, zadek: -2.1, baterie: -0.35, vysilac: 0.75, vetrak: -1.25 };
  function ukazSputnik(s) { couvni('sputnik', s.rozl); const e = jemne(s.rozl); for (const [k, g] of Object.entries(dily)) g.position.x = KAM[k] * e + (k === 'vetrak' ? -0.62 * (1 - e) : 0); for (const k of ['baterie', 'vysilac', 'vetrak']) dily[k].visible = s.rozl > 0.02; }
  kotvy['s-obal'] = () => v.set(dily.predek.position.x + 0.55, 0.84, 0); kotvy['s-anteny'] = () => v.set(dily.predek.position.x + 0.55 - 1.7 * Math.cos(35 * rad), (0.86 + 1.7 * Math.sin(35 * rad)) * Math.SQRT1_2, (0.86 + 1.7 * Math.sin(35 * rad)) * Math.SQRT1_2); kotvy['s-baterie'] = () => v.set(dily.baterie.position.x, -0.76, 0.2); kotvy['s-vysilac'] = () => v.set(dily.vysilac.position.x + 0.1, 0.3, 0.1); kotvy['s-vetrak'] = () => v.set(dily.vetrak.position.x, -0.5, 0.15);

  // ---------- první družice vedle sebe ve skutečných velikostech: 1 jednotka = 1 metr ----------
  const gr = pohledy.rodina, clanek = V.latka(0x27407a, { roughness: 0.35, emissive: 0x0a1530 });
  dej(gr, new BoxGeometry(12.4, 0.04, 2.6), V.latka(0x1c2a44), -0.1, -0.02, -0.4);
  { const g = new Group(), m = plna(0xffd23f); dej(g, new CylinderGeometry(0.24, 0.18, 1.35, 16), m, 0, 0.68); dej(g, new SphereGeometry(0.15, 16, 12), m, 0, 1.57); g.position.set(-5.45, 0, 0); gr.add(g); }
  const stoj = (k) => { const g = new Group(); g.position.set(RODINA[k], OKO, 0); gr.add(g); return g; };
  { const g = stoj('sputnik'); dej(g, new SphereGeometry(0.29, 48, 32), lesk(0xe2e7ee)); dej(g, new TorusGeometry(0.297, 0.012, 8, 60), kov); for (let i = 0; i < 4; i++) { const u = (i / 4) * TAU + Math.PI / 4, L = i % 2 ? 2.9 : 2.4, od = new Vector3(0.25 * Math.cos(u), 0.25 * Math.sin(u), 0.15), sm = new Vector3(Math.sin(35 * rad) * Math.cos(u), Math.sin(35 * rad) * Math.sin(u), -Math.cos(35 * rad)); tyc(g, od, od.clone().addScaledVector(sm, L), 0.009, lesk(0xf2f5f9)); } }
  { const g = stoj('sputnik2'); g.position.y = 2; const m = lesk(0xc9d1dc); dej(g, new CylinderGeometry(0.32, 1, 3.3, 48), m, 0, -0.35); dej(g, new ConeGeometry(0.32, 0.7, 32), m, 0, 1.65); dej(g, new CylinderGeometry(1.01, 1.01, 0.12, 48), kov, 0, -1.94); dej(g, new CylinderGeometry(0.17, 0.17, 0.06, 24).rotateX(Math.PI / 2), V.latka(0x0f1a2e, { roughness: 0.2 }), 0, -0.75, 0.76).rotation.x = -0.2; for (const y of [-1.2, -0.2, 0.7]) dej(g, new TorusGeometry(1 - ((y + 2) / 3.3) * 0.68 + 0.004, 0.014, 8, 60).rotateX(Math.PI / 2), kov, 0, y); for (const s of [-1, 1]) tyc(g, new Vector3(s * 0.62, -0.1, 0.1), new Vector3(s * 0.98, 0.35, 0.1), 0.014, kov); }
  { const g = stoj('explorer'), b = lesk(0xf0f2f5), c = V.latka(0x272d38); dej(g, new CylinderGeometry(0.0825, 0.0825, 1.62, 32), b, 0, -0.1); dej(g, new ConeGeometry(0.0825, 0.33, 32), b, 0, 0.875); for (let i = 0; i < 8; i += 2) { const u = (i / 8) * TAU; dej(g, new BoxGeometry(0.035, 0.62, 0.012), c, 0.081 * Math.sin(u), 0.33, 0.081 * Math.cos(u)).rotation.y = u; } dej(g, new CylinderGeometry(0.085, 0.085, 0.05, 32), kov, 0, -0.05); dej(g, new CylinderGeometry(0.03, 0.075, 0.14, 24, 1, true), V.latka(0x5b5550, { side: DoubleSide }), 0, -0.97); for (let i = 0; i < 4; i++) { const u = (i / 4) * TAU + 0.5; tyc(g, new Vector3(0.08 * Math.cos(u), 0.02, 0.08 * Math.sin(u)), new Vector3(0.62 * Math.cos(u), 0.02, 0.62 * Math.sin(u)), 0.004, b); } }
  { const g = stoj('vanguard'); dej(g, new SphereGeometry(0.0825, 32, 24), lesk(0xe9edf3)); const osy = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map((q) => new Vector3(...q).applyAxisAngle(new Vector3(1, 0.4, 0).normalize(), 0.6)); for (const q of osy) { tyc(g, q.clone().multiplyScalar(0.08), q.clone().multiplyScalar(0.455), 0.0035, kov); } for (const q of [[1, 1, 1], [-1, 1, 1], [1, -1, 1], [-1, -1, 1], [0.1, 1, -1], [0, -1, -1]]) { const s = new Vector3(...q).normalize().applyAxisAngle(new Vector3(1, 0.4, 0).normalize(), 0.6), m = dej(g, new BoxGeometry(0.045, 0.045, 0.006), clanek); m.position.copy(s).multiplyScalar(0.081); m.lookAt(m.getWorldPosition(v.set(0, 0, 0)).clone().add(s.multiplyScalar(5))); } }
  { const g = stoj('telstar'), t = new IcosahedronGeometry(0.44, 3); dej(g, t, V.latka(0xdfe5ee, { roughness: 0.45, flatShading: true })); for (let i = 0; i < 46; i++) { const y = 1 - (2 * (i + 0.5)) / 46, r = Math.sqrt(1 - y * y), u = i * 2.39996; if (Math.abs(y) < 0.13) continue; const s = new Vector3(r * Math.cos(u), y, r * Math.sin(u)), m = dej(g, new BoxGeometry(0.105, 0.105, 0.012), clanek); m.position.copy(s).multiplyScalar(0.438); m.lookAt(m.getWorldPosition(v).clone().add(s.multiplyScalar(3))); } dej(g, new TorusGeometry(0.443, 0.03, 10, 72).rotateX(Math.PI / 2), kov); }
  { const g = stoj('cubesat'); dej(g, new BoxGeometry(0.1, 0.1, 0.1), kov); for (const [x, y, z, ry, rx] of [[0, 0, 0.051, 0, 0], [0.051, 0, 0, Math.PI / 2, 0], [-0.051, 0, 0, Math.PI / 2, 0], [0, 0.051, 0, 0, Math.PI / 2]]) for (const p of [-0.023, 0.023]) { const m = dej(g, new BoxGeometry(0.04, 0.084, 0.003), clanek), o = v.set(p, 0, 0).applyEuler(m.rotation.set(rx, ry, 0)); m.position.set(x + o.x, y + o.y, z + o.z); } for (const s of [-1, 1]) tyc(g, new Vector3(s * 0.045, 0.05, 0.045), new Vector3(s * 0.12, 0.17, 0.045), 0.0012, lesk(0xf2f5f9)); g.rotation.set(0.25, 0.5, 0); }
  function ukazRodinu(s) { const q = jemne(s.blizko), k = s.kdo; if (!k) return zaber('rodina', 'vse', [-0.1, 1.85, 0], [2.3, 5.6, 1]); const [a, b] = ZABER[k], y = k === 'sputnik2' ? 2 : OKO; zaber('rodina', `${k}${s.blizko}`, [mix(-0.1, RODINA[k], q), mix(1.85, y, q), 0], [2.3 * (a / 2.3) ** q, 5.6 * (b / 5.6) ** q, mix(1, 0.05, q)]); }
  for (const k of Object.keys(RODINA)) kotvy[`f-${k}`] = () => v.set(RODINA[k], { sputnik2: 0.02, sputnik: OKO - 0.29, explorer: OKO - 0.95, vanguard: OKO + 0.09, telstar: OKO - 0.44, cubesat: OKO + 0.07 }[k], 0); kotvy['f-clovek'] = () => v.set(-5.45, 1.72, 0);

  // ---------- dráhy prvních družic ve správném poměru k Zemi, družice zvětšené ----------
  const gd = pohledy.drahy, zemeD = zemekoule(gd), obeznice = {}, panel = V.latka(0x3d63b8, { emissive: 0x16285a }), svetly = V.latka(0xf0f3f8, { emissive: 0x555c68 });
  for (const [k, uzel, natoc, barva] of [['sputnik', -20, 150, 0xffd23f], ['explorer', 60, 20, 0xff8a70], ['vanguard', -75, -35, 0x7be0a4]]) {
    const d = PRVNI[k], T = perioda(osa(d)), obalka = new Group(), rovina = new Group(), body = Array.from({ length: 160 }, (_, i) => { const q = naElipse(d, (i / 160) * T); return new Vector3(q.x / RZ, 0, -q.y / RZ); }); obalka.rotation.y = uzel * rad; rovina.rotation.set(d.sklon * rad, natoc * rad, 0, 'XYZ'); obalka.add(rovina); gd.add(obalka);
    rovina.add(new Mesh(new TubeGeometry(new CatmullRomCurve3(body, true), 260, 0.009, 8, true), plna(barva))); const telo = new Group(); rovina.add(telo); if (k === 'explorer') { dej(telo, new CylinderGeometry(0.018, 0.018, 0.15, 14).rotateZ(Math.PI / 2), svetly); dej(telo, new ConeGeometry(0.018, 0.05, 14).rotateZ(-Math.PI / 2), svetly, 0.1); } else { dej(telo, new SphereGeometry(k === 'sputnik' ? 0.045 : 0.032, 24, 16), svetly); for (const [y, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) tyc(telo, new Vector3(0, 0, 0), new Vector3(-0.13, 0.045 * y, 0.045 * z), 0.005, svetly); }
    obeznice[k] = { obal: obalka, telo, d, T };
  }
  function ukazDrahy(s) { zemeD.rotation.y = 0.9 + ((s.minut * 60) / DEN) * TAU; Object.values(obeznice).forEach((o, i) => { o.obal.visible = s.kolik > i; const q = naElipse(o.d, s.minut * 60), w = naElipse(o.d, s.minut * 60 + 5); o.telo.position.set(q.x / RZ, 0, -q.y / RZ); o.telo.rotation.y = Math.atan2(w.y - q.y, w.x - q.x); }); }
  for (const k of Object.keys(obeznice)) kotvy[`d-${k}`] = () => obeznice[k].telo.getWorldPosition(v);

  // ---------- Explorer 1 a Van Allenovy pásy ----------
  const gp = pohledy.pasy; zemekoule(gp).rotation.y = 0.4;
  // řez pásem: nad rovníkem sahá přesně od nejnižší do nejvyšší výšky, k pólům se po siločarách zužuje
  const srpek = (od, po, nej) => { const A = (RZ + od) / RZ, B = (RZ + po) / RZ; return Array.from({ length: 81 }, (_, i) => { const f = (i / 80) * TAU, u = nej * rad * Math.sin(f), r = silocara((A + B) / 2 + ((B - A) / 2) * Math.cos(f), u); return new Vector2(r * Math.cos(u), r * Math.sin(u)); }); };
  const pas = ([od, po], barva, nej) => { const g = new Group(), b = srpek(od, po, nej), od_ = -55 * rad, L = TAU * 0.72, m = plna(barva, { transparent: true, opacity: 0.2, side: DoubleSide, depthWrite: false }), rez = plna(barva, { transparent: true, opacity: 0.62, side: DoubleSide, depthWrite: false }); dej(g, new LatheGeometry(b, 90, od_ + 100 * rad, L), m); for (const u of [od_ + 100 * rad, od_ + 100 * rad + L]) { const q = dej(g, new ShapeGeometry(new Shape(b)), rez); q.rotation.y = u - Math.PI / 2; } gp.add(g); return g; };
  const pasV = pas(PASY.vnitrni, 0xff7a5c, 37), pasN = pas(PASY.vnejsi, 0x6fb4ff, 57), rovinaE = new Group(), letec = new Group(), TE = perioda(osa(PRVNI.explorer)); gp.add(rovinaE); rovinaE.rotation.set(PRVNI.explorer.sklon * rad, 197 * rad, 0, 'XYZ'); rovinaE.add(letec);
  rovinaE.add(new Mesh(new TubeGeometry(new CatmullRomCurve3(Array.from({ length: 160 }, (_, i) => { const q = naElipse(PRVNI.explorer, (i / 160) * TE); return new Vector3(q.x / RZ, 0, -q.y / RZ); }), true), 260, 0.007, 8, true), plna(0xffd23f)));
  dej(letec, new CylinderGeometry(0.02, 0.02, 0.17, 14).rotateZ(Math.PI / 2), svetly); dej(letec, new ConeGeometry(0.02, 0.055, 14).rotateZ(-Math.PI / 2), svetly, 0.112);
  function ukazPasy(s) { couvni('pasy', s.daleko); const q = naElipse(PRVNI.explorer, s.misto * TE), w = naElipse(PRVNI.explorer, s.misto * TE + 5); letec.position.set(q.x / RZ, 0, -q.y / RZ); letec.rotation.y = Math.atan2(w.y - q.y, w.x - q.x); pasV.visible = s.pasy >= 1; pasN.visible = s.pasy >= 2; }
  const naRezu = (o, k) => { const b = (RZ + (PASY[o][0] + PASY[o][1]) / 2) / RZ, u = 45 * rad; return v.set(b * Math.sin(u) * k, 0, b * Math.cos(u) * k); };
  kotvy['p-explorer'] = () => letec.getWorldPosition(v); kotvy['p-vnitrni'] = () => naRezu('vnitrni', 1); kotvy['p-vnejsi'] = () => naRezu('vnejsi', 1);

  // ---------- družice nad rovníkem ve volitelné výšce ----------
  const gv = pohledy.visi, zemeV = zemekoule(gv), vnitrek = new Group(), visac = new Group(), kruhV = dej(gv, new TorusGeometry(1, 0.006, 8, 200).rotateX(Math.PI / 2), plna(0x7be0a4)), kolik = new Group(), pod = dej(gv, new SphereGeometry(0.03, 16, 12), plna(0x7be0a4)), paprsek = dej(gv, new CylinderGeometry(0.008, 0.008, 1, 8).rotateZ(Math.PI / 2).translate(0.5, 0, 0), plna(0x7be0a4, { transparent: true, opacity: 0.7 }));
  gv.add(vnitrek, visac); vnitrek.add(zemeV, kolik); dej(kolik, new CylinderGeometry(0.012, 0.012, 0.16, 10).rotateZ(Math.PI / 2), plna(0xff5a4d), 0.08); dej(kolik, new SphereGeometry(0.035, 16, 12), plna(0xff5a4d), 0.16); dej(visac, new BoxGeometry(0.07, 0.09, 0.07), svetly); for (const x of [-0.13, 0.13]) dej(visac, new BoxGeometry(0.008, 0.07, 0.15), panel, 0, 0, x);
  function ukazVisi(s) {
    const r = (RZ + s.vyska) / RZ, a = (s.hodin * 3600 * TAU) / obeh(s.vyska), z = (s.hodin * 3600 * TAU) / DEN, u0 = -1.15; zaber('visi', s.vyska, [0, 0, 0], [Math.max(1.35, r * 0.95), Math.max(1.7, r * 1.14)]);
    zemeV.rotation.y = 1.3; vnitrek.rotation.y = z + u0; kolik.position.set(1, 0, 0); visac.position.set(r * Math.cos(a + u0), 0, -r * Math.sin(a + u0)); visac.rotation.y = a + u0; kruhV.scale.set(r, 1, r); pod.position.set(1.005 * Math.cos(a + u0), 0, -1.005 * Math.sin(a + u0)); paprsek.position.copy(pod.position); paprsek.rotation.y = a + u0; paprsek.scale.x = r - 1; gv.rotation.y = -z * s.otoc; const m = Math.max(1, r / 2.6); visac.scale.setScalar(m); pod.scale.setScalar(Math.sqrt(m)); kolik.scale.setScalar(Math.sqrt(m));
  }
  kotvy['g-druzice'] = () => visac.getWorldPosition(v); kotvy['g-misto'] = () => kolik.localToWorld(v.set(0.16, 0, 0));

  // ---------- družice dnes: jedna tečka je TECKA družic, polohy náhodné, výšky přibližné ----------
  const gn = pohledy.dnes, zemeN = zemekoule(gn), CELKEM = Math.round(ROKY.at(-1).n / TECKA), draha = []; { let s = 11; const nah = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < CELKEM; i++) { const geo = i < 140 ? i % 3 === 1 : i % 160 === 7, gps = i < 140 ? i % 15 === 2 : i % 220 === 9, h = geo ? 35786 : gps ? 20200 : i > 230 && nah() < 0.72 ? 480 + 90 * nah() : 420 + 800 * nah() ** 1.6; draha.push({ h, r: (RZ + h) / RZ, sklon: geo ? 0 : gps ? 55 * rad : i > 230 ? [53, 53, 70, 97][Math.floor(nah() * 4)] * rad : nah() < 0.6 ? 98 * rad : nah() * 80 * rad, uzel: nah() * TAU, faze: nah() * TAU, w: 3600 * TAU / obeh(h), druh: geo ? 2 : gps ? 1 : 0 }); } }
  const vyskyTecek = (n) => draha.slice(0, n).reduce((a, q) => { a[q.druh]++; return a; }, [0, 0, 0]);
  const kolo = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.beginPath(); x.arc(16, 16, 14, 0, 7); x.fill(); return new CanvasTexture(c); })();
  const geoN = new BufferGeometry(), poz = new Float32Array(CELKEM * 3), bar = new Float32Array(CELKEM * 3); draha.forEach((q, i) => new Color([0xffb84d, 0xfff07a, 0x7be0a4][q.druh]).toArray(bar, i * 3)); geoN.setAttribute('position', new BufferAttribute(poz, 3)); geoN.setAttribute('color', new BufferAttribute(bar, 3)); const roj = new Points(geoN, new PointsMaterial({ size: 4.5, sizeAttenuation: false, vertexColors: true, map: kolo, alphaTest: 0.5 })); roj.frustumCulled = false; gn.add(roj);
  function ukazDnes(s) {
    couvni('dnes', s.oddal); zemeN.rotation.y = 1.2 + ((s.hodin * 3600) / DEN) * TAU; const n = Math.max(1, Math.round(s.pocet / TECKA)); geoN.setDrawRange(0, n);
    for (let i = 0; i < n; i++) { const q = draha[i], u = q.faze + q.w * s.hodin, x = q.r * Math.cos(u), z = q.r * Math.sin(u), y = z * Math.sin(q.sklon), k = z * Math.cos(q.sklon); poz[i * 3] = x * Math.cos(q.uzel) - k * Math.sin(q.uzel); poz[i * 3 + 1] = y; poz[i * 3 + 2] = -(x * Math.sin(q.uzel) + k * Math.cos(q.uzel)); } geoN.attributes.position.needsUpdate = true; roj.material.size = mix(4.5, 3.4, jemne(s.oddal)) * Math.max(0.9, (platno.clientHeight || 500) / 500) * Math.min(window.devicePixelRatio || 1, 2);
  }
  kotvy['n-geo'] = () => v.set(6.617 * Math.cos(0.75), 0, 6.617 * Math.sin(0.75));
  // je bod schovaný za Zemí?
  const w = new Vector3(), smer = new Vector3(); M.zaZemi = (k) => { w.copy(kotvy[k]()); smer.copy(w).sub(M.kamera.position); const t = -smer.dot(M.kamera.position) / smer.lengthSq(); return t > 0 && t < 1 && smer.multiplyScalar(t).add(M.kamera.position).length() < 0.99; };
  M.pocitadlo = (misto) => pocitadlo(naElipse(PRVNI.explorer, misto * TE).vyska);
  return M;
}
