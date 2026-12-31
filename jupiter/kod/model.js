import { Mesh, Vector3, TubeGeometry, CatmullRomCurve3, TorusGeometry, SphereGeometry, ConeGeometry, BoxGeometry, MeshBasicMaterial, AdditiveBlending } from 'three';
import { zalozPlanetu } from '../../spolecne/kod/planeta3d.js';
import { VRSTVY, POLOMER, PRUMER, ZPLOSTENI, OTOCKA, MESICE } from './vypocet.js';

const rad = Math.PI / 180;
export const MISTA = { skvrna: { sirka: -19.8, delka: -48.8, vzd: 0.7 }, zona: { sirka: 0, delka: -20, vzd: 0.75 }, pas: { sirka: 12, delka: 20, vzd: 0.7 }, pol: { sirka: 80, delka: 0, vzd: 0.9 } };
// čtyři měsíce vedle sebe, největší má poloměr 1
const RADA = { io: -3.45, europa: -1.75, ganymed: 0.35, callisto: 2.75 }, RM = Object.fromEntries(MESICE.map((k) => [k, PRUMER[k] / PRUMER.ganymed]));
const PLANETA = 0.62, SKLON = 10.3, IOX = 5.9 * PLANETA; // pohled na magnetické pole: poloměr Jupiteru v obrázku, sklon magnetu, vzdálenost Io

export function vytvorModel(platno) {
  const M = zalozPlanetu(platno, {
    polomer: POLOMER, barva: 0xc8a888, mapa: 'data/jupiter.webp', mista: MISTA, celo: [4, -20], vrstvy: VRSTVY, posuny: { plyn: -3.4, kapalny: -1.3, kovovy: 1.5, jadro: 3.6 }, rozlozeno: [0.2, 3.2],
    srovnani: [{ id: 'zeme', km: PRUMER.zeme, x: -2.3, mapa: 'data/zeme.webp', barva: 0x1d4f8f, naklon: 23.4, natoceni: -100, den: 1 }, { id: 'jupiter', km: PRUMER.jupiter, x: 0.5, mapa: 'data/jupiter.webp', barva: 0xc8a888, naklon: 3.1, natoceni: -45, den: OTOCKA.jupiter / 24 }],
    miraSrovnani: [2, 2.7], rychlost: 0.6,
    dalsi: {
      den: { smer: new Vector3(0, 0.12, 1), mira: [1.75, 2.9], pridej: 1 },
      pole: { smer: new Vector3(0.25, 0.2, 1), mira: [2, 3.8], pridej: 0.8, meze: [0.4, 1.3] },
      mesice: { smer: new Vector3(0, 0.04, 1), mira: [1.45, 4.25], pridej: 0.6, meze: [0.4, 1.3] },
    },
    ukaz(api, s) {
      const p = api.jaky();
      if (p === 'den') { den.jupiter.rotation.y = (s.hodin / OTOCKA.jupiter) * 2 * Math.PI; den.zeme.rotation.y = (s.hodin / OTOCKA.zeme) * 2 * Math.PI; }
      if (p === 'pole') { magnet.rotation.y = s.uhel; io.position.set(IOX * Math.cos(s.uhelIo), 0, IOX * Math.sin(-s.uhelIo)); zare.forEach((z, i) => z.material.color.setHSL(0.78 + 0.06 * Math.sin(s.uhel * 9 + i), 1, 0.62)); castice.forEach((c, i) => { const t = (s.tok + i / castice.length) % 1; c.position.copy(c.userData.cara.getPoint(t)); }); }
      if (p === 'mesice') for (const k of MESICE) mesice[k].rotation.y = s.uhel * 0.7;
    },
    kontrola: () => ({ den: [den.jupiter.rotation.y, den.zeme.rotation.y], mesice: RM, rada: RADA, zoom: vybrany, pole: { sklon: SKLON, car: cary.length, zare: zare.length, io: io.position.length() / PLANETA }, zplosteni: M.glob.scale.y }),
  });
  const { V, pohledy, kotvy } = M, latka = V.latka;
  M.glob.scale.y = ZPLOSTENI; M.telesa.jupiter.g.scale.y = ZPLOSTENI; for (const g of pohledy.vrstvy.children) g.scale.y = ZPLOSTENI;
  for (const q of VRSTVY) { const f = kotvy[`v-${q.id}`]; kotvy[`v-${q.id}`] = () => { const b = f(); b.y *= ZPLOSTENI; return b; }; }
  { const u = M.ukaz; M.ukaz = (s) => { u(s); if (M.jaky() === 'vrstvy') for (const g of pohledy.vrstvy.children) if (Math.abs(g.scale.y / g.scale.x - ZPLOSTENI) > 1e-6) g.scale.y = g.scale.x * ZPLOSTENI; V.scena.updateMatrixWorld(); }; }

  // den: obě planety stejně velké, aby šlo otáčení porovnat; vlaječka stojí na rovníku
  const den = {}, vlajka = (g, r) => { const t = new Mesh(new BoxGeometry(0.035, 0.035, 0.42), latka(0xffffff)), v = new Mesh(new BoxGeometry(0.02, 0.2, 0.26), new MeshBasicMaterial({ color: 0xff4a36 })); t.position.set(0, 0, r + 0.18); v.position.set(0, 0.11, r + 0.27); g.add(t, v); };
  for (const [k, x, z] of [['jupiter', -1.55, ZPLOSTENI], ['zeme', 1.55, 1]]) { const o = V.skupina(pohledy.den), g = V.skupina(o); o.position.x = x; o.scale.y = z; const koule = V.koule(g, 1.25, k === 'jupiter' ? M.povrch : V.obrazek('data/zeme.webp', latka(0x1d4f8f))); koule.rotation.y = k === 'jupiter' ? -0.75 : -1.8; vlajka(g, 1.25); den[k] = g; kotvy[`den-${k}`] = () => new Vector3(x, -1.25 * z, 0); }

  // magnetické pole: čáry r = L · sin² θ kolem nakloněné osy, vycházejí na severu a vracejí se na jihu
  const magnet = V.skupina(pohledy.pole), osa = V.skupina(magnet), cary = [], castice = [], zare = []; osa.rotation.z = -SKLON * rad;
  { const o = V.skupina(magnet); o.scale.y = ZPLOSTENI; V.koule(o, PLANETA, M.povrch); }
  const svit = new MeshBasicMaterial({ color: 0x6fb4ff, transparent: true, opacity: 0.55 }), hrotL = new MeshBasicMaterial({ color: 0x9fd0ff });
  for (const L of [2.1, 3.4, 5.9]) for (let i = 0; i < 8; i++) {
    const fi = (i / 8) * 2 * Math.PI + (L === 3.4 ? 0.39 : 0), t0 = Math.asin(Math.sqrt(1 / L)), body = Array.from({ length: 41 }, (_, j) => { const t = t0 + ((Math.PI - 2 * t0) * j) / 40, r = L * Math.sin(t) ** 2 * PLANETA; return new Vector3(r * Math.sin(t) * Math.cos(fi), r * Math.cos(t), r * Math.sin(t) * Math.sin(fi)); });
    const c = new CatmullRomCurve3(body); osa.add(new Mesh(new TubeGeometry(c, 60, 0.011, 6), svit)); cary.push(c);
    const h = new Mesh(new ConeGeometry(0.045, 0.14, 10), hrotL), t = 0.3; h.position.copy(c.getPoint(t)); h.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), c.getTangent(t).normalize()); osa.add(h);
    if (L === 5.9) { const b = new Mesh(new SphereGeometry(0.028, 10, 8), new MeshBasicMaterial({ color: 0xffd23f })); b.userData.cara = c; osa.add(b); castice.push(b); }
  }
  for (const s of [1, -1]) for (const [q, w, o] of [[17, 0.022, 1], [17, 0.06, 0.45], [23, 0.03, 0.5]]) { const r = PLANETA * 1.01, z = new Mesh(new TorusGeometry(r * Math.sin(q * rad), w, 8, 48), new MeshBasicMaterial({ color: 0xd070ff, transparent: true, opacity: o, blending: AdditiveBlending, depthWrite: false })); z.rotation.x = Math.PI / 2; z.position.y = s * r * Math.cos(q * rad) * ZPLOSTENI; osa.add(z); zare.push(z); }
  const io = V.koule(pohledy.pole, 0.1, V.obrazek('data/io.webp', latka(0xe0c050)), 24);
  Object.assign(kotvy, { io: () => io.position.clone().setY(-0.1), zare: () => new Vector3(-0.1, PLANETA * 0.96, 0.12), cara: () => { let b = null; for (const c of cary.slice(16)) { const q = osa.localToWorld(c.getPoint(0.4)); if (!b || q.x > b.x) b = q; } return b; } });

  // čtyři měsíce ve správném poměru, vybraný si přiblížíme
  const mesice = {}, barvy = { io: 0xd8b84a, europa: 0xd8ccb4, ganymed: 0xa89a86, callisto: 0x75695c }; let vybrany = null;
  for (const k of MESICE) { const g = V.skupina(pohledy.mesice); g.position.x = RADA[k]; mesice[k] = V.koule(g, RM[k], V.obrazek(`data/${k}.webp`, latka(barvy[k]))); mesice[k].rotation.y = 0; kotvy[`m-${k}`] = () => new Vector3(RADA[k], -RM[k], 0); }
  const vychozi = M.vychozi; M.vychozi = () => { vychozi(); if (M.jaky() === 'mesice' && vybrany) { const r = RM[vybrany]; V.pohled(new Vector3(0, 0.05, 1).normalize(), new Vector3(RADA[vybrany], 0, 0), V.odstup(r * 1.35, r * 1.35) + 0.5, [0.4, 1.4]); } };
  M.naMesic = (k) => { vybrany = k; if (M.jaky() === 'mesice') { M.vychozi(); V.prekresli(); } };
  return M;
}
