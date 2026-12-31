import { Mesh, Vector3, BufferGeometry, BufferAttribute, LineLoop, LineBasicMaterial, MeshBasicMaterial, RingGeometry, CanvasTexture, SRGBColorSpace, DoubleSide, PointLight, Sprite, SpriteMaterial, AdditiveBlending } from 'three';
import { zalozVesmir } from '../../spolecne/kod/vesmir3d.js';
import { PLANETY, poloha, draha, poloosa } from '../../spolecne/kod/drahy.js';

// Poloměry planet v km a velikosti v modelu: malé jsou zvětšené víc než velké, aby byly vidět.
export const POLOMERY = { merkur: 2440, venuse: 6052, zeme: 6378, mars: 3396, jupiter: 71492, saturn: 60268, uran: 25559, neptun: 24764 };
export const velikostV = (k) => 0.17 * (POLOMERY[k] / 6378) ** 0.42;
const BARVY = { merkur: 0x9b938a, venuse: 0xd9a35c, zeme: 0x2b5fa8, mars: 0xb5623a, jupiter: 0xc9a77c, saturn: 0xd9c27e, uran: 0x9fd6dd, neptun: 0x4a78c8 }, OKRAJ = 7, SLUNCE = 0.42, CELNI = { zeme: 15, mars: -95 };
const jemne = (x) => x * x * (3 - 2 * x), NEJDAL = poloosa('neptun') * 1.01, NEJBLIZ = poloosa('merkur');
// vzdálenost v modelu: q = 0 stlačená (logaritmus), q = 1 ve správném poměru
export const vzdal = (a, q) => OKRAJ * ((1 - q) * (0.2 + 0.8 * Math.log(a / NEJBLIZ) / Math.log(NEJDAL / NEJBLIZ)) + (q * a) / NEJDAL);

export function vytvorModel(platno) {
  const V = zalozVesmir(platno, { hvezd: 1400 }), { kamera, ovladani } = V, v = new Vector3(), w = new Vector3();
  V.slunce.visible = false; V.okoli.intensity = 0.5; const svetlo = new PointLight(0xffffff, 3.2, 0, 0); V.scena.add(svetlo);
  const slunce = V.koule(V.scena, SLUNCE, new MeshBasicMaterial({ color: 0xffd257 }), 48);
  { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 20, 64, 64, 64); g.addColorStop(0, 'rgba(255,205,90,.75)'); g.addColorStop(0.35, 'rgba(255,170,50,.22)'); g.addColorStop(1, 'rgba(255,150,30,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); const s = new Sprite(new SpriteMaterial({ map: new CanvasTexture(c), blending: AdditiveBlending, depthWrite: false })); s.scale.setScalar(2.2); slunce.add(s); }
  const planety = {}, drahy = {};
  for (const k of PLANETY) {
    const m = V.latka(BARVY[k]); if (k !== 'uran') V.obrazek(`data/${k}.webp`, m); planety[k] = V.koule(V.skupina(), velikostV(k), m, 48);
    const l = new LineLoop(new BufferGeometry(), new LineBasicMaterial({ color: 0x54688a })); l.geometry.setAttribute('position', new BufferAttribute(new Float32Array(181 * 3), 3)); l.frustumCulled = false; V.scena.add(l); drahy[k] = l;
  }
  { // prstence Saturnu ve správném poměru k planetě: C 74 658, B 92 000, Cassiniho dělení 117 580, A 122 170 až 136 775 km
    const c = document.createElement('canvas'); c.width = 512; c.height = 1; const x = c.getContext('2d'), P = [[74658, 92000, 'rgba(150,138,118,.4)'], [92000, 117580, 'rgba(226,208,172,.95)'], [117580, 122170, 'rgba(120,110,95,.12)'], [122170, 136775, 'rgba(200,184,152,.8)']], od = 74658, d = 136775 - od;
    for (const [a, b, f] of P) { x.fillStyle = f; x.fillRect(((a - od) / d) * 512, 0, ((b - a) / d) * 512, 1); } const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace;
    const r = velikostV('saturn') / POLOMERY.saturn, g = new RingGeometry(od * r, 136775 * r, 96, 1), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (Math.hypot(p.getX(i), p.getY(i)) / r - od) / d, 0.5);
    const m = new Mesh(g, new MeshBasicMaterial({ map: t, side: DoubleSide, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2 + 0.466; planety.saturn.parent.add(m); planety.saturn.userData.prsten = m; planety.saturn.rotation.x = 0.466;
  }
  const kam = ([x, y, z], q) => { const a = Math.hypot(x, y, z), k = vzdal(a, q) / a; return v.set(x * k, z * k, -y * k); };
  let vybrana = null, drahQ = -1, drahCas = 0, prelet = null;
  const api = {
    V, kamera, ovladani, prekresli: V.prekresli, planety, slunce,
    velikost(a, b) { V.velikost(a, b); api.vychozi(); },
    vychozi() { vybrana = null; prelet = null; V.pohled(new Vector3(0, 0.72, 1).normalize(), new Vector3(0, -0.25, 0), V.odstup(5.1, 7.4) + 1.5, [0.12, 1.4]); },
    vyber(k, hned) { // přelet k planetě (null = zpátky na celek)
      const cil = k ? planety[k].parent.position.clone() : new Vector3(0, -0.25, 0), d = k ? velikostV(k) * (k === 'saturn' ? 13 : 8.5) : V.odstup(5.1, 7.4) + 1.5;
      const smer = k ? cil.clone().setY(0).normalize().multiplyScalar(-1).applyAxisAngle(new Vector3(0, 1, 0), 0.9).add(new Vector3(0, 0.28, 0)).normalize() : new Vector3(0, 0.72, 1).normalize();
      if (k) planety[k].rotation.y = Math.atan2(-smer.z, smer.x) - ((CELNI[k] || 0) * Math.PI) / 180;
      vybrana = k; ovladani.minDistance = 0.3; ovladani.maxDistance = 60; prelet = { p: kamera.position.clone(), c: ovladani.target.clone(), p2: cil.clone().addScaledVector(smer, d), c2: cil, t: hned ? 1 : 0 };
    },
    leti: () => !!prelet,
    zblizka: () => !!vybrana && (!prelet || prelet.t > 0.6),
    ukaz(cas, q, dt = 0) {
      if (q !== drahQ || Math.abs(cas - drahCas) > 3e10) { for (const k of PLANETY) { const p = drahy[k].geometry.attributes.position; draha(k, cas).forEach((b, i) => { kam(b, q); p.setXYZ(i, v.x, v.y, v.z); }); p.needsUpdate = true; } drahQ = q; drahCas = cas; }
      for (const k of PLANETY) { const g = planety[k].parent; w.copy(g.position); g.position.copy(kam(poloha(k, cas), q)); if (k === vybrana && !prelet) { w.subVectors(g.position, w); kamera.position.add(w); ovladani.target.copy(g.position); } planety[k].rotation.y += dt * 0.25; }
      slunce.scale.setScalar(1 - 0.75 * q);
      if (prelet) { if (vybrana) { const g = planety[vybrana].parent.position; prelet.p2.add(w.subVectors(g, prelet.c2)); prelet.c2.copy(g); } prelet.t = Math.min(1, prelet.t + dt / 1.6); const e = jemne(prelet.t); kamera.position.lerpVectors(prelet.p, prelet.p2, e); ovladani.target.lerpVectors(prelet.c, prelet.c2, e); if (prelet.t === 1) prelet = null; ovladani.update(); }
      const zblizka = api.zblizka(); for (const k of PLANETY) { planety[k].parent.visible = !zblizka || k === vybrana; drahy[k].visible = !zblizka; } // zblízka by ostatní, zvětšené planety mátly
      V.okoli.intensity = vybrana ? 0.7 : 0.5; V.scena.updateMatrixWorld();
    },
    kresli: V.kresli,
    kontrola: () => ({ planety: Object.fromEntries(PLANETY.map((k) => [k, { p: planety[k].parent.position.toArray(), videt: planety[k].parent.visible, r: velikostV(k), draha: drahy[k].visible }])), vybrana, cil: ovladani.target.toArray(), kamera: kamera.position.toArray(), slunce: slunce.scale.x }),
    // střed planety a její poloměr na obrazovce, teď nebo v zadaném čase
    videt: (k) => k === 'slunce' || planety[k].parent.visible,
    bod(k, cas, q) { const p = k === 'slunce' ? w.set(0, 0, 0) : w.copy(cas ? kam(poloha(k, cas), q) : planety[k].parent.position), r = k === 'slunce' ? SLUNCE * slunce.scale.x : velikostV(k), [x, y] = V.naPlatne(p), d = kamera.position.distanceTo(p); v.setFromMatrixColumn(kamera.matrixWorld, 1).multiplyScalar(r).add(p); const [, y2] = V.naPlatne(v.clone()); return { x, y, r: Math.abs(y2 - y) * (k === 'saturn' ? 1.45 : 1), d }; },
  };
  return api;
}
