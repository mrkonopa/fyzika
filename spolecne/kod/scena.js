// Základ 3D modelu společný všem hodinám: vykreslování, světla, stíny, kamera a otáčení.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Mesh, ShadowMaterial, PlaneGeometry, Vector3,
  DirectionalLight, HemisphereLight, PMREMGenerator, PCFShadowMap, SRGBColorSpace, ACESFilmicToneMapping,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function zalozScenu(platno, barvy, { zem, dosah = 6 }) {
  const renderer = new WebGLRenderer({ canvas: platno, antialias: true, alpha: true });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = barvy.expozice;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scena = new Scene();
  const okoli = () => { const g = new PMREMGenerator(renderer); scena.environment = g.fromScene(new RoomEnvironment(), 0.04).texture; g.dispose(); };
  okoli();
  scena.environmentIntensity = barvy.okoli;
  scena.add(new HemisphereLight(0xffffff, barvy.zem, 0.6));
  const slunce = new DirectionalLight(0xffffff, 2.2);
  slunce.position.set(-3.5, 7, 6);
  slunce.castShadow = true;
  slunce.shadow.mapSize.set(2048, 2048);
  Object.assign(slunce.shadow.camera, { left: -dosah, right: dosah, top: 5, bottom: -5, near: 1, far: 20 });
  slunce.shadow.radius = 6; slunce.shadow.bias = -0.0005; slunce.shadow.normalBias = 0.02;
  scena.add(slunce);

  const kamera = new PerspectiveCamera(28, 1, 0.1, 100);
  const ovladani = new OrbitControls(kamera, platno);
  ovladani.enablePan = false;
  // Grafická karta může model zahodit (iPad po přepnutí aplikace, počítač po uspání). Po návratu se odlesky spočítají znovu a model se překreslí.
  platno.addEventListener('webglcontextrestored', () => { okoli(); ovladani.dispatchEvent({ type: 'change' }); });
  ovladani.minPolarAngle = 0.5; ovladani.maxPolarAngle = 1.62;

  const stin = new Mesh(new PlaneGeometry(40, 40), new ShadowMaterial({ opacity: barvy.stin }));
  stin.rotation.x = -Math.PI / 2; stin.position.y = zem; stin.receiveShadow = true;
  scena.add(stin);

  const v = new Vector3();
  let sirka = 1, vyska = 1;
  return {
    renderer, scena, kamera, ovladani,
    pridej(rodic, geo, mat) { const m = new Mesh(geo, mat); m.castShadow = m.receiveShadow = true; rodic.add(m); return m; },
    velikost(w, h) {
      sirka = w; vyska = h;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      kamera.aspect = w / h; kamera.updateProjectionMatrix();
    },
    // pohled ze směru `smer` na bod `stred`, ze vzdálenosti `vzd`
    pohled(smer, stred, vzd) {
      kamera.position.copy(smer).multiplyScalar(vzd).add(stred);
      ovladani.target.copy(stred);
      ovladani.minDistance = vzd * 0.45; ovladani.maxDistance = vzd * 1.3;
      ovladani.update();
    },
    // bod v prostoru → místo na plátně v pixelech
    naPlatne(bod) { v.copy(bod).project(kamera); return [(v.x * 0.5 + 0.5) * sirka, (-v.y * 0.5 + 0.5) * vyska]; },
    // o kolik je model natočený proti výchozímu pohledu (v radiánech)
    natoceni(smer) { return v.copy(kamera.position).sub(ovladani.target).angleTo(smer); },
    kresli() { renderer.render(scena, kamera); },
  };
}
