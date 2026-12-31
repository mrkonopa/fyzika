import { Mesh, Vector3, Points, BufferGeometry, BufferAttribute, PointsMaterial, SphereGeometry, MeshBasicMaterial, MeshStandardMaterial, Sprite, SpriteMaterial, CanvasTexture, AdditiveBlending, CylinderGeometry, CircleGeometry, TubeGeometry, CatmullRomCurve3 } from 'three';
import { zalozPlanetu } from '../../spolecne/kod/planeta3d.js';
import { draha as drahaPlanety, poloha as kdePlaneta } from '../../spolecne/kod/drahy.js';
import { VRSTVY, POLOMER, SRAZKA, meteoroid, obrysDrahy, NEJDAL } from './vypocet.js';

export const MISTA = { celjabinsk: { sirka: 55.15, delka: 61.4, vzd: 0.62 }, tunguska: { sirka: 60.9, delka: 101.9, vzd: 0.62 }, barringer: { sirka: 35.03, delka: -111.02, vzd: 0.62 }, chicxulub: { sirka: 21.4, delka: -89.5, vzd: 0.62 }, hoba: { sirka: -19.59, delka: 17.93, vzd: 0.62 }, pribram: { sirka: 49.66, delka: 14.2, vzd: 0.62 } };
const ODKUD = new Vector3(0.16, 0.62, -1).normalize(), OKO = new Vector3(0, -0.9, 1.3), POCET = 46, B = 0.43; // odkud roj přilétá, kde stojí pozorovatel, kolik je stop, kolik dílků má 1 AU
const POHLED = { strana: { smer: new Vector3(1, 0.12, 0.25).normalize(), cil: [0, 0.35, -0.3], mira: [1.75, 2.3], pridej: 0.6 }, oci: { smer: ODKUD.clone().negate(), cil: OKO.clone().addScaledVector(ODKUD, 0.5).toArray(), mira: [0, 0], pridej: 0.5 } };

export function vytvorModel(platno) {
  const roj = { ...POHLED.strana, meze: [0.5, 1.2], uhly: [0.3, 1.62], okoli: 1 };
  const M = zalozPlanetu(platno, {
    polomer: POLOMER, barva: 0x1d4f8f, mapa: '../zeme/data/zeme.webp', svahy: '../zeme/data/zeme-svahy.webp', mista: MISTA, celo: [34, 40], vrstvy: VRSTVY, posuny: { kura: -2.7, plast: 0.1, jadro: 3 }, rozlozeno: [0.2, 3],
    srovnani: [{ id: 'nic', km: 1, x: 0, mapa: 'data/vesta.webp', barva: 0x8f8a80, den: 1 }], miraSrovnani: [2, 2],
    dalsi: { roj, draha: { smer: new Vector3(0, 1.05, 1), cil: [0, 0, 0.1], mira: [1.9, 2.75], pridej: 0.6, meze: [0.35, 1.3], uhly: [0.05, 1.5] } },
    ukaz(api, s) { const p = api.jaky(); if (p === 'roj') ukazRoj(s.odkud, s.cas); if (p === 'draha') ukazDrahu(s.dny); },
    kontrola: () => ({ roj: { stopy: stopy.map((m) => [m.position.toArray(), m.material.opacity]), smer: new Vector3(0, 1, 0).applyQuaternion(stopy[0].quaternion).toArray(), odkud: ODKUD.toArray(), oko: OKO.toArray(), kamera: M.kamera.position.toArray(), kdo: rojOdkud }, draha: { kamen: kamen.position.toArray(), zeme: planety.zeme.position.toArray(), jupiter: planety.jupiter.position.toArray(), B, pas: Array.from(pas.geometry.attributes.position.array.slice(0, 300)) } }),
  });
  const { V, pohledy, kotvy, povrch } = M, v = new Vector3();
  let seme = 17; const nahoda = () => (seme = (seme * 16807) % 2147483647) / 2147483647;
  const zare = (stred, kraj) => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, stred); g.addColorStop(0.25, kraj); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new SpriteMaterial({ map: new CanvasTexture(c), blending: AdditiveBlending, depthWrite: false }); };
  const sprite = (kam, mat, d) => { const s = new Sprite(mat); s.scale.setScalar(d); kam.add(s); return s; }, tecka = (kam, r, barva) => { const m = new Mesh(new SphereGeometry(r, 20, 14), new MeshBasicMaterial({ color: barva })); kam.add(m); return m; };
  const trubka = (kam, body, barva, r, sila = 1) => { const m = new Mesh(new TubeGeometry(new CatmullRomCurve3(body), body.length * 2, r, 5), new MeshBasicMaterial({ color: barva, transparent: true, opacity: sila })); kam.add(m); return m; };

  // ---------- na vrstvách je planetka Vesta, na glóbu Země ----------
  const vesta = V.obrazek('data/vesta.webp', V.latka(0x8f8a80)); pohledy.vrstvy.traverse((m) => { if (m.material === povrch) m.material = vesta; });

  // ---------- roj: všechny stopy jsou rovnoběžné ----------
  const G = pohledy.roj, zem = new Mesh(new CircleGeometry(2.4, 64), new MeshBasicMaterial({ color: 0x2c5a3d })); zem.rotation.x = -Math.PI / 2; zem.position.y = OKO.y - 0.2; G.add(zem);
  const postava = V.skupina(G), dil = (geo, barva, y) => { const m = new Mesh(geo, new MeshStandardMaterial({ color: barva, roughness: 1 })); m.position.set(OKO.x, y, OKO.z); postava.add(m); return m; }; dil(new CylinderGeometry(0.035, 0.05, 0.14, 16), 0xe0b070, OKO.y - 0.12); dil(new SphereGeometry(0.042, 20, 14), 0xf1c9a5, OKO.y);
  const vodorovne = new Vector3().crossVectors(ODKUD, new Vector3(0, 1, 0)).normalize(), svisle = new Vector3().crossVectors(vodorovne, ODKUD).normalize();
  const stopy = Array.from({ length: POCET }, (_, i) => { // konce stop jsou v rovině kolmé ke směru letu, kousek od pozorovatele
    const u = (i / POCET) * 2 * Math.PI * 5 + nahoda(), q = 0.45 + 1.5 * nahoda(), m = new Mesh(new CylinderGeometry(0.004, 0.015, 1, 8), new MeshBasicMaterial({ color: i % 3 ? 0xffd9a0 : 0xffffff, transparent: true, depthWrite: false })); m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), ODKUD);
    m.userData = { zaklad: new Vector3().copy(OKO).addScaledVector(vodorovne, q * Math.cos(u)).addScaledVector(svisle, q * Math.sin(u)), faze: nahoda() }; G.add(m); return m;
  });
  let rojOdkud = 'strana';
  function ukazRoj(odkud = 'strana', cas = 0) {
    if (odkud !== rojOdkud) { rojOdkud = odkud; Object.assign(roj, POHLED[odkud]); }
    if (roj.nastaveno !== odkud) { roj.nastaveno = odkud; [V.ovladani.minPolarAngle, V.ovladani.maxPolarAngle] = odkud === 'oci' ? [0.05, 3.1] : roj.uhly; M.vychozi(); }
    postava.visible = odkud === 'strana'; zem.visible = true;
    for (const m of stopy) { const u = (m.userData.faze + cas * 0.16) % 1, d = 3.6 - 3.4 * u; m.position.copy(m.userData.zaklad).addScaledVector(ODKUD, d); m.material.opacity = m.position.y < zem.position.y + 0.5 ? 0 : Math.min(1, 4 * u, 5 * (1 - u)) * 0.95; m.visible = m.material.opacity > 0.01; }
  }
  const pohled0 = M.pohled; M.pohled = (p) => { roj.nastaveno = null; pohled0(p); };
  kotvy['r-ty'] = () => OKO.clone().add(new Vector3(0, 0.05, 0)); kotvy['r-bod'] = () => OKO.clone().addScaledVector(ODKUD, 60);

  // ---------- dráha meteoritu Příbram: rovina planet leží vodorovně, nejvzdálenější bod je vlevo ----------
  const D = pohledy.draha, elipsa = obrysDrahy(240), afel = elipsa.reduce((a, b) => (Math.hypot(...b) > Math.hypot(...a) ? b : a)), nat = Math.PI - Math.atan2(afel[1], afel[0]), cn = Math.cos(nat), sn = Math.sin(nat), vDraze = ([x, y, z]) => new Vector3((x * cn - y * sn) * B, z * B, -(x * sn + y * cn) * B);
  tecka(D, 0.06, 0xffd98a); sprite(D, zare('rgba(255,235,180,1)', 'rgba(255,190,70,.5)'), 0.46);
  const planety = Object.fromEntries([['zeme', 0x6fb1e8, 0.038], ['mars', 0xd07a4c, 0.03], ['jupiter', 0xd9b48a, 0.085]].map(([k, b, r]) => { trubka(D, drahaPlanety(k, SRAZKA, 160).map(vDraze), b, 0.006, 0.8); return [k, tecka(D, r, b)]; }));
  const pas = (() => { const n = 1500, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const u = nahoda() * 2 * Math.PI, r = 2.15 + 1.1 * nahoda(); v.copy(vDraze([r * Math.cos(u), r * Math.sin(u), (nahoda() + nahoda() - 1) * 0.35])); p.set([v.x, v.y, v.z], i * 3); } const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); const m = new Points(g, new PointsMaterial({ size: 2, sizeAttenuation: false, color: 0x9aa0a8 })); D.add(m); return m; })();
  trubka(D, elipsa.map(vDraze), 0xffd23f, 0.009); const kamen = sprite(D, zare('rgba(255,255,255,1)', 'rgba(255,240,190,.6)'), 0.3);
  function ukazDrahu(dny = 0) { kamen.position.copy(vDraze(meteoroid(dny))); for (const [k, m] of Object.entries(planety)) m.position.copy(vDraze(kdePlaneta(k, SRAZKA + dny * 86400000))); }
  kotvy['d-slunce'] = () => new Vector3(0, 0, 0); kotvy['d-kamen'] = kotvy['d-kamen2'] = () => kamen.position.clone(); kotvy['d-zeme'] = () => planety.zeme.position.clone(); kotvy['d-jupiter'] = () => planety.jupiter.position.clone(); kotvy['d-pas'] = () => new Vector3(2.7 * B * Math.cos(0.6), 0, -2.7 * B * Math.sin(0.6));
  return M;
}
export { NEJDAL };
