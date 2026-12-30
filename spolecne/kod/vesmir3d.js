// Základ 3D modelů vesmíru: tmavé pozadí s hvězdami, světlo od Slunce, planety se skutečnou mapou povrchu a rozložení na vrstvy.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Mesh, Group, Points, BufferGeometry, BufferAttribute, PointsMaterial, SphereGeometry, ShapeGeometry, Shape,
  MeshStandardMaterial, TextureLoader, CanvasTexture, RepeatWrapping, Vector3, Color, DirectionalLight, AmbientLight, SRGBColorSpace, BackSide, DoubleSide,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const rad = Math.PI / 180;
// místo na kouli podle zeměpisné šířky a délky; mapa má uprostřed nultý poledník
export function naKouli(sirka, delka, r = 1) {
  const f = (delka + 180) * rad, t = (90 - sirka) * rad;
  return new Vector3(-r * Math.cos(f) * Math.sin(t), r * Math.cos(t), r * Math.sin(f) * Math.sin(t));
}

export function zalozVesmir(platno, { hvezd = 900 } = {}) {
  const renderer = new WebGLRenderer({ canvas: platno, antialias: true });
  renderer.outputColorSpace = SRGBColorSpace;
  const scena = new Scene(), kamera = new PerspectiveCamera(28, 1, 0.1, 400), ovladani = new OrbitControls(kamera, platno);
  scena.background = new Color(0x0b1222); // přes setClearColor by po výpadku grafiky zčernalo
  ovladani.enablePan = false; ovladani.minPolarAngle = 0.12; ovladani.maxPolarAngle = Math.PI - 0.12;
  const prekresli = () => ovladani.dispatchEvent({ type: 'change' });
  platno.addEventListener('webglcontextrestored', prekresli);
  // Slunce svítí zleva shora podle toho, odkud se díváme, aby byla vždycky vidět osvětlená strana.
  const slunce = new DirectionalLight(0xffffff, 3), okoli = new AmbientLight(0xffffff, 0.55); scena.add(slunce, slunce.target, okoli);

  { // hvězdy jsou jen ozdoba, nejsou to skutečná souhvězdí
    let s = 7; const nahoda = () => (s = (s * 16807) % 2147483647) / 2147483647, p = new Float32Array(hvezd * 3), b = new Float32Array(hvezd * 3), v = new Vector3();
    for (let i = 0; i < hvezd; i++) { const z = nahoda() * 2 - 1, u = nahoda() * 2 * Math.PI, q = Math.sqrt(1 - z * z), j = 0.25 + 0.6 * nahoda() ** 3; v.set(q * Math.cos(u), z, q * Math.sin(u)).multiplyScalar(180); v.toArray(p, i * 3); b.fill(j, i * 3, i * 3 + 3); }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('color', new BufferAttribute(b, 3));
    scena.add(new Points(g, new PointsMaterial({ size: 1.7, sizeAttenuation: false, vertexColors: true })));
  }

  const nahravac = new TextureLoader(), v = new Vector3(), doprava = new Vector3(), nahoru = new Vector3();
  let sirka = 1, vyska = 1;
  const api = {
    renderer, scena, kamera, ovladani, slunce, okoli, prekresli, svetlo: [-0.75, 0.45], odkud: null, // odkud svítí Slunce: kus doprava a nahoru od kamery, nebo pevný směr v modelu
    // obrázek povrchu; dokud se nenačte (nebo když se nenačte), má těleso jen barvu
    obrazek(url, mat, co = 'map', barevny = true) { return api.textura(url, barevny, (t) => { mat[co] = t; if (co === 'map') mat.color.set(0xffffff); mat.needsUpdate = true; }) && mat; },
    textura(url, barevny, hotovo) { nahravac.load(url, (t) => { if (barevny) t.colorSpace = SRGBColorSpace; t.wrapS = RepeatWrapping; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); hotovo(t); prekresli(); }, undefined, () => {}); return true; },
    latka: (barva, dalsi) => new MeshStandardMaterial({ color: barva, roughness: 1, metalness: 0, ...dalsi }),
    koule(rodic, r, mat, dilku = 96) { const m = new Mesh(new SphereGeometry(r, dilku, dilku / 2), mat); rodic.add(m); return m; },
    skupina(rodic = scena) { const g = new Group(); rodic.add(g); return g; },
    velikost(w, h) { sirka = w; vyska = h; renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setSize(w, h, false); kamera.aspect = w / h; kamera.updateProjectionMatrix(); },
    pohled(smer, stred, vzd, [blizko, daleko] = [0.45, 1.3]) { ovladani.minDistance = 0; ovladani.maxDistance = Infinity; kamera.position.copy(smer).multiplyScalar(vzd).add(stred); ovladani.target.copy(stred); ovladani.minDistance = vzd * blizko; ovladani.maxDistance = vzd * daleko; ovladani.update(); },
    // vzdálenost, ze které se do obrazu vejde kus vysoký 2 · vys a široký 2 · sir
    odstup(vys, sir) { const t = Math.tan((kamera.fov * rad) / 2); return Math.max(vys / t, sir / (t * kamera.aspect)); },
    naPlatne(bod) { v.copy(bod).project(kamera); return [(v.x * 0.5 + 0.5) * sirka, (-v.y * 0.5 + 0.5) * vyska]; },
    kresli() {
      if (api.odkud) { slunce.position.copy(ovladani.target).addScaledVector(api.odkud, 60); slunce.target.position.copy(ovladani.target); }
      else if (slunce.visible) { v.copy(kamera.position).sub(ovladani.target); const d = v.length(); doprava.setFromMatrixColumn(kamera.matrixWorld, 0); nahoru.setFromMatrixColumn(kamera.matrixWorld, 1); slunce.position.copy(ovladani.target).add(v).addScaledVector(doprava, d * api.svetlo[0]).addScaledVector(nahoru, d * api.svetlo[1]); slunce.target.position.copy(ovladani.target); }
      renderer.render(scena, kamera);
    },
  };
  return api;
}

// šrafování = vrstva, u které si vědci ještě nejsou jistí
export function srafy(barva) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), b = new Color(barva), svetla = `#${b.clone().lerp(new Color(0xffffff), 0.62).getHexString()}`;
  x.fillStyle = `#${b.getHexString()}`; x.fillRect(0, 0, 64, 64); x.strokeStyle = svetla; x.lineWidth = 13;
  for (const o of [-64, 0, 64]) { x.beginPath(); x.moveTo(o - 8, 72); x.lineTo(o + 72, -8); x.stroke(); }
  const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; return t;
}
// Polokoule jako miska otočená řezem doprava (+x). r0 = vnitřní poloměr, 0 je plná. Povrch pláště mapy navazuje na celou kouli.
export function miska(rodic, r, r0, mat, rez, leva = true) {
  const g = new Group(), pul = (rr, m, strana) => {
    const od = leva ? -Math.PI / 2 : Math.PI / 2, geo = new SphereGeometry(rr, 64, 64, od, Math.PI), uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setX(i, (od + uv.getX(i) * Math.PI) / (2 * Math.PI));
    const k = new Mesh(geo, strana ? Object.assign(m.clone(), { side: BackSide }) : m); g.add(k); return k;
  };
  pul(r, mat); if (r0) pul(r0, rez, true);
  const s = new Shape(); s.absarc(0, 0, r, 0, 2 * Math.PI); if (r0) { const d = new Shape(); d.absarc(0, 0, r0, 0, 2 * Math.PI, true); s.holes.push(d); }
  const plocha = new Mesh(new ShapeGeometry(s, 96), Object.assign(rez.clone(), { side: DoubleSide })); plocha.rotation.y = Math.PI / 2; g.add(plocha);
  rodic.add(g); return g;
}
