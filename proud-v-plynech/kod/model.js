import { Group, Mesh, MeshBasicMaterial, CylinderGeometry, LatheGeometry, SphereGeometry, Sprite, SpriteMaterial, CanvasTexture, SRGBColorSpace, Vector2, Vector3, DoubleSide } from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { dily, Y } from '../../spolecne/kod/dily.js';
import { NB, cislo, preskoci, SRAZEK } from './vypocet.js';

// Deska stolu je y = 0. Obvod: + zdroje → levá deska → vzduch → pravá deska → ampérmetr → − zdroje.
const OSA = 2.2, ZD = -0.4, RD = 1.05, TL = 0.24, SLOUPEK = 2.15, MM = 0.12; // osa a poloha desek, poloměr, tloušťka, místo sloupků, 1 mm mezery v modelu
const van = (i, z) => { let f = 1, r = 0; for (let k = i + 1; k > 0; k = Math.floor(k / z)) { f /= z; r += f * (k % z); } return r; }; // rovnoměrně rozházená čísla 0 až 1
const zbytek = (x) => ((x % 1) + 1) % 1;
// pohled zblízka: desky, místa srážek laviny (generace 0 až 3) a ostatní molekuly
const KRAJ = 3.05, STRED = 2.35, GEN = [[1.8, 0], [0.65, 0.8], [-0.5, 1.4], [-1.7, 1.8]];
const uzel = (g, j) => (g < 0 ? new Vector3(KRAJ - 0.1, STRED, 0) : g === SRAZEK ? new Vector3(-KRAJ + 0.08, STRED + 3.9 * ((j + 0.5) / 16 - 0.5), 0.25 * (j % 2 ? 1 : -1)) : new Vector3(GEN[g][0] + (g === 3 ? 0.27 * (j % 2 ? 1 : -1) : 0), STRED + 2 * GEN[g][1] * ((j + 0.5) / 2 ** g - 0.5), g ? 0.32 * (j % 2 ? 1 : -1) : 0));
const OSTATNI = [[2.55, 3.95, 0.2], [2.5, 0.95, -0.2], [1.75, 3.45, -0.3], [1.55, 1.05, 0.3], [0.85, 4.15, 0.1], [0.75, 0.55, -0.1], [-0.35, 4.3, -0.3], [-0.2, 0.42, 0.2], [2.5, 3.05, -0.4], [-2.45, 4.35, 0.1], [-2.5, 0.35, -0.2]];
const ZACHYT = [[5, [-2.4, 1.62, 0.3]], [10, [-2.4, 3.02, 0.3]]], CAS_ZACHYTU = 4.62; // který elektron poslední generace se zachytí a kde

export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: -0.01, dosah: 7 }), { scena, kamera, ovladani, pridej } = zaklad, D = dily(zaklad, barvy);
  const { latka, ploche, kvadr, valec, M } = D, izolant = latka(barvy.kostra, { roughness: 0.6 }), telo = latka(barvy.pristroj, { roughness: 0.55 }), cervena = latka(0xb8322a, { roughness: 0.5 });
  const pristroj = new Group(), zblizka = new Group(); scena.add(pristroj, zblizka); zblizka.visible = false;

  // ---------- dvě kovové desky na izolačních sloupcích ----------
  const profil = [new Vector2(0.001, -TL / 2)]; for (let i = 0; i <= 12; i++) { const f = -Math.PI / 2 + (Math.PI * i) / 12; profil.push(new Vector2(RD - TL / 2 + (TL / 2) * Math.cos(f), (TL / 2) * Math.sin(f))); } profil.push(new Vector2(0.001, TL / 2));
  const lesk = latka(0xc3cad1, { roughness: 0.28, metalness: 0.75 });
  const desky = [-1, 1].map((s) => {
    valec(pristroj, 0.52, 0.16, [s * SLOUPEK, 0.08, ZD], telo); valec(pristroj, 0.11, OSA - 0.3, [s * SLOUPEK, (OSA - 0.3) / 2 + 0.1, ZD], izolant); pridej(pristroj, new SphereGeometry(0.2, 28, 20), M.kov).position.set(s * SLOUPEK, OSA, ZD);
    const g = new Group(); pristroj.add(g); const d = pridej(g, new LatheGeometry(profil, 64), lesk); d.rotation.z = Math.PI / 2; valec(g, 0.07, 2.05, [s * (TL / 2 + 1.02), 0, 0], M.kov, 'x'); valec(g, 0.15, 0.4, [s * (TL / 2 + 2.2), 0, 0], M.tmava, 'x'); return g;
  });
  const svorka = [-1, 1].map((s) => new Vector3(s * SLOUPEK, OSA + 0.18, ZD));

  // ---------- zdroj vysokého napětí a citlivý ampérmetr ----------
  const Z = new Group(); Z.position.set(-3.55, 0, 1.75); pristroj.add(Z); kvadr(Z, [2.3, 1.75, 1.2], [0, 0.9, 0], telo); const displej = { text: '' };
  const cZ = D.deska(2.2, 1.65, (k, PX, w, h) => {
    k.fillStyle = '#eaf1e2'; k.fillRect(0.1 * PX, 0.1 * PX, w - 0.2 * PX, 0.78 * PX); k.fillStyle = barvy.inkoust; k.font = `700 ${(displej.text.length > 6 ? 0.45 : 0.62) * PX}px Lexend, sans-serif`; k.fillText(displej.text, w / 2, 0.52 * PX);
    k.fillStyle = '#ffd43b'; k.beginPath(); k.moveTo(w / 2, 0.98 * PX); k.lineTo(w / 2 + 0.36 * PX, 1.58 * PX); k.lineTo(w / 2 - 0.36 * PX, 1.58 * PX); k.closePath(); k.fill();
    k.fillStyle = '#15233b'; k.beginPath(); [[0.05, 1.1], [-0.12, 1.36], [0, 1.36], [-0.06, 1.54], [0.13, 1.27], [0.01, 1.27]].forEach(([x, y], i) => k[i ? 'lineTo' : 'moveTo'](w / 2 + x * PX, y * PX)); k.fill();
    k.fillStyle = '#fff'; k.font = `700 ${0.5 * PX}px Lexend, sans-serif`; k.fillText('+', 0.4 * PX, 1.3 * PX); k.fillText('−', w - 0.4 * PX, 1.3 * PX);
  }); cZ.position.set(0, 0.9, 0.61); Z.add(cZ);
  const poly = [-1, 1].map((s) => { valec(Z, 0.12, 0.2, [s * 0.75, 1.85, 0], s < 0 ? cervena : M.tmava); return new Vector3(-3.55 + s * 0.75, 1.95, 1.75); });
  const AM = new Group(); AM.position.set(3.55, 0, 1.75); pristroj.add(AM); kvadr(AM, [2.3, 1.75, 1.0], [0, 0.9, 0], telo);
  const cA = D.deska(2.1, 1.55, (k, PX, w, h) => {
    k.fillStyle = '#fff'; k.fillRect(0.05 * PX, 0.05 * PX, w - 0.1 * PX, h - 0.1 * PX); k.strokeStyle = k.fillStyle = barvy.inkoust; const kx = w / 2, ky = 1.36 * PX, r = 0.98 * PX;
    k.lineWidth = 0.035 * PX; k.beginPath(); k.arc(kx, ky, r, -Math.PI * 0.82, -Math.PI * 0.18); k.stroke(); for (let i = 0; i <= 5; i++) { const f = -Math.PI * (0.82 - 0.128 * i); k.beginPath(); k.moveTo(kx + r * Math.cos(f), ky + r * Math.sin(f)); k.lineTo(kx + (r + 0.13 * PX) * Math.cos(f), ky + (r + 0.13 * PX) * Math.sin(f)); k.stroke(); }
    k.font = `700 ${0.36 * PX}px Lexend, sans-serif`; k.fillText('0', 0.22 * PX, 1.0 * PX); k.fillText('A', w - 0.34 * PX, 1.24 * PX); k.lineWidth = 0.03 * PX; k.beginPath(); k.arc(w - 0.34 * PX, 1.22 * PX, 0.24 * PX, 0, 7); k.stroke();
  }); cA.position.set(0, 0.95, 0.51); AM.add(cA);
  const rucka = new Group(); rucka.position.set(0, 0.95 + 0.775 - 1.36, 0.55); AM.add(rucka); { const j = new Mesh(new CylinderGeometry(0.022, 0.034, 0.92, 10), ploche(0xc62828)); j.position.y = 0.46; rucka.add(j); valec(rucka, 0.1, 0.08, [0, 0, 0], M.tmava, 'z'); }
  const zdirky = [-1, 1].map((s) => { valec(AM, 0.12, 0.2, [s * 0.75, 1.85, 0], s < 0 ? cervena : M.tmava); return new Vector3(3.55 + s * 0.75, 1.95, 1.75); });

  // ---------- vodiče ve směru proudu ----------
  const hnedy = latka(barvy.drat, { roughness: 0.5 }), krivky = [], vodic = (a, body, b) => { krivky.push(D.drat(pristroj, [a, ...body, b], { r: 0.05, mat: hnedy, zaobleni: 0.5 })); for (const q of [a, b]) pridej(pristroj, new SphereGeometry(0.09, 16, 12), hnedy).position.copy(q); };
  vodic(poly[0], [[-4.3, 2.75, 1.5], [-3.6, 3.15, 0.2], [-2.5, 3.0, ZD]], svorka[0]);
  vodic(svorka[1], [[2.4, 2.95, ZD], [2.7, 3.0, 0.6]], zdirky[0]);
  vodic(zdirky[1], [[4.35, 2.4, 1.75], [5.05, 2.2, 1.8], [5.05, 0.05, 2.4], [5.0, 0.05, 3.1], [-1.6, 0.05, 3.1], [-2.1, 0.05, 2.6], [-2.1, 2.1, 1.9], [-2.75, 2.45, 1.75]], poly[1]);

  // ---------- svíčka a zdroj záření ----------
  const svicka = new Group(), zaric = new Group(); svicka.position.set(0, 0, ZD); zaric.position.set(0, 0, ZD); pristroj.add(svicka, zaric);
  valec(svicka, 0.42, 0.08, [0, 0.05, 0], M.mosaz); valec(svicka, 0.2, 0.95, [0, 0.56, 0], latka(0xf4ecd8, { roughness: 0.7 })); valec(svicka, 0.02, 0.16, [0, 1.1, 0], M.tmava);
  const kapka = (r, h) => new LatheGeometry([[0.001, 0], [0.55, 0.08], [0.95, 0.24], [1, 0.36], [0.8, 0.54], [0.45, 0.76], [0.16, 0.92], [0.001, 1]].map(([x, y]) => new Vector2(x * r, y * h)), 32);
  const plamen = new Group(); plamen.position.y = 1.08; svicka.add(plamen); for (const [r, h, c, o, y, por] of [[0.23, 1.05, 0xf08c1a, 0.72, 0, 4], [0.14, 0.66, 0xffe27a, 0.95, 0.06, 5]]) { const m = new Mesh(kapka(r, h), new MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, toneMapped: false })); m.position.y = y; m.renderOrder = por; plamen.add(m); }
  valec(zaric, 0.4, 0.12, [0, 0.06, -1.3], telo); valec(zaric, 0.07, 4.0, [0, 2.05, -1.3], M.kov); kvadr(zaric, [0.14, 0.14, 1.3], [0, 4.0, -0.65], M.kov); valec(zaric, 0.36, 0.62, [0, 3.95, 0], M.tmava);
  { const c = D.deska(0.56, 0.56, (k, PX, w, h) => { const s = w / 2; k.fillStyle = '#ffd43b'; k.beginPath(); k.arc(s, s, s * 0.96, 0, 7); k.fill(); k.fillStyle = '#15233b'; for (const i of [0, 1, 2]) { const f = -Math.PI / 2 + Math.PI / 3 + (i * 2 * Math.PI) / 3 - Math.PI / 3; k.beginPath(); k.arc(s, s, s * 0.8, f + Math.PI / 3 - Math.PI / 6, f + Math.PI / 3 + Math.PI / 6); k.arc(s, s, s * 0.28, f + Math.PI / 3 + Math.PI / 6, f + Math.PI / 3 - Math.PI / 6, true); k.fill(); } k.beginPath(); k.arc(s, s, s * 0.17, 0, 7); k.fill(); }); c.position.set(0, 3.95, 0.37); zaric.add(c); }
  { const kuzel = new Mesh(new CylinderGeometry(0.16, 0.72, 2.5, 40, 1, true), new MeshBasicMaterial({ color: barvy.zareni, transparent: true, opacity: 0.16, side: DoubleSide, depthWrite: false, toneMapped: false })); kuzel.position.y = 2.38; kuzel.renderOrder = 3; zaric.add(kuzel); }
  const paprsky = [-2, -1, 0, 1, 2].map((i) => { const m = new Mesh(new CylinderGeometry(0.018, 0.018, 0.36, 8), ploche(barvy.zareni)); m.renderOrder = 4; zaric.add(m); return { i, m }; });

  // ---------- jiskra: čtyři připravené klikaté dráhy, délka se natáhne podle mezery ----------
  const obrazek = (kresli) => { const p = document.createElement('canvas'); p.width = p.height = 128; const c = p.getContext('2d'); kresli(c); const t = new CanvasTexture(p); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; };
  const zare = obrazek((c) => { const g = c.createRadialGradient(64, 64, 2, 64, 64, 62); g.addColorStop(0, 'rgba(150,110,255,.75)'); g.addColorStop(0.5, 'rgba(150,110,255,.28)'); g.addColorStop(1, 'rgba(150,110,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); });
  const jadroM = new MeshBasicMaterial({ color: 0xffffff, transparent: true, toneMapped: false }), okrajM = new MeshBasicMaterial({ color: barvy.jiskra, transparent: true, depthWrite: false, toneMapped: false });
  const jiskry = [0, 1, 2, 3].map((v) => {
    const g = new Group(); g.position.set(0, OSA, ZD); pristroj.add(g); const N = 9, body = Array.from({ length: N + 1 }, (_, i) => new Vector3(i / N - 0.5, i && i < N ? 0.42 * (van(i + 11 * v, 2) - 0.5) : 0.05 * v, i && i < N ? 0.3 * (van(i + 7 * v, 3) - 0.5) : 0));
    for (const [r, m, por] of [[0.065, okrajM, 6], [0.026, jadroM, 7]]) for (let i = 0; i < N; i++) g.userData[`${por}${i}`] = { r, m, por, a: body[i], b: body[i + 1] };
    g.userData = { useky: Object.values(g.userData), body }; g.visible = false; return g;
  });
  const zaleM = new SpriteMaterial({ map: zare, transparent: true, depthWrite: false, toneMapped: false }), zaleS = new Sprite(zaleM); zaleS.position.set(0, OSA, ZD + 0.2); zaleS.renderOrder = 5; pristroj.add(zaleS);
  let delkaJiskry = 0;
  function natahni(sirka) { // úseky jiskry se skládají znovu, jen když se změní mezera
    if (Math.abs(sirka - delkaJiskry) < 1e-4) return; delkaJiskry = sirka; const a = new Vector3(), b = new Vector3(), k = Math.min(1, sirka / 1.2);
    for (const g of jiskry) { g.children.forEach((m) => m.geometry.dispose()); g.clear(); for (const u of g.userData.useky) { a.set(u.a.x * sirka, u.a.y * k, u.a.z * k); b.set(u.b.x * sirka, u.b.y * k, u.b.z * k); const m = new Mesh(new CylinderGeometry(u.r, u.r, a.distanceTo(b) * 1.06, 8), u.m); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(Y, b.clone().sub(a).normalize()); m.renderOrder = u.por; g.add(m); } }
  }

  // ---------- částice ----------
  const kulicka = (barva, plus) => obrazek((c) => { const g = c.createRadialGradient(46, 42, 6, 64, 64, 62); g.addColorStop(0, '#fff'); g.addColorStop(0.3, barva); g.addColorStop(1, barva); c.fillStyle = g; c.beginPath(); c.arc(64, 64, 61, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 15; c.lineCap = 'round'; c.beginPath(); c.moveTo(34, 64); c.lineTo(94, 64); if (plus) { c.moveTo(64, 34); c.lineTo(64, 94); } c.stroke(); });
  const T = { 1: kulicka(barvy.kladny, true), [-1]: kulicka(barvy.zaporny, false) };
  const znak = (rodic, druh, v) => { const s = new Sprite(new SpriteMaterial({ map: T[druh], transparent: true, depthWrite: false, toneMapped: false })); s.scale.setScalar(v); s.renderOrder = 8; rodic.add(s); return s; };
  const mezi = Array.from({ length: 12 }, (_, i) => ({ druh: i % 2 ? -1 : 1, u: van(i >> 1, 2) * 0.94 + (i % 2 ? 0.27 : 0), y: OSA - 0.6 + 1.2 * van(i, 3), z: ZD + 0.35 - 0.5 * van(i, 5), s: znak(pristroj, i % 2 ? -1 : 1, i % 2 ? 0.19 : 0.25) }));
  // zblízka: molekula vzduchu jsou dva spojené atomy; ionizovaná zčervená a dostane plus, se zachyceným elektronem zmodrá
  const LATKY = { 0: latka(0xaab7c4, { roughness: 0.45 }), 1: latka(barvy.kladny, { roughness: 0.45 }), [-1]: latka(barvy.zaporny, { roughness: 0.45 }) }, atom = new SphereGeometry(0.15, 28, 20);
  const molekula = (misto, i) => { const g = new Group(); g.position.copy(misto); zblizka.add(g); const k = [-1, 1].map((s) => { const m = pridej(g, atom, LATKY[0]); m.position.x = s * 0.11; return m; }); g.rotation.z = Math.PI * van(i, 2); const z = { 1: znak(zblizka, 1, 0.28), [-1]: znak(zblizka, -1, 0.28) }; return { g, k, z, misto, naboj: 0 }; };
  const lavina = [], ostatni = OSTATNI.map((q, i) => molekula(new Vector3(...q), i + 20)), chytace = ZACHYT.map(([j, q], i) => ({ j, m: molekula(new Vector3(...q), i + 40) }));
  for (let g = 0; g < SRAZEK; g++) for (let j = 0; j < 2 ** g; j++) lavina.push({ g, j, m: molekula(uzel(g, j), lavina.length) });
  const elektrony = Array.from({ length: 2 ** SRAZEK }, () => znak(zblizka, -1, 0.24));
  const plech = latka(0xc3cad1, { roughness: 0.32, metalness: 0.7 }); for (const s of [-1, 1]) { kvadr(zblizka, [0.3, 4.5, 2.3], [s * (KRAJ + 0.2), STRED + 0.02, 0], plech); }
  const smerP = new Group(), navrchu = ploche(barvy.proud); smerP.position.set(0, 4.95, 0); zblizka.add(smerP); valec(smerP, 0.05, 2.3, [-0.15, 0, 0], navrchu, 'x'); D.sipka(smerP, new Vector3(1.15, 0, 0), new Vector3(1, 0, 0), navrchu, 1.7); smerP.children.forEach((m) => { m.castShadow = false; });

  // ---------- stav ----------
  let stav = { kv: 5, mm: 14, zapnuto: false, co: 'nic', ionty: false, cil: 0, smery: false }, cas = 0, t = 0, draha = 0, dilek = 0, pohled = 'cely';
  const v = new Vector3(), jiskri = () => stav.zapnuto && preskoci(stav.kv, stav.mm), vede = () => stav.zapnuto && (jiskri() || stav.co !== 'nic'), vychylka = () => (jiskri() ? 0.86 : vede() ? 0.42 : 0);
  const obarvi = (m, naboj, misto) => { if (m.naboj !== naboj) { m.naboj = naboj; m.k.forEach((q) => { q.material = LATKY[naboj]; }); } m.g.position.copy(misto); for (const q of [1, -1]) { m.z[q].visible = naboj === q; m.z[q].position.copy(misto).setZ(misto.z + 0.3); } };
  function rozmistiPristroj(klid) {
    const g = stav.mm * MM; desky.forEach((d, i) => d.position.set((i ? 1 : -1) * (g / 2 + TL / 2), OSA, ZD)); svicka.visible = stav.co === 'svicka'; zaric.visible = stav.co === 'zaric';
    const k = klid ? 0 : Math.sin(cas * 7) * 0.05 + Math.sin(cas * 11.3) * 0.03; plamen.scale.set(1 - k * 0.6, 1 + k, 1 - k * 0.6);
    for (const { i, m } of paprsky) { const u = zbytek(van(i + 2, 2) + (klid ? 0 : cas * 0.7)), y = 3.5 - 2.2 * u, x = i * (0.06 + 0.1 * u); m.position.set(x, y, 0.1); m.rotation.z = i * 0.045; }
    const je = jiskri(), f = klid ? 0 : zbytek(cas), ktera = klid ? 0 : Math.floor(cas) % 4, sila = !je ? 0 : klid ? 1 : f < 0.45 ? 1 - f * 1.6 : 0; if (je) natahni(g);
    jiskry.forEach((q, i) => { q.visible = sila > 0 && i === ktera; }); jadroM.opacity = sila; okrajM.opacity = sila * 0.6; zaleS.visible = sila > 0; zaleM.opacity = sila; zaleS.scale.set(Math.max(0.7, g * 1.7), Math.max(0.6, g * 1.1), 1);
    const nosice = vede() && !je && stav.ionty; for (const q of mezi) { q.s.visible = nosice; if (nosice) { const u = zbytek(q.u + draha * (q.druh > 0 ? 0.16 : 0.42)); q.s.position.set(q.druh * (u - 0.5) * (g - 0.2), q.y, q.z); q.s.material.opacity = Math.min(1, u / 0.1, (1 - u) / 0.1); } }
    rucka.rotation.z = Math.PI * (0.32 - 0.64 * dilek);
  }
  // t = kolik srážek má první elektron za sebou (4 = konec laviny, 5 = elektrony jsou u desky)
  function rozmistiLavinu() {
    const posun = (od) => 0.15 * Math.max(0, t - od);
    for (const { g, j, m } of lavina) obarvi(m, t >= g + 1 ? 1 : 0, v.copy(m.misto).setX(m.misto.x + posun(g + 1)));
    for (const m of ostatni) obarvi(m, 0, m.misto);
    const chyta = stav.smery, zachyceno = chyta && t >= CAS_ZACHYTU; for (const { m } of chytace) obarvi(m, zachyceno ? -1 : 0, v.copy(m.misto).setX(m.misto.x - posun(CAS_ZACHYTU)));
    const g = Math.min(SRAZEK, Math.floor(t)), f = t - g, n = 2 ** g;
    elektrony.forEach((e, j) => {
      const chytac = chyta && g === SRAZEK ? chytace.find((q) => q.j === j) : null; e.visible = stav.cil > 0 && j < n && (chytac ? !zachyceno : f <= 1); if (!e.visible) return;
      const od = uzel(g - 1, j >> 1), kam = chytac ? chytac.m.misto : uzel(g, j), u = chytac ? f / (CAS_ZACHYTU - SRAZEK) : f; e.position.copy(od).lerp(kam, u * u * 0.75 + u * 0.25); if (u < 0.12 && g) e.position.y += (j % 2 ? 1 : -1) * 0.1; e.position.z += 0.32;
    });
    smerP.visible = stav.smery;
  }
  const rozmisti = (klid) => (pohled === 'cely' ? rozmistiPristroj(klid) : rozmistiLavinu());
  const klidne = () => (stav.smery ? 4.75 : 4.5); // lavina zastavená pro klidový režim
  const KONEC = 8.2, SMER = { cely: new Vector3(0, 0.42, 1).normalize(), lavina: new Vector3(0, 0.12, 1).normalize() };
  const vychozi = () => { const tan = Math.tan((kamera.fov * Math.PI) / 360); if (pohled === 'cely') zaklad.pohled(SMER.cely, new Vector3(0, 1.72, 0.7), Math.max(2.85 / tan, 5.2 / (tan * kamera.aspect)) + 1.6); else zaklad.pohled(SMER.lavina, new Vector3(0, 2.62, 0), Math.max(2.75 / tan, 3.75 / (tan * kamera.aspect)) + 1.1); };
  const kotvy = {
    zdroj: () => v.set(-4.45, 0.2, 2.35), ampermetr: () => v.set(4.5, 0.2, 2.25), desky: () => v.set(stav.mm * MM * 0.5 + 0.1, OSA + 0.95, ZD), mezera: () => v.set(0, OSA - RD - 0.1, ZD), svicka: () => v.set(0.2, 0.5, ZD + 0.2), zaric: () => v.set(-0.3, 3.95, ZD),
    plus: () => v.set(-KRAJ - 0.2, STRED, 1.15), minus: () => v.set(KRAJ + 0.2, STRED, 1.15), proud: () => v.set(0, 4.95, 0), molekula: () => v.copy(ostatni[4].misto), kation: () => v.copy(lavina[0].m.g.position), anion: () => v.copy(chytace[1].m.g.position), prvni: () => v.copy(elektrony[0].position),
  };
  return {
    ovladani, vychozi, velikost(w, h) { zaklad.velikost(w, h); vychozi(); },
    pohled(novy) { if (pohled !== novy) { pohled = novy; pristroj.visible = novy === 'cely'; zblizka.visible = !pristroj.visible; vychozi(); } },
    // kv, mm: napětí zdroje a mezera; co: nic, svicka, zaric; ionty: ukázat částice; cil: kam má lavina dojít (Infinity = pořád dokola); smery: šipka proudu a zachycené elektrony
    ukaz(novy, hned) {
      const zpet = novy.cil < stav.cil; stav = { ...stav, ...novy }; const text = stav.zapnuto ? `${cislo(stav.kv, 0)}${NB}kV` : 'vypnuto'; if (text !== displej.text) { displej.text = text; cZ.obnov(); }
      if (hned || zpet) { t = Math.min(stav.cil, stav.cil === Infinity ? klidne() : stav.cil); dilek = vychylka(); if (hned) cas = 0; } rozmisti(hned);
    },
    // posune děj o dt sekund a řekne, jestli se má kreslit dál
    krok(dt, klid) {
      if (pohled !== 'cely') { const max = klid && stav.cil === Infinity ? klidne() : stav.cil; if (klid) t = max; else { t += dt * 0.5; if (stav.cil === Infinity) { if (t > KONEC) t = 0; } else t = Math.min(t, stav.cil); } rozmisti(klid); return !klid && t < stav.cil; }
      const cil = vychylka(), r = cil - dilek, hybe = Math.abs(r) > 0.004; dilek = klid || !hybe ? cil : dilek + r * Math.min(1, dt * 7);
      const jede = !klid && (jiskri() || stav.co !== 'nic'); if (jede) { cas += dt; if (vede()) draha += dt; } rozmisti(klid); return !klid && (hybe || jede);
    },
    cas: () => t, bod: (n) => zaklad.naPlatne(kotvy[n]()), natoceni: () => zaklad.natoceni(SMER[pohled]), prekresli() { D.cedule.forEach((f) => f()); }, kresli() { zaklad.kresli(); },
    // pro kontrolu: co je vidět, kudy vedou vodiče a kde jsou částice
    kontrola: () => ({
      displej: displej.text, dilek, uhel: rucka.rotation.z, pohled, t, mezera: desky[1].position.x - desky[0].position.x - TL, jiskra: jiskry.some((q) => q.visible), svicka: svicka.visible, zaric: zaric.visible,
      mezi: mezi.filter((q) => q.s.visible).map((q) => ({ druh: q.druh, x: q.s.position.x })), smer: smerP.visible ? new Vector3(0, 1, 0).applyQuaternion(smerP.children[1].quaternion).x : 0,
      molekuly: [...lavina, ...chytace].map(({ m }) => m).concat(ostatni).map((m) => ({ naboj: m.naboj, x: m.g.position.x, y: m.g.position.y })), elektrony: elektrony.filter((e) => e.visible).map((e) => e.position.toArray()),
      konce: krivky.map((k) => [k.getPoint(0).toArray(), k.getPoint(1).toArray()]), svorky: { plus: poly[0].toArray(), minus: poly[1].toArray(), deskaPlus: svorka[0].toArray(), deskaMinus: svorka[1].toArray(), ampermetr: zdirky.map((q) => q.toArray()) },
    }),
  };
}
