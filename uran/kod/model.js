import { Mesh, Vector3, TorusGeometry, CylinderGeometry, ConeGeometry, MeshBasicMaterial } from 'three';
import { zalozPlanetu } from '../../spolecne/kod/planeta3d.js';
import { VRSTVY, POLOMER, PRUMER, ZPLOSTENI, OTOCKA, PRSTENCE, SKLON } from './vypocet.js';

const rad = Math.PI / 180, R = 2, NA_BOKU = 180 - SKLON.uran; // severní pól je o 98° od jižního směru osy, planeta se proto točí pozpátku
export const MISTA = { prstence: { sirka: 28, delka: 0, vzd: 1 }, cepicka: { sirka: 74, delka: 90, vzd: 0.72 }, mraky: { sirka: 31, delka: 40, vzd: 0.6 } };
export const MESICE = ['miranda', 'ariel', 'umbriel', 'titania', 'oberon'], RADA = { miranda: -3.55, ariel: -2.2, umbriel: -0.35, titania: 1.7, oberon: 3.9 }, RM = Object.fromEntries(MESICE.map((k) => [k, PRUMER[k] / PRUMER.titania]));

export function vytvorModel(platno) {
  let mira = 0;
  const M = zalozPlanetu(platno, {
    polomer: POLOMER, barva: 0xbee5e8, mapa: 'data/uran.webp', mista: MISTA, celo: [28, 0], sklon: NA_BOKU, smer: -1, vrstvy: VRSTVY, posuny: { plyn: -2.7, plast: 0.2, jadro: 2.9 }, rozlozeno: [0.2, 2.7],
    srovnani: [{ id: 'zeme', km: PRUMER.zeme, x: -2.6, mapa: 'data/zeme.webp', barva: 0x1d4f8f, naklon: SKLON.zeme, natoceni: -100, den: 1 }, { id: 'uran', km: PRUMER.uran, x: 0.9, mapa: 'data/uran.webp', barva: 0xbee5e8, naklon: NA_BOKU, den: -OTOCKA / 24 }],
    miraSrovnani: [3.35, 3.6], rychlost: 0.8,
    dalsi: {
      glob: { smer: new Vector3(0.5, 0.16, 1), mira: [4.2, 3.4], pridej: 1, meze: [0.42, 1.25], svetlo: [0.5, 0.42] },
      osy: { smer: new Vector3(0, 0.05, 1), mira: [1.85, 3.5], pridej: 1 },
      mesice: { smer: new Vector3(0, 0.04, 1), mira: [1.5, 4.85], pridej: 0.6, meze: [0.3, 1.3] },
    },
    ukaz(api, s) {
      const p = api.jaky();
      if (p === 'glob') tyc.visible = !s.misto;
      if (p === 'osy') { osy.uran.g.rotation.z = -s.sklon * rad; uhel('uran', s.sklon); for (const [k, h] of [['zeme', 24], ['uran', OTOCKA]]) osy[k].k.rotation.y = (s.uhel * 24) / h; }
      if (p === 'mesice') for (const k of MESICE) { mesice[k].rotation.y = s.otoceni; mesice[k].visible = !vybrany || k === vybrany; }
    },
    kontrola: () => ({ prstencu: prsteny.length, tyc: tyc.visible, sklonOsy: { zeme: -osy.zeme.g.rotation.z / rad, uran: -osy.uran.g.rotation.z / rad }, tociOsy: { zeme: osy.zeme.k.rotation.y, uran: osy.uran.k.rotation.y }, mesice: RM, rada: RADA, zoom: vybrany, otoceni: mesice.titania.rotation.y, naBoku: -pohledy.glob.rotation.z / rad, zplosteni: M.glob.scale.y }),
  });
  const { V, pohledy, kotvy } = M, latka = V.latka;
  M.glob.scale.y = ZPLOSTENI; M.telesa.uran.k.scale.y = ZPLOSTENI;

  // prstence: skutečné vzdálenosti od středu, tloušťka je nakreslená větší
  const prsteny = [], prsten = (rodic, r) => PRSTENCE.map((q) => { const m = new Mesh(new TorusGeometry((q.r / POLOMER) * r, r * (q.id === 'epsilon' ? 0.009 : 0.0042), 8, 200), latka(q.id === 'epsilon' ? 0xb9c3cf : 0x8792a1)); m.rotation.x = Math.PI / 2; rodic.add(m); return m; });
  prsteny.push(...prsten(pohledy.glob, R)); prsten(M.telesa.uran.g, M.telesa.uran.r);

  // osa: tyč skrz planetu, šipka na severním konci
  const zluta = new MeshBasicMaterial({ color: 0xffd23f }), osaTyc = (r, delka = 1.45) => { const g = V.skupina(new Mesh()), t = new Mesh(new CylinderGeometry(r * 0.018, r * 0.018, 2 * r * delka, 16), zluta), h = new Mesh(new ConeGeometry(r * 0.065, r * 0.2, 24), zluta); h.position.y = r * delka; g.add(t, h); return g; };
  const tyc = new Mesh(new CylinderGeometry(R * 0.018, R * 0.018, R * 2.9, 16), zluta); pohledy.glob.add(tyc);
  kotvy.prstence = () => pohledy.glob.localToWorld(new Vector3(0, 0, (PRSTENCE.at(-1).r / POLOMER) * R)); kotvy.osa = () => pohledy.glob.localToWorld(new Vector3(0, R * 1.4, 0));
  kotvy.cepicka = () => pohledy.glob.localToWorld(new Vector3(0, R * ZPLOSTENI, 0));
  const videt = M.videt; M.videt = (k) => (k === 'prstence' ? true : videt(k));

  // osy vedle sebe: obě planety stejně velké, svislá čárkovaná čára je kolmo k dráze
  const bila = new MeshBasicMaterial({ color: 0x8fa4c4 }), osy = Object.fromEntries([['zeme', -1.85, SKLON.zeme], ['uran', 1.85, SKLON.zeme]].map(([k, x, u]) => {
    const g = V.skupina(pohledy.osy), v = V.skupina(g), k1 = V.koule(v, 1, k === 'zeme' ? V.obrazek('data/zeme.webp', latka(0x1d4f8f)) : M.povrch, 96); g.position.x = x; g.rotation.z = -u * rad; if (k === 'uran') { k1.scale.y = ZPLOSTENI; v.rotation.x = Math.PI; prsten(g, 1).forEach((m) => { m.material.color.multiplyScalar(0.9); }); } g.add(osaTyc(1, 1.42));
    for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const c = new Mesh(new CylinderGeometry(0.009, 0.009, 0.055, 8), bila); c.position.set(x, s * (1.08 + i * 0.085), 0); if (i < 6 && s > 0) pohledy.osy.add(c); }
    kotvy[`o-${k}`] = () => g.localToWorld(new Vector3(0, 1.5, 0)); kotvy[`s-${k}`] = () => new Vector3(x, -1.05, 0); return [k, { g, k: { get rotation() { return { get y() { return k === 'uran' ? -k1.rotation.y : k1.rotation.y; }, set y(q) { k1.rotation.y = k === 'uran' ? -q : q; } }; } } }];
  }));

  // oblouk od svislice k ose: tak se měří sklon
  const oblouky = {}, uhel = (k, st) => { const o = oblouky[k]; if (o.st === st) return; o.st = st; o.m.geometry.dispose(); o.m.geometry = new TorusGeometry(1.27, 0.014, 8, 72, Math.max(0.01, st * rad)); o.m.rotation.z = Math.PI / 2 - st * rad; };
  for (const k of ['zeme', 'uran']) { const m = new Mesh(new TorusGeometry(1.27, 0.014, 8, 8, 0.01), bila); m.position.x = osy[k].g.position.x; pohledy.osy.add(m); oblouky[k] = { m, st: 0 }; uhel(k, SKLON.zeme); }

  // měsíce ve správném poměru, natočené jižní půlkou k nám; severní nikdo neviděl
  const mesice = {}; let vybrany = null;
  for (const k of MESICE) { const o = V.skupina(pohledy.mesice), g = V.skupina(o); o.position.x = RADA[k]; g.rotation.x = -48 * rad; V.koule(g, RM[k], V.obrazek(`data/${k}.webp`, latka(0x9a978f)), 72); mesice[k] = o; kotvy[`m-${k}`] = () => new Vector3(RADA[k], -RM[k], 0); }
  const vychozi = M.vychozi; M.vychozi = () => { vychozi(); if (M.jaky() === 'mesice' && vybrany) { const r = RM[vybrany]; V.pohled(new Vector3(0, 0.05, 1).normalize(), new Vector3(RADA[vybrany], 0, 0), V.odstup(r * 1.35, r * 1.35) + r * 0.5, [0.4, 1.4]); } };
  M.naMesic = (k) => { vybrany = k; if (M.jaky() === 'mesice') { M.vychozi(); V.prekresli(); } };
  return M;
}
