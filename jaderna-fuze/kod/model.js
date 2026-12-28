import { Mesh, MeshBasicMaterial, SphereGeometry, LatheGeometry, ShapeGeometry, ExtrudeGeometry, TorusGeometry, TubeGeometry, ConeGeometry, CatmullRomCurve3, Shape, Path, Vector2, Vector3, DoubleSide } from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { dily, Y } from '../../spolecne/kod/dily.js';

const st = (x) => (x * Math.PI) / 180;
export const R = 2.05, CIVEK = 18, VYREZ = 44, Q = 2; // poloměr prstence, počet cívek, polovina výřezu ve stupních, Q oběhů dokola na jedno ovinutí siločáry
// průřez ve tvaru D: u je úhel v průřezu, 0 je vnější strana, 90° nahoře
export const dcko = (u, a, k = 1.55) => [R + a * Math.cos(u + 0.35 * Math.sin(u)), k * a * Math.sin(u)];
// bod v prstenci: f je úhel dokola (0 směřuje k nám, roste doprava, shora proti směru hodin)
export const vPrstenci = (f, u, a, k) => { const [r, y] = dcko(u, a, k); return [r * Math.sin(f), y, r * Math.cos(f)]; };
// siločára, která se ovíjí: proud teče ve směru rostoucího f, jeho pole jde na vnější straně dolů, u proto klesá
export const siloc = (s, u0, a = 0.42) => vPrstenci(s, u0 - s / Q, a);

export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: -2.62, dosah: 5 }), { kamera, ovladani, pridej } = zaklad, S = dily(zaklad, barvy), { latka, skupina, valec } = S, v = new Vector3();
  const stroj = skupina(), pole = skupina(), pohledy = { stroj, pole }; let pohled = 'stroj', stav = { cast: 'vse', posun: 0, co: 'civky' }, tik = 0;
  const pruhl = (b, d = {}) => { const m = latka(b, { side: DoubleSide, transparent: true, ...d }); return m; }, sviti = (b, o) => new MeshBasicMaterial({ color: b, transparent: true, opacity: o, toneMapped: false, depthWrite: false, side: DoubleSide });
  const body = (a, od = 0, po = 360, k = 1.55, n = 48) => Array.from({ length: n + 1 }, (_, i) => new Vector2(...dcko(st(od + ((po - od) * i) / n), a, k)));
  const L = { civky: [pruhl(0xc9722c, { roughness: 0.34, metalness: 0.25 }), pruhl(0xa85a1f, { roughness: 0.4, metalness: 0.25 }), pruhl(0x7d93ab, { roughness: 0.4, metalness: 0.4 })], komora: [pruhl(0xc3ccd6, { roughness: 0.45, metalness: 0.35 }), pruhl(0x8b97a3, { roughness: 0.6 })], plazma: [sviti(0xe06bb0, 0.62), sviti(0xffd9f0, 0.85)] };

  // ---------- 1 celý stroj ----------
  // cívky kolem prstence
  const tvarCivky = new Shape(body(1.14)); tvarCivky.holes.push(new Path(body(0.94).reverse())); const geoCivky = new ExtrudeGeometry(tvarCivky, { depth: 0.17, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 }); geoCivky.translate(0, 0, -0.085);
  const uhly = Array.from({ length: CIVEK }, (_, i) => ((i + 0.5) * 360) / CIVEK).map((f) => (f > 180 ? f - 360 : f)), postavCivky = (g, ktere, mat) => ktere.map((f) => { const m = pridej(g, geoCivky, mat); m.rotation.y = st(f - 90); m.userData.f = st(f); return m; });
  const civky = postavCivky(stroj, uhly.filter((f) => Math.abs(f) > VYREZ - 4), L.civky[0]);
  // prostřední cívka
  const stred = (g, mat, tmavy) => { const s = skupina(g); valec(s, 0.6, 3.1, [0, 0, 0], mat); for (let i = 0; i < 13; i++) { const t = pridej(s, new TorusGeometry(0.6, 0.035, 8, 48), tmavy); t.rotation.x = Math.PI / 2; t.position.y = -1.44 + i * 0.24; } return s; }, prostredni = stred(stroj, L.civky[0], L.civky[1]);
  // vodorovné prstencové cívky, vpředu vynechané
  const prstence = [[1.25, 1.95], [2.6, 1.9], [3.5, 0.95], [3.5, -0.95], [2.6, -1.9], [1.25, -1.95]].map(([r, y]) => { const m = pridej(stroj, new TorusGeometry(r, 0.085, 14, 90, st(360 - 2 * VYREZ)), L.civky[2]); m.rotation.set(-Math.PI / 2, 0, st(-90 + VYREZ)); m.position.y = y; m.userData.y = y; return m; });
  // komora ze dvou polovin s výřezem vpředu
  const komora = [[0, 180], [180, 360]].map(([a, b]) => { const g = skupina(stroj), prof = [...body(0.84, a, b, 1.55, 24), ...body(0.76, a, b, 1.55, 24).reverse()]; pridej(g, new LatheGeometry([...prof, prof[0]], 90, st(VYREZ), st(360 - 2 * VYREZ)), L.komora[0]); for (const u of [VYREZ, 360 - VYREZ]) pridej(g, new ShapeGeometry(new Shape(prof)), L.komora[1]).rotation.y = st(u - 90); return g; });
  // plazma: prstenec a žhavější střed; kreslí se až nakonec, jinak by závity cívky za ním ležely přes něj
  const plazmy = (g, mat) => [[0.6, mat[0]], [0.34, mat[1]]].map(([a, m], i) => { const p = new Mesh(new LatheGeometry(body(a), 120), m); p.renderOrder = i + 1; g.add(p); return p; }); plazmy(stroj, L.plazma);

  // ---------- 2 co drží plazma: siločáry a proud ----------
  const duch = sviti(0xe06bb0, 0.2), modra = latka(0x2b6d94, { roughness: 0.45 }), cervena = latka(0xc0391b, { roughness: 0.45 }), jadro = latka(0xc62828, { roughness: 0.4 }); { const p = new Mesh(new LatheGeometry(body(0.62), 120), duch); pole.add(p); }
  const trubka = (g, body3, r, mat, uzavrena = true) => pridej(g, new TubeGeometry(new CatmullRomCurve3(body3.map((q) => new Vector3(...q)), uzavrena), body3.length * 2, r, 8, uzavrena), mat);
  const sipka = (g, misto, smer, mat, k = 1) => { const m = pridej(g, new ConeGeometry(0.09 * k, 0.26 * k, 16), mat); m.position.set(...misto); m.quaternion.setFromUnitVectors(Y, v.set(...smer).normalize()); return m; };
  const kruhF = (u, a, n = 72) => Array.from({ length: n }, (_, i) => vPrstenci((i * 2 * Math.PI) / n, u, a)), vrstva = { civky: skupina(pole), proud: skupina(pole), spolu: skupina(pole) }, smerF = (f) => [Math.cos(f), 0, -Math.sin(f)], sipky = { civky: [], proud: [], pole: [] };
  const civkyP = pruhl(0xc9722c, { roughness: 0.34, metalness: 0.25 }); postavCivky(vrstva.civky, uhly.filter((f) => Math.abs(f) > VYREZ - 4), civkyP); stred(pole, latka(0xc9722c, { roughness: 0.34, metalness: 0.25 }), latka(0xa85a1f));
  for (let i = 0; i < 5; i++) { const u = st(i * 72 + 18); trubka(vrstva.civky, kruhF(u, 0.42), 0.022, modra); for (let j = 0; j < 5; j++) { const f = st(j * 72 + i * 14), misto = vPrstenci(f, u, 0.42); sipka(vrstva.civky, misto, smerF(f), modra); sipky.civky.push([misto, smerF(f)]); } }
  trubka(vrstva.proud, kruhF(0, 0), 0.06, cervena); for (let j = 0; j < 6; j++) { const f = st(j * 60), misto = vPrstenci(f, 0, 0); sipka(vrstva.proud, misto, smerF(f), cervena, 1.9); sipky.proud.push([misto, smerF(f)]); }
  for (let j = 0; j < 12; j++) { const f = st(j * 30 + 15); trubka(vrstva.proud, Array.from({ length: 40 }, (_, i) => vPrstenci(f, (i * 2 * Math.PI) / 40, 0.55)), 0.022, modra); const misto = vPrstenci(f, 0, 0.55); sipka(vrstva.proud, misto, [0, -1, 0], modra); sipky.pole.push([misto, [0, -1, 0]]); }
  const LINEK = 3; for (let i = 0; i < LINEK; i++) trubka(vrstva.spolu, Array.from({ length: 160 }, (_, j) => siloc((j * 2 * Math.PI * Q) / 160, (i * 2 * Math.PI) / LINEK)), 0.024, modra);
  // jádra krouží kolem siločar a letí podél nich
  const KULICEK = 12, kulicky = Array.from({ length: KULICEK }, () => { const m = pridej(vrstva.spolu, new SphereGeometry(0.085, 20, 14), jadro); return m; }), t3 = new Vector3(), n1 = new Vector3(), n2 = new Vector3();
  const poloha = (i, cas) => { const s = (i / KULICEK) * 2 * Math.PI * Q + cas * 0.9, u0 = ((i % LINEK) * 2 * Math.PI) / LINEK, p = siloc(s, u0), q = siloc(s + 0.01, u0), g = cas * 9 + i; t3.set(q[0] - p[0], q[1] - p[1], q[2] - p[2]).normalize(); n1.crossVectors(t3, Y).normalize(); n2.crossVectors(t3, n1); return [0, 1, 2].map((k) => p[k] + 0.1 * (Math.cos(g) * n1.getComponent(k) + Math.sin(g) * n2.getComponent(k))); };
  const rozestav = () => kulicky.forEach((m, i) => m.position.set(...poloha(i, tik))); rozestav();

  // ---------- stav a pohledy ----------
  const SMER = { stroj: new Vector3(0.12, 0.42, 1).normalize(), pole: new Vector3(0.12, 0.72, 1).normalize() }, CILE = { stroj: [0, 0, 0], pole: [0, -0.1, 0] }, MIRY = { stroj: [2.5, 3.6, 2.9], pole: [2.3, 3.5, 2.6] };
  const vychozi = () => { const tan = Math.tan((kamera.fov * Math.PI) / 360), [vys, sir, pred] = MIRY[pohled]; zaklad.pohled(SMER[pohled], new Vector3(...CILE[pohled]), Math.max(vys / tan, sir / (tan * kamera.aspect)) + pred); };
  const kotvy = { plazma: () => [0.1, 0.35, R + 0.55], stredP: () => [0, prostredni.position.y + 1.45, 0.6], pole_civka: () => [2.95 * Math.sin(st(70)), 0.6, 2.95 * Math.cos(st(70))], pole_silo: () => vPrstenci(st(20), st(18), 0.42), pole_proud: () => vPrstenci(st(-12), 0, 0), pole_pole: () => vPrstenci(st(45), st(60), 0.55), pole_srou: () => siloc(6.0, 0), pole_jadro: () => kulicky.map((m) => m.position).reduce((a, b) => (b.z > a.z ? b : a)).toArray() };
  const naStroji = { civka: () => { const c = civky.reduce((a, b) => (Math.abs(b.userData.f - st(70)) < Math.abs(a.userData.f - st(70)) ? b : a)), [r, y] = dcko(st(40), 1.14); return [c.position.x + r * Math.sin(c.userData.f), y, c.position.z + r * Math.cos(c.userData.f)]; }, komora: () => { const [r, y] = dcko(st(60), 0.8); return [r * Math.sin(st(-VYREZ)), y + komora[0].position.y, r * Math.cos(st(-VYREZ))]; }, prstenec: () => [3.5 * Math.sin(st(-60)), prstence[3].position.y, 3.5 * Math.cos(st(-60)) + 0.05] };
  return {
    ovladani, vychozi, velikost(a, b) { zaklad.velikost(a, b); vychozi(); },
    pohled(novy) { pohled = novy; for (const [k, g] of Object.entries(pohledy)) g.visible = k === novy; vychozi(); },
    // cast: která část stroje svítí, posun: jak moc je rozložený (0 až 1), co: které pole je vidět
    ukaz(novy) {
      stav = { ...stav, ...novy }; const t = stav.posun; stroj.scale.setScalar(1 - 0.42 * t);
      for (const [k, ms] of Object.entries(L)) ms.forEach((m, i) => { const s = stav.cast === 'vse' || stav.cast === k; m.opacity = (k === 'plazma' ? [0.62, 0.85][i] : 1) * (s ? 1 : 0.13); m.depthWrite = k !== 'plazma' && s; });
      civky.forEach((c) => c.position.set(2.1 * t * Math.sin(c.userData.f), 0, 2.1 * t * Math.cos(c.userData.f))); prostredni.position.y = 2.6 * t; komora[0].position.y = 1.55 * t; komora[1].position.y = -1.55 * t; prstence.forEach((p) => { p.position.y = p.userData.y + Math.sign(p.userData.y) * 1.9 * t; });
      for (const [k, g] of Object.entries(vrstva)) g.visible = k === stav.co;
    },
    krok(dt) { tik += dt; rozestav(); },
    bod: (n) => { const f = naStroji[n]; return zaklad.naPlatne(f || n === 'plazma' || n === 'stredP' ? stroj.localToWorld(v.set(...(f || kotvy[n])())) : v.set(...kotvy[n]())); },
    natoceni: () => zaklad.natoceni(SMER[pohled]), prekresli() { S.cedule.forEach((c) => c()); }, kresli: () => zaklad.kresli(),
    // pro kontrolu: co je vidět a kde to je
    kontrola: () => ({ pohled, ...stav, tik, viditelne: Object.keys(pohledy).filter((k) => pohledy[k].visible), sviti: Object.keys(L).filter((k) => L[k][0].opacity > 0.5), civek: civky.length, civky: civky.map((c) => c.position.toArray()), prostredni: prostredni.position.y, komora: komora.map((g) => g.position.y), prstence: prstence.map((p) => p.position.y), vrstvy: Object.keys(vrstva).filter((k) => vrstva[k].visible), kulicky: kulicky.map((m) => m.position.toArray()), sipky }),
  };
}
