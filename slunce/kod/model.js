import { Mesh, Vector3, SphereGeometry, TorusGeometry, MeshBasicMaterial, Color } from 'three';
import { zalozPlanetu } from '../../spolecne/kod/planeta3d.js';
import { naKouli } from '../../spolecne/kod/vesmir3d.js';
import { VRSTVY, POLOMER, PRUMER, OTOCKA, stupnuZaDen } from './vypocet.js';

const rad = Math.PI / 180;
export const MISTA = { obri: { sirka: -14, delka: 0, vzd: 0.6 }, mala: { sirka: 5, delka: 41, vzd: 0.6 }, zrnka: { sirka: 24, delka: -14, vzd: 0.56 } };
export const RADA = [0, 15, 30, 45, 60, 75].flatMap((s) => (s ? [s, -s] : [s])); // šířky bodů, které spolu závodí

export function vytvorModel(platno) {
  const M = zalozPlanetu(platno, {
    polomer: POLOMER, barva: 0xffc23d, mapa: 'data/slunce.webp', mista: MISTA, celo: [-3, 0], vrstvy: VRSTVY, posuny: { fotosfera: -3.5, konvektivni: -0.9, zariva: 1.55, jadro: 3.35 }, rozlozeno: [0.2, 3.1],
    srovnani: [{ id: 'slunce', km: PRUMER.slunce, x: -1.25, mapa: 'data/slunce.webp', barva: 0xffc23d, natoceni: -90, den: OTOCKA.rovnik }, { id: 'jupiter', km: PRUMER.jupiter, x: 1.2, mapa: 'data/jupiter.webp', barva: 0xd8b48c, naklon: 3, den: 0.41354 }, { id: 'zeme', km: PRUMER.zeme, x: 2.2, mapa: 'data/zeme.webp', barva: 0x1d4f8f, naklon: 23.4, den: 1 }],
    miraSrovnani: [2.15, 3.35], rychlost: 0.8,
    dalsi: { otocka: { smer: new Vector3(0, 0.1, 1), mira: [2.3, 2.3], pridej: 1.1, uhly: [0.5, 2.6] } },
    ukaz(api, s) { if (api.jaky() === 'otocka') { dny.value = s.den; for (const b of body) b.m.position.copy(misto(b.sirka, s.den)); } },
    kontrola: () => ({ dny: dny.value, sviti: okraj.value, body: Object.fromEntries(body.map(({ sirka, m }) => [sirka, (Math.atan2(m.position.x, m.position.z) / rad + 360) % 360])) }),
  });
  const { V, pohledy, kotvy, povrch } = M;

  // Slunce svítí samo: žádná noční strana, jen okraj je tmavší a víc do oranžova
  const okraj = { value: 1 }, dny = { value: 0 };
  const sviti = (m, otaci) => {
    m.onBeforeCompile = (s) => {
      s.uniforms.okraj = okraj; s.uniforms.dny = dny;
      s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform float okraj; uniform float dny;\nvoid main() {')
        .replace('#include <opaque_fragment>', 'float mira = clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0); outgoingLight = diffuseColor.rgb * (1.0 - okraj * vec3(0.34, 0.6, 0.86) * (1.0 - mira));\n#include <opaque_fragment>');
      // každá šířka se posune podle své rychlosti: stejný vzorec jako stupnuZaDen
      if (otaci) s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `#ifdef USE_MAP
        float s2 = pow(sin((vMapUv.y - 0.5) * 3.14159265), 2.0); float zaDen = ${(360 / OTOCKA.rovnik).toFixed(4)} - ${(360 / OTOCKA.rovnik - 360 / OTOCKA.pol).toFixed(4)} * (2.396 * s2 + 1.787 * s2 * s2) / 4.183;
        diffuseColor *= texture2D(map, vec2(vMapUv.x - zaDen * dny / 360.0, vMapUv.y));
        #endif`);
    }; return m;
  };
  sviti(povrch, false);
  const tocici = sviti(V.obrazek('data/slunce.webp', V.latka(0xffc23d)), true), koule = V.koule(pohledy.otocka, 2, tocici, 128); koule.rotation.y = -Math.PI / 2;
  const misto = (sirka, den) => naKouli(sirka, -90 + stupnuZaDen(sirka) * den, 2.03), g = new SphereGeometry(0.062, 20, 14);
  const body = RADA.map((sirka) => { const m = new Mesh(g, new MeshBasicMaterial({ color: sirka ? 0xffffff : 0x3fd0ff })); m.position.copy(misto(sirka, 0)); pohledy.otocka.add(m); return { sirka, m }; });
  const bod = (s) => () => misto(s, dny.value); kotvy['r-rovnik'] = bod(0); kotvy['r-pol'] = bod(75);
  // Země je menší než puntík na konci vodítka: kolem ní je kroužek, puntík stojí pod ním a povrch je trochu zesvětlený, aby nezanikla
  const krouzek = new Mesh(new TorusGeometry(0.1, 0.008, 10, 48), new MeshBasicMaterial({ color: 0xffffff })); krouzek.position.x = 2.2; pohledy.srovnani.add(krouzek);
  pohledy.srovnani.children[2].children[0].material.emissive = new Color(0x3f86d8); kotvy.zeme = () => new Vector3(2.2, -0.13, 0);
  const videt = M.videt; M.videt = (k) => (k.startsWith?.('r-') ? kotvy[k]().dot(M.kamera.position) > 0.25 * M.kamera.position.length() : videt(k));
  return M;
}
