import { Mesh, Shape, ExtrudeGeometry, TubeGeometry, CylinderGeometry, TorusGeometry, ConeGeometry, MeshStandardMaterial, MeshBasicMaterial, Vector3, DoubleSide } from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { dily, bod, Vinuti, Y } from '../../spolecne/kod/dily.js';
import { NASTAVEC, PUL_NASTAVCE, MAGNET, PUL_MAGNETU, JHO, CIVKA, KOMUTATOR, DRZAK } from './rozmery.js';
import { MEZERA, KARTAC, silaNaDrat } from './vypocet.js';

const ZEM = -2.5, HL = 1.3, KZ = 1.1, KL = 0.5; // zem, hloubka magnetů, střed a délka komutátoru podél hřídele
const KROUZKY = [KZ - 0.165, KZ + 0.165]; // kde jsou dva kroužky, když komutátor chybí

export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: ZEM - 0.17, dosah: 7 }), { kamera, ovladani, pridej } = zaklad;
  const { M, latka, ploche, skupina, valec, kvadr, sipka, drat, deska, baterie, cedule } = dily(zaklad, barvy);
  const sever = latka(barvy.sever, { roughness: 0.45 }), jih = latka(barvy.jih, { roughness: 0.45 }), uhlik = latka(0x30363d, { roughness: 0.8 }), izolace = latka(0x3c4c60, { roughness: 0.55 }), tmavaSipka = ploche(barvy.inkoust);
  // výseč mezikruží kolem osy z, hloubka je souměrná kolem z = 0
  const vysec = (rodic, [r, R], a, b, h, mat) => { const s = new Shape(); s.absarc(0, 0, R, a, b, false); s.absarc(0, 0, r, b, a, true); s.closePath(); const m = pridej(rodic, new ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 40 }), mat); m.position.z = -h / 2; return m; };
  const napis = (rodic, znak, [x, y, z], v = 0.62) => { const d = deska(v, v, (c, PX, w, h) => { c.fillStyle = '#fff'; c.font = `700 ${0.8 * v * PX}px Lexend, sans-serif`; c.fillText(znak, w / 2, h * 0.53); }); d.position.set(x, y, z); rodic.add(d); return d; };

  // ---------- motor ----------
  const motor = skupina(), podstava = skupina(motor), stator = skupina(motor), rotor = skupina(motor), sberace = skupina(motor), obvod = skupina(motor);
  kvadr(podstava, [5.9, 0.16, 5.0], [0, ZEM - 0.08, 1.2], M.kostra);
  vysec(stator, [MAGNET[1], JHO], Math.PI - PUL_MAGNETU, 2 * Math.PI + PUL_MAGNETU, HL, M.ocel); kvadr(stator, [1.7, 0.55, HL], [0, ZEM + 0.24, 0], M.ocel);
  const magnety = [[Math.PI, 1], [0, -1]].map(([a, z]) => { const m = vysec(stator, MAGNET, a - PUL_MAGNETU, a + PUL_MAGNETU, HL, z > 0 ? sever : jih), x = ((MAGNET[0] + MAGNET[1]) / 2) * Math.cos(a), pis = ['N', 'S'].map((p) => napis(stator, p, [x, 0, HL / 2 + 0.012])); return { m, a, pis, z }; });
  // ložisko drží hřídel jen zezadu, aby byl zepředu vidět komutátor
  const lozisko = skupina(podstava); kvadr(lozisko, [0.5, -ZEM + 0.28, 0.2], [0, (ZEM + 0.28) / 2, -1.15], M.tmava);

  // rotor: hřídel, jádro s nástavci, dvě půlky cívky a komutátor
  const hridel = valec(rotor, 0.12, 3.0, [0, 0, 0.12], M.kov, 'z'), telo = skupina(rotor), jadro = valec(telo, 0.25, 2 * NASTAVEC[0] + 0.04, [0, 0, 0], M.ocel, 'x');
  const konceMat = [0, 1].map(() => new MeshStandardMaterial({ color: 0x8b97a3, roughness: 0.42, metalness: 0.35 }));
  const pismena = [0, Math.PI].map((a, k) => { vysec(telo, NASTAVEC, a - PUL_NASTAVCE, a + PUL_NASTAVCE, 0.9, konceMat[k]); const x = ((NASTAVEC[0] + NASTAVEC[1]) / 2) * Math.cos(a) * 0.985; return ['N', 'S'].map((p) => napis(telo, p, [x, 0, 0.465], 0.4)); });
  const delka = CIVKA.po - CIVKA.od, stred = (CIVKA.po + CIVKA.od) / 2, vin = new Vinuti(CIVKA.zavity, CIVKA.R, delka), pulky = [-stred, stred].map((x) => { const g = skupina(telo); g.position.x = x; pridej(g, new TubeGeometry(vin, CIVKA.zavity * 48, 0.068, 10), M.med); return g; });
  const vBode = (g, t) => vin.getPoint(t).add(g.position), spoj = drat(telo, [vBode(pulky[0], 1), vBode(pulky[1], 0)], { r: 0.05 });
  const sipkyCivky = [1, -1].map((s) => { const g = skupina(telo); for (const p of pulky) for (const k of [0, 2]) { const t = (k + 0.75) / CIVKA.zavity, m = sipka(g, vin.getPoint(t).multiply(new Vector3(1, 1.17, 1.17)).add(p.position), vin.getTangent(t).multiplyScalar(s), M.proud, 1.05); m.userData.i = s; } return g; });
  // P je půlkroužek nad jádrem (při u = 0), vede ke konci B, tedy k začátku cívky; Q vede k jejímu konci
  const komutator = skupina(rotor), krouzky = skupina(rotor); komutator.position.z = krouzky.position.z = KZ;
  valec(komutator, KOMUTATOR[0], KL + 0.06, [0, 0, 0], izolace, 'z'); const [P, Q] = [1, -1].map((s) => vysec(komutator, KOMUTATOR, (s * Math.PI) / 2 - Math.PI / 2 + MEZERA, (s * Math.PI) / 2 + Math.PI / 2 - MEZERA, KL, M.mosaz));
  valec(krouzky, KOMUTATOR[0], KL + 0.06, [0, 0, 0], izolace, 'z'); const kruhy = KROUZKY.map((z) => valec(krouzky, KOMUTATOR[1], 0.17, [0, 0, z - KZ], M.mosaz, 'z'));
  const rk = 0.3, zk = KZ - KL / 2 + 0.03, privod = (rodic, x, uhel, z) => drat(rodic, [vBode(pulky[x < 0 ? 0 : 1], x < 0 ? 0 : 1), [x * 1.02, -CIVKA.R - 0.05, 0.42], [x * 0.62, rk * Math.sin(uhel) * 0.8 - 0.1, 0.62], [rk * Math.cos(uhel), rk * Math.sin(uhel), z]], { r: 0.04, zaobleni: 0.14 });
  const pk = skupina(rotor), pr = skupina(rotor), uP = Math.PI - MEZERA - 0.22, uQ = -MEZERA - 0.22;
  const privody = { komutator: [privod(pk, -CIVKA.po, uP, zk), privod(pk, CIVKA.po, uQ, zk)], krouzky: [privod(pr, -CIVKA.po, Math.PI + 0.35, KROUZKY[0] - 0.06), privod(pr, CIVKA.po, -0.35, KROUZKY[1] - 0.06)] };

  // kartáče: levý vede k levé svorce, pravý k pravé; u kroužků má každý svůj kroužek
  const kartace = [-1, 1].map((s) => { const g = skupina(sberace), d = KOMUTATOR[1]; kvadr(g, [0.26, 2 * KARTAC * d, 0.15], [s * (d + 0.13), 0, 0], uhlik); kvadr(g, [0.13, 0.3, 0.24], [s * DRZAK, 0, 0], M.mosaz); g.userData.noha = valec(g, 0.05, 1, [s * DRZAK, ZEM / 2, 0], M.mosaz); return g; });
  const patky = [-1, 1].map((s) => kvadr(sberace, [0.3, 0.08, 0.66], [s * DRZAK, ZEM + 0.04, KZ], M.mosaz));

  // baterie a vypínač vpředu
  const bz = 3.0, by = ZEM + 0.36, bat = baterie(obvod, [-1.35, by, bz]), VYP = [1.15, 2.05];
  kvadr(obvod, [1.4, 0.1, 0.6], [1.6, ZEM + 0.05, bz], M.tmava); for (const x of VYP) valec(obvod, 0.085, 0.3, [x, ZEM + 0.22, bz], M.mosaz);
  const paka = skupina(obvod); paka.position.set(VYP[1], ZEM + 0.34, bz); kvadr(paka, [1.02, 0.07, 0.16], [-0.45, 0.05, 0], M.kov); valec(paka, 0.11, 0.32, [-0.9, 0.2, 0], M.tmava);
  const zd = ZEM + 0.09, draty = [drat(obvod, [[-2.62, by, bz], [-2.78, by, bz], [-2.78, zd, bz - 0.5], [-2.78, zd, KZ], [-DRZAK, zd, KZ]], { zaobleni: 0.3 }), drat(obvod, [[DRZAK, zd, KZ], [2.78, zd, KZ], [2.78, ZEM + 0.2, bz], [VYP[1], ZEM + 0.2, bz]], { zaobleni: 0.3 }), drat(obvod, [[VYP[0], ZEM + 0.2, bz], [0.5, ZEM + 0.2, bz], [-0.18, by, bz]], { zaobleni: 0.2 })];
  const sipkyDratu = [1, -1].map((s) => { const g = skupina(obvod); for (const [k, t] of [[draty[0], 0.72], [draty[1], 0.2], [draty[2], 0.45]]) sipka(g, k.getPointAt(t), k.getTangentAt(t).multiplyScalar(s), M.proud, 1.4); return g; });
  // oblouková šipka v otevřeném vršku statoru: kam se motor točí
  const toceni = [1, -1].map((s) => { const g = skupina(motor), a = 0.55, o = new Mesh(new TorusGeometry(1.62, 0.045, 10, 40, 2 * a - 0.12), tmavaSipka); o.rotation.z = Math.PI / 2 - a + (s < 0 ? 0.12 : 0); g.add(o); const u = Math.PI / 2 + s * a, m = new Mesh(new ConeGeometry(0.14, 0.34, 18), tmavaSipka); m.position.set(1.62 * Math.cos(u), 1.62 * Math.sin(u), 0); m.quaternion.setFromUnitVectors(Y, new Vector3(-Math.sin(u), Math.cos(u), 0).multiplyScalar(s)); g.add(m); g.position.z = 0.3; return g; });

  // ---------- Faradayův pokus ----------
  const far = skupina(), HLAD = -1.15, HAK = [0, 2.0, 0], RF = 0.68, RN = 1.25;
  kvadr(far, [5.9, 0.16, 5.0], [0, ZEM - 0.08, 0.9], M.kostra);
  const sklo = new Mesh(new CylinderGeometry(RN, RN, 1.75, 64, 1, true), new MeshStandardMaterial({ color: 0xbfd3e6, transparent: true, opacity: 0.3, roughness: 0.1, side: DoubleSide, depthWrite: false })); sklo.position.y = ZEM + 0.88; far.add(sklo); const okraj = pridej(far, new TorusGeometry(RN, 0.03, 10, 64), latka(0x9db4c9, { roughness: 0.2 })); okraj.rotation.x = Math.PI / 2; okraj.position.y = ZEM + 1.75;
  valec(far, RN - 0.03, HLAD - ZEM - 0.02, [0, (HLAD + ZEM) / 2, 0], latka(0xb9c2cb, { roughness: 0.12, metalness: 0.95 }));
  const MV = [HLAD - 0.4, -0.35], mst = MV[0]; // jižní konec magnetu je pod hladinou
  valec(far, 0.2, MV[1] - mst, [0, (MV[1] + mst) / 2, 0], sever); napis(far, 'N', [0, -0.6, 0.215], 0.34);
  kvadr(far, [0.18, HAK[1] + 0.35 - ZEM, 0.18], [-2.2, (HAK[1] + 0.35 + ZEM) / 2, -0.4], M.kostra); kvadr(far, [2.4, 0.16, 0.18], [-1.1, HAK[1] + 0.27, -0.4], M.kostra); kvadr(far, [0.18, 0.16, 0.55], [0, HAK[1] + 0.27, -0.18], M.kostra); const hak = pridej(far, new TorusGeometry(0.09, 0.03, 10, 24), M.mosaz); hak.position.set(0, HAK[1] + 0.09, 0);
  const visak = skupina(far); visak.position.set(...HAK); const sklon = Math.atan2(RF, HAK[1] - HLAD), dl = Math.hypot(RF, HAK[1] - HLAD) + 0.14, tyc = skupina(visak); tyc.rotation.z = sklon; valec(tyc, 0.045, dl, [0, -dl / 2, 0], M.med);
  const sipkyTyce = [1, -1].map((s) => { const g = skupina(tyc); for (const y of [-1.0, -2.0]) sipka(g, new Vector3(0, y, 0), new Vector3(0, -s, 0), M.proud, 1.4); return g; });
  const batF = skupina(far), bF = baterie(batF, [0.6, by, 2.75]);
  // + baterie → háček; rtuť → − baterie
  const dratyF = [drat(far, [[-0.67, by, 2.75], [-2.6, by, 2.75], [-2.6, by + 0.4, 0.6], [-2.6, HAK[1] + 0.12, -0.1], [-0.1, HAK[1] + 0.12, 0]], { zaobleni: 0.35 }), drat(far, [[RN - 0.1, ZEM + 0.2, 0.3], [2.6, ZEM + 0.2, 0.3], [2.6, by, 2.75], [1.77, by, 2.75]], { zaobleni: 0.35 })];
  const sipkyF = [1, -1].map((s) => { const g = skupina(far); for (const [k, t] of [[dratyF[0], 0.1], [dratyF[0], 0.55], [dratyF[1], 0.13]]) sipka(g, k.getPointAt(t), k.getTangentAt(t).multiplyScalar(s), M.proud, 1.4); return g; });
  const stopa = new Mesh(new TorusGeometry(RF, 0.018, 8, 64), new MeshBasicMaterial({ color: barvy.inkoust, transparent: true, opacity: 0.45, toneMapped: false })); stopa.rotation.x = Math.PI / 2; stopa.position.y = HLAD + 0.012; far.add(stopa);

  // ---------- rozložení a pohledy ----------
  const ROZLOZ = [[stator, 0, 0, -2.1], [telo, 0, 0, 0.35], [komutator, 0, 0, 1.55], [pk, 0, 0, 0.35], [sberace, 0, 0, 2.6]]; // o kolik se který díl při rozložení posune
  const ZAKLAD = new Map(ROZLOZ.map(([o]) => [o, o.position.clone()]));
  let rozklad = 0, rozkladCil = 0;
  function rozloz() { for (const [o, x, y, z] of ROZLOZ) o.position.copy(ZAKLAD.get(o)).add(new Vector3(x, y, z).multiplyScalar(rozklad)); hridel.scale.y = 1 + 0.75 * rozklad; hridel.position.z = 0.12 + 0.85 * rozklad; for (const g of kartace) { const d = -ZEM * (1 - 0.72 * rozklad); g.userData.noha.scale.y = d; g.userData.noha.position.y = -d / 2; } for (const m of patky) m.visible = rozklad < 0.02; podstava.visible = rozklad < 0.02; }
  const POHLED = { motor: { smer: [0.3, 0.34, 1], stred: [0, -0.86, 0.9], w: 3.5, h: 2.92 }, casti: { smer: [1, 0.42, 0.95], stred: [0, -0.1, 0.55], w: 3.3, h: 2.5 }, faraday: { smer: [0.12, 0.34, 1], stred: [0, -0.42, 0.6], w: 3.45, h: 3.1 } };
  let rezim = 'otoci', pohled = POHLED.motor; const smer = new Vector3(), v = new Vector3();
  const vychozi = () => { const tan = Math.tan((kamera.fov * Math.PI) / 360); smer.set(...pohled.smer).normalize(); zaklad.pohled(smer, new Vector3(...pohled.stred), Math.max(pohled.h / tan, pohled.w / (tan * kamera.aspect)) + 0.9); };
  let ted = {}, pakaU = 0.62, pakaCil = 0.62;

  const wv = (o, p) => { o.updateWorldMatrix(true, false); return v.copy(o.localToWorld(bod(p))); };
  const kotvy = {
    stator: () => wv(stator, [-1.35, 0.95, HL / 2]), statorB: () => wv(stator, [1.2, 1.2, HL / 2]), civka: () => wv(telo, [0.62, 0.36, 0.3]), rotor: () => wv(telo, [-0.5, 0.36, 0.32]), komutator: () => wv(rezim === 'casti' ? komutator : motor, rezim === 'casti' ? [0, KOMUTATOR[1], 0.1] : [0.06, KOMUTATOR[1] - 0.03, KZ + 0.15]),
    krouzky: () => wv(motor, [0.08, KOMUTATOR[1], KZ + 0.2]), kartac: () => wv(kartace[1], [KOMUTATOR[1] + 0.16, 0.02, 0.1]), baterie: () => wv(obvod, [-1.2, by - 0.05, bz + 0.36]), vypinac: () => wv(obvod, [1.6, ZEM + 0.12, bz + 0.3]), hridel: () => wv(rotor, [0, 0.06, 1.5]),
    drat: () => wv(tyc, [0, -1.45, 0]), magnet: () => wv(far, [0.12, -0.42, 0.14]), rtut: () => wv(far, [0.85, HLAD, 0.75]), baterieF: () => wv(far, [0.7, by - 0.1, 3.1]),
  };

  return {
    ovladani, vychozi, velikost(w, h) { zaklad.velikost(w, h); vychozi(); },
    rezim(novy) { rezim = novy; pohled = novy === 'faraday' ? POHLED.faraday : novy === 'casti' ? POHLED.casti : POHLED.motor; motor.visible = novy !== 'faraday'; far.visible = !motor.visible; obvod.visible = novy !== 'casti'; if (novy !== 'casti') { rozklad = rozkladCil = 0; rozloz(); } },
    // motor: u = natočení, i = proud v cívce, zapnuto, smer, pole, komutator, kam = směr otáčení pro šipku; casti: rozlozeno; faraday: fi, zapnuto, smer
    ukaz(p, hned) {
      ted = p;
      if (rezim === 'faraday') { visak.rotation.y = -p.fi; const s = p.smer; bF.rotation.y = s < 0 ? Math.PI : 0; bF.position.x = s < 0 ? 0.5 : 0.6; for (const g of [sipkyTyce, sipkyF]) { g[0].visible = p.zapnuto && s > 0; g[1].visible = p.zapnuto && s < 0; } return; }
      rotor.rotation.z = p.u; const i = p.i; sipkyCivky[0].visible = i > 0; sipkyCivky[1].visible = i < 0; sipkyDratu[0].visible = !!i && p.smer > 0; sipkyDratu[1].visible = !!i && p.smer < 0;
      [i, -i].forEach((z, k) => { konceMat[k].color.set(z > 0 ? barvy.sever : z < 0 ? barvy.jih : 0x8b97a3); pismena[k][0].visible = z > 0; pismena[k][1].visible = z < 0; for (const q of pismena[k]) q.rotation.z = -p.u; });
      for (const m of magnety) { const z = m.z * p.pole; m.m.material = z > 0 ? sever : jih; m.pis[0].visible = z > 0; m.pis[1].visible = z < 0; }
      komutator.visible = pk.visible = p.komutator; krouzky.visible = pr.visible = !p.komutator; kartace[0].position.z = p.komutator ? KZ : KROUZKY[0]; kartace[1].position.z = p.komutator ? KZ : KROUZKY[1];
      bat.rotation.y = p.smer < 0 ? Math.PI : 0; bat.position.x = p.smer < 0 ? -1.45 : -1.35; toceni[0].visible = p.kam > 0; toceni[1].visible = p.kam < 0;
      pakaCil = p.zapnuto ? 0 : 0.62; rozkladCil = p.rozlozeno ? 1 : 0; if (hned) { pakaU = pakaCil; rozklad = rozkladCil; } paka.rotation.z = -pakaU; rozloz();
    },
    krok(dt) {
      let jede = false;
      if (pakaU !== pakaCil) { const d = pakaCil - pakaU, o = dt * 5; pakaU = Math.abs(d) <= o ? pakaCil : pakaU + Math.sign(d) * o; paka.rotation.z = -pakaU; jede = true; }
      if (rozklad !== rozkladCil) { const d = rozkladCil - rozklad, o = dt * 0.9; rozklad = Math.abs(d) <= o ? rozkladCil : rozklad + Math.sign(d) * o; rozloz(); jede = true; }
      return jede;
    },
    stoji: () => pakaU === pakaCil && rozklad === rozkladCil,
    prekresli() { cedule.forEach((o) => o()); },
    // pro nezávislou kontrolu v testu: skutečná místa dílů, konce drátů a směry šipek
    kontrola() {
      zaklad.scena.updateMatrixWorld(true); const w = (o, p = [0, 0, 0]) => o.localToWorld(bod(p)).toArray(), sm = (m) => Y.clone().transformDirection(m.matrixWorld).toArray(), videt = (m) => { for (let o = m; o; o = o.parent) if (!o.visible) return false; return true; }, sip = (g) => g.flatMap((q) => q.children).filter(videt).map((m) => ({ bod: w(m), smer: sm(m) })), konce = (o, k) => [k.getPoint(0), k.getPoint(1)].map((p) => o.localToWorld(p.clone()).toArray());
      if (rezim === 'faraday') return { rezim, plus: w(bF, bF.userData.plus), minus: w(bF, bF.userData.minus), draty: dratyF.map((k) => konce(far, k)), konec: w(tyc, [0, -dl, 0]), hak: w(visak), hladina: HLAD, nadoba: RN, sever: [0, MV[1], 0], obeh: RF, sila: silaNaDrat(ted.fi, ted.smer), sipkyTyce: sip(sipkyTyce), sipky: sip(sipkyF) };
      const cara = pulky.map((g) => Array.from({ length: 300 }, (_, i) => g.localToWorld(vin.getPoint(i / 299).clone()).toArray())), barvaK = (k) => { const c = konceMat[k].color.getHexString(); return c === sever.color.getHexString() ? 'N' : c === jih.color.getHexString() ? 'S' : ''; };
      const pr0 = privody[ted.komutator ? 'komutator' : 'krouzky'], prg = ted.komutator ? pk : pr;
      return { rezim, u: rotor.rotation.z, plus: w(bat, bat.userData.plus), minus: w(bat, bat.userData.minus), draty: draty.map((k) => konce(obvod, k)), cara, spoj: konce(telo, spoj), privody: pr0.map((k) => konce(prg, k)),
        konce: [w(telo, [NASTAVEC[1], 0, 0]), w(telo, [-NASTAVEC[1], 0, 0])], barvy: [barvaK(0), barvaK(1)], pismena: pismena.map((q) => ['N', 'S'].filter((_, j) => videt(q[j])).join('')), magnety: magnety.map((m) => ({ misto: w(m.pis[0]), barva: m.m.material === sever ? 'N' : 'S', pis: ['N', 'S'].filter((_, j) => videt(m.pis[j])).join('') })),
        pulkrouzky: [P, Q].map((m) => videt(m) && [MEZERA, Math.PI - MEZERA].map((a) => w(komutator, [KOMUTATOR[1] * Math.cos(a + (m === Q ? Math.PI : 0)), KOMUTATOR[1] * Math.sin(a + (m === Q ? Math.PI : 0)), 0]))), kruhy: kruhy.map((m) => videt(m) && w(m)), kartace: kartace.map((g, k) => ({ hrot: w(g, [(k ? 1 : -1) * KOMUTATOR[1], 0, 0]), pul: KARTAC * KOMUTATOR[1] })), patky: patky.map((m) => w(m)),
        sipkyCivky: sip(sipkyCivky), sipky: sip(sipkyDratu), toceni: toceni.map((g) => g.visible), sipkaToceni: toceni.filter((g) => g.visible).map((g) => ({ bod: w(g.children[1]), smer: sm(g.children[1]) })), paka: w(paka, [-0.9, 0, 0]), svorky: VYP.map((x) => w(obvod, [x, ZEM + 0.37, bz])), dily: { stator: w(stator), telo: w(telo), komutator: w(komutator), sberace: w(sberace) } };
    },
    bod: (jmeno) => zaklad.naPlatne(kotvy[jmeno]()),
    natoceni: () => zaklad.natoceni(smer),
    kresli: zaklad.kresli,
  };
}
