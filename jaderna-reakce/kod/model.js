import { Mesh, MeshBasicMaterial, MeshStandardMaterial, SphereGeometry, CylinderGeometry, InstancedMesh, Color, Matrix4, Quaternion, Vector3 } from 'three';
import { zalozScenu } from '../../spolecne/kod/scena.js';
import { dily } from '../../spolecne/kod/dily.js';
import { shluk, protony, REAKCE, JADRA, STROMY, TYCE, KONEC } from './vypocet.js';

export const CASY = { stepeni: [0.9, 2.3, 4.2], fuze: [1.3, 2.0, 4.0], premena: [0.1, 1.4, 3.6] }; // dolet, rozdělení, konec (v sekundách)
export function vytvorModel(platno, barvy) {
  const zaklad = zalozScenu(platno, barvy, { zem: -0.01, dosah: 6 }), { scena, kamera, ovladani, pridej } = zaklad, S = dily(zaklad, barvy), { latka, skupina } = S, v = new Vector3(), w = new Vector3(), mat4 = new Matrix4(), q0 = new Quaternion(), meritko = new Vector3();
  const stinZeme = scena.children.find((m) => m.material?.isShadowMaterial); if (stinZeme) stinZeme.visible = false;
  const reakce = skupina(), retez = skupina(), pohledy = { reakce, retez }, STRED = 2.6; let pohled = 'reakce'; for (const [k, g] of Object.entries(pohledy)) { g.visible = k === pohled; g.position.y = STRED; }
  const plynule = (x) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); }, koule = new SphereGeometry(1, 28, 18);
  const mnoho = (g, n, co = koule, drsnost = 0.42) => { const m = new InstancedMesh(co, new MeshStandardMaterial({ roughness: drsnost }), n); m.castShadow = false; m.frustumCulled = false; g.add(m); return m; };
  const barva = (x) => new Color(x), cerv = barva(barvy.kladny), seda = barva(0x97a3af), pomoc = new Color();
  const zare = () => { const m = new Mesh(koule, new MeshBasicMaterial({ color: 0xffc83d, transparent: true, opacity: 0, toneMapped: false, depthWrite: false })); m.visible = false; return m; };

  // ---------- 1 tři typy reakcí: každý nukleon má místo na začátku, uprostřed a na konci ----------
  const nukleony = mnoho(reakce, 236), blesk = zare(); reakce.add(blesk);
  const R = { stepeni: 0.185, fuze: 0.42, premena: 0.185 }, sl = (n, r) => shluk(n).map((b) => new Vector3(...b).multiplyScalar(2 * r));
  const STRANY = { stepeni: { pred: [[-3.7, 0, 0.3], [0.2, 0, 0]], po: [[-2.0, 0.3, 0], [2.2, -0.3, 0], null] }, fuze: { pred: [[-2.9, 0, 0], [2.9, 0, 0]], po: [[-1.7, -0.3, 0], [2.9, 1.0, 0]] }, premena: { pred: [[-1.0, 0, 0]], po: [[-1.0, 0, 0], [3.0, 0.35, 0.3]] } };
  const VOLNE = [[0.5, 1.95, 0.4], [-0.1, -1.95, 0.5], [3.6, -2.05, 0.2]];
  const plany = {}, plan = (typ) => (plany[typ] ||= (() => {
    const { pred, po } = REAKCE[typ], r = R[typ], ST = STRANY[typ], je = [], a = [], b = [], c = [], skupPred = [], skupPo = [];
    pred.forEach(([, , p, n], i) => { const kde = protony(p, n); skupPred.push([]); sl(p + n, r).forEach((x, k) => { skupPred[i].push(a.length); je.push(kde[k]); a.push(x.add(new Vector3(...ST.pred[i]))); }); });
    if (typ === 'stepeni') { a.forEach((x, i) => b.push(x.clone())); b[0].set(0.2 - 1.12 - 0.02, 0.1, 0.25); } else if (typ === 'fuze') { const m = sl(5, r), kde = protony(2, 3), P = [], N = []; m.forEach((x, i) => (kde[i] ? P : N).push(x)); P.sort((x, y) => x.x - y.x); N.sort((x, y) => x.x - y.x); je.forEach((p, i) => b.push((p ? P : N).shift())); } else a.forEach((x) => b.push(x.clone()));
    // nukleony se rozdělí podle toho, kde zrovna jsou: vlevo do levého úlomku, vpravo do pravého
    const volni = (co) => je.map((p, i) => i).filter((i) => je[i] === co && !hotovi.has(i)), hotovi = new Set(), smer = typ === 'premena' ? (i) => -(b[i].x + 0.4 * b[i].z) : (i) => b[i].x; for (let i = 0; i < a.length; i++) c.push(new Vector3());
    const vezmi = (pocet, co, podle) => { const x = volni(co).sort((i, j) => podle(i) - podle(j)).slice(0, pocet); x.forEach((i) => hotovi.add(i)); return x; };
    const slozit = (i, idx, pn) => { const [p, n] = pn, m = sl(p + n, r), kde = protony(p, n), P = [], N = []; m.forEach((x, k) => (kde[k] ? P : N).push(x)); for (const q of [P, N]) q.sort((x, y) => x.x - y.x); [...idx].sort((x, y) => b[x].x - b[y].x).forEach((k) => c[k].copy((je[k] ? P : N).shift()).add(w.set(...ST.po[i]))); skupPo[i] = idx; };
    if (typ === 'stepeni') { const u = vezmi(3, false, (i) => Math.abs(b[i].x - 0.42) - 0.8 * Math.abs(b[i].y)); u.sort((i, j) => b[j].y - b[i].y); [0, 2, 1].forEach((k, i) => c[u[k]].set(...VOLNE[i])); skupPo[2] = [u[0], u[2], u[1]]; slozit(0, [...vezmi(56, true, smer), ...vezmi(85, false, smer)], [56, 85]); slozit(1, [...volni(true), ...volni(false)], [36, 56]); }
    if (typ === 'fuze') { const u = vezmi(1, false, (i) => -b[i].x); c[u[0]].set(...ST.po[1]); skupPo[1] = u; slozit(0, [...volni(true), ...volni(false)], [2, 2]); }
    if (typ === 'premena') { slozit(1, [...vezmi(2, true, smer), ...vezmi(2, false, smer)], [2, 2]); const zbytek = [...volni(true), ...volni(false)]; zbytek.forEach((i) => c[i].copy(b[i])); skupPo[0] = zbytek; }
    return { n: a.length, je, a, b, c, r, skupPred, skupPo };
  })());
  let typ = 'stepeni', cas = 0, tik = 0; const ted = Array.from({ length: 236 }, () => new Vector3());
  // jádro se před rozdělením protáhne a uprostřed zaškrtí jako kapka
  const protahni = (x, s) => { const dx = x.x - 0.42, zuz = 1 - 0.14 * s - 0.5 * s * Math.exp(-((dx / 0.55) ** 2)); return x.set(0.42 + dx * (1 + 0.55 * s), x.y * zuz, x.z * zuz); };
  function rozmistiReakci() {
    const { n, je, a, b, c, r, skupPo } = plan(typ), [T1, T2, T3] = CASY[typ], k1 = Math.min(1, cas / T1), po = cas - T2, k3 = plynule(po / (T3 - T2)), leti = new Set(typ === 'premena' ? skupPo[1] : []); nukleony.count = n;
    const s = typ === 'stepeni' && cas > T1 ? plynule((cas - T1) / (T2 - T1)) : 0, chveni = cas > T1 && po < 0 ? 0.035 * Math.min(1, (cas - T1) * 4) : 0;
    for (let i = 0; i < n; i++) {
      v.copy(a[i]).lerp(b[i], k1); if (s) protahni(v, s); if (leti.has(i)) v.x += 0.55 * plynule((cas - T1) / (T2 - T1)); if (po > 0) v.lerp(c[i], k3);
      if (chveni) v.add(meritko.set(Math.sin(tik * 41 + i * 2.1), Math.sin(tik * 37 + i * 1.3), Math.sin(tik * 43 + i * 0.7)).multiplyScalar(chveni * (typ === 'fuze' ? 1.5 : 1)));
      ted[i].copy(v); nukleony.setMatrixAt(i, mat4.compose(v, q0, meritko.setScalar(r))); nukleony.setColorAt(i, je[i] ? cerv : seda);
    }
    nukleony.instanceMatrix.needsUpdate = true; nukleony.instanceColor.needsUpdate = true;
    const z = po / 0.7; blesk.visible = typ !== 'premena' && z > 0 && z < 1; if (blesk.visible) { blesk.position.set(typ === 'stepeni' ? 0.42 : 0, 0, 0); blesk.scale.setScalar(0.6 + 2.6 * z); blesk.material.opacity = 0.55 * (1 - z); }
  }
  // na který kus míří popisek: těžiště skupiny, puntík na jejím horním okraji
  const kus = (kdy, i) => () => { const { skupPred, skupPo, r } = plan(typ), g = (kdy === 'pred' ? skupPred : skupPo)[i]; if (!g) return v.set(0, 0, 0); if (typ === 'stepeni' && kdy === 'po' && i === 2) return v.copy(ted[g[0]]).add(reakce.position); let nej = g[0]; for (const j of g) if (ted[j].y + 0.25 * ted[j].z > ted[nej].y + 0.25 * ted[nej].z) nej = j; return v.copy(ted[nej]).add(reakce.position).add(meritko.set(0, r * 0.8, 0)); };

  // ---------- 2 řetězová reakce: 150 jader, tyče a neutrony ----------
  const NEUTRONU = Math.max(...Object.values(STROMY).map((q) => q.neutrony.length)), jadra = mnoho(retez, JADRA.length), ulomky = mnoho(retez, JADRA.length * 2), neutrony = mnoho(retez, NEUTRONU), blesky = new InstancedMesh(koule, new MeshBasicMaterial({ color: 0xffc83d, transparent: true, opacity: 0.6, toneMapped: false, depthWrite: false }), JADRA.length); blesky.frustumCulled = false; retez.add(blesky);
  const uran = barva(barvy.jadro), ulomek = barva(0x8fa3b8), tmava = barva(0x2c3a4b), tyce = skupina(retez), valec = new CylinderGeometry(0.1, 0.1, 5.4, 20), latkaTyce = latka(0x4b5a6b, { roughness: 0.4, metalness: 0.5 }); for (const [x, z] of TYCE) { const m = new Mesh(valec, latkaTyce); m.position.set(x, 0.2, z); m.castShadow = false; tyce.add(m); }
  let rezim = 'volna', generace = 0; const NIC = 1e-4;
  function rozmistiRetez() {
    const { kdy, neutrony: N } = STROMY[rezim]; tyce.visible = rezim === 'rizena';
    JADRA.forEach((z, i) => { const st = generace - kdy[i], cele = st < 0, od = cele ? 0 : 0.17 + 0.16 * plynule(st / 0.8), u = i * 2.4; v.set(...z); jadra.setMatrixAt(i, mat4.compose(v, q0, meritko.setScalar(cele ? 0.2 : NIC))); jadra.setColorAt(i, uran); const zar = st >= 0 && st < 0.55; blesky.setMatrixAt(i, mat4.compose(v, q0, meritko.setScalar(zar ? 0.22 + 0.55 * st : NIC)));
      [1, -1].forEach((zn, k) => { w.set(Math.cos(u), 0.5 * Math.sin(u * 1.3), Math.sin(u)).normalize().multiplyScalar(zn * od).add(v); ulomky.setMatrixAt(2 * i + k, mat4.compose(w, q0, meritko.setScalar(cele ? NIC : k ? 0.125 : 0.145))); ulomky.setColorAt(2 * i + k, ulomek); }); });
    for (let i = 0; i < NEUTRONU; i++) { const n = N[i], k = n ? (generace - n.od) / (n.do - n.od) : -1, vidi = k > 0 && k < 1; if (vidi) v.set(...n.z).lerp(w.set(...n.kam), k); neutrony.setMatrixAt(i, mat4.compose(v, q0, meritko.setScalar(vidi ? 0.085 : NIC))); neutrony.setColorAt(i, tmava); }
    for (const m of [jadra, ulomky, neutrony]) { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; } blesky.instanceMatrix.needsUpdate = true;
  }

  // ---------- stav ----------
  let stav = { typ: 'stepeni', hraje: false, rezim: 'volna', generace: 0 };
  const SMER = { reakce: new Vector3(0, 0.18, 1).normalize(), retez: new Vector3(0.42, 0.3, 1).normalize() }, CIL = { reakce: [0, STRED, 0], retez: [0, STRED, 0] }, MIRY = { reakce: [2.6, 4.35, 1.2], retez: [2.9, 3.4, 2.6] };
  const vychozi = () => { const tan = Math.tan((kamera.fov * Math.PI) / 360), [vys, sir, pred] = MIRY[pohled]; zaklad.pohled(SMER[pohled], new Vector3(...CIL[pohled]), Math.max(vys / tan, sir / (tan * kamera.aspect)) + pred); };
  const najdi = (kriterium) => { const { kdy } = STROMY[rezim]; let nej = -1, y = -9; JADRA.forEach((z, i) => { const vys = z[1] + 0.4 * z[2] - 0.3 * z[0]; if (kriterium(kdy[i]) && vys > y) { y = vys; nej = i; } }); return nej < 0 ? [0, 0, 0] : JADRA[nej]; };
  const kotvy = { ...Object.fromEntries([0, 1, 2].flatMap((i) => [[`pred${i}`, kus('pred', i)], [`po${i}`, kus('po', i)]])), mezi: () => { let nej = 0; for (let i = 0; i < plan(typ).n; i++) if (ted[i].y - 0.3 * ted[i].x > ted[nej].y - 0.3 * ted[nej].x) nej = i; return v.copy(ted[nej]).add(reakce.position).add(meritko.set(0, 0.15, 0)); },
    uran: () => v.set(...najdi((k) => k === Infinity)).add(retez.position).add(meritko.set(0, 0.18, 0)), ulomky: () => v.set(...JADRA[STROMY[rezim].kdy.indexOf(1)]).add(retez.position), tyc: () => v.set(2, 2.9, -0.5).add(retez.position) };
  rozmistiReakci(); rozmistiRetez();
  return {
    ovladani, vychozi, velikost(a, b) { zaklad.velikost(a, b); vychozi(); },
    pohled(novy) { pohled = novy; for (const [k, g] of Object.entries(pohledy)) g.visible = k === novy; vychozi(); },
    ukaz(novy) { stav = { ...stav, ...novy }; if (stav.typ !== typ) { typ = stav.typ; cas = 0; } if (!stav.hraje) cas = 0; rezim = stav.rezim; generace = Math.min(KONEC, stav.generace); },
    znovu() { cas = 0; },
    // posune děj o dt sekund a řekne, jestli se má kreslit dál
    krok(dt, klid) {
      tik += dt; if (pohled === 'retez') { rozmistiRetez(); return false; }
      const konec = CASY[typ][2]; if (stav.hraje) cas = klid ? konec : Math.min(konec, cas + dt); rozmistiReakci(); return stav.hraje && cas < konec;
    },
    faze: () => { const [T1, T2] = CASY[typ]; return cas < T1 * 0.85 || (typ === 'premena' && cas < T2) ? 'pred' : cas > T2 + 0.8 ? 'po' : 'mezi'; },
    bod: (n) => zaklad.naPlatne(kotvy[n]()), natoceni: () => zaklad.natoceni(SMER[pohled]), prekresli() { S.cedule.forEach((c) => c()); }, kresli: () => zaklad.kresli(),
    // pro kontrolu: co je vidět a kde to je
    kontrola: () => {
      const cti = (m, i) => { m.getMatrixAt(i, mat4); mat4.decompose(v, q0.clone(), meritko); return [v.x, v.y, v.z, meritko.x]; }, vidi = (m) => Array.from({ length: m.count }, (_, i) => [i, ...cti(m, i)]).filter((q) => q[4] > 0.01), je = (i) => { nukleony.getColorAt(i, pomoc); return Math.abs(pomoc.r - cerv.r) < 1e-3; }, p = plan(typ);
      return { pohled, typ, cas, blesk: blesk.visible, nukleony: pohled === 'reakce' ? Array.from({ length: nukleony.count }, (_, i) => ({ m: cti(nukleony, i), proton: je(i), po: p.skupPo.findIndex((g) => g.includes(i)), pred: p.skupPred.findIndex((g) => g.includes(i)) })) : [], r: p.r,
        rezim, generace, tyce: tyce.visible, celych: pohled === 'retez' ? vidi(jadra).length : 0, ulomku: pohled === 'retez' ? vidi(ulomky).length : 0, neutronu: pohled === 'retez' ? vidi(neutrony).map((q) => q.slice(1, 4)) : [], blesku: pohled === 'retez' ? vidi(blesky).length : 0 };
    },
  };
}
