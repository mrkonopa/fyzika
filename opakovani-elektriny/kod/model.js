import { Vector3 } from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { dily } from '../../spolecne/kod/dily.js';
import { pristroje } from '../../spolecne/kod/pristroje.js';

// Obvod na stole. Kladný pól baterie je vlevo a vede po předním okraji k pravé svorce žárovky,
// z levé svorky jde drát přes spínač k zápornému pólu. Přístroj „v řadě“ stojí vpředu vlevo, přístroj „vedle“ vpředu vpravo.
const ZEM = 0.05, BAT = [-2.5, -1.75], ZAR = [2.35, -1.75], VYP = 0.05, VZ = -1.35, RADA = [-2.4, 3.0], VEDLE = [2.05, 3.0], OTEVRENO = 0.7, ROZESTUP = 1.7;

export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: -0.01, dosah: 7 }), { scena, kamera, ovladani, pridej } = zaklad;
  const { M, latka, skupina, valec, kvadr, sipka, drat, baterie, cedule } = dily(zaklad, barvy), P = pristroje(pridej, barvy);
  const modra = latka(barvy.napeti, { roughness: 0.5 });

  // ---------- baterie v držáku ----------
  const drzak = skupina(); drzak.position.set(BAT[0], 0, BAT[1]);
  kvadr(drzak, [2.9, 0.12, 1.0], [0, 0.06, 0], M.tmava); for (const z of [-0.45, 0.45]) kvadr(drzak, [2.9, 0.3, 0.08], [0, 0.2, z], M.tmava);
  for (const s of [-1, 1]) { kvadr(drzak, [0.08, 0.72, 0.5], [s * 1.32, 0.42, 0], M.mosaz); kvadr(drzak, [0.3, 0.06, 0.3], [s * 1.5, 0.15, 0], M.mosaz); }
  const clanek = skupina(), LUZKO = new Vector3(BAT[0] + 0.05, 0.5, BAT[1]), VEN = new Vector3(BAT[0] + 0.05, 0.37, BAT[1] + 1.65); baterie(clanek, [0, 0, 0]);
  const SV = { plus: new Vector3(BAT[0] - 1.55, 0.2, BAT[1]), minus: new Vector3(BAT[0] + 1.55, 0.2, BAT[1]) };

  // ---------- žárovka, spínač a přístroje ----------
  const B = P.zarovka(scena, ZAR);
  const spinac = skupina(), KON = [VYP - 0.5, VYP + 0.5]; kvadr(spinac, [1.5, 0.1, 0.6], [VYP, 0.05, VZ], M.tmava); for (const x of KON) valec(spinac, 0.085, 0.3, [x, 0.22, VZ], M.mosaz);
  const paka = skupina(spinac); paka.position.set(KON[1], 0.34, VZ); kvadr(paka, [1.12, 0.07, 0.16], [-0.5, 0.05, 0], M.kov); valec(paka, 0.11, 0.32, [-1.0, 0.2, 0], M.tmava);
  const mista = { rada: RADA, vedle: VEDLE }, meraky = {};
  for (const [kde, misto] of Object.entries(mista)) { meraky[kde] = {}; for (const co of ['A', 'V']) { const g = skupina(); meraky[kde][co] = Object.assign(P.merak(g, misto, co, { stridavy: false, plus: kde === 'rada' ? -1 : 1 }), { obal: g }); } }
  const zd = Object.fromEntries(Object.keys(mista).map((k) => [k, meraky[k].A.zdirky])); // [levá, pravá]

  // ---------- dráty; každý vede ve směru dohodnutého proudu od + k − ----------
  const [BL, BP] = B.svorky, na = (x, z, y = ZEM) => [x, y, z], useky = {};
  // největší ohyb mezi dvěma blízkými body drátu ve stupních, hladký drát ho má malý
  const zlom = (k) => { const t = Array.from({ length: 601 }, (_, i) => k.getTangent(i / 600)); return Math.max(...t.slice(1).map((q, i) => (q.angleTo(t[i]) * 180) / Math.PI)); };
  function vodic(jmeno, body, mat = M.med) { const g = skupina(), k = drat(g, body, { mat, r: 0.055, zaobleni: 0.45 }); useky[jmeno] = { g, k, delka: k.getLength(), sipky: [] }; for (let s = 0; s < k.getLength() - 0.3; s += ROZESTUP) useky[jmeno].sipky.push(sipka(g, k.getPointAt(0), new Vector3(1, 0, 0), M.proud, 1.5)); }
  const zPlus = [SV.plus, na(-4.35, BAT[1]), na(-4.35, -0.4)], kZarovce = [na(3.9, 2.0), na(3.9, -0.7), BP];
  vodic('celny', [...zPlus, na(-4.35, 1.7), na(3.9, 1.7), ...kZarovce.slice(1)]);
  vodic('dlouhy', [...zPlus, na(-4.35, 4.35), na(3.9, 4.35), ...kZarovce]); // když vpravo stojí přístroj
  vodic('levy', [...zPlus, na(-4.35, 1.7), na(-0.75, 1.7, 0.12)]); vodic('pravy', [na(0.55, 1.95, 0.3), na(1.0, 1.7), na(3.9, 1.7), ...kZarovce.slice(1)]);
  vodic('k-rade', [...zPlus, na(-4.35, 3.6), na(-3.2, 3.95), zd.rada[0]]); vodic('od-rady', [zd.rada[1], na(-1.4, 4.0), na(-0.7, 4.35), na(3.9, 4.35), ...kZarovce]);
  vodic('horni', [BL, na(BL.x - 0.1, -0.95), na(KON[1] + 0.35, VZ, 0.25), [KON[1], 0.25, VZ]]); vodic('zpet', [[KON[0], 0.25, VZ], na(KON[0] - 0.25, VZ, 0.2), SV.minus]);
  vodic('vedle-k', [BP, na(3.35, -0.6), na(3.35, 3.2), na(2.9, 3.85), zd.vedle[1]], modra); vodic('vedle-od', [zd.vedle[0], na(1.15, 3.85), na(0.75, 3.2), na(0.75, -0.5), BL], modra);
  // které dráty jsou v dané situaci vidět
  const vidDraty = (p) => (p.dily < 4 ? [] : [...(p.rada ? ['k-rade', 'od-rady'] : p.vada === 'vodic' ? ['levy', 'pravy'] : [p.vedle ? 'dlouhy' : 'celny']), 'horni', 'zpet', ...(p.vedle ? ['vedle-k', 'vedle-od'] : [])]);

  let ted = { dily: 4 }, faze = 0, pakaU = OTEVRENO, pakaCil = OTEVRENO, vysunuti = 0, vysunCil = 0, rezim = 'obvod';
  const bod3 = new Vector3(), osa = new Vector3(0, 1, 0), smer3 = new Vector3();
  const proudUseku = (j) => (j.startsWith('vedle') ? ted.vedlejsi : ted.i) || 0;
  function rozmistiSipky() {
    for (const [j, u] of Object.entries(useky)) {
      const i = proudUseku(j), jde = u.g.visible && Math.abs(i) > 0.01;
      u.sipky.forEach((m, n) => {
        const s = ((n * ROZESTUP + (i < 0 ? -faze : faze)) % (u.sipky.length * ROZESTUP) + u.sipky.length * ROZESTUP) % (u.sipky.length * ROZESTUP);
        m.visible = jde && s > 0.3 && s < u.delka - 0.3; if (!m.visible) return;
        u.k.getPointAt(s / u.delka, m.position); u.k.getTangentAt(s / u.delka, smer3).multiplyScalar(Math.sign(i)); m.quaternion.setFromUnitVectors(osa, smer3);
      });
    }
  }
  const usad = () => { paka.rotation.z = -pakaU; clanek.position.lerpVectors(LUZKO, VEN, vysunuti); clanek.position.y += Math.sin(vysunuti * Math.PI) * 0.9; };

  const SMER = new Vector3(0, 0.9, 1).normalize(), v = new Vector3();
  const POHLED = { obvod: { stred: new Vector3(-0.15, 0.55, -0.35), w: 4.55, h: 2.75 }, mereni: { stred: new Vector3(-0.15, 0.55, 0.3), w: 4.55, h: 3.75 } };
  const vychozi = () => { const q = POHLED[rezim], tan = Math.tan((kamera.fov * Math.PI) / 360); zaklad.pohled(SMER, q.stred, Math.max(q.h / tan, q.w / (tan * kamera.aspect)) + 1.6); };
  const kotvy = {
    zdroj: () => v.copy(clanek.position).add(bod3.set(-0.2, 0.36, 0)), spotrebic: () => B.stred, spinac: () => v.set(VYP, 0.1, VZ + 0.3), vodic: () => v.set(1.6, ZEM + 0.05, 1.7), mezera: () => v.set(-0.1, 0.2, 1.8),
    drzak: () => v.set(BAT[0], 0.15, BAT[1]), rada: () => v.copy(meraky.rada.V.roh).setX(meraky.rada.A.roh.x), vedle: () => v.copy(meraky.vedle.V.roh),
  };
  const poz = (o) => o.getWorldPosition(new Vector3()).toArray();
  return {
    ovladani, vychozi, velikost(w, h) { zaklad.velikost(w, h); vychozi(); },
    rezim(novy) { rezim = novy; vychozi(); },
    // p: dily (kolik dílů je na stole), sepnuto, rada, vedle, vada, i, vedlejsi, jas, texty { rada, vedle }
    ukaz(p, hned) {
      ted = p; drzak.visible = clanek.visible = p.dily > 0; spinac.visible = p.dily > 2;
      clanek.rotation.y = p.vada === 'obraceni' ? Math.PI : 0; B.sviti(p.jas);
      const draty = vidDraty(p); for (const [j, u] of Object.entries(useky)) u.g.visible = draty.includes(j);
      for (const kde of ['rada', 'vedle']) for (const co of ['A', 'V']) { const m = meraky[kde][co]; m.obal.visible = p.dily > 3 && p[kde] === co; if (m.obal.visible) m.ukaz(p.texty[kde]); }
      pakaCil = p.sepnuto ? 0 : OTEVRENO; vysunCil = p.vada === 'baterie' ? 1 : 0; if (hned) { pakaU = pakaCil; vysunuti = vysunCil; faze = 0.6; } usad(); rozmistiSipky();
    },
    // posune páku, baterii a šipky; vrátí, jestli se ještě něco hýbe
    krok(dt, vKlidu) {
      let jede = false; const bliz = (a, b, o) => (Math.abs(b - a) <= o ? b : a + Math.sign(b - a) * o);
      if (pakaU !== pakaCil) { pakaU = bliz(pakaU, pakaCil, dt * 5); jede = true; } if (vysunuti !== vysunCil) { vysunuti = bliz(vysunuti, vysunCil, dt * 1.8); jede = true; }
      const i = Math.max(Math.abs(ted.i || 0), Math.abs(ted.vedlejsi || 0)); if (i > 0.01 && !vKlidu) { faze += dt * Math.min(3.2, 0.8 * (i / 0.3)); jede = true; }
      usad(); rozmistiSipky(); return jede;
    },
    stoji: () => pakaU === pakaCil && vysunuti === vysunCil,
    // pro kontrolu: co je vidět, kam vedou dráty a šipky, co ukazují přístroje
    kontrola: () => ({
      rezim, paka: pakaU, jas: B.jas, vysunuti, otocena: Math.cos(clanek.rotation.y) < 0, clanek: poz(clanek),
      draty: Object.entries(useky).filter(([, u]) => u.g.visible).map(([jmeno, u]) => ({ jmeno, od: u.k.getPoint(0).toArray(), do: u.k.getPoint(1).toArray(), zlom: zlom(u.k), sipky: u.sipky.filter((m) => m.visible).map((m) => ({ bod: poz(m), smer: new Vector3(0, 1, 0).applyQuaternion(m.quaternion).toArray() })) })),
      svorky: { plus: SV.plus.toArray(), minus: SV.minus.toArray(), BL: BL.toArray(), BP: BP.toArray(), S1: [KON[0], 0.25, VZ], S2: [KON[1], 0.25, VZ], r0: zd.rada[0].toArray(), r1: zd.rada[1].toArray(), v0: zd.vedle[0].toArray(), v1: zd.vedle[1].toArray() },
      pristroje: Object.fromEntries(['rada', 'vedle'].map((k) => [k, ['A', 'V'].filter((c) => meraky[k][c].obal.visible).map((c) => ({ co: c, ...meraky[k][c].stav() }))])),
      videt: { baterie: clanek.visible, zarovka: B.g.visible, spinac: spinac.visible },
    }),
    bod: (n) => zaklad.naPlatne(kotvy[n]()), natoceni: () => zaklad.natoceni(SMER), prekresli() { cedule.forEach((f) => f()); P.kresby.forEach((f) => f()); }, kresli() { zaklad.kresli(); },
  };
}
