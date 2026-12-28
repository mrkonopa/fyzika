import { Mesh, MeshStandardMaterial, MeshBasicMaterial, SphereGeometry, BoxGeometry, CylinderGeometry, ExtrudeGeometry, TubeGeometry, TorusGeometry, CatmullRomCurve3, Shape, Vector3, Color, DoubleSide } from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { dily } from '../../spolecne/kod/dily.js';
import { TRUBIC, delkaTrubice, zacatek, linearni, kladna, MEZERA, SKOKU, cyklotron, predni, DOBA, srazka } from './vypocet.js';
import { DRUHY } from './schema.js';

const st = (x) => (x * Math.PI) / 180, RUDA = 0xe28a78, MODRA = 0x7fa9d6;
export const RK = 2.45, KOLO = 9, MAGNETU = 14; // kruhový: poloměr, doba oběhu v sekundách, počet magnetů
export const uhelSvazku = (s, i, tik) => s * ((tik * 2 * Math.PI) / KOLO + (i * 2 * Math.PI) / 3); // s = 1 a −1 letí proti sobě, detektor je v úhlu 0
const VRSTVY = { trubka: [0.06, 0.1], stopy: [0.92, 0.97], kalorimetr: [1.0, 1.5], civka: [1.56, 1.7], miony: [1.95, 2.35] }, DELKA = 3.6, VYREZ = [-15, 150]; // vnitřní a vnější poloměry, výřez ve stupních
export const KONEC = { bezny: 1.35, mion: 2.33 };
// stopa v detektoru: v poli uvnitř cívky zatáčí, za cívkou letí rovně; osa svazku je x
export function stopa({ q, uhel, sklon, r }, s) { const w = st(uhel) + (q ? (q * Math.min(s, 1.6)) / (2 * r) : 0); return [sklon * s * 0.55, s * Math.sin(w), s * Math.cos(w)]; }

export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: -2.6, dosah: 5 }), { kamera, ovladani, pridej } = zaklad, S = dily(zaklad, barvy), { latka, skupina, valec, kvadr } = S, v = new Vector3();
  const pohledy = { linearni: skupina(), kruhovy: skupina(), cyklotron: skupina(), detektor: skupina() }; let pohled = 'linearni', stav = { posun: 0, cislo: 1, faze: 0 }, tik = 0;
  const proton = latka(0xc62828, { roughness: 0.4 }), druhy = latka(0xe08a1e, { roughness: 0.4 }), kov = latka(0x9aa7b5, { roughness: 0.35, metalness: 0.5 }), ocel = latka(0x5d6f82, { roughness: 0.5, metalness: 0.4 }), modra = latka(0x2f6db3, { roughness: 0.45 }), zlata = latka(0xe0a020, { roughness: 0.4 }), zelena = latka(0x3c8f6b, { roughness: 0.5 }), med = latka(0xc9722c, { roughness: 0.35, metalness: 0.3 });
  const navrch = (m) => { m.material.transparent = true; m.renderOrder = 5; return m; }; // aby byla částice vidět i skrz průhledné díly
  const koule = (g, r, mat) => pridej(g, new SphereGeometry(r, 24, 16), mat), prihledna = (b, o) => new MeshStandardMaterial({ color: b, transparent: true, opacity: o, roughness: 0.4, depthWrite: false, side: DoubleSide });

  // ---------- 1 lineární ----------
  const L = pohledy.linearni, POSUN = -zacatek(TRUBIC + 1) / 2 - 0.25; { const z = kvadr(L, [1.0, 1.1, 1.1], [POSUN - 0.85, 0, 0], ocel); z.name = 'zdroj'; valec(L, 0.16, 0.3, [POSUN - 0.24, 0, 0], kov).rotation.z = Math.PI / 2; }
  const trubice = Array.from({ length: TRUBIC }, (_, i) => { const n = i + 1, d = delkaTrubice(n) - 0.12, m = pridej(L, new CylinderGeometry(0.34, 0.34, d, 36, 1, true), prihledna(RUDA, 0.62)); m.rotation.z = Math.PI / 2; m.position.x = POSUN + zacatek(n) + delkaTrubice(n) / 2; for (const s of [-1, 1]) { const k = pridej(L, new TorusGeometry(0.34, 0.03, 10, 36), kov); k.rotation.y = Math.PI / 2; k.position.x = m.position.x + (s * d) / 2; } kvadr(L, [0.09, 0.95, 0.09], [m.position.x, -0.8, 0], kov); return m; });
  kvadr(L, [5.6, 0.14, 1.2], [POSUN + zacatek(TRUBIC + 1) / 2, -1.32, 0], ocel); const TERC = POSUN + zacatek(TRUBIC + 1) + 0.55; { const t = valec(L, 0.55, 0.14, [TERC, 0, 0], zlata); t.rotation.z = Math.PI / 2; } const DOBAL = TRUBIC + (TERC - POSUN - zacatek(TRUBIC + 1)) / delkaTrubice(TRUBIC + 1), castice = [0, 0.13, 0.26].map(() => navrch(koule(L, 0.12, proton)));

  // ---------- 2 kruhový ----------
  const K = pohledy.kruhovy, naKruhu = (u, r = RK, y = 0) => [r * Math.sin(u), y, r * Math.cos(u)], trubka = pridej(K, new TorusGeometry(RK, 0.075, 14, 160), prihledna(0xb9cbdc, 0.75)); trubka.rotation.x = Math.PI / 2;
  const skloM = prihledna(0x2f7fd0, 0.28); // vršek magnetu je průhledný, jinak by zakryl svazky; ty se kreslí až po něm
  const magnety = Array.from({ length: MAGNETU }, (_, i) => { const u = st(26 + (i % 7) * 21.4) * (i < 7 ? 1 : -1), g = skupina(K); kvadr(g, [0.62, 0.2, 0.5], [0, -0.27, 0], modra); kvadr(g, [0.62, 0.2, 0.5], [0, 0.27, 0], skloM); kvadr(g, [0.62, 0.74, 0.14], [0, 0, 0.32], skloM); g.position.set(...naKruhu(u)); g.rotation.y = u + Math.PI; return g; });
  { const g = skupina(K); g.position.set(...naKruhu(Math.PI)); for (const x of [-0.24, 0, 0.24]) { const k = koule(g, 0.27, zlata); k.scale.set(0.42, 1, 1); k.position.x = x; } const d = pridej(K, new CylinderGeometry(0.58, 0.58, 0.95, 40, 1, true, st(200), st(250)), latka(0x3c8f6b, { roughness: 0.5, side: DoubleSide })); d.rotation.z = Math.PI / 2; d.position.set(...naKruhu(0)); const d2 = pridej(K, new CylinderGeometry(0.34, 0.34, 0.95, 36, 1, true, st(200), st(250)), latka(0xc4e3d3, { roughness: 0.5, side: DoubleSide })); d2.rotation.z = Math.PI / 2; d2.position.copy(d.position); }
  const svazky = [proton, druhy].map((mat) => { const m = mat.clone(); m.transparent = true; return Array.from({ length: 3 }, () => { const k = koule(K, 0.135, m); k.renderOrder = 2; return k; }); }), zablesk = pridej(K, new SphereGeometry(0.26, 24, 16), new MeshBasicMaterial({ color: 0xffd84d, transparent: true, opacity: 0, toneMapped: false, depthWrite: false })); zablesk.position.set(...naKruhu(0));

  // ---------- 3 cyklotron ----------
  const VYLET = 0.22, C = pohledy.cyklotron, RD = 2.02, VYSKA = 0.34, polovina = (r) => { const s = new Shape(); s.moveTo(-r, 0); s.absarc(0, 0, r, Math.PI, 0, true); s.closePath(); return s; };
  const duanty = [1, -1].map((s) => { const mat = prihledna(RUDA, 0.5), g = skupina(C); for (const y of [-VYSKA / 2, VYSKA / 2]) { const m = pridej(g, new ExtrudeGeometry(polovina(RD), { depth: 0.02, bevelEnabled: false, curveSegments: 60 }), mat); m.rotation.x = s > 0 ? Math.PI / 2 : -Math.PI / 2; m.position.set(0, y, (s * MEZERA) / 2); } const p = pridej(g, new CylinderGeometry(RD, RD, VYSKA, 60, 1, true, s > 0 ? -Math.PI / 2 : Math.PI / 2, Math.PI), mat); p.position.z = (s * MEZERA) / 2; return mat; });
  const magnet = [1, -1].map((s) => { const g = skupina(C), y0 = s * 0.42; valec(g, 1.95, 0.3, [0, y0 + s * 0.15, 0], modra); valec(g, 2.15, 0.42, [0, y0 + s * 0.51, 0], ocel); const c = pridej(g, new TorusGeometry(2.1, 0.11, 14, 80), med); c.rotation.x = Math.PI / 2; c.position.y = y0 + s * 0.16; return g; });
  const drahaC = [], KR = 24; for (let i = 0; i <= SKOKU * KR; i++) { const [x, z] = cyklotron(i / KR); drahaC.push(new Vector3(x, 0, z)); } for (let i = 1; i <= 8; i++) { const [x, z] = cyklotron(SKOKU + (i / 8) * VYLET); drahaC.push(new Vector3(x, 0, z)); }
  const spirala = navrch(pridej(C, new TubeGeometry(new CatmullRomCurve3(drahaC), 1500, 0.022, 6), latka(0x15233b))), DILU = spirala.geometry.index.count, kulicka = navrch(koule(C, 0.13, proton)), zdrojC = koule(C, 0.08, zlata); zdrojC.position.set(cyklotron(0)[0], 0, 0);

  // ---------- 4 detektor ----------
  const D = pohledy.detektor, plast = ([a, b], mat, od = VYREZ[1], kolik = 360 - VYREZ[1] + VYREZ[0], d = DELKA) => { const s = new Shape(); s.absarc(0, 0, b, st(od), st(od + kolik), false); s.absarc(0, 0, a, st(od + kolik), st(od), true); s.closePath(); const m = pridej(D, new ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 90 }), mat); m.rotation.y = -Math.PI / 2; m.position.x = d / 2; return m; };
  plast(VRSTVY.stopy, latka(0xe3e8ee, { roughness: 0.6 })); plast(VRSTVY.kalorimetr, zelena); plast(VRSTVY.civka, med); plast(VRSTVY.miony, modra); const potrubi = valec(D, 0.045, 5.4, [0, 0, 0], kov); potrubi.rotation.z = Math.PI / 2;
  const barvy4 = Object.fromEntries(Object.entries(DRUHY).map(([k, b]) => [k, new MeshBasicMaterial({ color: new Color(b.startsWith('var') ? getComputedStyle(document.documentElement).getPropertyValue(b.slice(4, -1)).trim() : b), toneMapped: false })])), stopy = skupina(D), srazene = [koule(D, 0.13, proton), koule(D, 0.13, proton)], bod0 = koule(D, 0.1, new MeshBasicMaterial({ color: 0xffd84d, toneMapped: false })); let nakresleno = 0;
  function nakresliStopy(cislo) {
    if (cislo === nakresleno) return; nakresleno = cislo; for (const m of [...stopy.children]) { m.geometry.dispose(); stopy.remove(m); }
    for (const s of srazka(cislo)) { const konec = s.mion ? KONEC.mion : KONEC.bezny, b = Array.from({ length: 25 }, (_, i) => new Vector3(...stopa(s, (konec * i) / 24))), mat = barvy4[s.mion ? 'mion' : s.q > 0 ? 'kladne' : s.q < 0 ? 'zaporne' : 'neutralni']; if (s.q) { const m = new Mesh(new TubeGeometry(new CatmullRomCurve3(b), 48, s.mion ? 0.032 : 0.024, 6), mat); m.userData.cele = m.geometry.index.count; stopy.add(m); } else for (let i = 1; i < 25; i += 2) { const m = new Mesh(new SphereGeometry(0.03, 8, 6), mat); m.position.copy(b[i]); m.userData.dil = i / 24; stopy.add(m); } }
  }

  // ---------- stav a pohledy ----------
  const SMER = { linearni: new Vector3(0.1, 0.42, 1).normalize(), kruhovy: new Vector3(0, 0.85, 1).normalize(), cyklotron: new Vector3(0.18, 0.85, 1).normalize(), detektor: new Vector3(-0.42, 0.42, 1).normalize() }, CILE = { linearni: [0, -0.2, 0], kruhovy: [0, 0, 0.1], cyklotron: [0, 1.02, 0], detektor: [0, 0, 0] }, MIRY = { linearni: [1.6, 3.9, 1.2], kruhovy: [2.35, 3.3, 2.2], cyklotron: [3.25, 2.9, 1.8], detektor: [2.45, 3.25, 2.3] };
  const vychozi = () => { const tan = Math.tan((kamera.fov * Math.PI) / 360), [vys, sir, pred] = MIRY[pohled]; zaklad.pohled(SMER[pohled], new Vector3(...CILE[pohled]), Math.max(vys / tan, sir / (tan * kamera.aspect)) + pred); };
  const kotvy = { zdroj: () => [POSUN - 0.85, 0.55, 0.55], elektrody: () => [trubice[2].position.x, 0.34, 0], terc: () => [TERC, 0.45, 0.3], magnet: () => [magnety[2].position.x + 0.1, 0.4, magnety[2].position.z], urychl: () => naKruhu(Math.PI, RK, 0.27), detektorK: () => [0.3, 0.45, RK + 0.35], vrsek: () => [1.75, 0.95 + magnet[0].position.y, 1.2 + magnet[0].position.z], spodek: () => [1.6, magnet[1].position.y - 0.7, 1.4], duantP: () => [-1.1, 0, 1.82], duantZ: () => [1.0, VYSKA / 2, -1.3], draha: () => { const [x, z] = cyklotron(3.75); return [x, 0, z]; }, vnitrni: () => [1.2, 0.35, 0.45], kalor: () => [1.8, -0.5, 1.13], civkaD: () => [1.8, -0.55, 1.54], miony: () => [1.8, -0.75, 2.02], svazek: () => [-2.4, 0, 0] };
  const obnov = () => {
    const t = tik % DOBAL; castice.forEach((m, i) => { const s = Math.max(0, t - i * 0.05); m.position.set(POSUN + linearni(s), [0, 0.07, -0.07][i], [0, 0.05, -0.06][i]); }); trubice.forEach((m, i) => m.material.color.setHex(kladna(i + 1, t) ? RUDA : MODRA));
    let nej = 1; svazky.forEach((sv, j) => sv.forEach((m, i) => { const u = uhelSvazku(j ? -1 : 1, i, tik); m.position.set(...naKruhu(u, RK, j ? -0.03 : 0.03)); nej = Math.min(nej, Math.hypot(m.position.x, m.position.z - RK)); })); zablesk.material.opacity = 0.85 * Math.max(0, 1 - nej / 0.4);
    const tc = tik % DOBA, [x, z] = cyklotron(tc); kulicka.position.set(x, 0, z); spirala.geometry.setDrawRange(0, 36 * Math.floor((DILU / 36) * Math.min(1, stav.cela ? 1 : tc / (SKOKU + VYLET)))); const kl = predni(tc); duanty[0].color.setHex(kl ? RUDA : MODRA); duanty[1].color.setHex(kl ? MODRA : RUDA);
  };
  const srazkaF = () => { // faze 0 až 1 protony se blíží, 1 až 2 stopy rostou
    nakresliStopy(stav.cislo); const f = stav.faze, d = 2.4 * (1 - Math.min(1, f)) + 0.12; srazene.forEach((m, i) => { m.visible = f < 1; m.position.x = (i ? 1 : -1) * d; }); bod0.visible = f >= 1; stopy.visible = f > 1; for (const m of stopy.children) { if (m.userData.cele) m.geometry.setDrawRange(0, 36 * Math.floor((m.userData.cele / 36) * Math.min(1, f - 1))); else m.visible = m.userData.dil <= f - 1; }
  };
  obnov(); srazkaF();
  return {
    ovladani, vychozi, velikost(a, b) { zaklad.velikost(a, b); vychozi(); },
    pohled(novy) { pohled = novy; for (const [k, g] of Object.entries(pohledy)) g.visible = k === novy; tik = 0; obnov(); vychozi(); },
    // posun: jak daleko je horní magnet cyklotronu, cela: ukázat celou spirálu, cislo a faze: srážka v detektoru
    ukaz(novy) { stav = { ...stav, ...novy }; magnet[0].position.set(0, 2.1 * stav.posun, -1.1 * stav.posun); obnov(); srazkaF(); },
    krok(dt) { tik += dt * (pohled === 'linearni' ? 0.9 : pohled === 'cyklotron' ? 1.15 : 1); obnov(); },
    bod: (n) => zaklad.naPlatne(v.set(...kotvy[n]())), natoceni: () => zaklad.natoceni(SMER[pohled]), prekresli() { S.cedule.forEach((c) => c()); }, kresli: () => zaklad.kresli(),
    // pro kontrolu: co je vidět a kde to je
    kontrola: () => ({ pohled, ...stav, tik, doba: DOBAL, viditelne: Object.keys(pohledy).filter((k) => pohledy[k].visible), castice: castice.map((m) => m.position.x - POSUN), trubice: trubice.map((m) => m.material.color.getHex() === RUDA), svazky: svazky.map((q) => q.map((m) => m.position.toArray())), zablesk: zablesk.material.opacity, kulicka: kulicka.position.toArray(), duanty: duanty.map((m) => m.color.getHex() === RUDA), magnet: magnet.map((g) => g.position.toArray()), spirala: spirala.geometry.drawRange.count / DILU, stop: stopy.children.filter((m) => m.userData.cele).length, stopyVidet: stopy.visible, srazene: srazene.map((m) => [m.visible, m.position.x]) }),
  };
}
