import { zalozPlanetu, krajina, usek } from '../../spolecne/kod/planeta3d.js';
import { Vector3 } from 'three';
import { VRSTVY, POLOMER, PRUMER, UTES } from './vypocet.js';

export const MISTA = { caloris: { sirka: 31, delka: 162, vzd: 0.78 }, hokusai: { sirka: 57.8, delka: 16.6, vzd: 0.62 }, utes: { sirka: 58.3, delka: -53, vzd: 0.44 }, pol: { sirka: 86, delka: 0, vzd: 0.62 } };

export function vytvorModel(platno) {
  const M = zalozPlanetu(platno, {
    polomer: POLOMER, barva: 0x9a9086, mapa: 'data/merkur.webp', svahy: 'data/merkur-svahy.webp', mista: MISTA, celo: [24, 12], vrstvy: VRSTVY, posuny: { kura: -3.5, plast: -1.3, jadro: 1.5, vnitrni: 3.9 },
    srovnani: [{ id: 'zeme', km: PRUMER.zeme, x: -1.35, mapa: 'data/zeme.webp', barva: 0x2b5fa8, naklon: 23.4, natoceni: -100, den: 1 }, { id: 'merkur', km: PRUMER.merkur, x: 1.35, mapa: 'data/merkur.webp', barva: 0x9a9086, den: 58.6, natoceni: -110 }, { id: 'mesic', km: PRUMER.mesic, x: 2.85, mapa: 'data/mesic.webp', barva: 0xa9a9a6, den: 27.3, natoceni: -90 }],
    miraSrovnani: [2.15, 3.45], rychlost: 1,
    dalsi: { utes: { smer: new Vector3(-1, 0.52, 0.1), cil: [0, 0, 0], mira: [1.95, 3.3], pridej: 0, meze: [0.4, 1.3], uhly: [0.25, 1.42], svetlo: [-0.9, 0.35] } },
    ukaz(api, s) { if (api.jaky() === 'utes') utes.zvedni(s.zvetseni); },
    kontrola: () => ({ utes: { nacteno: utes.nacteno, zvetseno: utes.zvetseno(), snezka: utes.tyce.snezka.scale.y } }),
  });
  const utes = krajina(M, M.pohledy.utes, { vysky: 'data/utes.bin', mapa: 'data/utes.webp', barva: 0x8a8278, km: UTES.km, nula: UTES.dno, sloupy: [{ id: 'snezka', x: -0.62, z: -0.12, km: UTES.snezka, barva: 0xffd23f }] });
  M.kotvy.snezka = () => utes.tyce.snezka.localToWorld(new Vector3(0, 0.5, 0));
  M.kotvy.hrana = () => new Vector3(-0.14, utes.vyska(-0.14, 0.05), 0.05);
  M.kotvy.krater = () => new Vector3(-1.15, utes.vyska(-1.15, 0.75), 0.75);
  M.utes = utes; return M;
}
