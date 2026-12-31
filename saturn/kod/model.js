import { Mesh, Vector3, Vector2, Matrix4, Object3D, Color, RingGeometry, SphereGeometry, IcosahedronGeometry, ConeGeometry, BoxGeometry, InstancedMesh, ShaderMaterial, MeshBasicMaterial, MeshStandardMaterial, DoubleSide } from 'three';
import { naKouli } from '../../spolecne/kod/vesmir3d.js';
import { zalozPlanetu } from '../../spolecne/kod/planeta3d.js';
import { VRSTVY, POLOMER, PRUMER, ZPLOSTENI, OTOCKA, PRSTENCE, SEST } from './vypocet.js';

const rad = Math.PI / 180, R = 2, KRAJ = [74000 / POLOMER, 140600 / POLOMER]; // obrázek řezu prstenci začíná a končí tady
export const MISTA = { prstence: { sirka: 27, delka: -20, vzd: 0.92 }, mezera: { sirka: 46, delka: 30, vzd: 0.98 }, mraky: { sirka: 14, delka: -60, vzd: 0.6 }, pol: { sirka: 80, delka: 0, vzd: 0.62 } };
// tělesa vedle sebe, největší má poloměr 1
export const MESICE = ['titan', 'merkur', 'mesic', 'enceladus'], RADA = { titan: -2.25, merkur: 0, mesic: 1.95, enceladus: 3.05 }, RM = Object.fromEntries(MESICE.map((k) => [k, PRUMER[k] / PRUMER.titan]));
const KUSU = 460, TLUS = 0.75, POLE = [9, 5]; // kusy ledu: počet, půlka tloušťky vrstvy, půlka délky a hloubky výřezu

const STIN_PRSTENCU = `
  float tp = -vPrs.y / (abs(uS.y) < 1e-4 ? 1e-4 : uS.y), xp = (length(vPrs.xz + tp * uS.xz) - uKraj.x) / (uKraj.y - uKraj.x), lp = log2(max(1.0, 2048.0 * fwidth(xp)));
  if (uMa > 0.5 && tp > 0.0 && xp > 0.0 && xp < 1.0) diffuseColor.rgb *= 1.0 - 0.85 * textureLod(uPrs, vec2(xp, 0.5), lp).a;`; // rozmazání podle vzdálenosti se počítá ručně, jinak se jemné pruhy třepí
const DEKL = 'uniform sampler2D uPrs; uniform float uMa; uniform vec3 uS; uniform vec2 uKraj; varying vec3 vPrs;\n';

export function vytvorModel(platno) {
  const M = zalozPlanetu(platno, {
    polomer: POLOMER, barva: 0xd8c48c, mapa: 'data/saturn.webp', mista: MISTA, celo: [17, -20], vrstvy: VRSTVY, posuny: { plyn: -2.7, kapalny: 0.2, jadro: 3.2 }, rozlozeno: [0.2, 2.9],
    srovnani: [{ id: 'zeme', km: PRUMER.zeme, x: -2.75, mapa: 'data/zeme.webp', barva: 0x1d4f8f, naklon: 23.4, natoceni: -100, den: 1 }, { id: 'saturn', km: PRUMER.saturn, x: 0.35, mapa: 'data/saturn.webp', barva: 0xd8c48c, naklon: 26.7, den: OTOCKA / 24 }],
    miraSrovnani: [2.35, 3.95], rychlost: 0.6,
    dalsi: {
      glob: { smer: naKouli(17, -20, 1), mira: [2.6, 4.75], pridej: 1, meze: [0.42, 1.25] },
      kusy: { smer: new Vector3(0.12, 0.2, 1), cil: [0, -0.1, 0], mira: [2.3, 2.9], pridej: 4, meze: [0.55, 1.1], uhly: [1.05, 1.75] },
      naklon: { smer: new Vector3(0, 0, 1), mira: [2.9, 4.75], pridej: 1, svetlo: [-0.28, 0] },
      sest: { smer: new Vector3(0, 1, 0.42), cil: [0, 1.62, 0.1], mira: [0.92, 1.12], pridej: 0.25, meze: [0.6, 3], uhly: [0.12, 1.45] },
      mesice: { smer: new Vector3(0, 0.04, 1), mira: [1.45, 3.75], pridej: 0.6, meze: [0.3, 1.3] },
    },
    ukaz(api, s) {
      const p = api.jaky();
      if (p === 'glob') obruc.visible = s.misto === 'mezera';
      if (p === 'naklon') nakl.g.rotation.x = s.naklon * rad;
      if (p === 'kusy') plyn(s.tok);
      if (p === 'sest') { proud.forEach((c, i) => hex(c, s.proud + i / proud.length)); zeme.forEach((z) => { z.visible = !!s.zeme; }); }
      if (p === 'mesice') { for (const k of MESICE) mesice[k].rotation.y = s.uhel * 0.7; mlha.material.opacity = vybrany === 'titan' ? 0.12 : 0.9; }
    },
    kontrola: () => ({ naklon: nakl.g.rotation.x / rad, kusu: kusy.count, obruc: obruc.visible, tok, mesice: RM, rada: RADA, zoom: vybrany, mlha: mlha.material.opacity, proud: proud[0].position.toArray(), zeme: zeme.filter((z) => z.visible).length, sest: { vrcholy: hexVrchol, zeme: zeme[0].userData.r }, prstence: soustavy.map((q) => q.mat.uniforms.uMa.value), kraj: KRAJ, zplosteni: M.glob.scale.y }),
  });
  const { V, pohledy, kotvy } = M, latka = V.latka;
  M.glob.scale.y = ZPLOSTENI; for (const g of pohledy.vrstvy.children) g.scale.y = ZPLOSTENI;
  for (const q of VRSTVY) { const f = kotvy[`v-${q.id}`]; kotvy[`v-${q.id}`] = () => { const b = f(); b.y *= ZPLOSTENI; return b; }; }
  { const u = M.ukaz; M.ukaz = (s) => { u(s); if (M.jaky() === 'vrstvy') for (const g of pohledy.vrstvy.children) if (Math.abs(g.scale.y / g.scale.x - ZPLOSTENI) > 1e-6) g.scale.y = g.scale.x * ZPLOSTENI; V.scena.updateMatrixWorld(); }; }

  // Saturn s prstenci: planeta vrhá stín na prstence a prstence na planetu, počítá se to z polohy Slunce
  const soustavy = [], slunce = new Vector3(), doVnitr = new Matrix4(), zmensi = new Matrix4(), oko = new Vector3();
  function soustava(rodic, r, koule) { // rodic má osu y jako osu Saturnu a střed ve středu planety
    const u = { uPrs: { value: null }, uMa: { value: 0 }, uS: { value: new Vector3(0, 1, 0) }, uKraj: { value: new Vector2(...KRAJ) }, uDo: { value: new Matrix4() }, uOko: { value: new Vector3() } };
    const planeta = V.obrazek('data/saturn.webp', latka(0xd8c48c));
    planeta.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.vertexShader = `varying vec3 vPrs; uniform mat4 uDo;\n${s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vPrs = (uDo * modelMatrix * vec4(transformed, 1.0)).xyz;')}`;
      s.fragmentShader = DEKL + s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>${STIN_PRSTENCU}`);
    };
    koule.material = planeta;
    const mat = new ShaderMaterial({
      uniforms: u, transparent: true, side: DoubleSide, depthWrite: false,
      vertexShader: 'uniform mat4 uDo; varying vec3 vPrs; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPrs = (uDo * w).xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `${DEKL} uniform vec3 uOko;
        void main() {
          float x = (length(vPrs.xz) - uKraj.x) / (uKraj.y - uKraj.x), l = log2(max(1.0, 1400.0 * fwidth(x))); if (uMa < 0.5 || x < 0.0 || x > 1.0) discard;
          vec4 c = textureLod(uPrs, vec2(x, 0.5), l); if (c.a < 0.01) discard;
          vec3 z = vec3(1.0, ${(1 / ZPLOSTENI).toFixed(5)}, 1.0), p = vPrs * z, s = uS * z; float a = dot(s, s), b = dot(p, s), d = b * b - a * (dot(p, p) - 1.0);
          float stin = d > 0.0 && b < 0.0 ? 0.05 : 1.0, strana = uS.y * uOko.y >= 0.0 ? 1.0 : 0.45; // z neosvětlené strany jsou prstence tmavší
          gl_FragColor = vec4(c.rgb * stin * strana, c.a);
          #include <colorspace_fragment>
        }`,
    });
    const g = new RingGeometry(KRAJ[0] * r, KRAJ[1] * r, 256, 1); g.rotateX(-Math.PI / 2); const prsten = new Mesh(g, mat); rodic.add(prsten);
    prsten.onBeforeRender = koule.onBeforeRender = () => {
      doVnitr.copy(rodic.matrixWorld).invert(); zmensi.makeScale(1 / r, 1 / r, 1 / r); u.uDo.value.copy(zmensi).multiply(doVnitr);
      slunce.copy(V.slunce.position).sub(V.slunce.target.position).transformDirection(doVnitr); u.uS.value.copy(slunce); u.uOko.value.copy(oko.copy(V.kamera.position).applyMatrix4(doVnitr));
    };
    V.textura('data/prstence.webp', true, (t) => { u.uPrs.value = t; u.uMa.value = 1; });
    const q = { g: rodic, mat, prsten, koule }; soustavy.push(q); return q;
  }
  // skutečný snímek severního pólu shora, od 70. stupně (šířka měřená od středu planety)
  function cepice(rodic, r) {
    const geo = new SphereGeometry(r * 1.0012, 72, 28, 0, 2 * Math.PI, 0, 18.2 * rad), p = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) { const beta = Math.acos(Math.min(1, p.getY(i) / (r * 1.0012))), c = (90 - Math.atan(Math.tan(Math.PI / 2 - beta) * ZPLOSTENI) / rad) / 20, f = Math.atan2(p.getZ(i), p.getX(i)); uv.setXY(i, 0.5 + 0.5 * c * Math.cos(f), 0.5 - 0.5 * c * Math.sin(f)); }
    const m = new Mesh(geo, latka(0xffffff, { transparent: true, opacity: 0 })); V.textura('data/pol.webp', true, (t) => { m.material.map = t; m.material.opacity = 1; m.material.needsUpdate = true; }); rodic.add(m); return m;
  }
  soustava(pohledy.glob, R, M.glob.children[0]); cepice(M.glob, R);
  { const t = M.telesa.saturn; t.k.scale.y = ZPLOSTENI; soustava(t.g, t.r, t.k); cepice(t.k, t.r); }
  // Cassiniho mezera se po vybrání zvýrazní
  const obruc = new Mesh(new RingGeometry((PRSTENCE.mezera[0] / POLOMER) * R, (PRSTENCE.mezera[1] / POLOMER) * R, 192), new MeshBasicMaterial({ color: 0xffd23f, side: DoubleSide, transparent: true, opacity: 0.85, depthWrite: false })); obruc.rotation.x = -Math.PI / 2; obruc.position.y = 0.004; obruc.renderOrder = 2; obruc.visible = false; pohledy.glob.add(obruc);
  // prstence nejsou na povrchu, štítek proto stojí na nich, vždycky na přivrácené straně
  const naPrstenci = (km, posun) => () => { const a = Math.atan2(V.kamera.position.x, V.kamera.position.z) + posun * rad, r = (km / POLOMER) * R; return new Vector3(r * Math.sin(a), 0, r * Math.cos(a)); };
  kotvy.prstence = naPrstenci(105000, 48); kotvy.mezera = naPrstenci((PRSTENCE.mezera[0] + PRSTENCE.mezera[1]) / 2, -52);
  kotvy.pol = () => new Vector3(0, R * ZPLOSTENI, 0);
  const videt = M.videt; M.videt = (k) => (k === 'prstence' || k === 'mezera' ? true : videt(k));

  // naklonění: díváme se ze Země, otáčí se celý Saturn
  const nakl = (() => { const g = V.skupina(pohledy.naklon), k = V.koule(g, R, latka(0xd8c48c), 128); k.scale.y = ZPLOSTENI; cepice(k, R); return soustava(g, R, k); })();
  { const p = M.pohled; M.pohled = (k) => { p(k); V.ovladani.enableRotate = k !== 'naklon'; }; }

  // kusy ledu zblízka, vedle nich dům
  const kusy = new InstancedMesh(new IcosahedronGeometry(1, 1), new MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, flatShading: true }), KUSU), parta = [], vzor = new Object3D();
  { let s = 11; const n = () => (s = (s * 16807) % 2147483647) / 2147483647, p = kusy.geometry.attributes.position, h = {}, b = new Color();
    for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map((x) => x.toFixed(2)).join(); h[k] ??= 0.78 + 0.34 * n(); p.setXYZ(i, p.getX(i) * h[k], p.getY(i) * h[k], p.getZ(i) * h[k]); } kusy.geometry.computeVertexNormals();
    for (let i = 0; i < KUSU; i++) { const r = Math.min(0.5, 0.045 / (0.06 + 0.94 * n()) ** 0.9), skala = n() < 0.07; parta.push({ r, x: (n() * 2 - 1) * POLE[0], y: (n() + n() - 1) * TLUS, z: (n() * 2 - 1) * POLE[1], t: [r * (0.8 + 0.4 * n()), r * (0.7 + 0.4 * n()), r * (0.8 + 0.4 * n())], o: [n() * 6, n() * 6, 0.4 + n()], v: 0.5 + 0.08 * (n() - 0.5) }); const j = 0.86 + 0.14 * n(); kusy.setColorAt(i, skala ? b.setRGB(0.3, 0.24, 0.2) : b.setRGB(j, j * 0.97, j * 0.92)); }
    // kolem domu a před kamerou nesmí nic velkého překážet
    kusy.frustumCulled = false; pohledy.kusy.add(kusy); }
  const DUM = [-1.15, 0.05, 1.7]; let tok = 0;
  const plyn = (t) => { tok = t; parta.forEach((k, i) => { let x = k.x + t * k.v; x = ((((x + POLE[0]) % (2 * POLE[0])) + 2 * POLE[0]) % (2 * POLE[0])) - POLE[0]; const d = Math.hypot(x - DUM[0], (k.y - DUM[1]) * 1.4, k.z - DUM[2]), vel = k.z > 2.6 && k.r > 0.16 ? 0 : Math.max(0.001, Math.min(1, (d - 0.55) / 0.35)); vzor.position.set(x, k.y, k.z); vzor.scale.set(...k.t).multiplyScalar(vel || 0.001); vzor.rotation.set(k.o[0] + t * k.o[2] * 0.6, k.o[1] + t * k.o[2] * 0.4, 0); vzor.updateMatrix(); kusy.setMatrixAt(i, vzor.matrix); }); kusy.instanceMatrix.needsUpdate = true; };
  plyn(0);
  { const g = V.skupina(pohledy.kusy), zed = latka(0xf2dcae), str = new Mesh(new ConeGeometry(0.4, 0.26, 4), latka(0xc0392b)), okno = new MeshBasicMaterial({ color: 0x35506e }); g.position.set(...DUM); g.rotation.y = 0.45; const z = new Mesh(new BoxGeometry(0.48, 0.34, 0.48), zed); str.position.y = 0.3; str.rotation.y = Math.PI / 4; g.add(z, str); for (const x of [-0.12, 0.12]) for (const y of [0.05, -0.08]) { const o = new Mesh(new BoxGeometry(0.09, 0.07, 0.01), okno); o.position.set(x, y, 0.243); g.add(o); } kotvy.dum = () => new Vector3(DUM[0], DUM[1] + 0.43, DUM[2]); }
  { const k = V.koule(pohledy.kusy, 13, V.obrazek('data/saturn.webp', latka(0xd8c48c)), 64); k.position.set(13, 9, -52); k.scale.y = ZPLOSTENI; }

  // šestiúhelník u severního pólu, proud plynu po jeho obvodu a dvě Země ve stejném měřítku
  const pol = V.skupina(pohledy.sest), kp = V.koule(pol, R, latka(0xd8c48c), 128), VR = 4 * rad, hexVrchol = (SEST.strana / POLOMER) * R; kp.scale.y = ZPLOSTENI; cepice(kp, R); soustava(pol, R, kp);
  const vyska = (r) => Math.sqrt(Math.max(0, 1 - (r / R) ** 2)) * R * ZPLOSTENI, bodHex = (t) => { const f = (((t % 1) + 1) % 1) * 6, i = Math.floor(f), a = VR - i * 60 * rad, b = a - 60 * rad, w = f - i, x = hexVrchol * (Math.cos(a) * (1 - w) + Math.cos(b) * w), z = hexVrchol * (Math.sin(a) * (1 - w) + Math.sin(b) * w), o = Math.hypot(x, z), rr = o * 0.72 + hexVrchol * 0.93 * 0.28; return new Vector3((x / o) * rr, vyska(rr) + 0.012, (z / o) * rr); };
  const proud = Array.from({ length: 18 }, () => { const m = new Mesh(new ConeGeometry(0.021, 0.085, 12), new MeshBasicMaterial({ color: 0xffd23f })); pohledy.sest.add(m); return m; }), nahoru = new Vector3(0, 1, 0);
  const hex = (m, t) => { const a = bodHex(t), b = bodHex(t + 0.006).sub(a).normalize(); m.position.copy(a); m.quaternion.setFromUnitVectors(nahoru, b); };
  const zeme = [-1, 1].map((s) => { const r = (PRUMER.zeme / 2 / POLOMER) * R, z = V.koule(pohledy.sest, r, V.obrazek('data/zeme.webp', latka(0x1d4f8f)), 48); z.position.set(s * r * 1.02, vyska(0) + r * 0.6, 0); z.rotation.y = s > 0 ? -1.8 : 1.2; z.userData.r = r; return z; });
  proud.forEach((c, i) => hex(c, i / proud.length));
  Object.assign(kotvy, { 'sest-zeme': () => zeme[1].position.clone().add(new Vector3(0.1, 0.1, 0)), 'sest-kraj': () => bodHex(0.71), 'sest-stred': () => new Vector3(0, vyska(0), 0) });

  // Titan, Merkur, Měsíc a Enceladus ve správném poměru, vybraný si přiblížíme
  const mesice = {}, barvy = { titan: 0xc09050, merkur: 0x8f8a84, mesic: 0xa8a8a8, enceladus: 0xdfe6ee }; let vybrany = null;
  for (const k of MESICE) { const g = V.skupina(pohledy.mesice); g.position.x = RADA[k]; mesice[k] = V.koule(g, RM[k], V.obrazek(`data/${k}.webp`, latka(barvy[k]))); kotvy[`m-${k}`] = () => new Vector3(RADA[k], -RM[k], 0); }
  const mlha = V.koule(pohledy.mesice, RM.titan * 1.03, latka(0xe0a23c, { transparent: true, opacity: 0.9 }), 64); mlha.position.x = RADA.titan;
  const vychozi = M.vychozi; M.vychozi = () => { vychozi(); if (M.jaky() === 'mesice' && vybrany) { const r = RM[vybrany]; V.pohled(new Vector3(0, 0.05, 1).normalize(), new Vector3(RADA[vybrany], 0, 0), V.odstup(r * 1.35, r * 1.35) + r * 0.5, [0.4, 1.4]); } };
  M.naMesic = (k) => { vybrany = k; if (M.jaky() === 'mesice') { M.vychozi(); V.prekresli(); } };
  return M;
}
