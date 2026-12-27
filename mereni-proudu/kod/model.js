import {
  Group, Mesh, MeshStandardMaterial, MeshBasicMaterial, SpriteMaterial, Sprite, PointLight, Color, BoxGeometry, PlaneGeometry, SphereGeometry, CylinderGeometry, LatheGeometry,
  TubeGeometry, CatmullRomCurve3, Vector2, Vector3, CanvasTexture, SRGBColorSpace,
} from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';

// Deska stolu je y = 0. Dvě uspořádání: „mereni“ (obvod s ampérmetrem a voltmetrem) a „porovnani“ (dvě stejné žárovky).
const MERITKO = 0.82, PX = 200, SKLON = -1.08, ZEM = 0.045; // body textury na jednotku, sklon ležících přístrojů, výška drátu na stole

export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: -0.01, dosah: 7 }), { scena, kamera, ovladani, pridej } = zaklad;
  const latka = (color, dalsi = {}) => new MeshStandardMaterial({ color, roughness: 0.6, ...dalsi });
  const kov = latka(0xc9ced3, { roughness: 0.3, metalness: 0.8 }), telo = latka(barvy.pristroj, { roughness: 0.55 }), tmava = latka(0x111a25, { roughness: 0.5 }), cervena = latka(0xb8322a, { roughness: 0.5 });
  const kvadr = (rodic, [w, h, d], [x, y, z], mat) => { const m = pridej(rodic, new BoxGeometry(w, h, d), mat); m.position.set(x, y, z); return m; };
  const valec = (rodic, r, h, [x, y, z], mat, lezi = false) => { const m = pridej(rodic, new CylinderGeometry(r, r, h, 36), mat); m.position.set(x, y, z); if (lezi) m.rotation.x = Math.PI / 2; return m; };
  const kresby = []; // textury s písmem se po načtení písma překreslí
  function cedule(w, h, kresli) {
    const p = document.createElement('canvas'); p.width = w * PX; p.height = h * PX;
    const t = new CanvasTexture(p); t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
    const obnov = () => { const c = p.getContext('2d'); c.clearRect(0, 0, p.width, p.height); c.textBaseline = 'middle'; c.lineCap = 'round'; kresli(c, p.width, p.height); t.needsUpdate = true; };
    obnov(); kresby.push(obnov);
    return { obnov, deska: new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })) };
  }
  // značka stejnosměrného napětí: plná a čárkovaná čára (ve fontu není)
  const ss = (c, x, y, s) => { c.lineWidth = 0.05 * PX; c.beginPath(); c.moveTo(x - s, y - 0.05 * PX); c.lineTo(x + s, y - 0.05 * PX); for (const k of [-1, 0, 1]) { c.moveTo(x + k * s * 0.8 - s * 0.18, y + 0.08 * PX); c.lineTo(x + k * s * 0.8 + s * 0.18, y + 0.08 * PX); } c.stroke(); };

  // ---------- digitální měřicí přístroj, opřený o stojánek ----------
  function merak(rodic, [x, z], druh) {
    const g = new Group(), S = 1.9, V = 2.9, D = 0.4, stav = { text: '' }; g.position.set(x, 0.12, z); g.rotation.x = SKLON; g.scale.setScalar(MERITKO); rodic.add(g);
    kvadr(g, [S, V, D], [0, V / 2, 0], telo); kvadr(g, [0.5, 1.7, 0.08], [0, 1.0, -0.62], tmava).rotation.x = 0.5;
    const c = cedule(S - 0.12, V - 0.12, (k, w, h) => {
      k.fillStyle = '#eaf1e2'; k.fillRect(0.06 * PX, 0.08 * PX, w - 0.12 * PX, 0.92 * PX);
      k.fillStyle = barvy.inkoust; k.textAlign = 'right'; k.font = `700 ${0.66 * PX}px Lexend, sans-serif`; k.fillText(stav.text, w - 0.68 * PX, 0.58 * PX);
      k.textAlign = 'left'; k.font = `600 ${0.36 * PX}px Lexend, sans-serif`; k.fillText(`${druh}~`, w - 0.62 * PX, 0.66 * PX);
      k.fillStyle = '#fff'; k.textAlign = 'center'; k.font = `600 ${0.32 * PX}px Lexend, sans-serif`;
      k.fillText('V~', 0.3 * PX, 1.36 * PX); k.fillText('A~', w - 0.3 * PX, 1.36 * PX); k.strokeStyle = '#fff';
      k.fillText('V', 0.22 * PX, 2.05 * PX); ss(k, 0.42 * PX, 2.05 * PX, 0.09 * PX); k.fillText('A', w - 0.42 * PX, 2.05 * PX); ss(k, w - 0.2 * PX, 2.05 * PX, 0.09 * PX);
    });
    c.deska.position.set(0, V / 2, D / 2 + 0.004); g.add(c.deska);
    const knoflik = new Group(); knoflik.position.set(0, 1.12, D / 2); knoflik.rotation.z = druh === 'V' ? 0.82 : -0.82; g.add(knoflik);
    valec(knoflik, 0.42, 0.14, [0, 0, 0.07], tmava, true); kvadr(knoflik, [0.09, 0.4, 0.05], [0, 0.2, 0.15], latka(0xffffff));
    const zdirky = [-1, 1].map((s) => { valec(g, 0.12, 0.12, [s * 0.5, 0.3, D / 2 + 0.03], s < 0 ? tmava : cervena, true); return new Vector3(s * 0.5, 0.3, D / 2 + 0.1); });
    g.updateMatrixWorld(true);
    return { g, zdirky: zdirky.map((v) => v.applyMatrix4(g.matrix)), roh: new Vector3((druh === 'V' ? -1 : 1) * (S / 2 - 0.1), V - (druh === 'V' ? 1.6 : 0.6), D / 2).applyMatrix4(g.matrix), ukaz(text) { if (stav.text !== text) { stav.text = text; c.obnov(); } }, stav: () => ({ text: stav.text, prepinac: Math.sign(-knoflik.rotation.z) }) };
  }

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

  // ---------- žárovka před tmavou deskou, aby bylo světlo vidět ----------
  const zar = document.createElement('canvas'); zar.width = zar.height = 128;
  { const c = zar.getContext('2d'), g = c.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(255,236,160,1)'); g.addColorStop(0.35, 'rgba(255,214,92,.62)'); g.addColorStop(1, 'rgba(255,200,60,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }
  const zare = new CanvasTexture(zar); zare.colorSpace = SRGBColorSpace;
  const profil = [[0.25, 0], [0.27, 0.18], [0.42, 0.42], [0.58, 0.72], [0.62, 0.98], [0.55, 1.28], [0.36, 1.5], [0.0, 1.6]].map(([r, y]) => new Vector2(r, y));
  const banka = new LatheGeometry(new CatmullRomCurve3(profil.map((p) => new Vector3(p.x, p.y, 0))).getPoints(40).map((p) => new Vector2(Math.max(0, p.x), p.y)), 48);
  function zarovka(rodic, [x, z]) {
    const g = new Group(); g.position.set(x, 0, z); rodic.add(g);
    kvadr(g, [2.3, 2.9, 0.1], [0, 1.45, -0.95], latka(0x1d2938, { roughness: 0.95 }));
    kvadr(g, [1.7, 0.16, 1.2], [0, 0.08, 0], latka(barvy.kostra, { roughness: 0.85 })); valec(g, 0.36, 0.34, [0, 0.33, 0], tmava); valec(g, 0.27, 0.34, [0, 0.66, 0], kov);
    const sklo = new Mesh(banka, new MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.26, roughness: 0.08, depthWrite: false })); sklo.position.y = 0.8; g.add(sklo);
    const plnMat = new MeshBasicMaterial({ color: 0xffe07a, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }), pln = new Mesh(banka, plnMat); pln.position.y = 0.83; pln.scale.setScalar(0.97); g.add(pln);
    const vlakno = new MeshBasicMaterial({ toneMapped: false }), spirala = new CatmullRomCurve3(Array.from({ length: 61 }, (_, i) => new Vector3((i / 60 - 0.5) * 0.56, 1.78 + 0.05 * Math.sin(i * 1.2), 0.05 * Math.cos(i * 1.2))));
    g.add(new Mesh(new TubeGeometry(spirala, 240, 0.022, 8), vlakno));
    for (const s of [-1, 1]) g.add(new Mesh(new TubeGeometry(new CatmullRomCurve3([new Vector3(s * 0.08, 0.85, 0), new Vector3(s * 0.1, 1.3, 0), new Vector3(s * 0.28, 1.78, 0)]), 20, 0.018, 8), kov));
    const zareMat = new SpriteMaterial({ map: zare, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }), zarSprite = new Sprite(zareMat); zarSprite.position.set(0, 1.78, 0); g.add(zarSprite);
    const svetlo = new PointLight(0xffd98a, 0, 7, 1.6); svetlo.position.set(0, 1.75, 0.5); g.add(svetlo);
    const svorky = [-1, 1].map((s) => { valec(g, 0.09, 0.2, [s * 0.66, 0.24, 0.36], kov); return new Vector3(x + s * 0.66, 0.3, z + 0.36); });
    const studene = new Color(0x8d8f92), horke = new Color(0xfffbe6);
    return { g, svorky, stred: new Vector3(x - 0.42, 1.95, z + 0.3), jas: 0, sviti(j) { this.jas = j; plnMat.opacity = 0.85 * j; zareMat.opacity = 0.95 * j; zarSprite.scale.setScalar(1.8 + 1.5 * j); svetlo.intensity = 9 * j; vlakno.color.lerpColors(studene, horke, Math.min(1, j * 2.5)); } };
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
