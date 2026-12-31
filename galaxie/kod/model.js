import { Points, Vector3, Color, BufferGeometry, BufferAttribute, ShaderMaterial, AdditiveBlending, NormalBlending, Line, LineBasicMaterial, MeshBasicMaterial } from 'three';
import { zalozPlanetu } from '../../spolecne/kod/planeta3d.js';
import { KPC, R0, VZOR, SKLON, RAMENO0, PRICKA, DRAHA, otocka, vzor, rameno, poloha, srazka, SNIMKU } from './vypocet.js';

export const K = 0.13; // jeden kiloparsek v modelu
const rad = Math.PI / 180, jemne = (x) => { const q = Math.max(0, Math.min(1, x)); return q * q * (3 - 2 * q); }, mix = (a, b, k) => a + (b - a) * k;
const UHEL = 28, UHEL_ZE_ZEME = 58; // zorný úhel kamery
export const HVEZDA = { r: 5, b: 62 * rad }; // hvězda blíž středu, na které je vidět průlet ramenem

const nahoda = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

export function vytvorModel(platno) {
  const M = zalozPlanetu(platno, {
    polomer: 1, barva: 0x2a4a80, mapa: '../zeme/data/zeme.webp', mista: {}, celo: [0, 0], vrstvy: [{ id: 'nic', r: 1, r0: 0, barva: 0x555555, jiste: true }], posuny: { nic: 0 }, rychlost: 1, srovnani: [], miraSrovnani: [1, 1],
    dalsi: {
      shora: { smer: new Vector3(0, 1, 0.42), mira: [2.0, 2.5], pridej: 0.6, meze: [0.3, 1.4] },
      zboku: { smer: new Vector3(1, 0.035, 0), mira: [1.4, 2.5], pridej: 0.4, meze: [0.3, 1.3] },
      pruh: { smer: new Vector3(0, 1, 0.42), mira: [2.0, 2.5], pridej: 0.6 },
      obeh: { smer: new Vector3(0, 1, 0.3), mira: [2.0, 2.4], pridej: 0.6, meze: [0.35, 1.4] },
      srazka: { smer: new Vector3(0, 0.75, 1), mira: [1.75, 3.5], pridej: 0.6, meze: [0.35, 1.5] },
    },
    ukaz(api, s) { const p = api.jaky(); for (const o of V.scena.children) if (o.isPoints) o.visible = p !== 'pruh'; if (['shora', 'zboku', 'pruh', 'obeh'].includes(p)) ukazGalaxii(p, s); if (p === 'pruh') priletej(s); if (p === 'srazka') ukazSrazku(s); },
    kontrola: () => ({ cas: spolecne.cas.value, slunce: slunce.position.toArray(), hvezda: hvezda.position.toArray(), vRameni: vRameni(), prilet, uhel: kamera.fov, oko: kamera.position.toArray(), srazka: srazky && { i: srazkaI, rozestup: srazky.rozestup[Math.round(srazkaI)] } }),
  }), { V, pohledy, kotvy, kamera, ovladani } = M, v = new Vector3(), w = new Vector3(), bod = new Vector3();

  // ---------- Mléčná dráha z teček: každá obíhá svou rychlostí, ramena se točí jako celek ----------
  const spolecne = { cas: { value: 0 }, mira: { value: 1 }, sila: { value: 1 }, nejv: { value: 90 }, uvnitr: { value: 0 } };
  const latka = (typ, dalsi = {}) => new ShaderMaterial({
    transparent: true, depthWrite: false, blending: typ === 'prach' ? NormalBlending : AdditiveBlending, uniforms: { ...spolecne, ...dalsi },
    vertexShader: `attribute vec4 kde; attribute vec4 jak; attribute vec3 color; uniform float cas, mira, sila, nejv, uvnitr; varying vec3 vB; varying float vA;
      const float PI = 3.14159265;
      void main() { // kde = vzdálenost od středu, úhel, výška, kdo ji unáší (0 = ramena, 1 = vlastní oběh, 2 = Slunce); jak = velikost, jas, kolik jasu bere z ramene, ostrost
        float r = kde.x, zaklad = 2.0 * PI * cas / ${DRAHA.obeh.toFixed(1)}, b = kde.y + zaklad * (kde.w < 0.5 ? ${VZOR.toFixed(3)} : kde.w < 1.5 ? ${R0.toFixed(4)} / max(r, 2.0) : 1.0);
        float f = 4.0 * (b - zaklad * ${VZOR.toFixed(3)} + log(max(r, 0.05) / ${RAMENO0.toFixed(1)}) / ${SKLON.toFixed(5)}) + 0.55 * sin(r * 1.9 + 2.0 * (b - zaklad * ${VZOR.toFixed(3)}));
        float a = (0.5 + 0.5 * cos(f)) * (0.74 + 0.26 * cos(f / 2.0)) * smoothstep(3.0, 4.2, r), jas = jak.y * mix(1.0, pow(a, jak.w), jak.z);
        vec4 q = modelViewMatrix * vec4(-r * sin(b) * ${K}, kde.z * ${K}, r * cos(b) * ${K}, 1.0); gl_Position = projectionMatrix * q;
        float s = jak.x * ${K} * mira / max(-q.z, 0.001), d = min(s, nejv); vA = jas * sila * smoothstep(0.06, 0.2, -q.z);${typ === 'zar' ? ' vA *= mix(1.0, smoothstep(0.15, 0.55, -q.z), uvnitr); if (uvnitr > 0.5) vA = gl_VertexID % 2 == 0 ? vA * 2.0 : 0.0; vA *= mix(1.0, r < 4.0 && kde.w < 0.5 ? 0.42 : 0.6, uvnitr);' : typ === 'hvezdy' ? ' d = min(d, mix(40.0, nejv * 0.028, uvnitr)); vA *= mix(1.0, 0.5, uvnitr);' : typ === 'prach' ? ' d = min(d, mix(400.0, nejv * 0.55, uvnitr)); vA *= mix(1.0, 0.95 * smoothstep(0.15, 0.4, -q.z) * smoothstep(-0.2, 0.9, sin(b * 7.0 + r * 2.1) * sin(r * 3.3 - b * 4.0) + 0.5 - 0.3 * float(gl_VertexID % 4)), uvnitr);' : typ === 'mlhovina' ? ' d = min(d, mix(400.0, nejv * 0.07, uvnitr)); vA *= mix(1.0, 0.45, uvnitr);' : ''}${typ === 'hvezdy' ? ' if (d < 1.6) { vA *= max(d * d / 2.56, 0.16); d = 1.6; }' : ''}
        gl_PointSize = d; vB = color; if (vA < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,
    fragmentShader: `varying vec3 vB; varying float vA; void main() { float q = 2.0 * length(gl_PointCoord - 0.5); if (q > 1.0) discard; float a = ${typ === 'hvezdy' ? 'smoothstep(1.0, 0.1, q)' : 'pow(1.0 - q * q, 2.0)'} * vA; gl_FragColor = vec4(vB, a);
      #include <colorspace_fragment>
    }` });
  const nah = nahoda(4242), gaus = () => Math.sqrt(-2 * Math.log(1 - nah())) * Math.cos(2 * Math.PI * nah()), b0 = new Color();
  const tecky = (rodic, latka, poradi, n, f) => { const kde = new Float32Array(n * 4), jak = new Float32Array(n * 4), color = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const o = f(i); kde.set(o.kde, i * 4); jak.set(o.jak, i * 4); b0.set(o.barva).toArray(color, i * 3); }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('kde', new BufferAttribute(kde, 4)); g.setAttribute('jak', new BufferAttribute(jak, 4)); g.setAttribute('color', new BufferAttribute(color, 3)); const p = new Points(g, latka); p.frustumCulled = false; p.renderOrder = poradi; rodic.add(p); return p; };
  const disk = (h, od, po) => { let r; do { r = -h * Math.log((1 - nah()) * (1 - nah())); } while (r < od || r > po); return r; }, plocho = (h) => -h * Math.sign(nah() - 0.5) * Math.log(1 - nah() * 0.98);
  const vRamenu = (posun, sir) => { const r = disk(3.4, 3.4, 15.2), k = nah() < 0.62 ? 2 * Math.floor(nah() * 2) : 1 + 2 * Math.floor(nah() * 2); return [r, k * Math.PI / 2 - Math.log(r / RAMENO0) / SKLON + posun + (gaus() * sir) / r]; }; // místo v některém ze čtyř ramen
  const vPricce = () => { const l = gaus() * 1.9, s = gaus() * 0.62, kulate = nah() < 0.45, x = kulate ? gaus() * 0.85 : Math.max(-5, Math.min(5, l)), y = kulate ? gaus() * 0.85 : s; return [Math.hypot(x, y), PRICKA + Math.atan2(y, x), gaus() * (kulate ? 0.6 : 0.42)]; };
  const TEPLE = ['#ffd9a0', '#ffc888', '#ffe7c2', '#ffb978'], STARE = ['#ffe9cf', '#ffffff', '#ffd6a8', '#e9eeff'], MLADE = ['#9fc0ff', '#bcd4ff', '#ffffff', '#86aaff'], z = (p) => p[Math.floor(nah() * p.length)];
  const galaxie = V.skupina(pohledy.shora);
  tecky(galaxie, latka('zar'), 1, 3400, (i) => {
    if (i < 1300) { const [r, b, y] = vPricce(); return { kde: [r, b, y, 0], jak: [1.5 + nah(), 0.0125, 0, 1], barva: z(TEPLE) }; }
    if (i < 2300) return { kde: [disk(2.7, 1.5, 15), 2 * Math.PI * nah(), plocho(0.16), 1], jak: [2.1 + nah(), 0.04, 0.35, 1], barva: '#c9c0d8' };
    const [r, b] = vRamenu(0, 0.55); return { kde: [r, b, plocho(0.08), 0], jak: [1.5 + nah() * 0.8, 0.045 + 0.003 * Math.max(0, r - 6), 0, 1], barva: '#6d93f0' };
  });
  const prach = tecky(galaxie, latka('prach'), 2, 2300, (i) => { if (i < 1500) { const [r, b] = vRamenu(-0.13, 0.2); return { kde: [r, b, plocho(0.045), 0], jak: [0.5 + nah() * 0.75, 0.2, 0, 1], barva: '#120a0a' }; } const r = disk(2.7, 2.6, 13); return { kde: [r, 2 * Math.PI * nah(), plocho(0.05), 1], jak: [0.5 + nah() * 0.8, 0.13, 0, 1], barva: '#140c0a' }; });
  tecky(galaxie, latka('hvezdy'), 3, 62000, (i) => {
    if (i < 13000) { const [r, b, y] = vPricce(); return { kde: [r, b, y, 0], jak: [0.05 + nah() * 0.04, 0.13, 0, 1], barva: z(TEPLE) }; }
    if (i < 35000) return { kde: [disk(2.7, 1.2, 15.6), 2 * Math.PI * nah(), plocho(0.13), 1], jak: [0.045 + nah() * 0.05, 0.55, 0.6, 1], barva: z(STARE) };
    if (i < 61000) return { kde: [disk(4.2, 3.2, 15.4), 2 * Math.PI * nah(), plocho(0.06), 1], jak: [0.05 + nah() ** 3 * 0.1, 0.95, 1, 2.6], barva: z(MLADE) };
    const s = (nah() - 0.4) * 0.75; return { kde: [R0 * Math.exp(-s * SKLON) + gaus() * 0.16, s, plocho(0.05), 2], jak: [0.05 + nah() ** 3 * 0.09, 0.8, 0, 1], barva: z(MLADE) }; // malé rameno Orion, ve kterém jsme
  });
  tecky(galaxie, latka('mlhovina'), 4, 420, () => { const [r, b] = vRamenu(0, 0.25); return { kde: [r, b, plocho(0.05), 0], jak: [0.12 + nah() * 0.16, 0.6, 0, 1], barva: nah() < 0.75 ? '#ff6f9c' : '#9fc4ff' }; });
  const halo = tecky(galaxie, latka('kupa'), 4, 150, () => { const d = 1.2 * (1 - nah() * 0.985) ** -0.62, c = 2 * nah() - 1, q = Math.min(d, 17), s = Math.sqrt(1 - c * c); return { kde: [q * s, 2 * Math.PI * nah(), q * c, 0], jak: [0.34, 0.85, 0, 1], barva: '#ffe2b0' }; });

  const zare = (barva, r) => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(3), 3)); const p = new Points(g, new ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { barva: { value: new Color(barva) }, r: { value: r }, mira: spolecne.mira }, vertexShader: 'uniform float r, mira; void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_PointSize = r * mira / 420.0; }', fragmentShader: `uniform vec3 barva; void main() { float q = 2.0 * length(gl_PointCoord - 0.5); if (q > 1.0) discard; float k = smoothstep(0.42, 0.34, q), o = smoothstep(0.62, 0.55, q); gl_FragColor = vec4(mix(vec3(0.02, 0.04, 0.1), barva, k), max(o, pow(1.0 - q, 1.5) * 0.6));
      #include <colorspace_fragment>
    }` })); p.frustumCulled = false; p.renderOrder = 9; galaxie.add(p); return p; }; // značka má na obraze pořád stejnou velikost
  const slunce = zare('#ffd23f', 17), hvezda = zare('#7fe0ff', 15);
  const kruh = (r, barva) => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(Float32Array.from({ length: 603 }, (_, i) => { const q = (Math.floor(i / 3) / 200) * 2 * Math.PI, [x, y] = poloha(r, q); return [x * K, 0, y * K][i % 3]; }), 3)); const l = new Line(g, new LineBasicMaterial({ color: barva, transparent: true, opacity: 0.9, depthTest: false })); l.renderOrder = 8; galaxie.add(l); return l; };
  const drahaS = kruh(R0, 0xffd23f), drahaH = kruh(HVEZDA.r, 0x7fe0ff);
  const uhelHvezdy = (t) => HVEZDA.b + otocka(HVEZDA.r, t), vRameni = () => rameno(HVEZDA.r, uhelHvezdy(spolecne.cas.value), spolecne.cas.value);
  function ukazGalaxii(p, s) {
    if (galaxie.parent !== pohledy[p]) pohledy[p].add(galaxie); const t = p === 'obeh' ? s.t : 0, ob = p === 'obeh'; spolecne.cas.value = t;
    const uv = p === 'pruh' ? jemne((s.let - 0.4) / 0.6) : 0; spolecne.uvnitr.value = uv; prach.renderOrder = p === 'pruh' ? 3.5 : 2; spolecne.sila.value = p === 'zboku' ? 0.62 : 1; halo.visible = p !== 'pruh' && !ob && (p !== 'zboku' || s.halo);
    const [x, y] = poloha(R0, otocka(R0, t)), [a, b] = poloha(HVEZDA.r, uhelHvezdy(t)); slunce.position.set(x * K, 0, y * K); hvezda.position.set(a * K, 0, b * K);
    slunce.visible = p === 'pruh' ? s.let < 0.9 : p === 'zboku' ? !!s.kde : ob || !!s.kde; hvezda.visible = drahaH.visible = ob && !!s.auto; drahaS.visible = ob; drahaS.geometry.setDrawRange(0, ob ? Math.max(0, Math.min(201, 1 + Math.floor((t / DRAHA.obeh) * 200))) : 0);
  }
  M.vRameni = vRameni;

  // ---------- přílet ze stanoviště nad Galaxií až na Zemi ----------
  let prilet = -1; const START = new Vector3(), CIL = new Vector3(0, 0.004, R0 * K), oko = new Vector3(), kam = new Vector3();
  function priletej(s) {
    if (s.let === prilet) return; prilet = s.let; const k = jemne(s.let), q = jemne(s.let ** 0.8); if (s.let === 0) { oko.copy(START); kam.set(0, 0, 0); } else { oko.copy(START).lerp(CIL, 1 - (1 - k) ** 1.6); oko.y = mix(START.y, CIL.y, 1 - (1 - q) ** 1.8); kam.set(0, 0, 0).lerp(v.copy(CIL).setZ(CIL.z - 0.02), jemne((s.let - 0.75) / 0.25)); }
    kamera.fov = mix(UHEL, UHEL_ZE_ZEME, jemne((s.let - 0.35) / 0.65)); kamera.updateProjectionMatrix(); ovladani.minDistance = 0; ovladani.maxDistance = Infinity; ovladani.minPolarAngle = 0.02; ovladani.maxPolarAngle = Math.PI - 0.02; kamera.position.copy(oko); ovladani.target.copy(kam); ovladani.rotateSpeed = s.let > 0.98 ? -0.45 : 1; ovladani.update(); mira();
    const d = oko.distanceTo(kam); ovladani.minDistance = d * 0.98; ovladani.maxDistance = d * 1.02;
  }
  const mira = () => { spolecne.mira.value = V.kresliciVyska?.() ?? platno.height / (2 * Math.tan((kamera.fov * rad) / 2)); spolecne.nejv.value = Math.min(260, platno.height * 0.2); };
  const puvodni = { pohled: M.pohled, velikost: M.velikost, vychozi: M.vychozi };
  M.pohled = (p) => { kamera.fov = UHEL; kamera.updateProjectionMatrix(); ovladani.rotateSpeed = 1; puvodni.pohled(p); };
  M.vychozi = () => { kamera.fov = UHEL; kamera.updateProjectionMatrix(); ovladani.rotateSpeed = 1; puvodni.vychozi(); if (M.jaky() === 'pruh') { START.copy(kamera.position); prilet = -1; } };
  M.velikost = (a, b) => { puvodni.velikost(a, b); mira(); };

  // ---------- srážka dvou galaxií ----------
  let srazky = null, srazkaI = -1, srG = null, jadra = null; const SM = { ...spolecne, sila: { value: 1 } };
  function pripravSrazku() {
    srazky = srazka(); const N = srazky.n * 2, c = new Float32Array(N * 3); srG = new BufferGeometry(); srG.setAttribute('position', new BufferAttribute(new Float32Array(N * 3), 3)); const P = [['#9fc0ff', '#ffffff', '#7fa4ff', '#cfe0ff'], ['#ffd9a0', '#ffffff', '#ffb978', '#ffe7c2']];
    for (let i = 0; i < N; i++) b0.set(z(P[i < srazky.n ? 0 : 1])).toArray(c, i * 3); srG.setAttribute('color', new BufferAttribute(c, 3));
    const lat = (vel, a, nej) => new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: SM, vertexShader: `attribute vec3 color; uniform float mira; varying vec3 vB; void main() { vec4 q = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * q; gl_PointSize = clamp(${vel} * mira / max(-q.z, 0.01), 1.6, ${nej}); vB = color; }`, fragmentShader: `varying vec3 vB; void main() { float q = 2.0 * length(gl_PointCoord - 0.5); if (q > 1.0) discard; gl_FragColor = vec4(vB, ${a} * pow(1.0 - q * q, 2.0));
      #include <colorspace_fragment>
    }` });
    for (const [m, o] of [[lat('0.17', '0.018', '80.0'), 1], [lat('0.013', '0.55', '9.0'), 2]]) { const p = new Points(srG, m); p.frustumCulled = false; p.renderOrder = o; pohledy.srazka.add(p); }
    jadra = [0xcfe0ff, 0xffe2b0].map((b) => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(3), 3)); const p = new Points(g, new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { ...SM, b: { value: new Color(b) } }, vertexShader: 'uniform float mira; void main() { vec4 q = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * q; gl_PointSize = 0.34 * mira / -q.z; }', fragmentShader: `uniform vec3 b; void main() { float q = 2.0 * length(gl_PointCoord - 0.5); if (q > 1.0) discard; gl_FragColor = vec4(b, 0.75 * pow(1.0 - q, 2.6));
      #include <colorspace_fragment>
    }` })); p.frustumCulled = false; pohledy.srazka.add(p); return p; });
  }
  function ukazSrazku(s) {
    if (!srazky) pripravSrazku(); const x = Math.max(0, Math.min(1, s.sr)) * (SNIMKU - 1), i = Math.min(SNIMKU - 2, Math.floor(x)), k = x - i; if (x !== srazkaI) { srazkaI = x; const a = srazky.snimky[i], b = srazky.snimky[i + 1], p = srG.attributes.position; for (let q = 0; q < p.array.length; q++) p.array[q] = a[q] + (b[q] - a[q]) * k; p.needsUpdate = true; jadra.forEach((j, n) => j.position.fromArray(srazky.stredy[i][n].map((c, y) => mix(c, srazky.stredy[i + 1][n][y], k)))); }
  }

  const naPolohu = (r, b, y = 0) => { const [a, c] = poloha(r, b); return bod.set(a * K, y * K, c * K); };
  kotvy['s-slunce'] = () => bod.copy(slunce.position); kotvy['s-stred'] = () => bod.set(0, 0, 0); kotvy['s-pricka'] = () => naPolohu(3.7, PRICKA + Math.PI); kotvy['s-rameno'] = () => naPolohu(10.2, 2 * Math.PI - Math.log(10.2 / RAMENO0) / SKLON);
  kotvy['b-disk'] = () => naPolohu(11, Math.PI); kotvy['b-vydut'] = () => bod.set(0, 1.0 * K, 0); kotvy['b-kupa'] = () => { const g = halo.geometry.attributes.kde.array; let n = 0, nej = 0; for (let i = 0; i < 150; i++) { const y = g[i * 4 + 2]; if (y > nej && y < 6 && g[i * 4] < 7) { nej = y; n = i; } } return naPolohu(g[n * 4], g[n * 4 + 1], g[n * 4 + 2]); };
  kotvy['o-slunce'] = kotvy['s-slunce']; kotvy['o-hvezda'] = () => bod.copy(hvezda.position);
  kotvy['k-nase'] = () => bod.copy(jadra?.[0].position || v.set(-1, 0, 0)); kotvy['k-andromeda'] = () => w.copy(jadra?.[1].position || v.set(1, 0, 0));
  return M;
}
