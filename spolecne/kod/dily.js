// Díly, ze kterých se skládají 3D modely: válce, kvádry, šipky, desky s textem, vinutí, dráty a baterie.
import {
  Group, Mesh, MeshStandardMaterial, MeshBasicMaterial, BoxGeometry, CylinderGeometry, ConeGeometry, TorusGeometry, RingGeometry, TubeGeometry, PlaneGeometry,
  Curve, CatmullRomCurve3, Vector3, CanvasTexture, SRGBColorSpace, DoubleSide,
} from 'three';
export const Y = new Vector3(0, 1, 0), bod = (p) => new Vector3(...p);

export function dily({ scena, pridej }, barvy) {
  const latka = (color, dalsi = {}) => new MeshStandardMaterial({ color, roughness: 0.6, ...dalsi }), ploche = (color) => new MeshBasicMaterial({ color, toneMapped: false });
  const M = {
    med: latka(barvy.med, { roughness: 0.34, metalness: 0.25 }), tmava: latka(0x2b3a4b, { roughness: 0.55 }), kov: latka(0xc9ced3, { roughness: 0.3, metalness: 0.8 }), ocel: latka(0x8b97a3, { roughness: 0.38, metalness: 0.7 }),
    kostra: latka(barvy.kostra, { roughness: 0.85 }), mosaz: latka(0xd9a83a, { roughness: 0.32, metalness: 0.75 }), proud: ploche(barvy.proud),
  };
  const skupina = (rodic = scena) => { const g = new Group(); rodic.add(g); return g; };
  const valec = (rodic, r, h, [x, y, z], mat, osa) => { const m = pridej(rodic, new CylinderGeometry(r, r, h, 40), mat); m.position.set(x, y, z); if (osa === 'x') m.rotation.z = Math.PI / 2; if (osa === 'z') m.rotation.x = Math.PI / 2; return m; };
  const kvadr = (rodic, [w, h, d], [x, y, z], mat) => { const m = pridej(rodic, new BoxGeometry(w, h, d), mat); m.position.set(x, y, z); return m; };
  const sipka = (rodic, misto, smer, mat = M.proud, v = 1) => { const m = new Mesh(new ConeGeometry(0.1 * v, 0.28 * v, 18), mat); m.position.copy(misto); m.quaternion.setFromUnitVectors(Y, smer); rodic.add(m); return m; };
  // drát mezi body, vyhlazený jen v ohybech
  function drat(rodic, body, { r = 0.045, mat = M.med, zaobleni = 0.16 } = {}) {
    const p = body.map((b) => (b.isVector3 ? b : bod(b))), cele = [p[0]];
    for (let i = 1; i < p.length - 1; i++) { const a = p[i - 1].clone().sub(p[i]), c = p[i + 1].clone().sub(p[i]), z = Math.min(zaobleni, a.length() / 2, c.length() / 2); a.setLength(z); c.setLength(z); cele.push(p[i].clone().add(a), p[i].clone().add(a.multiplyScalar(0.3)).add(c.clone().multiplyScalar(0.3)), p[i].clone().add(c)); }
    cele.push(p[p.length - 1]);
    // dva body na stejném místě by na drátu udělaly zlom
    const k = new CatmullRomCurve3(cele.filter((q, i) => !i || q.distanceTo(cele[i - 1]) > 1e-3), false, 'centripetal');
    pridej(rodic, new TubeGeometry(k, cele.length * 14, r, 10), mat); return k;
  }
  const cedule = [];
  function deska(w, h, kresli) { // plocha s textem, po načtení písma se překreslí
    const PX = 160, p = document.createElement('canvas'); p.width = w * PX; p.height = h * PX;
    const t = new CanvasTexture(p); t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
    const obnov = () => { const c = p.getContext('2d'); c.clearRect(0, 0, p.width, p.height); c.textAlign = 'center'; c.textBaseline = 'middle'; kresli(c, PX, p.width, p.height); t.needsUpdate = true; };
    obnov(); cedule.push(obnov);
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })); m.obnov = obnov; return m;
  }
  // baterie podél osy x, kladný pól vlevo; po otočení o 180° kolem svislé osy jsou znaky zase zepředu
  function baterie(rodic, [x, y, z], v = 1) {
    const g = skupina(rodic); g.position.set(x, y, z); g.scale.setScalar(v);
    valec(g, 0.36, 1.5, [0.36, 0, 0], M.tmava, 'x'); valec(g, 0.362, 0.72, [-0.75, 0, 0], latka(0xc98a2b, { metalness: 0.35, roughness: 0.4 }), 'x'); valec(g, 0.14, 0.17, [-1.19, 0, 0], M.kov, 'x'); valec(g, 0.24, 0.06, [1.14, 0, 0], M.kov, 'x');
    for (const s of [1, -1]) for (const [px, znak] of [[-0.72, '+'], [0.72, '−']]) { const d = deska(0.6, 0.6, (c, PX, w, h) => { c.fillStyle = '#fff'; c.font = `700 ${0.62 * PX}px Lexend, sans-serif`; c.fillText(znak, w / 2, h / 2); }); d.position.set(px, 0.12, s * 0.365); d.rotation.set(-0.33, s > 0 ? 0 : Math.PI, 0, 'YXZ'); g.add(d); }
    g.userData = { plus: [-1.27, 0, 0], minus: [1.17, 0, 0] }; return g;
  }
  // čelo kostry cívky kolem osy x, uprostřed má otvor r
  const kostraObe = latka(barvy.kostra, { roughness: 0.85, side: DoubleSide });
  const celo = (rodic, x, R, r) => { const m = pridej(rodic, new TorusGeometry(R + 0.02, 0.075, 10, 48), M.kostra); m.rotation.y = Math.PI / 2; m.position.x = x; m.scale.z = 0.8; const d = pridej(rodic, new RingGeometry(r, R, 48), kostraObe); d.rotation.y = Math.PI / 2; d.position.x = x; };
  // dutá trubka kolem osy x
  const trubka = (rodic, r, delka) => { const m = pridej(rodic, new CylinderGeometry(r, r, delka, 48, 1, true), kostraObe); m.rotation.z = Math.PI / 2; };
  return { M, latka, ploche, skupina, valec, kvadr, sipka, drat, deska, baterie, celo, trubka, cedule };
}

// Vinutí podél osy x zleva doprava: zespodu dozadu, nahoru a vpředu dolů. Proud zleva doprava tedy jde v předních závitech dolů a severní pól je vpravo.
export class Vinuti extends Curve {
  constructor(n, R, delka) { super(); Object.assign(this, { n, R, delka }); this.arcLengthDivisions = n * 60; }
  getPoint(t, cil = new Vector3()) { const f = 2 * Math.PI * this.n * t; return cil.set((t - 0.5) * this.delka, -this.R * Math.cos(f), -this.R * Math.sin(f)); }
}
