import { Mesh, Vector3, Color, Line, Sprite, SpriteMaterial, BufferGeometry, BufferAttribute, Points, SphereGeometry, CylinderGeometry, TorusGeometry, MeshBasicMaterial, LineBasicMaterial, PointsMaterial, ShaderMaterial, CanvasTexture, AdditiveBlending, DoubleSide, SRGBColorSpace } from 'three';
import { zalozPlanetu } from '../../spolecne/kod/planeta3d.js';
import { HVEZDY, RADA, DRAHY, barva } from './vypocet.js';

const NEJMIN = 0.013; // aby drobná hvězda na velkém pohledu úplně nezmizela
const jemne = (x) => { const q = Math.max(0, Math.min(1, x)); return q * q * (3 - 2 * q); }, mezi = (x, a, b) => jemne((x - a) / (b - a)), mix = (a, b, k) => a + (b - a) * k;
// střední čára hvězd vedle sebe, v poloměrech Slunce
export const MISTO = RADA.reduce((o, k, i) => { const r = HVEZDY[k].r, p = RADA[i - 1]; o[k] = i ? o[p] + HVEZDY[p].r + 1.35 * r : 0; return o; }, {});
// pět pohledů: na kterou hvězdu se díváme, jak je velká a kde stojí
const ZABER = [['sirius', 1.15 / 1.7, 0.85], ['arktur', 1.2 / 25, 0.85], ['rigel', 1.2 / 74, 0.85], ['betelgeuze', 1.3 / 700, 0.95], ['betelgeuze', 2.7 / 1118, 0]].map(([k, mira, x]) => ({ mira, stred: MISTO[k] - x / mira }));
export function zaber(z) { const i = Math.min(3, Math.floor(z)), k = z - i, a = ZABER[i], b = ZABER[i + 1], mira = Math.exp(mix(Math.log(a.mira), Math.log(b.mira), k)), w = Math.abs(1 / b.mira - 1 / a.mira) < 1e-9 ? k : (1 / mira - 1 / a.mira) / (1 / b.mira - 1 / a.mira); return { mira, stred: mix(a.stred, b.stred, w) }; }
// tři životy: poloměr v modelu a teplota v dospělosti a ve stáří, co zbude
export const ZIVOTY = { slunce: { r: 0.55, t: 5500, R: 1.5, T: 3200, zbyde: 'trpaslik' }, tezka: { r: 0.78, t: 21500, R: 1.62, T: 3400, zbyde: 'neutronova' }, nejtezsi: { r: 0.98, t: 30000, R: 1.7, T: 3400, zbyde: 'dira' } };
export const POMALU = 0.32, TEMPO = (s) => 0.02 + (POMALU - 0.02) * s ** 2; // otáčky modelu za sekundu; skutečné jsou mnohem rychlejší

export function vytvorModel(platno) {
  const M = zalozPlanetu(platno, {
    polomer: 1, barva: 0xffd766, mapa: '../slunce/data/slunce.webp', mista: {}, celo: [0, 0], vrstvy: [{ id: 'nic', r: 1, r0: 0, barva: 0x555555, jiste: true }], posuny: { nic: 0 }, rychlost: 1, srovnani: [], miraSrovnani: [1, 1],
    dalsi: {
      barvy: { smer: new Vector3(0, 0.1, 1), mira: [2.05, 2.2], pridej: 1, meze: [0.5, 1.2] },
      velikosti: { smer: new Vector3(0, 0.05, 1), mira: [1.75, 2.75], pridej: 0.5, meze: [0.6, 1.15], uhly: [1.1, 1.75] },
      zivot: { smer: new Vector3(0, 0.12, 1), mira: [2.15, 2.5], pridej: 1, meze: [0.5, 1.2] },
      pulsar: { smer: new Vector3(0, 0.2, 1), mira: [1.9, 2.3], pridej: 1, meze: [0.6, 1.2] },
    },
    ukaz(api, s) { ({ barvy: () => ukazBarvy(s), velikosti: () => ukazVelikosti(s), zivot: () => ukazZivot(s), pulsar: () => ukazPulsar(s) })[api.jaky()]?.(); },
    kontrola: () => ({ barvy: { barva: jedna.barvaTed(), cas: jedna.mat.uniforms.cas.value }, velikosti: Object.fromEntries(RADA.map((k) => [k, [hvezdy[k].g.position.x, hvezdy[k].r, hvezdy[k].g.visible]]).concat([['drahy', Object.values(kruhy).map((l) => [l.visible, l.scale.x])]])), zivot: { ...zivotTed, bodu: PO, mlha: mlha.material.opacity, dosah: mlhaDosah }, pulsar: { uhel: otaci.rotation.y, polomer: kulka.scale.x, kuzel: kuzely[0].material.uniforms.sila.value, jas: majak } }),
  }), { V, pohledy, kotvy, kamera } = M, v = new Vector3(), w = new Vector3();
  const lin = (t) => { const [r, g, b] = barva(t); return new Color().setRGB(r / 255, g / 255, b / 255, SRGBColorSpace); };

  // ---------- hvězda: zrnitý povrch, tmavší okraj a záře kolem ----------
  const zareObr = (() => { const c = document.createElement('canvas'), n = 256; c.width = c.height = n; const x = c.getContext('2d'), g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); for (const [k, a] of [[0, 1], [0.36, 0.95], [0.42, 0.5], [0.55, 0.2], [0.75, 0.055], [1, 0]]) g.addColorStop(k, `rgba(255,255,255,${a})`); x.fillStyle = g; x.fillRect(0, 0, n, n); return new CanvasTexture(c); })();
  const SUM = 'float h3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); } float s3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); } float vic(vec3 p) { return 0.5 * s3(p) + 0.3 * s3(p * 2.1 + 3.7) + 0.2 * s3(p * 4.3 + 9.1); }';
  function hvezda(rodic, zrno = 5, dilku = 96) {
    const g = V.skupina(rodic), mat = new ShaderMaterial({ transparent: true, uniforms: { barva: { value: new Color(1, 1, 1) }, cas: { value: 0 }, zrno: { value: zrno }, kryti: { value: 1 } },
      vertexShader: 'varying vec3 vN, vV, vP; void main() { vP = position; vec4 q = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -q.xyz; gl_Position = projectionMatrix * q; }',
      fragmentShader: `uniform vec3 barva; uniform float cas, zrno, kryti; varying vec3 vN, vV, vP; ${SUM}
        void main() { float mu = max(dot(normalize(vN), normalize(vV)), 0.0), n = vic(vP * zrno + vec3(0.0, cas * 0.12, cas * 0.07)), z = smoothstep(0.22, 0.78, n); vec3 c = barva * (0.78 + 0.32 * z) * (0.38 + 0.62 * pow(mu, 0.55)); c += vec3(1.0) * dot(barva, vec3(0.3, 0.5, 0.2)) * 0.16 * z * mu; gl_FragColor = vec4(c, kryti); 
        #include <colorspace_fragment>
        }` });
    const koule = new Mesh(new SphereGeometry(1, dilku, dilku / 2), mat), zare = new Sprite(new SpriteMaterial({ map: zareObr, blending: AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.8 })); g.add(koule, zare); zare.scale.setScalar(5.1); zare.renderOrder = -1; let r = 1, tt = 0;
    return { g, mat, koule, zare, get r() { return r; }, dej(rr, t, cas) { r = rr; g.scale.setScalar(rr); mat.uniforms.cas.value = cas; if (t !== tt) { mat.uniforms.barva.value.copy(lin(t)); zare.material.color.copy(mat.uniforms.barva.value).multiplyScalar(0.75); tt = t; } koule.rotation.y = cas * 0.06; }, barvaTed: () => { const c = mat.uniforms.barva.value.clone(); return c.getHex(SRGBColorSpace).toString(16).padStart(6, '0'); } };
  }

  const jedna = hvezda(pohledy.barvy, 15); const ukazBarvy = (s) => jedna.dej(1.25, s.t, s.cas);

  // ---------- hvězdy vedle sebe ve správném poměru ----------
  const hvezdy = Object.fromEntries(RADA.map((k) => [k, hvezda(pohledy.velikosti, HVEZDY[k].r > 100 ? 3.2 : 13, 64)])), kruhy = Object.fromEntries(Object.keys(DRAHY).map((k) => { const n = 160, p = new Float32Array((n + 1) * 3); for (let i = 0; i <= n; i++) p.set([Math.cos((i / n) * 2 * Math.PI), 0, Math.sin((i / n) * 2 * Math.PI)], i * 3); const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); const l = new Line(g, new LineBasicMaterial({ color: { zeme: 0x9fd0ff, mars: 0xffc09a, jupiter: 0xf0dcb8 }[k], transparent: true, depthTest: false })); l.rotation.x = 0.42; l.renderOrder = 5; pohledy.velikosti.add(l); return [k, l]; }));
  let zoom = { mira: 1, stred: 0 };
  function ukazVelikosti(s) {
    zoom = zaber(s.z); const cele = mezi(s.z, 3.25, 3.9);
    for (const k of RADA) { const h = hvezdy[k], r = HVEZDY[k].r * zoom.mira; h.dej(Math.max(r, NEJMIN), HVEZDY[k].t, s.cas); h.g.position.x = (MISTO[k] - zoom.stred) * zoom.mira; h.g.visible = Math.abs(h.g.position.x) < 6 + r && (k === 'betelgeuze' || cele < 0.5); h.mat.uniforms.kryti.value = k === 'betelgeuze' ? 1 - 0.45 * cele : 1; }
    for (const [k, l] of Object.entries(kruhy)) { l.visible = cele > 0; l.material.opacity = cele; l.scale.setScalar(DRAHY[k] * zoom.mira); l.position.x = hvezdy.betelgeuze.g.position.x; }
  }
  for (const k of RADA) kotvy[`h-${k}`] = () => v.set(hvezdy[k].g.position.x, -hvezdy[k].r * 0.92, 0);
  for (const [k, u] of [['zeme', 1.25], ['mars', 2.2], ['jupiter', 0.55]]) kotvy[`d-${k}`] = () => kruhy[k].localToWorld(v.set(Math.cos(u), 0, Math.sin(u)));
  M.hvezdaVidet = (k) => hvezdy[k].g.visible && (HVEZDY[k].r * zoom.mira > ({ arktur: 0.15, proxima: 0.096 }[k] || 0.05) || k === 'slunce') && !(k !== 'betelgeuze' && zoom.mira < ZABER[3].mira * 0.97) && Math.abs(hvezdy[k].g.position.x) < 2.7; M.drahaVidet = () => kruhy.zeme.material.opacity > 0.9 && kruhy.zeme.visible;

  // ---------- život hvězdy: mlhovina, hvězda, obr, konec ----------
  const Z = pohledy.zivot, ziva = hvezda(Z, 12), PO = 3000, sem = []; { let s = 5; const nah = () => (s = (s * 16807) % 2147483647) / 2147483647, g = () => Math.sqrt(-2 * Math.log(nah() + 1e-9)) * Math.cos(2 * Math.PI * nah());
    for (let i = 0; i < PO; i++) { const z = nah() * 2 - 1, u = nah() * 2 * Math.PI, q = Math.sqrt(1 - z * z), k = i % 5; const st = [[-1.1, 0.35, 0], [0.9, -0.3, 0.3], [0.1, 0.75, -0.3], [0.2, -0.7, 0], [0, 0, 0]][k]; sem.push({ d: [st[0] + g() * 0.62, st[1] + g() * 0.4, st[2] + g() * 0.5], n: [q * Math.cos(u), z, q * Math.sin(u)], f: nah(), k: 0.5 + 0.5 * Math.sin(u * 5 + z * 9) * Math.cos(z * 13 - u * 3) }); } }
  const tecka = (() => { const c = document.createElement('canvas'), n = 64; c.width = c.height = n; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(0.4, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); return new CanvasTexture(c); })();
  const mg = new BufferGeometry(); mg.setAttribute('position', new BufferAttribute(new Float32Array(PO * 3), 3)); mg.setAttribute('color', new BufferAttribute(new Float32Array(PO * 3), 3)); const mlha = new Points(mg, new PointsMaterial({ size: 0.16, map: tecka, vertexColors: true, transparent: true, depthWrite: false, blending: AdditiveBlending })); mlha.frustumCulled = false; Z.add(mlha);
  // měkké chomáče plynu, každý jde s jedním z bodů
  const chomace = Array.from({ length: 44 }, () => { const o = new Sprite(new SpriteMaterial({ map: tecka, blending: AdditiveBlending, depthWrite: false, transparent: true })); Z.add(o); return o; });
  const BARVY = { mlhovina: [[0.95, 0.32, 0.42], [0.35, 0.5, 1]], trpaslik: [[0.2, 0.85, 0.8], [1, 0.42, 0.2]], neutronova: [[1, 0.5, 0.2], [0.4, 0.7, 1]], dira: [[1, 0.45, 0.25], [0.65, 0.5, 1]] };
  const dira = V.koule(Z, 0.17, new MeshBasicMaterial({ color: 0x000000 }), 48), okraj = new Mesh(new TorusGeometry(0.225, 0.018, 12, 80), new MeshBasicMaterial({ color: 0xffc27a, transparent: true })), zablesk = new Sprite(new SpriteMaterial({ map: zareObr, blending: AdditiveBlending, depthWrite: false, transparent: true, color: 0xfff1d6 })); Z.add(okraj, zablesk);
  let zivotTed = {}, mlhaDosah = 0;
  function ukazZivot(s) {
    const L = ZIVOTY[s.typ], c = s.c, roste = mezi(c, 1.1, 2), rodi = mezi(c, 0.45, 1), kon = Math.max(0, c - 2), mala = L.zbyde === 'trpaslik', sbal = mala ? mezi(kon, 0.1, 0.9) : mezi(kon, 0.1, 0.2), zbylo = mala ? 0.075 : 0.05;
    const r = kon ? mix(L.R, zbylo, sbal) : mix(L.r * (0.25 + 0.75 * rodi), L.R, roste), t = kon ? (mala ? mix(L.T, 10000, sbal ** 2) : sbal > 0.5 ? 28000 : L.T) : mix(mix(3000, L.t, rodi), L.T, roste ** 0.4);
    ziva.dej(r, t, s.cas); ziva.g.visible = c > 0.45 && !(L.zbyde === 'dira' && sbal > 0.9); ziva.zare.scale.setScalar(5.1 * (kon ? 1 + (mala ? 0.8 : 1.6) * sbal : 1)); ziva.zare.material.opacity = 0.8 * (c < 1 ? rodi : 1);
    const blesk = mala || !kon ? 0 : mezi(kon, 0.1, 0.2) * (1 - mezi(kon, 0.2, 0.75)); zablesk.visible = blesk > 0; zablesk.material.opacity = blesk; zablesk.scale.setScalar(3.2 + 3.4 * mezi(kon, 0.1, 0.6));
    // body: nejdřív mlhovina, která padá do středu, na konci odhozený plyn
    const p = mg.attributes.position, q = mg.attributes.color, pad = mezi(c, 0, 1), ven = kon ? (mala ? mix(L.R * 0.8, 1.75, mezi(kon, 0.05, 1)) : mix(0.3, 2.15, Math.min(1, Math.max(0, (kon - 0.12) / 0.88)) ** 0.45)) : 0, [a, b] = BARVY[kon ? L.zbyde : 'mlhovina']; mlhaDosah = 0;
    mlha.visible = c < 0.98 || kon > 0; mlha.material.opacity = kon ? 0.75 * mezi(kon, 0.08, 0.3) * Math.min(1, (ven / 1.5) ** 2) : 0.85 * (1 - 0.8 * mezi(c, 0.15, 0.75)) * (1 - mezi(c, 0.6, 0.98)); if (mlha.visible) {
      for (let i = 0; i < PO; i++) { const o = sem[i], u = s.cas * 0.05 + pad * (1.5 + 2.5 * o.f), cs = Math.cos(u), sn = Math.sin(u); let x, y, z; if (kon) { const d = ven * (mala ? 0.8 + 0.28 * o.k + 0.06 * o.f : 0.45 + 0.6 * o.k * (0.6 + 0.4 * o.f)); x = o.n[0] * d; y = o.n[1] * d * (mala ? 0.82 : 0.9); z = o.n[2] * d; } else { const d = (1 - pad) ** (0.6 + o.f * 0.8) + 0.18 * pad; x = o.d[0] * d; y = o.d[1] * d * (1 - 0.5 * pad); z = o.d[2] * d; } p.setXYZ(i, x * cs + z * sn, y, z * cs - x * sn); mlhaDosah += Math.hypot(x, y, z) / PO; const m = kon ? (mala ? o.k : o.f) : jemne((o.d[0] + o.d[1]) * 0.4 + 0.5), j = 0.3 + 0.7 * o.f * o.f; q.setXYZ(i, mix(a[0], b[0], m) * j, mix(a[1], b[1], m) * j, mix(a[2], b[2], m) * j); }
      p.needsUpdate = q.needsUpdate = true;
    }
    chomace.forEach((o, i) => { const j = i * 67 + 3, f = 0.3 + 0.7 * sem[j].f ** 2; o.visible = mlha.visible; o.position.fromBufferAttribute(p, j); o.material.color.setRGB(q.getX(j) / f, q.getY(j) / f, q.getZ(j) / f); o.scale.setScalar(kon ? 0.75 : 1.7 - 1.1 * pad); o.material.opacity = mlha.material.opacity * (kon ? 0.16 : 0.2); });
    if (blesk > 0.35) ziva.g.visible = false;
    dira.visible = okraj.visible = L.zbyde === 'dira' && sbal > 0.9 && blesk < 0.35; okraj.quaternion.copy(kamera.quaternion);
    zivotTed = { r, t: Math.round(t), hvezda: ziva.g.visible, dira: dira.visible, blesk };
  }
  kotvy['c-stred'] = () => v.set(0, -Math.max(0.1, ziva.g.visible ? ziva.r * 0.9 : 0.2), 0); kotvy['c-plyn'] = () => { const e = v.setFromMatrixColumn(kamera.matrixWorld, 0), n = w.setFromMatrixColumn(kamera.matrixWorld, 1); return e.multiplyScalar(-1.15).addScaledVector(n, 0.85); };

  // ---------- jádro se zhroutí a roztočí: pulsar ----------
  const P = pohledy.pulsar, otaci = V.skupina(P), kulka = V.koule(otaci, 1, new ShaderMaterial({ uniforms: { cas: { value: 0 } }, vertexShader: 'varying vec3 vN, vV, vP; void main() { vP = position; vec4 q = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -q.xyz; gl_Position = projectionMatrix * q; }', fragmentShader: `varying vec3 vN, vV, vP; ${SUM} void main() { float mu = max(dot(normalize(vN), normalize(vV)), 0.0), n = vic(vP * 9.0), m = smoothstep(0.9, 0.97, abs(dot(normalize(vP), vec3(${Math.sin(1.2).toFixed(5)}, ${Math.cos(1.2).toFixed(5)}, 0.0)))); vec3 c = mix(vec3(0.42, 0.6, 0.95), vec3(0.75, 0.88, 1.0), smoothstep(0.25, 0.75, n)) * (0.3 + 0.7 * mu); c = mix(c, vec3(1.0, 0.85, 0.5), m); gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
        }` }), 64), magnet = V.skupina(otaci); magnet.rotation.z = -1.2; // magnetická osa míří jinam než osa otáčení
  const kuzelMat = () => new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending, uniforms: { sila: { value: 0 } }, vertexShader: 'varying float vD; varying vec3 vN, vV; void main() { vD = uv.y; vec4 q = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -q.xyz; gl_Position = projectionMatrix * q; }', fragmentShader: 'uniform float sila; varying float vD; varying vec3 vN, vV; void main() { float k = abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(vec3(0.55, 0.78, 1.0) * sila * 0.55 * pow(1.0 - vD, 1.4) * smoothstep(0.0, 0.7, k), 1.0); }' });
  const kuzely = [1, -1].map((z) => { const g = new CylinderGeometry(0.55, 0.05, 3.6, 48, 1, true); g.translate(0, 1.8, 0); const m = new Mesh(g, kuzelMat()); if (z < 0) m.rotation.x = Math.PI; magnet.add(m); return m; });
  const osa = [1, -1].map((z) => { const m = new Mesh(new CylinderGeometry(0.012, 0.012, 1, 8), new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 })); P.add(m); m.userData.z = z; return m; });
  const cary = []; for (const L of [2.3, 3.6]) for (let i = 0; i < 8; i++) { const n = 60, a = Math.asin(Math.sqrt(1 / L)), p = new Float32Array((n + 1) * 3), f = (i / 8) * 2 * Math.PI; for (let j = 0; j <= n; j++) { const u = a + ((Math.PI - 2 * a) * j) / n, r = L * Math.sin(u) ** 2; p.set([r * Math.sin(u) * Math.cos(f), r * Math.cos(u), r * Math.sin(u) * Math.sin(f)], j * 3); } const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); const l = new Line(g, new LineBasicMaterial({ color: 0x7fb4ff, transparent: true, opacity: 0.4 })); magnet.add(l); cary.push(l); }
  let majak = 0;
  function ukazPulsar(s) {
    const r = mix(1.25, 0.34, jemne(s.s)); otaci.rotation.y = s.uhel; kulka.scale.setScalar(r); for (const m of osa) { m.position.y = m.userData.z * (r + 0.28); m.scale.y = 0.56; } for (const l of cary) { l.scale.setScalar(r); l.visible = s.maj > 0.02; l.material.opacity = 0.4 * s.maj; } for (const k of kuzely) { k.material.uniforms.sila.value = s.maj; k.visible = s.maj > 0.02; }
    otaci.updateMatrixWorld(); w.set(0, 1, 0).applyQuaternion(magnet.getWorldQuaternion(magnet.quaternion.clone())); v.copy(kamera.position).normalize(); majak = s.maj * mezi(Math.abs(w.dot(v)), 0.93, 0.99);
  }
  kotvy['p-kulka'] = () => v.set(0, -kulka.scale.x * 0.92, 0); kotvy['p-osa'] = () => v.set(0, kulka.scale.x + 0.5, 0);
  M.majak = () => majak;
  return M;
}
