import {
  Shape, ExtrudeGeometry, Float32BufferAttribute, CylinderGeometry, ConeGeometry, SphereGeometry, BoxGeometry, CatmullRomCurve3, Vector3, Color, MeshStandardMaterial, MeshBasicMaterial, Mesh, DoubleSide,
} from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { dily } from '../../spolecne/kod/dily.js';
import { OBRYS, OBRYS_PLNY, REZ_HORNI, REZ_SPODNI, VODA_TUNEL, CESTA, STROJ, HALA, KOMORA, DRAT, SPODEK, hladiny } from './rozmery.js';

// Hora s přečerpávací elektrárnou, vpředu rozříznutá. x doprava, y nahoru, řez leží v rovině z = 0.
const ZADA = -3, TUNEL = 0.46, ROZESTUP = 0.95, DOBA = 45; // DOBA: za kolik sekund se nádrž naplní nebo vyprázdní

export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: SPODEK - 0.01, dosah: 9 }), { scena, kamera, ovladani, pridej } = zaklad;
  const { M, latka, ploche, skupina, valec, kvadr, drat } = dily(zaklad, barvy);
  const svetlo = scena.children.find((o) => o.isDirectionalLight), okoli = scena.children.find((o) => o.isHemisphereLight), DEN = new Color(0xffffff), VECER = new Color(0xffc48a);

  // ---------- hora: tráva nahoře, hlína a skála na řezu ----------
  const hlina = new Color('#b08d66'), skala = new Color('#8f7a63'), trava = new Color('#83ad5f'), hora = new MeshStandardMaterial({ vertexColors: true, roughness: 0.95 });
  const tvar = (body) => { const s = new Shape(); body.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return s; };
  function vrstva(body, z0, z1) {
    const g = new ExtrudeGeometry(tvar(body), { depth: z1 - z0, bevelEnabled: false }), n = g.attributes.normal, p = g.attributes.position, c = new Float32Array(p.count * 3), b = new Color(); g.translate(0, 0, z0);
    // na řezu je pod trávou hlína a hlouběji skála; dno nádrží a tunel jsou bez trávy
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), nadrz = (x > -4.36 && x < -1.24 && y < 3.59) || (x > 2.26 && x < 4.74 && y < 0.24) || y < 0.2; if (n.getY(i) > 0.3 && !nadrz) b.copy(trava); else b.copy(skala).lerp(hlina, Math.max(0, Math.min(1, (y - SPODEK) / 4))); b.toArray(c, i * 3); }
    g.setAttribute('color', new Float32BufferAttribute(c, 3)); return pridej(scena, g, hora);
  }
  vrstva(OBRYS_PLNY, ZADA, ZADA + 0.5); vrstva(OBRYS, ZADA + 0.5, -TUNEL); vrstva(REZ_HORNI, -TUNEL, 0); vrstva(REZ_SPODNI, -TUNEL, 0);

  // ---------- voda ----------
  const voda = latka(barvy.voda, { roughness: 0.16, metalness: 0.05 });
  const nadrz = (x0, x1, dno) => { const m = pridej(scena, new BoxGeometry(x1 - x0, 1, -ZADA - 0.56), voda); m.position.set((x0 + x1) / 2, 0, (ZADA + 0.44) / 2); m.castShadow = false; return (y) => { m.scale.y = y - dno; m.position.y = (y + dno) / 2; m.userData.hladina = y; }; };
  const naHorni = nadrz(-4.33, -1.2, 2.752), naDolni = nadrz(2.27, 4.73, -0.748);
  const vTunelu = new ExtrudeGeometry(tvar(VODA_TUNEL), { depth: 0.26, bevelEnabled: false }); vTunelu.translate(0, 0, -0.42); pridej(scena, vTunelu, voda).castShadow = false;

  // ---------- strojovna: dole turbína (čerpadlo), nahoře generátor (motor) na společné hřídeli ----------
  const [SX, SY] = STROJ, SZ = -0.08, tocna = skupina(); tocna.position.set(SX, 0, SZ);
  kvadr(scena, [HALA.x1 - HALA.x0, 0.07, TUNEL + 0.1], [(HALA.x0 + HALA.x1) / 2, KOMORA.y1 + 0.02, -TUNEL / 2 + 0.05], M.ocel);
  valec(tocna, 0.065, 1.62, [0, SY + 0.78, 0], M.kov);
  valec(tocna, 0.15, 0.4, [0, SY, 0], M.kov); valec(tocna, 0.4, 0.05, [0, SY + 0.21, 0], M.ocel); valec(tocna, 0.36, 0.05, [0, SY - 0.21, 0], M.ocel);
  for (let i = 0; i < 9; i++) { const g = skupina(tocna); g.position.y = SY; g.rotation.y = (i / 9) * Math.PI * 2; const l = kvadr(g, [0.25, 0.38, 0.035], [0.26, 0, 0], M.mosaz); l.rotation.y = 0.6; }
  const GY = (HALA.y0 + HALA.y1) / 2 - 0.02, severni = latka(barvy.sever, { roughness: 0.5 }), jizni = latka(barvy.jih, { roughness: 0.5 });
  valec(tocna, 0.24, 0.52, [0, GY, 0], M.tmava);
  for (let i = 0; i < 8; i++) { const g = skupina(tocna); g.position.y = GY; g.rotation.y = (i / 8) * Math.PI * 2; kvadr(g, [0.12, 0.46, 0.17], [0.27, 0, 0], i % 2 ? severni : jizni); }
  const stator = pridej(scena, new CylinderGeometry(0.46, 0.46, 0.6, 40, 1, true, Math.PI / 2, Math.PI), latka(barvy.med, { roughness: 0.4, metalness: 0.25, side: DoubleSide })); stator.position.set(SX, GY, SZ);
  for (const s of [-0.31, 0.31]) { const k = pridej(scena, new CylinderGeometry(0.5, 0.5, 0.05, 40, 1, false, Math.PI / 2, Math.PI), M.ocel); k.position.set(SX, GY + s, SZ); }

  // ---------- vedení, domy a sluneční panely ----------
  const vedeni = DRAT.map(([x, y], i) => new Vector3(x, y, i < 2 ? 0.05 : -0.9)), kabel = drat(scena, vedeni, { r: 0.028, mat: M.tmava, zaobleni: 0.25 });
  for (const x of [DRAT[2][0], DRAT[3][0]]) { kvadr(scena, [0.09, 1.42, 0.09], [x, 0.94, -0.9], M.tmava); kvadr(scena, [0.09, 0.08, 0.8], [x, 1.55, -0.9], M.tmava); }
  const omitka = latka('#f3ead6', { roughness: 0.9 }), strecha = latka('#b5533a', { roughness: 0.8 }), okno = new MeshStandardMaterial({ color: 0x51606e, emissive: 0xffc83d, emissiveIntensity: 0, roughness: 0.4 });
  for (const [x, z, v] of [[5.75, -0.9, 1.1], [6.5, -1.9, 0.95], [5.5, -2.35, 0.9]]) {
    const g = skupina(); g.position.set(x, 0.25, z); g.scale.setScalar(v); kvadr(g, [0.72, 0.5, 0.62], [0, 0.25, 0], omitka); const s = pridej(g, new CylinderGeometry(0.02, 0.58, 0.36, 4), strecha); s.rotation.y = Math.PI / 4; s.position.y = 0.67; s.scale.z = 0.94;
    for (const dx of [-0.18, 0.18]) kvadr(g, [0.16, 0.19, 0.03], [dx, 0.27, 0.31], okno);
  }
  const panel = latka('#1d3f77', { roughness: 0.25, metalness: 0.3 }); for (const [x, z] of [[6.35, -0.55], [5.45, -0.3], [6.35, -0.05]]) { const p = kvadr(scena, [0.72, 0.04, 0.36], [x, 0.44, z - 0.05], panel); p.rotation.x = 0.6; kvadr(scena, [0.05, 0.2, 0.05], [x, 0.34, z - 0.1], M.kov); }
  const jehlici = latka('#4d7f45', { roughness: 0.95 }), kmen = latka('#7a5a3c', { roughness: 0.95 });
  for (const [x, y, z, v] of [[-4.95, 3.1, -0.7, 0.8], [-4.9, 3.15, -1.9, 1], [-0.45, 2.75, -1.2, 0.9], [-0.05, 2.05, -2.3, 1.1], [0.35, 1.67, -0.75, 0.75], [0.85, 1.08, -1.6, 1], [1.3, 0.62, -2.5, 0.9], [1.35, 0.55, -0.5, 0.7]]) { const g = skupina(); g.position.set(x, y, z); g.scale.setScalar(v); valec(g, 0.05, 0.3, [0, 0.1, 0], kmen); const k = pridej(g, new ConeGeometry(0.24, 0.72, 12), jehlici); k.position.y = 0.55; }
  const slunce = new Mesh(new SphereGeometry(0.42, 32, 20), new MeshBasicMaterial({ color: 0xffc21a, toneMapped: false })); slunce.position.set(3.4, 3.7, -3); scena.add(slunce);

  // ---------- šipky: voda v přivaděči a energie po vedení ----------
  const osa = new CatmullRomCurve3(CESTA.map(([x, y]) => new Vector3(x, y, 0.02)).flatMap((b, i, a) => (i && i < a.length - 1 ? [b.clone().lerp(a[i - 1], 0.12), b.clone().lerp(a[i + 1], 0.12)] : [b])), false, 'centripetal');
  const sada = (krivka, mat, v, z = 0) => { const delka = krivka.getLength(), n = Math.floor(delka / ROZESTUP), krok = delka / n; return { krivka, delka, krok, z, sipky: Array.from({ length: n }, () => { const m = new Mesh(new ConeGeometry(0.1 * v, 0.3 * v, 18), mat); scena.add(m); return m; }) }; };
  const proudVody = sada(osa, ploche('#ffffff'), 0.95), energie = sada(kabel, ploche(barvy.energie), 1.15);
  const smerY = new Vector3(0, 1, 0), t3 = new Vector3();
  function rozmisti(s, smer) { s.sipky.forEach((m, i) => {
    const d = (((i + 0.5) * s.krok + smer * faze) % s.delka + s.delka) % s.delka; m.visible = smer !== 0 && d > 0.16 && d < s.delka - 0.16; if (!m.visible) return;
    s.krivka.getPointAt(d / s.delka, m.position); s.krivka.getTangentAt(d / s.delka, t3).multiplyScalar(smer); m.quaternion.setFromUnitVectors(smerY, t3);
    if (s === proudVody && Math.abs(m.position.x - SX) < 0.5) m.visible = false; // v turbíně by šipka zakrývala kolo
  }); }

  let ted = { smer: 0, vecer: false }, n = 0.5, cil = 0.5, faze = 0, uhel = 0, vecer = 0;
  const usad = () => {
    const h = hladiny(n); naHorni(h.horni); naDolni(h.dolni); tocna.rotation.y = uhel; const s = tece() ? ted.smer : 0; rozmisti(proudVody, s); rozmisti(energie, s);
    svetlo.color.copy(DEN).lerp(VECER, vecer); svetlo.intensity = 2.2 - 1.25 * vecer; okoli.intensity = 0.6 - 0.1 * vecer; okno.emissiveIntensity = 1.6 * vecer; slunce.visible = vecer < 0.5;
  };
  // smer 1: voda teče dolů a vyrábí se, −1: voda se čerpá nahoru, 0: stojí
  const tece = () => ted.smer !== 0 && (ted.smer > 0 ? n > cil : n < cil);

  const SMER = new Vector3(0, 0.4, 1).normalize(), v = new Vector3(), STRED = new Vector3(0.9, 0.95, -1.1), W = 6.45, H = 3.35;
  const vychozi = () => { const tan = Math.tan((kamera.fov * Math.PI) / 360); zaklad.pohled(SMER, STRED, Math.max(H / tan, W / (tan * kamera.aspect)) + 1.3); };
  const kotvy = { horni: () => v.set(-2.9, hladiny(n).horni, -1), privadec: () => v.set(-1.3, 0.72, 0), generator: () => v.set(SX + 0.33, GY + 0.1, 0.12), turbina: () => v.set(SX + 0.3, SY, 0.25), dolni: () => v.set(3.5, hladiny(n).dolni, -0.6), domy: () => v.set(6.1, 0.8, -0.9) };
  return {
    ovladani, vychozi, velikost(w, h) { zaklad.velikost(w, h); vychozi(); },
    // p: smer, od a kam (naplnění horní nádrže 0 až 1), vecer
    ukaz(p, hned, vKlidu) {
      if (p.od !== ted.od || p.smer !== ted.smer || p.kam !== ted.kam || hned) n = vKlidu && p.smer ? (p.od + p.kam) / 2 : p.od;
      ted = p; cil = p.smer ? p.kam : n; if (hned || vKlidu) vecer = +p.vecer; usad();
    },
    krok(dt, vKlidu) {
      let jede = false; if (vKlidu) return false;
      if (vecer !== +ted.vecer) { const o = dt * 1.6; vecer = Math.abs(ted.vecer - vecer) <= o ? +ted.vecer : vecer + Math.sign(ted.vecer - vecer) * o; jede = true; }
      if (tece()) { faze += dt * 0.75; uhel += ted.smer * dt * 3.2; n += (-ted.smer * dt) / DOBA; if (ted.smer > 0 ? n < cil : n > cil) n = cil; jede = true; }
      usad(); return jede;
    },
    tece, naplneni: () => n,
    posun(kam) { n = kam; usad(); }, // jen pro kontrolu: přeskočí čekání na naplnění nádrže
    kontrola: () => ({
      naplneni: n, uhel, vecer, slunce: slunce.visible, okna: okno.emissiveIntensity > 0.5, hladiny: hladiny(n),
      voda: proudVody.sipky.filter((m) => m.visible).map((m) => ({ bod: m.position.toArray(), smer: new Vector3(0, 1, 0).applyQuaternion(m.quaternion).toArray() })),
      energie: energie.sipky.filter((m) => m.visible).map((m) => ({ bod: m.position.toArray(), smer: new Vector3(0, 1, 0).applyQuaternion(m.quaternion).toArray() })),
    }),
    bod: (k) => zaklad.naPlatne(kotvy[k]()), natoceni: () => zaklad.natoceni(SMER), prekresli() {}, kresli() { zaklad.kresli(); },
  };
}
