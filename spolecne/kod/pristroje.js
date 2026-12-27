// Přístroje pro obvody na stole: digitální měřicí přístroj a žárovka před tmavou deskou. Deska stolu je y = 0.
import {
  Group, Mesh, MeshStandardMaterial, MeshBasicMaterial, SpriteMaterial, Sprite, PointLight, Color, BoxGeometry, PlaneGeometry, CylinderGeometry, LatheGeometry,
  TubeGeometry, CatmullRomCurve3, Vector2, Vector3, CanvasTexture, SRGBColorSpace,
} from 'three';
const MERITKO = 0.82, PX = 200, SKLON = -1.08; // body textury na jednotku, sklon ležících přístrojů

export function pristroje(pridej, barvy) {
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
  // stridavy: přepnutý na V~ nebo A~, jinak na stejnosměrný rozsah. plus: na které straně je červená (kladná) zdířka
  function merak(rodic, [x, z], druh, { stridavy = true, plus = 1 } = {}) {
    const g = new Group(), S = 1.9, V = 2.9, D = 0.4, stav = { text: '' }; g.position.set(x, 0.12, z); g.rotation.x = SKLON; g.scale.setScalar(MERITKO); rodic.add(g);
    kvadr(g, [S, V, D], [0, V / 2, 0], telo); kvadr(g, [0.5, 1.7, 0.08], [0, 1.0, -0.62], tmava).rotation.x = 0.5;
    const c = cedule(S - 0.12, V - 0.12, (k, w, h) => {
      k.fillStyle = '#eaf1e2'; k.fillRect(0.06 * PX, 0.08 * PX, w - 0.12 * PX, 0.92 * PX);
      k.fillStyle = barvy.inkoust; k.textAlign = 'right'; k.font = `700 ${(stridavy ? 0.66 : 0.54) * PX}px Lexend, sans-serif`; k.fillText(stav.text, w - (stridavy ? 0.68 : 0.46) * PX, 0.58 * PX);
      k.textAlign = 'left'; k.font = `600 ${0.36 * PX}px Lexend, sans-serif`; if (stridavy) k.fillText(`${druh}~`, w - 0.62 * PX, 0.66 * PX); else { k.fillText(druh, w - 0.39 * PX, 0.7 * PX); k.strokeStyle = barvy.inkoust; ss(k, w - 0.25 * PX, 0.34 * PX, 0.11 * PX); }
      k.fillStyle = '#fff'; k.textAlign = 'center'; k.font = `600 ${0.32 * PX}px Lexend, sans-serif`;
      k.fillText('V~', 0.3 * PX, 1.36 * PX); k.fillText('A~', w - 0.3 * PX, 1.36 * PX); k.strokeStyle = '#fff';
      k.fillText('V', 0.22 * PX, 2.05 * PX); ss(k, 0.42 * PX, 2.05 * PX, 0.09 * PX); k.fillText('A', w - 0.42 * PX, 2.05 * PX); ss(k, w - 0.2 * PX, 2.05 * PX, 0.09 * PX);
    });
    c.deska.position.set(0, V / 2, D / 2 + 0.004); g.add(c.deska);
    const knoflik = new Group(); knoflik.position.set(0, 1.12, D / 2); knoflik.rotation.z = (druh === 'V' ? 1 : -1) * (stridavy ? 0.82 : 1.87); g.add(knoflik);
    valec(knoflik, 0.42, 0.14, [0, 0, 0.07], tmava, true); kvadr(knoflik, [0.09, 0.4, 0.05], [0, 0.2, 0.15], latka(0xffffff));
    const zdirky = [-1, 1].map((s) => { valec(g, 0.12, 0.12, [s * 0.5, 0.3, D / 2 + 0.03], s === plus ? cervena : tmava, true); return new Vector3(s * 0.5, 0.3, D / 2 + 0.1); });
    g.updateMatrixWorld(true);
    return { g, zdirky: zdirky.map((v) => v.applyMatrix4(g.matrix)), roh: new Vector3((druh === 'V' ? -1 : 1) * (S / 2 - 0.1), V - (druh === 'V' ? 1.6 : 0.6), D / 2).applyMatrix4(g.matrix), ukaz(text) { if (stav.text !== text) { stav.text = text; c.obnov(); } }, stav: () => ({ text: stav.text, prepinac: Math.sign(-knoflik.rotation.z), uhel: knoflik.rotation.z, plus }) };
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
  return { PX, latka, kov, telo, tmava, cervena, kvadr, valec, cedule, kresby, ss, merak, zarovka };
}
