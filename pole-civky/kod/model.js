import {
  Group, Mesh, MeshStandardMaterial, MeshBasicMaterial, Shape, ExtrudeGeometry, TubeGeometry, CylinderGeometry, ConeGeometry, TorusGeometry, RingGeometry,
  BoxGeometry, PlaneGeometry, Curve, CatmullRomCurve3, Vector2, Vector3, CanvasTexture, SRGBColorSpace, DoubleSide,
} from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { ruka } from '../../spolecne/kod/ruka.js';
import { CIVKA, MAGNETKA, cary } from './vypocet.js';
import { KRUHY, KOMPASY } from './rozmery.js';

// 1 jednotka modelu = 2,5 cm. Osa cívky je osa x, sever je dozadu (−z).
const M = 40, R = CIVKA.polomer * M, L = CIVKA.delka * M, STUL = -1.4, VINUTI = L - 0.24;


// Vinutí zleva doprava: zespodu dozadu, nahoru a vpředu dolů. Proud tekoucí zleva doprava tedy jde v předních závitech dolů.
class Vinuti extends Curve {
  constructor(n) { super(); this.n = n; this.arcLengthDivisions = n * 60; }
  getPoint(t, cil = new Vector3()) { const f = 2 * Math.PI * this.n * t; return cil.set((t - 0.5) * VINUTI, -R * Math.cos(f), -R * Math.sin(f)); }
}

export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: STUL - 0.01, dosah: 7 }), { scena, kamera, ovladani, pridej } = zaklad;
  const latka = (color, dalsi = {}) => new MeshStandardMaterial({ color, roughness: 0.6, ...dalsi }), Y = new Vector3(0, 1, 0);
  const med = latka(barvy.med, { roughness: 0.34, metalness: 0.25 }), tmava = latka(0x2b3a4b, { roughness: 0.55 }), kov = latka(0xc9ced3, { roughness: 0.3, metalness: 0.8 }), kostra = latka(barvy.kostra, { roughness: 0.85 });
  const cervena = latka(barvy.sever, { roughness: 0.45 }), modra = latka(barvy.jih, { roughness: 0.45 }), pole = new MeshBasicMaterial({ color: barvy.pole, toneMapped: false }), proudMat = new MeshBasicMaterial({ color: barvy.proud, toneMapped: false });
  const skupina = (rodic = scena) => { const g = new Group(); rodic.add(g); return g; };
  const valec = (rodic, r, h, [x, y, z], mat, osa) => { const m = pridej(rodic, new CylinderGeometry(r, r, h, 48), mat); m.position.set(x, y, z); if (osa === 'x') m.rotation.z = Math.PI / 2; if (osa === 'z') m.rotation.x = Math.PI / 2; return m; };
  const kvadr = (rodic, [w, h, d], [x, y, z], mat) => { const m = pridej(rodic, new BoxGeometry(w, h, d), mat); m.position.set(x, y, z); return m; };
  const sipka = (rodic, bod, smer, mat, v = 1) => { const m = new Mesh(new ConeGeometry(0.1 * v, 0.28 * v, 18), mat); m.position.copy(bod); m.quaternion.setFromUnitVectors(Y, smer); rodic.add(m); return m; };
  const cedule = [];
  function deska(w, h, kresli) { // plocha s textem, po načtení písma se překreslí
    const PX = 160, p = document.createElement('canvas'); p.width = w * PX; p.height = h * PX;
    const t = new CanvasTexture(p); t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
    const obnov = () => { const c = p.getContext('2d'); c.clearRect(0, 0, p.width, p.height); c.textAlign = 'center'; c.textBaseline = 'middle'; kresli(c, PX, p.width, p.height); t.needsUpdate = true; };
    obnov(); cedule.push(obnov);
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })); m.obnov = obnov; return m;
  }

  // ---------- kompas: červená půlka střelky je severní pól, úhel 0 = na sever (dozadu), kladný doprava ----------
  const pul = new Shape([[-0.13, 0], [0, 0.5], [0.13, 0]].map(([x, y]) => new Vector2(x, y))), pulGeo = new ExtrudeGeometry(pul, { depth: 0.05, bevelEnabled: false });
  function kompas(rodic, [x, y, z], v = 1) {
    const g = skupina(rodic), strelka = skupina(g); g.position.set(x, y, z); g.scale.setScalar(v);
    valec(g, 0.64, 0.16, [0, 0, 0], tmava); const cif = valec(g, 0.57, 0.02, [0, 0.081, 0], latka(0xffffff, { roughness: 0.9 })); cif.castShadow = false;
    for (let i = 0; i < 12; i++) { const c = kvadr(g, [0.025, 0.01, i % 3 ? 0.06 : 0.11], [0, 0.095, 0], tmava); c.position.set(0.5 * Math.sin((i * Math.PI) / 6), 0.095, 0.5 * Math.cos((i * Math.PI) / 6)); c.rotation.y = (i * Math.PI) / 6; c.castShadow = false; }
    for (const [mat, s] of [[cervena, 0], [modra, Math.PI]]) { const m = pridej(strelka, pulGeo, mat); m.rotation.set(-Math.PI / 2, 0, s); }
    strelka.position.y = 0.17; valec(g, 0.05, 0.14, [0, 0.17, 0], kov);
    const k = { g, uhel: 0, cil: 0, ukaz() { strelka.rotation.y = -k.uhel; } };
    return k;
  }

  // ---------- drát, který prochází deskou ----------
  const drat = skupina(), kompasy = [], drazky = skupina(drat);
  kvadr(drat, [5.6, 0.12, 4.9], [0, -0.06, 0], kostra); valec(drat, 0.075, 5.1, [0, 0.45, 0], med);
  for (const r of KRUHY) {
    const t = new Mesh(new TorusGeometry(r, 0.024, 8, 96), pole); t.rotation.x = Math.PI / 2; t.position.y = 0.03; drazky.add(t);
    for (let i = 0; i < 4; i++) { const f = ((i + 0.5) * Math.PI) / 2 + (r === KRUHY[2] ? Math.PI / 8 : 0); sipka(drazky, new Vector3(r * Math.sin(f), 0.05, r * Math.cos(f)), new Vector3(Math.cos(f), 0, -Math.sin(f)), pole, 0.85); }
  }
  // šipky míří po směru čar pro proud nahoru, pro opačný proud se celá skupina zrcadlí
  for (let i = 0; i < KOMPASY; i++) { const f = (i * 2 * Math.PI) / KOMPASY; kompasy.push(Object.assign(kompas(drat, [KRUHY[2] * Math.sin(f), 0.09, KRUHY[2] * Math.cos(f)], 0.56), { f })); }
  const sipkyDratu = skupina(drat); for (const y of [2.55, -1.1]) sipka(sipkyDratu, new Vector3(0, y, 0), Y, proudMat, 1.7);

  // ---------- cívka na kostře, přívody a baterie ----------
  const civka = skupina(), telo = skupina(civka), vinuti = skupina(telo), sipkyCivky = skupina(telo);
  const trubka = valec(telo, R - 0.09, L, [0, 0, 0], new MeshStandardMaterial({ color: 0xdfe9f3, transparent: true, opacity: 0.22, roughness: 0.2, side: DoubleSide, depthWrite: false }), 'x'); trubka.geometry = new CylinderGeometry(R - 0.09, R - 0.09, L, 64, 1, true); trubka.castShadow = false;
  for (const s of [-1, 1]) {
    const celo = pridej(telo, new RingGeometry(R - 0.1, R + 0.12, 64), latka(barvy.kostra, { side: DoubleSide })); celo.rotation.y = Math.PI / 2; celo.position.x = s * (L / 2);
    const lem = pridej(telo, new TorusGeometry(R + 0.03, 0.09, 10, 64), kostra); lem.rotation.y = Math.PI / 2; lem.position.x = s * (L / 2); lem.scale.z = 0.7;
    kvadr(telo, [0.14, 0.42, 1.3], [s * (L / 2), STUL + 0.16, 0], kostra);
  }
  const BATERIE = [1.28, -1.02, 2.3], ZDROJ = [1.25, -1.02, 2.3]; // kam vedou přívody: k pólům baterie, ke svorkám zdroje
  const SIPKA_X = 1.66;
  let zavitu = 0, privod = null, krivka = null;
  function navin(n, kam) {
    if (n === zavitu && kam === privod) return;
    zavitu = n; privod = kam; krivka = new Vinuti(n); const tl = Math.min(0.062, (VINUTI / n) * 0.42);
    vinuti.children.forEach((m) => m.geometry.dispose()); vinuti.clear(); sipkyCivky.clear(); sipkyCivky.userData.s = 1;
    pridej(vinuti, new TubeGeometry(krivka, n * 48, tl, 10), med);
    krivka.privody = [-1, 1].map((s) => {
      const a = krivka.getPoint(s < 0 ? 0 : 1), [x, y, z] = kam, c = new CatmullRomCurve3([a, new Vector3(s * (a.x * s + 0.12), -1.22, 0.4), new Vector3(s * 2.25, -1.3, 1.2), new Vector3(s * 2.3, y - 0.04, z - 0.35), new Vector3(s * 1.95, y, z), new Vector3(s * x, y, z)], false, 'centripetal');
      pridej(vinuti, new TubeGeometry(c, 60, 0.055, 10), med); return c;
    });
    // šipky dohodnutého směru proudu: na předních závitech a na přívodech, kreslené pro proud zleva doprava
    const krok = Math.max(1, Math.round(n / 10));
    for (let i = 0; i < n; i += krok) { const t = (i + 0.72) / n; sipka(sipkyCivky, krivka.getPoint(t).multiply(new Vector3(1, 1.05, 1.05)), krivka.getTangent(t), proudMat, n > 10 ? 1 : 1.15); }
    krivka.privody.forEach((_, i) => { const p = new Vector3((i ? 1 : -1) * SIPKA_X, kam[1], kam[2]); sipka(sipkyCivky, p, new Vector3(-1, 0, 0), proudMat, 1.6); });
  }
  
  const baterie = skupina(civka); baterie.position.set(0, BATERIE[1], BATERIE[2]);
  valec(baterie, 0.36, 1.5, [0.36, 0, 0], tmava, 'x'); valec(baterie, 0.362, 0.72, [-0.75, 0, 0], latka(0xc98a2b, { metalness: 0.35, roughness: 0.4 }), 'x'); valec(baterie, 0.14, 0.17, [-1.19, 0, 0], kov, 'x'); valec(baterie, 0.24, 0.06, [1.14, 0, 0], kov, 'x');
  for (const [z, st] of [[1, 0], [-1, Math.PI]]) for (const [x, znak] of [[-0.72, '+'], [0.72, '−']]) { const d = deska(0.6, 0.6, (c, PX, w, h) => { c.fillStyle = '#fff'; c.font = `700 ${0.62 * PX}px Lexend, sans-serif`; c.fillText(znak, w / 2, h / 2); }); d.position.set(x, 0.12, z * 0.365); d.rotation.set(-0.33 * z, st, 0, 'YXZ'); d.rotation.x = -0.33; baterie.add(d); }

  // ---------- zdroj, na kterém se nastavuje proud ----------
  const zdroj = skupina(civka), udaj = { text: '' }; zdroj.position.set(0, STUL + 0.42, 2.3); kvadr(zdroj, [2.2, 0.84, 1.15], [0, 0, 0], tmava);
  const displej = deska(2.0, 0.86, (c, PX, w, h) => { c.fillStyle = '#eaf1e2'; c.fillRect(0.1 * PX, 0.1 * PX, w - 0.2 * PX, h - 0.2 * PX); c.fillStyle = barvy.inkoust; c.font = `700 ${0.6 * PX}px Lexend, sans-serif`; c.fillText(udaj.text, w / 2, h / 2 + 0.03 * PX); });
  displej.rotation.x = -Math.PI / 2; displej.position.set(0, 0.424, 0.06); zdroj.add(displej);
  const plusZdroje = valec(zdroj, 0.15, 0.18, [-1.17, -0.04, 0], cervena, 'x'); valec(zdroj, 0.15, 0.18, [1.17, -0.04, 0], latka(0x111a25), 'x');

  // ---------- jádro, kompas u cívky, tyčový magnet ----------
  const jadro = valec(civka, 0.8, 4, [0, 0, 0], latka(0x8b97a3, { roughness: 0.38, metalness: 0.7 }), 'x');
  const uCivky = kompas(civka, [MAGNETKA * M, 0, 0]); valec(uCivky.g, 0.3, -STUL - 0.08, [0, (STUL - 0.08) / 2, 0], kostra);
  let vysec = null;
  const magnet = skupina(); valec(magnet, R, L / 2, [L / 4, 0, 0], cervena, 'x'); valec(magnet, R, L / 2, [-L / 4, 0, 0], modra, 'x'); for (const s of [-1, 1]) kvadr(magnet, [0.14, 0.42, 1.3], [s * 1.2, STUL + 0.2, 0], kostra);

  // ---------- indukční čáry ve třech rovinách kolem osy, severní pól vpravo ----------
  const silocary = skupina(), naCare = new Vector3(); // naCare: bod na horní čáře, u kterého je popisek
  for (const { cela, body } of cary(3, { x: 0.112, r: 0.068 })) {
    const c = new CatmullRomCurve3(body.filter((_, i) => i % 5 === 0 || i === body.length - 1).slice(0, cela ? -1 : undefined).map(([x, r]) => new Vector3(x * M, r * M, 0)), cela), geo = new TubeGeometry(c, 160, 0.022, 6, cela);
    if (cela) for (let i = 0; i < 100; i++) { const b = c.getPointAt(i / 100); if (b.x > 0.45 && b.y > R + 0.2 && Math.abs(b.x - 0.7) < Math.abs(naCare.x - 0.7)) naCare.copy(b); }
    for (let i = 0; i < 6; i++) { const g = skupina(silocary); g.rotation.x = (i * Math.PI) / 3; g.add(new Mesh(geo, pole)); for (const t of cela ? [0.02, 0.5] : [0.16, 0.84]) sipka(g, c.getPointAt(t), c.getTangentAt(t), pole, 0.8); }
  }

  // ---------- pravá ruka: u cívky a u drátu, vytvoří se, až je potřeba ----------
  const ruce = {};
  function dejRuku(kde) {
    if (ruce[kde]) return ruce[kde];
    const vnejsi = skupina(kde === 'civka' ? civka : drat), g = ruka(kde === 'civka' ? R + 0.1 : 0.4); vnejsi.add(g);
    if (kde === 'drat') { vnejsi.position.y = 1.2; vnejsi.scale.setScalar(0.64); }
    return (ruce[kde] = { vnejsi, g });
  }

  // ---------- pohledy ----------
  const POHLED = { // směr pohledu, střed, půlka šířky a výšky toho, co se musí vejít
    vodic: { smer: [0, 0.62, 1], stred: [0, 0.45, 0], w: 3.5, h: 2.85 }, civka: { smer: [0.02, 0.34, 1], stred: [0, -0.15, 0], w: 4.4, h: 2.85 },
    ruka: { smer: [0.04, 0.46, 1], stred: [0, -0.17, 0.3], w: 3.0, h: 2.3 }, sila: { smer: [0, 0.95, 1], stred: [1.0, -0.4, 0.55], w: 3.5, h: 2.6 },
  };
  let rezim = 'vodic', pohled = POHLED.vodic; const smer = new Vector3(), v = new Vector3();
  const vychozi = () => { const tan = Math.tan((kamera.fov * Math.PI) / 360); smer.set(...pohled.smer).normalize(); zaklad.pohled(smer, new Vector3(...pohled.stred), Math.max(pohled.h / tan, pohled.w / (tan * kamera.aspect)) + 0.8); };

  // stav, ke kterému se model plynule přesouvá: k = 0 plus baterie vlevo (proud zleva doprava), k = 1 obráceně
  const pohyb = { k: 0, kCil: 0 };
  let ted = { proud: 0, ruka: false };
  const plynule = (k) => k * k * (3 - 2 * k);
  function usporadej() {
    const k = plynule(pohyb.k), stoji = pohyb.k === pohyb.kCil, s = pohyb.k > 0.5 ? -1 : 1;
    baterie.rotation.y = Math.PI * k;
    sipkyCivky.visible = sipkyDratu.visible = drazky.visible = false;
    if (rezim === 'vodic') { sipkyDratu.visible = drazky.visible = !!ted.proud && stoji; sipkyDratu.children.forEach((m) => m.quaternion.setFromUnitVectors(Y, v.set(0, s, 0))); drazky.scale.x = s; }
    else { sipkyCivky.visible = !!ted.proud && !ted.magnet && stoji; if (sipkyCivky.userData.s !== s) { sipkyCivky.children.forEach((m) => m.rotateX(Math.PI)); sipkyCivky.userData.s = s; } }
    silocary.visible = rezim === 'civka' && (ted.magnet || (!!ted.proud && stoji)); silocary.scale.x = ted.magnet ? 1 : s;
    for (const [kde, r] of Object.entries(ruce)) {
      const tady = (kde === 'drat') === (rezim === 'vodic'); r.vnejsi.visible = tady && ted.ruka; if (!r.vnejsi.visible) continue;
      const dal = -3.4 * Math.sin(Math.PI * k);
      if (kde === 'civka') { r.vnejsi.rotation.z = Math.PI * k; r.vnejsi.position.z = dal; r.g.rotation.x = 0.3 + 0.5 * k; } else { r.vnejsi.rotation.z = Math.PI / 2 - Math.PI * k; r.vnejsi.position.z = dal; r.g.rotation.x = -0.2 + 1.1 * k; }
    }
  }

  const kotvy = {
    drat: () => v.set(0, -1.75, 0), deska: () => v.set(2.2, 0, 2.3), kompas: () => v.set(KRUHY[2] * Math.sin(Math.PI / 4), 0.15, KRUHY[2] * Math.cos(Math.PI / 4)), cara: () => v.set(KRUHY[2] * Math.sin(-1.18), 0.05, KRUHY[2] * Math.cos(-1.18)), proudDratu: () => v.set(0, 2.55, 0),
    polP: () => v.set(L / 2 + 0.42, 0, 0), polL: () => v.set(-L / 2 - 0.42, 0, 0), zavity: () => v.set(-0.9, 0.75, 0.68), baterie: () => v.set(0, BATERIE[1] - 0.36, BATERIE[2]), proud: () => v.set(SIPKA_X, BATERIE[1], BATERIE[2]), silocara: () => v.copy(naCare),
    uCivky: () => v.set(MAGNETKA * M, 0, 0.62), sever: () => v.set(MAGNETKA * M, 0.1, -0.55), jadro: () => v.set(-1.9, 0.5, 0.5), zdroj: () => v.set(-0.7, STUL + 0.84, 2.8),
  };

  return {
    ovladani, vychozi, velikost(w, h) { zaklad.velikost(w, h); vychozi(); },
    rezim(novy) {
      rezim = novy; pohled = POHLED[novy]; const u = novy !== 'vodic';
      drat.visible = !u; civka.visible = u; zdroj.visible = uCivky.g.visible = novy === 'sila';
      pohyb.k = pohyb.kCil; usporadej();
    },
    // proud: −1, 0, 1 nebo ampéry; uhly kompasů se dojíždějí v `krok`
    ukaz({ proud, zavity, ruka: sRukou, magnet: tycovy, sJadrem, uhel, text }, hned) {
      if (rezim !== 'vodic') navin(zavity, rezim === 'sila' ? ZDROJ : BATERIE);
      if (sRukou) dejRuku(rezim === 'vodic' ? 'drat' : 'civka');
      // bez proudu je baterie odpojená
      ted = { proud, ruka: !!sRukou, magnet: !!tycovy && rezim === 'civka' }; magnet.visible = ted.magnet; telo.visible = !ted.magnet; baterie.visible = !ted.magnet && !!proud && (rezim === 'civka' || rezim === 'ruka'); jadro.visible = rezim === 'sila' && sJadrem;
      if (proud) pohyb.kCil = proud < 0 ? 1 : 0;
      for (const k of kompasy) k.cil = proud ? Math.atan2(Math.sign(proud) * Math.cos(k.f), Math.sign(proud) * Math.sin(k.f)) : 0;
      uCivky.cil = ((uhel || 0) * Math.PI) / 180;
      if (udaj.text !== text && text) { udaj.text = text; displej.obnov(); }
      if (hned) { pohyb.k = pohyb.kCil; for (const k of [...kompasy, uCivky]) { k.uhel = k.cil; k.ukaz(); } }
      usporadej();
    },
    // posune pohyb o dt sekund, vrátí, jestli ještě něco dojíždí
    krok(dt) {
      let jede = false;
      if (pohyb.k !== pohyb.kCil) { const d = pohyb.kCil - pohyb.k, o = dt / 1.2; pohyb.k = Math.abs(d) <= o ? pohyb.kCil : pohyb.k + Math.sign(d) * o; jede = true; }
      for (const k of rezim === 'vodic' ? kompasy : [uCivky]) { let d = k.cil - k.uhel; d -= 2 * Math.PI * Math.round(d / (2 * Math.PI)); if (Math.abs(d) < 0.004) k.uhel = k.cil; else { k.uhel += d * (1 - Math.exp(-6 * dt)); jede = true; } k.ukaz(); }
      if (rezim === 'sila') { // výseč mezi severem a střelkou
        vysec?.geometry.dispose(); vysec?.removeFromParent(); vysec = null; const u = uCivky.uhel;
        if (u > 0.03) { vysec = new Mesh(new RingGeometry(0.2, 0.44, 40, 1, Math.PI / 2 - u, u), new MeshBasicMaterial({ color: barvy.pole, transparent: true, opacity: 0.4, toneMapped: false, depthWrite: false })); vysec.rotation.x = -Math.PI / 2; vysec.position.y = 0.105; uCivky.g.add(vysec); }
      }
      usporadej(); return jede;
    },
    stoji: () => pohyb.k === pohyb.kCil,
    prekresli() { cedule.forEach((o) => o()); },
    // pro nezávislou kontrolu v testu: závity, šipky proudu, póly baterie, prsty a palec ruky, střelky
    kontrola() {
      scena.updateMatrixWorld(true); const sv = (o, p) => o.localToWorld(new Vector3(...p)).toArray(), sm = (m) => new Vector3(0, 1, 0).transformDirection(m.matrixWorld).toArray(), r = ruce[rezim === 'vodic' ? 'drat' : 'civka'];
      return {
        rezim, zavitu, vinuti: krivka && Array.from({ length: 400 }, (_, i) => krivka.getPoint(i / 399).toArray()), privody: krivka?.privody.map((c) => [c.getPoint(0).toArray(), c.getPoint(1).toArray()]), plus: rezim === 'sila' ? sv(plusZdroje, [0, 0, 0]) : sv(baterie, [-1.27, 0, 0]), minus: sv(baterie, [1.17, 0, 0]),
        sipky: (rezim === 'vodic' ? sipkyDratu : sipkyCivky).children.map((m) => ({ bod: m.getWorldPosition(new Vector3()).toArray(), smer: sm(m), videt: m.parent.visible })), cary: (rezim === 'vodic' ? drazky : silocary).visible, smeryCar: (rezim === 'vodic' ? [...drazky.children] : silocary.children.flatMap((g) => g.children)).filter((m) => m.geometry.type === 'ConeGeometry').map((m) => ({ bod: m.getWorldPosition(new Vector3()).toArray(), smer: sm(m) })),
        ruka: r?.vnejsi.visible ? { prsty: r.g.userData.kostra.prsty.map((p) => p.body.map((b) => sv(r.g, b))), palec: r.g.userData.kostra.palec.map((b) => sv(r.g, b)) } : null,
        strelky: (rezim === 'vodic' ? kompasy : [uCivky]).map((k) => ({ bod: k.g.getWorldPosition(new Vector3()).toArray(), uhel: k.uhel })), displej: udaj.text, jadro: jadro.visible !== false, magnet: magnet.visible !== false, baterie: baterie.visible !== false, // three.js kreslí všechno, co není přesně false
      };
    },
    bod: (jmeno) => zaklad.naPlatne(kotvy[jmeno]()),
    natoceni: () => zaklad.natoceni(smer),
    kresli: zaklad.kresli,
  };
}
