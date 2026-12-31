import { Mesh, Vector3, Sprite, SpriteMaterial, CanvasTexture, SphereGeometry, MeshBasicMaterial, AdditiveBlending, SRGBColorSpace, TubeGeometry, LineCurve3 } from 'three';
import { zalozPlanetu } from '../../spolecne/kod/planeta3d.js';
import { VRSTVY, POLOMER, GALAXIE, meritko } from './vypocet.js';

export const MISTA = { teple: { sirka: -20, delka: -97, vzd: 0.6 }, studene: { sirka: -8, delka: -36, vzd: 0.6 }, skvrna: { sirka: -56.3, delka: -152.2, vzd: 0.6 } }; // galaktické souřadnice na mapě ze sondy Planck
const DILEK = 0.5, KRAJ = 4.4, POCET = 210; // kolik dílků má miliarda světelných let, jak daleko je vidět a kolik je galaxií v krychli

export function vytvorModel(platno) {
  const M = zalozPlanetu(platno, {
    polomer: POLOMER, barva: 0x8fb8c8, mapa: 'data/zareni.webp', mista: MISTA, celo: [-22, -85], vrstvy: VRSTVY, posuny: { zareni: -3.35, prvni: -1.6, galaxie: 0.15, hvezdy: 1.8, slunce: 3.3 }, rozlozeno: [0.1, 2.5],
    srovnani: [{ id: 'nic', km: 1, x: 0, mapa: 'data/zareni.webp', barva: 0x8fb8c8, den: 1 }], miraSrovnani: [2, 2],
    dalsi: { rozpinani: { smer: new Vector3(0.15, 0.22, 1), mira: [1.4, 1.85], pridej: 0.4, meze: [0.35, 1.3] } },
    ukaz(api, s) { if (api.jaky() === 'rozpinani') ukazGalaxie(s.t, s.domov); },
    kontrola: () => ({ rozpinani: { a: posledni.a, domov: posledni.d.toArray(), galaxie: Object.fromEntries(Object.entries(jmena).map(([k, m]) => [k, m.position.toArray()])), videt: hejno.filter((g) => g.s.visible).length, velikosti: hejno.slice(0, 5).map((g) => g.s.scale.x), DILEK } }),
  });
  const { pohledy, kotvy, povrch } = M, G = pohledy.rozpinani, v = new Vector3();
  // nejstarší světlo svítí samo, žádná noční strana
  povrch.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'float mira = clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0); outgoingLight = diffuseColor.rgb * (0.72 + 0.28 * mira);\n#include <opaque_fragment>'); };

  let seme = 23; const nahoda = () => (seme = (seme * 16807) % 2147483647) / 2147483647;
  // spirální galaxie nakreslená na plátno
  const obrazek = (ramena, jadro, z) => { const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d'); x.translate(48, 48); x.scale(1, z);
    const zar = (r, b0, b1) => { const g = x.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, b0); g.addColorStop(1, b1); x.fillStyle = g; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); };
    zar(46, ramena.replace('A', '.32'), ramena.replace('A', '0')); for (let o = 0; o < 2; o++) for (let i = 0; i < 90; i++) { const u = o * Math.PI + i * 0.052, r = 7 + i * 0.4; x.fillStyle = ramena.replace('A', String(0.55 * (1 - i / 110))); x.beginPath(); x.arc(r * Math.cos(u), r * Math.sin(u), 6.5 - i * 0.035, 0, 7); x.fill(); } zar(17, jadro, 'rgba(255,230,180,0)');
    const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t; };
  const latky = [['rgba(150,190,255,A)', 'rgba(255,248,225,1)', 0.55], ['rgba(190,205,255,A)', 'rgba(255,240,205,1)', 0.9], ['rgba(255,205,150,A)', 'rgba(255,235,200,1)', 0.4]].map((q) => obrazek(...q));
  const sprite = (mapa, d, u) => { const s = new Sprite(new SpriteMaterial({ map: mapa, blending: AdditiveBlending, depthWrite: false, transparent: true, rotation: u })); s.scale.setScalar(d); G.add(s); return s; };
  const hejno = Array.from({ length: POCET }, () => ({ p: [0, 0, 0].map(() => (nahoda() * 2 - 1) * KRAJ), s: sprite(latky[Math.floor(nahoda() * 3)], 0.13 + 0.1 * nahoda(), nahoda() * 6.3) }));
  const jmena = Object.fromEntries(Object.keys(GALAXIE).map((k) => [k, sprite(latky[k === 'daleka' ? 1 : 0], 0.34, k === 'my' ? 0.5 : 1.7)]));
  const trubky = Object.fromEntries(['blizka', 'daleka'].map((k) => { const m = new Mesh(new TubeGeometry(new LineCurve3(new Vector3(0, 0, 0), new Vector3(0, 1, 0)), 1, 0.008, 8), new MeshBasicMaterial({ color: 0xffd23f, transparent: true, opacity: 0.85 })); G.add(m); return [k, m]; }));
  const bod = new Mesh(new SphereGeometry(0.03, 16, 12), new MeshBasicMaterial({ color: 0xffd23f })); G.add(bod);
  const posledni = { a: 1, d: new Vector3() }, OSA = new Vector3(0, 1, 0);
  // Domovem se může stát kterákoli galaxie: je uprostřed a všechny ostatní se od ní vzdalují. Vzdálenosti násobí stejné měřítko jako ve výpočtu.
  function ukazGalaxie(t = 13.8, domov = 0) {
    const a = meritko(t) * DILEK, d = posledni.d.set(...GALAXIE.daleka).multiplyScalar(domov); posledni.a = meritko(t);
    for (const g of hejno) { const q = g.p.map((x, i) => { const r = x - d.getComponent(i); return r - 2 * KRAJ * Math.round(r / (2 * KRAJ)); }), r = Math.hypot(...q); g.s.position.set(...q).multiplyScalar(a); g.s.material.opacity = Math.max(0, Math.min(1, (KRAJ - r) / 0.6)); g.s.visible = g.s.material.opacity > 0.02; }
    for (const [k, m] of Object.entries(jmena)) m.position.set(...GALAXIE[k]).sub(d).multiplyScalar(a);
    const doma = jmena[domov > 0.5 ? 'daleka' : 'my'].position; bod.position.copy(doma);
    for (const [k, m] of Object.entries(trubky)) { const kam = jmena[k === 'daleka' && domov > 0.5 ? 'my' : k].position; m.position.copy(doma); v.copy(kam).sub(doma); m.scale.set(1, v.length(), 1); m.quaternion.setFromUnitVectors(OSA, v.normalize()); }
  }
  for (const k of Object.keys(GALAXIE)) kotvy[`g-${k}`] = () => jmena[k].position.clone();
  return M;
}
