import { Mesh, Vector3, Matrix4, CylinderGeometry, SphereGeometry, CircleGeometry, RingGeometry, TorusGeometry, TubeGeometry, CatmullRomCurve3, DataTexture, MeshBasicMaterial, ShaderMaterial, DoubleSide } from 'three';
import { zalozPlanetu } from '../../spolecne/kod/planeta3d.js';
import { naKouli } from '../../spolecne/kod/vesmir3d.js';
import { nebe, stred, MISTA, OD, DO, RM, RS, silvestr, ponoreno, STIN, POLOSTIN, NOVY, mimo } from './vypocet.js';

const rad = Math.PI / 180, SLUNCE = new Vector3(-1, 0, 0);
// řada: vzdálenosti a velikosti nejsou ve správném poměru
const E = { x: 1.1, r: 0.72 }, DRAHA = 2.7, M_R = 0.23, SL = { x: -4.9, r: 1.3 };
const MERITKO = 2.35; // Silvestr: kolik v modelu měří poloměr Země
const ZK = 0.34, KRUH = 3.5, MM = 0.12; // nakloněná dráha: poloměr Země, dráhy a Měsíce

export function vytvorModel(platno) {
  const M = zalozPlanetu(platno, {
    polomer: 1, barva: 0x2f5f9f, mapa: '../zeme/data/zeme.webp', mista: {}, celo: [0, 0], vrstvy: [{ id: 'nic', r: 1, r0: 0, barva: 0x555555, jiste: true }], posuny: { nic: 0 }, rychlost: 1, srovnani: [], miraSrovnani: [1, 1],
    dalsi: {
      rada: { smer: new Vector3(0.05, 0.42, 1), cil: [-0.6, -0.1, 0], mira: [2.15, 5.7], pridej: 0.8, meze: [0.5, 1.3], odkud: SLUNCE, okoli: 0.16 },
      stin: { smer: naKouli(58, -3), cil: [0, 0, 0], mira: [2.2, 2.2], pridej: 1, meze: [0.4, 1.25] },
      silvestr: { smer: new Vector3(0, 0, 1), cil: [0, 0, 0], mira: [2.35, 3.6], pridej: 0.8, meze: [0.5, 1.3] },
      sklon: { smer: new Vector3(0.12, 0.13, 1), cil: [0.35, 0, 0], mira: [2.35, 4.6], pridej: 0.8, meze: [0.5, 1.3], odkud: SLUNCE, okoli: 0.2 },
    },
    ukaz(api, s) { ({ rada: () => ukazRadu(s.uhel), stin: () => ukazStin(s.t), silvestr: () => ukazSilvestr(s.tm, s.kruh), sklon: () => ukazSklon(s.nov) })[api.jaky()]?.(); },
    kontrola: () => ({ rada: { mesic: [...mesicR.position], rudy: mesicR.material === ruda, skvrna: skvrna.visible, zeme: E, draha: DRAHA }, stin: { t: latka.uniforms.cas, uS: [...latka.uniforms.uS.value], uM: [...latka.uniforms.uM.value], terc: terc.visible ? misto(terc.position) : null, stopa: stopa.geometry.drawRange.count / stopa.geometry.index.count }, silvestr: { mesic: [...mesicS.position], r: RM * MERITKO, stin: STIN * MERITKO, meritko: MERITKO, cervena: latkaS.uniforms.cervena.value, kruh: kruhy.children[0].material.opacity }, sklon: { mesic: [...mesicK.position], zeme: ZK, dopad: dopad.visible, vyska: vyskaStinu } }),
  }), { V, pohledy, kotvy } = M, v = new Vector3();
  const misto = (p) => { const q = p.clone().normalize(); return [Math.asin(q.y) / rad, Math.atan2(-q.z, q.x) / rad]; };
  const plna = (c, dal) => new MeshBasicMaterial({ color: c, ...dal }), dej = (rodic, geo, mat, x = 0, y = 0, z = 0) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); rodic.add(m); return m; };
  const pruhledna = (c, o) => plna(c, { transparent: true, opacity: o, depthWrite: false, side: DoubleSide }), stinBarva = 0x7f97c9;
  const lunarni = V.obrazek('../mesic/data/mesic.webp', V.latka(0x9c968c));

  // ---------- řada: Slunce vlevo, kolem Země obíhá Měsíc ----------
  const g = pohledy.rada, zemeR = V.koule(g, E.r, M.povrch, 96), mesicR = V.koule(g, M_R, lunarni, 48), ruda = plna(0x9a3a22); zemeR.position.x = E.x; zemeR.rotation.set(0, 1.9, 0);
  V.obrazek('../mesic/data/mesic.webp', ruda); const barvaRude = 0xb5482c;
  dej(g, new SphereGeometry(SL.r, 64, 32), plna(0xffe9a3), SL.x); for (const [k, o] of [[1.06, 0.35], [1.14, 0.18], [1.26, 0.08]]) dej(g, new SphereGeometry(SL.r * k, 64, 32), plna(0xffb84a, { transparent: true, opacity: o, depthWrite: false }), SL.x);
  dej(g, new TorusGeometry(DRAHA, 0.012, 8, 160).rotateX(Math.PI / 2), plna(0x6f86b5), E.x);
  const kuzel = (rodic, r1, r2, d, o = 0.3) => dej(rodic, new CylinderGeometry(r2, r1, d, 48, 1, true).rotateZ(-Math.PI / 2).translate(d / 2, 0, 0), pruhledna(stinBarva, o)); // od tělesa doprava, pryč od Slunce
  kuzel(g, E.r, E.r * 0.62, 4).position.x = E.x; const stinMesice = kuzel(g, M_R, 0.03, DRAHA - E.r, 0.45);
  const skvrna = dej(g, new CircleGeometry(0.075, 32).rotateY(-Math.PI / 2), plna(0x05070c, { side: DoubleSide }), E.x - E.r - 0.004);
  function ukazRadu(uhel) {
    const a = uhel * rad; mesicR.position.set(E.x - DRAHA * Math.cos(a), 0, DRAHA * Math.sin(a)); mesicR.rotation.y = Math.PI + a; stinMesice.position.copy(mesicR.position); const z = mesicR.position.z;
    const veStinu = mesicR.position.x > E.x && Math.abs(z) < E.r * 0.8 - M_R * 0.5; mesicR.material = veStinu ? ruda : lunarni; if (ruda.map) ruda.color.setHex(barvaRude); skvrna.visible = mesicR.position.x < E.x && Math.abs(z) < E.r * 0.95; if (skvrna.visible) { skvrna.position.set(E.x - Math.sqrt(E.r * E.r - z * z) - 0.006, 0, z); skvrna.rotation.y = Math.asin(z / E.r); }
  }
  kotvy['r-slunce'] = () => v.set(SL.x, -SL.r, 0); kotvy['r-zeme'] = () => v.set(E.x, E.r, 0); kotvy['r-mesic'] = () => v.copy(mesicR.position).add(new Vector3(0, -M_R, 0)); kotvy['r-stin'] = () => v.set(E.x + 3.3, 0.45, 0);

  // ---------- 12. srpna 2026: skutečný stín na zeměkouli ----------
  const G = pohledy.stin, R = M.R, jeden = (...b) => Object.assign(new DataTexture(new Uint8Array([...b, 255]), 1, 1), { needsUpdate: true });
  const latka = new ShaderMaterial({
    uniforms: { den: { value: jeden(30, 62, 110) }, noc: { value: jeden(0, 0, 0) }, uS: { value: new Vector3() }, uM: { value: new Vector3() }, uDS: { value: 23766 } },
    vertexShader: 'varying vec2 vUv; varying vec3 vL, vN, vP; void main() { vUv = uv; vL = position; vN = mat3(modelMatrix) * normal; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
    fragmentShader: `uniform sampler2D den, noc; uniform vec3 uS, uM; uniform float uDS; varying vec2 vUv; varying vec3 vL, vN, vP;
      float zakryto(float d, float r, float R) { // část plochy Slunce, kterou zakryje Měsíc, stejný vzorec jako ve výpočtu
        if (d >= r + R) return 0.0; if (d <= abs(R - r)) return R >= r ? 1.0 : R * R / (r * r);
        float x = (d * d + r * r - R * R) / (2.0 * d * r), y = (d * d + R * R - r * r) / (2.0 * d * R);
        return (r * r * acos(clamp(x, -1.0, 1.0)) + R * R * acos(clamp(y, -1.0, 1.0)) - 0.5 * sqrt(max(0.0, (-d + r + R) * (d + r - R) * (d - r + R) * (d + r + R)))) / (3.14159265 * r * r); }
      void main() { vec3 p = normalize(vL), n = normalize(vN), s = uS - p / uDS, m = uM - p; float ls = length(s) * uDS, lm = length(m), sv = dot(p, uS), je = smoothstep(-0.03, 0.12, sv);
        float c = sv > -0.03 ? zakryto(length(cross(s / length(s), m / lm)) * 100.0, ${RS.toFixed(5)} / ls * 100.0, ${RM.toFixed(6)} / lm * 100.0) : 0.0;
        float kraj = pow(1.0 - max(dot(n, normalize(cameraPosition - vP)), 0.0), 3.0), sviti = 1.0 - c;
        vec3 b = texture2D(den, vUv).rgb * mix(0.03, (0.75 + 0.75 * max(sv, 0.0)) * mix(0.012, 1.0, sviti), je) + texture2D(noc, vUv).r * vec3(1.0, 0.7, 0.34) * 1.6 * smoothstep(0.02, -0.1, sv) + vec3(0.12, 0.3, 0.7) * kraj * je * 0.6 * sviti;
        gl_FragColor = vec4(b, 1.0);
        #include <colorspace_fragment>
      }`,
  }); latka.uniforms.cas = OD;
  V.textura('../zeme/data/zeme.webp', true, (t) => { latka.uniforms.den.value = t; }); V.textura('../zeme/data/zeme-noc.webp', false, (t) => { latka.uniforms.noc.value = t; });
  V.koule(G, R, latka, 160);
  const body = Array.from({ length: 90 }, (_, i) => stred(OD + ((DO - OD) * i) / 89)).filter(Boolean).map((q) => naKouli(q.sirka, q.delka, R * 1.004)), krivka = new CatmullRomCurve3(body);
  dej(G, new TubeGeometry(krivka, 300, 0.006, 6), pruhledna(0xffd23f, 0.55)); const stopa = dej(G, new TubeGeometry(krivka, 300, 0.016, 8), plna(0xffd23f)); // celá dráha tence, uběhnutá tlustě
  const terc = dej(G, new RingGeometry(0.085, 0.1, 48), plna(0xffffff, { side: DoubleSide })), Z = new Vector3(0, 0, 1);
  const spendliky = Object.fromEntries(['praha', 'island', 'burgos'].map((k) => [k, dej(G, new SphereGeometry(0.028, 20, 12), plna(k === 'praha' ? 0xff4a36 : 0xffffff), ...naKouli(MISTA[k].sirka, MISTA[k].delka, R * 1.006))]));
  function ukazStin(t) {
    const q = nebe(t); latka.uniforms.uS.value.copy(naKouli(q.slunce.sirka, q.slunce.delka, 1)); latka.uniforms.uDS.value = q.slunce.r; latka.uniforms.uM.value.copy(naKouli(q.mesic.sirka, q.mesic.delka, q.mesic.r)); latka.uniforms.cas = t;
    const p = stred(t); terc.visible = !!p; if (p) { terc.position.copy(naKouli(p.sirka, p.delka, R * 1.008)); terc.quaternion.setFromUnitVectors(Z, v.copy(terc.position).normalize()); }
    const n = stopa.geometry.index.count, k = Math.max(0, Math.min(1, (t - OD) / (DO - OD))); let c = 0; if (p) { let nej = 9; for (let i = 0; i < body.length; i++) { const d = body[i].distanceTo(terc.position); if (d < nej) { nej = d; c = i / (body.length - 1); } } } else c = k; stopa.geometry.setDrawRange(0, Math.floor((c * n) / 48) * 48);
  }
  for (const k of Object.keys(spendliky)) kotvy[`s-${k}`] = () => v.copy(spendliky[k].position); kotvy['s-stin'] = () => v.copy(terc.position);
  { const videt = M.videt; M.videt = (k) => { if (!/^s-/.test(k)) return videt(k); const b = kotvy[k]().clone(); return (k !== 's-stin' || terc.visible) && b.clone().normalize().dot(M.kamera.position.clone().sub(b).normalize()) > 0.08; }; }

  // ---------- Silvestr 2028: Měsíc proletí stínem Země (sever nahoře, východ vlevo) ----------
  const H = pohledy.silvestr, kruhy = V.skupina(H);
  for (const [r, w, b] of [[STIN, 0.02, 0xff8a5c], [POLOSTIN, 0.014, 0x8fa9d8]]) dej(kruhy, new RingGeometry(r * MERITKO - w, r * MERITKO + w, 160), plna(b, { transparent: true, opacity: 0.4, depthWrite: false }), 0, 0, -0.9);
  const plneStin = dej(kruhy, new CircleGeometry(STIN * MERITKO, 96), pruhledna(0x7a2f1c, 0.12), 0, 0, -0.95), latkaS = new ShaderMaterial({
    uniforms: { mapa: { value: jeden(150, 145, 138) }, cervena: { value: 0 }, U: { value: STIN * MERITKO }, P: { value: POLOSTIN * MERITKO } },
    vertexShader: 'varying vec2 vUv; varying vec3 vP, vN; void main() { vUv = uv; vN = mat3(modelMatrix) * normal; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
    fragmentShader: `uniform sampler2D mapa; uniform float cervena, U, P; varying vec2 vUv; varying vec3 vP, vN;
      void main() { float d = length(vP.xy), vni = smoothstep(U + 0.02, U - 0.05, d), polo = smoothstep(P, U, d); vec3 m = texture2D(mapa, vUv).rgb * (0.55 + 0.45 * max(normalize(vN).z, 0.0));
        vec3 svetly = m * 1.75 * mix(1.0, 0.16, polo * polo), rudy = m * mix(vec3(0.05, 0.035, 0.035), vec3(1.05, 0.27, 0.1), cervena) * (0.55 + 0.6 * smoothstep(0.2 * U, U, d));
        gl_FragColor = vec4(mix(svetly, rudy, vni), 1.0);
        #include <colorspace_fragment>
      }`,
  });
  V.textura('../mesic/data/mesic.webp', true, (t) => { latkaS.uniforms.mapa.value = t; }); const mesicS = V.koule(H, RM * MERITKO, latkaS, 96); mesicS.rotation.y = -Math.PI / 2;
  function ukazSilvestr(t, kruh = 0) { const q = silvestr(t), p = ponoreno(t); mesicS.position.set(-q.x * MERITKO, q.y * MERITKO, 0); latkaS.uniforms.cervena.value = Math.max(0, (p - 0.7) / 0.3) ** 1.5; kruhy.children[0].material.opacity = 0.4 + 0.6 * kruh; plneStin.material.opacity = 0.12 + 0.25 * kruh; }
  kotvy['m-mesic'] = () => v.copy(mesicS.position).add(new Vector3(0, -RM * MERITKO, 0)); kotvy['m-stin'] = () => v.set(STIN * MERITKO * Math.cos(-0.9), STIN * MERITKO * Math.sin(-0.9), -0.9); kotvy['m-polostin'] = () => v.set(POLOSTIN * MERITKO * Math.cos(-0.62), POLOSTIN * MERITKO * Math.sin(-0.62), -0.9);

  // ---------- nakloněná dráha: každý nov 2026, stín mine Zemi o skutečný počet jejích poloměrů ----------
  const K = pohledy.sklon, zemeK = V.koule(K, ZK, M.povrch, 64), mesicK = V.koule(K, MM, lunarni, 48), stinK = kuzel(K, MM, MM * 0.55, 8.4, 0.5); zemeK.rotation.y = 1.9; let vyskaStinu = 0;
  dej(K, new CylinderGeometry(0.012, 0.012, 9.5, 8).rotateZ(Math.PI / 2), pruhledna(0xffd23f, 0.5), -0.1); // spojnice Slunce a Země
  const drahaK = dej(K, new TorusGeometry(KRUH, 0.014, 8, 200), plna(0x9fb4dc)), dopad = dej(K, new CircleGeometry(MM * 0.55, 32).rotateY(-Math.PI / 2), plna(0x05070c, { side: DoubleSide })), NEJ = 5.6, FAZE = NOVY.map(({ g: q }, i) => { const a = Math.asin(q / NEJ); return i < 5 ? a : i < 11 ? Math.PI - a : 2 * Math.PI + a; }), u = new Vector3(), w = new Vector3(), n = new Vector3(), O = new Matrix4();
  function ukazSklon(x) {
    const i = Math.max(0, Math.min(NOVY.length - 2, Math.floor(x))), k = x - i, vyska = mimo(x) * ZK, faze = FAZE[i] * (1 - k) + FAZE[i + 1] * k; vyskaStinu = vyska;
    u.set(-Math.sqrt(KRUH * KRUH - vyska * vyska), vyska, 0); mesicK.position.copy(u); stinK.position.copy(u); u.normalize(); // Měsíc v novu, mezi Sluncem a Zemí
    const nak = Math.asin((NEJ * ZK) / KRUH); w.set(0, Math.sin(nak) * Math.cos(faze), Math.cos(nak * Math.cos(faze))); w.addScaledVector(u, -w.dot(u)).normalize(); n.crossVectors(u, w); drahaK.quaternion.setFromRotationMatrix(O.makeBasis(u, w, n));
    dopad.visible = Math.abs(vyska) < ZK; if (dopad.visible) { const a = Math.asin(vyska / ZK); dopad.position.set(-ZK * Math.cos(a) - 0.004, vyska, 0); dopad.rotation.set(0, 0, -a); }
  }
  for (const s of [1, -1]) { const n = s > 0 ? '+' : '-'; kotvy[`k-mesic${n}`] = () => v.copy(mesicK.position).add(new Vector3(0, MM * s, 0)); kotvy[`k-stin${n}`] = () => v.set(2.6, vyskaStinu + 0.07 * s, 0); kotvy[`k-zeme${n}`] = () => v.set(0, -ZK * s, 0); kotvy[`k-slunce${n}`] = () => v.set(-4.3, 0, 0); } // popisky stínu jsou na té straně, kudy stín mine Zemi, ostatní na druhé
  return M;
}
