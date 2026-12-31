import { Mesh, Vector3, RingGeometry, TorusGeometry, CylinderGeometry, SphereGeometry, MeshBasicMaterial, DoubleSide } from 'three';
import { zalozPlanetu } from '../../spolecne/kod/planeta3d.js';
import { naKouli } from '../../spolecne/kod/vesmir3d.js';
import { VRSTVY, POLOMER, PRUMER, HAUMEA, OTOCKA, DVOJICE, STRED, uhelDvojice, otocekHaumey } from './vypocet.js';

const rad = Math.PI / 180, NIC = 'data/neznamo.webp', SEDA = 0x5c6880;
export const MISTA = { srdce: { sirka: 24, delka: -3, vzd: 0.72 }, velryba: { sirka: -6, delka: -52, vzd: 0.72 }, hory: { sirka: -15, delka: -7, vzd: 0.5 }, prazdno: { sirka: -58, delka: -20, vzd: 0.8 } };
export const CERES = { occator: { sirka: 19.8, delka: 59.3 }, ahuna: { sirka: -10.5, delka: 136 }, kerwan: { sirka: -11, delka: -56 } };
// Pluto a Charon: velikosti i vzdálenost ve správném poměru
const MIRA = 6 / DVOJICE.dalka, RP = (PRUMER.pluto / 2) * MIRA, RCH = (PRUMER.charon / 2) * MIRA, KP = STRED * MIRA, KCH = 6 - KP;
const RADA = [['mesic', -6.05, 'data/mesic.webp', 0xa8a49c], ['pluto', -2.75, 'data/pluto.webp', 0xb9a08c], ['eris', 0, NIC, SEDA], ['haumea', 2.7, NIC, SEDA], ['makemake', 5, NIC, SEDA], ['ceres', 6.75, 'data/ceres.webp', 0x8a857a]];

export function vytvorModel(platno) {
  const M = zalozPlanetu(platno, {
    polomer: POLOMER, barva: 0xb9a08c, mapa: 'data/pluto.webp', mista: MISTA, celo: [2, -18], vrstvy: VRSTVY, posuny: { led: -2.6, ocean: 0.1, jadro: 3.2 }, rozlozeno: [0.2, 2.9],
    srovnani: RADA.map(([id, x, mapa, barva]) => ({ id, km: id === 'haumea' ? HAUMEA[0] : PRUMER[id], x, mapa, barva, den: OTOCKA[id], natoceni: { mesic: -90, pluto: -72, ceres: -140 }[id] || 0 })),
    miraSrovnani: [2.2, 7.7], rychlost: 0.5,
    dalsi: {
      dvojice: { smer: new Vector3(0, 0.5, 1), cil: [0, -0.55, 0], mira: [2.75, 5.9], pridej: 0.8, svetlo: [0.2, 0.5], okoli: 0.6 },
      ceres: { smer: new Vector3(0, 0, 1), mira: [1.35, 1.35], pridej: 1, meze: [0.4, 1.3], svetlo: [-0.45, 0.4], okoli: 0.8 },
      haumea: { smer: new Vector3(0, 0.42, 1), mira: [1.35, 2.3], pridej: 1, svetlo: [-0.5, 0.5] },
    },
    ukaz(api, s) {
      const p = api.jaky();
      if (p === 'dvojice') { const u = uhelDvojice(s.den) * rad; for (const [t, k] of [[pluto, KP], [charon, -KCH]]) { t.position.set(k * Math.cos(u), 0, -k * Math.sin(u)); t.rotation.y = u; } }
      if (p === 'ceres') { telo.rotation.y = (-90 - s.cPohled[1]) * rad; naklon.rotation.x = s.cPohled[0] * rad; }
      if (p === 'haumea') vejce.rotation.y = otocekHaumey(s.hodin) * 2 * Math.PI;
    },
    kontrola: () => ({ dvojice: { pluto: pluto.position.toArray(), charon: charon.position.toArray(), rp: RP, rch: RCH, otocka: [pluto.rotation.y, charon.rotation.y], srdce: srdce().toArray() }, cPohled: [naklon.rotation.x / rad, -90 - telo.rotation.y / rad], haumea: { uhel: vejce.rotation.y, tvar: vejce.scale.toArray() } }),
  });
  const { V, pohledy, kotvy } = M;
  const vejceTvar = (o) => o.scale.set(1, HAUMEA[2] / HAUMEA[0], HAUMEA[1] / HAUMEA[0]); vejceTvar(M.telesa.haumea.k); kotvy.haumea = () => new Vector3(M.telesa.haumea.g.position.x, (-M.telesa.haumea.r * HAUMEA[2]) / HAUMEA[0], 0);

  // Pluto a Charon obíhají kolem společného středu; strana s délkou 0 u obou míří k tomu druhému
  const obal = (r, m) => { const g = V.skupina(pohledy.dvojice); V.koule(g, r, m, 64); return g; }, pluto = obal(RP, M.povrch), charon = obal(RCH, V.obrazek('data/charon.webp', V.latka(0x9a9690)));
  pluto.children[0].rotation.y = 0; charon.children[0].rotation.y = 0;
  const srdce = () => pluto.children[0].localToWorld(naKouli(MISTA.srdce.sirka, MISTA.srdce.delka, RP));
  for (const [r, b] of [[KP, 0xf0b8a0], [KCH, 0x9fb6d6]]) { const k = new Mesh(new TorusGeometry(r, 0.012, 8, 160), new MeshBasicMaterial({ color: b })); k.rotation.x = Math.PI / 2; pohledy.dvojice.add(k); }
  pohledy.dvojice.add(new Mesh(new SphereGeometry(0.07, 20, 16), new MeshBasicMaterial({ color: 0xffd23f })));
  kotvy['d-stred'] = () => new Vector3(0, 0, 0); kotvy['d-pluto'] = () => new Vector3(0, 0, 0).add(pluto.position); kotvy['d-charon'] = () => new Vector3(0, 0, 0).add(charon.position);

  const naklon = V.skupina(pohledy.ceres), telo = V.skupina(naklon); V.koule(telo, 1, V.obrazek('data/ceres.webp', V.latka(0x8a857a)), 128);
  for (const [k, m] of Object.entries(CERES)) kotvy[`c-${k}`] = () => telo.localToWorld(naKouli(m.sirka, m.delka, 1));

  // Haumea: skutečný tvar, povrch nikdo neviděl; prstenec má poloměr 2 287 km
  const vejce = V.skupina(pohledy.haumea), H = 2 / HAUMEA[0]; V.koule(vejce, 1, V.obrazek(NIC, V.latka(SEDA)), 96); vejceTvar(vejce);
  const prsten = new Mesh(new RingGeometry(2252 * H, 2322 * H, 160), new MeshBasicMaterial({ color: 0xb9c6d8, side: DoubleSide })); prsten.rotation.x = Math.PI / 2; pohledy.haumea.add(prsten);
  const osa = new Mesh(new CylinderGeometry(0.014, 0.014, 1.7, 12), new MeshBasicMaterial({ color: 0xffd23f })); pohledy.haumea.add(osa);
  kotvy['h-osa'] = () => new Vector3(0, 0.84, 0); kotvy['h-prsten'] = () => new Vector3(-2287 * H * Math.cos(0.5), 0, 2287 * H * Math.sin(0.5));
  const videt = M.videt; M.videt = (k) => (k.startsWith?.('c-') ? kotvy[k]().z > 0.25 : videt(k));
  return M;
}
