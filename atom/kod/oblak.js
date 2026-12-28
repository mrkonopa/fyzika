// 3D oblak elektronu: tečky jsou nalezená místa, bublina je orbital.
import { Mesh, Points, PointsMaterial, BufferGeometry, Float32BufferAttribute, SphereGeometry, ShaderMaterial, CanvasTexture, Color, DoubleSide, SRGBColorSpace, Vector3 } from 'three';
import { VYBER, HLEDANI, mista, sit, laloku, polomer } from './orbitaly.js';

export const BARVY = { s1: '#d98a00', s2: '#6d7f93', p2x: '#0b7048', p2: '#1d55b0', p2z: '#8a3fb3' };
const VEL = 2.05, NAKLON = { s1: 0, p2: 0.24, d3: 0.12, neon: 0.3 }; // jak velký je oblak v záběru, náklon, aby bylo otáčení vidět
export function vytvorOblak({ skupina, latka, barvy, rodic, vyska }) {
  const otoc = skupina(rodic), telo = skupina(otoc); otoc.position.y = vyska;
  const jadro = new Mesh(new SphereGeometry(0.1, 24, 16), latka(barvy.kladny, { roughness: 0.42 })); telo.add(jadro);
  // tečky
  const kruh = document.createElement('canvas'); kruh.width = kruh.height = 64; const c = kruh.getContext('2d'); c.fillStyle = '#fff'; c.beginPath(); c.arc(32, 32, 29, 0, 7); c.fill(); const t = new CanvasTexture(kruh); t.colorSpace = SRGBColorSpace;
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(new Float32Array(HLEDANI.at(-1) * 3), 3)); const latkaT = new PointsMaterial({ color: barvy.zaporny, size: 0.3, map: t, transparent: true, alphaTest: 0.3, opacity: 0.85, toneMapped: false }), tecky = new Points(g, latkaT); tecky.frustumCulled = false; telo.add(tecky);
  const novy = new Mesh(new SphereGeometry(0.1, 20, 14), latka(barvy.zaporny, { roughness: 0.35 })); telo.add(novy); // naposled nalezený elektron
  // bublina: u okraje plná, uprostřed skoro průhledná
  const mydlo = (barva) => new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, toneMapped: false, uniforms: { barva: { value: new Color(barva) }, sila: { value: 0 } },
    vertexShader: 'varying vec3 n; varying vec3 p; void main() { vec4 q = modelViewMatrix * vec4(position, 1.0); n = normalMatrix * normal; p = q.xyz; gl_Position = projectionMatrix * q; }',
    fragmentShader: 'uniform vec3 barva; uniform float sila; varying vec3 n; varying vec3 p; void main() { vec3 a = normalize(n), v = normalize(-p); if (dot(a, v) < 0.0) a = -a; float okraj = pow(1.0 - dot(a, v), 2.0), lesk = pow(max(dot(a, normalize(vec3(-0.45, 0.75, 0.6))), 0.0), 60.0); gl_FragColor = vec4(mix(barva, vec3(1.0), lesk * 0.9), sila * clamp(0.14 + 0.62 * okraj + 0.75 * lesk, 0.0, 0.92));\n#include <colorspace_fragment>\n}' });
  const bubliny = {}, bublina = (co) => (bubliny[co] ||= VYBER[co].z.map((o) => {
    const m = mydlo(co === 'neon' ? BARVY[o] : barvy.zaporny), sk = skupina(telo); sk.name = o;
    if (!laloku(o)) sk.add(new Mesh(new SphereGeometry(polomer(o), 64, 40), m)); else for (let k = 0; k < laloku(o); k++) { const { body, troj } = sit(o, k), q = new BufferGeometry(); q.setAttribute('position', new Float32BufferAttribute(body.flat(), 3)); q.setIndex(troj); q.computeVertexNormals(); sk.add(new Mesh(q, m)); }
    return { o, sk, m };
  }));
  let co = '', kolik = 0, cil = 1, chceBublinu = false, sila = 0, uhel = 0, cekani = 0; const w = new Vector3(), meritko = () => VEL / VYBER[co].dosah;
  function vyber(novyCo) { if (novyCo === co) return; for (const b of bubliny[co] || []) b.sk.visible = false; co = novyCo; g.attributes.position.array.set(mista(co).flat()); g.attributes.position.needsUpdate = true; const k = meritko(); telo.scale.setScalar(k); jadro.scale.setScalar((co === 'neon' ? 0.75 : 1) / k); novy.scale.setScalar(1 / k); telo.rotation.z = NAKLON[co]; kolik = 0; sila = 0; }
  return {
    ukaz(z, hned) { const jine = z.co !== co; vyber(z.co); if (z.hledani < cil || jine) kolik = Math.min(kolik, z.hledani); cil = z.hledani; chceBublinu = z.bublina; if (chceBublinu) bublina(co); if (hned) { kolik = cil; sila = chceBublinu ? 1 : 0; } },
    // přidává tečky: první po jedné, další čím dál rychleji
    krok(dt, klid) {
      if (kolik < cil) { cekani += dt; const za = kolik < 10 ? 0.22 : 0; if (klid) kolik = cil; else if (cekani >= za) { kolik = Math.min(cil, kolik + Math.max(1, Math.round(kolik * dt * 2.6))); cekani = 0; } } else if (kolik > cil) kolik = cil;
      const chci = chceBublinu ? 1 : 0; sila = klid || Math.abs(chci - sila) < 0.01 ? chci : sila + (chci - sila) * (1 - Math.exp(-dt * 4)); for (const b of bubliny[co] || []) { b.sk.visible = sila > 0; b.m.uniforms.sila.value = sila * (co === 'neon' && b.o === 's2' ? 0.5 : 1); }
      g.setDrawRange(0, kolik); const posl = mista(co)[Math.max(0, kolik - 1)]; novy.visible = kolik > 0 && kolik <= 100; novy.position.set(...posl); latkaT.opacity = 0.85 - 0.35 * sila; latkaT.size = kolik <= 30 ? 0.5 : kolik <= 300 ? 0.32 : co === 'neon' ? 0.13 : 0.19; if (klid) uhel = 0.5; else uhel += dt * 0.35; otoc.rotation.y = uhel; return !klid;
    },
    bod(kde, v) { if (kde === 'stred') return v.set(-0.07, -0.09, 0).add(otoc.position); const o = kde === 'okraj' ? VYBER[co].z.at(-1) : kde; // místo na bublině, které je na obrazovce nejvýš vpravo
      let nej = -99; const body = laloku(o) ? Array.from({ length: laloku(o) }, (_, k) => sit(o, k).body[0]) : [[(co === 'neon' ? -0.7 : 0.7) * polomer(o), (co === 'neon' ? -0.7 : 0.7) * polomer(o), 0]]; if (!laloku(o)) return v.set(...body[0]).multiplyScalar(telo.scale.x).add(otoc.position); for (const b of body) { w.set(...b).applyMatrix4(telo.matrixWorld); const d = w.y + w.x * 0.4; if (d > nej) { nej = d; v.copy(w); } } return v; },
    kontrola: () => ({ co, kolik, cil, sila, bubliny: (bubliny[co] || []).filter((b) => b.sk.visible).map((b) => b.o), novy: novy.visible, uhel, meritko: telo.scale.x, tecky: Array.from(g.attributes.position.array.slice(0, 3 * kolik)) }),
  };
}
