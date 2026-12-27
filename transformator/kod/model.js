import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, MeshStandardMaterial, ShadowMaterial, PlaneGeometry,
  Shape, Path, ExtrudeGeometry, ShapeGeometry, TubeGeometry, CylinderGeometry, Curve, CatmullRomCurve3, Vector3,
  DirectionalLight, HemisphereLight, PMREMGenerator, PCFShadowMap, SRGBColorSpace, ACESFilmicToneMapping,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export const ZAVITU_NA_DRAT = 100; // jeden závit v modelu = 100 skutečných

const NOHA_X = 1.5, SIRKA = 0.8, VYSKA = 4.3, HLOUBKA = 0.9, DRAT = 0.085, SVORKA_Y = 0.95;
const OKNO_V = VYSKA - 2 * SIRKA;

// Obdélník se zaoblenými rohy, s = 0..1 po obvodu. Začíná uprostřed vnější strany a jde dopředu.
const RX = SIRKA / 2 + 0.2, RZ = HLOUBKA / 2 + 0.2, R = 0.22;
const obvod = (() => {
  const a = 2 * (RZ - R), b = 2 * (RX - R), c = (Math.PI / 2) * R, celkem = 2 * a + 2 * b + 4 * c;
  const useky = [[a / 2, 0], [c, 1], [b, 2], [c, 3], [a, 4], [c, 5], [b, 6], [c, 7], [a / 2, 8]];
  return (s) => {
    let d = (s - Math.floor(s)) * celkem;
    for (const [delka, i] of useky) {
      if (d > delka && i < 8) { d -= delka; continue; }
      const k = d / delka;
      switch (i) {
        case 0: return [-RX, d];
        case 1: { const f = Math.PI - k * Math.PI / 2; return [-RX + R + R * Math.cos(f), RZ - R + R * Math.sin(f)]; }
        case 2: return [-RX + R + d, RZ];
        case 3: { const f = Math.PI / 2 - k * Math.PI / 2; return [RX - R + R * Math.cos(f), RZ - R + R * Math.sin(f)]; }
        case 4: return [RX, RZ - R - d];
        case 5: { const f = -k * Math.PI / 2; return [RX - R + R * Math.cos(f), -RZ + R + R * Math.sin(f)]; }
        case 6: return [RX - R - d, -RZ];
        case 7: { const f = -Math.PI / 2 - k * Math.PI / 2; return [-RX + R + R * Math.cos(f), -RZ + R + R * Math.sin(f)]; }
        default: return [-RX, -RZ + R + d];
      }
    }
    return [-RX, 0];
  };
})();

// Začátek je vpředu u vnější hrany, konec vzadu u vnější hrany. Přívody tak navazují rovně
// a zepředu je vidět přesně tolik drátů, kolik má model závitů.
const OBV = 4 * (RX - R) + 4 * (RZ - R) + 2 * Math.PI * R;
const S0 = (RZ - R + (Math.PI / 2) * R) / OBV;

// Vinutí jde zdola nahoru. strana −1 = primární (vlevo), +1 = sekundární (zrcadlově).
// Zrcadlové vinutí na druhé noze jádra dává obě napětí ve stejné fázi, jak je kreslí graf.
class Vinuti extends Curve {
  constructor(n, strana) {
    super();
    this.n = n; this.strana = strana;
    this.roztec = Math.min(0.42, (OKNO_V - 0.36) / n);
    this.otacek = n - 2 * S0;
    this.arcLengthDivisions = n * 80;
  }
  getPoint(t, cil = new Vector3()) {
    const [x, z] = obvod(S0 + t * this.otacek);
    return cil.set(this.strana * (NOHA_X - x), (t - 0.5) * this.otacek * this.roztec, z);
  }
}

export function vytvorModel(platno, barvy) {
  const renderer = new WebGLRenderer({ canvas: platno, antialias: true, alpha: true });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = barvy.expozice;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scena = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scena.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scena.environmentIntensity = barvy.okoli;
  scena.add(new HemisphereLight(0xffffff, barvy.zem, 0.6));
  const slunce = new DirectionalLight(0xffffff, 2.2);
  slunce.position.set(-3.5, 7, 6);
  slunce.castShadow = true;
  slunce.shadow.mapSize.set(2048, 2048);
  Object.assign(slunce.shadow.camera, { left: -6, right: 6, top: 5, bottom: -5, near: 1, far: 20 });
  slunce.shadow.radius = 6; slunce.shadow.bias = -0.0005; slunce.shadow.normalBias = 0.02;
  scena.add(slunce);

  const kamera = new PerspectiveCamera(28, 1, 0.1, 100);
  const ovladani = new OrbitControls(kamera, platno);
  ovladani.enablePan = false;
  ovladani.minPolarAngle = 0.5; ovladani.maxPolarAngle = 1.62;

  const stin = new Mesh(new PlaneGeometry(40, 40), new ShadowMaterial({ opacity: barvy.stin }));
  stin.rotation.x = -Math.PI / 2; stin.position.y = -VYSKA / 2 - 0.01; stin.receiveShadow = true;
  scena.add(stin);

  const pridej = (rodic, geo, mat) => { const m = new Mesh(geo, mat); m.castShadow = m.receiveShadow = true; rodic.add(m); return m; };

  // Jádro z jednotlivých plechů
  const pulS = NOHA_X + SIRKA / 2, pulV = VYSKA / 2, oknoX = NOHA_X - SIRKA / 2, oknoY = OKNO_V / 2;
  const obrys = (T, body) => new T(body.map(([x, y]) => new Vector3(x, y, 0)));
  const PLECHU = 12, tl = HLOUBKA / PLECHU;
  const plechMat = new MeshStandardMaterial({ color: barvy.jadro, roughness: 0.5, metalness: 0.35 });
  const izolMat = new MeshStandardMaterial({ color: barvy.izolace, roughness: 0.9 });
  const zPlechu = (tvar) => {
    const g = new Group(); scena.add(g);
    const plech = new ExtrudeGeometry(tvar, { depth: tl * 0.72, bevelEnabled: true, bevelThickness: tl * 0.1, bevelSize: 0.008, bevelSegments: 1 });
    for (let i = 0; i < PLECHU; i++) pridej(g, plech, plechMat).position.z = -HLOUBKA / 2 + i * tl + tl * 0.14;
    const iz = pridej(g, new ExtrudeGeometry(tvar, { depth: HLOUBKA - 0.04, bevelEnabled: false }), izolMat);
    iz.position.z = -HLOUBKA / 2 + 0.02; iz.scale.set(0.996, 0.996, 1);
    return g;
  };
  // Spodní díl ve tvaru U, na jeho nohy se nasunou cívky a nahoře ho uzavře příčka.
  zPlechu(obrys(Shape, [[-pulS, -pulV], [pulS, -pulV], [pulS, oknoY], [oknoX, oknoY], [oknoX, -oknoY], [-oknoX, -oknoY], [-oknoX, oknoY], [-pulS, oknoY]]));
  const pricka = zPlechu(obrys(Shape, [[-pulS, oknoY + 0.012], [pulS, oknoY + 0.012], [pulS, pulV], [-pulS, pulV]]));

  // Cívky, kostry a přívody
  const cela = new MeshStandardMaterial({ color: barvy.kostra, roughness: 0.85 });
  const kov = new MeshStandardMaterial({ color: 0xc9ced3, roughness: 0.3, metalness: 0.8 });
  const civky = [-1, 1].map((strana, i) => {
    const h = 0.09;
    const obd = (T, a, b) => obrys(T, [[-a, -b], [a, -b], [a, b], [-a, b]]);
    const celek = new Group(); scena.add(celek);
    const kostra = obd(Shape, SIRKA / 2 + h, HLOUBKA / 2 + h);
    kostra.holes.push(obd(Path, SIRKA / 2 + 0.01, HLOUBKA / 2 + 0.02));
    const k = pridej(celek, new ExtrudeGeometry(kostra, { depth: OKNO_V - 0.06, bevelEnabled: false }), cela);
    k.rotation.x = -Math.PI / 2; k.position.set(strana * NOHA_X, -OKNO_V / 2 + 0.03, 0);
    const mat = new MeshStandardMaterial({ color: barvy.civky[i], roughness: 0.32, metalness: 0.15 });
    const skupina = new Group(); celek.add(skupina);
    for (const y of [1, -1]) {
      const s = pridej(celek, new CylinderGeometry(0.17, 0.17, 0.22, 24), kov);
      s.rotation.z = Math.PI / 2; s.position.set(strana * 4.05, y * SVORKA_Y, 0);
    }
    return { strana, mat, skupina, celek };
  });

  function navin(i, zavitu) {
    const c = civky[i], n = Math.max(1, Math.round(zavitu / ZAVITU_NA_DRAT));
    if (c.n === n) return;
    c.n = n;
    c.skupina.children.forEach((m) => m.geometry.dispose());
    c.skupina.clear();
    const v = new Vinuti(n, c.strana);
    // popisek míří na prostřední drát vpředu
    const y = v.getPoint((Math.floor(n / 2) + (RX - R) / OBV) / v.otacek).y;
    for (const k of i ? ['sekundarni', 'sekundarniUvnitr'] : ['primarni', 'primarniUvnitr']) kotvy[k].y = y;
    pridej(c.skupina, new TubeGeometry(v, n * 56, DRAT, 12), c.mat);
    for (const [t, y] of [[1, 1], [0, -1]]) {
      const a = v.getPoint(t);
      const x = (k) => c.strana * k;
      const cesta = new CatmullRomCurve3([a, new Vector3(x(2.25), a.y, a.z), new Vector3(x(3.1), y * SVORKA_Y, a.z * 0.25), new Vector3(x(4.0), y * SVORKA_Y, 0)], false, 'centripetal');
      pridej(c.skupina, new TubeGeometry(cesta, 40, DRAT, 12), c.mat);
    }
  }

  // Šipky směru magnetického pole na přední straně jádra
  const tvar = new Shape([[-0.42, -0.07], [0.08, -0.07], [0.08, -0.2], [0.42, 0], [0.08, 0.2], [0.08, 0.07], [-0.42, 0.07]].map(([x, y]) => new Vector3(x, y, 0)));
  const sipkaGeo = new ShapeGeometry(tvar), sipkaMat = new MeshStandardMaterial({ color: barvy.pole, roughness: 0.7, emissive: barvy.pole, emissiveIntensity: barvy.poleZar, side: 2 });
  const sipky = [];
  for (const smer of [1, -1]) for (const x of [-1.15, 0, 1.15]) {
    const s = new Mesh(sipkaGeo, sipkaMat);
    s.position.set(x, smer * (VYSKA / 2 - SIRKA / 2), HLOUBKA / 2 + 0.02);
    s.userData.smer = smer; (smer > 0 ? pricka : scena).add(s); sipky.push(s);
  }

  // Šipky dohodnutého směru proudu nad oběma přívody primární cívky
  const proudMat = new MeshStandardMaterial({ color: barvy.proud, emissive: barvy.proud, emissiveIntensity: 0.35, roughness: 0.6, side: 2 });
  const proudy = [1, -1].map((y) => {
    const s = new Mesh(sipkaGeo, proudMat);
    s.position.set(-3.45, y * SVORKA_Y + y * 0.32, 0.12); s.userData.y = y; s.visible = false;
    civky[0].celek.add(s); return s;
  });

  const kotvy = {
    proudDole: new Vector3(-3.6, -SVORKA_Y - 0.34, 0.12),
    primarni: new Vector3(-NOHA_X - 0.3, 0, RZ + DRAT), sekundarni: new Vector3(NOHA_X + 0.3, 0, RZ + DRAT),
    primarniUvnitr: new Vector3(-NOHA_X + 0.45, 0, RZ + DRAT), sekundarniUvnitr: new Vector3(NOHA_X - 0.45, 0, RZ + DRAT),
    jadro: new Vector3(pulS, pulV - 0.25, 0), jadroDole: new Vector3(pulS, -pulV + 0.35, 0), pole: new Vector3(0, -pulV + 0.1, HLOUBKA / 2), poleNahore: new Vector3(-1.5, pulV - 0.12, HLOUBKA / 2),
    vstup: new Vector3(-4.4, 0, 0), vystup: new Vector3(4.4, 0, 0),
  };
  const v = new Vector3();
  let sirka = 1, vyska = 1, rozklad = 0;
  let ram = { x: 1.6, y: 0.5, stred: -0.1 };
  const ZDVIH_CIVEK = 1.5, ZDVIH_PRICKY = 2.5;
  const zdvihKotvy = { primarni: ZDVIH_CIVEK, sekundarni: ZDVIH_CIVEK, primarniUvnitr: ZDVIH_CIVEK, sekundarniUvnitr: ZDVIH_CIVEK, vstup: ZDVIH_CIVEK, vystup: ZDVIH_CIVEK, proudDole: ZDVIH_CIVEK, jadro: ZDVIH_PRICKY, poleNahore: ZDVIH_PRICKY };

  const SMER = new Vector3(0.2, 0.34, 1).normalize();
  const vychozi = () => {
    const tan = Math.tan((kamera.fov * Math.PI) / 360), navic = rozklad * ZDVIH_PRICKY / 2;
    const vzd = Math.max((VYSKA / 2 + navic + ram.y) / tan, (4.3 + ram.x) / (tan * kamera.aspect)) + 0.9;
    const stred = ram.stred + navic;
    kamera.position.copy(SMER).multiplyScalar(vzd); kamera.position.y += stred;
    ovladani.target.set(0, stred, 0);
    ovladani.minDistance = vzd * 0.45; ovladani.maxDistance = vzd * 1.3;
    ovladani.update();
  };

  return {
    ovladani, vychozi, navin,
    ramec(novy) { ram = novy; },
    // 0 = složený, 1 = rozebraný: cívky vyjedou po nohách nahoru, nad nimi příčka jádra
    rozeber(k) {
      rozklad = k;
      pricka.position.y = k * ZDVIH_PRICKY;
      for (const c of civky) c.celek.position.y = k * ZDVIH_CIVEK;
      vychozi();
    },
    velikost(w, h) {
      sirka = w; vyska = h;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      kamera.aspect = w / h; kamera.updateProjectionMatrix(); vychozi();
    },
    // Střídavé napětí u1 = sin: magnetizační proud i pole jdou čtvrt periody za ním, proto cos.
    // Proud do dolní svorky (f > 0) vytváří v levé noze pole nahoru, viz pravidlo pravé ruky v testu.
    // Stejnosměrný zdroj: proud i pole stojí na jedné hodnotě.
    pole(faze, { stejnosmerny = false, proud = false, videt = true } = {}) {
      const f = stejnosmerny ? 1 : Math.cos(faze), a = Math.max(Math.abs(f), 0.001), zn = f < 0 ? -1 : 1;
      for (const s of sipky) { s.visible = videt; s.scale.set(zn * s.userData.smer * a, a, 1); }
      for (const s of proudy) { s.visible = proud; s.scale.set(-zn * s.userData.y * a * 0.9, a * 0.9, 1); }
    },
    // pro nezávislou kontrolu v testu: body drátu obou cívek a směr šipek
    kontrola() {
      const drat = (strana) => { const g = new Vinuti(3, strana); return Array.from({ length: 400 }, (_, i) => g.getPoint(i / 399).toArray()); };
      return { primarni: drat(-1), sekundarni: drat(1), poleNahore: Math.sign(sipky[0].scale.x), proudDole: Math.sign(proudy[1].scale.x), proudNahore: Math.sign(proudy[0].scale.x) };
    },
    bod(jmeno) { v.copy(kotvy[jmeno]); v.y += rozklad * (zdvihKotvy[jmeno] || 0); v.project(kamera); return [(v.x * 0.5 + 0.5) * sirka, (-v.y * 0.5 + 0.5) * vyska]; },
    // o kolik je model natočený proti výchozímu pohledu (v radiánech)
    natoceni() { return v.copy(kamera.position).sub(ovladani.target).angleTo(SMER); },
    kresli() { renderer.render(scena, kamera); },
  };
}
