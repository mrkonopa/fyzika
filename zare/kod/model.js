import { Mesh, Vector3, Color, Line, BufferGeometry, BufferAttribute, Points, PlaneGeometry, SphereGeometry, CylinderGeometry, TorusGeometry, DataTexture, MeshBasicMaterial, LineBasicMaterial, PointsMaterial, ShaderMaterial, CanvasTexture, AdditiveBlending, DoubleSide } from 'three';
import { zalozPlanetu } from '../../spolecne/kod/planeta3d.js';
import { naKouli } from '../../spolecne/kod/vesmir3d.js';
import { naZem, okraj, PULNOC, SLUNCE_NAD, MISTA, silocara, proudnice, PASMA, CELO } from './vypocet.js';

const rad = Math.PI / 180, SLUNCE = new Vector3(-1, 0, 0), KM = 1 / 160; // závěs: jedna délka modelu je 160 km
const DOLE = -1.45, SLOUP = -3.05; // zem pod závěsem a měřítko vlevo
const NOC = [58, 62, 65, 67, 69], ODKUD = 6.4; // siločáry na noční straně; odkud letí elektrony

export function vytvorModel(platno) {
  const M = zalozPlanetu(platno, {
    polomer: 1, barva: 0x2f5f9f, mapa: '../zeme/data/zeme.webp', mista: {}, celo: [0, 0], vrstvy: [{ id: 'nic', r: 1, r0: 0, barva: 0x555555, jiste: true }], posuny: { nic: 0 }, rychlost: 1, srovnani: [], miraSrovnani: [1, 1],
    dalsi: {
      zaves: { smer: new Vector3(0, 0.035, 1), cil: [0, 0.12, 0], mira: [1.75, 3.2], pridej: 0.6, meze: [0.6, 1.15], uhly: [1.15, 1.56], okoli: 0.1 },
      vitr: { smer: new Vector3(-0.22, 0.24, 1), cil: [2.6, 0, 0], mira: [7.4, 11.4], pridej: 2, meze: [0.35, 1.2], odkud: SLUNCE, okoli: 0.12 },
      oval: { smer: naKouli(62, 0), cil: [0, 0, 0], mira: [2.2, 2.2], pridej: 1, meze: [0.45, 1.25] },
    },
    ukaz(api, s) { ({ zaves: () => ukazZaves(s), vitr: () => ukazVitr(s), oval: () => ukazOval(s) })[api.jaky()]?.(); },
    kontrola: () => ({ zaves: { pasmo: [...zaves.uniforms.jas.value], cas: zaves.uniforms.cas.value, vyska: rez.position.y, listu: listy.length }, vitr: { ocas: ocasTed, castic: pocetVetru, castice: [...vitr.geometry.attributes.position.array.slice(0, 3 * PO)], elektrony: elektrony.visible, el: [...elektrony.geometry.attributes.position.array], zare: prstence[0].material.opacity, delka: Math.max(...nocni.map((l) => l.konec)) }, oval: { kp: kpTed, body: pasy.sever.krajni.map((q) => [...q]), jih: pasy.jih.krajni.map((q) => [...q]) } }),
  }), { V, pohledy, kotvy } = M, v = new Vector3();
  const plna = (c, dal) => new MeshBasicMaterial({ color: c, ...dal }), dej = (rodic, geo, mat, x = 0, y = 0, z = 0) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); rodic.add(m); return m; };

  // ---------- závěs světla ve skutečných výškách ----------
  const Z = pohledy.zaves, SUM = `float h1(float x) { return fract(sin(x * 91.7) * 4375.85); } float sum1(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h1(i), h1(i + 1.0), f); }`;
  const zaves = new ShaderMaterial({
    transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending, uniforms: { cas: { value: 0 }, jas: { value: [1, 1, 1] } },
    vertexShader: `attribute float list; uniform float cas; varying vec2 vP; varying float vL, vS, vK; void main() { vec3 p = position; vL = list; vP = vec2(p.x + list * 7.3, p.y); float t = cas * 0.22 + list * 2.0, a = p.x * 1.5 + t, b = p.x * 3.7 - t * 1.6; vK = abs(p.x) / 3.9; p.x += 0.5 * sin(a) + 0.1 * sin(b); vS = clamp(0.62 / max(1.0 + 0.75 * cos(a) + 0.37 * cos(b), 0.2), 0.42, 1.7); p.z += 0.42 * cos(a) + 0.12 * cos(b); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,
    fragmentShader: `uniform float cas; uniform vec3 jas; varying vec2 vP; varying float vL, vS, vK; ${SUM}
      void main() { float h = vP.y, t = cas * 0.6, papr = 0.3 + 0.7 * sum1(vP.x * 11.0 + t) * (0.4 + 0.6 * sum1(vP.x * 37.0 - t * 1.9)), vys = 0.55 + 0.45 * sum1(vP.x * 5.0 - t * 0.7);
        float mo = smoothstep(80.0, 91.0, h) * smoothstep(114.0, 98.0, h), ze = smoothstep(94.0, 108.0, h) * exp(-max(h - 108.0, 0.0) / 46.0) * smoothstep(212.0, 170.0, h), ce = smoothstep(160.0, 235.0, h) * exp(-max(h - 235.0, 0.0) / (95.0 * vys)) * smoothstep(420.0, 330.0, h);
        vec3 b = vec3(0.16, 0.05, 1.0) * mo * 0.7 * jas.x + vec3(0.015, 1.0, 0.16) * ze * jas.y + vec3(0.8, 0.008, 0.03) * ce * jas.z;
        gl_FragColor = vec4(b * papr * vS * smoothstep(1.0, 0.45, vK) * (vL > 0.5 ? 0.4 : 1.0), 1.0);
        #include <colorspace_fragment>
      }`,
  }), listy = [0, 1].map((n) => { const g = new PlaneGeometry(7.8, 1, 360, 60), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, 75 + (p.getY(i) + 0.5) * 350); g.setAttribute('list', new BufferAttribute(new Float32Array(p.count).fill(n), 1)); const m = dej(Z, g, zaves, 0, DOLE, -0.55 - n * 1.5); m.scale.y = KM; m.frustumCulled = false; return m; });
  // ve shaderu je y v km, do modelu ho přepočítá měřítko sítě
  dej(Z, new SphereGeometry(6371 * KM, 200, 100), plna(0x0c1a26), 0, DOLE - 6371 * KM, -0.5);
  { const c = document.createElement('canvas'), n = 512; c.width = c.height = n; const x = c.getContext('2d'); let s = 7; const nah = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 46; i++) { const a = nah() * n, b = nah() * n, r = 2 + nah() * 5, g = x.createRadialGradient(a, b, 0, a, b, r * 2.4); g.addColorStop(0, 'rgba(255,205,120,.95)'); g.addColorStop(1, 'rgba(255,190,90,0)'); x.fillStyle = g; x.fillRect(a - r * 3, b - r * 3, r * 6, r * 6); } const t = new CanvasTexture(c), m = dej(Z, new PlaneGeometry(9, 6).rotateX(-Math.PI / 2), plna(0xffffff, { map: t, transparent: true, depthWrite: false, blending: AdditiveBlending }), 0, DOLE + 0.012, -0.6); m.renderOrder = 1; }
  dej(Z, new CylinderGeometry(0.012, 0.012, 430 * KM, 8), plna(0xc9d6e8), SLOUP, DOLE + 215 * KM, 0.1); for (const h of [100, 200, 300, 400]) dej(Z, new CylinderGeometry(0.009, 0.009, 0.16, 8).rotateZ(Math.PI / 2), plna(0xc9d6e8), SLOUP, DOLE + h * KM, 0.1);
  const rez = dej(Z, new CylinderGeometry(0.008, 0.008, 6, 8).rotateZ(Math.PI / 2), plna(0xffd23f, { transparent: true, opacity: 0.9 }), 0, 0, 0.12), letadlo = [SLOUP + 0.55, DOLE + 11 * KM, 0.1], stanice = [SLOUP + 0.55, DOLE + 415 * KM, 0.1];
  dej(Z, new SphereGeometry(0.028, 16, 12), plna(0xffffff), ...letadlo); { const g = V.skupina(Z); g.position.set(...stanice); dej(g, new CylinderGeometry(0.014, 0.014, 0.13, 8).rotateZ(Math.PI / 2), plna(0xffffff)); for (const s of [-1, 1]) dej(g, new PlaneGeometry(0.05, 0.13), plna(0xe0b050, { side: DoubleSide }), s * 0.055); }
  function ukazZaves(s) { zaves.uniforms.cas.value = s.cas; const p = s.jen; zaves.uniforms.jas.value = PASMA.map((q) => (p && p !== q.id ? 0.1 : 1)); rez.position.y = DOLE + s.vyska * KM; }
  for (const h of [100, 200, 300, 400]) kotvy[`z-${h}`] = () => v.set(SLOUP, DOLE + h * KM, 0.1); kotvy['z-letadlo'] = () => v.set(...letadlo); kotvy['z-stanice'] = () => v.set(...stanice);

  // ---------- sluneční vítr a magnetické pole Země ----------
  const W = pohledy.vitr, zemeW = V.koule(W, 1, M.povrch, 64), PO = 420; zemeW.rotation.set(0, 1.9, 0);
  const cara = (n, barva, o) => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(n * 3), 3)); const l = new Line(g, new LineBasicMaterial({ color: barva, transparent: true, opacity: o })); l.frustumCulled = false; W.add(l); return l; };
  const naplnit = (l, body) => { const a = l.geometry.attributes.position, n = Math.min(body.length, a.count); for (let i = 0; i < n; i++) a.setXYZ(i, ...body[i]); l.geometry.setDrawRange(0, n); a.needsUpdate = true; l.konec = Math.max(...body.map((q) => q[0])); };
  const CARY = []; for (const p of [1, -1]) for (const m of [71, 74, 78]) CARY.push([m * p, 0]); for (const m of [56, 62, 66]) CARY.push([m, 180]); for (const u of [50, 90, 130, 230, 270, 310]) for (const m of [58, 64]) CARY.push([m, u]);
  const pevneCary = CARY.map(([m, u]) => { const l = cara(440, 0x7fb4ff, u === 0 || u === 180 ? 0.75 : 0.28); l.userData = { m, u }; return l; }), nocni = NOC.map((m) => { const l = cara(440, 0x9fd0ff, 0.95); l.userData = { m, u: 0 }; return l; });
  let ocasTed = -1; const drahyEl = [];
  function sil(ocas) {
    if (ocas === ocasTed) return; ocasTed = ocas; for (const l of [...pevneCary, ...nocni]) naplnit(l, silocara(l.userData.m, l.userData.u, ocas).body);
    drahyEl.length = 0; for (const m of [64, 65, 66, 67]) { const b = silocara(m, 0, ocas).body, i = b.reduce((k, q, j) => (q[0] > b[k][0] ? j : k), 0); const s = b.slice(0, i + 1).reverse(); drahyEl.push(s, s.map(([x, y, z]) => [x, -y, z])); }
  }
  // vítr: částice běží po předem spočítaných proudnicích, takže poloha záleží jen na čase
  const proudy = []; { let s = 11; const nah = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < PO; i++) proudy.push({ d: null, b: 0.2 + 11 * nah(), u: (i % 2) * Math.PI + (nah() - 0.5) * (i % 3 ? 0.7 : 3), f: nah() }); for (const q of proudy) q.d = proudnice(q.b, q.u); for (const b of [0.5, 1.6, 3.2, 5.2, 7.6]) for (const u of [0, Math.PI]) naplnit(cara(440, 0xffd766, 0.22), proudnice(b, u)); }
  const kolo = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(0.45, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new CanvasTexture(c); })();
  const body = (n, barva, vel) => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(n * 3), 3)); const p = new Points(g, new PointsMaterial({ color: barva, size: vel, map: kolo, transparent: true, depthWrite: false, blending: AdditiveBlending })); p.frustumCulled = false; W.add(p); return p; };
  const vitr = body(PO, 0xffd45e, 0.68), pocetVetru = PO, NE = 96, elektrony = body(NE, 0x7dffb0, 0.6), prstence = [1, -1].flatMap((p) => [0, 1].map((k) => { const m = dej(W, new TorusGeometry(Math.sin((23.5 + k * 2.5) * rad) * 1.02, k ? 0.06 : 0.055, 10, 72).rotateX(Math.PI / 2), plna(k ? 0xff3048 : 0x1fff74, { transparent: true, opacity: 0, depthWrite: false }), 0.05, p * Math.cos((23.5 + k * 2.5) * rad) * (1.03 + 0.05 * k), 0); return m; }));
  const naDraze = (d, k, a, i) => { const x = k * (d.length - 1), j = Math.min(d.length - 2, Math.floor(x)), f = x - j, p = d[j], q = d[j + 1]; a.setXYZ(i, p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, p[2] + (q[2] - p[2]) * f); };
  function ukazVitr(s) {
    sil(Math.round(s.ocas * 200) / 200); const a = vitr.geometry.attributes.position; proudy.forEach((q, i) => naDraze(q.d, (q.f + s.cas * 0.075) % 1, a, i)); a.needsUpdate = true; vitr.material.opacity = 0.95;
    elektrony.visible = s.el > 0.02; if (elektrony.visible) { const e = elektrony.geometry.attributes.position; for (let i = 0; i < NE; i++) naDraze(drahyEl[i % drahyEl.length], ((i * 0.6180339) % 1 + s.cas * 0.33) % 1, e, i); e.needsUpdate = true; elektrony.material.opacity = s.el; }
    prstence.forEach((m, i) => { m.material.opacity = s.zar * (i % 2 ? 0.7 : 1); });
  }
  kotvy['v-vitr'] = () => v.set(-8.6, 3.2, 0); kotvy['v-pole'] = () => v.set(-2.35, -2.9, 0); kotvy['v-ocas'] = () => v.set(12, -4.2, 0); kotvy['v-zeme'] = () => v.set(0, -1, 0); kotvy['v-elektrony'] = () => v.set(3.2, 1.1, 0); kotvy['v-zare'] = () => v.set(0, 1.3, 0);

  // ---------- ovál záře kolem magnetického pólu ----------
  const O = pohledy.oval, R = M.R, jeden = (...b) => Object.assign(new DataTexture(new Uint8Array([...b, 255]), 1, 1), { needsUpdate: true }), uS = naKouli(SLUNCE_NAD.sirka, SLUNCE_NAD.delka, 1).normalize();
  const latka = new ShaderMaterial({
    uniforms: { den: { value: jeden(30, 62, 110) }, noc: { value: jeden(0, 0, 0) }, uS: { value: uS } },
    vertexShader: 'varying vec2 vUv; varying vec3 vL, vN, vP; void main() { vUv = uv; vL = position; vN = mat3(modelMatrix) * normal; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
    fragmentShader: `uniform sampler2D den, noc; uniform vec3 uS; varying vec2 vUv; varying vec3 vL, vN, vP;
      void main() { float s = dot(normalize(vL), uS), je = smoothstep(-0.1, 0.16, s), kraj = pow(1.0 - max(dot(normalize(vN), normalize(cameraPosition - vP)), 0.0), 3.0);
        vec3 d = texture2D(den, vUv).rgb; vec3 b = d * mix(0.2, 0.8 + 0.6 * max(s, 0.0), je) * mix(vec3(0.72, 0.85, 1.25), vec3(1.0), je) + texture2D(noc, vUv).r * vec3(1.0, 0.72, 0.36) * 1.5 * (1.0 - je) + vec3(0.12, 0.3, 0.7) * kraj * (0.15 + 0.5 * je);
        gl_FragColor = vec4(b, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  V.textura('../zeme/data/zeme.webp', true, (t) => { latka.uniforms.den.value = t; }); V.textura('../zeme/data/zeme-noc.webp', false, (t) => { latka.uniforms.noc.value = t; }); V.koule(O, R, latka, 160);
  const U = 180, S = 10, pasL = (barva, sila) => new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending, uniforms: { cas: { value: 0 }, barva: { value: new Color(barva) }, sila: { value: sila } },
    vertexShader: 'attribute vec2 kde; attribute float tma; varying vec2 vK; varying float vT; void main() { vK = kde; vT = tma; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float cas, sila; uniform vec3 barva; varying vec2 vK; varying float vT; ${SUM}
      void main() { float a = vK.x, w = vK.y, t = cas * 0.5, n = 0.45 + 0.55 * sum1(a * 40.0 + sin(w * 5.0 + t) * 1.5 + t) * (0.6 + 0.4 * sum1(a * 130.0 - t)); float p = smoothstep(0.0, 0.16, w) * smoothstep(1.0, 0.45, w); gl_FragColor = vec4(barva * n * p * sila * mix(0.22, 1.0, vT), 1.0);
        #include <colorspace_fragment>
      }` });
  const zelL = pasL(0x33ff80, 1.5), cerL = pasL(0xff2740, 0.6), pasy = Object.fromEntries(['sever', 'jih'].map((pol) => [pol, { krajni: [], site: [[1.018, zelL], [1.05, cerL]].map(([k, mat]) => { const g = new BufferGeometry(), n = (U + 1) * (S + 1); for (const [j, q] of [['position', 3], ['kde', 2], ['tma', 1]]) g.setAttribute(j, new BufferAttribute(new Float32Array(n * q), q)); const ix = []; for (let i = 0; i < U; i++) for (let j = 0; j < S; j++) { const a = i * (S + 1) + j; ix.push(a, a + 1, a + S + 1, a + 1, a + S + 2, a + S + 1); } g.setIndex(ix); const m = new Mesh(g, mat); m.frustumCulled = false; m.userData.k = k; O.add(m); return m; }) }]));
  let kpTed = -1;
  function pas(kp) {
    if (kp === kpTed) return; kpTed = kp;
    for (const [pol, { krajni, site }] of Object.entries(pasy)) { const zn = pol === 'sever' ? 1 : -1; krajni.length = 0;
      for (let i = 0; i <= U; i++) { const f = (i / U) * 360, a = okraj(kp, f), b = okraj(kp, f, true); for (let j = 0; j <= S; j++) { const q = naZem(zn * (a + ((b - a) * j) / S), PULNOC + f, pol); if (!j && i % 18 === 0) krajni.push([q.sirka, q.delka]); const p = naKouli(q.sirka, q.delka, 1), tma = Math.max(0, Math.min(1, (0.05 - p.dot(uS)) / 0.2)), n = i * (S + 1) + j; for (const m of site) { const g = m.geometry.attributes; g.position.setXYZ(n, p.x * R * m.userData.k, p.y * R * m.userData.k, p.z * R * m.userData.k); g.kde.setXY(n, i / U * 6.283, j / S); g.tma.setX(n, tma); } } }
      for (const m of site) for (const g of Object.values(m.geometry.attributes)) g.needsUpdate = true; }
  }
  for (const [k, q] of Object.entries(MISTA)) dej(O, new SphereGeometry(0.026, 20, 12), plna(k === 'praha' ? 0xff4a36 : 0xffffff), ...naKouli(q.sirka, q.delka, R * 1.006));
  const pol = { sever: naZem(88, PULNOC), jih: naZem(-88, PULNOC, 'jih') }; for (const q of Object.values(pol)) dej(O, new SphereGeometry(0.022, 16, 12), plna(0xffd23f), ...naKouli(q.sirka, q.delka, R * 1.006));
  let strana = '';
  function ukazOval(s) { pas(Math.round(s.kp * 20) / 20); zelL.uniforms.cas.value = cerL.uniforms.cas.value = s.cas; if (strana !== s.pol) { strana = s.pol; natoc(); } }
  const natoc = () => { if (M.jaky() !== 'oval') return; const s = strana === 'jih' ? naKouli(-58, 80) : naKouli(60, 4); V.pohled(s.normalize(), new Vector3(), V.odstup(2.2, 2.2) + 1, [0.45, 1.25]); }; { const f = M.vychozi; M.vychozi = () => { f(); if (strana === 'jih') natoc(); }; }
  for (const [k, q] of Object.entries(MISTA)) kotvy[`o-${k}`] = () => v.copy(naKouli(q.sirka, q.delka, R * 1.006)); for (const [k, q] of Object.entries(pol)) kotvy[`o-${k}`] = () => v.copy(naKouli(q.sirka, q.delka, R * 1.006));
  { const videt = M.videt; M.videt = (k) => { if (!/^o-/.test(k)) return videt(k); const b = kotvy[k]().clone(); return b.clone().normalize().dot(M.kamera.position.clone().sub(b).normalize()) > 0.15; }; }
  return M;
}
