import { Vector3 } from 'three';
import { zalozPlanetu, krajina } from '../../spolecne/kod/planeta3d.js';
import { VRSTVY, POLOMER, PRUMER, TYCHO, uhelPo } from './vypocet.js';

export const MISTA = { klid: { sirka: 0.67, delka: 23.47, vzd: 0.7 }, kopernik: { sirka: 9.62, delka: -20.08, vzd: 0.62 }, tycho: { sirka: -43.31, delka: -11.36, vzd: 0.66 }, odvracena: { sirka: 4, delka: 180, vzd: 1 } };

export function vytvorModel(platno) {
  const svit = new Vector3(), M = zalozPlanetu(platno, {
    polomer: POLOMER, barva: 0x9c968c, mapa: 'data/mesic.webp', svahy: 'data/mesic-svahy.webp', mista: MISTA, celo: [4, 0], vrstvy: VRSTVY, posuny: { kura: -3.5, plast: -1.1, tavena: 1.75, vnejsi: 2.95, vnitrni: 3.8 }, rozlozeno: [0.2, 3.7],
    srovnani: [{ id: 'zeme', km: PRUMER.zeme, x: -1.5, mapa: 'data/zeme.webp', barva: 0x1d4f8f, naklon: 23.4, natoceni: -100, den: 1 }, { id: 'merkur', km: PRUMER.merkur, x: 1.75, mapa: 'data/merkur.webp', barva: 0x9b938a, den: 58.6 }, { id: 'mesic', km: PRUMER.mesic, x: 3.55, mapa: 'data/mesic.webp', barva: 0x9c968c, den: 27.3 }],
    miraSrovnani: [2.1, 4.4], rychlost: 1,
    dalsi: {
      faze: { smer: new Vector3(0, 0, 1), cil: [0, 0, 0], mira: [2.5, 2.7], pridej: 1, meze: [0.4, 1.2], odkud: svit, okoli: 0.045 },
      krater: { smer: new Vector3(-0.1, 0.42, 1), cil: [0, 0.1, 0], mira: [1.75, 3.2], pridej: 0, meze: [0.4, 1.3], uhly: [0.2, 1.42], svetlo: [-0.95, 0.25] },
    },
    ukaz(api, s) { M.V.slunce.intensity = api.jaky() === 'faze' ? 5.5 : 3; if (api.jaky() === 'krater') krater.zvedni(s.zvetseni); if (api.jaky() === 'faze') { const u = (uhelPo(s.dny) * Math.PI) / 180; svit.set(Math.sin(u), 0, -Math.cos(u)); } }, // při novu je Slunce za Měsícem, při úplňku za námi, dorůstající Měsíc svítí zprava
    kontrola: () => ({ svit: [...svit].map((x) => +x.toFixed(3)), krater: { nacteno: krater.nacteno, zvetseno: krater.zvetseno(), snezka: krater.tyce.snezka.scale.y } }),
  });
  // Měsíc, jak ho vidíme ze Země: pořád stejná strana, otáčí se jen směr světla
  const koule = M.V.koule(M.pohledy.faze, M.R, M.povrch, 128); koule.rotation.y = -Math.PI / 2; // nultý poledník míří k nám
  const krater = krajina(M, M.pohledy.krater, { vysky: 'data/tycho.bin', mapa: 'data/tycho.webp', barva: 0x9c968c, km: TYCHO.km, nula: TYCHO.dno, sloupy: [{ id: 'snezka', x: -1.05, z: 0.75, km: 1.6, barva: 0x7fd0ff }] });
  M.kotvy.snezka = () => krater.tyce.snezka.localToWorld(new Vector3(0, 0.5, 0));
  const bod = (x, z) => () => new Vector3(x, krater.vyska(x, z), z); M.kotvy.hora = bod(0, 0.036); M.kotvy.okraj = bod(1.55, -1.12);
  M.krater = krater; return M;
}
