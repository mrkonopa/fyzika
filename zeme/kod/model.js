import { Mesh, Vector3, Matrix4, Color, TorusGeometry, CylinderGeometry, ConeGeometry, SphereGeometry, BufferAttribute, DataTexture, MeshBasicMaterial, ShaderMaterial, ShaderChunk } from 'three';
import { zalozPlanetu } from '../../spolecne/kod/planeta3d.js';
import { naKouli } from '../../spolecne/kod/vesmir3d.js';
import { VRSTVY, POLOMER, PRUMER, TADY, SKLON, slunce } from './vypocet.js';

export const MISTA = { melciny: { sirka: 54, delka: 3, vzd: 0.72 }, hrbet: { sirka: 22, delka: -42, vzd: 0.85 }, prikop: { sirka: 14, delka: 145, vzd: 0.8 }, everest: { sirka: 28, delka: 86.9, vzd: 0.72 } };
const rad = Math.PI / 180, SLUNCE = new Vector3(-1, 0, 0), NAHORU = new Vector3(0, 1, 0), VPRED = new Vector3(0, 0, 1);

export function vytvorModel(platno) {
  const M = zalozPlanetu(platno, {
    polomer: POLOMER, barva: 0x1d4f8f, mapa: 'data/zeme.webp', svahy: 'data/zeme-svahy.webp', mista: MISTA, celo: [22, -28], vrstvy: VRSTVY, posuny: { kura: -3.3, plast: -0.9, vnejsi: 1.75, vnitrni: 3.7 }, rozlozeno: [0.35, 3.7],
    srovnani: [{ id: 'merkur', km: PRUMER.merkur, x: -4.85, mapa: 'data/merkur.webp', barva: 0x9b938a, den: 58.6 }, { id: 'mars', km: PRUMER.mars, x: -2.85, mapa: 'data/mars.webp', barva: 0xb5623a, naklon: 25.2, den: 1.03 }, { id: 'venuse', km: PRUMER.venuse, x: 0.15, mapa: 'data/venuse.webp', barva: 0xd9a35c, den: -243 }, { id: 'zeme', km: PRUMER.zeme, x: 3.8, mapa: 'data/zeme.webp', barva: 0x1d4f8f, naklon: 23.4, natoceni: -100, den: 1 }],
    miraSrovnani: [2.2, 5.8], rychlost: 1,
    dalsi: { den: { smer: new Vector3(0, 1.15, 1), cil: [-0.55, 0, 0], mira: [2.7, 3.3], pridej: 1, meze: [0.5, 1.3] } },
    ukaz(api, s) { hladina.value = api.jaky() === 'glob' ? -Math.round(s.pokles) : 0; if (api.jaky() === 'den') { if (api.povrch.map) latka.uniforms.den.value = api.povrch.map; natoc(s.cas); } },
    kontrola: () => ({ hladina: hladina.value, osa: [...osaVeSvete()].map((x) => +x.toFixed(4)), ceskoSviti: +cesko().normalize().dot(SLUNCE).toFixed(4), denniDil: denniDil() }),
  }), { V } = M;

  // ---------- vypouštění oceánů: výšková mapa řekne, co je pod hladinou ----------
  const hladina = { value: 0 }, vysky = { value: Object.assign(new DataTexture(new Uint8Array([200, 200, 200, 255]), 1, 1), { needsUpdate: true }) }; // dokud se výšková mapa nenačte, je všude souš
  V.textura('data/zeme-vysky.webp', false, (t) => { vysky.value = t; });
  const SVAH = 'mapN.xy *= normalScale;'; if (!ShaderChunk.normal_fragment_maps.includes(SVAH)) throw new Error('jiná verze three: normálová mapa');
  M.povrch.onBeforeCompile = (s) => {
    s.uniforms.uHladina = hladina; s.uniforms.uVysky = vysky;
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uHladina; uniform sampler2D uVysky; float jeVoda = 0.0;')
      .replace('#include <map_fragment>', `#include <map_fragment>
        #ifdef USE_MAP // dokud se mapa nenačte, nejsou souřadnice
        { float v = texture2D(uVysky, vMapUv).r * 255.0 - 128.0, h = sign(v) * 11000.0 * pow(abs(v) / 127.0, 2.0);
          if (h < 0.0) { if (h <= uHladina) { jeVoda = 1.0; if (uHladina < 0.0) diffuseColor.rgb = mix(vec3(0.02, 0.17, 0.42), vec3(0.005, 0.03, 0.14), clamp((uHladina - h) / 4000.0, 0.0, 1.0)); }
            else diffuseColor.rgb = h > -300.0 ? vec3(0.62, 0.5, 0.29) : mix(vec3(0.5, 0.36, 0.2), vec3(0.17, 0.12, 0.11), clamp((-h - 300.0) / 5700.0, 0.0, 1.0)); } }
        #endif`)
      .replace('#include <normal_fragment_maps>', ShaderChunk.normal_fragment_maps.replace(SVAH, 'mapN.xy *= normalScale * (1.0 - jeVoda);'));
  };

  // ---------- den a noc: Slunce svítí zleva, Země se točí a její osa míří pořád stejným směrem ----------
  const g = M.pohledy.den, R = M.R, zem = V.skupina(g); zem.matrixAutoUpdate = false;
  const jeden = (...b) => Object.assign(new DataTexture(new Uint8Array([...b, 255]), 1, 1), { needsUpdate: true }), latka = new ShaderMaterial({ // vlastní světlo: den a noc musí být poznat na první pohled, rozhraní je v místě, kde Slunce stojí na obzoru
    uniforms: { den: { value: jeden(6, 20, 72) }, noc: { value: jeden(0, 0, 0) }, svit: { value: SLUNCE } },
    vertexShader: 'varying vec2 vUv; varying vec3 vN, vP; void main() { vUv = uv; vN = mat3(modelMatrix) * normal; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
    fragmentShader: `uniform sampler2D den, noc; uniform vec3 svit; varying vec2 vUv; varying vec3 vN, vP;
      void main() { vec3 n = normalize(vN); float d = dot(n, svit), je = smoothstep(-0.03, 0.12, d), kraj = pow(1.0 - max(dot(n, normalize(cameraPosition - vP)), 0.0), 3.0);
        vec3 c = texture2D(den, vUv).rgb * mix(0.035, 0.75 + 0.75 * max(d, 0.0), je) + texture2D(noc, vUv).r * vec3(1.0, 0.7, 0.34) * 1.6 * smoothstep(0.02, -0.1, d) + vec3(0.12, 0.3, 0.7) * kraj * je * 0.7;
        gl_FragColor = vec4(c, 1.0); #include <colorspace_fragment>
      }`.replace('gl_FragColor = vec4(c, 1.0); #include', 'gl_FragColor = vec4(c, 1.0);\n#include'),
  });
  V.textura('data/zeme-noc.webp', false, (t) => { latka.uniforms.noc.value = t; });
  V.koule(zem, R, latka, 128);
  const N = 240, u = TADY.sirka * rad, prstenec = new TorusGeometry(R * 1.004 * Math.cos(u), 0.024, 8, N); prstenec.rotateX(Math.PI / 2); prstenec.translate(0, R * 1.004 * Math.sin(u), 0);
  const barvy = new Float32Array(prstenec.attributes.position.count * 3); prstenec.setAttribute('color', new BufferAttribute(barvy, 3)); zem.add(new Mesh(prstenec, new MeshBasicMaterial({ vertexColors: true })));
  const plna = (c) => new MeshBasicMaterial({ color: c }), kus = (geo, c, rodic, [x, y, z] = [0, 0, 0]) => { const m = new Mesh(geo, plna(c)); m.position.set(x, y, z); rodic.add(m); return m; };
  kus(new CylinderGeometry(0.022, 0.022, R * 2.62, 12), 0xffffff, zem);
  const spendlik = kus(new SphereGeometry(0.075, 24, 16), 0xff4a36, zem); spendlik.position.copy(naKouli(TADY.sirka, TADY.delka, R * 1.03));
  for (let i = 0; i < 5; i++) { const y = (i - 2) * 0.82; kus(new CylinderGeometry(0.028, 0.028, 0.85, 10).rotateZ(Math.PI / 2), 0xffd23f, g, [-3.45, y, 0]); kus(new ConeGeometry(0.1, 0.26, 16).rotateZ(-Math.PI / 2), 0xffd23f, g, [-2.92, y, 0]); }
  const A = new Matrix4(), B = new Matrix4(), osa = new Vector3(), a = new Vector3(), b = new Vector3(), c = new Vector3(), svit = new Vector3(), zluta = new Color(0xffd23f), modra = new Color(0x4f86d9);
  const zaklad = (m, y, s) => { a.copy(y); b.copy(s).addScaledVector(a, -s.dot(a)).normalize(); c.crossVectors(b, a); return m.makeBasis(b, a, c); };
  function natoc(cas) {
    const s = slunce(cas), l = s.delka * rad, e = SKLON * rad; svit.copy(naKouli(s.deklinace, s.poledne, 1));
    osa.set(0, 0, 0).addScaledVector(NAHORU, Math.cos(e)).addScaledVector(SLUNCE, Math.sin(e) * Math.sin(l)).addScaledVector(VPRED, Math.sin(e) * Math.cos(l)); // osa kolmo k dráze plus sklon směrem, kam se Slunce dostane o letním slunovratu
    zaklad(A, NAHORU, svit); zaklad(B, osa, SLUNCE); zem.matrix.copy(B).multiply(A.transpose()); zem.matrixWorldNeedsUpdate = true;
    const p = prstenec.attributes.position; for (let i = 0; i < p.count; i++) { const o = (i % (N + 1)) / N * 2 * Math.PI, den = Math.cos(u) * (Math.cos(o) * svit.x + Math.sin(o) * svit.z) + Math.sin(u) * svit.y > 0; (den ? zluta : modra).toArray(barvy, i * 3); } prstenec.attributes.color.needsUpdate = true;
  }
  const osaVeSvete = () => new Vector3(0, 1, 0).transformDirection(zem.matrix), cesko = () => naKouli(TADY.sirka, TADY.delka, 1).applyMatrix4(zem.matrix), denniDil = () => { let n = 0; for (let i = 0; i < N; i++) if (barvy[i * 3 + 2] < 0.5) n++; return n / N; };
  M.kotvy.cesko = () => spendlik.getWorldPosition(new Vector3()); M.kotvy.pol = () => zem.localToWorld(new Vector3(0, R * 1.31, 0)); M.kotvy.paprsky = () => new Vector3(-3.4, 1.64, 0);
  const videt = M.videt; M.videt = (k) => { if (k !== 'cesko') return videt(k); const m = M.kotvy.cesko(); return m.clone().normalize().dot(M.kamera.position.clone().sub(m).normalize()) > 0.05; };
  return M;
}
