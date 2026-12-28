import { Mesh, MeshBasicMaterial, MeshStandardMaterial, SphereGeometry, CylinderGeometry, TorusGeometry, CircleGeometry, Shape, ExtrudeGeometry, Sprite, SpriteMaterial, CanvasTexture, SRGBColorSpace, Vector3, DoubleSide } from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { dily } from '../../spolecne/kod/dily.js';
import { vytvorOblak } from './oblak.js';
import { shluk, protony, vrstvy, NEJVIC, SMERY } from './vypocet.js';

const RAD = Math.PI / 180, VP = 1.15, R = 3.1, MEZERA = 17 * RAD, RYCHLOST = 5; // výška svazku, poloměr stínítka, půlka mezery u zářiče, rychlost částic
export const DRAHY = [2.0, 3.05]; // poloměry obou vrstev obalu
export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: -0.01, dosah: 6 }), { scena, kamera, ovladani, pridej } = zaklad, S = dily(zaklad, barvy), { latka, skupina, valec, kvadr } = S, v = new Vector3(), w = new Vector3();
  const stinitkoZeme = scena.children.find((m) => m.material?.isShadowMaterial);
  const pokus = skupina(), atom = skupina(), orbital = skupina(), pohledy = { pokus, atom, orbital }; let pohled = 'pokus'; for (const [k, g] of Object.entries(pohledy)) g.visible = k === pohled;
  const obrazek = (kresli) => { const p = document.createElement('canvas'); p.width = p.height = 128; kresli(p.getContext('2d')); const t = new CanvasTexture(p); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; };
  const znak = (plus) => obrazek((c) => { c.strokeStyle = '#fff'; c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(24, 64); c.lineTo(104, 64); if (plus) { c.moveTo(64, 24); c.lineTo(64, 104); } c.stroke(); }), PLUS = znak(true), MINUS = znak(false);

  // ---------- 1 zlatá fólie: zářič v olovu vlevo, fólie uprostřed, stínítko dokola ----------
  const olovo = latka(0x6d7884, { roughness: 0.7, metalness: 0.25 }), ZX = -4.15;
  kvadr(pokus, [1.5, 0.98, 1.3], [ZX, 0.49, 0], olovo); kvadr(pokus, [1.5, 0.98, 1.3], [ZX, 1.81, 0], olovo); for (const s of [-1, 1]) kvadr(pokus, [1.5, 0.34, 0.48], [ZX, VP, s * 0.41], olovo); // kvádr s kanálkem uprostřed
  kvadr(pokus, [0.5, 0.34, 0.34], [ZX - 0.5, VP, 0], olovo); const zaric = new Mesh(new SphereGeometry(0.13, 24, 16), new MeshBasicMaterial({ color: 0x6fe07a, toneMapped: false })); zaric.position.set(ZX - 0.14, VP, 0); pokus.add(zaric);
  const zlato = latka(0xe8b021, { roughness: 0.28, metalness: 0.75, side: DoubleSide }), ram = latka(0x3a4755, { roughness: 0.55 }); kvadr(pokus, [0.025, 1.0, 1.0], [0, VP, 0], zlato); for (const s of [-1, 1]) { kvadr(pokus, [0.09, 1.16, 0.09], [0, VP, s * 0.54], ram); kvadr(pokus, [0.09, 0.09, 1.16], [0, VP + s * 0.54, 0], ram); } valec(pokus, 0.05, 0.56, [0, 0.3, 0], ram); valec(pokus, 0.34, 0.08, [0, 0.04, 0], ram);
  // stínítko: pás s mezerou vlevo, kudy částice vlétají
  const obrys = new Shape(); obrys.absarc(0, 0, R + 0.1, Math.PI + MEZERA, 3 * Math.PI - MEZERA, false); obrys.absarc(0, 0, R, 3 * Math.PI - MEZERA, Math.PI + MEZERA, true); obrys.closePath();
  const pasG = new ExtrudeGeometry(obrys, { depth: 0.9, bevelEnabled: false, curveSegments: 96 }), pas = new Mesh(pasG, new MeshStandardMaterial({ color: 0xdfe8e2, roughness: 0.75, side: DoubleSide })); pas.rotation.x = -Math.PI / 2; pas.position.y = VP - 0.45; pas.castShadow = pas.receiveShadow = true; pokus.add(pas);
  for (const u of [40, 90, 140, 220, 270, 320]) { const a = (u + 180) * RAD; valec(pokus, 0.05, VP - 0.45, [(R + 0.05) * Math.cos(a), (VP - 0.45) / 2, (R + 0.05) * Math.sin(a)], ram); }
  // částice a záblesky, které po sobě nechají na stínítku
  const kulicka = new SphereGeometry(0.075, 18, 12), cerv = new MeshBasicMaterial({ color: barvy.kladny, toneMapped: false }), stopaG = new CylinderGeometry(0.022, 0.022, 1, 8), stopaM = new MeshBasicMaterial({ color: barvy.kladny, transparent: true, opacity: 0.4, toneMapped: false, depthWrite: false });
  const NARAZ = 9, castice = Array.from({ length: NARAZ }, () => { const g = skupina(pokus), k = new Mesh(kulicka, cerv), s = new Mesh(stopaG, stopaM); g.add(k); pokus.add(s); g.visible = s.visible = false; return { g, s }; });
  const bodG = new CircleGeometry(0.075, 20), MAX = 120, znacky = Array.from({ length: MAX }, () => { const m = new Mesh(bodG, new MeshBasicMaterial({ color: 0x1c9b4b, toneMapped: false, side: DoubleSide })); m.visible = false; pokus.add(m); return m; });
  const PERIODA = 0.34, START = ZX + 0.75, LETI = (-START + R) / RYCHLOST; let cas = 0; // jedna částice za PERIODA sekund
  const smer = (i, cil) => { const u = SMERY[i % SMERY.length] * RAD; return cil.set(Math.cos(u), 0, -Math.sin(u)); }, vyska = (i) => (((i * 7) % 11) / 10 - 0.5) * 0.36, bokem = (i) => (((i * 5) % 9) / 8 - 0.5) * 0.3;
  // kde je částice i v čase t po výstřelu; ven ze zářiče letí rovně, směr změní až ve fólii
  const poloha = (i, t, cil) => { const d = RYCHLOST * t + START, y = VP + vyska(i) * Math.min(1, (RYCHLOST * t) / (R - START)); if (d < 0) return cil.set(d, y, bokem(i) * (1 + d / -START) * 0.5); smer(i, cil).multiplyScalar(d); cil.y = y; cil.z += bokem(i) * 0.5; return cil; };
  function rozmistiPokus() {
    const posl = Math.floor(cas / PERIODA), v0 = v, v1 = new Vector3();
    castice.forEach((q, k) => { const i = posl - k, t = cas - i * PERIODA; q.g.visible = q.s.visible = i >= 0 && t < LETI && cas > 0; if (!q.g.visible) return; poloha(i, t, v0); q.g.position.copy(v0); const zpet = RYCHLOST * t + START, d = Math.min(0.55, zpet > 0 ? zpet : RYCHLOST * t); if (d < 0.02) { q.s.visible = false; return; } poloha(i, t - d / RYCHLOST, v1); q.s.position.copy(v0).add(v1).multiplyScalar(0.5); q.s.scale.y = v0.distanceTo(v1); q.s.quaternion.setFromUnitVectors(w.set(0, 1, 0), v1.sub(v0).normalize()); });
    const hotovo = Math.max(0, Math.floor((cas - LETI) / PERIODA) + 1); znacky.forEach((m, k) => { m.visible = cas > 0 && k < Math.min(hotovo, MAX); if (!m.visible) return; const i = hotovo <= MAX ? k : hotovo - MAX + k; poloha(i, LETI, v); const a = Math.atan2(v.z, v.x); m.position.set((R - 0.012) * Math.cos(a), v.y, (R - 0.012) * Math.sin(a)); m.rotation.y = -a - Math.PI / 2; const stari = cas - LETI - i * PERIODA; m.scale.setScalar(1 + 1.6 * Math.max(0, 1 - stari / 0.35)); m.material.color.set(stari < 0.35 ? 0x34e06f : 0x1c9b4b); });
  }

  // ---------- 2 atom: jádro z nukleonů, elektrony na kruhových drahách ----------
  const RN = 0.36, RE = 0.17, AY = 2.6, jadro = skupina(atom), obal = skupina(atom); jadro.position.y = obal.position.y = AY; const NAKLON = -Math.atan(0.62), jadroV = skupina(jadro); jadro.rotation.x = NAKLON; // jádro je otočené čelem k pohledu
  const matP = latka(barvy.kladny, { roughness: 0.42 }), matN = latka(0x97a3af, { roughness: 0.42 }), matE = latka(barvy.zaporny, { roughness: 0.35 }), kouleN = new SphereGeometry(RN, 36, 24), kouleE = new SphereGeometry(RE, 28, 18);
  const napis = (t, vel) => { const s = new Sprite(new SpriteMaterial({ map: t, transparent: true, toneMapped: false, depthWrite: false })); s.scale.setScalar(vel); s.renderOrder = 4; atom.add(s); return s; };
  const nukleony = Array.from({ length: NEJVIC.p + NEJVIC.n }, () => ({ m: pridej(jadroV, kouleN, matP), z: napis(PLUS, 0.34), cil: new Vector3(), proton: true })), elektrony = Array.from({ length: NEJVIC.e }, () => ({ m: pridej(obal, kouleE, matE), z: napis(MINUS, 0.2) }));
  const drahy = DRAHY.map((r) => { const m = new Mesh(new TorusGeometry(r, 0.016, 8, 128), new MeshBasicMaterial({ color: 0x7f93ab, toneMapped: false })); m.rotation.x = Math.PI / 2; obal.add(m); return m; });
  const uhly = [0.5, 1.2], STOJI = [2.62, -0.62]; let uvolneni = 1, kyv = 0; // úhly elektronů ve vrstvách, kde stojí při popisování, dojíždění nukleonů na místo
  const UHEL = [1.0, 0.55]; // jak rychle obíhají, jen pro představu
  function sestav(hned) {
    const { p, n } = stav, N = p + n, mista = shluk(Math.max(1, N)), kde = protony(p, n);
    nukleony.forEach((q, i) => { const je = i < N, bylo = q.m.visible; q.m.visible = je; if (!je) return; q.cil.set(...mista[i]).multiplyScalar(2 * RN); q.proton = kde[i]; q.m.material = q.proton ? matP : matN; if (hned) q.m.position.copy(q.cil); else if (!bylo) q.m.position.copy(q.cil).add(w.set(0.4, 2.2, 0.8)); }); uvolneni = hned ? 1 : 0;
  }
  function rozmistiAtom() {
    const [a, b] = vrstvy(stav.e); drahy[0].visible = stav.obal && a > 0; drahy[1].visible = stav.obal && b > 0;
    elektrony.forEach((q, i) => { q.m.visible = stav.obal && i < stav.e; if (!q.m.visible) return; const k = i < 2 ? 0 : 1, kolik = k ? b : a, u = (2 * Math.PI * (k ? i - 2 : i)) / kolik + uhly[k]; q.m.position.set(DRAHY[k] * Math.cos(u), 0, -DRAHY[k] * Math.sin(u)); });
  }
  // znaménko leží na kuličce vždy z té strany, odkud se díváme
  function natocZnaky() { for (const [pole, rodic, r] of [[nukleony, jadro, RN], [elektrony, obal, RE]]) for (const q of pole) { q.z.visible = q.m.visible && (pole === elektrony || q.proton); if (!q.z.visible) continue; q.m.getWorldPosition(v); w.copy(kamera.position).sub(v).normalize(); q.z.position.copy(v).addScaledVector(w, r * 1.02); } }

  // ---------- 3 oblak elektronu a orbitaly ----------
  const oblak = vytvorOblak({ skupina, latka, barvy, rodic: orbital, vyska: AY });

  // ---------- stav ----------
  let stav = { strili: false, p: 3, n: 4, e: 3, obal: true, stoji: false, toci: false };
  const SMER = { pokus: new Vector3(-0.28, 0.86, 1).normalize(), atom: new Vector3(0, 0.62, 1).normalize(), orbital: new Vector3(0, 0.12, 1).normalize() };
  const vychozi = () => { const tan = Math.tan((kamera.fov * Math.PI) / 360), vzd = (vys, sir) => Math.max(vys / tan, sir / (tan * kamera.aspect)); if (pohled === 'pokus') zaklad.pohled(SMER.pokus, new Vector3(-0.75, 0.75, 0), vzd(2.6, 4.35) + 1.5); else if (pohled === 'orbital') zaklad.pohled(SMER.orbital, new Vector3(0, AY, 0), vzd(2.55, 2.55) + 0.8); else zaklad.pohled(SMER.atom, new Vector3(0, AY, 0), vzd(2.15, 3.6) + 1.6); };
  const najdi = (proton) => { let nej = null, vys = -9; nukleony.forEach((q) => { if (!q.m.visible || q.proton !== proton) return; const d = q.m.position.z * 0.6 - q.m.position.y * 0.7 + (proton ? -1 : 1) * q.m.position.x; if (d > vys) { vys = d; nej = q; } }); if (nej) nej.m.getWorldPosition(v); return nej ? v.addScaledVector(w.copy(kamera.position).sub(v).normalize(), RN) : v.set(0, AY, 0); };
  const naDraze = (k, u) => v.set(DRAHY[k] * Math.cos(u), AY, -DRAHY[k] * Math.sin(u));
  const kotvy = {
    zaric: () => v.set(ZX, 2.3, 0), folie: () => v.set(0, VP + 0.58, 0), stinitko: () => v.set(R * Math.cos(1.05), VP + 0.45, -R * Math.sin(1.05)), rovne: () => v.set(R, VP + 0.2, 0.05), odchylka: () => { const a = 24 * RAD; return v.set(R * Math.cos(a), VP + 0.1, -R * Math.sin(a)); }, zpet: () => { const a = 141 * RAD; return v.set(R * Math.cos(a), VP + 0.1, -R * Math.sin(a)); }, castice: () => (castice[0].g.visible ? v.copy(castice[0].g.position) : v.set(START, VP, 0)),
    jadro: () => v.set(0, AY + 0.6, 0), proton: () => najdi(true), neutron: () => najdi(false), elektron: () => v.copy(elektrony[2].m.position).add(obal.position), vrstva1: () => naDraze(0, 2.0), vrstva2: () => naDraze(1, 0.75),
    orbJadro: () => oblak.bod('stred', v), orbBublina: () => oblak.bod('okraj', v), orb1: () => oblak.bod('s1', v), orb2: () => oblak.bod('p2', v),
  };
  sestav(true); rozmistiPokus(); rozmistiAtom();
  return {
    ovladani, vychozi, velikost(a, b) { zaklad.velikost(a, b); vychozi(); },
    pohled(novy) { pohled = novy; for (const [k, g] of Object.entries(pohledy)) g.visible = k === novy; if (stinitkoZeme) stinitkoZeme.visible = novy === 'pokus'; vychozi(); },
    ukaz(novy, hned) { if (pohled === 'orbital') { oblak.ukaz(novy, hned); return; } const jadroJine = novy.p !== undefined && (novy.p !== stav.p || novy.n !== stav.n); stav = { ...stav, ...novy }; if (pohled === 'atom' && (jadroJine || hned)) sestav(hned); if (pohled === 'pokus' && hned) cas = 0; },
    // posune děj o dt sekund a řekne, jestli se má kreslit dál
    krok(dt, klid) {
      if (pohled === 'orbital') return oblak.krok(dt, klid);
      if (pohled === 'pokus') { if (stav.strili) cas = klid ? 50 * PERIODA + 0.05 : cas + dt; rozmistiPokus(); return stav.strili && !klid; }
      if (stav.stoji) uhly.forEach((u, k) => { const d = Math.atan2(Math.sin(STOJI[k] - u), Math.cos(STOJI[k] - u)); uhly[k] = u + (klid ? d : d * (1 - Math.exp(-dt * 5))); }); else if (!klid) uhly.forEach((u, k) => { uhly[k] = u + dt * UHEL[k]; }); if (uvolneni < 1) { uvolneni = klid ? 1 : Math.min(1, uvolneni + dt * 1.8); const k = uvolneni === 1 ? 1 : 1 - Math.exp(-dt * 9); for (const q of nukleony) if (q.m.visible) q.m.position.lerp(q.cil, k); }
      if (stav.toci && !klid) jadroV.rotation.y = 0.55 * Math.sin((kyv += dt) * 0.7); else jadroV.rotation.y = kyv = 0; rozmistiAtom(); return !klid;
    },
    vymaz() { cas = 0; }, dojel: () => uhly.every((u, k) => Math.cos(STOJI[k] - u) > 0.9995), bod: (n) => zaklad.naPlatne(kotvy[n]()), natoceni: () => zaklad.natoceni(SMER[pohled]), prekresli() { S.cedule.forEach((q) => q()); }, kresli() { if (pohled === 'atom') natocZnaky(); zaklad.kresli(); },
    // pro kontrolu: co je vidět a kde to je
    kontrola: () => ({ pohled, oblak: pohled === 'orbital' ? oblak.kontrola() : null, cas, strili: stav.strili, castic: castice.filter((q) => q.g.visible).map((q) => q.g.position.toArray()), zablesky: znacky.filter((q) => q.visible).map((q) => (Math.atan2(-q.position.z, q.position.x) * 180) / Math.PI), vyska: VP, polomer: R,
      protony: nukleony.filter((q) => q.m.visible && q.proton).map((q) => q.m.position.toArray()), neutrony: nukleony.filter((q) => q.m.visible && !q.proton).map((q) => q.m.position.toArray()), polomerN: RN, znamenek: nukleony.filter((q) => q.z.visible).length, elektrony: elektrony.filter((q) => q.m.visible).map((q) => q.m.position.toArray()), drahy: drahy.map((q) => q.visible) }),
  };
}
