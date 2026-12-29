import { Mesh, MeshBasicMaterial, MeshStandardMaterial, SphereGeometry, CylinderGeometry, BoxGeometry, LatheGeometry, ShapeGeometry, Shape, InstancedMesh, CatmullRomCurve3, Color, Matrix4, Quaternion, Vector2, Vector3, DoubleSide } from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { dily } from '../../spolecne/kod/dily.js';
import { HORKA } from './vypocet.js';
import { MISTA } from './dily.js';
import { rozkladaciReaktor } from './rozklad.js';

export const OKRUHY = ['primarni', 'sekundarni', 'chladici'], ZDVIH = 2.2, ZONA = [0.9, 3.1]; // výška paliva v modelu reaktoru, o tolik se zasouvají tyče
const st = (x) => (x * Math.PI) / 180;
export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: 0, dosah: 8 }), { scena, kamera, ovladani, pridej } = zaklad, S = dily(zaklad, barvy), { latka, skupina, valec, kvadr, M } = S, v = new Vector3(), mat4 = new Matrix4(), q0 = new Quaternion(), meritko = new Vector3();
  const elektrarna = skupina(), reaktor = skupina(), rozklad = skupina(), pohledy = { elektrarna, rozklad, reaktor }; let pohled = 'elektrarna'; reaktor.visible = rozklad.visible = false;
  const beton = latka(0xd9dee4, { roughness: 0.9, side: DoubleSide }), rezBeton = latka(0xaeb8c3, { roughness: 0.9, side: DoubleSide }), kov = latka(0xaab4be, { roughness: 0.4, metalness: 0.35, side: DoubleSide }), rezKov = latka(0x6f7c89, { roughness: 0.6, side: DoubleSide }), palivo = latka(barvy.jadro, { emissive: 0xff8a00, emissiveIntensity: 0.25 }), tmavy = latka(0x2b3a4b, { roughness: 0.5 });
  const pruhledna = (b, o) => new MeshStandardMaterial({ color: b, transparent: true, opacity: o, roughness: 0.35, depthWrite: false, side: DoubleSide });
  // dutá nádoba podle profilu [poloměr, výška]: vpředu má výřez, na hranách řezu je vidět tloušťka stěny
  function nadoba(g, profil, pul, m, mr) {
    const b = profil.map((q) => new Vector2(...q)); pridej(g, new LatheGeometry([...b, b[0]], 72, st(pul), st(360 - 2 * pul)), m);
    for (const u of [pul, 360 - pul]) { const c = pridej(g, new ShapeGeometry(new Shape(b)), mr); c.rotation.y = st(u - 90); }
  }
  const oblouk = (r, y, vys, od, po, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const u = st(od + ((po - od) * i) / n); return [Math.max(0, r * Math.cos(u)), y + vys * Math.sin(u)]; });
  const mnoho = (g, geo, m, n) => { const x = new InstancedMesh(geo, m, n); x.frustumCulled = false; g.add(x); return x; }, umisti = (m, i, p, r) => m.setMatrixAt(i, mat4.compose(p, q0, meritko.setScalar(r))), koule = new SphereGeometry(1, 14, 10);

  // ---------- 1 elektrárna v řezu ----------
  const kont = skupina(elektrarna); kont.position.set(-2.7, 0, 0); nadoba(kont, [[1.45, 0], ...oblouk(1.45, 2, 1.1, 0, 90), ...oblouk(1.33, 2, 0.98, 90, 0), [1.33, 0]], 72, beton, rezBeton);
  const nadR = skupina(elektrarna); nadR.position.set(-3.35, 0, 0); nadoba(nadR, [...oblouk(0.32, 0.55, 0.28, -90, 0), [0.32, 1.7], ...oblouk(0.32, 1.7, 0.2, 0, 90), ...oblouk(0.26, 1.7, 0.14, 90, 0), [0.26, 0.55], ...oblouk(0.26, 0.55, 0.22, 0, -90)], 80, kov, rezKov);
  for (let i = 0; i < 5; i++) kvadr(nadR, [0.05, 0.5, 0.3], [(i - 2) * 0.09, 0.82, -0.05], palivo); for (let i = 0; i < 4; i++) valec(nadR, 0.014, 1.15, [(i - 1.5) * 0.09, 1.55, 0.02], tmavy);
  const pg = pridej(elektrarna, new CylinderGeometry(0.29, 0.29, 1.0, 40), pruhledna(0x9fc6e2, 0.4)); pg.rotation.z = Math.PI / 2; pg.position.set(-2.12, 1.5, 0); for (const x of [-2.62, -1.62]) valec(elektrarna, 0.3, 0.05, [x, 1.5, 0], kov, 'x');
  // okruhy: průhledné trubky, uvnitř tečou kuličky
  const BARVY = { primarni: 0xc0391b, sekundarni: 0x2b6d94, chladici: 0x0b7048 }, VEZ = [3.05, 0, -0.75];
  const CESTY = {
    primarni: { body: [[-3.35, 0.5, 0.05], [-3.35, 1.58, 0.05], [-1.78, 1.6, 0.05], [-1.78, 1.4, 0.05], [-2.4, 1.4, 0.05], [-2.4, 0.5, 0.05], [-3.35, 0.5, 0.05]] },
    sekundarni: { body: [[-2.0, 1.72, 0.22], [-2.0, 2.3, 0.1], [-0.72, 2.3, 0], [-0.72, 1.5, 0], [0.45, 1.5, 0], [0.45, 0.26, -0.18], [-0.3, 0.2, -0.1], [-0.6, 0.2, 0.3], [-1.75, 0.2, 0.3], [-1.75, 1.3, 0.24], [-2.0, 1.72, 0.22]] },
    chladici: { body: [[0.62, 0.4, 0.15], [-0.22, 0.4, 0.15], [-0.22, 0.66, 0.15], [1.0, 0.66, 0.15], [2.3, 0.66, -0.75], [3.05, 0.66, -0.75], [3.05, 1.0, -0.75], [2.75, 0.14, -0.3], [1.3, 0.14, 0.3], [0.9, 0.4, 0.15], [0.62, 0.4, 0.15]] },
  };
  const latkyT = {}, krivky = {}, kulicky = {}, POCET = { primarni: 26, sekundarni: 34, chladici: 34 };
  const drahy = (body) => { const p = body.map((b) => new Vector3(...b)), k = [p[0]]; for (let i = 1; i < p.length - 1; i++) { const a = p[i - 1].clone().sub(p[i]), c = p[i + 1].clone().sub(p[i]), z = Math.min(0.13, a.length() / 2.2, c.length() / 2.2); k.push(p[i].clone().add(a.setLength(z)), p[i].clone().add(c.setLength(z))); } k.push(p.at(-1)); return new CatmullRomCurve3(k, false, 'centripetal'); };
  for (const o of OKRUHY) {
    latkyT[o] = pruhledna(BARVY[o], 0.42); const { body } = CESTY[o], usek = o === 'chladici' ? [body.slice(0, 7), body.slice(7)] : o === 'sekundarni' ? [body.slice(0, 4), body.slice(5)] : [body];
    for (const u of usek) S.drat(elektrarna, u, { r: 0.075, mat: latkyT[o], zaobleni: 0.13 }).castShadow = false; krivky[o] = drahy(body); krivky[o].arcLengthDivisions = 400; kulicky[o] = mnoho(elektrarna, koule, new MeshStandardMaterial({ color: BARVY[o], roughness: 0.4, transparent: true }), POCET[o]);
  }
  valec(elektrarna, 0.14, 0.2, [-2.4, 0.62, 0.05], latka(0x4b5a6b, { roughness: 0.4, metalness: 0.4 })); valec(elektrarna, 0.13, 0.18, [-0.95, 0.2, 0.3], latka(0x4b5a6b, { roughness: 0.4, metalness: 0.4 }), 'z');
  // turbína: skříň v řezu, uvnitř hřídel a kola s lopatkami
  const tur = skupina(elektrarna); tur.position.set(0, 1.5, 0); const skrin = skupina(tur); skrin.rotation.z = -Math.PI / 2; nadoba(skrin, [[0.26, -0.8], [0.6, 0.6], [0.54, 0.6], [0.2, -0.8]], 78, kov, rezKov);
  const rotor = skupina(tur); valec(rotor, 0.055, 2.5, [0.35, 0, 0], M.kov, 'x'); { const KOL = 6, LOP = 16, lop = mnoho(rotor, new BoxGeometry(0.05, 1, 0.075), latka(0xe8edf2, { roughness: 0.35, metalness: 0.35 }), KOL * LOP), e = new Quaternion(), osa = new Vector3(1, 0, 0); for (let i = 0; i < KOL; i++) { const x = -0.62 + i * 0.215, r = 0.17 + ((x + 0.8) / 1.4) * 0.33; for (let j = 0; j < LOP; j++) { const u = (j * 2 * Math.PI) / LOP; e.setFromAxisAngle(osa, u); v.set(x, (Math.cos(u) * r) / 2, (Math.sin(u) * r) / 2); lop.setMatrixAt(i * LOP + j, mat4.compose(v, e, meritko.set(1, r, 1))); } } lop.castShadow = true; }
  // generátor, transformátor a stožár
  const zluta = latka(0xf0b429, { roughness: 0.5 }); valec(elektrarna, 0.38, 0.85, [1.4, 1.5, 0], zluta, 'x'); for (const x of [1.12, 1.4, 1.68]) valec(elektrarna, 0.4, 0.05, [x, 1.5, 0], latka(0xc98f12), 'x'); kvadr(elektrarna, [0.8, 0.2, 0.7], [1.4, 1.05, 0], rezBeton); for (const x of [1.1, 1.7]) kvadr(elektrarna, [0.12, 0.95, 0.5], [x, 0.475, -0.1], rezBeton);
  kvadr(elektrarna, [0.55, 0.45, 0.4], [1.4, 0.23, -1.5], latka(0x7d8a97)); const stoz = skupina(elektrarna); stoz.position.set(1.4, 0, -2.2); for (const s of [-1, 1]) { const n = valec(stoz, 0.025, 3.42, [s * 0.14, 1.7, 0], tmavy); n.rotation.z = s * 0.082; } for (const y of [2.65, 3.05]) kvadr(stoz, [1.1, 0.05, 0.05], [0, y, 0], tmavy); for (const y of [0.7, 1.4, 2.1]) kvadr(stoz, [0.44 - y * 0.1, 0.03, 0.03], [0, y, 0], tmavy);
  const drat = { r: 0.014, mat: S.ploche(0x3a3f47), zaobleni: 0.2 }; S.drat(elektrarna, [[1.4, 1.88, 0], [1.4, 2.2, -0.6], [1.4, 0.75, -1.5], [1.4, 0.45, -1.5]], drat); for (const s of [-1, 1]) S.drat(elektrarna, [[1.4 + s * 0.15, 0.45, -1.5], [1.4 + s * 0.5, 2.65, -2.2], [1.4 + s * 2.2, 2.5, -3.6]], drat);
  // kondenzátor: průhledná skříň, uvnitř trubka s chladicí vodou
  const kond = pridej(elektrarna, new BoxGeometry(1.25, 0.62, 0.8), pruhledna(0x9fc6e2, 0.32)); kond.position.set(0.15, 0.5, 0); for (const x of [-0.5, 0.8]) kvadr(elektrarna, [0.05, 0.7, 0.86], [x, 0.5, 0], kov); kvadr(elektrarna, [0.5, 0.22, 0.6], [0.42, 0.88, -0.06], pruhledna(0x9fc6e2, 0.3));
  // chladicí věž v řezu
  const SPODEK = 0.42, vez = skupina(elektrarna); vez.position.set(...VEZ); const plast = (d) => Array.from({ length: 15 }, (_, i) => { const y = SPODEK + (i / 14) * (3.13 - SPODEK), r = 0.72 * Math.sqrt(1 + ((y - 2.35) / 1.62) ** 2); return [r - d, y]; }); nadoba(vez, [...plast(0), ...plast(0.05).reverse()], 58, beton, rezBeton);
  // plášť nesou dvojice šikmých stojek: nahoře se sbíhají pod jeho okraj, dole se rozcházejí a stojí dál od osy
  const nohy = [], stojka = latka(0x84909d, { roughness: 0.9 }); for (let i = 0; i < 18; i++) { const u = st(i * 20 + 10); if (Math.cos(u) > 0.55) continue; for (const d of [-7, 7]) { const a = new Vector3(1.105 * Math.sin(u), SPODEK + 0.03, 1.105 * Math.cos(u)), b = new Vector3(1.25 * Math.sin(u + st(d)), 0.08, 1.25 * Math.cos(u + st(d))), n = valec(vez, 0.028, a.distanceTo(b), a.clone().add(b).multiplyScalar(0.5).toArray(), stojka); n.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), a.clone().sub(b).normalize()); nohy.push([n, a.distanceTo(b) / 2]); } }
  valec(vez, 1.32, 0.1, [0, 0.05, 0], rezBeton); valec(vez, 1.18, 0.04, [0, 0.1, 0], latka(0x9fc6e2, { roughness: 0.25 }));
  const DEST = 60, dest = mnoho(vez, koule, new MeshBasicMaterial({ color: BARVY.chladici, transparent: true, toneMapped: false }), DEST), PARA = 16, para = Array.from({ length: PARA }, () => { const m = new Mesh(new SphereGeometry(1, 20, 14), new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); vez.add(m); return m; });
  const nah = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
  let tik = 0; const vp = new Vector3();
  function proud() {
    for (const o of OKRUHY) { const n = POCET[o], k = krivky[o]; for (let i = 0; i < n; i++) { k.getPointAt((((i / n + (tik * 0.42) / k.getLength()) % 1) + 1) % 1, vp); const mimo = o === 'chladici' && vp.x > 2.95 && vp.y > 0.75; umisti(kulicky[o], i, vp, mimo ? 1e-4 : 0.058); } kulicky[o].instanceMatrix.needsUpdate = true; }
    rotor.rotation.x = -tik * 2.4;
    for (let i = 0; i < DEST; i++) { const r = 0.95 * Math.sqrt(nah(i, 1)), u = 6.283 * nah(i, 2), y = 1.05 - 0.92 * ((nah(i, 3) + tik * 0.8) % 1); vp.set(r * Math.cos(u), y, r * Math.sin(u)); umisti(dest, i, vp, 0.022); } dest.instanceMatrix.needsUpdate = true;
    para.forEach((m, i) => { const f = (i / PARA + tik * 0.09) % 1, r = 0.22 + 0.42 * f; m.position.set(0.35 * Math.sin(i * 2.4) + 0.35 * f * f, 2.1 + 2.1 * f, 0.3 * Math.cos(i * 1.9)); m.scale.setScalar(r); m.material.opacity = 0.5 * Math.sin(Math.PI * Math.min(1, f * 1.02)) ** 0.8; });
  }

  // ---------- 2 reaktor v řezu ----------
  const R = 1.95, KROK = 0.235; nadoba(reaktor, [...oblouk(R + 0.16, 1.0, 1.0, -90, 0), [R + 0.16, 4.9], [R - 0.02, 4.9], [R - 0.02, 1.0], ...oblouk(R - 0.02, 1.0, 0.84, 0, -90)], 84, kov, rezKov);
  const viko = latka(0xc3ccd5, { roughness: 0.45, metalness: 0.3, side: DoubleSide }); nadoba(reaktor, [[R + 0.3, 4.92], [R + 0.3, 5.14], ...oblouk(R + 0.02, 5.14, 0.82, 0, 90), ...oblouk(R - 0.14, 5.14, 0.68, 90, 0), [R - 0.14, 4.92]], 84, viko, rezKov);
  nadoba(reaktor, [[1.76, 0.72], [1.76, 3.75], [1.71, 3.75], [1.71, 0.72]], 84, latka(0x7f8b97, { side: DoubleSide }), rezKov);
  const vodaR = pridej(reaktor, new CylinderGeometry(R - 0.04, R - 0.04, 3.9, 64, 1, false, st(88), st(184)), pruhledna(0x9fc6e2, 0.3)); vodaR.position.y = 2.95; vodaR.castShadow = false;
  const sipky = [], HRDLA = { vtok: [-1, 3.5, 0x2b6d94], vytok: [1, 4.3, 0xc0391b] }; for (const [s, y, b] of Object.values(HRDLA)) { const h = pridej(reaktor, new CylinderGeometry(0.33, 0.33, 0.95, 36, 1, true), kov); h.rotation.z = Math.PI / 2; h.position.set(s * (R + 0.6), y, 0); const m = latka(b); sipky.push(m); valec(reaktor, 0.09, 0.62, [s * (R + 1.3), y, 0], m, 'x'); S.sipka(reaktor, new Vector3(s * (R + 1.3) + 0.42, y, 0), new Vector3(1, 0, 0), m, 1.7); }
  // palivové články: přední polovina je odříznutá, tyče zajíždějí přímo do článků
  const zadni = MISTA.filter((q) => q[1] <= 1e-9), stredni = (q) => Math.abs(q[1]) < 1e-9, clanky = mnoho(reaktor, new CylinderGeometry(0.128, 0.128, ZDVIH, 6), palivo, zadni.length); zadni.forEach(([x, y], i) => { v.set(x * KROK, (ZONA[0] + ZONA[1]) / 2, y * KROK); clanky.setMatrixAt(i, mat4.compose(v, q0, meritko.set(1, 1, 1))); }); clanky.castShadow = clanky.receiveShadow = true;
  const sTyci = zadni.filter((q) => q[2]), tyce = skupina(reaktor), TYC = [0.055, 0.028]; for (const q of sTyci) { const x = q[0] * KROK, z = q[1] * KROK + (stredni(q) ? 0.12 : 0); valec(tyce, TYC[0], ZDVIH, [x, 0, z], tmavy); valec(tyce, TYC[1], 1.6, [x, ZDVIH / 2 + 0.8, z], M.kov); valec(reaktor, 0.075, 0.95, [x, 6.2 - 0.12 * Math.hypot(x, z) ** 2, z], M.kov); }
  const CEST = 7, NAC = 16, vodni = mnoho(reaktor, koule, new MeshStandardMaterial({ roughness: 0.35 }), CEST * NAC), cesty = Array.from({ length: CEST }, (_, i) => { const x = -1.35 + i * 0.45; return drahy([[-3.5, 3.5, 0.2], [-1.86, 3.5, 0.2], [-1.86, 0.62, 0.2], [Math.min(-0.9, x), 0.3, 0.24], [x, 0.55, 0.26], [x, 3.7, 0.26], [Math.max(x + 0.2, 0.6), 4.3, 0.26], [3.5, 4.3, 0.2]]); }), studena = new Color(0x2b6d94), horka = new Color(0xe0431f), pomoc = new Color(); cesty.forEach((k) => { k.arcLengthDivisions = 200; });
  let stav = { okruh: 'vse', z: 0.5, vykon: 50, rozebrano: 0, dil: '' };
  function voda() { cesty.forEach((k, c) => { for (let i = 0; i < NAC; i++) { const f = ((i + c * 0.37) / NAC + tik * 0.075) % 1; k.getPointAt(f, vp); umisti(vodni, c * NAC + i, vp, 0.05); const ohrev = vp.x > -1.7 ? Math.min(1, Math.max(0, (vp.y - ZONA[0]) / ZDVIH)) : 0; vodni.setColorAt(c * NAC + i, pomoc.copy(studena).lerp(horka, ohrev * Math.min(1, stav.vykon / 60))); } }); vodni.instanceMatrix.needsUpdate = true; vodni.instanceColor.needsUpdate = true; }

  // ---------- 3 rozkládací reaktor ----------
  const naDily = rozkladaciReaktor({ S, pridej, reaktor: rozklad, nadoba, oblouk, barvy });

  // ---------- stav a pohledy ----------
  const SMER = { elektrarna: new Vector3(0.06, 0.4, 1).normalize(), reaktor: new Vector3(0.12, 0.16, 1).normalize(), rozklad: new Vector3(0.05, 0.2, 1).normalize() }, CIL = { elektrarna: [0, 1.78, -0.35], reaktor: [0, 3.35, 0], rozklad: [-0.1, 4.15, 0] }, MIRY = { elektrarna: [2.75, 4.5, 1.2], reaktor: [3.75, 3.9, 1.4], rozklad: [4.85, 7.15, 1.6] };
  const vychozi = () => { const tan = Math.tan((kamera.fov * Math.PI) / 360), [vys, sir, pred] = MIRY[pohled]; zaklad.pohled(SMER[pohled], new Vector3(...CIL[pohled]), Math.max(vys / tan, sir / (tan * kamera.aspect)) + pred); };
  const kotvy = { reaktor: [-3.35, 0.42, 0.3], parogenerator: [-1.75, 1.76, 0.12], cerpadlo: [-2.4, 0.55, 0.18], kontejnment: [-2.7, 3.08, 0], turbina: [0.1, 1.95, 0], generator: [1.3, 1.88, 0.1], kondenzator: [0.35, 0.24, 0.4], vez: [3.3, 3.1, -0.4], stozar: [1.4, 3.35, -2.2], palivo: [1.1, 1.5, 0.05], nadoba: [2.1, 2.2, 0], pohon: [0.71, 6.5, 0.1], vtok: [-3.0, 3.5, 0.1], vytok: [3.0, 4.3, 0.1] };
  proud(); voda();
  return {
    ovladani, vychozi, velikost(a, b) { zaklad.velikost(a, b); vychozi(); },
    pohled(novy) { pohled = novy; for (const [k, g] of Object.entries(pohledy)) g.visible = k === novy; vychozi(); },
    ukaz(novy) {
      stav = { ...stav, ...novy }; for (const o of OKRUHY) { const s = stav.okruh === 'vse' || stav.okruh === o; latkyT[o].opacity = s ? 0.42 : 0.1; kulicky[o].material.opacity = s ? 1 : 0.12; } dest.material.opacity = stav.okruh === 'vse' || stav.okruh === 'chladici' ? 0.8 : 0.15;
      naDily.ukaz(stav.rozebrano, stav.dil);
      tyce.position.y = ZONA[1] + ZDVIH / 2 - stav.z * ZDVIH; palivo.emissiveIntensity = pohled === 'reaktor' ? (1.2 * Math.min(110, stav.vykon)) / 100 : 0.45; sipky[1].color.set(stav.vykon >= HORKA ? 0xc0391b : 0x2b6d94);
    },
    // posune děj o dt sekund a řekne, jestli se má kreslit dál
    krok(dt, klid) { if (pohled === 'rozklad') return false; if (!klid) tik += dt; if (pohled === 'elektrarna') proud(); else voda(); return !klid; },
    bod: (n) => zaklad.naPlatne(pohled === 'rozklad' ? v.set(...naDily.bod(n)) : n === 'tyc' ? v.set(-3 * KROK, tyce.position.y + 0.25, 0.18) : v.set(...kotvy[n])), natoceni: () => zaklad.natoceni(SMER[pohled]), prekresli() { S.cedule.forEach((c) => c()); }, kresli: () => zaklad.kresli(),
    // pro kontrolu: co je vidět a kde to je
    kontrola: () => { const cti = (m, i) => { m.getMatrixAt(i, mat4); mat4.decompose(v, q0.clone(), meritko); return [v.x, v.y, v.z, meritko.x]; }, vse = (m) => Array.from({ length: m.count }, (_, i) => cti(m, i)); return { pohled, rozklad: naDily.kontrola(), tik, okruh: stav.okruh, sviti: OKRUHY.filter((o) => kulicky[o].material.opacity === 1), otoceni: rotor.rotation.x, proudy: pohled === 'elektrarna' ? Object.fromEntries(OKRUHY.map((o) => [o, vse(kulicky[o])])) : {}, cesty: CESTY, stojky: nohy.map(([n, l]) => [l, -l].map((y) => new Vector3(0, y, 0).applyQuaternion(n.quaternion).add(n.position).toArray())), tyceDole: tyce.position.y - ZDVIH / 2, clanku: clanky.count, tyci: sTyci.length, zar: palivo.emissiveIntensity, voda: pohled === 'reaktor' ? vse(vodni) : [] }; },
  };
}
