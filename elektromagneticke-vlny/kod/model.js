import { Mesh, InstancedMesh, Matrix4, Quaternion, MeshBasicMaterial, SphereGeometry, CylinderGeometry, ConeGeometry, BoxGeometry, PlaneGeometry, TubeGeometry, CatmullRomCurve3, Color, Sprite, SpriteMaterial, CanvasTexture, SRGBColorSpace, Vector3, DoubleSide } from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { dily, Y } from '../../spolecne/kod/dily.js';
import { RYCHLOST, HRANOL, VIDET, paprsek, barvaVlny, SVETLA, vyrazi } from './vypocet.js';

const mez = (x) => Math.max(0, Math.min(1, x)), zbytek = (x) => x - Math.floor(x);
const VY = 2.45, KRAJ = 4.5, VYCHYLKA = 1.65; // výška osy vlny, půlka okna v metrech, největší výchylka
const HY = 1.15, STINITKO = 3.4, HZ = 0.22; // výška základny hranolu, kde stojí stínítko, půlka tloušťky paprsku
const KOV = 1.12, LAMPA = new Vector3(-3.15, 4.05, 0); // horní plocha zinku, ústí lampy
const UV = '#7a3fd0';
export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: -0.01, dosah: 6.5 }), { kamera, ovladani, pridej } = zaklad, S = dily(zaklad, barvy), { latka, ploche, skupina, valec, kvadr } = S, v = new Vector3(), w = new Vector3();
  const vlna = skupina(), hranol = skupina(), foto = skupina(), pohledy = { vlna, hranol, foto }; for (const [k, g] of Object.entries(pohledy)) g.visible = k === 'vlna';
  const M4 = new Matrix4(), QT = new Quaternion(), NIC = new Vector3(1e-4, 1e-4, 1e-4);

  // ---------- 1 vlna: elektrické pole svisle (osa y), magnetické k nám (osa z), šíří se doprava (osa x) ----------
  const CLANKU = 150, SIPEK = 37, pole = [['e', barvy.kladny, Y], ['m', barvy.zaporny, new Vector3(0, 0, 1)]].map(([id, barva, smer]) => {
    const g = skupina(vlna), mat = latka(barva, { roughness: 0.45 }), davka = (geo, n) => { const m = new InstancedMesh(geo, mat, n); m.frustumCulled = false; g.add(m); return m; };
    return { id, g, smer, krivka: davka(new CylinderGeometry(0.055, 0.055, 1, 10), CLANKU), klouby: davka(new SphereGeometry(0.055, 10, 8), CLANKU + 1), tyce: davka(new CylinderGeometry(0.026, 0.026, 1, 8), SIPEK), hroty: davka(new ConeGeometry(0.085, 0.24, 12), SIPEK) };
  });
  const osa = latka(barvy.inkoust, { roughness: 0.6 }); valec(vlna, 0.03, 2 * KRAJ + 0.7, [0.15, VY, 0], osa, 'x'); S.sipka(vlna, new Vector3(KRAJ + 0.62, VY, 0), new Vector3(1, 0, 0), osa, 1.6);
  const kota = skupina(vlna), kotaM = ploche(barvy.inkoust), KV = VY + VYCHYLKA + 0.42, tyc = valec(kota, 0.026, 1, [0, KV, 0], kotaM, 'x'), konce = [-1, 1].map((s) => ({ s, sip: S.sipka(kota, new Vector3(0, KV, 0), new Vector3(s, 0, 0), kotaM, 1.05), dol: valec(kota, 0.016, 0.52, [0, KV - 0.13, 0], kotaM) }));
  kota.traverse((m) => { m.castShadow = false; });
  const hodnota = (x, t, lam) => VYCHYLKA * Math.sin((2 * Math.PI * (x - RYCHLOST * t)) / lam);
  let draha = 0; // kolik metrů vlna v modelu už ujela
  const vrcholky = () => { const { lam } = stav, zac = -KRAJ + 0.1; return zac + lam * zbytek((lam / 4 + draha - zac) / lam); }; // první vrchol zleva, který je celý v okně
  function rozmistiVlnu() {
    const { lam } = stav;
    for (const { id, g, smer, krivka, klouby, tyce, hroty } of pole) {
      g.visible = id === 'e' || stav.magn; if (!g.visible) continue; const y = (x) => hodnota(x, draha / RYCHLOST, lam), misto = (x, cil) => cil.set(x, VY, 0).addScaledVector(smer, y(x));
      for (let i = 0; i <= CLANKU; i++) { misto(-KRAJ + (2 * KRAJ * i) / CLANKU, v); klouby.setMatrixAt(i, M4.makeTranslation(v.x, v.y, v.z)); if (i === CLANKU) break; misto(-KRAJ + (2 * KRAJ * (i + 1)) / CLANKU, w).sub(v); const d = w.length(); QT.setFromUnitVectors(Y, w.divideScalar(d)); v.addScaledVector(w, d / 2); krivka.setMatrixAt(i, M4.compose(v, QT, w.set(1, d, 1))); }
      for (let i = 0; i < SIPEK; i++) { const x = -KRAJ + (2 * KRAJ * i) / (SIPEK - 1), h = y(x), d = Math.abs(h), s = Math.sign(h), hrot = Math.min(1, d / 0.3); QT.setFromUnitVectors(Y, w.copy(smer).multiplyScalar(s || 1)); const z = d - 0.24 * hrot; tyce.setMatrixAt(i, M4.compose(v.set(x, VY, 0).addScaledVector(smer, (s * z) / 2), QT, d < 0.02 ? NIC : w.set(1, z, 1))); hroty.setMatrixAt(i, M4.compose(v.set(x, VY, 0).addScaledVector(smer, s * (d - 0.12 * hrot)), QT, d < 0.02 ? NIC : w.set(hrot, hrot, hrot))); }
      for (const m of [krivka, klouby, tyce, hroty]) m.instanceMatrix.needsUpdate = true;
    }
    kota.visible = stav.delka; const x0 = vrcholky(); tyc.scale.y = lam - 0.3; tyc.position.x = x0 + lam / 2; for (const { s, sip, dol } of konce) { const x = s < 0 ? x0 : x0 + lam; sip.position.x = x - s * 0.15; dol.position.x = x; }
  }

  // ---------- 2 hranol: paprsky počítá Snellův zákon ve vypocet.js ----------
  kvadr(hranol, [8.3, 4.6, 0.12], [-0.1, 2.3, -0.95], latka(0x17212e, { roughness: 0.9 }));
  const vyskaH = (HRANOL.strana * Math.sqrt(3)) / 2, sklo = pridej(hranol, new CylinderGeometry(HRANOL.strana / Math.sqrt(3), HRANOL.strana / Math.sqrt(3), 1.2, 3), latka(0xbcd6f2, { roughness: 0.08, transparent: true, opacity: 0.3, side: DoubleSide, depthWrite: false })); sklo.rotation.set(Math.PI / 2, Math.PI, 0); sklo.position.y = HY + vyskaH / 3; sklo.castShadow = false; sklo.renderOrder = 5;
  const hrany = latka(0xe6f0fa, { roughness: 0.3 }), roh = [[-HRANOL.strana / 2, HY], [HRANOL.strana / 2, HY], [0, HY + vyskaH]]; for (const z of [-0.6, 0.6]) roh.forEach((a, i) => S.drat(hranol, [[...a, z], [...roh[(i + 1) % 3], z]], { r: 0.018, mat: hrany })); for (const a of roh) S.drat(hranol, [[...a, -0.6], [...a, 0.6]], { r: 0.018, mat: hrany });
  kvadr(hranol, [2.2, HY - 0.06, 1.1], [0, (HY - 0.06) / 2, 0], latka(0x8b97a3, { roughness: 0.6 }));
  const pas = (barva, tl, pruhl = 1) => { const m = new Mesh(new BoxGeometry(1, tl, 2 * HZ), new MeshBasicMaterial({ color: barva, toneMapped: false, transparent: pruhl < 1, opacity: pruhl, depthWrite: pruhl === 1 })); m.renderOrder = pruhl < 1 ? 2 : 3; hranol.add(m); return m; };
  const mezi = (m, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy); m.scale.x = d; m.position.set((a[0] + b[0]) / 2, HY + (a[1] + b[1]) / 2, 0); m.rotation.z = Math.atan2(dy, dx); };
  const cesta = (nm) => { const q = paprsek(nm), t = (STINITKO - q.vystup[0]) / q.po[0]; return { ...q, dopad: [STINITKO, q.vystup[1] + q.po[1] * t] }; }, prvni = cesta(550), ZDROJ = [-3.3, prvni.vstup[1] - Math.tan(HRANOL.uhel) * (3.3 + prvni.vstup[0])];
  const bile = pas(0xffffff, 0.09); mezi(bile, ZDROJ, prvni.vstup); const svitilna = skupina(hranol); svitilna.position.set(ZDROJ[0], HY + ZDROJ[1], 0); svitilna.rotation.z = HRANOL.uhel; valec(svitilna, 0.36, 0.9, [-0.42, 0, 0], S.M.kov, 'x'); valec(svitilna, 0.42, 0.24, [0, 0, 0], S.M.ocel, 'x');
  kvadr(hranol, [0.1, 3.2, 1.7], [STINITKO + 0.06, 1.65, 0], latka(0xf7f9fb, { roughness: 0.9 }));
  const BAREV = 38, duha = Array.from({ length: BAREV }, (_, i) => { const nm = VIDET[0] + 10 + ((VIDET[1] - VIDET[0] - 20) * i) / (BAREV - 1), c = cesta(nm), dal = cesta(nm + 9.5), vnitr = pas(barvaVlny(nm), 0.012, 0.85), ven = pas(barvaVlny(nm), 0.035, 0.6), stopa = new Mesh(new PlaneGeometry(1.3, Math.abs(dal.dopad[1] - c.dopad[1]) + 0.004), new MeshBasicMaterial({ color: barvaVlny(nm), toneMapped: false })); mezi(vnitr, c.vstup, c.vystup); mezi(ven, c.vystup, c.dopad); stopa.rotation.y = -Math.PI / 2; stopa.position.set(STINITKO, HY + c.dopad[1], 0); hranol.add(stopa); return { nm, vnitr, ven, stopa, c }; });
  const vybrany = pas(0xffffff, 0.06), znacka = new Mesh(new BoxGeometry(0.03, 0.05, 1.62), new MeshBasicMaterial({ color: barvy.inkoust, toneMapped: false })); hranol.add(znacka); hranol.traverse((m) => { if (m.material?.isMeshBasicMaterial) m.castShadow = false; });
  function rozmistiHranol() { const { rozklad, nm } = stav, c = cesta(nm), b = barvaVlny(nm); for (const q of duha) q.vnitr.visible = q.ven.visible = q.stopa.visible = rozklad; vybrany.visible = rozklad; vybrany.material.color.set(b); mezi(vybrany, c.vystup, c.dopad); znacka.visible = rozklad; znacka.position.set(STINITKO - 0.01, HY + c.dopad[1], 0); }

  // ---------- 3 fotoefekt: zinková destička pod lampou ----------
  const DX = 0.55; kvadr(foto, [4.4, 0.2, 2.2], [DX, KOV - 0.1, 0], latka(0xb9c3cc, { roughness: 0.32, metalness: 0.65 })); for (const s of [-1, 1]) kvadr(foto, [0.4, KOV - 0.2, 1.6], [DX + s * 1.6, (KOV - 0.2) / 2, 0], S.M.kostra);
  const cil = new Vector3(DX - 0.35, KOV, 0), smerL = cil.clone().sub(LAMPA).normalize(), lampa = skupina(foto); lampa.position.copy(LAMPA); lampa.quaternion.setFromUnitVectors(Y, smerL); const kryt = latka(0x3a4755, { roughness: 0.5 }), sklicko = new MeshBasicMaterial({ color: UV, toneMapped: false });
  valec(lampa, 0.42, 0.8, [0, -0.62, 0], kryt); const zvon = pridej(lampa, new CylinderGeometry(0.62, 0.42, 0.34, 40), kryt); zvon.position.y = -0.17; const cocka = new Mesh(new CylinderGeometry(0.54, 0.54, 0.04, 40), sklicko); cocka.position.y = 0.005; lampa.add(cocka);
  valec(foto, 0.07, 3.9, [LAMPA.x - 0.75, 1.95, -0.7], S.M.ocel); valec(foto, 0.5, 0.1, [LAMPA.x - 0.75, 0.05, -0.7], kryt); S.drat(foto, [[LAMPA.x - 0.75, 3.85, -0.7], [LAMPA.x - 0.75, 4.25, -0.6], [LAMPA.x - 0.35, 4.45, 0]], { r: 0.07, mat: S.M.ocel });
  const obrazek = (kresli) => { const p = document.createElement('canvas'); p.width = p.height = 128; kresli(p.getContext('2d')); const t = new CanvasTexture(p); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; }, kolo = (c, r, b) => { c.fillStyle = b; c.beginPath(); c.arc(64, 64, r, 0, 7); c.fill(); };
  const elT = obrazek((c) => { kolo(c, 62, '#fff'); kolo(c, 56, barvy.zaporny); c.strokeStyle = '#fff'; c.lineWidth = 15; c.lineCap = 'round'; c.beginPath(); c.moveTo(36, 64); c.lineTo(92, 64); c.stroke(); }), vlnkaG = new TubeGeometry(new CatmullRomCurve3(Array.from({ length: 49 }, (_, i) => new Vector3(0.1 * Math.sin((i / 48) * 6 * Math.PI) * Math.min(1, 6 * (1 - i / 48), (6 * i) / 48), (i / 48 - 0.5) * 0.8, 0))), 110, 0.032, 8), hrotG = new ConeGeometry(0.09, 0.2, 16);
  // místa dopadu, každý foton má svoje a z něj případně vyletí elektron
  const MISTA = [[0, 0], [-1.05, 0.5], [0.75, -0.45], [-0.5, -0.6], [1.0, 0.45], [0.35, 0.65], [-0.95, -0.15], [0.5, 0.15]].map(([x, z]) => new Vector3(cil.x + x, KOV, z)), SILNE = MISTA.length, SLABE = 1;
  const fotony = MISTA.map((m, i) => { const od = LAMPA.clone().add(new Vector3((((i * 5) % 8) / 7 - 0.5) * 0.5, (((i * 3) % 8) / 7 - 0.5) * 0.3, (((i * 7) % 8) / 7 - 0.5) * 0.5)), mat = new MeshBasicMaterial({ color: UV, transparent: true, toneMapped: false }), g = skupina(foto); g.add(new Mesh(vlnkaG, mat)); const h = new Mesh(hrotG, mat); h.position.y = 0.48; g.add(h); g.quaternion.setFromUnitVectors(Y, m.clone().sub(od).normalize()); const e = new Sprite(new SpriteMaterial({ map: elT, transparent: true, depthTest: false, toneMapped: false })); e.scale.setScalar(0.36); e.renderOrder = 8; foto.add(e); return { od, m, g, mat, e, smer: new Vector3(0.62 + 0.2 * Math.sin(i * 2.1), 1, 0.35 * Math.cos(i * 1.7)).normalize() }; });
  const PERIODA = 2.4, LET = 0.5; let cas = 0; // foton letí první polovinu periody, elektron druhou
  function rozmistiFoto() {
    const { svetlo, hodne, sviti } = stav, n = hodne ? SILNE : SLABE, leti = vyrazi(svetlo), b = svetlo === 'uv' ? UV : barvaVlny(SVETLA[svetlo]); sklicko.color.set(sviti ? b : '#9aa6b2');
    fotony.forEach((q, i) => { const u = zbytek(cas / PERIODA - i / SILNE), je = sviti && i < n && cas / PERIODA >= i / SILNE; q.mat.color.set(b); q.g.visible = je && u < LET; if (q.g.visible) { const k = u / LET, d = q.m.distanceTo(q.od); q.g.position.copy(q.od).lerp(q.m, 0.13 + k * (1 - 0.13 - 0.58 / d)); q.mat.opacity = Math.min(1, (1 - k) * 12, k * 12); } const f = (u - LET) / (1 - LET); q.e.visible = je && leti && u >= LET; if (q.e.visible) { q.e.position.copy(q.m).addScaledVector(q.smer, 0.12 + f * 3.3); q.e.material.opacity = mez((1 - f) * 5); } });
  }

  // ---------- stav ----------
  let stav = { lam: 3, magn: false, delka: false, rozklad: false, nm: 580, svetlo: 'cervene', hodne: false, sviti: false }, pohled = 'vlna';
  const rozmisti = () => (pohled === 'vlna' ? rozmistiVlnu() : pohled === 'hranol' ? rozmistiHranol() : rozmistiFoto());
  const SMER = { vlna: new Vector3(-0.42, 0.42, 1).normalize(), hranol: new Vector3(-0.3, 0.05, 1).normalize(), foto: new Vector3(0, 0.3, 1).normalize() };
  const vychozi = () => { const tan = Math.tan((kamera.fov * Math.PI) / 360), vzd = (vys, sir) => Math.max(vys / tan, sir / (tan * kamera.aspect)); if (pohled === 'vlna') zaklad.pohled(SMER.vlna, new Vector3(0.1, VY - 0.1, 0), vzd(2.9, 4.85) + 0.9); else if (pohled === 'hranol') zaklad.pohled(SMER.hranol, new Vector3(0, 2.0, 0), vzd(2.5, 4.45) + 1.1); else zaklad.pohled(SMER.foto, new Vector3(-0.35, 2.35, 0), vzd(2.75, 4.2) + 1); };
  const kotvy = {
    elektricke: () => v.set(-KRAJ + 1.9, VY + VYCHYLKA + 1.35, 0), magneticke: () => v.set(-KRAJ + 2.2, VY - 0.55, VYCHYLKA + 0.75), smer: () => v.set(KRAJ - 0.55, VY - VYCHYLKA - 0.55, 0), lambda: () => v.set(vrcholky() + stav.lam / 2, KV + 0.36, 0),
    bile: () => v.set((ZDROJ[0] + prvni.vstup[0]) / 2, HY + (ZDROJ[1] + prvni.vstup[1]) / 2 + 0.05, HZ), hranol: () => v.set(1.0, HY + 0.3, 0.6), stopa: () => v.set(STINITKO, HY + cesta(stav.nm).dopad[1], 0.4),
    lampa: () => v.copy(LAMPA).add(w.set(0.35, 0.3, 0.3)), zinek: () => v.set(DX + 1.4, KOV - 0.1, 1.1), elektron: () => v.copy(fotony[0].e.position).add(w.set(0.16, 0, 0)),
  };
  rozmistiVlnu(); rozmistiHranol(); rozmistiFoto();
  return {
    ovladani, vychozi, velikost(a, b) { zaklad.velikost(a, b); vychozi(); },
    pohled(novy) { if (pohled !== novy) { pohled = novy; for (const [k, g] of Object.entries(pohledy)) g.visible = k === novy; } vychozi(); },
    // lam: vlnová délka v metrech, magn a delka: ukázat magnetické pole a kótu; rozklad, nm: duha a vybraná barva; svetlo, hodne, sviti: lampa
    ukaz(novy, hned) { const jine = ['svetlo', 'hodne', 'sviti'].some((k) => novy[k] !== undefined && novy[k] !== stav[k]); if (novy.lam && novy.lam !== stav.lam) draha = (draha / stav.lam) * novy.lam; stav = { ...stav, ...novy }; if (hned || jine) cas = 0; if (hned) draha = 0; rozmisti(); },
    // posune děj o dt sekund a řekne, jestli se má kreslit dál
    krok(dt, klid) {
      if (pohled === 'vlna') { if (klid) draha = 0; else draha = (draha + dt * RYCHLOST) % (stav.lam * 1000); rozmisti(); return !klid; }
      if (pohled === 'foto') { if (klid) cas = PERIODA * 1.8; else if (stav.sviti) cas += dt; rozmisti(); return !klid && stav.sviti; }
      rozmisti(); return false;
    },
    leti: () => pohled === 'foto' && fotony[0].e.visible && fotony[0].e.material.opacity > 0.6, bod: (n) => zaklad.naPlatne(kotvy[n]()), natoceni: () => zaklad.natoceni(SMER[pohled]), prekresli() { S.cedule.forEach((q) => q()); }, kresli() { zaklad.kresli(); },
    // pro kontrolu: co je vidět a kde to je
    kontrola: () => {
      const hroty = (m) => Array.from({ length: SIPEK }, (_, i) => { m.getMatrixAt(i, M4); M4.decompose(v, QT, w); return { bod: v.toArray(), smer: Y.clone().applyQuaternion(QT).toArray(), vel: w.y }; }), barva = (m) => `#${new Color().copy(m.color).getHexString()}`;
      return { pohled, draha, cas, pole: pole.map((q) => ({ id: q.id, videt: q.g.visible, hroty: hroty(q.hroty) })), osa: VY, kota: { videt: kota.visible, od: konce[0].dol.position.x, do: konce[1].dol.position.x },
        duha: duha.map((q) => ({ nm: q.nm, videt: q.ven.visible, y: q.stopa.position.y, uhel: q.ven.rotation.z })), bile: bile.rotation.z, vybrany: { videt: vybrany.visible, uhel: vybrany.rotation.z, y: znacka.position.y, barva: barva(vybrany.material) },
        fotony: fotony.filter((q) => q.g.visible).map((q) => ({ bod: q.g.position.toArray(), barva: barva(q.mat) })), elektrony: fotony.filter((q) => q.e.visible).map((q) => ({ bod: q.e.position.toArray(), z: q.m.toArray() })), kov: KOV };
    },
  };
}
