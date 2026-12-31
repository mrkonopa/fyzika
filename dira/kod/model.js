import { Mesh, Vector3, Color, Line, Group, Sprite, SpriteMaterial, BufferGeometry, BufferAttribute, SphereGeometry, PlaneGeometry, MeshBasicMaterial, LineBasicMaterial, ShaderMaterial, PointLight, DataTexture, CanvasTexture, DataUtils, RGFormat, RedFormat, HalfFloatType, LinearFilter, RepeatWrapping, ClampToEdgeWrapping, AdditiveBlending, DoubleSide } from 'three';
import { zalozPlanetu } from '../../spolecne/kod/planeta3d.js';
import { draha, uhelStinu, uhelRadku, SLOUPCU, RADKU, UVNITR, VENKU, FI, NEJ, DISK, KRIT, HVEZDY, misto, SRAZKA, cvrkot, polomer, GM } from './vypocet.js';

const jemne = (x) => { const q = Math.max(0, Math.min(1, x)); return q * q * (3 - 2 * q); }, mezi = (x, a, b) => jemne((x - a) / (b - a)), mix = (a, b, k) => a + (b - a) * k;
export const RS = 0.3; // poloměr díry v modelu
export const SKALA = 5.2; // kolik dílků modelu má jedna oblouková vteřina ve středu Galaxie
// dvě díry před srážkou: skutečná vzdálenost z Keplerova zákona, čas do srážky v sekundách
const HM = (SRAZKA.m1 + SRAZKA.m2) * 1.09;
export const ZACATEK = cvrkot.zbyva(35), KONEC = 0.035;
export const rozestup = (zbyva) => Math.cbrt((GM * HM) / (Math.PI * cvrkot.kmitocet(Math.max(zbyva, 1e-5))) ** 2);
export const DOTYK = polomer(SRAZKA.m1 * 1.09) + polomer(SRAZKA.m2 * 1.09), SPLYNE = (() => { let a = 1e-5, b = ZACATEK; for (let i = 0; i < 50; i++) { const c = (a + b) / 2; if (rozestup(c) > DOTYK) b = c; else a = c; } return b; })(); // kdy se obě díry dotknou
export const obehy = (zbyva) => 0.8 * cvrkot.kmitocet(zbyva) * zbyva; // kolik oběhů ještě zbývá (kmitů vln je dvakrát tolik)

export function vytvorModel(platno) {
  const M = zalozPlanetu(platno, {
    polomer: 1, barva: 0x2a4a80, mapa: '../zeme/data/zeme.webp', mista: {}, celo: [0, 0], vrstvy: [{ id: 'nic', r: 1, r0: 0, barva: 0x555555, jiste: true }], posuny: { nic: 0 }, rychlost: 1, srovnani: [], miraSrovnani: [1, 1],
    dalsi: {
      vzhled: { smer: new Vector3(0, 0.17, 1), mira: [1.75, 3.05], pridej: 0.5, meze: [0.55, 1.6], uhly: [0.35, Math.PI - 0.35] },
      vysavac: { smer: new Vector3(0, 0.42, 1), mira: [1.55, 2.75], pridej: 1, meze: [0.5, 1.3], okoli: 0.05 },
      stred: { smer: new Vector3(0, 0, 1), mira: [2.05, 2.1], cil: [-0.15, 0.4, 0], pridej: 1, meze: [0.35, 1.4] },
      vlny: { smer: new Vector3(0, 0.62, 1), mira: [1.75, 2.9], pridej: 1, meze: [0.5, 1.25], uhly: [0.12, Math.PI / 2 - 0.08] },
    },
    ukaz(api, s) { for (const o of V.scena.children) if (o.isPoints) o.visible = api.jaky() !== 'vzhled'; /* u díry má vlastní, ohnuté hvězdy */ ({ vzhled: () => ukazVzhled(s), vysavac: () => ukazVysavac(s), stred: () => ukazStred(s), vlny: () => ukazVlny(s) })[api.jaky()]?.(); },
    kontrola: () => ({ vzhled: { D: posl.D, k: posl.k, stin: mat.uniforms.ak.value, cas: mat.uniforms.cas.value }, vysavac: { slunce: sl.scale.x, svetlo: lampa.intensity, dira: cerna.visible, zeme: zem.position.toArray(), draha: zem.position.length() }, stred: Object.fromEntries(Object.entries(tecky).map(([k, t]) => [k, t.position.toArray()])), vlny: { a: koule[0].position.distanceTo(koule[1].position), uhel: vlnyUhel, jedna: spolu.visible, vyska: vlnaMat.uniforms.sila.value } }),
  }), { V, pohledy, kotvy, kamera } = M, v = new Vector3(), w = new Vector3(), e1 = new Vector3(), e2 = new Vector3();

  // ---------- černá díra: pro každý bod obrazu se dopočítá, odkud k oku přiletělo světlo ----------
  // opakující se šum pro plyn
  const sum = (() => { const n = 256, d = new Uint8Array(n * n); let s = 11; const nah = () => (s = (s * 16807) % 2147483647) / 2147483647, p = new Float32Array(n * n); let nej = 0;
    for (let o = 0; o < 5; o++) { const m = 4 << o, g = Float32Array.from({ length: m * m }, nah), a = 0.6 ** o; nej += a; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const fx = (x / n) * m, fy = (y / n) * m, i = Math.floor(fx), j = Math.floor(fy), u = jemne(fx - i), q = jemne(fy - j), b = (e, f) => g[(f % m) * m + (e % m)]; p[y * n + x] += a * mix(mix(b(i, j), b(i + 1, j), u), mix(b(i, j + 1), b(i + 1, j + 1), u), q); } }
    for (let i = 0; i < n * n; i++) d[i] = 255 * Math.max(0, Math.min(1, (p[i] / nej - 0.5) * 2 + 0.5)); const t = new DataTexture(d, n, n, RedFormat); t.wrapS = t.wrapT = RepeatWrapping; t.minFilter = t.magFilter = LinearFilter; t.needsUpdate = true; return t; })();
  const cisla = new Uint16Array(SLOUPCU * RADKU * 2), tab = new DataTexture(cisla, SLOUPCU, RADKU, RGFormat, HalfFloatType); tab.wrapS = tab.wrapT = ClampToEdgeWrapping; tab.minFilter = tab.magFilter = LinearFilter;
  const posl = { D: 0, k: -1 };
  function prepocti(D, k) {
    if (Math.abs(D / posl.D - 1) < 0.002 && k === posl.k) return; posl.D = D; posl.k = k; const a = uhelStinu(D, k), F = DataUtils.toHalfFloat;
    for (let i = 0; i < RADKU; i++) { const al = i === UVNITR - 1 ? a * 0.99999 : i === UVNITR ? a * 1.00001 : uhelRadku(i, a), f = draha(al, D, k, (j, u) => { cisla[2 * (i * SLOUPCU + j)] = F(u); }), o = f ? f - Math.PI + al : 0; for (let j = 0; j < SLOUPCU; j++) cisla[2 * (i * SLOUPCU + j) + 1] = F(o); }
    tab.needsUpdate = true; mat.uniforms.ak.value = a; mat.uniforms.D.value = D; mat.uniforms.b.value = D / Math.sqrt(1 - k / D);
  }
  const mat = new ShaderMaterial({
    depthWrite: false, depthTest: false, uniforms: { tab: { value: tab }, sum: { value: sum }, ak: { value: 0.1 }, D: { value: 25 }, b: { value: 25 }, cas: { value: 0 }, oko: { value: new Vector3() }, zpet: { value: null }, svet: { value: null }, disk: { value: 1 } },
    vertexShader: 'uniform mat4 zpet, svet; varying vec3 vS; void main() { vec4 q = zpet * vec4(position.xy, 0.0, 1.0); vS = mat3(svet) * (q.xyz / q.w); gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `uniform sampler2D tab, sum; uniform float ak, D, b, cas, disk; uniform vec3 oko; varying vec3 vS;
      const float PI = 3.14159265, FI = ${FI.toFixed(6)}, NEJ = ${NEJ.toFixed(3)}, S = ${SLOUPCU}.0, RI = ${UVNITR}.0, RO = ${VENKU}.0, R0 = ${DISK[0].toFixed(1)}, R1 = ${DISK[1].toFixed(1)};
      vec2 cti(float a, float f) { float r = a < ak ? (RI - 1.0) * (1.0 - pow(max(0.0, 1.0 - a / ak), 1.0 / 3.0)) : RI + (RO - 1.0) * pow(clamp((a - ak) / (NEJ - ak), 0.0, 1.0), 1.0 / 3.0); return texture2D(tab, vec2((clamp(f / FI, 0.0, 1.0) * (S - 1.0) + 0.5) / S, (r + 0.5) / (RI + RO))).rg; }
      float h3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float hvezdy(vec3 d, float n, float kolik) { vec3 p = d * n, i = floor(p), f = fract(p) - 0.5; float h = h3(i); if (h < kolik) return 0.0; vec3 o = (vec3(h3(i + 3.1), h3(i + 7.7), h3(i + 13.3)) - 0.5) * 0.6; float q = length(f - o); return smoothstep(0.17, 0.02, q) * (0.35 + 0.65 * h3(i + 21.0)); }
      vec3 nebe(vec3 d) { vec3 n = normalize(vec3(0.35, 0.86, 0.36)); float l = dot(d, n), u = atan(d.z, d.x) / (2.0 * PI), m = texture2D(sum, vec2(u * 3.0, l * 0.9 + 0.3)).r, z = texture2D(sum, vec2(u * 6.0 + 0.4, l * 2.0)).r; float pas = exp(-l * l * 22.0);
        return vec3(0.0022, 0.0040, 0.0105) + pas * (0.02 + 0.13 * m * m * smoothstep(0.25, 0.75, z)) * mix(vec3(0.55, 0.62, 1.0), vec3(1.0, 0.75, 0.55), m) + vec3(0.92, 0.95, 1.0) * (hvezdy(d, 38.0, 0.985) * 1.1 + hvezdy(d + 5.0, 74.0, 0.982 - 0.03 * pas) * 0.55); }
      vec3 zar(float t) { return mix(mix(vec3(0.42, 0.035, 0.005), vec3(1.0, 0.27, 0.045), smoothstep(0.25, 0.62, t)), mix(vec3(1.0, 0.72, 0.36), vec3(0.95, 0.97, 1.0), smoothstep(0.95, 1.45, t)), smoothstep(0.58, 0.98, t)); }
      float plyn(float r, float psi, float t, float o) { float q = psi - t * 1.9 * pow(r, -1.5) * 3.0; return texture2D(sum, vec2(q / (2.0 * PI) * 2.0 + o, r * 0.21 + o * 1.7)).r * 0.65 + texture2D(sum, vec2(q / (2.0 * PI) * 5.0 + o, r * 0.62)).r * 0.35; }
      void main() {
        vec3 d = normalize(vS), a1 = oko / length(oko); float c = dot(d, -a1); vec3 p = d + c * a1; float s = length(p), a = atan(s, c); vec3 a2 = p / max(s, 1e-6);
        float ven = smoothstep(-0.8, 0.8, (a - ak) / max(fwidth(a), 1e-6)), f0 = atan(-a1.y, a2.y); if (f0 < 0.0) f0 += PI; vec3 barva = vec3(0.0); float zbyva = 1.0, L = b * sin(a) * -(a1.z * a2.x - a1.x * a2.z);
        for (int i = 0; i < 3; i++) { float f = f0 + float(i) * PI; float u = cti(a, f).r; if (u > 0.98) break; if (u < 0.02) { if (u < 0.0) break; continue; } float r = 1.0 / u; if (r < R0 || r > R1) continue;
          vec3 q = r * (cos(f) * a1 + sin(f) * a2); float psi = atan(-q.z, q.x), om = 0.70711 * pow(r, -1.5), g = sqrt(1.0 - 1.5 / r) / (1.0 - om * L), F = pow(R0 / r, 3.0) * (1.0 - sqrt(R0 / r)) / 0.0567, T = pow(F, 0.25);
          float t1 = mod(cas, 36.0), t2 = mod(cas + 18.0, 36.0), n = mix(plyn(r, psi, t1, 0.0), plyn(r, psi, t2, 0.37), abs(1.0 - t1 / 18.0)); float kryje = smoothstep(R1, R1 - 4.5, r) * smoothstep(R0, R0 + 0.25, r) * (0.8 + 0.2 * smoothstep(0.25, 0.7, n)) * disk;
          vec3 z = zar(T * g * 1.02) * pow(F, 0.42) * pow(g, 3.0) * (0.35 + 1.25 * n * n + 0.3 * n) * 2.6; barva += zbyva * kryje * z; zbyva *= 1.0 - kryje * 0.97; }
        float fi = PI - a + cti(max(a, ak * 1.0001), 0.0).g; if (ven > 0.0) barva += zbyva * ven * nebe(cos(fi) * a1 + sin(fi) * a2);
        gl_FragColor = vec4(1.0 - exp(-barva * 1.5), 1.0);
        #include <colorspace_fragment>
      }` });
  const plocha = (() => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); const m = new Mesh(g, mat); m.frustumCulled = false; m.renderOrder = -5; pohledy.vzhled.add(m); return m; })();
  mat.uniforms.zpet.value = kamera.projectionMatrixInverse; mat.uniforms.svet.value = kamera.matrixWorld;
  plocha.onBeforeRender = () => { mat.uniforms.oko.value.copy(kamera.position).divideScalar(RS); prepocti(kamera.position.length() / RS, posl.chci); };
  function ukazVzhled(s) { posl.chci = s.ohyb; mat.uniforms.cas.value = s.cas; mat.uniforms.oko.value.copy(kamera.position).divideScalar(RS); prepocti(kamera.position.length() / RS, s.ohyb); }
  // kde na obraze je vidět kus disku ve vzdálenosti r, když se díváme od středu díry směrem chi (0 = doprava, 90° = nahoru)
  const rada = new Float32Array(SLOUPCU);
  function vidim(r, chi, o) {
    kamera.updateMatrixWorld(); e1.copy(kamera.position).normalize(); v.setFromMatrixColumn(kamera.matrixWorld, 0); w.setFromMatrixColumn(kamera.matrixWorld, 1); e2.copy(v).multiplyScalar(Math.cos(chi)).addScaledVector(w, Math.sin(chi)); e2.addScaledVector(e1, -e2.dot(e1)).normalize();
    let f = Math.atan2(-e1.y, e2.y); if (f < 0) f += Math.PI; const D = kamera.position.length() / RS, k = s0().ohyb, j = Math.min(SLOUPCU - 1.001, (f / FI) * (SLOUPCU - 1)), i = Math.floor(j); let a = 0.001, b = NEJ;
    for (let q = 0; q < 26; q++) { const c = (a + b) / 2; draha(c, D, k, (n, u) => { rada[n] = u; }); if (rada[i] + (rada[i + 1] - rada[i]) * (j - i) > 1 / r) a = c; else b = c; }
    return o.copy(kamera.position).addScaledVector(e1, -kamera.position.length() * Math.cos(a)).addScaledVector(e2, kamera.position.length() * Math.sin(a));
  }
  const s0 = () => ({ ohyb: posl.chci ?? 1 }), bod = new Vector3();
  kotvy['d-stin'] = () => { kamera.updateMatrixWorld(); return bod.setFromMatrixColumn(kamera.matrixWorld, 1).multiplyScalar(kamera.position.length() * Math.tan(uhelStinu(kamera.position.length() / RS, s0().ohyb)) * 0.55); };
  kotvy['d-disk'] = () => vidim(9.3, -0.2, bod); kotvy['d-zadni'] = () => vidim(5.4, Math.PI / 2 - 0.25, bod); kotvy['d-letik'] = () => vidim(5, Math.PI + 0.02, bod);
  M.vidim = vidim;

  // ---------- Slunce, nebo černá díra stejné hmotnosti ----------
  const tecka = (() => { const c = document.createElement('canvas'), n = 128; c.width = c.height = n; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); for (const [k, a] of [[0, 1], [0.36, 0.9], [0.44, 0.45], [0.6, 0.16], [1, 0]]) g.addColorStop(k, `rgba(255,255,255,${a})`); x.fillStyle = g; x.fillRect(0, 0, n, n); return new CanvasTexture(c); })();
  const zare = (barva, o = 1) => new Sprite(new SpriteMaterial({ map: tecka, color: barva, blending: AdditiveBlending, depthWrite: false, transparent: true, opacity: o }));
  const kruznice = (rodic, body, barva, o = 0.6) => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(Float32Array.from(body.flat()), 3)); const l = new Line(g, new LineBasicMaterial({ color: barva, transparent: true, opacity: o })); rodic.add(l); return l; };
  const SVIT = 13, Y = pohledy.vysavac, sl = new Group(), lampa = new PointLight(0xfff3d6, SVIT, 0, 1.2), slKoule = V.koule(sl, 0.52, V.obrazek('../slunce/data/slunce.webp', new MeshBasicMaterial({ color: 0xffd766 })), 64), slZare = zare(0xffc861, 0.7); slZare.scale.setScalar(2.9); sl.add(slZare); Y.add(sl, lampa);
  const cerna = V.koule(Y, 0.05, new MeshBasicMaterial({ color: 0x000000 }), 32), lem = zare(0x9db4dd, 0.5); lem.scale.setScalar(0.3); lem.renderOrder = -1; Y.add(lem);
  const DR = 2.15, zem = V.koule(Y, 0.17, V.obrazek('../zeme/data/zeme.webp', V.latka(0x2a4a80)), 48); kruznice(Y, Array.from({ length: 161 }, (_, i) => [DR * Math.cos((i / 80) * Math.PI), 0, DR * Math.sin((i / 80) * Math.PI)]), 0x7f97c4);
  function ukazVysavac(s) {
    const k = jemne(s.zmena); sl.scale.setScalar(Math.max(0.001, 1 - k)); sl.visible = k < 0.985; slKoule.rotation.y = s.cas * 0.1; lampa.intensity = SVIT * (1 - k); cerna.visible = lem.visible = k > 0.9;
    const u = s.let * 2 * Math.PI; zem.position.set(DR * Math.cos(u), 0, -DR * Math.sin(u)); zem.rotation.y = s.cas * 1.5;
  }
  kotvy['y-stred'] = () => bod.set(0, -Math.max(0.05, 0.5 * sl.scale.x), 0); kotvy['y-zeme'] = () => bod.copy(zem.position).setY(-0.16);

  // ---------- hvězdy kolem středu Galaxie ve skutečných drahách ----------
  const Q = pohledy.stred, naObloze = (p, o) => o.set(-p.x * SKALA, p.y * SKALA, -p.z * SKALA), BARVY = { s2: 0xffd23f, s38: 0xff9d7a, s55: 0x8fd0ff, s9: 0x9fb4e6, s12: 0xb7a4e8, s13: 0x86d6b2, s14: 0xd7a7c9 }, tecky = {};
  for (const k of Object.keys(HVEZDY)) { const jas = k === 's2'; kruznice(Q, Array.from({ length: 301 }, (_, i) => naObloze(misto(k, 0, (i / 150) * Math.PI), v).toArray()), BARVY[k], jas ? 0.95 : 0.38); const g = V.skupina(Q); V.koule(g, jas ? 0.05 : 0.032, new MeshBasicMaterial({ color: 0xffffff }), 24); const z = zare(BARVY[k], 0.9); z.scale.setScalar(jas ? 0.42 : 0.26); g.add(z); tecky[k] = g; }
  const diraS = V.koule(Q, 0.022, new MeshBasicMaterial({ color: 0x000000 }), 24), lemS = zare(0xffb066, 0.75); lemS.scale.setScalar(0.16); lemS.renderOrder = -1; Q.add(lemS);
  function ukazStred(s) { for (const [k, g] of Object.entries(tecky)) naObloze(misto(k, s.rok), g.position); diraS.visible = lemS.visible = s.dira; }
  kotvy['s-dira'] = () => bod.set(0, 0, 0); kotvy['s-s2'] = () => bod.copy(tecky.s2.position);

  // ---------- srážka dvou děr a vlny prostoru ----------
  const W = pohledy.vlny, MM = 1.5 / rozestup(ZACATEK), rr = [SRAZKA.m1, SRAZKA.m2].map((m) => polomer(m * 1.09) * MM), RV = 5.4, VLNA = 1.15; // 1,5 dílku = vzdálenost děr na začátku; vlny jsou zhuštěné
  const koule = rr.map((r) => { const m = V.koule(W, r, new MeshBasicMaterial({ color: 0x000000 }), 48), z = zare(0xffb066, 0.8); z.scale.setScalar(r * 5.2); z.renderOrder = -1; m.add(z); return m; }), spolu = V.koule(W, polomer(SRAZKA.zbude * 1.09) * MM, new MeshBasicMaterial({ color: 0x000000 }), 48), spoluZ = zare(0xffb066, 0.8); spoluZ.scale.setScalar(rr[0] * 8.4); spoluZ.renderOrder = -1; spolu.add(spoluZ);
  const N = 256, fazeT = new DataTexture(new Uint16Array(N * 2), N, 1, RGFormat, HalfFloatType); fazeT.minFilter = fazeT.magFilter = LinearFilter;
  const vlnaMat = new ShaderMaterial({ side: DoubleSide, transparent: true, uniforms: { faze: { value: fazeT }, sila: { value: 0.16 }, d1: { value: new Vector3() }, d2: { value: new Vector3() } },
    vertexShader: `uniform sampler2D faze; uniform float sila; uniform vec3 d1, d2; varying vec2 vP; varying float vH, vR; void main() { vec3 p = position; float r = length(p.xz), a = atan(-p.z, p.x); vec2 q = texture2D(faze, vec2(r / ${RV.toFixed(2)}, 0.5)).rg; float h = dot(q, vec2(cos(2.0 * a), sin(2.0 * a))) * smoothstep(0.35, 1.3, r) / sqrt(0.6 + r); vH = h; vR = r / ${(RV - 0.3).toFixed(2)}; vP = p.xz; p.y = h * sila * 2.2 - 0.11 / (0.24 + distance(p.xz, d1.xz)) - 0.11 / (0.24 + distance(p.xz, d2.xz)) - 0.1; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,
    fragmentShader: `varying vec2 vP; varying float vH, vR; void main() { if (vR > 1.0) discard; vec2 g = abs(fract(vP * 3.0 - 0.5) - 0.5) / fwidth(vP * 3.0); float cara = 1.0 - min(min(g.x, g.y), 1.0), k = clamp(vH * 0.9, -1.0, 1.0); vec3 z = mix(vec3(0.016, 0.034, 0.085), k > 0.0 ? vec3(0.2, 0.42, 0.95) : vec3(0.004, 0.007, 0.02), pow(abs(k), 0.7)); gl_FragColor = vec4(mix(z, vec3(0.5, 0.62, 0.85), cara * 0.28), smoothstep(1.0, 0.75, vR));
      #include <colorspace_fragment>
    }` });
  { const g = new PlaneGeometry(2 * RV, 2 * RV, 240, 240); g.rotateX(-Math.PI / 2); const m = new Mesh(g, vlnaMat); m.frustumCulled = false; m.renderOrder = -2; W.add(m); }
  let vlnyUhel = 0;
  // fáze a síla vln, které vyšly v čase „zbývá“; po srážce rychle utichnou
  const stopa = (z) => { const zz = Math.max(z, SPLYNE), f0 = cvrkot.kmitocet(SPLYNE), po = Math.max(0, SPLYNE - z); return [2 * 2 * Math.PI * (obehy(ZACATEK) - obehy(zz)) + 2 * Math.PI * f0 * po, (cvrkot.kmitocet(zz) / f0) ** 0.6667 * Math.exp(-po / 0.006)]; };
  function ukazVlny(s) {
    const z = s.zbyva, [f] = stopa(z), a = rozestup(Math.max(z, SPLYNE)) * MM, jedna = z <= SPLYNE, m = SRAZKA.m1 + SRAZKA.m2; vlnyUhel = f / 2; const c = Math.cos(f / 2), n = Math.sin(f / 2);
    koule[0].position.set((a * SRAZKA.m2 * c) / m, 0, (-a * SRAZKA.m2 * n) / m); koule[1].position.set((-a * SRAZKA.m1 * c) / m, 0, (a * SRAZKA.m1 * n) / m); koule[0].visible = koule[1].visible = !jedna; spolu.visible = jedna;
    vlnaMat.uniforms.d1.value.copy(jedna ? v.set(0, 0, 0) : koule[0].position); vlnaMat.uniforms.d2.value.copy(jedna ? v.set(0, 0, 0) : koule[1].position);
    const F = DataUtils.toHalfFloat, d = fazeT.image.data; for (let i = 0; i < N; i++) { const [q, h] = stopa(z + ((i / (N - 1)) * RV * VLNA * ZACATEK) / 6); d[2 * i] = F(h * Math.cos(q)); d[2 * i + 1] = F(h * Math.sin(q)); } fazeT.needsUpdate = true;
  }
  kotvy['w-diry'] = () => bod.copy((spolu.visible ? spolu : koule[0]).position).setY(spolu.visible ? rr[0] * 1.4 : rr[0]); kotvy['w-vlny'] = () => bod.set(-2.3, -0.1, 1.2);
  return M;
}
