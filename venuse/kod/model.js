import { Mesh, SphereGeometry, Vector3 } from 'three';
import { zalozPlanetu, krajina } from '../../spolecne/kod/planeta3d.js';
import { VRSTVY, POLOMER, PRUMER, SOPKA } from './vypocet.js';

export const MISTA = { maxwell: { sirka: 65.2, delka: 3.3, vzd: 0.72 }, maat: { sirka: 0.9, delka: -165.5, vzd: 0.72 }, venera: { sirka: -7.5, delka: -57, vzd: 0.8 } };

export function vytvorModel(platno) {
  const M = zalozPlanetu(platno, {
    polomer: POLOMER, barva: 0xb06a30, mapa: 'data/venuse.webp', svahy: 'data/venuse-svahy.webp', mista: MISTA, celo: [12, -150], vrstvy: VRSTVY, posuny: { kura: -2.7, plast: 0.1, jadro: 3.3 },
    srovnani: [{ id: 'zeme', km: PRUMER.zeme, x: -1.95, mapa: 'data/zeme.webp', barva: 0x2b5fa8, naklon: 23.4, natoceni: -100, den: 1 }, { id: 'venuse', km: PRUMER.venuse, x: 1.95, mapa: 'data/venuse.webp', barva: 0xb06a30, den: -243, natoceni: 60 }],
    miraSrovnani: [2.1, 3.9], rychlost: 1,
    dalsi: { sopka: { smer: new Vector3(-0.12, 0.34, 1), cil: [0, 0.35, 0], mira: [1.75, 3.2], pridej: 0, meze: [0.4, 1.3], uhly: [0.25, 1.42], svetlo: [-0.8, 0.4] } },
    ukaz(api, s) { if (api.jaky() === 'sopka') sopka.zvedni(s.zvetseni); if (api.jaky() === 'glob') { mraky.visible = s.mraky > 0; mraky.material.opacity = Math.min(1, s.mraky / 100); } },
    kontrola: () => ({ sopka: { nacteno: sopka.nacteno, zvetseno: sopka.zvetseno(), snezka: sopka.tyce.snezka.scale.y }, mraky: mraky.visible ? mraky.material.opacity : 0 }),
  });
  // mraky zakrývají celou planetu, na modelu jdou odkrýt
  const mraky = new Mesh(new SphereGeometry(M.R * 1.012, 96, 64), M.V.obrazek('data/mraky.webp', M.V.latka(0xffffff, { transparent: true, depthWrite: false }))); M.glob.add(mraky);
  const sopka = krajina(M, M.pohledy.sopka, { vysky: 'data/sopka.bin', mapa: 'data/sopka.webp', barva: 0xc8742f, km: SOPKA.km, nula: SOPKA.okoli, sloupy: [{ id: 'snezka', x: -1.5, z: 1.3, km: SOPKA.snezka, barva: 0x7fd0ff }] });
  M.kotvy.snezka = () => sopka.tyce.snezka.localToWorld(new Vector3(0, 0.5, 0));
  M.kotvy.vrchol = () => new Vector3(0.17, sopka.vyska(0.17, 0.36), 0.36);
  M.sopka = sopka; return M;
}
