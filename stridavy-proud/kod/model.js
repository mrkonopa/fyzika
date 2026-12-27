import {
  Group, Mesh, MeshStandardMaterial, MeshBasicMaterial, Shape, ShapeGeometry, TubeGeometry, CylinderGeometry, ConeGeometry,
  BoxGeometry, SphereGeometry, PlaneGeometry, CatmullRomCurve3, Vector3, Vector2, CanvasTexture, SRGBColorSpace, DoubleSide,
} from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { ampermetr, PRISTROJ, SVORKA } from '../../spolecne/kod/ampermetr.js';

// Osa otáčení je x. Pole magnetu míří dolů (severní pól nahoře, jižní dole), horní strana cívky se otáčí k divákovi.
const STUL = -2.35, DRAT = 0.055, CIVKA = { a: 0.85, b: 1.3, zavitu: 4 }, STATOR = { a: 0.62, b: 0.82, zavitu: 6, od: 1.18, do: 1.92 };
const KROUZEK = { r: 0.36, x: [1.98, 2.38] }, M = 0.66, POSUN = [5.0, STUL - PRISTROJ.dole * M, 1.1]; // měřítko a poloha ampérmetru

// Bod na obvodu zaobleného obdélníku ±a × ±b (u = 0 až 1 dokola), začíná v rohu (a, −b) a jde ke straně +b
function obvod(u, a, b, r = 0.16) {
  const oblouk = (Math.PI * r) / 2, A = 2 * (a - r), B = 2 * (b - r); let s = (((u % 1) + 1) % 1) * (2 * A + 2 * B + 4 * oblouk);
  for (const [delka, x, y, dx, dy] of [[B, a, -b + r, 0, 1], [A, a - r, b, -1, 0], [B, -a, b - r, 0, -1], [A, -a + r, -b, 1, 0]]) {
    if (s <= delka) return [x + dx * s, y + dy * s];
    s -= delka;
    if (s <= oblouk) { const f = s / r, kx = x + dx * delka - dy * r, ky = y + dy * delka + dx * r; return [kx + r * (dy * Math.cos(f) + dx * Math.sin(f)), ky + r * (-dx * Math.cos(f) + dy * Math.sin(f))]; }
    s -= oblouk;
  }
  return [a, -b + r];
}
const cast = (a, b, r = 0.16) => (2 * (b - r)) / (4 * (a + b - 2 * r) + 2 * Math.PI * r); // jaký díl obvodu je strana b

export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: STUL - 0.01, dosah: 8 }), { scena, kamera, ovladani, pridej } = zaklad;
  const latka = (color, dalsi = {}) => new MeshStandardMaterial({ color, roughness: 0.6, ...dalsi });
  const kov = latka(0xc9ced3, { roughness: 0.3, metalness: 0.8 }), med = latka(barvy.civka, { roughness: 0.32, metalness: 0.25 }), mosaz = latka(0xd9a93a, { roughness: 0.28, metalness: 0.55 });
  const zelezo = latka(barvy.zelezo, { roughness: 0.5, metalness: 0.2 }), kostra = latka(barvy.kostra, { roughness: 0.85 }), uhlik = latka(0x3a4250, { roughness: 0.8 });
  const kvadr = (rodic, [w, h, d], [x, y, z], mat) => { const m = pridej(rodic, new BoxGeometry(w, h, d), mat); m.position.set(x, y, z); return m; };
  const valec = (rodic, r, delka, x, mat, ...uhly) => { const m = pridej(rodic, new CylinderGeometry(r, r, delka, 48, 1, false, ...uhly), mat); m.rotation.z = Math.PI / 2; m.position.x = x; return m; };
  const drat = (rodic, body, dilku = 60, mat = med) => { const k = new CatmullRomCurve3(body.map((b) => (b.isVector3 ? b : new Vector3(...b))), false, 'centripetal'); pridej(rodic, new TubeGeometry(k, dilku, DRAT, 10), mat); return k; };
  const pismena = [];
  function napis(znak, natoc = 0) { // písmeno jako obrázek na povrch
    const p = document.createElement('canvas'); p.width = p.height = 128;
    const t = new CanvasTexture(p); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; t.center.set(0.5, 0.5); t.rotation = natoc;
    const pis = () => { const c = p.getContext('2d'); c.clearRect(0, 0, 128, 128); c.fillStyle = '#fff'; c.font = '700 104px Lexend, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(znak, 64, 70); t.needsUpdate = true; };
    pis(); pismena.push(pis);
    return new MeshBasicMaterial({ map: t, transparent: true, toneMapped: false });
  }
  const sever = latka(barvy.sever, { roughness: 0.45 }), jih = latka(barvy.jih, { roughness: 0.45 });

  // ---------- společné: hřídel s klikou, ložiska, ampérmetr ----------
  const hridel = new Group(); scena.add(hridel);
  valec(hridel, 0.075, 1.15, -1.98, kov); valec(hridel, 0.075, 1.6, 2.2, kov);
  kvadr(hridel, [0.09, 0.72, 0.16], [-2.55, 0.28, 0], kov); valec(hridel, 0.1, 0.5, -2.82, latka(barvy.pristroj)).position.y = 0.56;
  for (const x of [-1.95, 2.86]) kvadr(scena, [0.16, 0.18 - STUL, 0.5], [x, (0.18 + STUL) / 2, 0], kostra);
  const pristroj = new Group(); pristroj.scale.setScalar(M); pristroj.position.set(...POSUN); scena.add(pristroj);
  const mericak = ampermetr(pristroj, pridej, barvy);
  const naScene = (x, y, z) => [x * M + POSUN[0], y * M + POSUN[1], z * M + POSUN[2]];
  const SV = [-1, 1].map((s) => naScene(s * SVORKA.x, SVORKA.y, PRISTROJ.celo + 0.15));

  // ---------- otáčí se cívka, magnet stojí ----------
  const sCivkou = new Group(); scena.add(sCivkou);
  for (const [s, mat, znak] of [[1, sever, 'N'], [-1, jih, 'S']]) { kvadr(sCivkou, [2.8, 0.95, 1.85], [0, s * 1.875, -0.175], mat); const q = new Mesh(new PlaneGeometry(0.62, 0.62), napis(znak)); q.position.set(0, s * 1.875, 0.756); sCivkou.add(q); }
  kvadr(sCivkou, [2.8, -2 * STUL, 0.24], [0, 0, -1.22], zelezo);
  const rotor = new Group(); sCivkou.add(rotor); // v klidu leží vodorovně, označená strana je vzadu
  for (const x of [-1, 1]) kvadr(rotor, [0.1, 0.5, 1.2], [x * 1.41, 0, 0], kostra);
  const { a, b, zavitu } = CIVKA, konec = zavitu - 0.5 + cast(a, b), vinuti = Array.from({ length: zavitu * 60 + 1 }, (_, i) => { const u = (i / (zavitu * 60)) * konec, [p, q] = obvod(u, a, b); return new Vector3(-q, (u / konec - 0.5) * 0.36, -p); });
  drat(rotor, vinuti, 700);
  const znacka = pridej(rotor, new BoxGeometry(0.62, 0.56, 0.2), latka(barvy.znacka, { roughness: 0.5 })); znacka.position.z = -a;
  valec(rotor, 0.24, 1.0, 2.1, latka(0x59636e));
  const A = vinuti[0], B = vinuti[vinuti.length - 1];
  for (const q of [A, B]) pridej(rotor, new SphereGeometry(DRAT, 12, 10), med).position.copy(q); // spoj s přívodem
  const sKrouzky = new Group(), sKomutatorem = new Group(); rotor.add(sKrouzky, sKomutatorem);
  KROUZEK.x.forEach((x) => valec(sKrouzky, KROUZEK.r, 0.2, x, mosaz));
  drat(sKrouzky, [A, [1.52, A.y, -0.62], [1.62, -0.05, -0.33], [1.9, 0, -0.3]]); drat(sKrouzky, [B, [1.52, B.y, 0.62], [1.6, 0.05, 0.36], [1.72, 0, 0.2]]);
  // dvě poloviny komutátoru, každá na straně své strany cívky
  const lamely = [Math.PI, 0].map((st) => valec(sKomutatorem, KROUZEK.r, 0.74, 2.18, st ? mosaz : latka(0xb07c26, { roughness: 0.3, metalness: 0.55 }), st + 0.12 - Math.PI / 2, Math.PI - 0.24));
  drat(sKomutatorem, [A, [1.52, A.y, -0.62], [1.64, -0.05, -0.36], [1.84, 0, -0.33]]); drat(sKomutatorem, [B, [1.52, B.y, 0.62], [1.64, 0.05, 0.36], [1.84, 0, 0.33]]);
  // kartáčky: horní na prvním kroužku, dolní na druhém
  KROUZEK.x.forEach((x, i) => { const s = i ? -1 : 1; kvadr(sCivkou, [0.18, 0.3, 0.26], [x, s * (KROUZEK.r + 0.15), 0], uhlik); kvadr(sCivkou, [0.24, 0.12, 0.32], [x, s * (KROUZEK.r + 0.34), 0], kov); });
  const [x1, x2] = KROUZEK.x, yk = KROUZEK.r + 0.4;
  const vodice = { civka: [
    drat(sCivkou, [[x1, yk, 0], [x1 + 0.05, yk + 0.35, 0.1], [2.75, 0.75, 0.55], [2.98, -0.3, 0.55], [3.1, -0.85, 0.35], SV[0]], 90),
    drat(sCivkou, [[x2, -yk, 0], [x2 + 0.08, -yk - 0.5, 0.2], [3.3, -1.72, 0.45], [4.9, -1.78, 0.4], [6.1, -1.55, 0.35], SV[1]], 90),
  ] };

  // čáry pole mezi póly
  const pole = new Group(); sCivkou.add(pole);
  const poleMat = new MeshBasicMaterial({ color: barvy.pole, toneMapped: false }), DL = 2.8;
  for (const x of [-1.05, -0.35, 0.35, 1.05]) for (const z of [-0.6, 0, 0.6]) {
    const c = new Mesh(new CylinderGeometry(0.017, 0.017, DL, 8), poleMat); c.position.set(x, 0, z); pole.add(c);
    const k = new Mesh(new ConeGeometry(0.075, 0.22, 14), poleMat); k.position.set(x, 1.12, z); k.rotation.x = Math.PI; pole.add(k);
  }

  // ---------- otáčí se magnet, cívky stojí ----------
  const sMagnetem = new Group(); scena.add(sMagnetem);
  const S = STATOR, stredy = [];
  for (const s of [1, -1]) { kvadr(sMagnetem, [1.34, 1.05, 0.94], [0, s * 1.525, 0], zelezo); kvadr(sMagnetem, [1.34, 0.3, 2.0], [0, s * 2.2, -0.53], zelezo); }
  kvadr(sMagnetem, [1.34, -2 * STUL, 0.24], [0, 0, -1.42], zelezo);
  // obě cívky za sebou jedním drátem zdola nahoru: spodní začíná vpravo vpředu, propojení je vlevo vzadu
  const u0 = cast(S.a, S.b), civka = (od, posun) => Array.from({ length: 401 }, (_, i) => { const u = (i / 400) * (S.zavitu + 0.5), [p, q] = obvod(u0 + posun + u, S.a, S.b); return new Vector3(q, od + (i / 400) * (S.do - S.od), p); });
  const dolni = civka(-S.do, 0), horni = civka(S.od, 0.5), D = dolni[400], H = horni[0];
  const statory = [...dolni, new Vector3(-1.2, -0.95, -0.95), new Vector3(-1.25, 0, -1.05), new Vector3(-1.2, 0.95, -0.95), ...horni];
  drat(sMagnetem, dolni, 900); drat(sMagnetem, horni, 900); drat(sMagnetem, [D, [-1.2, -0.95, -0.95], [-1.25, 0, -1.05], [-1.2, 0.95, -0.95], H]);
  vodice.magnet = [
    drat(sMagnetem, [horni[400], [1.5, 1.95, 0.7], [2.5, 1.5, 0.6], [2.98, -0.3, 0.55], [3.1, -0.85, 0.35], SV[0]], 90),
    drat(sMagnetem, [dolni[0], [1.5, -1.95, 0.75], [3.3, -1.75, 0.5], [4.9, -1.78, 0.4], [6.1, -1.55, 0.35], SV[1]], 90),
  ];
  const magnet = new Group(); sMagnetem.add(magnet); // v klidu je severní pól nahoře
  for (const [st, mat, znak] of [[0, sever, 'N'], [Math.PI, jih, 'S']]) {
    valec(magnet, 0.86, 1.9, 0, mat, st, Math.PI);
    // písmeno na každé čtvrtině obvodu, aby bylo pól poznat z každé strany
    for (const k of [0.27, 0.73]) { const q = new Mesh(new CylinderGeometry(0.868, 0.868, 0.6, 16, 1, true, st + k * Math.PI - 0.35, 0.7), napis(znak, Math.PI / 2)); q.rotation.z = Math.PI / 2; magnet.add(q); }
  }
  valec(magnet, 0.075, 1.2, 1.5, kov); valec(magnet, 0.075, 0.6, -1.2, kov);

  // ---------- šipky dohodnutého směru proudu na obou vodičích ----------
  const tvar = new Shape([[-0.36, -0.07], [0.06, -0.07], [0.06, -0.2], [0.38, 0], [0.06, 0.2], [0.06, 0.07], [-0.36, 0.07]].map(([x, y]) => new Vector2(x, y)));
  const proudMat = new MeshBasicMaterial({ color: barvy.proud, toneMapped: false, side: DoubleSide });
  const sipky = [0, 1].map(() => { const m = new Mesh(new ShapeGeometry(tvar), proudMat); m.visible = false; scena.add(m); return m; });
  const KDE = [0.6, 0.55]; // v jaké části vodiče šipka leží

  let rezim = 'krouzky', smer = 1;
  const SMER = new Vector3(0.24, 0.3, 1).normalize(), STRED = new Vector3(1.86, -0.08, 0), v = new Vector3();
  const vychozi = () => {
    const tan = Math.tan((kamera.fov * Math.PI) / 360);
    zaklad.pohled(SMER, STRED, Math.max(2.95 / tan, 5.25 / (tan * kamera.aspect)) + 0.9);
  };
  const strana = (z) => v.set(0.9, 0, z).applyEuler(rotor.rotation);
  const kotvy = {
    magnet: () => v.set(-1.15, 1.9, 0.75), magnetRotor: () => v.set(-0.6, 0.55, 0.66), civka: () => strana(a), znacka: () => v.set(-0.2, 0, -a).applyEuler(rotor.rotation),
    pole: () => v.set(-1.05, -1.1, 0.6), krouzky: () => v.set(x1 + 0.05, 0.05, KROUZEK.r), kartacky: () => v.set(x1, KROUZEK.r + 0.2, 0.13), klika: () => v.set(-2.55, 0.45, 0.1).applyEuler(rotor.rotation),
    pristroj: () => v.set(...naScene(PRISTROJ.sirka / 2 - 0.3, PRISTROJ.dole + PRISTROJ.vyska - 0.1, PRISTROJ.celo)), stator: () => v.set(-0.8, 1.55, 0.5), proud: () => v.copy(sipky[1].position),
  };

  return {
    ovladani, vychozi, velikost(w, h) { zaklad.velikost(w, h); vychozi(); },
    // krouzky = cívka se sběracími kroužky, komutator = cívka s komutátorem, magnet = otáčí se magnet
    rezim(novy) { rezim = novy; sMagnetem.visible = novy === 'magnet'; sCivkou.visible = !sMagnetem.visible; sKrouzky.visible = novy === 'krouzky'; sKomutatorem.visible = novy === 'komutator'; },
    ukaz({ uhel, dilky, cary, znacka: seZnackou, ukazSipky }) {
      znacka.visible = seZnackou;
      hridel.rotation.x = rotor.rotation.x = magnet.rotation.x = uhel;
      mericak.ukaz(dilky); pole.visible = cary; smer = Math.sign(dilky);
      const vel = Math.min(1, Math.abs(dilky) / 3);
      sipky.forEach((m, i) => {
        const k = vodice[rezim === 'magnet' ? 'magnet' : 'civka'][i], t = k.getTangentAt(KDE[i]);
        m.visible = ukazSipky && vel > 0.05; k.getPointAt(KDE[i], m.position); m.position.z += 0.12;
        // horním vodičem teče kladný proud k přístroji, dolním zpátky do cívky
        m.rotation.z = Math.atan2(t.y, t.x) + (smer * (i ? -1 : 1) > 0 ? 0 : Math.PI); m.scale.setScalar(Math.max(vel, 0.05));
      });
    },
    prekresli() { mericak.prekresli(); pismena.forEach((f) => f()); },
    // pro nezávislou kontrolu v testu: dráha drátu od konce spojeného s horním vodičem, póly, kartáčky, šipky a ručička
    kontrola() {
      scena.updateMatrixWorld(true);
      const svet = (rodic, q) => rodic.localToWorld(q.clone()).toArray(), stred = (m) => { m.geometry.computeBoundingBox(); return m.localToWorld(m.geometry.boundingBox.getCenter(new Vector3())).toArray(); };
      return {
        rezim, vinuti: (rezim === 'magnet' ? statory.slice().reverse() : vinuti).map((q) => svet(rezim === 'magnet' ? sMagnetem : rotor, q)),
        lamely: lamely.map(stred), sever: rezim === 'magnet' ? svet(magnet, new Vector3(0, 1, 0)) : [0, 1, 0],
        sipky: sipky.map((m, i) => { const k = vodice[rezim === 'magnet' ? 'magnet' : 'civka'][i], t = k.getTangentAt(KDE[i]); return { videt: m.visible, odZdroje: Math.sign(Math.cos(m.rotation.z) * t.x + Math.sin(m.rotation.z) * t.y) }; }),
        konce: vodice[rezim === 'magnet' ? 'magnet' : 'civka'].map((k) => k.getPointAt(1).x), rucka: mericak.uhel(), znacka: svet(rotor, znacka.position),
      };
    },
    bod: (jmeno) => zaklad.naPlatne(kotvy[jmeno]()),
    natoceni: () => zaklad.natoceni(SMER),
    kresli: zaklad.kresli,
  };
}
