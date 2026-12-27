import {
  Group, Mesh, MeshStandardMaterial, MeshBasicMaterial, Shape, Path, ExtrudeGeometry, ShapeGeometry, TubeGeometry, CylinderGeometry, ConeGeometry,
  BoxGeometry, PlaneGeometry, Curve, CatmullRomCurve3, Vector3, Vector2, Raycaster, CanvasTexture, SRGBColorSpace, DoubleSide,
} from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { CIVKA, MAGNET, DORAZ } from './vypocet.js';

export const ZAVITU_NA_DRAT = 25; // jeden závit v modelu = 25 skutečných
export const UHEL_DILKU = 6; // stupňů na dílek stupnice

const STUL = -1.4, DRAT = 0.052, R = CIVKA.polomer, L = CIVKA.delka, STRANA = 0.62;
const PRISTROJ = { sirka: 5.4, vyska: 5.1, celo: -2.1 }, OKNO_V = 2.35;
const RUCKA = { y: 1.42, delka: 1.62, oblouk: 1.5 }, SVORKA = { x: 2.32, y: 0.75 };

// Vinutí je pravotočivé: zleva doprava se otáčí od osy y k ose z. Oba konce jsou vzadu.
class Vinuti extends Curve {
  constructor(n) { super(); this.n = n; this.arcLengthDivisions = n * 60; }
  getPoint(t, cil = new Vector3()) {
    const f = -Math.PI / 2 + 2 * Math.PI * this.n * t;
    return cil.set((t - 0.5) * (L - 0.16), R * Math.cos(f), R * Math.sin(f));
  }
}

// Čáry pole tenkého magnetu s póly na koncích, polovina od severního pólu k rovině uprostřed
function cara(uhel, mez = 2.5) {
  const d = MAGNET.delka / 2, body = [[d + 0.05 * Math.cos(uhel), 0.05 * Math.sin(uhel)]];
  for (let i = 0; i < 4000; i++) {
    const [x, y] = body[body.length - 1], a = Math.hypot(x - d, y) ** 3, b = Math.hypot(x + d, y) ** 3;
    const bx = (x - d) / a - (x + d) / b, by = y / a - y / b, v = Math.hypot(bx, by);
    const dalsi = [x + (0.02 * bx) / v, y + (0.02 * by) / v];
    if (dalsi[0] <= 0) return { body, cela: true };
    if (dalsi[1] > mez || dalsi[0] > d + mez) return { body, cela: false };
    body.push(dalsi);
  }
  return { body, cela: false };
}

export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: STUL - 0.01, dosah: 7 }), { scena, kamera, ovladani, pridej } = zaklad;
  const latka = (color, dalsi = {}) => new MeshStandardMaterial({ color, roughness: 0.6, ...dalsi });
  const kov = latka(0xc9ced3, { roughness: 0.3, metalness: 0.8 }), med = latka(barvy.civka, { roughness: 0.32, metalness: 0.25 });

  // ---------- cívka na průhledné trubce ----------
  const trubka = pridej(scena, new CylinderGeometry(R - DRAT - 0.02, R - DRAT - 0.02, L + 0.2, 64, 1, true), new MeshStandardMaterial({ color: 0xdfe9f3, transparent: true, opacity: 0.22, roughness: 0.2, side: DoubleSide, depthWrite: false }));
  trubka.rotation.z = Math.PI / 2; trubka.castShadow = false;
  const celo = new Shape([[-1.05, STUL], [1.05, STUL], [1.05, 1.05], [-1.05, 1.05]].map(([x, y]) => new Vector2(x, y)));
  celo.holes.push(new Path().absarc(0, 0, R - DRAT - 0.03, 0, 2 * Math.PI));
  const celoGeo = new ExtrudeGeometry(celo, { depth: 0.1, bevelEnabled: false, curveSegments: 48 });
  for (const s of [-1, 1]) { const m = pridej(scena, celoGeo, latka(barvy.kostra, { roughness: 0.85 })); m.rotation.y = Math.PI / 2; m.position.x = s * (L / 2 + 0.05) - 0.05; }
  const vinuti = new Group(); scena.add(vinuti);
  let zavitu = 0;
  function navin(n) {
    n = Math.max(1, Math.round(n / ZAVITU_NA_DRAT));
    if (n === zavitu) return;
    zavitu = n;
    vinuti.children.forEach((m) => m.geometry.dispose()); vinuti.clear();
    const v = new Vinuti(n);
    pridej(vinuti, new TubeGeometry(v, n * 64, DRAT, 10), med);
    for (const s of [-1, 1]) {
      const a = v.getPoint(s < 0 ? 0 : 1);
      const cesta = new CatmullRomCurve3([a, new Vector3(a.x, 0.05, -1.3), new Vector3(s * 1.7, 0.35, -1.6), new Vector3(s * SVORKA.x, SVORKA.y - 0.1, -1.7), new Vector3(s * SVORKA.x, SVORKA.y, PRISTROJ.celo + 0.2)], false, 'centripetal');
      pridej(vinuti, new TubeGeometry(cesta, 40, DRAT, 10), med);
    }
  }

  // ---------- ampérmetr s nulou uprostřed ----------
  const { sirka: S, vyska: V, celo: Z } = PRISTROJ;
  const skrin = pridej(scena, new BoxGeometry(S, V, 0.9), latka(barvy.pristroj, { roughness: 0.55 }));
  skrin.position.set(0, STUL + V / 2, Z - 0.45);
  const PX = 220, SW = S - 0.4, SH = OKNO_V, obraz = document.createElement('canvas');
  obraz.width = SW * PX; obraz.height = SH * PX;
  const stupnice = new CanvasTexture(obraz); stupnice.colorSpace = SRGBColorSpace; stupnice.anisotropy = 8;
  const okno = new Mesh(new PlaneGeometry(SW, SH), new MeshBasicMaterial({ map: stupnice, toneMapped: false }));
  const OKNO_Y = STUL + V - 0.18 - SH / 2; okno.position.set(0, OKNO_Y, Z + 0.006); scena.add(okno);
  function kresliStupnici() {
    const c = obraz.getContext('2d'), kx = obraz.width / 2, ky = (OKNO_Y + SH / 2 - RUCKA.y) * PX, r = RUCKA.oblouk * PX;
    c.fillStyle = '#fff'; c.fillRect(0, 0, obraz.width, obraz.height);
    c.strokeStyle = c.fillStyle = barvy.inkoust; c.lineCap = 'butt'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.lineWidth = 0.03 * PX; c.beginPath(); c.arc(kx, ky, r, (-90 - DORAZ * UHEL_DILKU) * Math.PI / 180, (-90 + DORAZ * UHEL_DILKU) * Math.PI / 180); c.stroke();
    for (let i = -DORAZ; i <= DORAZ; i++) {
      const f = (i * UHEL_DILKU * Math.PI) / 180, velky = i % 5 === 0, a = r - (velky ? 0.2 : 0.11) * PX;
      c.lineWidth = (velky ? 0.035 : 0.02) * PX;
      c.beginPath(); c.moveTo(kx + a * Math.sin(f), ky - a * Math.cos(f)); c.lineTo(kx + r * Math.sin(f), ky - r * Math.cos(f)); c.stroke();
      if (velky) { c.font = `600 ${0.36 * PX}px Lexend, sans-serif`; c.fillText(Math.abs(i), kx + (r + 0.27 * PX) * Math.sin(f), ky - (r + 0.27 * PX) * Math.cos(f)); }
    }
    c.font = `700 ${0.42 * PX}px Lexend, sans-serif`; c.fillText('A', obraz.width - 0.45 * PX, obraz.height - 0.42 * PX);
    c.lineWidth = 0.03 * PX; c.beginPath(); c.arc(obraz.width - 0.45 * PX, obraz.height - 0.44 * PX, 0.32 * PX, 0, 7); c.stroke();
    stupnice.needsUpdate = true;
  }
  kresliStupnici();
  const rucka = new Group(); rucka.position.set(0, RUCKA.y, Z + 0.07); scena.add(rucka);
  const jehla = new Mesh(new BoxGeometry(0.06, RUCKA.delka, 0.02), new MeshBasicMaterial({ color: barvy.rucka, toneMapped: false })); jehla.position.y = RUCKA.delka / 2; rucka.add(jehla);
  const cep = pridej(rucka, new CylinderGeometry(0.13, 0.13, 0.08, 32), latka(barvy.pristroj)); cep.rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) { const m = pridej(scena, new CylinderGeometry(0.14, 0.14, 0.3, 24), kov); m.rotation.x = Math.PI / 2; m.position.set(s * SVORKA.x, SVORKA.y, Z + 0.1); }

  // ---------- magnet ----------
  const magnet = new Group(); scena.add(magnet);
  const telo = new Group(); magnet.add(telo);
  const D = MAGNET.delka;
  for (const [s, barva, znak] of [[1, barvy.sever, 'N'], [-1, barvy.jih, 'S']]) {
    const m = pridej(telo, new BoxGeometry(D / 2, STRANA, STRANA), latka(barva, { roughness: 0.45 })); m.position.x = (s * D) / 4;
    const p = document.createElement('canvas'); p.width = p.height = 128;
    const t = new CanvasTexture(p); t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
    m.userData.pis = () => { const c = p.getContext('2d'); c.clearRect(0, 0, 128, 128); c.fillStyle = '#fff'; c.font = '700 104px Lexend, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(znak, 64, 70); t.needsUpdate = true; };
    m.userData.pis();
    for (const z of [1, -1]) { const q = new Mesh(new PlaneGeometry(0.5, 0.5), new MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })); q.position.z = z * (STRANA / 2 + 0.004); if (z < 0) q.rotation.y = Math.PI; m.add(q); }
  }
  const chyt = new Mesh(new BoxGeometry(D + 0.5, 1.5, 1.2), new MeshBasicMaterial({ visible: false })); magnet.add(chyt);

  // čáry magnetického pole v jedné rovině, pohybují se s magnetem
  const pole = new Group(); magnet.add(pole);
  const poleMat = new MeshBasicMaterial({ color: barvy.pole, toneMapped: false });
  let naCare = null; // bod na jedné z čar u levého konce magnetu, tam míří popisek
  for (const st of [16, 42, 70, 100, 134]) {
    const { body, cela } = cara((st * Math.PI) / 180);
    if (st === 42) naCare = body.find(([, y]) => y > 0.75);
    const vsechny = cela ? [[...body, ...body.slice().reverse().map(([x, y]) => [-x, y])]] : [body, body.slice().reverse().map(([x, y]) => [-x, y])];
    for (const b of vsechny) for (const s of [1, -1]) {
      const krivka = new CatmullRomCurve3(b.filter((_, i) => i % 6 === 0 || i === b.length - 1).map(([x, y]) => new Vector3(x, s * y, 0)));
      pole.add(new Mesh(new TubeGeometry(krivka, 90, 0.02, 6), poleMat));
      const sip = new Mesh(new ConeGeometry(0.085, 0.24, 14), poleMat); // šipka ven od severního pólu k jižnímu
      sip.position.copy(krivka.getPointAt(0.5)); sip.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), krivka.getTangentAt(0.5)); pole.add(sip);
    }
  }

  // ---------- šipky dohodnutého směru proudu u obou přívodů ----------
  const tvar = new Shape([[-0.42, -0.07], [0.08, -0.07], [0.08, -0.2], [0.42, 0], [0.08, 0.2], [0.08, 0.07], [-0.42, 0.07]].map(([x, y]) => new Vector2(x, y)));
  const proudMat = new MeshBasicMaterial({ color: barvy.proud, toneMapped: false, side: DoubleSide });
  const proudy = [-1, 1].map((s) => { const m = new Mesh(new ShapeGeometry(tvar), proudMat); m.position.set(s * 1.85, SVORKA.y + 0.3, Z + 0.5); m.visible = false; scena.add(m); return m; });

  const SMER = new Vector3(-0.04, 0.3, 1).normalize(), STRED = new Vector3(-1.25, 1.1, -0.6), v = new Vector3();
  let ram = { x: 0.4, y: 0.3 };
  const vychozi = () => {
    const tan = Math.tan((kamera.fov * Math.PI) / 360);
    zaklad.pohled(SMER, STRED, Math.max((2.95 + ram.y) / tan, (4.35 + ram.x) / (tan * kamera.aspect)) + 0.6);
  };
  const kotvy = {
    magnet: () => v.set(magnet.position.x - 0.55, -telo.scale.y * STRANA / 2, STRANA / 2),
    pole: () => v.set(magnet.position.x - naCare[0], naCare[1], 0),
    civka: () => v.set(0.75, -R + 0.08, 0.4),
    civkaBok: () => v.set(L / 2 - 0.1, 0.35, R - 0.05),
    pristroj: () => v.set(S / 2 - 0.25, STUL + V - 0.12, Z),
    proud: () => v.set(1.85, SVORKA.y + 0.45, Z + 0.5),
  };

  const paprsek = new Raycaster(), mys = new Vector2();
  const zamer = (px, py) => { mys.set((px / platno.clientWidth) * 2 - 1, 1 - (py / platno.clientHeight) * 2); paprsek.setFromCamera(mys, kamera); return paprsek.ray; };

  return {
    ovladani, vychozi, navin, velikost(w, h) { zaklad.velikost(w, h); vychozi(); },
    ramec(novy) { ram = novy; },
    // x = střed magnetu, otoceni v radiánech (0 = severní pól k cívce), sila = kolikrát je silnější (tlustší)
    magnet({ x, otoceni, sila }) { magnet.position.x = x; magnet.rotation.y = otoceni; telo.scale.set(1, Math.sqrt(sila), Math.sqrt(sila)); },
    ukaz({ dilky, cary, sipky }) {
      const d = Math.max(-DORAZ - 0.6, Math.min(DORAZ + 0.6, dilky));
      rucka.rotation.z = (-d * UHEL_DILKU * Math.PI) / 180;
      pole.visible = cary;
      const a = Math.min(1, Math.abs(d) / 3);
      for (const m of proudy) { m.visible = sipky && a > 0.05; m.scale.set(-Math.sign(d) * a, a, 1); }
    },
    prekresli() { kresliStupnici(); telo.children.forEach((m) => m.userData.pis?.()); },
    // zasáhl ukazatel magnet? a kam na ose ukazuje?
    naMagnetu(px, py) { zamer(px, py); return paprsek.intersectObject(chyt).length > 0; },
    naOse(px, py) { // bod osy x nejblíž paprsku
      const { origin: o, direction: d } = zamer(px, py), q = d.y * d.y + d.z * d.z;
      return o.x - (d.x * (o.y * d.y + o.z * d.z)) / q;
    },
    // pro nezávislou kontrolu v testu: body vinutí zleva doprava, šipky proudu, ručička, póly a kde končí přívody
    kontrola() {
      const g = new Vinuti(zavitu);
      return { vinuti: Array.from({ length: 600 }, (_, i) => g.getPoint(i / 599).toArray()), sipky: proudy.map((m) => ({ x: m.position.x, smer: Math.sign(m.scale.x), videt: m.visible })), rucka: -rucka.rotation.z, polX: Math.sign(Math.cos(magnet.rotation.y)), dratu: zavitu };
    },
    bod: (jmeno) => zaklad.naPlatne(kotvy[jmeno]()),
    natoceni: () => zaklad.natoceni(SMER),
    kresli: zaklad.kresli,
  };
}
