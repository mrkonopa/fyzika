import { Group, SphereGeometry, TubeGeometry, CatmullRomCurve3, Vector3 } from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { pristroje } from '../../spolecne/kod/pristroje.js';

// Deska stolu je y = 0. Dvě uspořádání: „mereni“ (obvod s ampérmetrem a voltmetrem) a „porovnani“ (dvě stejné žárovky).
const ZEM = 0.045; // výška drátu na stole

export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: -0.01, dosah: 7 }), { scena, kamera, ovladani, pridej } = zaklad;
  const { PX, latka, kov, telo, tmava, cervena, kvadr, cedule, kresby, ss, valec, merak, zarovka } = pristroje(pridej, barvy);

  // ---------- zdroj napětí ----------
  function zdroj(rodic, [x, z], stridavy) {
    const g = new Group(); g.position.set(x, 0, z); rodic.add(g);
    kvadr(g, [2.5, 1.7, 1.3], [0, 0.85, 0], telo);
    const c = cedule(2.4, 1.6, (k, w, h) => {
      k.fillStyle = '#fff'; k.beginPath(); k.arc(0.66 * PX, 0.64 * PX, 0.42 * PX, 0, 7); k.fill(); k.strokeStyle = barvy.inkoust; k.lineWidth = 0.07 * PX;
      if (stridavy) { k.beginPath(); for (let i = 0; i <= 40; i++) k.lineTo((0.42 + 0.012 * i) * PX, (0.64 - 0.17 * Math.sin((i / 40) * 2 * Math.PI)) * PX); k.stroke(); } else ss(k, 0.66 * PX, 0.64 * PX, 0.24 * PX);
    });
    c.deska.position.set(0, 0.85, 0.654); g.add(c.deska);
    const knoflik = new Group(); knoflik.position.set(0.62, 1.0, 0.65); g.add(knoflik);
    valec(knoflik, 0.36, 0.2, [0, 0, 0.1], kov, true); kvadr(knoflik, [0.07, 0.3, 0.04], [0, 0.18, 0.21], tmava);
    const svorky = [-1, 1].map((s) => { valec(g, 0.1, 0.18, [s * 0.5, 0.3, 0.72], stridavy ? tmava : s < 0 ? tmava : cervena, true); return new Vector3(x + s * 0.5, 0.3, z + 0.82); });
    return { g, svorky, roh: new Vector3(x - 0.6, 1.7, z + 0.6), otoc(dil) { knoflik.rotation.z = 2.2 - 4.4 * dil; } };
  }

  // ---------- dráty: od svorky na stůl, přes dané body a zase ke svorce ----------
  const hnedy = latka(barvy.proud, { roughness: 0.5 }), modry = latka(barvy.napeti, { roughness: 0.5 });
  const draty = [];
  function drat(rodic, a, body, b, mat) {
    const k = new CatmullRomCurve3([a, ...body.map((q) => new Vector3(q[0], q[2] ?? ZEM, q[1])), b], false, 'centripetal');
    pridej(rodic, new TubeGeometry(k, 220, 0.05, 10), mat); for (const q of [a, b]) pridej(rodic, new SphereGeometry(0.085, 16, 12), mat).position.copy(q);
    draty.push([rodic === mereni ? 'mereni' : 'porovnani', k.getPoint(0).toArray(), k.getPoint(1).toArray()]);
  }

  const mereni = new Group(), porovnani = new Group(); scena.add(mereni, porovnani);
  // zdroj → ampérmetr → žárovka → zpátky do zdroje; voltmetr je uvnitř smyčky připojený na obě svorky žárovky
  const Z = zdroj(mereni, [-2.5, -2.0], true), B = zarovka(mereni, [2.0, -2.0]), A = merak(mereni, [-2.4, 3.1], 'A'), M = merak(mereni, [2.0, 3.1], 'V');
  drat(mereni, Z.svorky[0], [[-3.1, -0.75], [-3.75, 0.2], [-3.95, 2.2], [-3.4, 3.8]], A.zdirky[0], hnedy);
  drat(mereni, A.zdirky[1], [[-1.4, 3.95], [0.3, 4.2], [2.6, 4.25], [3.9, 3.6], [4.1, 1.4], [3.5, -0.8]], B.svorky[1], hnedy);
  drat(mereni, B.svorky[0], [[0.95, -1.2], [0, -0.75], [-1.4, -0.7]], Z.svorky[1], hnedy);
  drat(mereni, M.zdirky[0], [[1.15, 3.6], [0.75, 2.6], [0.7, 0.6], [1.0, -0.8]], B.svorky[0], modry);
  drat(mereni, M.zdirky[1], [[2.85, 3.6], [3.25, 2.6], [3.3, 0.6], [3.0, -0.8]], B.svorky[1], modry);

  const L = zarovka(porovnani, [-2.1, -1.7]), P = zarovka(porovnani, [2.1, -1.7]), ZL = zdroj(porovnani, [-2.1, 2.3], true), ZP = zdroj(porovnani, [2.1, 2.3], false);
  for (const [zd, za, x] of [[ZL, L, -2.1], [ZP, P, 2.1]]) for (const s of [0, 1]) { const k = s ? 1 : -1; drat(porovnani, zd.svorky[s], [[x + k * 1.0, 3.6], [x + k * 1.65, 2.8], [x + k * 1.7, 0.8], [x + k * 1.2, -0.7]], za.svorky[s], hnedy); }

  let rezim = 'mereni';
  const SMER = new Vector3(0, 0.9, 1).normalize(), STRED = { mereni: new Vector3(0, 0.55, 0.22), porovnani: new Vector3(0, 0.55, -0.1) }, v = new Vector3();
  const vychozi = () => { const tan = Math.tan((kamera.fov * Math.PI) / 360); zaklad.pohled(SMER, STRED[rezim], Math.max((rezim === 'mereni' ? 3.62 : 3.35) / tan, 4.3 / (tan * kamera.aspect)) + 1.6); };
  const kotvy = {
    zdroj: () => Z.roh, zarovka: () => B.stred, ampermetr: () => A.roh, voltmetr: () => M.roh, 
    deskaL: () => v.set(-2.1, 2.9, -2.65), deskaP: () => v.set(2.1, 2.9, -2.65),
  };
  return {
    ovladani, vychozi, velikost(w, h) { zaklad.velikost(w, h); vychozi(); },
    rezim(novy) { rezim = novy; mereni.visible = novy === 'mereni'; porovnani.visible = !mereni.visible; vychozi(); },
    // u, i: co ukazují přístroje; jas: 0 až 1 podle průměrného výkonu; um a uss jen natáčejí knoflíky zdrojů
    ukaz({ u, i, jasSt, jasSs, um, uss, max }) { M.ukaz(u); A.ukaz(i); for (const z of [B, L]) z.sviti(jasSt); P.sviti(jasSs); Z.otoc(um / max); ZL.otoc(um / max); ZP.otoc(uss / max); },
    // pro kontrolu: konce drátů, polohy svorek, co ukazují přístroje a jak svítí žárovky
    kontrola: () => ({ draty, svorky: Object.fromEntries(Object.entries({ Z: Z.svorky, B: B.svorky, A: A.zdirky, M: M.zdirky, L: L.svorky, P: P.svorky, ZL: ZL.svorky, ZP: ZP.svorky }).map(([k, s]) => [k, s.map((q) => q.toArray())])), A: A.stav(), M: M.stav(), jas: { B: B.jas, L: L.jas, P: P.jas }, rezim }),
    bod: (n) => zaklad.naPlatne(kotvy[n]()), natoceni: () => zaklad.natoceni(SMER), prekresli() { kresby.forEach((f) => f()); }, kresli() { zaklad.kresli(); },
  };
}
