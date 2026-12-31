import { Mesh, Vector3, TorusGeometry, CylinderGeometry, ConeGeometry, MeshBasicMaterial } from 'three';
import { zalozPlanetu } from '../../spolecne/kod/planeta3d.js';
import { naKouli } from '../../spolecne/kod/vesmir3d.js';
import { VRSTVY, POLOMER, PRUMER, ZPLOSTENI, OTOCKA, SKLON, SKLON_TRITONU, uhelObehu, uhelPlanety } from './vypocet.js';

const rad = Math.PI / 180;
export const MISTA = { skvrna: { sirka: -20, delka: 0, vzd: 0.62 }, skutr: { sirka: -42, delka: -38, vzd: 0.62 }, rychle: { sirka: 27, delka: 38, vzd: 0.7 } };
export const TRITON = { cepicka: { sirka: -52, delka: 8 }, meloun: { sirka: 27, delka: -40 }, pruhy: { sirka: -29, delka: 36 }, sever: { sirka: 68, delka: 0 } };
const DRAHY = { triton: 3.1, proteus: 1.95 }, VELKE = { triton: 0.24, proteus: 0.1 }, SMER = { triton: 0xff7a5c, proteus: 0x7fd68a };

export function vytvorModel(platno) {
  const M = zalozPlanetu(platno, {
    polomer: POLOMER, barva: 0xa4d4eb, mapa: 'data/neptun.webp', mista: MISTA, celo: [-14, 4], vrstvy: VRSTVY, posuny: { plyn: -2.7, plast: 0.2, jadro: 2.95 }, rozlozeno: [0.2, 2.7],
    srovnani: [{ id: 'zeme', km: PRUMER.zeme, x: -3.55, mapa: 'data/zeme.webp', barva: 0x1d4f8f, naklon: SKLON.zeme, natoceni: -100, den: 1 }, { id: 'uran', km: PRUMER.uran, x: -0.95, mapa: 'data/uran.webp', barva: 0xbee5e8, naklon: 180 - SKLON.uran, den: -OTOCKA.uran / 24 }, { id: 'neptun', km: PRUMER.neptun, x: 2.75, mapa: 'data/neptun.webp', barva: 0xa4d4eb, naklon: SKLON.neptun, den: OTOCKA.neptun / 24 }],
    miraSrovnani: [2.1, 4.7], rychlost: 0.8,
    dalsi: {
      obeh: { smer: new Vector3(0, 0.62, 1), mira: [2.5, 3.6], pridej: 1.2, svetlo: [0.3, 0.6] },
      triton: { smer: new Vector3(0, 0, 1), mira: [1.35, 1.35], pridej: 1, meze: [0.4, 1.3], svetlo: [-0.35, 0.35], okoli: 0.75 },
    },
    ukaz(api, s) {
      const p = api.jaky();
      if (p === 'obeh') { koule.rotation.y = uhelPlanety(s.den) * rad; for (const k of ['triton', 'proteus']) mesice[k].position.copy(naDraze(k, uhelObehu(k, s.den) * rad)); }
      if (p === 'triton') { telo.rotation.y = (-90 - s.tPohled[1]) * rad; naklon.rotation.x = s.tPohled[0] * rad; }
    },
    kontrola: () => ({ zplosteni: M.glob.scale.y, obeh: { planeta: koule.rotation.y / rad, ...Object.fromEntries(Object.entries(mesice).map(([k, m]) => [k, (Math.atan2(-m.position.z, m.position.x / (k === 'triton' ? Math.cos(SKLON_TRITONU * rad) : 1)) / rad + 360) % 360])) }, tPohled: [naklon.rotation.x / rad, -90 - telo.rotation.y / rad], mistaTritonu: Object.fromEntries(Object.entries(TRITON).map(([k, m]) => [k, telo.localToWorld(naKouli(m.sirka, m.delka, 1)).z])) }),
  });
  const { V, pohledy, kotvy } = M, latka = V.latka;
  M.glob.scale.y = ZPLOSTENI; for (const k of ['neptun', 'uran']) M.telesa[k].k.scale.y = ZPLOSTENI;

  // Triton obíhá pozpátku: vzdálenosti jsou zkrácené, měsíce zvětšené
  const koule = V.koule(pohledy.obeh, 1.15, M.povrch, 96); koule.scale.y = ZPLOSTENI;
  const naDraze = (k, u) => { const r = DRAHY[k], v = new Vector3(r * Math.cos(u), 0, -r * Math.sin(u)); return k === 'triton' ? v.applyAxisAngle(new Vector3(0, 0, 1), SKLON_TRITONU * rad) : v; }; // kladný úhel = stejným směrem, jakým se točí planeta
  const mesice = { triton: V.koule(pohledy.obeh, VELKE.triton, V.obrazek('data/triton.webp', latka(0xcfc6b8)), 48), proteus: V.koule(pohledy.obeh, VELKE.proteus, latka(0x9aa0a8), 32) };
  for (const k of ['triton', 'proteus']) {
    const b = new MeshBasicMaterial({ color: SMER[k] }), kruh = new Mesh(new TorusGeometry(DRAHY[k], 0.014, 8, 160), b); kruh.rotation.x = Math.PI / 2; const g = V.skupina(pohledy.obeh); if (k === 'triton') g.rotation.z = SKLON_TRITONU * rad; g.add(kruh);
    for (const u of [40, 160, 280]) { const h = new Mesh(new ConeGeometry(0.085, 0.27, 20), b), a = u * rad, z = k === 'triton' ? -1 : 1; h.position.set(DRAHY[k] * Math.cos(a), 0, -DRAHY[k] * Math.sin(a)); h.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(-Math.sin(a) * z, 0, -Math.cos(a) * z)); g.add(h); }
    const m = naDraze(k, (k === 'triton' ? 22 : -38) * rad); kotvy[`o-${k}`] = () => m; // jméno drží na dráze, aby za běhu neskákalo
  }
  const osa = new Mesh(new CylinderGeometry(0.02, 0.02, 3.1, 12), new MeshBasicMaterial({ color: 0xffd23f })); pohledy.obeh.add(osa); kotvy['o-neptun'] = () => new Vector3(-0.62, 0.72, 0.62);

  // Triton zblízka: co nikdo neviděl, je na mapě vyšrafované
  const naklon = V.skupina(pohledy.triton), telo = V.skupina(naklon); V.koule(telo, 1, mesice.triton.material, 128);
  for (const [k, m] of Object.entries(TRITON)) kotvy[`t-${k}`] = () => telo.localToWorld(naKouli(m.sirka, m.delka, 1));
  const videt = M.videt; M.videt = (k) => (k.startsWith?.('t-') ? kotvy[k]().z > 0.25 : k.startsWith?.('o-') ? !zaKouli(kotvy[k]()) : videt(k));
  const smer = new Vector3(), zaKouli = (p) => { smer.copy(p).sub(M.kamera.position); const d = smer.length(); smer.normalize(); const t = -M.kamera.position.dot(smer), q = M.kamera.position.clone().addScaledVector(smer, t).length(); return t < d && q < 1.12; };
  return M;
}

