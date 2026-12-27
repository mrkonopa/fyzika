import { Mesh, TubeGeometry, LatheGeometry, TorusGeometry, SphereGeometry, ConeGeometry, MeshBasicMaterial, CatmullRomCurve3, Vector2, Vector3, Quaternion, Euler, DoubleSide } from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { dily, bod, Vinuti, Y } from '../../spolecne/kod/dily.js';
import { KONTAKT } from './vypocet.js';
import { CEP, KOTVA_Y, KLADIVKO_Y, KLADIVKO_R, PERKO, uhelRamene, zRamene, konecPerka, HROT, ZVON, ZVON_R, OSA, CIVKA, JADRO, DRZAK, DOLE, TLACITKO as TL } from './rozmery.js';

const STUL = -1.45; // deska stolu, na ní leží sponky a stojí zvonek
const cz = 0.62; // zvonek: jak daleko před deskou je kotva, šroub a osa cívky

export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: STUL - 0.01, dosah: 7 }), { kamera, ovladani, pridej } = zaklad;
  const { M, latka, skupina, valec, kvadr, sipka, drat, baterie, celo, trubka, cedule } = dily(zaklad, barvy);
  const izolace = latka(0x3c4c60, { roughness: 0.5 });

  // cívka na kostře kolem osy x, `konec` jsou místa, kde začíná a končí drát
  function civka(rodic, { n, R, delka, jadro: [a, b], r, sipek }) {
    const v = new Vinuti(n, R, delka), t = Math.min(0.07, (delka / n) * 0.43); pridej(rodic, new TubeGeometry(v, n * 44, t, 10), M.med);
    const d = delka / 2 + 0.11; for (const s of [-1, 1]) celo(rodic, s * d, R + 0.1, r + 0.01);
    trubka(rodic, R - 0.07, 2 * d); trubka(rodic, r + 0.012, 2 * d);
    const jadro = valec(rodic, r, b - a, [(a + b) / 2, 0, 0], M.ocel, 'x'), sipky = skupina(rodic);
    for (let i = 0; i < sipek; i++) { const u = (Math.floor(((i + 0.5) * n) / sipek) + 0.75) / n; if (u < 1) sipka(sipky, v.getPoint(u).multiply(new Vector3(1, 1 + t / R, 1 + t / R)), v.getTangent(u), M.proud, 1.05); }
    return { v, jadro, sipky };
  }

  // ---------- stůl: elektromagnety na stojanu, baterie, vypínač a sponky ----------
  const stul = skupina(), VYSKA = 1.15, zdroj = baterie(stul, [-1.35, STUL + 0.37, 1.75]);
  const paka = skupina(stul); paka.position.set(2, STUL + 0.34, 1.75);
  kvadr(stul, [1.5, 0.12, 0.7], [1.5, STUL + 0.06, 1.75], M.kostra); for (const x of [1, 2]) valec(stul, 0.09, 0.3, [x, STUL + 0.24, 1.75], M.mosaz);
  kvadr(paka, [1.12, 0.07, 0.16], [-0.5, 0.05, 0], M.kov); valec(paka, 0.11, 0.34, [-1.0, 0.2, 0], M.tmava);

  // sponka: ohnutý drátek, visí za horní oblouk v bodě 0
  const SPONKA = (() => {
    const b = [[0.05, -0.17], [0.05, -0.42]], oblouk = (x, y, r, od, po) => { for (let i = 0; i <= 8; i++) { const f = od + ((po - od) * i) / 8; b.push([x + r * Math.cos(f), y + r * Math.sin(f)]); } };
    oblouk(0, -0.42, 0.05, 0, -Math.PI); oblouk(0.02, -0.07, 0.07, Math.PI, 0); oblouk(0.0, -0.49, 0.09, 0, -Math.PI); b.push([-0.09, -0.14]);
    return new TubeGeometry(new CatmullRomCurve3(b.map(([x, y]) => new Vector3(x, y, 0)), false, 'centripetal'), 120, 0.017, 7);
  })(), sponkaMat = latka(0x9fb0c2, { roughness: 0.28, metalness: 0.75 }), nahoda = (i) => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
  const KOLIK = 11;
  function sponky(rodic, x) {
    const visi = [];
    return Array.from({ length: KOLIK }, (_, i) => {
      const m = pridej(rodic, SPONKA, sponkaMat); let mv, qv;
      if (i < 6) { const f = (i * Math.PI) / 3 + 0.3, k = 0.12 + 0.13 * nahoda(i + 40); qv = new Quaternion().setFromEuler(new Euler(Math.cos(f) * -k, f + 0.7 * nahoda(i), Math.sin(f) * k, 'YXZ')); mv = new Vector3(x + 0.17 * Math.sin(f), 0.0, 0.17 * Math.cos(f)); }
      else { const nad = visi[i - 6], f = 2.4 * i; mv = new Vector3(0, -0.5, 0).applyQuaternion(nad.q).add(nad.p); qv = new Quaternion().setFromEuler(new Euler(0.1 * Math.sin(f), f, 0.1 * Math.cos(f), 'YXZ')); }
      visi.push({ p: mv, q: qv });
      // na stole leží naplocho, každá jinam a jinak otočená
      const u = i * 2.4 + 0.5, d = 0.2 + 0.62 * Math.sqrt((i + 0.5) / KOLIK), ot = 6.28 * nahoda(i + 7), ql = new Quaternion().setFromEuler(new Euler(-Math.PI / 2 + 0.06 * nahoda(i + 3), 0, ot, 'YXZ')), stred = new Vector3(0, -0.27, 0).applyQuaternion(ql);
      const dole = { p: new Vector3(x + d * Math.sin(u), STUL + 0.03 + 0.012 * (i % 3), d * Math.cos(u) * 0.75).sub(new Vector3(stred.x, 0, stred.z)), q: ql };
      return { m, dole, nahore: visi[i], drzi: false, od: dole, t: 1, zpozdeni: 0 };
    });
  }
  function elektromagnet(rodic, x) {
    const g = skupina(rodic); g.position.set(x, VYSKA, 0); g.rotation.z = -Math.PI / 2; // severní pól je dole
    const c = civka(g, { n: 11.5, R: 0.46, delka: 1.36, jadro: [-1.12, 1.15], r: 0.24, sipek: 4 });
    // stojan stojí vlevo vzadu, aby nebyl za sponkami
    kvadr(rodic, [0.15, 3.42, 0.15], [x - 1.0, STUL + 1.71, -0.9], M.kostra); kvadr(rodic, [1.15, 0.13, 0.15], [x - 0.5, VYSKA + 0.79, -0.9], M.kostra); kvadr(rodic, [0.24, 0.13, 0.6], [x, VYSKA + 0.79, -0.68], M.kostra); kvadr(rodic, [0.8, 0.09, 0.6], [x - 1.0, STUL + 0.045, -0.9], M.kostra);
    g.updateMatrixWorld(true);
    return { ...c, x, hore: g.localToWorld(c.v.getPoint(0)), dole: g.localToWorld(c.v.getPoint(1)), sponky: sponky(rodic, x), konec: () => g.localToWorld(new Vector3(1.15, 0, 0)), sever: () => g.localToWorld(new Vector3(1.0, 0, 0)), jih: () => g.localToWorld(new Vector3(-1.12, 0, 0)) };
  }
  const jeden = skupina(stul), dva = skupina(stul), sipkyStolu = [], mz = STUL + 0.37;
  const sestavy = [[jeden, [elektromagnet(jeden, 0)]], [dva, [elektromagnet(dva, -1.5), elektromagnet(dva, 1.5)]]];
  for (const [g, e] of sestavy) {
    // + baterie → horní konec cívky → dolní konec → (další cívka) → vypínač → − baterie
    const k = g === dva ? 3.15 : 2.75, d1 = drat(g, [[-2.62, mz, 1.75], [-k, mz, 1.75], [-k, mz + 0.9, 1.1], [e[0].x - 0.95, e[0].hore.y, 0.25], e[0].hore], { zaobleni: 0.45 });
    const p = e[e.length - 1], d2 = drat(g, [p.dole, [p.x + 0.85, p.dole.y, 0.25], [k, mz + 0.7, 1.1], [k, STUL + 0.26, 1.75], [2.06, STUL + 0.26, 1.75]], { zaobleni: 0.45 }), d3 = drat(g, [[0.94, STUL + 0.26, 1.75], [0.3, STUL + 0.26, 1.75], [-0.18, mz, 1.75]], { zaobleni: 0.2 });
    const useky = [[d1, 0.42], [d2, 0.62], [d3, 0.38]]; if (e[1]) useky.push([drat(g, [e[0].dole, [-0.45, e[0].dole.y, 0.2], [0.35, e[1].hore.y, 0.2], e[1].hore], { zaobleni: 0.4 }), 0.5]);
    const s = skupina(g); for (const [kr, t] of useky) sipka(s, kr.getPointAt(t), kr.getTangentAt(t), M.proud, 1.5);
    sipkyStolu.push(s, ...e.map((q) => q.sipky)); g.userData = { e, useky: useky.map((u) => u[0]) };
  }
  const tvrda = latka(0x59646f, { roughness: 0.42, metalness: 0.7 }); sestavy[1][1][1].jadro.material = tvrda;

  // ---------- zvonek na desce ----------
  const zv = skupina(), [cx, cy] = CEP; zv.position.y = STUL + 2.55;
  kvadr(zv, [5.5, 5.1, 0.14], [0, 0, -0.07], M.kostra);
  const GONG = [...ZVON, cz - 0.12];
  const profil = Array.from({ length: 21 }, (_, i) => { const f = (i / 20) * (Math.PI / 2); return new Vector2(ZVON_R * Math.sin(f) ** 0.8, 0.5 * Math.cos(f)); });
  const gong = pridej(zv, new LatheGeometry(profil, 64), latka(0xb4c4d4, { roughness: 0.25, metalness: 0.85, side: DoubleSide })); gong.receiveShadow = false; gong.rotation.x = Math.PI / 2; gong.position.set(...GONG); valec(zv, 0.09, 0.1, [GONG[0], GONG[1], GONG[2] + 0.52], M.tmava, 'z'); valec(zv, 0.08, GONG[2], [GONG[0], GONG[1], GONG[2] / 2], M.tmava, 'z');
  // elektromagnet vodorovně, levý konec jádra přitahuje kotvu
  const em = skupina(zv); em.position.set(CIVKA.stred, OSA, cz); const ec = civka(em, { n: CIVKA.zavity, R: CIVKA.R, delka: CIVKA.delka, jadro: JADRO.map((x) => x - CIVKA.stred), r: 0.19, sipek: 6 }); kvadr(zv, [0.16, 0.8, cz + 0.2], [1.78, OSA, (cz + 0.2) / 2], M.tmava);
  // rameno: pružina, kotva, tyčka s kladívkem a pérko přerušovače
  const rameno = skupina(zv); rameno.position.set(cx, cy, cz); const pruzinaMat = latka(0xdde3e9, { roughness: 0.25, metalness: 0.85 });
  kvadr(rameno, [0.045, 0.62, 0.34], [0, 0.26, 0], pruzinaMat); kvadr(rameno, [0.075, 2.0, 0.12], [0, 1.45, 0], M.tmava); const kotva = kvadr(rameno, [0.16, 0.78, 0.5], [0, KOTVA_Y, 0], M.ocel), kladivko = pridej(rameno, new SphereGeometry(KLADIVKO_R, 32, 20), M.tmava); kladivko.position.y = KLADIVKO_Y;
  const perko = kvadr(zv, [0.04, 1, 0.2], [0, 0, 0], M.mosaz); kvadr(zv, [0.34, 0.3, cz + 0.2], [cx, cy - 0.14, (cz + 0.2) / 2], M.mosaz);
  // kontaktní šroub na držáku
  const [hx, hy] = HROT; valec(zv, 0.075, 1.0, [hx - 0.6, hy, cz], M.mosaz, 'x'); const hrot = pridej(zv, new ConeGeometry(0.075, 0.12, 24), M.mosaz); hrot.rotation.z = -Math.PI / 2; hrot.position.set(hx - 0.06, hy, cz); valec(zv, 0.17, 0.12, [hx - 1.12, hy, cz], M.mosaz, 'x'); kvadr(zv, [0.26, 0.42, cz + 0.2], [DRZAK, hy, (cz + 0.2) / 2], M.tmava);
  // baterie, tlačítko
  const bz = baterie(zv, [-0.95, DOLE, 0.42], 0.85), tl = skupina(zv); tl.position.set(TL[1], DOLE + 0.1, 0.35);
  kvadr(zv, [1.2, 0.1, 0.5], [1.62, DOLE - 0.17, 0.3], M.tmava); for (const x of TL) valec(zv, 0.08, 0.22, [x, DOLE - 0.02, 0.35], M.mosaz);
  kvadr(tl, [0.98, 0.05, 0.2], [-0.42, 0.03, 0], M.mosaz); valec(tl, 0.17, 0.16, [-0.62, 0.13, 0], izolace);
  // dráty: + → šroub → pérko a kotva → čep → cívka → tlačítko → −
  const zc = 0.12, ez = (t) => em.position.clone().add(ec.v.getPoint(t)), dratyZ = [
    drat(zv, [[-2.03, DOLE, 0.42], [-2.4, DOLE, 0.42], [-2.4, DOLE + 0.5, zc], [-2.4, hy, zc], [DRZAK, hy, zc]], { zaobleni: 0.3 }),
    drat(zv, [[cx, cy, 0.3], [ez(0).x, cy, 0.3], [ez(0).x, ez(0).y - 0.12, 0.45], ez(0)], { zaobleni: 0.15 }),
    drat(zv, [ez(1), [ez(1).x, ez(1).y - 0.2, 0.5], [2.4, ez(1).y - 0.25, zc], [2.4, DOLE, zc], [TL[1], DOLE, 0.3]], { zaobleni: 0.3 }),
    drat(zv, [[TL[0], DOLE, 0.3], [0.6, DOLE, 0.3], [0.04, DOLE, 0.42]], { zaobleni: 0.2 }),
  ];
  const most = skupina(zv), mostK = drat(most, [[DRZAK, hy - 0.2, zc], [DRZAK, cy - 0.14, zc], [cx, cy - 0.14, zc]], { zaobleni: 0.25, r: 0.055, mat: latka(barvy.prim, { roughness: 0.5 }) });
  const sipkyZ = skupina(zv); [[dratyZ[0], 0.52], [dratyZ[1], 0.36], [dratyZ[2], 0.62], [dratyZ[3], 0.45]].forEach(([k, t]) => sipka(sipkyZ, k.getPointAt(t), k.getTangentAt(t), M.proud, 1.5));
  const sipkaRamene = sipka(rameno, new Vector3(0, 1.52, 0.12), new Vector3(0, -1, 0), M.proud, 1.2), sipkaMostu = sipka(most, mostK.getPointAt(0.3), mostK.getTangentAt(0.3), M.proud, 1.4), sipkaRamene2 = sipka(rameno, new Vector3(0, 0.32, 0.22), new Vector3(0, -1, 0), M.proud, 1.2);
  // zvuk: oblouky vedle zvonu, krátce po úderu
  const zvuk = skupina(zv), zvukMat = new MeshBasicMaterial({ color: barvy.inkoust, transparent: true, toneMapped: false }); zvuk.position.set(...GONG); for (const [r, s] of [[1.12, 0.9], [1.27, 1.0]]) for (const u of [-0.5, 0.65]) { const o = new Mesh(new TorusGeometry(r, 0.022, 8, 40, s * 0.8), zvukMat); o.rotation.z = u - (s * 0.8) / 2; zvuk.add(o); }

  // ---------- pohledy ----------
  const POHLED = {
    model: { smer: [0.02, 0.5, 1], stred: [0, 0.2, 0.3], w: 3.35, h: 2.45 }, ocel: { smer: [0, 0.5, 1], stred: [0, 0.22, 0.3], w: 3.6, h: 2.45 },
    zvonek: { smer: [0.1, 0.1, 1], stred: [0, STUL + 2.55, 0.3], w: 3.45, h: 2.62 },
  };
  let rezim = 'model', pohled = POHLED.model; const smer = new Vector3(), v = new Vector3(), jeZvonek = () => rezim !== 'model' && rezim !== 'ocel';
  const vychozi = () => { const tan = Math.tan((kamera.fov * Math.PI) / 360); smer.set(...pohled.smer).normalize(); zaklad.pohled(smer, new Vector3(...pohled.stred), Math.max(pohled.h / tan, pohled.w / (tan * kamera.aspect)) + 0.9); };

  let ted = { tece: false, x: 0, stisk: false, smer: 1, zvuk: 0 }, pakaU = 0.62, pakaCil = 0.62;
  const vse = () => sestavy.flatMap(([, e]) => e.flatMap((q) => q.sponky));
  const usad = (s) => { const c = s.drzi ? s.nahore : s.dole, k = Math.min(1, s.t) ** 2; s.m.position.lerpVectors(s.od.p, c.p, k); s.m.quaternion.slerpQuaternions(s.od.q, c.q, Math.min(1, s.t)); };
  function drz(e, kolik) { e.sponky.forEach((s, i) => { const ano = i < kolik; if (ano === s.drzi) return; s.od = { p: s.m.position.clone(), q: s.m.quaternion.clone() }; s.drzi = ano; s.t = 0; s.zpozdeni = ano ? 0.05 * i : 0.015 * i; }); }
  let otoceno = 1; const obrat = (k) => { if (k === otoceno) return; otoceno = k; for (const s of [...sipkyZ.children, ...ec.sipky.children, sipkaRamene, sipkaRamene2, sipkaMostu]) s.rotateX(Math.PI); };

  function ukazZvonek({ x, stisk, tece, smer: k = 1, jadro = 'mekka', most: sMostem = false, mosaz = false, zvuk: hlas = 0 }) {
    ted = { ...ted, x, stisk, tece, smer: k, zvuk: hlas };
    rameno.rotation.z = -uhelRamene(x); tl.rotation.z = stisk ? 0 : -0.32; bz.rotation.y = k < 0 ? Math.PI : 0; bz.position.x = k < 0 ? -1.04 : -0.95;
    const a = zRamene(PERKO[0], x), dotyk = x < KONTAKT, b = konecPerka(x); perko.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, cz); perko.scale.y = Math.hypot(b[0] - a[0], b[1] - a[1]); perko.rotation.z = -Math.atan2(b[0] - a[0], b[1] - a[1]);
    most.visible = !!sMostem; ec.jadro.material = jadro === 'tvrda' ? tvrda : M.ocel; kotva.material = mosaz ? M.mosaz : M.ocel; obrat(k);
    sipkyZ.visible = ec.sipky.visible = !!tece; sipkaMostu.visible = !!tece && !!sMostem; sipkaRamene.visible = !!tece && dotyk && !sMostem; sipkaRamene2.visible = !!tece && dotyk && !sMostem;
    zvuk.visible = hlas > 0.02; zvukMat.opacity = Math.min(1, hlas * 1.6); zvuk.scale.setScalar(1.12 - 0.12 * hlas);
  }

  const elm = () => (rezim === 'ocel' ? sestavy[1][1] : sestavy[0][1]), mistoZ = (x, y, z) => v.set(x, y + zv.position.y, z), naRameni = (x, y, z = cz) => { const [a, b] = zRamene([x, y], ted.x); return mistoZ(a, b, z); };
  const kotvy = {
    zavity: () => v.set(0.32, 1.35, 0.36), jadro: () => v.set(0.2, 2.18, 0.1), baterie: () => v.set(-1.0, STUL + 0.24, 2.12), vypinac: () => v.set(1.5, STUL + 0.2, 2.05), sponky: () => (ted.tece && elm()[0].sponky[7].drzi ? v.set(-0.25, -0.75, 0.1) : v.set(-0.75, STUL + 0.05, 0.1)),
    polS: () => v.copy(elm()[0].jih()).add(new Vector3(0, 0.27, 0)), polN: () => v.set(0.62, 0.02, 0.1), mekka: () => v.set(-1.5, 2.72, 0), tvrda: () => v.set(1.5, 2.72, 0),
    zvon: () => mistoZ(GONG[0] + 0.62, GONG[1] + 0.45, GONG[2] + 0.35), kladivko: () => naRameni(-0.12, KLADIVKO_Y + 0.05), kotva: () => naRameni(-0.06, KOTVA_Y - 0.28, cz + 0.25), pruzina: () => naRameni(0, 0.2, cz + 0.17), srouB: () => mistoZ(hx - 0.2, hy + 0.03, cz + 0.07), elmag: () => mistoZ(1.0, OSA + 0.3, cz + 0.3), jadroZ: () => mistoZ(1.6, OSA + 0.08, cz + 0.17), bat: () => mistoZ(-0.9, DOLE - 0.08, 0.75), tlac: () => mistoZ(TL[1] - 0.62, DOLE + (ted.stisk ? 0.24 : 0.42), 0.52), mezera: () => mistoZ(hx + 0.06, hy + 0.06, cz), most: () => mistoZ(DRZAK, cy + 0.55, zc),
  };

  return {
    ovladani, vychozi, velikost(w, h) { zaklad.velikost(w, h); vychozi(); },
    rezim(novy) { rezim = novy; pohled = POHLED[novy] || POHLED.zvonek; stul.visible = !jeZvonek(); zv.visible = jeZvonek(); jeden.visible = novy === 'model'; dva.visible = novy === 'ocel'; },
    // stůl: tece = zapnutý proud, sJadrem = jestli je v cívce ocel, drzi = kolik sponek drží jednotlivé elektromagnety; zvonek: viz ukazZvonek
    ukaz(p, hned) {
      if (jeZvonek()) { ukazZvonek(p); return; }
      ted = { ...ted, tece: p.tece }; pakaCil = p.tece ? 0 : 0.62; sestavy[0][1][0].jadro.visible = p.sJadrem !== false;
      elm().forEach((e, i) => drz(e, p.drzi[i])); sipkyStolu.forEach((s) => { s.visible = !!p.tece; });
      if (hned) { for (const s of vse()) { s.t = 1; usad(s); } pakaU = pakaCil; }
      paka.rotation.z = -pakaU;
    },
    // posune pohyb o dt sekund, vrátí, jestli ještě něco dojíždí
    krok(dt) {
      if (jeZvonek()) return false;
      let jede = false;
      if (pakaU !== pakaCil) { const d = pakaCil - pakaU, o = dt * 5; pakaU = Math.abs(d) <= o ? pakaCil : pakaU + Math.sign(d) * o; jede = true; }
      paka.rotation.z = -pakaU;
      for (const s of vse()) { if (s.t < 1) { if (s.zpozdeni > 0) s.zpozdeni -= dt; else s.t = Math.min(1, s.t + dt / (s.drzi ? 0.38 : 0.5)); jede = true; } usad(s); }
      return jede;
    },
    stoji: () => jeZvonek() || elm().every((e) => e.sponky.every((s) => s.t >= 1)),
    prekresli() { cedule.forEach((o) => o()); },
    // pro nezávislou kontrolu v testu: skutečná místa dílů, konce drátů a směry šipek
    kontrola() {
      zaklad.scena.updateMatrixWorld(true); const w = (o, p = [0, 0, 0]) => o.localToWorld(bod(p)).toArray(), sm = (m) => Y.clone().transformDirection(m.matrixWorld).toArray(), g = rezim === 'ocel' ? dva : jeden, pl = (b) => ({ plus: w(b, b.userData.plus), minus: w(b, b.userData.minus) }), konce = (o, k) => [k.getPoint(0), k.getPoint(1)].map((p) => o.localToWorld(p.clone()).toArray()), sip = (s) => s.map((m) => ({ bod: w(m), smer: sm(m), videt: m.visible !== false && m.parent.visible !== false }));
      const civ = (o, k) => Array.from({ length: 500 }, (_, i) => o.localToWorld(k.getPoint(i / 499).clone()).toArray());
      if (!jeZvonek()) return { rezim, ...pl(zdroj), paka: w(paka, [-1.0, 0, 0]), svorky: [[1, STUL + 0.39, 1.75], [2, STUL + 0.39, 1.75]], draty: g.userData.useky.map((k) => konce(g, k)), civky: g.userData.e.map((e) => ({ vinuti: civ(e.jadro.parent, e.v), sipky: sip(e.sipky.children), konec: e.konec().toArray(), jadro: e.jadro.visible !== false, barva: e.jadro.material.color.getHex(), sponky: e.sponky.map((s) => ({ vrch: w(s.m), spodek: w(s.m, [0, -0.52, 0]), drzi: s.drzi })) })), sipky: sip(g.children.filter((c) => c.isGroup && c.children[0]?.geometry?.type === 'ConeGeometry').flatMap((c) => c.children)), stul: STUL };
      const sv = (p) => zv.localToWorld(bod(p)).toArray();
      return { rezim, ...pl(bz), draty: dratyZ.map((k) => konce(zv, k)), vinuti: civ(em, ec.v), sipkyCivky: sip(ec.sipky.children), sipky: sip(sipkyZ.children), sipkaRamene: sip([sipkaRamene, sipkaRamene2]), most: most.visible !== false, mostKonce: konce(zv, mostK), sipkaMostu: sip([sipkaMostu]),
        hrot: sv([...HROT, cz]), drzak: sv([DRZAK, hy, zc]), cep: sv([cx, cy, 0.3]), perko: [w(perko, [0, 0.5, 0]), w(perko, [0, -0.5, 0])], kladivko: w(kladivko), kotva: w(kotva), kotvaBarva: kotva.material === M.mosaz ? 'mosaz' : 'ocel', jadroBarva: ec.jadro.material === tvrda ? 'tvrda' : 'mekka', jadroKonec: sv([JADRO[0], OSA, cz]), zvon: { stred: sv(GONG), r: ZVON_R }, tlacitko: w(tl, [-0.85, 0, 0]), svorkaTl: sv([TL[0], DOLE + 0.09, 0.35]), svorky: [sv([TL[0], DOLE, 0.3]), sv([TL[1], DOLE, 0.3])], zvuk: zvuk.visible !== false };
    },
    bod: (jmeno) => zaklad.naPlatne(kotvy[jmeno]()),
    natoceni: () => zaklad.natoceni(smer),
    kresli: zaklad.kresli,
  };
}
