import {
  Group, Mesh, MeshStandardMaterial, MeshBasicMaterial, Shape, Path, ExtrudeGeometry, ShapeGeometry, TubeGeometry, CylinderGeometry, ConeGeometry,
  BoxGeometry, PlaneGeometry, Curve, CatmullRomCurve3, Vector3, Vector2, Raycaster, CanvasTexture, SRGBColorSpace, DoubleSide,
} from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { ampermetr, PRISTROJ, SVORKA } from '../../spolecne/kod/ampermetr.js';
import { CIVKA, MAGNET } from './vypocet.js';

export const ZAVITU_NA_DRAT = 25; // jeden závit v modelu = 25 skutečných

const STUL = -1.4, DRAT = 0.052, R = CIVKA.polomer, L = CIVKA.delka, STRANA = 0.62;
const { sirka: S, vyska: V, celo: Z } = PRISTROJ;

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
  const med = latka(barvy.civka, { roughness: 0.32, metalness: 0.25 });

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

  const mericak = ampermetr(scena, pridej, barvy);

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
      mericak.ukaz(dilky);
      pole.visible = cary;
      const a = Math.min(1, Math.abs(dilky) / 3);
      for (const m of proudy) { m.visible = sipky && a > 0.05; m.scale.set(-Math.sign(dilky) * a, a, 1); }
    },
    prekresli() { mericak.prekresli(); telo.children.forEach((m) => m.userData.pis?.()); },
    // zasáhl ukazatel magnet? a kam na ose ukazuje?
    naMagnetu(px, py) { zamer(px, py); return paprsek.intersectObject(chyt).length > 0; },
    naOse(px, py) { // bod osy x nejblíž paprsku
      const { origin: o, direction: d } = zamer(px, py), q = d.y * d.y + d.z * d.z;
      return o.x - (d.x * (o.y * d.y + o.z * d.z)) / q;
    },
    // pro nezávislou kontrolu v testu: body vinutí zleva doprava, šipky proudu, ručička, póly a kde končí přívody
    kontrola() {
      const g = new Vinuti(zavitu);
      return { vinuti: Array.from({ length: 600 }, (_, i) => g.getPoint(i / 599).toArray()), sipky: proudy.map((m) => ({ x: m.position.x, smer: Math.sign(m.scale.x), videt: m.visible })), rucka: mericak.uhel(), polX: Math.sign(Math.cos(magnet.rotation.y)), dratu: zavitu };
    },
    bod: (jmeno) => zaklad.naPlatne(kotvy[jmeno]()),
    natoceni: () => zaklad.natoceni(SMER),
    kresli: zaklad.kresli,
  };
}
