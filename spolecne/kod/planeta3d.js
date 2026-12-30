// 3D model planety pro hodiny vesmíru: glóbus s místy, rozkládací vrstvy a srovnání s jinými tělesy. Další pohledy (sopka, útes) si přidá hodina.
import { Mesh, Vector3, PlaneGeometry, BoxGeometry, MeshBasicMaterial, CanvasTexture, SRGBColorSpace } from 'three';
import { zalozVesmir, naKouli, srafy, miska } from './vesmir3d.js';

const R = 2, rad = Math.PI / 180, OSA = new Vector3(0, 1, 0);
export const ZRYCHLENI = 250; // o kolik jde na srovnání zrychlit čas, aby bylo vidět i otáčení pomalých těles
export const jemne = (x) => x * x * (3 - 2 * x), usek = (x, a, b) => jemne(Math.max(0, Math.min(1, (x - a) / (b - a))));

// N = { polomer, barva, mapa, svahy, mista: { id: { sirka, delka, vzd } }, celo: [šířka, délka], vrstvy, posuny: { id: x }, sklon a smer (−1 = pozpátku) glóbu,
//       srovnani: [{ id, km, x, mapa, barva, naklon, den }], miraSrovnani: [výška, šířka], dalsi: { pohled: { smer, cil, mira, meze, uhly, svetlo, odkud, okoli } } }
export function zalozPlanetu(platno, N) {
  const V = zalozVesmir(platno), { latka, obrazek, koule, skupina, ovladani, kamera } = V, v = new Vector3(), w = new Vector3(), S = R / N.polomer;
  const povrch = obrazek(N.mapa, latka(N.barva)); if (N.svahy) obrazek(N.svahy, povrch, 'normalMap', false);
  const pohledy = Object.fromEntries(['glob', 'vrstvy', 'srovnani', ...Object.keys(N.dalsi || {})].map((k) => [k, skupina()])), stav = { rozlozeno: 0, vrstva: null };
  let pohled = 'glob', let_ = null;

  const glob = skupina(pohledy.glob); koule(glob, R, povrch, 128); pohledy.glob.rotation.z = -(N.sklon || 0) * rad; // Uran na glóbu leží na boku

  // vrstvy ve správném poměru; nejisté jsou šrafované
  const vrstvy = Object.fromEntries(N.vrstvy.map((q) => {
    const rez = q.jiste ? latka(q.barva) : latka(0xffffff, { map: srafy(q.barva) }), g = q.r0 ? miska(pohledy.vrstvy, q.r * S, q.r0 * S, q.povrch ? povrch : rez, rez) : skupina(pohledy.vrstvy);
    if (!q.jiste) rez.map.repeat.set(q.r0 ? 5 : 9, q.r0 ? 5 : 9); if (!q.r0) koule(g, q.r * S, rez, 64); return [q.id, g];
  }));
  const vnejsi = N.vrstvy[0], cely = skupina(pohledy.vrstvy), viko = miska(pohledy.vrstvy, vnejsi.r * S, vnejsi.r * S - 0.03, vnejsi.povrch ? povrch : latka(vnejsi.barva), latka(vnejsi.barva), false); koule(cely, vnejsi.r * S + 0.002, vnejsi.povrch ? povrch : latka(vnejsi.barva), 128);

  // tělesa vedle sebe ve správném poměru, největší má poloměr 1,7
  const nej = Math.max(...N.srovnani.map((t) => t.km)), telesa = Object.fromEntries(N.srovnani.map((t) => {
    const g = skupina(pohledy.srovnani), r = (1.7 * t.km) / nej, k = koule(g, r, t.mapa === N.mapa ? povrch : obrazek(t.mapa, latka(t.barva))); g.position.x = t.x; g.rotation.z = -(t.naklon || 0) * rad; k.rotation.y = (t.natoceni || 0) * rad; return [t.id, { g, k, r, den: t.den, mapa: t.mapa, barva: t.barva, pruhy: null }];
  }));

  // co se při zrychlení točí víckrát za sekundu, splyne do pruhů: každá řádka mapy má svou průměrnou barvu
  const tempo = (t) => (0.35 * (N.rychlost || 24) * (stav.rychle ? ZRYCHLENI : 1)) / t.den, splyne = (t) => !!stav.rychle && Math.abs(tempo(t)) > 6;
  const rozmaz = (t) => { const m = V.latka(t.barva); t.pruhy = V.koule(t.g, t.r, m); V.textura(t.mapa, true, ({ image: o }) => { const c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }), w = 128, h = 256; c.width = w; c.height = h; x.drawImage(o, 0, 0, w, h); const d = x.getImageData(0, 0, w, h); for (let j = 0; j < h; j++) for (let b = 0; b < 3; b++) { let s = 0; for (let i = 0; i < w; i++) s += d.data[(j * w + i) * 4 + b]; for (let i = 0; i < w; i++) d.data[(j * w + i) * 4 + b] = s / w; } x.putImageData(d, 0, 0); m.map = new CanvasTexture(c); m.map.colorSpace = SRGBColorSpace; m.color.set(0xffffff); m.needsUpdate = true; }); };

  const POHLEDY = {
    glob: { smer: naKouli(...N.celo, 1), mira: [2.25, 2.25], pridej: 1, meze: [0.42, 1.25] },
    vrstvy: { smer: new Vector3(0.62, 0.3, 1), mira: [2.35, 2.5], pridej: 1.5, svetlo: [0.3, 0.55] },
    srovnani: { smer: new Vector3(0, 0.06, 1), mira: N.miraSrovnani, pridej: 1.2 }, ...N.dalsi,
  };
  for (const p of Object.values(POHLEDY)) p.smer.normalize();
  const cil = () => new Vector3(...(POHLEDY[pohled].cil || [0, 0, 0])), sirsi = N.rozlozeno || [0.35, 3.4];
  const vzdal = () => { const { mira: [a, b], pridej = 1.2 } = POHLEDY[pohled]; return (pohled === 'vrstvy' ? V.odstup(a + sirsi[0] * stav.rozlozeno, b + sirsi[1] * usek(stav.rozlozeno, 0.1, 1)) : V.odstup(a, b)) + pridej; };
  const predni = (m) => naKouli(m.sirka, m.delka, 1).normalize();
  const kotvy = {
    ...Object.fromEntries(Object.entries(N.mista).map(([k, m]) => [k, () => glob.localToWorld(naKouli(m.sirka, m.delka, R))])),
    ...Object.fromEntries(N.vrstvy.map((q) => [`v-${q.id}`, () => { const r = ((q.r + q.r0) / 2) * S * (q.dole ? -1 : 1); return v.set(vrstvy[q.id].position.x, q.r0 ? r : -q.r * S, 0); }])),
    ...Object.fromEntries(N.srovnani.map((t) => [t.id, () => v.set(t.x, -telesa[t.id].r, 0)])),
  };
  const api = {
    V, platno, stav, kamera, ovladani, pohledy, kotvy, glob, povrch, telesa, prekresli: V.prekresli, kresli: V.kresli, jaky: () => pohled, natoceni: () => 0, R,
    velikost(a, b) { V.velikost(a, b); api.vychozi(); },
    pohled(p) { pohled = p; const q = POHLEDY[p]; for (const [k, g] of Object.entries(pohledy)) g.visible = k === p; if (p === 'glob') glob.rotation.y = 0; V.svetlo = q.svetlo || [-0.75, 0.45]; V.odkud = q.odkud || null; V.okoli.intensity = q.okoli ?? 0.55; [ovladani.minPolarAngle, ovladani.maxPolarAngle] = q.uhly || [0.12, Math.PI - 0.12]; api.vychozi(); },
    vychozi() { let_ = null; V.pohled(POHLEDY[pohled].smer, cil(), vzdal(), POHLEDY[pohled].meze || [0.5, 1.25]); },
    // přelet nad místo na glóbu
    let(kam) { const m = N.mista[kam], d = V.odstup(...POHLEDY.glob.mira) + 1; if (!m) return; const a = kamera.position.clone(), b = predni(m).applyAxisAngle(OSA, glob.rotation.y).applyQuaternion(pohledy.glob.quaternion); if (Math.abs(b.y) > 0.97) { const y = 0.97 * Math.sign(b.y), k = Math.sqrt(1 - y * y) / Math.hypot(b.x, b.z); b.set(b.x * k, y, b.z * k); } let_ = { a: a.clone().normalize(), da: a.length(), b, db: Math.max(3.1, d * m.vzd), t: 0 }; ovladani.minDistance = 2.6; },
    letiNekam: () => !!let_,
    krokLetu(dt, hned) {
      if (!let_) return false; let_.t = hned ? 1 : Math.min(1, let_.t + dt / 1.6); const e = jemne(let_.t), uhel = let_.a.angleTo(let_.b);
      v.copy(let_.a).cross(let_.b); if (v.lengthSq() < 1e-8) v.set(0, 1, 0); v.normalize(); w.copy(let_.a).applyAxisAngle(v, uhel * e); const oblouk = Math.sin(Math.PI * e) * Math.min(1.6, uhel);
      kamera.position.copy(w).multiplyScalar(let_.da + (let_.db - let_.da) * e + oblouk); kamera.up.set(0, 1, 0); if (let_.t === 1) let_ = null; ovladani.update(); return !!let_;
    },
    otoc(dt) { // na srovnání ve správném poměru dob otočky (záporná = pozpátku), glóbus jen pro pohled
      if (pohled === 'glob') glob.rotation.y += dt * 0.09 * (N.smer || 1);
      if (pohled === 'srovnani') for (const t of Object.values(telesa)) t.k.rotation.y += dt * tempo(t);
    },
    ukaz(s) {
      const zmena = s.rozlozeno !== stav.rozlozeno; Object.assign(stav, s); // kamera couvá, i když se rozkládá rukou posuvníkem
      if (pohled === 'vrstvy') {
        const x = stav.rozlozeno, a = usek(x, 0, 0.35), b = usek(x, 0.2, 1); cely.visible = !x; viko.visible = x > 0 && a < 0.98; viko.position.set(a * 5.5, a * 0.6, 0); viko.scale.setScalar(1 - 0.25 * a);
        for (const q of N.vrstvy) { const g = vrstvy[q.id]; g.position.x = b * N.posuny[q.id]; g.visible = x > 0; const e = stav.vrstva === q.id ? 0.3 : 0; g.traverse((m) => { if (m.material && m.material !== povrch) m.material.emissive.setHex(e ? q.barva : 0).multiplyScalar(e); }); }
        const d = vzdal(), ted = kamera.position.distanceTo(ovladani.target); ovladani.maxDistance = d * 1.25; ovladani.minDistance = d * 0.5; if (Math.abs(ted - d) > 0.01 && zmena) kamera.position.sub(ovladani.target).setLength(d).add(ovladani.target);
      }
      if (pohled === 'srovnani') for (const t of Object.values(telesa)) { const s = splyne(t); if (s && !t.pruhy) rozmaz(t); t.k.visible = !s; if (t.pruhy) t.pruhy.visible = s; }
      N.ukaz?.(api, stav); V.scena.updateMatrixWorld();
    },
    bod: (k) => V.naPlatne(kotvy[k]()),
    // je místo na přivrácené straně planety?
    videt(k) { if (!N.mista[k]) return true; w.copy(kotvy[k]()); v.copy(kamera.position).sub(w).normalize(); return w.normalize().dot(v) > 0.12; },
    kontrola() {
      const s = v.copy(kamera.position).applyQuaternion(pohledy.glob.quaternion.clone().invert()).applyAxisAngle(OSA, -glob.rotation.y).normalize(), sviti = (g) => { let e = false; g.traverse((m) => { if (m.material && m.material !== povrch && m.material.emissive?.getHex()) e = true; }); return e; };
      return {
        pohled, viditelne: Object.keys(pohledy).filter((k) => pohledy[k].visible), stred: [Math.asin(s.y) / rad, Math.atan2(-s.z, s.x) / rad], leti: !!let_, natoceni: glob.rotation.y, planety: Object.fromEntries(Object.entries(telesa).map(([k, t]) => [k, t.k.rotation.y])), splynule: Object.keys(telesa).filter((k) => !telesa[k].k.visible), polomery: Object.fromEntries(Object.entries(telesa).map(([k, t]) => [k, t.r])),
        vrstvy: Object.fromEntries(N.vrstvy.map((q) => [q.id, { x: vrstvy[q.id].position.x, r: q.r * S, videt: vrstvy[q.id].visible, sviti: sviti(vrstvy[q.id]) }])), cely: cely.visible, ...N.kontrola?.(api),
      };
    },
  };
  for (const g of Object.values(pohledy)) g.visible = false;
  return api;
}

// Kus skutečné krajiny z naměřených výšek (256 × 256 čísel po dvou bajtech, v metrech). km = délka strany výřezu, sloupy = výšky na porovnání.
export function krajina(M, rodic, { vysky: soubor, mapa, barva, km, nula = 0, sloupy = [] }) {
  const n = 256, K = 6 / km, g = new PlaneGeometry(6, 6, n - 1, n - 1); g.rotateX(-Math.PI / 2); const { V } = M;
  const vysky = new Float32Array(n * n), m = new Mesh(g, V.obrazek(mapa, V.latka(barva))); rodic.add(m); let zvetseno = 0;
  const naMape = (x, z) => { const i = Math.max(0, Math.min(n - 1, Math.round(((x + 3) / 6) * (n - 1)))), j = Math.max(0, Math.min(n - 1, Math.round(((z + 3) / 6) * (n - 1)))); return vysky[j * n + i]; };
  const tyce = Object.fromEntries(sloupy.map((s) => { const t = new Mesh(new BoxGeometry(0.075, 1, 0.075), new MeshBasicMaterial({ color: s.barva })); t.position.set(s.x, 0, s.z); t.userData = s; rodic.add(t); return [s.id, t]; }));
  const api = {
    nacteno: false, naMape, tyce, zvetseno: () => zvetseno, vysky,
    vyska: (x, z) => naMape(x, z) * K * zvetseno,
    zvedni(k) {
      if (k === zvetseno) return; zvetseno = k; const p = g.attributes.position; for (let i = 0; i < n * n; i++) p.setY(i, vysky[i] * K * k); p.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere();
      for (const t of Object.values(tyce)) { const h = t.userData.km * K * k, zem = t.userData.zem === undefined ? naMape(t.userData.x, t.userData.z) : t.userData.zem; t.scale.y = h; t.position.y = zem * K * k + h / 2; }
    },
  };
  fetch(soubor).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).then((b) => { const d = new DataView(b); for (let i = 0; i < n * n; i++) vysky[i] = d.getInt16(i * 2, true) / 1000 - nula; const k = zvetseno || 1; zvetseno = 0; api.zvedni(k); api.nacteno = true; V.prekresli(); }).catch(() => {});
  return api;
}
