import { Mesh, Vector3, PlaneGeometry, BufferGeometry, BufferAttribute, Line, LineBasicMaterial, LineLoop, BoxGeometry, MeshBasicMaterial, SphereGeometry } from 'three';
import { zalozVesmir, naKouli, srafy, miska } from '../../spolecne/kod/vesmir3d.js';
import { POLOMER, VRSTVY, DNY, MESICE, HORA } from './vypocet.js';
import { CESKO } from './cesko.js';

const R = 2, S = R / POLOMER, RUDA = 0xb5623a; // Mars má v modelu poloměr 2, vrstvy jsou ve stejném měřítku
export const MISTA = {
  olympus: { sirka: 18.65, delka: -133.8, vzd: 0.62 }, marineris: { sirka: -9, delka: -68, vzd: 0.7 }, cepicka: { sirka: 84, delka: -60, vzd: 0.85 }, jezero: { sirka: 18.45, delka: 77.4, vzd: 0.62 },
};
const jemne = (x) => x * x * (3 - 2 * x), usek = (x, a, b) => jemne(Math.max(0, Math.min(1, (x - a) / (b - a))));

export function vytvorModel(platno) {
  const V = zalozVesmir(platno), { latka, obrazek, koule, skupina, ovladani, kamera } = V, v = new Vector3(), w = new Vector3();
  const povrch = obrazek('data/mars.webp', latka(RUDA)); obrazek('data/mars-svahy.webp', povrch, 'normalMap', false);
  const pohledy = { glob: skupina(), hora: skupina(), vrstvy: skupina(), srovnani: skupina(), mesice: skupina(), drahy: skupina() };
  let pohled = 'glob', stav = { rozlozeno: 0, zvetseni: 1, cesko: false, vrstva: null }, let_ = null;

  // ---------- celý Mars ----------
  const glob = skupina(pohledy.glob); koule(glob, R, povrch, 128);

  // ---------- Olympus Mons z naměřených výšek ----------
  const N = 256, KM = 6 / HORA.km, H = pohledy.hora, teren = new PlaneGeometry(6, 6, N - 1, N - 1); teren.rotateX(-Math.PI / 2);
  const vysky = new Float32Array(N * N), terenM = new Mesh(teren, obrazek('data/olympus.webp', latka(RUDA))); H.add(terenM);
  const naTerenu = (x, z) => { const i = Math.max(0, Math.min(N - 1, Math.round(((x + 3) / 6) * (N - 1)))), j = Math.max(0, Math.min(N - 1, Math.round(((z + 3) / 6) * (N - 1)))); return vysky[j * N + i]; };
  const sloup = (x, km, barva) => { const m = new Mesh(new BoxGeometry(0.17, 1, 0.17), new MeshBasicMaterial({ color: barva })); m.position.set(x, 0, 3.12); m.userData.km = km; H.add(m); return m; };
  const sloupy = { everest: sloup(-0.55, HORA.everest, 0x9fb4cc), vrchol: sloup(0.55, HORA.vrchol, 0xffc93c) };
  const obrys = new LineLoop(new BufferGeometry(), new LineBasicMaterial({ color: 0xffffff })), POSUN = [0.05, 0.1]; H.add(obrys);
  // hranice mezi body doplněné tak, aby čára kopírovala svah
  const hrana = []; for (let i = 0; i < CESKO.length; i += 2) { const a = CESKO.slice(i, i + 2), b = i + 2 < CESKO.length ? CESKO.slice(i + 2, i + 4) : CESKO.slice(0, 2); for (let k = 0; k < 3; k++) hrana.push([(a[0] + ((b[0] - a[0]) * k) / 3) * KM + POSUN[0], -(a[1] + ((b[1] - a[1]) * k) / 3) * KM + POSUN[1]]); }
  obrys.geometry.setAttribute('position', new BufferAttribute(new Float32Array(hrana.length * 3), 3));
  let zvetseno = 0;
  function zvedni(k) {
    if (k === zvetseno) return; zvetseno = k; const p = teren.attributes.position;
    for (let i = 0; i < N * N; i++) p.setY(i, vysky[i] * KM * k); p.needsUpdate = true; teren.computeVertexNormals(); teren.computeBoundingSphere();
    for (const m of Object.values(sloupy)) { const h = m.userData.km * KM * k; m.scale.y = h; m.position.y = h / 2; }
    const o = obrys.geometry.attributes.position; hrana.forEach(([x, z], i) => o.setXYZ(i, x, naTerenu(x, z) * KM * k + 0.03, z)); o.needsUpdate = true; obrys.geometry.computeBoundingSphere();
  }
  fetch('data/olympus.bin').then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).then((b) => { const d = new DataView(b); for (let i = 0; i < N * N; i++) vysky[i] = d.getInt16(i * 2, true) / 1000; const k = zvetseno || 1; zvetseno = 0; zvedni(k); api.vysky = vysky; V.prekresli(); }).catch(() => {});

  // ---------- vrstvy ----------
  const L = pohledy.vrstvy, POSUNY = { kura: -2.75, plast: -0.95, tavenina: 1.15, jadro: 2.35, vnitrni: 3.75 };
  const vrstvy = Object.fromEntries(VRSTVY.map((q) => {
    const rez = q.jiste ? latka(q.barva) : latka(0xffffff, { map: srafy(q.barva) }), venek = q.id === 'kura' ? povrch : rez;
    if (!q.jiste) { rez.map.repeat.set(q.r0 ? 5 : 9, q.r0 ? 5 : 9); }
    const g = q.r0 ? miska(L, q.r * S, q.r0 * S, venek, rez) : skupina(L); if (!q.r0) koule(g, q.r * S, rez, 64);
    g.userData = { q, rez }; return [q.id, g];
  }));
  const cely = koule(L, R + 0.002, povrch, 128), viko = miska(L, R, R - 0.03, povrch, latka(VRSTVY[0].barva), false);

  // ---------- Země a Mars ve správném poměru ----------
  const P = pohledy.srovnani, RZ = 1.7, RM = (RZ * 3396) / 6378, zeme = skupina(P), mars2 = skupina(P);
  koule(zeme, RZ, obrazek('data/zeme.webp', latka(0x2b5fa8))); koule(mars2, RM, povrch); zeme.position.x = -1.25; mars2.position.x = 1.75; zeme.rotation.z = -23.4 * (Math.PI / 180); mars2.rotation.z = -25.2 * (Math.PI / 180);

  // ---------- měsíce zblízka: Phobos podle výškové mapy, Deimos jako elipsoid ----------
  const M = pohledy.mesice, MKM = 2.3 / 26, ph = skupina(M), de = skupina(M);
  const phG = new SphereGeometry(1, 180, 90), phM = new Mesh(phG, obrazek('data/phobos.webp', latka(0x8a7f76))); ph.add(phM); ph.position.x = -0.75; de.position.x = 1.55;
  const elipsoid = (osy) => osy.map((o) => (o / 2) * MKM); { const [a, b, c] = elipsoid(MESICE.phobos.osy); phM.scale.set(a, c, b); const [d, e, f] = elipsoid(MESICE.deimos.osy); koule(de, 1, obrazek('data/deimos.webp', latka(0x9c8f80)), 96).scale.set(d, f, e); }
  fetch('data/phobos.bin').then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).then((b) => {
    const d = new DataView(b), w1 = 181, p = phG.attributes.position; // 181 × 91 poloměrů v desítkách metrů, po dvou stupních
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize().multiplyScalar((d.getInt16(i * 2, true) / 100) * MKM); p.setXYZ(i, v.x, v.y, v.z); } if (p.count !== w1 * 91) throw new Error('síť nesedí');
    phM.scale.set(1, 1, 1); p.needsUpdate = true; phG.computeVertexNormals(); { const n = phG.attributes.normal; for (let j = 0; j <= 90; j++) { const a = j * w1, z = a + 180; v.fromBufferAttribute(n, a); w.fromBufferAttribute(n, z); v.add(w).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(z, v.x, v.y, v.z); } } phG.computeBoundingSphere(); api.phobos = true; V.prekresli();
  }).catch(() => {});

  // ---------- měsíce na drahách: vzdálenosti a doby oběhu ve správném poměru, velikosti ne ----------
  const D = pohledy.drahy, DKM = 3.4 / 23458, stred = koule(D, 3396 * DKM, povrch), mesice = {};
  for (const [k, m] of Object.entries(MESICE)) { const r = m.draha * DKM, b = Array.from({ length: 160 }, (_, i) => new Vector3(r * Math.cos((i / 160) * 2 * Math.PI), 0, r * Math.sin((i / 160) * 2 * Math.PI))); D.add(new LineLoop(new BufferGeometry().setFromPoints(b), new LineBasicMaterial({ color: 0x7f93ad }))); const t = koule(D, k === 'phobos' ? 0.1 : 0.075, latka(0xcdbfae), 32); mesice[k] = { t, r, obeh: m.obeh }; }

  // ---------- pohledy ----------
  const predni = (m) => naKouli(m.sirka, m.delka, 1).normalize();
  const SMER = { glob: predni({ sirka: 12, delka: -95 }), hora: new Vector3(0, 0.62, 1).normalize(), vrstvy: new Vector3(0.62, 0.3, 1).normalize(), srovnani: new Vector3(0, 0.06, 1).normalize(), mesice: new Vector3(0.05, 0.2, 1).normalize(), drahy: new Vector3(0, 0.62, 1).normalize() };
  const CIL = { hora: [0, 0.1, 0.1], vrstvy: [0, 0, 0] }, MIRY = { glob: [2.25, 2.25], hora: [2.6, 3.5], vrstvy: [2.35, 2.5], srovnani: [2.05, 3.2], mesice: [1.45, 2.75], drahy: [2.5, 3.75] };
  const cil = () => new Vector3(...(CIL[pohled] || [0, 0, 0]));
  const vzdal = () => { const [a, b] = MIRY[pohled]; return pohled === 'vrstvy' ? V.odstup(a + 0.35 * stav.rozlozeno, b + 3.4 * usek(stav.rozlozeno, 0.1, 1)) + 1.5 : V.odstup(a, b) + (pohled === 'glob' ? 1 : 1.2); };
  const vychozi = () => { let_ = null; V.pohled(SMER[pohled], cil(), vzdal(), pohled === 'glob' ? [0.42, 1.25] : pohled === 'hora' ? [0.3, 1.2] : [0.5, 1.25]); };
  // natočení Marsu kolem osy (na jiných pohledech než „glob“ se točí jen planety)
  const kotvy = {
    olympus: () => glob.localToWorld(naKouli(18.65, -133.8, R)), marineris: () => glob.localToWorld(naKouli(-9, -68, R)), cepicka: () => glob.localToWorld(naKouli(85, -60, R)), jezero: () => glob.localToWorld(naKouli(18.45, 77.4, R)), curiosity: () => glob.localToWorld(naKouli(-4.6, 137.4, R)), insight: () => glob.localToWorld(naKouli(4.5, 135.6, R)),
    everest: () => v.set(-0.55, sloupy.everest.scale.y, 3.12), vrchol: () => v.set(0.55, sloupy.vrchol.scale.y, 3.12), kaldera: () => v.set(0.02, naTerenu(0.02, 0.02) * KM * zvetseno, 0.02), utes: () => v.set(-2.0, naTerenu(-2.0, 0.6) * KM * zvetseno, 0.6),
    ...Object.fromEntries(VRSTVY.map((q) => [`v-${q.id}`, () => { const g = vrstvy[q.id], r = ((q.r + q.r0) / 2) * S; return v.set(g.position.x, q.id === 'tavenina' ? -r : q.r0 ? r : -q.r * S, 0); }])),
    zeme: () => v.set(-1.25, -RZ, 0), mars: () => v.set(1.75, -RM, 0), phobos: () => v.set(-0.75, -0.95, 0), deimos: () => v.set(1.55, -0.55, 0), stickney: () => ph.localToWorld(v.copy(naKouli(1, -49, 1.0))), phobosD: () => v.copy(mesice.phobos.t.position), deimosD: () => v.copy(mesice.deimos.t.position), marsD: () => v.set(0, 3396 * DKM, 0),
  };
  const api = {
    V, platno, stav, kamera, ovladani, prekresli: V.prekresli, kresli: V.kresli, phobos: false, vysky: null,
    velikost(a, b) { V.velikost(a, b); vychozi(); },
    pohled(p) { pohled = p; for (const [k, g] of Object.entries(pohledy)) g.visible = k === p; if (p === 'glob') glob.rotation.y = 0; V.svetlo = p === 'vrstvy' ? [0.3, 0.55] : [-0.75, 0.45]; ovladani.minPolarAngle = p === 'hora' ? 0.25 : 0.12; ovladani.maxPolarAngle = p === 'hora' ? 1.5 : Math.PI - 0.12; vychozi(); },
    vychozi, natoceni: () => 0,
    // přelet nad místo na glóbu; vrací, jestli ještě letí
    let(kam) { const m = MISTA[kam], d = V.odstup(...MIRY.glob) + 1; if (!m) return; const a = kamera.position.clone(), smer = predni(m).applyAxisAngle(new Vector3(0, 1, 0), glob.rotation.y); if (Math.abs(smer.y) > 0.97) smer.setY(0.97 * Math.sign(smer.y)).normalize(); let_ = { a: a.clone().normalize(), da: a.length(), b: smer, db: Math.max(3.1, d * m.vzd), t: 0 }; ovladani.minDistance = 2.6; },
    letiNekam: () => !!let_,
    krokLetu(dt, hned) {
      if (!let_) return false; let_.t = hned ? 1 : Math.min(1, let_.t + dt / 1.6); const e = jemne(let_.t), uhel = let_.a.angleTo(let_.b);
      v.copy(let_.a).cross(let_.b); if (v.lengthSq() < 1e-8) v.set(0, 1, 0); v.normalize(); w.copy(let_.a).applyAxisAngle(v, uhel * e); const oblouk = Math.sin(Math.PI * e) * Math.min(1.6, uhel);
      kamera.position.copy(w).multiplyScalar(let_.da + (let_.db - let_.da) * e + oblouk); kamera.up.set(0, 1, 0); if (let_.t === 1) let_ = null; ovladani.update(); return !!let_;
    },
    otoc(dt) { // otáčení planet: na srovnání ve správném poměru délky dne, jinak jen pro pohled
      if (pohled === 'glob') glob.rotation.y += dt * 0.09; if (pohled === 'srovnani') { zeme.children[0].rotation.y += (dt * 0.35 * 24) / DNY.zeme; mars2.children[0].rotation.y += (dt * 0.35 * 24) / DNY.mars; }
      if (pohled === 'mesice') { ph.rotation.y += dt * 0.22; de.rotation.y += dt * 0.22; } if (pohled === 'drahy') { stav.hodin = (stav.hodin || 0) + dt * 1.5; }
    },
    ukaz(s) {
      Object.assign(stav, s);
      if (pohled === 'hora') { zvedni(stav.zvetseni); obrys.visible = stav.cesko; }
      if (pohled === 'vrstvy') {
        const x = stav.rozlozeno, a = usek(x, 0, 0.35), b = usek(x, 0.2, 1); cely.visible = !x; viko.visible = x > 0 && a < 0.98; viko.position.set(a * 5.5, a * 0.6, 0); viko.scale.setScalar(1 - 0.25 * a);
        for (const q of VRSTVY) { const g = vrstvy[q.id]; g.position.x = b * POSUNY[q.id]; g.visible = x > 0; const e = stav.vrstva === q.id ? 0.3 : 0; g.traverse((m) => { if (m.material && m.material !== povrch) m.material.emissive.setHex(e ? q.barva : 0).multiplyScalar(e); }); }
        const d = vzdal(); ovladani.maxDistance = d * 1.25; ovladani.minDistance = d * 0.5; const ted = kamera.position.distanceTo(ovladani.target), chce = d * (stav.priblizeni || 1); if (Math.abs(ted - chce) > 0.01 && s.jede) kamera.position.sub(ovladani.target).setLength(chce).add(ovladani.target);
      }
      if (pohled === 'drahy') { const h = stav.hodin || 0; for (const m of Object.values(mesice)) { const u = (h / m.obeh) * 2 * Math.PI; m.t.position.set(m.r * Math.cos(u), 0, -m.r * Math.sin(u)); } stred.rotation.y = (h / 24.62) * 2 * Math.PI; }
      scenaVDobrem();
    },
    bod: (k) => V.naPlatne(kotvy[k]()),
    // je místo na přivrácené straně planety?
    videt(k) { if (!['olympus', 'marineris', 'cepicka', 'jezero', 'curiosity', 'insight', 'stickney'].includes(k)) return true; const p = kotvy[k]().clone(), s = k === 'stickney' ? w.copy(ph.position) : w.set(0, 0, 0); return p.clone().sub(s).normalize().dot(kamera.position.clone().sub(p).normalize()) > 0.12; },
    kontrola() {
      const s = v.copy(kamera.position).applyAxisAngle(new Vector3(0, 1, 0), -glob.rotation.y).normalize(), uhel = (x) => (x * 180) / Math.PI;
      return {
        pohled, viditelne: Object.keys(pohledy).filter((k) => pohledy[k].visible), stred: [uhel(Math.asin(s.y)), uhel(Math.atan2(-s.z, s.x))], leti: !!let_, natoceni: glob.rotation.y, planety: [zeme.children[0].rotation.y, mars2.children[0].rotation.y], pomer: RM / RZ,
        vrstvy: Object.fromEntries(VRSTVY.map((q) => [q.id, { x: vrstvy[q.id].position.x, r: q.r * S, videt: vrstvy[q.id].visible, sviti: (() => { let e = false; vrstvy[q.id].traverse((m) => { if (m.material && m.material !== povrch && m.material.emissive.getHex()) e = true; }); return e; })() }])), cely: cely.visible,
        vrchol: api.vysky ? Math.max(...vysky) : null, zvetseno, sloupy: Object.values(sloupy).map((m) => m.scale.y), cesko: obrys.visible, phobos: api.phobos, mesice: Object.fromEntries(Object.entries(mesice).map(([k, m]) => [k, m.t.position.toArray()])), stredR: 3396 * DKM,
      };
    },
  };
  function scenaVDobrem() { V.scena.updateMatrixWorld(); }
  for (const g of Object.values(pohledy)) g.visible = false;
  return api;
}
