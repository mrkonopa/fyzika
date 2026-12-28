import { Mesh, InstancedMesh, Matrix4, Quaternion, MeshBasicMaterial, SphereGeometry, CylinderGeometry, BoxGeometry, PlaneGeometry, TubeGeometry, CatmullRomCurve3, Sprite, SpriteMaterial, CanvasTexture, SRGBColorSpace, Vector3 } from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { dily, Y } from '../../spolecne/kod/dily.js';
import { pristroje } from '../../spolecne/kod/pristroje.js';

const YC = 2.6; // výška, ve které leží střed krystalu
// ---------- skutečná mřížka křemíku: prostřední atom je v počátku, souřadnice jsou ve čtvrtinách buňky, výřez je kvádr natočený tak, aby byly zepředu vidět šestiúhelníky ----------
const VAZBA = 1.55, DILEK = VAZBA / Math.sqrt(3), SQ = Math.SQRT1_2; // délka vazby v modelu
const natoc = ([x, y, z]) => [(x - z) * SQ, y, (x + z) * SQ], ctverec = (a, b) => a.reduce((s, x, i) => s + (x - b[i]) ** 2, 0), sousede = (a, vse) => vse.filter((b) => Math.abs(ctverec(a, b) - 3) < 1e-6);
let ATOMY = [], VAZBY = [];
for (let i = -4; i <= 4; i++) for (let j = -3; j <= 3; j++) for (let k = -4; k <= 4; k++) if ((i + j + k) % 2 === 0) for (const o of [0, -1]) { const a = natoc([2 * i + o, 2 * j + o, 2 * k + o]); if (Math.abs(a[0]) < 6 && Math.abs(a[1]) < 4.5 && Math.abs(a[2]) < 3.2) ATOMY.push(a); }
ATOMY = ATOMY.filter((a) => sousede(a, ATOMY).length > 1); // atomy na kraji, které by visely za jednu vazbu, vynecháme
ATOMY.forEach((a, i) => ATOMY.forEach((b, j) => { if (i < j && Math.abs(ctverec(a, b) - 3) < 1e-6) VAZBY.push([i, j]); }));
const vzdal = (a) => Math.sqrt(ctverec(a, [0, 0, 0])), NEJDAL = Math.max(...ATOMY.map(vzdal)), STREDNI = ATOMY.findIndex((a) => vzdal(a) < 1e-6);

// ---------- mřížka rozložená do roviny: 4 řádky, 5 sloupců, vlevo + pól a vpravo − pól zdroje ----------
const D = 1.5, RADKU = 4, SLOUPCU = 5, sx = (c) => (c - 2) * D, sy = (r) => YC + (1.5 - r) * D, vx = (b) => (b - 2.5) * D, E = 0.19, KRAJ = 2.5 * D + 0.75; // vx = střed vodorovné vazby, E = půlka vzdálenosti elektronů ve vazbě
const PRIMES = [[1, 1], [2, 3]]; // řádek a sloupec, kde místo křemíku sedí příměs
const DRUHY = { si: null, fosfor: { znak: 'P', barva: 0xd98a1c }, bor: { znak: 'B', barva: 0x2f8f6a } };
const zbytek = (x, m = 1) => ((x % m) + m) % m, mez = (x) => Math.max(0, Math.min(1, x)), hladce = (x) => { const u = mez(x); return u * u * (3 - 2 * u); };

export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: -0.01, dosah: 7 }), { scena, kamera, ovladani, pridej } = zaklad, S = dily(zaklad, barvy), P = pristroje(pridej, barvy);
  const { latka, ploche, skupina, valec, kvadr } = S, v = new Vector3(), w = new Vector3();
  const krystal = skupina(), mriz = skupina(), stul = skupina(), pohledy = { krystal, mriz, dioda: stul };
  for (const [k, g] of Object.entries(pohledy)) g.visible = k === 'krystal';
  const siM = latka(0x8496aa, { roughness: 0.38, metalness: 0.25 }), vazM = latka(0xc4ced8, { roughness: 0.6 }), elM = latka(barvy.zaporny, { roughness: 0.35 });
  const obrazek = (kresli) => { const p = document.createElement('canvas'); p.width = p.height = 128; const t = new CanvasTexture(p); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; const obnov = () => { const c = p.getContext('2d'); c.clearRect(0, 0, 128, 128); c.textAlign = 'center'; c.textBaseline = 'middle'; kresli(c); t.needsUpdate = true; }; obnov(); S.cedule.push(obnov); return t; };
  const kolo = (c, r, barva) => { c.fillStyle = barva; c.beginPath(); c.arc(64, 64, r, 0, 7); c.fill(); }, cary = (c, plus, barva, d, s) => { c.strokeStyle = barva; c.lineWidth = s; c.lineCap = 'round'; c.beginPath(); c.moveTo(64 - d, 64); c.lineTo(64 + d, 64); if (plus) { c.moveTo(64, 64 - d); c.lineTo(64, 64 + d); } c.stroke(); };
  const T = { elektron: obrazek((c) => { kolo(c, 62, '#fff'); kolo(c, 56, barvy.zaporny); cary(c, false, '#fff', 28, 15); }), dira: obrazek((c) => { kolo(c, 62, barvy.kladny); kolo(c, 47, '#fff'); cary(c, true, barvy.kladny, 24, 13); }) };
  for (const z of ['Si', 'P', 'B']) T[z] = obrazek((c) => { c.fillStyle = '#fff'; c.font = '700 84px Lexend, sans-serif'; c.fillText(z, 64, 70); });
  const znak = (rodic, co, velikost, poradi = 8) => { const s = new Sprite(new SpriteMaterial({ map: T[co], transparent: true, depthTest: false, depthWrite: false, toneMapped: false })); s.scale.setScalar(velikost); s.renderOrder = poradi; rodic.add(s); return s; };

  // ---------- 1 skutečný krystal ----------
  krystal.position.y = YC; const koule = new SphereGeometry(1, 28, 20), valecek = new CylinderGeometry(1, 1, 1, 14), davka = (geo, mat, n) => { const m = new InstancedMesh(geo, mat, n); m.frustumCulled = false; krystal.add(m); return m; };
  const kAtomy = davka(koule, siM, ATOMY.length), kVazby = davka(valecek, vazM, VAZBY.length), kElektrony = davka(koule, elM, VAZBY.length * 2), M4 = new Matrix4(), QT = new Quaternion(), si = znak(krystal, 'Si', 0.62), kEl = ATOMY.map(() => new Vector3());
  let rust = 0, rustCil = 0, pocty = { atomu: 1, vazeb: 0, elektronu: 4 };
  // rust: 0 jeden atom, 1 se čtyřmi sousedy, 2 celá krychle
  function rozmistiKrystal() {
    const u1 = hladce(rust), u2 = mez(rust - 1), R = 0.4, cele = VAZBA * 1.0001; krystal.scale.setScalar(1.3 - 0.78 * hladce(u2)); krystal.rotation.y = 0.86 * (1 - hladce(u2)); const vel = [], misto = []; pocty = { atomu: 0, vazeb: 0, elektronu: 0 };
    ATOMY.forEach((a, i) => { const d = vzdal(a), soused = d > 0 && d < 1.8; vel[i] = i === STREDNI ? 1 : soused ? mez(u1 * 1.6) : hladce((u2 * 1.35 - d / NEJDAL) / 0.3); misto[i] = kEl[i].set(...a).multiplyScalar(DILEK * (soused ? 1 + 0.75 * (1 - u1) : 1)); if (vel[i] > 0.5) pocty.atomu++; kAtomy.setMatrixAt(i, M4.compose(misto[i], QT.identity(), w.setScalar(Math.max(1e-4, vel[i] * R)))); });
    VAZBY.forEach(([a, b], i) => {
      v.copy(misto[b]).sub(misto[a]); const delka = v.length(), spolu = Math.min(vel[a], vel[b]), je = spolu > 0.5 && delka <= cele; if (je) pocty.vazeb++; QT.setFromUnitVectors(Y, v.normalize()); const smer = v.clone();
      kVazby.setMatrixAt(i, M4.compose(w.copy(misto[a]).addScaledVector(smer, delka / 2), QT, je ? new Vector3(0.085, delka, 0.085) : new Vector3(1e-4, 1e-4, 1e-4)));
      // každý z obou atomů dává do vazby jeden svůj elektron
      [[a, 1], [b, -1]].forEach(([q, zn], j) => { const vlastni = q === STREDNI || vel[q] > 0.5, r = vlastni ? 0.115 * vel[q] : 1e-4; if (vlastni) pocty.elektronu++; kElektrony.setMatrixAt(2 * i + j, M4.compose(w.copy(misto[q]).addScaledVector(smer, zn * VAZBA * 0.41), QT.identity(), new Vector3(r, r, r))); });
    });
    for (const m of [kAtomy, kVazby, kElektrony]) m.instanceMatrix.needsUpdate = true; si.visible = u2 === 0;
  }

  // ---------- 2 mřížka v rovině ----------
  const atomG = new SphereGeometry(0.34, 32, 24), elG = new SphereGeometry(0.105, 20, 14), PM = Object.fromEntries(Object.entries(DRUHY).filter(([, d]) => d).map(([k, d]) => [k, latka(d.barva, { roughness: 0.4 })]));
  const primesi = [], vazebni = {}; // vazebni[`r,b`] = [levý, pravý elektron]
  const elektron = (x, y) => { const m = pridej(mriz, elG, elM); m.position.set(x, y, 0.02); return m; };
  for (let r = 0; r < RADKU; r++) {
    for (let c = 0; c < SLOUPCU; c++) { const m = pridej(mriz, atomG, siM), z = znak(mriz, 'Si', 0.46); m.position.set(sx(c), sy(r), 0); z.position.set(sx(c), sy(r), 0); if (PRIMES.some(([a, b]) => a === r && b === c)) primesi.push({ m, z }); }
    for (let b = 0; b <= SLOUPCU; b++) { const kraj = b === 0 ? 0.13 : b === SLOUPCU ? -0.13 : 0; valec(mriz, 0.055, kraj ? 1.24 : D, [vx(b) + kraj, sy(r), 0], vazM, 'x'); vazebni[`${r},${b}`] = [elektron(vx(b) - E, sy(r)), elektron(vx(b) + E, sy(r))]; }
  }
  for (let c = 0; c < SLOUPCU; c++) { for (let r = 0; r < RADKU - 1; r++) { valec(mriz, 0.055, D, [sx(c), sy(r) - D / 2, 0], vazM); for (const s of [-1, 1]) elektron(sx(c), sy(r) - D / 2 + s * E); } for (const [r, s] of [[0, 1], [RADKU - 1, -1]]) { valec(mriz, 0.055, 0.66, [sx(c), sy(r) + s * 0.33, 0], vazM); elektron(sx(c), sy(r) + s * 0.55); } }
  const poly = skupina(mriz); for (const s of [-1, 1]) { kvadr(poly, [0.5, 5.7, 1.1], [s * (KRAJ + 0.14), YC, 0], latka(0xaeb9c4, { roughness: 0.35, metalness: 0.6 })); const c = S.deska(0.5, 0.7, (k, PX, sir, vys) => { k.fillStyle = barvy.inkoust; k.font = `700 ${0.62 * PX}px Lexend, sans-serif`; k.fillText(s < 0 ? '+' : '−', sir / 2, vys / 2); }); c.position.set(s * (KRAJ + 0.14), YC, 0.56); poly.add(c); }
  const smerP = skupina(mriz), navrchu = ploche(barvy.proud); smerP.position.set(-0.5, YC + 1.5 * D + 1.0, 0); valec(smerP, 0.05, 2.3, [-0.15, 0, 0], navrchu, 'x'); S.sipka(smerP, new Vector3(1.15, 0, 0), new Vector3(1, 0, 0), navrchu, 1.7); smerP.children.forEach((m) => { m.castShadow = false; });
  const paprsek = new Mesh(new TubeGeometry(new CatmullRomCurve3(Array.from({ length: 49 }, (_, i) => new Vector3((i / 48 - 0.5) * 1.3, 0.13 * Math.sin((i / 48) * 6 * Math.PI), 0))), 120, 0.045, 8), new MeshBasicMaterial({ color: barvy.svetlo, transparent: true, toneMapped: false })); paprsek.renderOrder = 7; mriz.add(paprsek);
  mriz.traverse((m) => { m.castShadow = false; });
  const volne = PRIMES.map(() => znak(mriz, 'elektron', 0.42)), diry = PRIMES.map(() => [znak(mriz, 'dira', 0.46, 6), znak(mriz, 'dira', 0.46, 6)]), letci = PRIMES.map(() => [znak(mriz, 'elektron', 0.42), znak(mriz, 'elektron', 0.42)]);
  const misto = (r, b, cil) => cil.set(b < 0 ? -KRAJ : b > SLOUPCU ? KRAJ : vx(b) - E, sy(r), 0.1); // levé místo ve vazbě; mimo krystal je pól zdroje

  // ---------- 3 dioda, baterie a žárovka ----------
  const BX = -1.75, BY = 1.72, BZ = -0.55, PUL = 2.45, VYS = 1.7, HL = 1.15, CELO = BZ + HL / 2; kvadr(stul, [5.3, 0.16, 1.7], [BX, 0.08, BZ], latka(barvy.kostra, { roughness: 0.85 })); for (const s of [-1, 1]) kvadr(stul, [0.5, 0.74, 0.9], [BX + s * 1.7, 0.5, BZ], latka(barvy.kostra, { roughness: 0.85 }));
  const pul = [[-1, 0xf3cfca, 'P', barvy.kladny], [1, 0xc9d9f1, 'N', barvy.zaporny]].map(([s, barva, pis, bp]) => { const m = pridej(stul, new BoxGeometry(PUL, VYS, HL), latka(barva, { roughness: 0.5 })); m.position.set(BX + (s * PUL) / 2, BY, BZ); const c = S.deska(0.7, 0.7, (k, PX, sir, vys) => { k.fillStyle = bp; k.font = `700 ${0.66 * PX}px Lexend, sans-serif`; k.fillText(pis, sir / 2, vys / 2); }); c.position.set(BX + s * 1.55, BY + VYS / 2 + 0.36, BZ); stul.add(c); valec(stul, 0.62, 0.14, [BX + s * (PUL + 0.07), BY, BZ], S.M.kov, 'x'); valec(stul, 0.13, 0.3, [BX + s * (PUL + 0.24), BY, BZ], S.M.kov, 'x'); return m; });
  const vrstva = new Mesh(new PlaneGeometry(1, VYS), new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.72, toneMapped: false })); vrstva.position.set(BX, BY, CELO + 0.012); vrstva.renderOrder = 2; stul.add(vrstva); const spoj = new Mesh(new PlaneGeometry(0.035, VYS), ploche(barvy.inkoust)); spoj.position.set(BX, BY, CELO + 0.02); spoj.renderOrder = 3; stul.add(spoj);
  const nosice = [-1, 1].flatMap((s) => Array.from({ length: 12 }, (_, i) => ({ s, u: (Math.floor(i / 3) + 0.5 + 0.22 * ((i % 3) - 1)) / 4, y: BY + (1 - (i % 3)) * 0.52 + 0.06 * (i % 2 ? 1 : -1), z: znak(stul, s < 0 ? 'dira' : 'elektron', 0.34, 6) })));
  const Z = P.zarovka(stul, [3.2, -0.35]), BAT = [-1.75, 0.46, 2.3], VB = 1.25, bat = skupina(stul); bat.position.set(...BAT); S.baterie(bat, [0.05 * VB, 0, 0], VB); const pb = [-1, 1].map((s) => new Vector3(BAT[0] + s * 1.22 * VB, BAT[1], BAT[2]));
  const hnedy = latka(barvy.drat, { roughness: 0.5 }), krivky = [], vodic = (a, body, b) => { const k = S.drat(stul, [a, ...body, b], { r: 0.05, mat: hnedy, zaobleni: 0.45 }); krivky.push(k); return k; };
  const kontakt = [-1, 1].map((s) => new Vector3(BX + s * (PUL + 0.38), BY, BZ)); vodic(pb[0], [[-4.3, 0.46, 2.3], [-4.75, 0.46, 1.6], [-4.75, BY, BZ]], kontakt[0]); vodic(kontakt[1], [[1.75, BY, BZ], [1.95, 0.3, 0.01]], Z.svorky[0]); vodic(Z.svorky[1], [[4.7, 0.1, 0.1], [4.7, 0.1, 2.3], [0.7, 0.1, 2.3]], pb[1]);
  const sipky = krivky.flatMap((k) => { const n = Math.max(1, Math.round(k.getLength() / 1.3)); return Array.from({ length: n }, (_, i) => ({ k, n, u: (i + 0.5) / n, m: S.sipka(stul, new Vector3(), new Vector3(0, 1, 0), S.M.proud, 1.45) })); });

  // ---------- stav ----------
  let stav = { rust: 0, druh: 'si', par: false, zdroj: false, proud: false, dioda: 'nic' }, pohled = 'krystal', cas = 0, f = 0, draha = 0, jas = 0, sirka = 0.42, uhel = 0;
  const T_PAR = 0.7, T_ZDROJ = 1.4, SKOK = 0.55, OD = 1.7, KROK = 0.95, KONEC = 6.3; // světlo dopadne, elektron je venku; přeskok trvá SKOK, další začne po KROK
  const KLID = { vedeni: 2.4, bor: 2.3, fosfor: 0.6 }, RYCHLOST = 1.05, SIRE = 2 * KRAJ - 0.5;
  const ukazDiru = (i, r, b, u) => { // díra je ve vazbě b, elektron z vazby b + 1 do ní právě skáče (u = 0 až 1)
    const [a, c] = diry[i], skace = u > 0 && u < 1, dalsi = (b + 1) % (SLOUPCU + 1), krajni = b === SLOUPCU; a.visible = u < 1; c.visible = u > 0; misto(r, b, a.position); misto(r, dalsi, c.position); a.material.opacity = skace ? 1 - mez(u * 1.6 - 0.6) : 1; c.material.opacity = skace ? mez(u * 1.6) : 1;
    const [e, g] = letci[i], leti = (s, od, kam) => { s.position.copy(misto(r, od, v)).lerp(misto(r, kam, w), hladce(u)); s.position.z += 0.4 * Math.sin(Math.PI * u); s.position.y += 0.46 * Math.sin(Math.PI * u); }; e.visible = skace; g.visible = skace && krajni; if (skace) { leti(e, krajni ? SLOUPCU + 1 : b + 1, b); if (krajni) leti(g, 0, -1); }
    const chybi = new Set(); if (u < 1) chybi.add(b); if (u > 0) chybi.add(dalsi); return chybi;
  };
  function rozmistiMrizku(klid) {
    const { druh, par, zdroj } = stav, wander = klid ? 0 : cas; poly.visible = zdroj; smerP.visible = stav.proud; paprsek.visible = false; for (const s of [...volne, ...diry.flat(), ...letci.flat()]) s.visible = false;
    primesi.forEach(({ m, z }) => { const d = DRUHY[druh]; m.material = d ? PM[druh] : siM; m.scale.setScalar(d ? 1.12 : 1); z.material.map = T[d ? d.znak : 'Si']; });
    const chybi = PRIMES.map(() => new Set());
    if (druh === 'si' && par) {
      const r = PRIMES[0][0], b0 = 2, t = f; if (t < T_PAR && !klid) { const u = t / T_PAR; paprsek.visible = true; misto(r, b0, w); v.set(-1.25, 1.75, 1.5).multiplyScalar(1 - u).add(w); paprsek.position.copy(v); paprsek.rotation.z = Math.atan2(-1.75, 1.25); paprsek.material.opacity = mez((1 - u) * 6); }
      if (t >= T_PAR) {
        const e = volne[0], u = hladce((t - T_PAR) / (T_ZDROJ - T_PAR)); e.visible = true; misto(r, b0, v); w.set(vx(b0) - 0.12, sy(r) - D / 2, 0.55); e.position.copy(v).lerp(w, u); if (!zdroj) e.position.add(v.set(0.2 * Math.sin(wander * 2.1), 0.17 * Math.sin(wander * 3.3), 0).multiplyScalar(u));
        e.material.opacity = 1; if (zdroj) { e.position.x -= RYCHLOST * Math.max(0, t - T_ZDROJ); e.material.opacity = mez((e.position.x + KRAJ - 0.05) / 0.3); e.visible = e.material.opacity > 0; }
        const s = zdroj ? (t - OD) / KROK : -1, hop = Math.floor(s), n = SLOUPCU - b0 + 1; if (s < 0) chybi[0] = ukazDiru(0, r, b0, 0); else if (hop < n) { const q = mez(((s - hop) * KROK) / SKOK); if (b0 + hop < SLOUPCU) chybi[0] = ukazDiru(0, r, b0 + hop, q); else { const [a] = diry[0], [l] = letci[0]; if (q < 1) { a.visible = true; misto(r, SLOUPCU, a.position); a.material.opacity = 1 - mez(q * 1.6 - 0.6); l.visible = q > 0; l.position.copy(misto(r, SLOUPCU + 1, v)).lerp(misto(r, SLOUPCU, w), hladce(q)); l.position.y += 0.4 * Math.sin(Math.PI * q); chybi[0].add(SLOUPCU); } } }
      }
    } else if (druh === 'fosfor') PRIMES.forEach(([r, c], i) => { const e = volne[i], x0 = sx(c) - D / 2; e.visible = true; e.position.set(x0, sy(r) - D / 2, 0.55); e.material.opacity = 1; if (zdroj) { e.position.x = zbytek(x0 - RYCHLOST * f + SIRE / 2, SIRE) - SIRE / 2; e.position.y += klid ? 0 : 0.1 * Math.sin(wander * 2.6 + i * 2); e.material.opacity = mez((SIRE / 2 - Math.abs(e.position.x)) / 0.3); } else e.position.add(v.set(0.2 * Math.sin(wander * 2.1 + i), 0.17 * Math.sin(wander * 3.3 + i), 0)); });
    else if (druh === 'bor') PRIMES.forEach(([r, c], i) => { const s = zdroj ? Math.max(0, f - 0.4) / 1.05 : 0, hop = Math.floor(s), u = zdroj ? mez(((s - hop) * 1.05) / SKOK) : 0; chybi[i] = ukazDiru(i, r, (c + 1 + hop) % (SLOUPCU + 1), u); });
    PRIMES.forEach(([r], i) => { for (let b = 0; b <= SLOUPCU; b++) vazebni[`${r},${b}`][0].visible = !chybi[i].has(b); });
  }
  const SIRKY = { nic: 0.42, propustny: 0.1, zaverny: 1.0 }, UHLY = { nic: 0, propustny: 0, zaverny: Math.PI };
  function rozmistiDiodu() {
    const jde = stav.dioda === 'propustny'; bat.visible = stav.dioda !== 'nic'; bat.rotation.y = uhel; vrstva.scale.x = 2 * sirka; vrstva.visible = sirka > 0.12;
    for (const q of nosice) { const u = zbytek(q.u - draha * 0.3), d = sirka + 0.2 + u * (PUL - sirka - 0.4); q.z.position.set(BX + q.s * d, q.y, CELO + 0.08); q.z.material.opacity = jde ? Math.min(1, u / 0.12, (1 - u) / 0.08) : 1; }
    for (const q of sipky) { q.m.visible = jde; if (!jde) continue; const u = zbytek(q.u + (draha * 0.62) / q.n); q.m.position.copy(q.k.getPointAt(u)); q.m.quaternion.setFromUnitVectors(Y, q.k.getTangentAt(u)); }
    Z.sviti(jas);
  }
  const rozmisti = (klid) => (pohled === 'krystal' ? rozmistiKrystal() : pohled === 'mriz' ? rozmistiMrizku(klid) : rozmistiDiodu());
  const klidF = () => (!stav.zdroj ? T_ZDROJ : stav.druh === 'si' ? KLID.vedeni : KLID[stav.druh]);
  const SMER = { krystal: new Vector3(0.16, 0.17, 1).normalize(), mriz: new Vector3(0, 0.1, 1).normalize(), dioda: new Vector3(0, 0.36, 1).normalize() };
  const vychozi = () => { const tan = Math.tan((kamera.fov * Math.PI) / 360), vzd = (vys, sir) => Math.max(vys / tan, sir / (tan * kamera.aspect)); if (pohled === 'krystal') zaklad.pohled(SMER.krystal, new Vector3(0, YC, 0), vzd(2.75, 2.8) + 1.4); else if (pohled === 'mriz') zaklad.pohled(SMER.mriz, new Vector3(0, YC + 0.12, 0), vzd(3.3, 4.95) + 0.6); else zaklad.pohled(SMER.dioda, new Vector3(-0.05, 1.72, 0.6), vzd(2.6, 4.9) + 1.0); };
  const kotvy = {
    atom: () => v.set(0, 0, 0).applyMatrix4(krystal.matrixWorld), valencni: () => v.set(Math.SQRT2, 1, 0).multiplyScalar(DILEK * 0.41).applyMatrix4(krystal.matrixWorld), vazba: () => v.set(-Math.SQRT1_2, 0.5, 0).multiplyScalar(DILEK * 1.04).applyMatrix4(krystal.matrixWorld),
    volny: () => v.copy(volne[0].position).add(w.set(-0.13, -0.17, 0)), dira: () => v.copy(diry[0][0].position).add(w.set(0.16, 0.18, 0)), mAtom: () => v.set(sx(4), sy(3), 0.3), mVazba: () => v.set(vx(1), sy(3), 0.05), primes: () => v.set(sx(3) + 0.24, sy(2) - 0.24, 0.1), proud: () => v.copy(smerP.position).add(w.set(1.45, 0, 0)), plus: () => v.set(-KRAJ - 0.14, YC - 1.6, 0.55), minus: () => v.set(KRAJ + 0.14, YC - 1.6, 0.55),
    vrstva: () => v.set(BX, BY + VYS / 2 - 0.12, CELO), zarovka: () => v.copy(Z.stred), baterie: () => v.set(BAT[0], BAT[1] - 0.4, BAT[2] + 0.2), typP: () => v.set(BX - 2.1, BY + VYS / 2, BZ), typN: () => v.set(BX + 2.1, BY + VYS / 2, BZ),
  };
  return {
    ovladani, vychozi, velikost(a, b) { zaklad.velikost(a, b); vychozi(); },
    pohled(novy) { if (pohled !== novy) { pohled = novy; for (const [k, g] of Object.entries(pohledy)) g.visible = k === novy; vychozi(); } },
    // rust: 0 atom, 1 se sousedy, 2 krystal. druh: si, fosfor, bor; par: světlo uvolnilo elektron; zdroj: připojené póly; proud: šipka. dioda: nic, propustny, zaverny
    ukaz(novy, hned) {
      const zmena = ['druh', 'par', 'zdroj'].some((k) => novy[k] !== undefined && novy[k] !== stav[k]), dal = stav.par && novy.par && novy.druh === stav.druh; // dvojice už existuje, světlo znovu nelétá
      stav = { ...stav, ...novy }; rustCil = stav.rust;
      if (hned || zmena) { f = dal ? T_ZDROJ : stav.druh === 'si' ? (hned && stav.par ? T_ZDROJ : 0) : 0; if (hned) { cas = 0; rust = rustCil; draha = 0; sirka = SIRKY[stav.dioda]; uhel = UHLY[stav.dioda]; jas = stav.dioda === 'propustny' ? 0.95 : 0; } } if (rust > rustCil) rust = rustCil; rozmisti(false);
    },
    // posune děj o dt sekund a řekne, jestli se má kreslit dál
    krok(dt, klid) {
      if (pohled === 'krystal') { rust = klid ? rustCil : Math.min(rustCil, rust + dt * (rust < 1 ? 0.9 : 0.5)); rozmisti(klid); return rust < rustCil; }
      if (pohled === 'mriz') { const zije = stav.par || stav.druh !== 'si'; if (klid) f = zije ? klidF() : 0; else if (zije) { cas += dt; f += dt; if (stav.druh === 'si' && stav.zdroj && f > KONEC) f = 0; } rozmisti(klid); return !klid && zije; }
      const cilS = SIRKY[stav.dioda], cilU = UHLY[stav.dioda], cilJ = stav.dioda === 'propustny' ? 0.95 : 0, blizi = (x, cil, r) => (Math.abs(cil - x) <= r ? cil : x + Math.sign(cil - x) * r); if (klid) { sirka = cilS; uhel = cilU; jas = cilJ; } else { sirka = blizi(sirka, cilS, dt * 1.3); uhel = blizi(uhel, cilU, dt * 5); jas = blizi(jas, cilJ, dt * 2.4); if (stav.dioda === 'propustny') draha += dt; }
      rozmisti(klid); return !klid && (stav.dioda === 'propustny' || sirka !== cilS || uhel !== cilU || jas !== cilJ);
    },
    faze: () => f, bod: (n) => { krystal.updateMatrixWorld(); return zaklad.naPlatne(kotvy[n]()); }, natoceni: () => zaklad.natoceni(SMER[pohled]), prekresli() { S.cedule.forEach((q) => q()); P.kresby.forEach((q) => q()); }, kresli() { zaklad.kresli(); },
    // pro kontrolu: co je vidět a kde to je
    kontrola: () => ({
      pohled, rust, f, ...pocty, zdroj: poly.visible, smer: smerP.visible ? new Vector3(0, 1, 0).applyQuaternion(smerP.children[1].quaternion).x : 0, paprsek: paprsek.visible,
      volne: volne.filter((q) => q.visible).map((q) => q.position.toArray()), diry: diry.flat().filter((q) => q.visible && q.material.opacity > 0.5).map((q) => q.position.toArray()), letci: letci.flat().filter((q) => q.visible).map((q) => q.position.toArray()), vazebnich: mriz.children.filter((m) => m.geometry === elG && m.visible).length,
      sousedu: ATOMY.map((_, i) => VAZBY.filter((q) => q.includes(i)).length)[STREDNI],
      dioda: stav.dioda, sirka, jas, baterie: bat.visible, plusX: new Vector3(-1, 0, 0).applyQuaternion(bat.quaternion).x, nosice: nosice.map((q) => ({ s: q.s, x: q.z.position.x - BX })), sipky: sipky.filter((q) => q.m.visible).map((q) => ({ bod: q.m.position.toArray(), smer: new Vector3(0, 1, 0).applyQuaternion(q.m.quaternion).toArray() })),
      konce: krivky.map((k) => [k.getPoint(0).toArray(), k.getPoint(1).toArray()]), misto: { plus: pb[0].toArray(), minus: pb[1].toArray(), p: kontakt[0].toArray(), n: kontakt[1].toArray(), zarovka: Z.svorky.map((q) => q.toArray()) },
    }),
  };
}
