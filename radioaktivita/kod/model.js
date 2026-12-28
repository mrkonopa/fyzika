import { Mesh, MeshBasicMaterial, MeshStandardMaterial, SphereGeometry, CylinderGeometry, TubeGeometry, CatmullRomCurve3, InstancedMesh, Color, Matrix4, Quaternion, Vector3 } from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { dily } from '../../spolecne/kod/dily.js';
import { shluk, protony, PREMENY, JADER, STRANA, KDY, PORADI } from './vypocet.js';

export const DELKA = 3.6, ZLOM = 1.3; // jak dlouho trvá přeměna a kdy částice vylétne (v sekundách)
export const PRUHY = ['alfa', 'beta', 'gama', 'neutrony'], PREKAZKY = { papir: -2.1, hlinik: -0.6, olovo: 1.0, voda: 3.1 }, KONCI = { alfa: 'papir', beta: 'hlinik', gama: 'olovo', neutrony: 'voda' };
export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: -0.01, dosah: 6 }), { scena, kamera, ovladani, pridej } = zaklad, S = dily(zaklad, barvy), { latka, skupina, kvadr } = S, v = new Vector3(), mat4 = new Matrix4(), q0 = new Quaternion(), meritko = new Vector3();
  const stinZeme = scena.children.find((m) => m.material?.isShadowMaterial), premena = skupina(), pronika = skupina(), jadra = skupina(), pohledy = { premena, pronika, jadra }; let pohled = 'premena'; for (const [k, g] of Object.entries(pohledy)) g.visible = k === pohled;
  const BARVA = { alfa: barvy.kladny, beta: barvy.zaporny, gama: barvy.gama, neutrony: barvy.neutron };
  const plynule = (x) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };

  // ---------- 1 přeměna jádra ----------
  const STRED = 2.6, NEJVIC = 238, koule = new SphereGeometry(1, 28, 18), nukleony = new InstancedMesh(koule, new MeshStandardMaterial({ roughness: 0.42 }), NEJVIC); nukleony.castShadow = false; nukleony.frustumCulled = false; premena.add(nukleony); premena.position.y = STRED;
  const cerv = new Color(barvy.kladny), seda = new Color(0x97a3af), modra = new Color(barvy.zaporny), pomoc = new Color();
  const elektron = new Mesh(new SphereGeometry(0.2, 28, 18), latka(barvy.zaporny, { roughness: 0.35 })); premena.add(elektron);
  const vlna = (r, L, vln, tl) => new TubeGeometry(new CatmullRomCurve3(Array.from({ length: 121 }, (_, i) => { const t = i / 120; return new Vector3((t - 0.5) * L, r * Math.sin(2 * Math.PI * vln * t) * Math.sin(Math.PI * t) ** 0.8, 0); })), 240, tl, 10), paprsek = new Mesh(vlna(0.42, 2.0, 5, 0.045), new MeshBasicMaterial({ color: barvy.gama, toneMapped: false })); premena.add(paprsek);
  const RN = { alfa: 0.19, beta: 0.46, gama: 0.22, neutrony: 0.18 }, X0 = { alfa: -1.2, beta: -1.2, gama: -1.4, neutrony: 0 };
  // rozvrh: odkud kam letí každý nukleon
  const rozvrhy = {}, rozvrh = (typ) => (rozvrhy[typ] ||= (() => {
    const { pred: [, , p, n], po, ven } = PREMENY[typ], r = RN[typ], sl = (N) => shluk(N).map((b) => new Vector3(...b).multiplyScalar(2 * r)), odkud = sl(p + n), je = protony(p, n), kam = odkud.map((b) => b.clone()), P = [], N = []; odkud.forEach((_, i) => (je[i] ? P : N).push(i));
    const zprava = (a, b) => odkud[b].x + 0.3 * odkud[b].z - odkud[a].x - 0.3 * odkud[a].z; P.sort(zprava); N.sort(zprava); let letci = [], zmena = -1;
    const poskladej = (pi, ni, stred) => { const m = sl(pi.length + ni.length), jeP = protony(pi.length, ni.length), a = [...pi], b = [...ni]; m.forEach((x, i) => { kam[(jeP[i] ? a : b).pop()].copy(x).add(stred); }); };
    if (typ === 'alfa') { letci = [...P.slice(0, 2), ...N.slice(0, 2)]; const m = sl(4); letci.forEach((i, k) => kam[i].copy(m[k])); }
    if (typ === 'beta') zmena = N[0];
    if (typ === 'neutrony') { const [[, , p2, n2], [, , p1, n1]] = po; poskladej(P.slice(0, p1), N.slice(0, n1), new Vector3(2.0, -0.35, 0)); poskladej(P.slice(p1, p1 + p2), N.slice(n1 + ven.n, n1 + ven.n + n2), new Vector3(-1.9, 0.3, 0)); letci = N.slice(n1, n1 + ven.n); [[1.0, 1.75, 0.4], [-0.35, -1.85, 0.5], [2.6, 1.35, -0.3]].forEach((x, k) => kam[letci[k]].set(...x)); }
    return { pocet: p + n, je, odkud, kam, letci, zmena, r };
  })());
  let typ = 'alfa', cas = 0, tik = 0; const castice = new Vector3();
  function rozmistiPremenu() {
    const R = rozvrh(typ), po = cas - ZLOM, k = plynule(po / (DELKA - ZLOM)), chveni = cas > 0 && po < 0 ? (typ === 'gama' ? 0.055 : 0.03) * Math.min(1, cas * 3) : 0, let_ = new Set(R.letci); nukleony.count = R.pocet; castice.set(0, 0, 0);
    for (let i = 0; i < R.pocet; i++) {
      v.copy(R.odkud[i]);
      if (typ === 'neutrony') v.lerp(R.kam[i], k); else if (typ === 'alfa' && let_.has(i)) { const s = plynule(cas / ZLOM), cil = v.clone().set(1.25, 0, 0.3).add(R.kam[i]); v.lerp(cil, s); v.x += 2.75 * k; castice.add(v); }
      if (chveni) v.add(meritko.set(Math.sin(tik * 41 + i * 2.1), Math.sin(tik * 37 + i * 1.3), Math.sin(tik * 43 + i * 0.7)).multiplyScalar(chveni));
      v.x += X0[typ]; const zmeni = i === R.zmena, s = R.r * (zmeni && po > -0.25 && po < 0.35 ? 1.22 : 1); nukleony.setMatrixAt(i, mat4.compose(v, q0, meritko.setScalar(s))); nukleony.setColorAt(i, R.je[i] || (zmeni && po >= 0) ? cerv : seda);
    }
    nukleony.instanceMatrix.needsUpdate = true; nukleony.instanceColor.needsUpdate = true;
    if (typ === 'alfa') castice.multiplyScalar(0.25).setX(castice.x + X0.alfa); elektron.visible = typ === 'beta' && po >= 0; paprsek.visible = typ === 'gama' && po >= 0;
    if (typ === 'beta') { castice.copy(R.odkud[R.zmena]).setX(castice.x + X0.beta).lerp(v.set(2.7, 0.35, 0.3), k); elektron.position.copy(castice); }
    if (typ === 'gama') { castice.set(X0.gama + 0.9 + 3.1 * k, 0, 0.2); paprsek.position.copy(castice); paprsek.scale.x = Math.min(1, 0.15 + po * 2.2); }
    if (typ === 'neutrony') castice.copy(R.kam[R.letci[0]]).multiplyScalar(k);
  }

  // ---------- 2 pronikavost: čtyři pruhy záření a čtyři překážky ----------
  const Z = [-2.1, -0.7, 0.7, 2.1], VYS = 1.05, OD = -3.55, latkyP = { papir: latka(0xf6f1e2, { roughness: 0.9 }), hlinik: latka(0xc3ccd4, { roughness: 0.32, metalness: 0.75 }), olovo: latka(0x5d6873, { roughness: 0.6, metalness: 0.35 }) }, TL = { papir: 0.03, hlinik: 0.14, olovo: 0.62, voda: 1.5 };
  for (const k of ['papir', 'hlinik', 'olovo']) kvadr(pronika, [TL[k], 1.75, 5.6], [PREKAZKY[k], 0.875, 0], latkyP[k]);
  const voda = kvadr(pronika, [TL.voda, 1.6, 5.5], [PREKAZKY.voda, 0.82, 0], new MeshStandardMaterial({ color: 0x5fb0dd, transparent: true, opacity: 0.42, roughness: 0.15, depthWrite: false })); voda.castShadow = false; const sklo = new MeshStandardMaterial({ color: 0xaccbdd, transparent: true, opacity: 0.35, roughness: 0.1, depthWrite: false }); for (const s of [-1, 1]) kvadr(pronika, [0.04, 1.8, 5.6], [PREKAZKY.voda + s * (TL.voda / 2 + 0.02), 0.9, 0], sklo).castShadow = false;
  const krabice = latka(0x3a4755, { roughness: 0.6 }); for (const z of Z) { kvadr(pronika, [0.8, 0.8, 0.9], [OD - 0.42, VYS, z], krabice); kvadr(pronika, [0.5, VYS - 0.4, 0.5], [OD - 0.42, (VYS - 0.4) / 2, z], krabice); }
  const KDE = Object.fromEntries(PRUHY.map((t) => [t, PREKAZKY[KONCI[t]] + { alfa: -TL.papir / 2, beta: 0, gama: 0.05, neutrony: 0.1 }[t]])), DAL = 4.6; // kam doletí
  const pruh = PRUHY.map((t, i) => {
    const g = skupina(pronika), mat = (o) => new MeshBasicMaterial({ color: BARVA[t], transparent: true, opacity: o, toneMapped: false, depthWrite: false }), trubka = (a, b, r, o) => { const m = new Mesh(new CylinderGeometry(r, r, b - a, 20), mat(o)); m.rotation.z = Math.PI / 2; m.position.set((a + b) / 2, VYS, Z[i]); g.add(m); return m; };
    trubka(OD, KDE[t], 0.13, 0.22); if (t === 'gama') trubka(KDE.gama, DAL, 0.05, 0.3);
    const tvar = { alfa: new SphereGeometry(0.15, 20, 14), beta: new SphereGeometry(0.085, 16, 12), neutrony: new SphereGeometry(0.11, 18, 12), gama: vlna(0.12, 0.62, 3, 0.028) }[t], plna = new MeshBasicMaterial({ color: BARVA[t], toneMapped: false }), kusy = Array.from({ length: 7 }, () => { const m = new Mesh(tvar, plna); g.add(m); return m; });
    return { t, g, kusy, i };
  });
  let beh = 0; const ROZESTUP = 1.35, RYCH = 1.6; let kolikPruhu = 4;
  // částice letí za sebou; gama projde olovem jen někdy (každá čtvrtá)
  function rozmistiPruhy() { for (const { t, g, kusy, i } of pruh) { g.visible = i < kolikPruhu; const celkem = kusy.length * ROZESTUP; kusy.forEach((m, k) => { const d = (beh * RYCH + k * ROZESTUP + i * 0.5) % celkem, kolikata = Math.floor((beh * RYCH + k * ROZESTUP + i * 0.5) / celkem) * kusy.length + k, x = OD + d, konec = t === 'gama' && kolikata % 4 === 1 ? DAL : KDE[t]; m.visible = x <= konec; m.position.set(x, VYS, Z[i]); }); } }

  // ---------- 3 kostka z 512 jader ----------
  const ROZ = 0.6, kostka = new InstancedMesh(new SphereGeometry(0.235, 18, 12), new MeshStandardMaterial({ roughness: 0.45 }), JADER); kostka.frustumCulled = false; jadra.add(kostka); jadra.position.y = STRED; const zive = new Color(barvy.jadro), mrtve = new Color(0xa9b6c4), zablesk = new Color(0xffe066), PULZ = 0.1; let polocasu = 0, uhel = 0.55;
  function rozmistiKostku() { for (let i = 0; i < JADER; i++) { const kdy = KDY[PORADI[i]], stari = polocasu - kdy, z = i % STRANA, y = Math.floor(i / STRANA) % STRANA, x = Math.floor(i / STRANA ** 2), pul = (STRANA - 1) / 2, s = stari < 0 ? 1 : stari < PULZ ? 1.25 : 0.42; kostka.setMatrixAt(i, mat4.compose(v.set(x - pul, y - pul, z - pul).multiplyScalar(ROZ), q0, meritko.setScalar(s))); kostka.setColorAt(i, stari < 0 ? zive : stari < PULZ ? zablesk : mrtve); } kostka.instanceMatrix.needsUpdate = true; kostka.instanceColor.needsUpdate = true; }

  // ---------- stav ----------
  let stav = { typ: 'alfa', hraje: false, polocasu: 0, pruhu: 4 };
  const SMER = { premena: new Vector3(0, 0.18, 1).normalize(), pronika: new Vector3(-0.12, 0.72, 1).normalize(), jadra: new Vector3(0, 0.3, 1).normalize() }, CIL = { premena: [0.35, STRED, 0], pronika: [0.1, 0.55, 0], jadra: [0, STRED, 0] }, MIRY = { premena: [2.35, 3.7, 1.2], pronika: [2.9, 5.0, 1.6], jadra: [3.15, 3.5, 2.6] };
  const vychozi = () => { const tan = Math.tan((kamera.fov * Math.PI) / 360), [vys, sir, pred] = MIRY[pohled]; zaklad.pohled(SMER[pohled], new Vector3(...CIL[pohled]), Math.max(vys / tan, sir / (tan * kamera.aspect)) + pred); };
  const nad = (x, y, z = 0) => v.set(x, STRED + y, z);
  const kotvy = {
    jadro: () => { const { odkud, r } = rozvrh(typ), b = odkud.reduce((a, c) => (c.y - 0.35 * c.x + 0.2 * c.z > a.y - 0.35 * a.x + 0.2 * a.z ? c : a)); return nad(X0[typ] + b.x - 0.3 * r, b.y + 0.85 * r, b.z); }, castice: () => v.copy(castice).add(premena.position).add(meritko.set(0, typ === 'alfa' ? 0.4 : typ === 'gama' ? 0.3 : 0.2, 0)), zlomekA: () => nad(-1.9, 1.25), zlomekB: () => nad(2.1, -1.35), neutrony: () => v.copy(castice).add(premena.position),
    papir: () => v.set(PREKAZKY.papir, 1.75, -2.6), hlinik: () => v.set(PREKAZKY.hlinik, 1.75, -2.6), olovo: () => v.set(PREKAZKY.olovo, 1.75, -2.6), voda: () => v.set(PREKAZKY.voda, 1.75, -2.6), ...Object.fromEntries(PRUHY.map((t, i) => [`z_${t}`, () => v.set(OD - 0.42, VYS + 0.4, Z[i] + 0.2)])),
  };
  rozmistiPremenu(); rozmistiPruhy(); rozmistiKostku();
  return {
    ovladani, vychozi, velikost(a, b) { zaklad.velikost(a, b); vychozi(); },
    pohled(novy) { pohled = novy; for (const [k, g] of Object.entries(pohledy)) g.visible = k === novy; if (stinZeme) stinZeme.visible = novy === 'pronika'; vychozi(); },
    ukaz(novy, hned) { stav = { ...stav, ...novy }; if (stav.typ !== typ) { typ = stav.typ; cas = 0; } if (!stav.hraje) cas = 0; kolikPruhu = stav.pruhu; polocasu = stav.polocasu; if (hned && pohled === 'premena' && stav.hraje && stav.naKonec) cas = DELKA; },
    znovu() { cas = 0; },
    // posune děj o dt sekund a řekne, jestli se má kreslit dál
    krok(dt, klid) {
      tik += dt;
      if (pohled === 'premena') { if (stav.hraje) cas = klid ? DELKA : Math.min(DELKA, cas + dt); rozmistiPremenu(); return stav.hraje && cas < DELKA; }
      if (pohled === 'pronika') { if (klid) beh = 3.1; else beh += dt; rozmistiPruhy(); return !klid && kolikPruhu > 0; }
      if (!klid) uhel += dt * 0.12; jadra.rotation.y = uhel; rozmistiKostku(); return !klid;
    },
    po: () => cas >= ZLOM + 0.7, bod: (n) => zaklad.naPlatne(kotvy[n]()), natoceni: () => zaklad.natoceni(SMER[pohled]), prekresli() { S.cedule.forEach((c) => c()); }, kresli: () => zaklad.kresli(),
    // pro kontrolu: co je vidět a kde to je
    kontrola: () => {
      const cti = (m, i) => { m.getMatrixAt(i, mat4); mat4.decompose(v, q0.clone(), meritko); return [v.x, v.y, v.z, meritko.x]; }, R = rozvrh(typ), je = (m, i, b) => { m.getColorAt(i, pomoc); return Math.abs(pomoc.r - b.r) + Math.abs(pomoc.g - b.g) + Math.abs(pomoc.b - b.b) < 1e-3; };
      return { pohled, typ, cas, nukleony: pohled === 'premena' ? Array.from({ length: nukleony.count }, (_, i) => ({ m: cti(nukleony, i), proton: je(nukleony, i, cerv), leti: R.letci.includes(i) })) : [], r: R.r, elektron: elektron.visible ? elektron.position.toArray() : null, paprsek: paprsek.visible ? paprsek.position.x : null,
        pruhy: pruh.filter((q) => q.g.visible).map((q) => ({ t: q.t, x: q.kusy.filter((m) => m.visible).map((m) => m.position.x) })), jader: pohled === 'jadra' ? Array.from({ length: JADER }, (_, i) => i).filter((i) => je(kostka, i, zive)).length : 0, polocasu, uhel };
    },
  };
}
