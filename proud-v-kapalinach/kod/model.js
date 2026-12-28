import { Group, Mesh, MeshStandardMaterial, CylinderGeometry, TorusGeometry, SphereGeometry, Sprite, SpriteMaterial, CanvasTexture, SRGBColorSpace, Vector3, DoubleSide } from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { pristroje } from '../../spolecne/kod/pristroje.js';
import { dily } from '../../spolecne/kod/dily.js';
import { NB, cislo } from './vypocet.js';

// Deska stolu je y = 0. Obvod: + baterie → spínač → levá elektroda → kapalina → pravá elektroda → žárovka → ampérmetr → − baterie.
const KZ = -0.6, R = 1.6, VYS = 2.95, HLAD = 2.35, ELX = 1.12, DOLE = 0.42, VRCH = 3.4; // kádinka a elektrody
const DRAHA = 0.9, IONTU = 10; // ionty se pohybují mezi elektrodami od −DRAHA do +DRAHA
const van = (i, z) => { let f = 1, r = 0; for (let k = i + 1; k > 0; k = Math.floor(k / z)) { f /= z; r += f * (k % z); } return r; }; // rovnoměrně rozházená čísla 0 až 1
const zbytek = (x) => ((x % 1) + 1) % 1;

export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: -0.01, dosah: 7 }), { scena, kamera, ovladani, pridej } = zaklad;
  const { PX, latka, kov, telo, tmava, cervena, kvadr, valec, cedule, kresby, zarovka } = pristroje(pridej, barvy), D = dily(zaklad, barvy);
  const uhlik = latka(0x2a313a, { roughness: 0.75 });

  // ---------- kádinka s kapalinou a elektrodami ----------
  const kadinka = new Group(); kadinka.position.set(0, 0, KZ); scena.add(kadinka);
  const pruhledna = (color, opacity, dalsi = {}) => new MeshStandardMaterial({ color, transparent: true, opacity, roughness: 0.08, depthWrite: false, ...dalsi });
  const bezStinu = (geo, mat, y, poradi) => { const m = new Mesh(geo, mat); m.position.y = y; m.renderOrder = poradi; kadinka.add(m); return m; };
  bezStinu(new CylinderGeometry(R - 0.05, R - 0.05, HLAD - 0.08, 64), pruhledna(barvy.voda, 0.3), HLAD / 2 + 0.04, 3);
  bezStinu(new CylinderGeometry(R, R, VYS, 64, 1, true), pruhledna(0xdfeaf2, 0.24, { side: DoubleSide }), VYS / 2, 4);
  const sklo = latka(0x9fb4c6, { roughness: 0.15 });
  for (const [y, r] of [[VYS, 0.045], [0.04, 0.05]]) { const m = pridej(kadinka, new TorusGeometry(R, r, 10, 72), sklo); m.rotation.x = Math.PI / 2; m.position.y = y; }
  { const m = bezStinu(new TorusGeometry(R - 0.05, 0.022, 8, 72), latka(0x4f95c2), HLAD, 5); m.rotation.x = Math.PI / 2; }
  kvadr(kadinka, [3.5, 0.15, 0.3], [0, 3.02, 0], latka(barvy.kostra, { roughness: 0.85 }));
  for (const s of [-1, 1]) { kvadr(kadinka, [0.16, VRCH - DOLE, 1.0], [s * ELX, (VRCH + DOLE) / 2, 0], uhlik); kvadr(kadinka, [0.26, 0.2, 0.3], [s * ELX, VRCH + 0.04, 0], kov); }
  const anoda = new Vector3(-ELX, VRCH + 0.14, KZ), katoda = new Vector3(ELX, VRCH + 0.14, KZ);

  // ---------- baterie 9 V, spínač a ampérmetr ----------
  // zblízka je vidět jen kádinka se dvěma vodiči, zbytek obvodu by překážel
  const obvod = new Group(), zblizka = new Group(); scena.add(obvod, zblizka); zblizka.visible = false;
  const B = new Group(); B.position.set(-1.5, 0, 2.75); obvod.add(B);
  kvadr(B, [1.5, 1.5, 0.75], [0, 0.75, 0], tmava); kvadr(B, [1.52, 0.42, 0.77], [0, 1.31, 0], latka(0xc98a2b, { metalness: 0.35, roughness: 0.4 }));
  { const c = cedule(1.5, 1.5, (k, w, h) => { k.fillStyle = '#fff'; k.textAlign = 'center'; k.font = `700 ${0.56 * PX}px Lexend, sans-serif`; k.fillText(`9${NB}V`, w / 2, h * 0.64); k.font = `700 ${0.42 * PX}px Lexend, sans-serif`; k.fillStyle = barvy.inkoust; k.fillText('+', w * 0.24, h * 0.14); k.fillText('−', w * 0.76, h * 0.14); }); c.deska.position.set(0, 0.75, 0.39); B.add(c.deska); }
  const poly = [-1, 1].map((s) => { valec(B, s < 0 ? 0.13 : 0.17, 0.14, [s * 0.4, 1.57, 0], kov); return new Vector3(-1.5 + s * 0.4, 1.64, 2.75); });
  const SP = new Group(); SP.position.set(-3.5, 0, 1.35); obvod.add(SP);
  kvadr(SP, [1.6, 0.16, 0.7], [0, 0.08, 0], latka(barvy.kostra, { roughness: 0.85 })); for (const s of [-1, 1]) kvadr(SP, [0.14, 0.34, 0.24], [s * 0.55, 0.33, 0], D.M.mosaz);
  const paka = new Group(); paka.position.set(-0.55, 0.42, 0); SP.add(paka); kvadr(paka, [1.2, 0.07, 0.14], [0.56, 0, 0], D.M.mosaz); valec(paka, 0.1, 0.34, [1.12, 0.2, 0], cervena);
  const spin = [-1, 1].map((s) => new Vector3(-3.5 + s * 0.72, 0.22, 1.35));
  const Z = zarovka(obvod, [3.55, -0.75]);
  const AM = new Group(); AM.position.set(2.3, 0.05, 3.0); AM.rotation.x = -0.5; obvod.add(AM);
  kvadr(AM, [2.3, 1.55, 0.5], [0, 0.8, -0.1], telo); const displej = { text: '' };
  const cA = cedule(2.2, 1.45, (k, w, h) => {
    k.fillStyle = '#eaf1e2'; k.fillRect(0.08 * PX, 0.08 * PX, w - 0.16 * PX, 0.8 * PX); k.fillStyle = barvy.inkoust; k.textAlign = 'right'; k.font = `700 ${0.64 * PX}px Lexend, sans-serif`; k.fillText(displej.text, w - 0.92 * PX, 0.52 * PX); k.textAlign = 'left'; k.font = `600 ${0.42 * PX}px Lexend, sans-serif`; k.fillText('mA', w - 0.82 * PX, 0.58 * PX);
    k.strokeStyle = k.fillStyle = '#fff'; k.textAlign = 'center'; k.lineWidth = 0.035 * PX; k.beginPath(); k.arc(w / 2, 1.16 * PX, 0.22 * PX, 0, 7); k.stroke(); k.font = `700 ${0.3 * PX}px Lexend, sans-serif`; k.fillText('A', w / 2, 1.18 * PX);
  }); cA.deska.position.set(0, 0.8, 0.156); AM.add(cA.deska);
  AM.updateMatrixWorld(true); const zdirky = [-1, 1].map((s) => { valec(AM, 0.12, 0.14, [s * 0.8, 0.26, 0.2], s > 0 ? cervena : tmava, true); return new Vector3(s * 0.8, 0.26, 0.28).applyMatrix4(AM.matrix); });

  // ---------- vodiče ve směru proudu; zblízka po nich jezdí šipky ----------
  const hnedy = latka(barvy.drat, { roughness: 0.5 }), proudM = D.ploche(barvy.proud), ZEM = 0.05, krivky = [];
  const vodic = (a, body, b, kam = obvod) => { krivky.push(D.drat(kam, [a, ...body, b], { r: 0.05, mat: hnedy, zaobleni: 0.5 })); for (const q of [a, b]) pridej(kam, new SphereGeometry(0.09, 16, 12), hnedy).position.copy(q); };
  vodic(poly[0], [[-1.9, 2.1, 2.75], [-2.45, 1.9, 2.5], [-2.45, ZEM, 1.9], [-2.45, ZEM, 1.35]], spin[1]);
  vodic(spin[0], [[-4.5, 0.15, 1.35], [-4.5, 0.3, 0.2], [-3.6, 3.75, KZ], [-1.6, 3.9, KZ]], anoda);
  vodic(katoda, [[1.5, 3.85, KZ], [2.05, 3.5, -0.4], [2.15, ZEM, 0.1], [2.89, ZEM, 0.1]], Z.svorky[0]);
  vodic(Z.svorky[1], [[4.21, ZEM, 0.2], [4.5, ZEM, 1.0], [4.5, ZEM, 3.6], [3.4, ZEM, 3.75]], zdirky[1]);
  vodic(zdirky[0], [[1.2, ZEM, 3.75], [0.1, ZEM, 3.7], [-0.4, ZEM, 3.0], [-0.5, 1.7, 2.75], [-0.85, 2.1, 2.75]], poly[1]);
  vodic(new Vector3(-7, 4.05, KZ), [[-2.4, 4.05, KZ], [-1.5, 3.95, KZ]], anoda, zblizka);
  vodic(katoda, [[1.5, 3.95, KZ], [2.4, 4.05, KZ]], new Vector3(7, 4.05, KZ), zblizka);
  const sipky = krivky.slice(5).flatMap((k, j) => { const n = Math.max(2, Math.round(k.getLength() / 1.35)); return Array.from({ length: n }, (_, i) => ({ k, j, u: (i + 0.5) / n, n, m: D.sipka(zblizka, new Vector3(), new Vector3(0, 1, 0), proudM, 1.25) })); });
  const vKapaline = new Group(), navrchu = D.ploche(barvy.proud); navrchu.transparent = true; vKapaline.position.set(0, 2.1, KZ + 0.95); scena.add(vKapaline);
  valec(vKapaline, 0.05, 1.05, [-0.12, 0, 0], navrchu).rotation.z = Math.PI / 2; D.sipka(vKapaline, new Vector3(0.52, 0, 0), new Vector3(1, 0, 0), navrchu, 1.5); vKapaline.children.forEach((m) => { m.renderOrder = 7; m.castShadow = false; });

  // ---------- ionty a bublinky ----------
  const obrazek = (kresli) => { const p = document.createElement('canvas'); p.width = p.height = 128; const c = p.getContext('2d'); kresli(c); const t = new CanvasTexture(p); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; };
  const kulicka = (barva, plus) => obrazek((c) => { const g = c.createRadialGradient(46, 42, 6, 64, 64, 62); g.addColorStop(0, '#fff'); g.addColorStop(0.3, barva); g.addColorStop(1, barva); c.fillStyle = g; c.beginPath(); c.arc(64, 64, 61, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 15; c.lineCap = 'round'; c.beginPath(); c.moveTo(34, 64); c.lineTo(94, 64); if (plus) { c.moveTo(64, 34); c.lineTo(64, 94); } c.stroke(); });
  const bub = obrazek((c) => { c.beginPath(); c.arc(64, 64, 54, 0, 7); c.fillStyle = 'rgba(255,255,255,.75)'; c.fill(); c.lineWidth = 12; c.strokeStyle = '#5f7f99'; c.stroke(); });
  const T = { 1: kulicka(barvy.kladny, true), [-1]: kulicka(barvy.zaporny, false) };
  const castice = (map, v) => { const s = new Sprite(new SpriteMaterial({ map, transparent: true, depthWrite: false, toneMapped: false })); s.scale.setScalar(v); s.renderOrder = 6; kadinka.add(s); return s; };
  const ionty = Array.from({ length: 2 * IONTU }, (_, i) => { const druh = i % 2 ? -1 : 1; const par = i >> 1, zap = druh < 0; return { druh, par, u: zbytek(van(par, 2) + (zap ? 0.31 : 0)), y: DOLE + 0.12 + 1.5 * zbytek(van(par, 3) + (zap ? 0.17 : 0)), z: 0.4 - 0.7 * van(par, 5), v: zap ? 0.34 : 0.25, s: castice(T[druh], 1) }; });
  const bubliny = Array.from({ length: 14 }, (_, i) => { const kat = i < 10; return { kat, por: kat ? i / 10 : (i - 10) / 4, u: van(i, 2), z: 0.45 - 0.75 * van(i, 3), x: (kat ? 1 : -1) * (ELX - 0.13 - 0.09 * van(i, 5)), s: castice(bub, 0.1 + 0.05 * van(i, 7)) }; });

  // ---------- stav ----------
  let stav = { i: 0, max: 1, sepnuto: false, paru: 0, sipky: false, jas: 0 }, draha = 0, paka0 = 0.75, pohled = 'cely';
  const v = new Vector3();
  function rozmisti() {
    for (const q of ionty) { q.s.visible = q.par < stav.paru; if (!q.s.visible) continue; const u = zbytek(q.u + draha * 0.17); q.s.position.set(q.druh * (2 * u - 1) * DRAHA, q.y, q.z); q.s.scale.setScalar(q.v * (pohled === 'cely' ? 1.1 : 1)); q.s.material.opacity = stav.i > 0 ? Math.min(1, u / 0.07, (1 - u) / 0.07) : 1; }
    const dil = stav.i / stav.max;
    for (const q of bubliny) { q.s.visible = stav.i > 0.001 && q.por < dil + 0.001; if (q.s.visible) { const u = zbytek(q.u + draha * 0.3); q.s.position.set(q.x, DOLE + 0.1 + u * (HLAD - DOLE - 0.14), q.z); } }
    for (const q of sipky) { q.m.visible = stav.sipky && stav.i > 0; if (!q.m.visible) continue; const u = zbytek(q.u + draha * 0.4 / q.n); q.m.position.copy(q.k.getPointAt(u)); q.m.quaternion.setFromUnitVectors(v.set(0, 1, 0), q.k.getTangentAt(u)); }
    vKapaline.visible = stav.sipky && stav.i > 0; paka.rotation.z = paka0;
  }
  const SMER = { cely: new Vector3(0, 0.62, 1).normalize(), kadinka: new Vector3(0, 0.3, 1).normalize() };
  const vychozi = () => { const tan = Math.tan((kamera.fov * Math.PI) / 360); if (pohled === 'cely') zaklad.pohled(SMER.cely, new Vector3(0.05, 1.35, 0.6), Math.max(3.1 / tan, 4.85 / (tan * kamera.aspect)) + 1.6); else zaklad.pohled(SMER.kadinka, new Vector3(0, 2.05, KZ), Math.max(2.5 / tan, 2.75 / (tan * kamera.aspect)) + 1); };
  const kotvy = {
    baterie: () => v.set(-2.2, 0.5, 3.1), spinac: () => v.set(-3.5, 0.45, 1.6), zarovka: () => v.set(3.55, 2.35, -0.75), ampermetr: () => v.set(3.4, 0.9, 2.8), elektrody: () => v.set(ELX, 2.75, KZ + 0.3), kapalina: () => v.set(0, HLAD / 2, KZ + R),
    anoda: () => v.set(-ELX, VRCH - 0.2, KZ + 0.5), katoda: () => v.set(ELX, VRCH - 0.2, KZ + 0.5), vodik: () => v.set(ELX - 0.2, 1.9, KZ + 0.4), chlor: () => v.set(-ELX + 0.2, 1.9, KZ + 0.4), proud: () => v.set(0, 2.1, KZ + 0.95), odPlusu: () => v.set(-2.3, 4.05, KZ), kMinusu: () => v.set(2.3, 4.05, KZ),
  };
  return {
    ovladani, vychozi, velikost(w, h) { zaklad.velikost(w, h); vychozi(); },
    pohled(novy) { if (pohled !== novy) { pohled = novy; obvod.visible = novy === 'cely'; zblizka.visible = !obvod.visible; vychozi(); } },
    // i: proud v ampérech, max: největší proud v pokusu, paru: kolik dvojic iontů ukázat
    ukaz(novy, hned) { stav = { ...stav, ...novy }; Z.sviti(stav.jas); const t = cislo(stav.i * 1000, 0); if (t !== displej.text) { displej.text = t; cA.obnov(); } if (hned) paka0 = stav.sepnuto ? 0 : 0.75; rozmisti(); },
    // posune děj o dt sekund a řekne, jestli se má kreslit dál
    krok(dt, klid) {
      const cil = stav.sepnuto ? 0 : 0.75, r = cil - paka0, hybe = Math.abs(r) > 0.004; paka0 = klid || !hybe ? cil : paka0 + r * Math.min(1, dt * 12);
      if (stav.i > 0.001 && !klid) draha += dt * Math.max(0.12, stav.i / stav.max); rozmisti(); return !klid && (hybe || stav.i > 0.001);
    },
    bod: (n) => zaklad.naPlatne(kotvy[n]()), natoceni: () => zaklad.natoceni(SMER[pohled]), prekresli() { kresby.forEach((f) => f()); D.cedule.forEach((f) => f()); }, kresli() { zaklad.kresli(); },
    // pro kontrolu: co je vidět, kudy vedou vodiče a kam míří šipky
    kontrola: () => ({
      displej: displej.text, jas: Z.jas, paka: paka0, pohled, ionty: ionty.filter((q) => q.s.visible).map((q) => ({ druh: q.druh, x: q.s.position.x, y: q.s.position.y, z: q.s.position.z, kryti: q.s.material.opacity })),
      bubliny: bubliny.filter((q) => q.s.visible).map((q) => ({ kat: q.kat, x: q.s.position.x, y: q.s.position.y })), sipky: sipky.filter((q) => q.m.visible && zblizka.visible).map((q) => ({ j: q.j, bod: q.m.position.toArray(), smer: new Vector3(0, 1, 0).applyQuaternion(q.m.quaternion).toArray() })), vKapaline: vKapaline.visible,
      konce: krivky.map((k) => [k.getPoint(0).toArray(), k.getPoint(1).toArray()]), svorky: { plus: poly[0].toArray(), minus: poly[1].toArray(), spin: spin.map((q) => q.toArray()), anoda: anoda.toArray(), katoda: katoda.toArray(), zarovka: Z.svorky.map((q) => q.toArray()), ampermetr: zdirky.map((q) => q.toArray()) },
    }),
  };
}
