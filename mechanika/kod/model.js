import { Mesh, Group, Vector3, CatmullRomCurve3, TubeGeometry, SphereGeometry, CylinderGeometry, ConeGeometry, TorusGeometry, BoxGeometry, MeshBasicMaterial, DoubleSide } from 'three';
import { zalozPlanetu } from '../../spolecne/kod/planeta3d.js';
import { RZ, RL, HORA, RYCHLOSTI, vystrel, DRAHY, SATURN, LET, let_ } from './vypocet.js';

const jemne = (x) => { const q = Math.max(0, Math.min(1, x)); return q * q * (3 - 2 * q); }, mix = (a, b, k) => a + (b - a) * k, rad = Math.PI / 180, SVISLE = new Vector3(0, 1, 0);
export const STRELY = RYCHLOSTI.map(vystrel); // předem spočítané lety koule
export const PRIBLIZENI = STRELY.map((s) => (s.unikne || s.nej > 6000 ? 1 : s.nej > 1500 ? 0.35 : 0)); // jak daleko má kamera couvnout
const D = 2 / RZ, O = 0.42 / RZ, K = 6 / LET.D, RAK = 5.2 / SATURN.casti.reduce((a, c) => a + c.delka, 0); // měřítka pohledů: dělo, dráhy, let k Měsíci, raketa
export const MERITKA = { D, O, K, RAK };
const MIRY = { delo: { od: [2.5, 2.5, 0], do: [5.1, 5.2, -1.0] }, drahy: { od: [2.1, 3.15, 0], do: [19, 27.5, 0] }, raketa: { od: [0.9, 3.2, 0], do: [1.2, 4.55, 0] }, mesic: { od: [3.15, 3.9, 0], do: [1.9, 3.5, 0] } }; // [výška, šířka, posun středu]

export function vytvorModel(platno) {
  const dalsi = {
    delo: { smer: new Vector3(0.02, 0.02, 1), cil: [0, 0, 0], mira: [...MIRY.delo.od], pridej: 1, meze: [0.4, 1.4] },
    drahy: { smer: new Vector3(0.12, 0.5, 1), cil: [0, 0, 0], mira: [...MIRY.drahy.od], pridej: 0.6, meze: [0.35, 1.4] },
    raketa: { smer: new Vector3(0.12, 0.16, 1), cil: [-0.2, 0, 0], mira: [...MIRY.raketa.od], pridej: 0.8, meze: [0.35, 1.4], okoli: 0.9 },
    mesic: { smer: new Vector3(0, 0.75, 1), cil: [2.95, 0, 0.5], mira: [...MIRY.mesic.od], pridej: 0.8, meze: [0.12, 1.4], okoli: 0.8 },
  };
  const M = zalozPlanetu(platno, {
    polomer: 1, barva: 0x2a4a80, mapa: '../zeme/data/zeme.webp', mista: {}, celo: [0, 0], vrstvy: [{ id: 'nic', r: 1, r0: 0, barva: 0x555555, jiste: true }], posuny: { nic: 0 }, rychlost: 1, srovnani: [], miraSrovnani: [1, 1],
    dalsi,
    ukaz(api, s) { ({ delo: () => ukazDelo(s), drahy: () => ukazDrahy(s), raketa: () => ukazRaketu(s), mesic: () => ukazMesic(s) })[api.jaky()]?.(); },
    kontrola: () => ({ delo: { koule: koule.position.toArray(), videt: koule.visible, stare: stare.map((m) => m.visible), kresleno: dily.map((m, i) => (m.visible ? m.geometry.drawRange.count / m.geometry.index.count : 0)) }, drahy: Object.fromEntries(Object.entries(telesa).map(([k, t]) => [k, { p: t.g.getWorldPosition(new Vector3()).toArray(), videt: t.g.visible && t.kruh.visible }])), otoceni: zemeO.rotation.y, raketa: Object.fromEntries(Object.entries(casti).map(([k, g]) => [k, { x: g.position.x, plamen: !!g.userData.plamen?.visible }])), mesic: { lod: lod.position.toArray(), mesic: mesic.position.toArray(), oblouk: obloukM.material.opacity } }),
  }), { V, pohledy, kotvy } = M, v = new Vector3();
  const plna = (c, dal) => new MeshBasicMaterial({ color: c, ...dal }), dej = (rodic, geo, mat, x = 0, y = 0, z = 0) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); rodic.add(m); return m; };
  const trubka = (rodic, body, r, mat, dilku = 260) => { const m = new Mesh(new TubeGeometry(new CatmullRomCurve3(body), dilku, r, 6, false), mat); rodic.add(m); return m; };
  const zemekoule = (rodic, r) => { const z = V.koule(rodic, r, M.povrch, 96); return z; };
  // plynulé couvnutí kamery; oddálení posuvníkem nepřebije, co si člověk přiblížil sám
  const zoom = {}; function odstup(k, x) {
    const a = MIRY[k].od, b = MIRY[k].do, q = jemne(x), p = dalsi[k]; if (zoom[k] === x) return; const byla = zoom[k] === undefined ? null : V.odstup(p.mira[0], p.mira[1]) + p.pridej; zoom[k] = x; p.mira[0] = a[0] * (b[0] / a[0]) ** q; p.mira[1] = a[1] * (b[1] / a[1]) ** q; const st = mix(a[2], b[2], q), o = M.ovladani, c = M.kamera, nova = V.odstup(p.mira[0], p.mira[1]) + p.pridej;
    const smer = c.position.clone().sub(o.target), d = byla ? (smer.length() / byla) * nova : nova; p.cil[1] = st; o.target.set(...p.cil); o.minDistance = 0; o.maxDistance = Infinity; c.position.copy(o.target).add(smer.setLength(d)); o.minDistance = nova * p.meze[0]; o.maxDistance = nova * p.meze[1]; o.update();
  }

  // ---------- Newtonovo dělo: dráhy leží v rovině obrazu, hora je nahoře ----------
  const gd = pohledy.delo, zemeD = zemekoule(gd, 2), r0 = (RZ + HORA) * D; zemeD.rotation.y = -1.85;
  dej(gd, new ConeGeometry(0.17, HORA * D + 0.03, 24), V.latka(0x8d7f70), 0, 2 + (HORA * D) / 2 - 0.017);
  const delo = new Group(); delo.position.set(-0.03, r0 + 0.02, 0); gd.add(delo); dej(delo, new CylinderGeometry(0.03, 0.038, 0.2, 20).rotateZ(-Math.PI / 2), V.latka(0x3b4252, { roughness: 0.6 })); dej(delo, new SphereGeometry(0.038, 16, 12), V.latka(0x3b4252), -0.1);
  const BARVY = [0xff8a70, 0xff8a70, 0xffb066, 0xffb066, 0xffd23f, 0x7be0a4, 0x8fd0ff, 0x8fd0ff, 0xc9a6ff, 0xc9a6ff];
  const koule = dej(gd, new SphereGeometry(0.055, 24, 16), plna(0xffffff));
  const bodyStrely = STRELY.map((s) => { const b = []; let p = null; for (const [x, y, t] of s.body) { const q = new Vector3(x * D, y * D, 0); if (q.length() > 16) break; if (!p || q.distanceTo(p) > 0.03 || t === s.doba) { b.push(Object.assign(q, { t })); p = q; } } return b; });
  const KON = bodyStrely.map((b) => b[b.length - 1].t); // kdy koule doletí na konec nakreslené dráhy
  M.konecStrely = KON;
  const useky = 320, dily = bodyStrely.map((b, i) => { const m = trubka(gd, b, 0.016, plna(BARVY[i]), useky); m.visible = false; return m; }), stare = bodyStrely.map((b, i) => { const m = trubka(gd, b, 0.011, plna(BARVY[i], { transparent: true, opacity: 0.55 }), useky); m.visible = false; return m; });
  const naDraze = (i, k) => { const s = STRELY[i], t = k * KON[i]; let a = 1; while (a < s.body.length - 1 && s.body[a][2] < t) a++; const p = s.body[a - 1], q = s.body[a], u = Math.max(0, Math.min(1, (t - p[2]) / (q[2] - p[2] || 1))); return v.set(mix(p[0], q[0], u) * D, mix(p[1], q[1], u) * D, 0); };
  const delka = bodyStrely.map((b) => { let s = 0; const l = b.map((p, i) => (s += i ? p.distanceTo(b[i - 1]) : 0)); return { l, s }; });
  function ukazDelo(s) {
    odstup('delo', s.dal); const i = s.v, k = s.let, z = k <= 0 ? 0 : k >= 1 && !STRELY[i].nej ? 1 : k % 1 || (k > 0 ? 1 : 0); koule.position.copy(naDraze(i, z)); koule.visible = !STRELY[i].unikne || k < 1; koule.scale.setScalar(1 + s.dal * 0.9);
    let t = Math.min(1, k) * KON[i], j = 1; const b = bodyStrely[i]; while (j < b.length - 1 && b[j].t < t) j++; const u = (t - b[j - 1].t) / (b[j].t - b[j - 1].t || 1), del = (delka[i].l[j - 1] + (delka[i].l[j] - delka[i].l[j - 1]) * Math.max(0, Math.min(1, u))) / delka[i].s;
    dily.forEach((m, q) => { m.visible = q === i && k > 0; if (m.visible) m.geometry.setDrawRange(0, Math.round(del * useky) * 36); }); stare.forEach((m, q) => { m.visible = s.stare.includes(q) && q !== i; });
  }
  kotvy['d-koule'] = () => v.copy(koule.position); kotvy['d-hora'] = () => v.set(0, r0, 0); kotvy['d-dopad'] = () => { const b = bodyStrely[1]; return v.copy(b[b.length - 1]); };

  // ---------- dráhy ve správném poměru, družice zvětšené ----------
  const go = pohledy.drahy, zemeO = zemekoule(go, 0.42), telesa = {}, panel = V.latka(0x3d63b8, { emissive: 0x16285a }), kov = V.latka(0xe8ecf2, { emissive: 0x444a55 });
  const druzice = (g, m, druh) => { if (druh === 'iss') { dej(g, new CylinderGeometry(0.012, 0.012, 0.12, 12).rotateZ(Math.PI / 2), kov); for (const x of [-0.055, -0.035, 0.035, 0.055]) dej(g, new BoxGeometry(0.014, 0.004, 0.11), panel, x); } else { dej(g, new BoxGeometry(0.05, 0.06, 0.05), kov); for (const x of [-0.085, 0.085]) dej(g, new BoxGeometry(0.1, 0.045, 0.006), panel, x); } g.scale.setScalar(m); };
  for (const [k, sklon, natoc, barva, start] of [['iss', 51.6, 20, 0xff8a70, 0.1], ['gps', 55, -70, 0xffd23f, 0.55], ['geo', 0, 0, 0x7be0a4, -0.11], ['mesic', 5, 0, 0xc9d6e8, 0.06]]) {
    const r = DRAHY[k].r * O, rovina = new Group(), kruh = dej(rovina, new TorusGeometry(r, k === 'mesic' ? 0.05 : k === 'iss' ? 0.005 : 0.009, 8, 220).rotateX(Math.PI / 2), plna(barva, { transparent: true, opacity: 0.85 })), g = new Group(); rovina.rotation.set(sklon * rad, 0, 0); const obal = new Group(); obal.rotation.y = natoc * rad; obal.add(rovina); go.add(obal); rovina.add(g);
    if (k === 'mesic') V.koule(g, 2.5 * RL * O, V.obrazek('../mesic/data/mesic.webp', V.latka(0xb8b2a6)), 48); else druzice(g, k === 'iss' ? 0.75 : 1.6, k); telesa[k] = { g, kruh, r, start };
  }
  const paprsek = dej(go, new CylinderGeometry(0.006, 0.006, 1, 8).rotateZ(Math.PI / 2).translate(0.5, 0, 0), plna(0x7be0a4, { transparent: true, opacity: 0.7 })), misto = dej(go, new SphereGeometry(0.028, 16, 12), plna(0x7be0a4));
  function ukazDrahy(s) {
    odstup('drahy', s.kmesici); const h = s.hodin;
    for (const [k, t] of Object.entries(telesa)) { const u = (t.start + (h * 3600) / DRAHY[k].T) * 2 * Math.PI; t.g.position.set(t.r * Math.cos(u), 0, -t.r * Math.sin(u)); t.g.rotation.y = u + Math.PI / 2; const n = { iss: 1, gps: 2, geo: 3, mesic: 4 }[k]; t.kruh.visible = t.g.visible = s.kolik >= n; }
    zemeO.rotation.y = 0.35 + ((h * 3600) / DRAHY.geo.T) * 2 * Math.PI; const g = telesa.geo; paprsek.visible = misto.visible = g.g.visible && s.kmesici < 0.4; const u = Math.atan2(-g.g.position.z, g.g.position.x); paprsek.rotation.y = u; paprsek.position.set(0.42 * Math.cos(u), 0, -0.42 * Math.sin(u)); paprsek.scale.x = g.r - 0.42; misto.position.copy(paprsek.position);
  }
  for (const k of Object.keys(telesa)) kotvy[`o-${k}`] = () => telesa[k].g.getWorldPosition(v); kotvy['o-zeme'] = () => v.set(0, 0, 0); kotvy['o-mesic'] = () => { telesa.mesic.g.getWorldPosition(v); v.y -= 1.6; return v; };

  // ---------- Saturn V: leží, špička doprava; díly podle skutečných rozměrů ----------
  const gr = pohledy.raketa, casti = {}, bila = V.latka(0xf2f4f7, { roughness: 0.55 }), cerna = V.latka(0x20242c, { roughness: 0.6 }), stribro = V.latka(0xc4cbd6, { roughness: 0.35, metalness: 0.25 }), tryska = V.latka(0x5b5550, { roughness: 0.5, side: DoubleSide }), kapsleL = V.latka(0xffa14a, { emissive: 0x5a2c05 });
  const valec = (g, x, d, p1, p2, mat) => dej(g, new CylinderGeometry((p2 / 2) * RAK, (p1 / 2) * RAK, d * RAK, 40).rotateZ(-Math.PI / 2), mat, (x + d / 2) * RAK); // x a délky v metrech, p1 průměr vzadu, p2 vepředu
  const tryskaV = (g, x, d, p, y = 0, z = 0) => dej(g, new CylinderGeometry((p / 2) * 0.35 * RAK, (p / 2) * RAK, d * RAK, 24, 1, true).rotateZ(-Math.PI / 2), tryska, (x - d / 2) * RAK, y * RAK, z * RAK);
  const plamen = (g, x, d, p) => { const m = new Group(); for (const [k, b, o] of [[1, 0xff8a2a, 0.45], [0.62, 0xffd98a, 0.75]]) dej(m, new ConeGeometry((p / 2) * k * RAK, d * k * RAK, 28, 1, true).rotateZ(Math.PI / 2), plna(b, { transparent: true, opacity: o, depthWrite: false, side: DoubleSide }), (x - (d * k) / 2) * RAK); g.add(m); m.visible = false; g.userData.plamen = m; };
  for (const c of [...SATURN.casti.map((q) => q.id), 'kapsle', 'vez']) { casti[c] = new Group(); gr.add(casti[c]); }
  const [A, B, C, L] = SATURN.casti, ZAC = { s1: 0, s2: A.delka, s3: A.delka + B.delka, lod: A.delka + B.delka + C.delka }, CELKEM = ZAC.lod + L.delka, STRED = CELKEM / 2;
  { const g = casti.s1; valec(g, 3, 5, 10.1, 10.1, bila); valec(g, 0, 3, 11.4, 10.1, cerna); valec(g, 8, 12, 10.1, 10.1, bila); valec(g, 20, 4, 10.14, 10.14, cerna); valec(g, 24, 14, 10.1, 10.1, bila); valec(g, 38, 4, 10.14, 10.14, cerna); for (const [y, z] of [[0, 0], [3.4, 0], [-3.4, 0], [0, 3.4], [0, -3.4]]) tryskaV(g, 0.3, 3.6, 3.6, y, z); for (let i = 0; i < 4; i++) { const p = dej(g, new BoxGeometry(5 * RAK, 2.6 * RAK, 0.35 * RAK).translate(0, 6.2 * RAK, 0), bila, 3.2 * RAK); p.rotation.x = (i * Math.PI) / 2 + Math.PI / 4; } plamen(g, -3, 22, 9.5); }
  { const g = casti.s2; valec(g, 0, 4, 10.14, 10.14, cerna); valec(g, 4, 15.4, 10.1, 10.1, bila); valec(g, 19.4, 5.5, 10.1, 6.6, bila); for (const [y, z] of [[0, 0], [2.6, 0], [-2.6, 0], [0, 2.6], [0, -2.6]]) tryskaV(g, 0.2, 2.6, 2.1, y, z); plamen(g, -2.4, 14, 7.5); }
  { const g = casti.s3; valec(g, 0, 3, 6.64, 6.64, cerna); valec(g, 3, 14.8, 6.6, 6.6, bila); valec(g, 17.8, 1, 6.64, 6.64, cerna); tryskaV(g, 0.2, 2.6, 2.1); plamen(g, -2.4, 11, 4.4); }
  { const g = casti.lod; valec(g, 0, 8.5, 6.6, 3.9, bila); valec(g, 8.5, 5, 3.9, 3.9, stribro); valec(g, 13.5, 0.5, 3.94, 3.94, cerna); }
  { const g = casti.kapsle; valec(g, 14, 3.2, 3.9, 0.9, kapsleL); }
  { const g = casti.vez; valec(g, 17.4, 3, 0.9, 0.7, stribro); valec(g, 20.4, 4, 0.7, 0.7, bila); valec(g, 24.4, 0.6, 0.7, 0.1, bila); }
  const clovek = new Group(); { const m = plna(0xffd23f); dej(clovek, new CylinderGeometry(0.28 * RAK, 0.22 * RAK, 1.35 * RAK, 12), m, 0, 0.68 * RAK); dej(clovek, new SphereGeometry(0.24 * RAK, 12, 10), m, 0, 1.56 * RAK); gr.add(clovek); clovek.position.set((ZAC.s2 + 6 - STRED) * RAK, -13 * RAK, 0); }
  const POSUN = { s1: -1.35, s2: -0.62, s3: 0.12, lod: 0.75, kapsle: 1.1, vez: 1.42 };
  function ukazRaketu(s) {
    odstup('raketa', s.rozl); const e = jemne(s.rozl); for (const [k, g] of Object.entries(casti)) { const z = ZAC[k] ?? ZAC.lod; g.position.x = (z - STRED) * RAK + POSUN[k] * e; if (g.userData.plamen) g.userData.plamen.visible = s.hori === k; } clovek.visible = s.rozl < 0.02;
  }
  const stredDilu = (k, m) => () => { const g = casti[k]; return v.set(g.position.x + m * RAK, 0, 0); };
  kotvy['r-s1'] = stredDilu('s1', 21); kotvy['r-s2'] = stredDilu('s2', 12); kotvy['r-s3'] = stredDilu('s3', 9); kotvy['r-lod'] = stredDilu('lod', 8); kotvy['r-kapsle'] = stredDilu('kapsle', 15.4); kotvy['r-clovek'] = () => v.copy(clovek.position).add(new Vector3(3.4 * RAK, 0.9 * RAK, 0));

  // ---------- let k Měsíci: vzdálenosti i velikosti ve správném poměru, tečka lodi zvětšená; rovina letu je vodorovná ----------
  const gm = pohledy.mesic, zemeM = zemekoule(gm, RZ * K), mesic = V.koule(gm, RL * K, V.obrazek('../mesic/data/mesic.webp', V.latka(0xb8b2a6)), 48), lod = dej(gm, new SphereGeometry(0.05, 20, 14), plna(0xffd23f)); zemeM.rotation.y = 1;
  const obloukM = dej(gm, new TorusGeometry(6, 0.008, 6, 200, 2 * LET.w * LET.pul).rotateZ(-LET.w * LET.pul).rotateX(-Math.PI / 2), plna(0xc9d6e8, { transparent: true, opacity: 0.6 }));
  const N = 420, CAS = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, a = Math.abs(2 * u - 1); return LET.pul * (1 + Math.sign(2 * u - 1) * (1 - (1 - a) ** 2.2)); }); // u Země letí loď rychle, body jsou tam hustší
  let cesta = null, jakOtocena = null, delky = [];
  function ukazMesic(s) {
    odstup('mesic', s.otoc); if (jakOtocena !== s.otoc) { jakOtocena = s.otoc; cesta?.geometry.dispose(); if (cesta) gm.remove(cesta); const body = CAS.map((t) => { const [x, y] = let_(t, s.otoc).lod; return new Vector3(x * K, 0, -y * K); }); let d = 0; delky = body.map((b, i) => (d += i ? b.distanceTo(body[i - 1]) : 0)); cesta = trubka(gm, body, 0.016, plna(0xffd23f), N); }
    const t = s.den * LET.doba, q = let_(t, s.otoc); lod.position.set(q.lod[0] * K, 0, -q.lod[1] * K); mesic.position.set(q.mesic[0] * K, 0, -q.mesic[1] * K); mesic.rotation.y = Math.PI + Math.atan2(q.mesic[1], q.mesic[0]);
    let i = 0; while (i < N && CAS[i] < t) i++; const u = i ? (t - CAS[i - 1]) / (CAS[i] - CAS[i - 1]) : 0; cesta.geometry.setDrawRange(0, Math.round((N * (i ? delky[i - 1] + (delky[i] - delky[i - 1]) * u : 0)) / delky[N]) * 36); obloukM.material.opacity = 0.6 * (1 - s.otoc); obloukM.visible = s.otoc < 0.98;
  }
  // kotvy vedle těles, ať je tečka popisku nezakryje
  kotvy['m-zeme'] = () => v.set(0, 2.6 * RZ * K, 0); kotvy['m-mesic'] = () => v.copy(mesic.position).add(new Vector3(0.13, -0.09, 0)); kotvy['m-lod'] = () => v.copy(lod.position);
  return M;
}
