// Kontrola hodiny Opakování elektřiny. Spuštění všeho: npm test, jen téhle hodiny: node tests/opakovani-elektriny.cjs
const fs = require('fs'), path = require('path');
const { KOREN, over, otevri, zmer, chyby, projdi, sestaveno, spust } = require('./pomocnik.cjs');
const { ODPOVEDI, X, PRAVE } = require('./odpovedi.cjs')('opakovani-elektriny');
const blizko = (a, b, o = 1e-6) => Math.abs(a - b) <= o, nacti = (n) => import(path.join(KOREN, `opakovani-elektriny/kod/${n}.js`));
const cisty = (t) => t.replace(/<[^>]+>/g, '').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ').trim(), cislo = (t) => +t.replace(/\s/g, '').replace(',', '.').replace('−', '-');
const E = 1.54, RI = 0.15, RZ = 5, RA = 0.03, RV = 1e7; // baterie, žárovka a přístroje: hodnoty zapsané v zdroje.md
const ODPOR = { '': 0, A: RA, V: RV };
// Proud a napětí nezávisle na kódu: hledá se napětí na žárovce, při kterém do uzlu přiteče stejně proudu, kolik z něj odteče.
function kirchhoff({ rada = '', vedle = '', sepnuto = true, vada = '' }) {
  if (!sepnuto || vada === 'vodic' || vada === 'baterie') return { i: 0, u: 0 };
  let a = 0, b = E; for (let n = 0; n < 200; n++) { const u = (a + b) / 2, pritece = (E - u) / (RI + ODPOR[rada]), odtece = u / RZ + (vedle ? u / ODPOR[vedle] : 0); if (pritece > odtece) a = u; else b = u; }
  const u = (a + b) / 2, z = vada === 'obraceni' ? -1 : 1; return { i: z * (u / RZ + (vedle ? u / ODPOR[vedle] : 0)), u: z * u };
}
const MEZ = 8; // ohyb drátu mezi dvěma blízkými body ve stupních, hladký drát má do 4
const SPRAVNE = { spinac: 'nesvítí', vodic: 'nesvítí', baterie: 'nesvítí', obraceni: 'svítí' };

// ---------- čtení schématu: co je s čím spojené a kudy ukazují šipky ----------
function ctiSchema(svg) {
  const cary = [...svg.replace(/<g class="z-spinac"[\s\S]*?<\/g>/, '').matchAll(/<path d="([^"]+)" fill="none"[^>]*stroke-linecap/g)].map((m) => m[1]).flatMap((d) => d.split('M').filter(Boolean)).map((c) => { let [x, y] = c.match(/^(-?[\d.]+) (-?[\d.]+)/).slice(1).map(Number); const b = [[x, y]]; for (const [, o, v, w] of c.matchAll(/([HVL])(-?[\d.]+)(?: (-?[\d.]+))?/g)) { if (o === 'H') x = +v; else if (o === 'V') y = +v; else { x = +v; y = +w; } b.push([x, y]); } return b; });
  const od = ([x, y], [[a, b], [c, d]]) => { const t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2 || 1))); return Math.hypot(x - a - t * (c - a), y - b - t * (d - b)); };
  const naCare = (b, c) => c.slice(1).some((z, j) => od(b, [c[j], z]) <= 3), sit = cary.map((_, i) => i), koren = (i) => (sit[i] === i ? i : koren(sit[i]));
  cary.forEach((c, i) => cary.forEach((q, j) => { if (i < j && ([c[0], c.at(-1)].some((b) => naCare(b, q)) || [q[0], q.at(-1)].some((b) => naCare(b, c)))) sit[koren(i)] = koren(j); }));
  const vodic = (x, y) => { const i = cary.findIndex((c) => naCare([x, y], c)); return i < 0 ? `volný ${x} ${y}` : koren(i); };
  const kruhy = (trida) => [...svg.matchAll(new RegExp(`<g class="${trida}"[^>]*>(?:<circle[^>]*cx="(-?[\\d.]+)" cy="(-?[\\d.]+)"[^>]*fill="([^"]+)")`, 'g'))].map((m) => ({ x: +m[1], y: +m[2], fill: m[3] }));
  const bat = svg.match(/<g class="z-baterie"[^>]*><path d="M(-?[\d.]+) (-?[\d.]+)V(-?[\d.]+)" [^>]*stroke-width="6"\/><path d="M(-?[\d.]+) (-?[\d.]+)V(-?[\d.]+)" [^>]*stroke-width="14"/), znak = (z) => +svg.match(new RegExp(`<text x="(-?[\\d.]+)"[^>]*vznak">\\${z}<`))?.[1], stred = bat && (+bat[2] + +bat[3]) / 2;
  const z = kruhy('z-zarovka')[0], pr = [...svg.matchAll(/<g class="z-pristroj" data-co="(\w)"><circle cx="(\d+)" cy="(\d+)"/g)].map((m) => ({ co: m[1], x: +m[2], y: +m[3], pismeno: svg.slice(m.index).match(/>([AV])</)[1] })), paka = svg.match(/<g class="z-spinac"[^>]*><path d="M(\d+) (\d+)(?:H(\d+)|L(\d+) (\d+))/);
  const rada = pr.find((q) => q.y > 300), vedle = pr.find((q) => q.y < 300), spinac = svg.match(/<g class="z-spinac"[^>]*>[\s\S]*?<circle cx="(\d+)" cy="(\d+)"[^>]*\/><circle cx="(\d+)"/);
  return { bat: bat && { plus: vodic(+bat[1], stred), min: vodic(+bat[4], stred), plusX: +bat[1], minX: +bat[4], znaky: znak('+') < +bat[1] === (+bat[1] < +bat[4]) && znak('−') > +bat[4] === (+bat[1] < +bat[4]), delsi: Math.abs(bat[3] - bat[2]) > Math.abs(bat[6] - bat[5]) },
    zarovka: z && { dole: vodic(z.x, z.y + 38), nahore: vodic(z.x, z.y - 38), sviti: +(z.fill.match(/\/ ([\d.]+)/)?.[1] ?? 0) }, spinac: spinac && { vlevo: vodic(+spinac[1], +spinac[2]), vpravo: vodic(+spinac[3], +spinac[2]), sepnuto: !!paka[3], paka: paka[3] ? 0 : +paka[2] - +paka[5] },
    rada: rada && { co: rada.co, ok: rada.co === rada.pismeno, vlevo: vodic(rada.x - 38, rada.y), vpravo: vodic(rada.x + 38, rada.y) }, vedle: vedle && { co: vedle.co, ok: vedle.co === vedle.pismeno, dole: vodic(vedle.x, vedle.y + 38), nahore: vodic(vedle.x, vedle.y - 38) },
    sipky: [...svg.matchAll(/class="z-sipka" data-uhel="[^"]*"[^>]*translate\((-?[\d.]+) (-?[\d.]+)\) rotate\((-?[\d.]+)\)/g)].map((m) => ({ x: +m[1], y: +m[2], naDratu: typeof vodic(+m[1], +m[2]) === 'number', sx: Math.round(Math.cos((m[3] * Math.PI) / 180)), sy: Math.round(Math.sin((m[3] * Math.PI) / 180)) })), texty: [...svg.matchAll(/<text[^>]*>([^<]+)</g)].map((m) => cisty(m[1])) };
}
// zapojení má být stejné jako popis p a šipky mají jít od + k −
function overSchema(svg, p, kde) {
  const k = ctiSchema(svg), v = kirchhoff(p), obraceni = p.vada === 'obraceni', tece = Math.abs(v.i) > 0.01, sVadou = p.vada === 'vodic';
  over(p.vada === 'baterie' ? !k.bat : k.bat.delsi && k.bat.znaky && k.bat.plusX < k.bat.minX === !obraceni, `${kde}: baterie`); over(k.spinac.sepnuto === (p.sepnuto !== false) && (k.spinac.sepnuto || k.spinac.paka > 20), `${kde}: spínač`);
  const levy = p.vada === 'baterie' ? null : obraceni ? k.bat.min : k.bat.plus, pravy = p.vada === 'baterie' ? null : obraceni ? k.bat.plus : k.bat.min;
  over((levy === null || pravy === k.spinac.vlevo && levy === (k.rada ? k.rada.vlevo : sVadou ? levy : k.zarovka.dole)) && (!k.rada || k.rada.vpravo === k.zarovka.dole) && (!sVadou || levy !== k.zarovka.dole) && k.zarovka.nahore === k.spinac.vpravo && k.zarovka.nahore !== k.zarovka.dole && k.spinac.vlevo !== k.spinac.vpravo, `${kde}: vodiče nevedou, kam mají`);
  over((k.rada?.co || '') === (p.rada || '') && (k.rada?.ok ?? true) && (k.vedle?.co || '') === (p.vedle || '') && (k.vedle?.ok ?? true) && (!k.vedle || k.vedle.dole === k.zarovka.dole && k.vedle.nahore === k.zarovka.nahore), `${kde}: přístroje`);
  over(blizko(k.zarovka.sviti, Math.min(1, v.u ** 2 / RZ / 0.45), 0.02), `${kde}: svit ${k.zarovka.sviti}`); const s = Math.sign(v.i), hlavni = k.sipky.filter((q) => q.x <= 470);
  over(tece && !p.bezSipek ? hlavni.length >= 3 && k.sipky.every((q) => q.naDratu) && hlavni.every((q) => (q.x === 70 ? q.sy === s : q.y > 300 ? q.sx === s : q.sy === -s)) : !k.sipky.length, `${kde}: šipky ${JSON.stringify(k.sipky)}`);
  const bok = k.sipky.filter((q) => q.x > 470); over(p.vedle === 'A' && Math.abs(v.u / RA) > 0.01 ? bok.length === 2 && bok.every((q) => q.sx === (q.y > 240 ? s : -s)) : !bok.length, `${kde}: šipky u přístroje vedle`); return k;
}

// ---------- výpočty ----------
async function vypocty() {
  await sestaveno(); const m = await nacti('vypocet'), s = await nacti('schema'), z = await nacti('vzorce'), p = await nacti('priklady'), l = await nacti('list');
  over(m.BATERIE.napeti === E && m.BATERIE.odpor === RI && m.ZAROVKA === RZ && m.AMPERMETR === RA && m.VOLTMETR === RV, 'hodnoty součástek se liší od zdroje.md');
  for (const rada of ['', 'A', 'V']) for (const vedle of ['', 'A', 'V']) for (const vada of ['', 'vodic', 'baterie', 'obraceni']) for (const sepnuto of [true, false]) {
    const q = { rada, vedle, vada, sepnuto }, a = m.obvod(q), b = kirchhoff(q), kde = JSON.stringify(q); over(blizko(a.i, b.i, 1e-5) && blizko(a.u, b.u, 1e-5) && blizko(a.zarovkou + a.vedlejsi, a.i, 1e-6), `obvod ${kde}: ${a.i} A, má být ${b.i}`);
    over((rada ? blizko(a.udaje.rada, rada === 'A' ? b.i : b.i * RV, 1e-4) : a.udaje.rada === null) && (vedle ? blizko(a.udaje.vedle, vedle === 'V' ? b.u : b.u / RA, 1e-3) : a.udaje.vedle === null), `údaje přístrojů ${kde}`);
    if (!(rada && vada === 'vodic')) overSchema(s.obvod2d({ ...q, ...a, udaje: {} }), q, `schéma ${kde}`);
  }
  const o = (q) => m.obvod(q), spr = o({ rada: 'A', vedle: 'V' }); over(m.displej('A', spr.udaje.rada) === '0,30' && m.displej('V', spr.udaje.vedle) === '1,5' && spr.jas > 0.9, 'správné měření má ukázat 0,30 A a 1,5 V'); const zk = o({ vedle: 'A' }); over(zk.i / o({}).i > 25 && zk.i / o({}).i < 35 && zk.jas < 0.03 && zk.i < 10, `zkrat: ${zk.i} A`); over(o({ rada: 'V' }).jas < 1e-6 && m.displej('V', o({ rada: 'V' }).udaje.rada) === '1,5' && m.displej('A', o({ rada: 'V', vedle: 'A' }).udaje.vedle) === '0,00', 'voltmetr v řadě');
  // ve schématu po dílech přibývá to, co je v seznamu
  for (let n = 0; n <= 4; n++) { const svg = s.obvod2d({ dily: n }), je = ['z-baterie', 'z-zarovka', 'z-spinac', 'vodice'].map((t) => svg.includes(`class="${t}"`)); over(je.every((x, j) => x === n > j), `schéma po dílech ${n}: ${je}`); }
  // kladné ionty ve vodiči se nepřekrývají a jsou celé uvnitř
  for (let r = 2; r <= 24; r++) { const b = [...s.vodic2d({ r }).matchAll(/class="iont"><circle cx="([\d.]+)" cy="([\d.]+)" r="(\d+)"/g)].map((x) => x.slice(1).map(Number)); over(b.length === r && b.every(([x, y, q], i) => x - q > 30 && x + q < 970 && y - q > 20 && y + q < 240 && b.slice(i + 1).every(([c, d]) => Math.hypot(c - x, d - y) > 2 * q + 2)), `ionty se překrývají, odpor ${r}`); }
  // vzorce platí pro jednu známou žárovku: 12 V, 3 A, 4 Ω, 36 W, za minutu 2 160 J
  const H = { U: 12, I: 3, R: 4, P: 36, t: 60, W: 2160 }; over(z.TROJUHELNIKY.map((t) => t.join('')).join() === 'URI,PUI,WPt', 'trojúhelníky');
  for (const T of z.TROJUHELNIKY) for (let j = 0; j < 3; j++) { const t = cisty(z.vzorec(T, j)), [, co, a, op, b] = t.match(/^(\w) = (\w) ([·:]) (\w)$/) || []; over(co === T[j] && blizko(op === '·' ? H[a] * H[b] : H[a] / H[b], H[co]), `vzorec ${t}`); const k = ctiSchema(z.trojuhelnik(T, j)).texty; over(k.length === 3 && k[j] === '?' && T.every((x, n) => n === j || k[n] === x), `trojúhelník ${k}`); }
  // konvice a žárovka
  const { konvice: kv, zarovka: zv } = m.SPOTREBICE; over(kv.p * m.STEJNE.konvice === 360000 && zv.p * m.STEJNE.zarovka === 360000 && m.STEJNE.konvice === 180 && m.STEJNE.zarovka === 12.5 * 3600 && kv.p / zv.p === 250, 'konvice a žárovka'); const html = cisty(fs.readFileSync(path.join(KOREN, 'opakovani-elektriny/index.html'), 'utf8')); for (const t of ['250krát víc práce, má 250krát větší příkon', '12,5 hodiny', '1 kWh = 3 600 kJ', '2 000 W', '8 W', '1,5 V', '12 V', '230 V']) over(html.includes(t), `v textu chybí „${t}“`);
  // náhodné i pevné příklady: výsledek se počítá znovu ze zadání
  const druhy = new Set(), c = (t, j) => { const r = t.match(new RegExp(`([\\d ,]+) ${j}(?![\\p{L}])`, 'u')); return r ? cislo(r[1]) : NaN; }, fmt = (x) => x.toLocaleString('cs-CZ', { maximumFractionDigits: 3 }).replace(/\u00a0/g, ' '); let minule = p.LIST[0];
  for (const q of [...p.LIST, ...Array.from({ length: 400 }, () => (minule = p.nahodny(minule)))]) {
    const t = cisty(q.text), r = p.reseni(q), k = r.kroky.map((x) => cisty(x.replace(/<\/span><span class="radek/g, '</span> | <span class="radek'))), U = c(t, 'V'), I = t.includes('mA') ? c(t, 'mA') / 1000 : c(t, 'A'), R = c(t, 'Ω'), P = c(t, 'W'), min = +(t.match(/(\d+) minut/)?.[1] ?? NaN), cas = min * 60 || c(t, 's'); druhy.add(q.typ);
    if (q.typ !== 'Pt') over(U <= 48 && !/[Rr]ezistor|zásuv/.test(t), `ve schématu je baterie a žárovka, zadání: ${t}`);
    if (q.typ === 'PR') over(k[2] === `P = ${fmt(U)} V · ${fmt(I)} A = ${fmt(U * I)} W | R = ${fmt(U)} V : ${fmt(I)} A = ${fmt(U / I)} Ω` && Number.isInteger(+(U / I).toFixed(6)), `příklad PR: ${t} → ${k[2]}`);
    if (q.typ === 'W') over(k[0].includes(`= ${fmt(I)} A`) && k[1] === 'W = U · I · t' && k[2].endsWith(`W = ${fmt(+(U * I * cas).toFixed(6))} J`), `příklad W: ${t} → ${k[2]}`);
    if (q.typ === 'I') over(k[1] === 'I = U : R' && k[2].endsWith(`I = ${fmt(+(U / R).toFixed(6))} A`), `příklad I: ${t} → ${k[2]}`);
    if (q.typ === 'Pt') over(k[0].includes(`t = ${min} min = ${fmt(cas)} s`) && k[1] === 'W = P · t' && k[2].includes(`W = ${fmt(P * cas)} J`) && (P * cas < 10000 || k[2].endsWith(`= ${fmt((P * cas) / 1000)} kJ`)) && /minut[uy]?\./.test(t) && (min === 1 ? /1 minutu/ : min < 5 ? /minuty/ : /\d minut\./).test(t), `příklad Pt: ${t} → ${k[2]}`);
  }
  over(druhy.size === 4 && l.OTAZKY.length === 12, 'druhy příkladů a počet otázek');
}

// ---------- pomůcky ----------
const [OTAZKA, OBVOD, POKUS, ZNACKY, VELICINY, OHM, MERENI, SPATNE, VZORCE, PRACE, ZAPIS, LIST, PRIKLADY] = Array.from({ length: 13 }, (_, i) => i + 1);
const { jdi } = require('./pomocnik.cjs');
const text = async (p, co) => (await p.locator(co).first().innerText()).replace(/\s+/g, ' ').trim();
const dal = async (p, n) => { for (let i = 0; i < n; i++) await p.keyboard.press('ArrowRight'); await p.waitForTimeout(120); };
const volba = async (p, id, h) => { await p.click(`#${id} [data-h="${h}"]`); await p.waitForTimeout(100); };
const snimky = (p) => p.evaluate(() => new Promise((r) => { requestAnimationFrame(() => requestAnimationFrame(r)); }));
const klidne = async (p) => { await snimky(p); await p.waitForFunction(() => window.__hodina.model.stoji(), null, { timeout: 30000 }); await snimky(p); };
const model = (p) => p.evaluate(() => window.__hodina.model.kontrola());
const maStitky = async (p, cekam, kde) => { const t = (await p.locator('.stitek:visible').allTextContents()).map((q) => q.replace(/\u00a0/g, ' ')).sort().join(); over(t === [...cekam].sort().join(), `${kde}: popisky ${t}`); };
const naprazdno = (p) => p.evaluate(() => new Promise((r) => { let n = 0; const f = window.requestAnimationFrame; window.requestAnimationFrame = (x) => { n++; return f(x); }; setTimeout(() => { window.requestAnimationFrame = f; r(n); }, 500); }));
const posun = async (p, id, x) => { await p.locator(`#${id}`).fill(String(x)); await p.evaluate(() => document.activeElement.blur()); await p.waitForTimeout(80); };
const kresba = (p, co) => p.locator(co).evaluate((e) => e.outerHTML);

// Model: dráty musí navazovat na svorky, proud jít od + přes žárovku k − a přístroje ukazovat, co vyšlo.
function overModel(k, q, kde) {
  const v = kirchhoff(q), S = k.svorky, jmeno = (b) => Object.entries(S).find(([, s]) => Math.hypot(...s.map((x, i) => x - b[i])) < 0.06)?.[0] || 'volný', obr = q.vada === 'obraceni';
  const spoje = k.draty.map((d) => `${jmeno(d.od)}>${jmeno(d.do)}`).sort().join(), cekam = [...(q.rada ? ['plus>r0', 'r1>BP'] : q.vada === 'vodic' ? ['plus>volný', 'volný>BP'] : ['plus>BP']), 'BL>S2', 'S1>minus', ...(q.vedle ? ['BP>v1', 'v0>BL'] : [])].sort().join(); over(spoje === cekam, `${kde}: dráty ${spoje}`);
  over(blizko(k.paka, q.sepnuto === false ? 0.7 : 0, 0.01) && k.otocena === obr && blizko(k.vysunuti, q.vada === 'baterie' ? 1 : 0), `${kde}: spínač nebo baterie`); over(blizko(k.jas, Math.min(1, v.u ** 2 / RZ / 0.45), 1e-4), `${kde}: žárovka svítí na ${k.jas}`);
  over(k.draty.every((d) => d.zlom < MEZ), `${kde}: zlom na drátu ${k.draty.map((d) => `${d.jmeno} ${d.zlom.toFixed(1)}°`)}`);
  for (const d of k.draty) { const vlastni = d.jmeno.startsWith('vedle') ? (q.vedle === 'A' ? v.u / RA : 0) : v.i, tece = Math.abs(vlastni) > 0.01; over(tece ? d.sipky.length > 0 || ['horni', 'zpet'].includes(d.jmeno) : !d.sipky.length, `${kde}: šipky na drátu ${d.jmeno}: ${d.sipky.length}`); if (d.sipky.length < 2) continue; const a = d.sipky.map((x) => x.bod), po = a.slice(1).reduce((s, b, i) => s + b.reduce((c, x, j) => c + (x - a[i][j]) * (d.sipky[i].smer[j] + d.sipky[i + 1].smer[j]), 0), 0); over(Math.abs(po) > 0.5 && d.sipky.every((x) => Math.hypot(...x.smer) > 0.99), `${kde}: šipky na ${d.jmeno}`); }
  const hl = k.draty.find((d) => jmeno(d.od) === 'plus').sipky.filter((x) => x.bod[0] < -4.2 && x.bod[2] > -1 && x.bod[2] < 1.2); over(Math.abs(v.i) > 0.01 ? hl.length > 0 && hl.every((x) => Math.sign(x.smer[2]) === Math.sign(v.i)) : !hl.length, `${kde}: z kladného pólu má proud odtékat`); // na levém okraji vede drát od baterie dopředu
  const u2 = k.draty.find((d) => d.jmeno === 'horni'); for (const x of u2.sipky) over(Math.sign(-x.smer[0] || x.smer[2]) === Math.sign(v.i) || Math.abs(x.smer[0]) < 0.3, `${kde}: šipka mezi žárovkou a spínačem`);
  for (const [misto, co] of [['rada', q.rada || ''], ['vedle', q.vedle || '']]) { const m = k.pristroje[misto]; over(m.length === (co ? 1 : 0) && (!co || m[0].co === co), `${kde}: přístroj ${misto}`); if (!co) continue; const x = misto === 'rada' ? (co === 'A' ? v.i : v.i * RV) : co === 'V' ? v.u : v.u / RA; over(blizko(cislo(m[0].text), x, co === 'V' ? 0.051 : 0.0051) && (co === 'V' ? /^\d,\d$/ : /^\d,\d\d$/).test(m[0].text), `${kde}: ${co} ${misto} ukazuje ${m[0].text}, má ${x}`); over(m[0].prepinac === (co === 'A' ? 1 : -1) && Math.abs(m[0].uhel) > 1.6, `${kde}: přepínač ${co}`); over((misto === 'rada' ? S.r0[0] < S.r1[0] : S.v1[0] > S.v0[0]) && m[0].plus === (misto === 'rada' ? -1 : 1), `${kde}: červená zdířka má být u +`); }
}

const chovani = {
  async obvod() {
    const { p, konec } = await otevri(1280, 720); for (const [n, t] of [[1, '1,5 V'], [2, '12 V'], [3, '230 V']]) { over(!(await p.locator(`#otazka [data-krok="${n}"]`).isVisible()), 'odpověď prozrazená předem'); await dal(p, 1); over(await text(p, `#otazka [data-krok="${n}"]`) === t && await p.locator(`#otazka [data-krok="${n}"]`).isVisible(), `úvod ${t}`); }
    await jdi(p, OBVOD); await klidne(p); let k = await model(p); over(!k.videt.baterie && k.videt.zarovka && !k.videt.spinac && !k.draty.length && k.jas === 0, 'na začátku je jen žárovka'); await maStitky(p, [], 'začátek'); const jm = ['zdroj napětí', 'spotřebič', 'spínač', 'vodič'];
    for (let n = 1; n <= 4; n++) { over(await p.isDisabled('#sepni'), 'sepnout jde až hotový obvod'); await dal(p, 1); await klidne(p); k = await model(p); over(k.videt.baterie && k.videt.spinac === n > 2 && (k.draty.length > 0) === n > 3, `obvod, krok ${n}`); await maStitky(p, jm.slice(0, n), `obvod, krok ${n}`); }
    overModel(k, { sepnuto: false }, 'rozepnutý obvod'); over(await naprazdno(p) === 0, 'kreslicí smyčka běží naprázdno'); await p.click('#sepni'); await klidne(p); overModel(await model(p), {}, 'sepnutý obvod'); over(await text(p, '#sepni') === 'Rozepnout spínač' && await naprazdno(p) > 3, 'šipky se mají hýbat'); await p.click('#sepni'); await klidne(p); overModel(await model(p), { sepnuto: false }, 'znovu rozepnutý');
    await dal(p, 1); await klidne(p); overModel(await model(p), {}, 'Dál sepne'); over(/uzavřený a je v něm zdroj napětí/.test(await text(p, '#obvod .zapis')), 'podmínky obvodu'); await p.keyboard.press('ArrowLeft'); await klidne(p); overModel(await model(p), { sepnuto: false }, 'Zpět rozepne');
    // šipky se posouvají ve směru proudu
    await jdi(p, POKUS); await klidne(p); const a = (await model(p)).draty.find((d) => d.jmeno === 'celny').sipky; await p.waitForTimeout(250); const b = (await model(p)).draty.find((d) => d.jmeno === 'celny').sipky; const dopredu = a.filter((x) => Math.abs(x.smer[0]) > 0.95 && b.some((y) => { const d = y.bod[0] - x.bod[0]; return d * x.smer[0] > 0.01 && Math.abs(d) < 0.85; })).length; over(dopredu >= 2, `šipky se nepohybují po proudu (${dopredu})`);
    await p.mouse.move(400, 300); await p.mouse.down(); await p.mouse.move(600, 340, { steps: 4 }); await p.mouse.up(); await snimky(p); over(await p.evaluate(() => window.__hodina.model.natoceni()) > 0.3, 'model se má otáčet'); await p.click('#narovnat'); await snimky(p); over(await p.evaluate(() => window.__hodina.model.natoceni()) < 0.01, 'Narovnat'); await konec();
  },
  async pokus() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, POKUS); const st = { spinac: ['rozepnutý spínač'], vodic: ['odpojený vodič'], baterie: ['prázdný držák'], obraceni: ['otočená baterie'] }, proc = { spinac: /přerušený.*rozepnutý spínač proud neteče/, vodic: /přerušený.*celém obvodu/, baterie: /Chybí zdroj.*bez napětí proud neteče/, obraceni: /opačně.*Žárovce je směr proudu jedno/ };
    for (const co of Object.keys(st)) {
      await klidne(p); overModel(await model(p), {}, `${co} před pokusem`); over(await text(p, '#pokus-stav') === 'svítí' && await p.getAttribute(`#pokus-vyber [data-h="${co}"]`, 'aria-pressed') === 'true' && await text(p, '#dal-text') === 'Zkusit' && !(await p.locator('#pokus-proc').isVisible()), `${co}: začátek`); await maStitky(p, [], co);
      await dal(p, 1); await klidne(p); overModel(await model(p), co === 'spinac' ? { sepnuto: false } : { vada: co }, co); over(await text(p, '#pokus-stav') === SPRAVNE[co] && await text(p, '#dal-text') === 'Proč?' && !(await p.locator('#pokus-proc').isVisible()), `${co}: výsledek ${await text(p, '#pokus-stav')}`); await maStitky(p, st[co], co); if (SPRAVNE[co] === 'nesvítí') over(await naprazdno(p) === 0, `${co}: kreslicí smyčka běží naprázdno`);
      await dal(p, 1); over(await p.locator('#pokus-proc').isVisible() && proc[co].test(await text(p, '#pokus-proc')), `${co}: důvod ${await text(p, '#pokus-proc')}`); if (co !== 'obraceni') await dal(p, 1);
    }
    await p.click('#pokus-zkus'); await klidne(p); overModel(await model(p), {}, 'Vrátit zpátky'); await volba(p, 'pokus-vyber', 'baterie'); await p.click('#pokus-zkus'); await snimky(p); over(!(await p.evaluate(() => window.__hodina.model.stoji())), 'baterie se má vysunout plynule'); await klidne(p); overModel(await model(p), { vada: 'baterie' }, 'tlačítkem'); await jdi(p, OBVOD); await jdi(p, POKUS); await klidne(p); overModel(await model(p), {}, 'po návratu je obvod v pořádku'); await konec();
  },
  async mereni() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, MERENI); await klidne(p); overModel(await model(p), {}, 'bez přístrojů'); over(await text(p, '#m-a') === '–' && await text(p, '#m-v') === '–', 'bez přístrojů se nic neměří'); await dal(p, 1); await klidne(p); overModel(await model(p), { rada: 'A' }, 'ampérmetr'); await maStitky(p, ['ampérmetr'], 'ampérmetr'); over(await text(p, '#m-a') === '0,30 A' && await text(p, '#m-v') === '–', 'ampérmetr ukáže 0,30 A');
    await dal(p, 1); await klidne(p); overModel(await model(p), { rada: 'A', vedle: 'V' }, 'oba přístroje'); await maStitky(p, ['ampérmetr', 'voltmetr'], 'oba'); over(await text(p, '#m-v') === '1,5 V', 'voltmetr ukáže 1,5 V'); await dal(p, 1); over(/1,5 V : 5 Ω = 0,3 A/.test(await text(p, '#mereni .bok')), 'Ohmův zákon u měření');
    await jdi(p, SPATNE); const ma = { radaV: [{ rada: 'V' }, '–', '1,5 V', /skoro neteče.*obrovský odpor/, ['voltmetr']], vedleA: [{ vedle: 'A' }, '8,51 A', '–', /zkrat.*asi 30krát větší/, ['ampérmetr']], oba: [{ rada: 'V', vedle: 'A' }, '0,00 A', '1,5 V', /skoro neteče.*ampérmetr ukáže nulu/, ['ampérmetr', 'voltmetr']] };
    for (const [co, [q, a, v, proc, st]] of Object.entries(ma)) { await klidne(p); overModel(await model(p), { ...q, sepnuto: false }, `${co} vypnuto`); over(await text(p, '#dal-text') === 'Zapnout' && await text(p, '#spatne-stav') === 'nesvítí', `${co}: začátek`); await maStitky(p, st, co); await dal(p, 1); await klidne(p); overModel(await model(p), q, co); over(await text(p, '#sp-a') === a && await text(p, '#sp-v') === v && await text(p, '#spatne-stav') === 'nesvítí', `${co}: ${await text(p, '#sp-a')}, ${await text(p, '#sp-v')}`); await dal(p, 1); over(proc.test(await text(p, '#spatne-proc')) && await p.locator('#spatne-proc').isVisible(), `${co}: důvod`); if (co !== 'oba') await dal(p, 1); }
    await p.click('#spatne-zkus'); await klidne(p); overModel(await model(p), { rada: 'V', vedle: 'A', sepnuto: false }, 'vypnuto tlačítkem'); await konec();
  },
  async schema() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, ZNACKY); const obr = () => kresba(p, '#obr-znacky svg'), poradi = ['z-baterie', 'z-zarovka', 'z-spinac', 'vodice']; let sirka = await p.locator('#obr-znacky svg').getAttribute('viewBox');
    for (let n = 1; n <= 6; n++) { await dal(p, 1); const svg = await obr(); over(poradi.every((t, j) => svg.includes(`class="${t}"`) === n > j) && await p.locator('#znacky .seznam li:visible').count() === n && await p.locator('#obr-znacky svg').getAttribute('viewBox') === sirka, `schéma, krok ${n}`); if (n > 3) overSchema(svg.replace(/><\/(path|circle|rect)>/g, '/>'), { rada: n > 4 ? 'A' : '', vedle: n > 5 ? 'V' : '' }, `schéma, krok ${n}`); }
    await jdi(p, VELICINY); await dal(p, 3); const t = await text(p, '#veliciny .sloupce'); for (const s of [/Napětí.*U volt \(V\)/, /Proud.*I ampér \(A\).*průřezem vodiče za jednu sekundu/, /Odpor.*R ohm \(Ω\)/]) over(s.test(t), `veličiny: ${s}`); await jdi(p, ZAPIS); overSchema((await kresba(p, '#obr-zapis svg')).replace(/><\/(path|circle|rect)>/g, '/>'), { rada: 'A', vedle: 'V' }, 'zápis'); await dal(p, 4); const z = await text(p, '#zapis .zapis'); for (const s of ['I = U : R', 'P = U · I', 'W = P · t = U · I · t', 'voltmetr zapojený vedle', 'ampérmetr zapojený v řadě']) over(z.includes(s), `v zápisu chybí ${s}`); await konec();
  },
  async ohm() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, OHM); const stav = async () => { const v = (await text(p, '#ohm-vypocet')).match(/^I = ([\d,]+) V : (\d+) Ω ([=≐]) ([\d,]+) A$/); over(!!v, `výpočet ${await text(p, '#ohm-vypocet')}`); const [u, r, i] = [v[1], v[2], v[4]].map(cislo); over(blizko(i, u / r, 0.0051) && (v[3] === '=') === blizko(i, u / r, 1e-9), `Ohmův zákon: ${v[0]}`); const pruh = await p.locator('#ohm-pruh').evaluate((e) => e.offsetWidth / e.parentElement.offsetWidth); over(blizko(pruh, u / r / 6, 0.01), `pruh proudu ${pruh}`); over(await p.locator('#obr-ohm .iont').count() === r, 'počet iontů má jít s odporem'); return i; };
    const cekam = [[1, 0], [1 / 3, 1], [2, 2], [2, 3]]; for (const [i, n] of cekam) { if (n) await dal(p, 1); over(blizko(await stav(), i, 0.01), `krok ${n}`); } over(/Třikrát větší odpor, třikrát menší proud/.test(await text(p, '#ohm .trojtext')) && /Dvakrát větší napětí, dvakrát větší proud/.test(await text(p, '#ohm .trojtext')), 'věty k Ohmovu zákonu'); // elektrony jdou k plusu, šipka proudu od plusu
    const poloha = () => p.evaluate(() => { const s = document.querySelector('#obr-ohm svg'), x = [...s.querySelectorAll('.elektron')].map((e) => +e.getAttribute('transform').match(/\((-?[\d.]+)/)[1]), t = [...s.querySelectorAll('.pol')].map((e) => [e.textContent, +e.getAttribute('x')]), h = s.querySelector('.smer path:last-of-type')?.getAttribute('d').match(/M(\d+) [^L]+L(\d+)/); return { x, faze: window.__hodina.stav.ohm.faze, plus: t.find((q) => q[0] === '+')[1], minus: t.find((q) => q[0] === '−')[1], sipka: h ? Math.sign(h[2] - h[1]) : 0 }; });
    const rychlost = async () => { const a = await poloha(); await p.waitForTimeout(300); const b = await poloha(), d = a.x.map((x, i) => b.x[i] - x).filter((q) => Math.abs(q) < 300); return { a, posun: d.reduce((x, y) => x + y, 0) / d.length, stejne: d.every((q) => q === 0 || Math.sign(q) === Math.sign(d[0])) }; }; const v = await rychlost(); over(v.stejne && Math.sign(v.posun) === Math.sign(v.a.plus - v.a.minus) && v.a.sipka === -Math.sign(v.posun), `elektrony: ${JSON.stringify(v).slice(0, 200)}`);
    await posun(p, 'ohm-r', 24); await stav(); const pomalu = await rychlost(); over(Math.abs(pomalu.posun) > 1 && Math.abs(pomalu.posun) < Math.abs(v.posun) * 0.6, `při větším odporu mají jít pomaleji: ${pomalu.posun} a ${v.posun}`); await posun(p, 'ohm-u', 0); over(await stav() === 0 && await p.locator('#obr-ohm .smer').count() === 0 && await naprazdno(p) === 0, 'bez napětí se nic nehýbe'); for (const [u, r] of [[12, 2], [7.5, 7], [1.5, 24], [10.5, 5]]) { await posun(p, 'ohm-u', u); await posun(p, 'ohm-r', r); await stav(); }
    const mimo = await p.evaluate(() => [...document.querySelectorAll('#obr-ohm .elektron')].some((e) => { const [x, y] = e.getAttribute('transform').match(/-?[\d.]+/g).map(Number); return y < 40 || y > 220 || [...document.querySelectorAll('#obr-ohm .iont circle')].some((c) => Math.hypot(c.getAttribute('cx') - x, c.getAttribute('cy') - y) < 20); })); over(!mimo, 'elektron projel iontem nebo mimo vodič'); await konec();
  },
  async vzorce() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, VZORCE); over(await p.locator('.tri button:disabled').count() === 9 && !(await p.locator('.tro .vysl').first().isVisible()) && /…/.test(await p.locator('.tro svg').first().textContent()), 'vzorce prozrazené předem'); const ma = [['U = R · I', 'R = U : I', 'I = U : R'], ['P = U · I', 'U = P : I', 'I = P : U'], ['W = P · t', 'P = W : t', 't = W : P']];
    for (const [j, v] of ma.entries()) { await dal(p, 1); const t = p.locator('.tro').nth(j), pis = async () => (await t.locator('svg text').allTextContents()).join(''); over((await t.locator('.vysl').innerText()).replace(/\s+/g, ' ') === v[0] && !/\?/.test(await pis()), `vzorec ${v[0]}`); for (let q = 0; q < 3; q++) { await t.locator('button').nth(q).click(); over((await t.locator('.vysl').innerText()).replace(/\s+/g, ' ') === v[q] && (await pis())[q] === '?' && !(await pis()).includes(v[q][0]), `${v[q]}: ${await pis()}`); } await t.locator('button').nth(2).click(); over(!/\?/.test(await pis()), 'druhé klepnutí odkryje'); }
    await jdi(p, PRACE); const st = async (k) => { const [d, w, h] = await Promise.all([text(p, `#doba-${k}`), text(p, `#prace-${k}`), p.locator(`#pruh-${k}`).evaluate((e) => e.offsetHeight / e.parentElement.offsetHeight)]); const s = [...d.matchAll(/([\d,]+) (h|min|s)/g)].reduce((a, m) => a + cislo(m[1]) * { h: 3600, min: 60, s: 1 }[m[2]], 0), j = cislo(w.match(/^[\d ,]+/)[0]) * (w.includes('kJ') ? 1000 : 1), P = { konvice: 2000, zarovka: 8 }[k]; over(blizko(j, P * s, Math.max(60, P * s * 0.01)), `${k}: ${d} → ${w}`); over(blizko(h, (P * s) / 420000, 0.012), `${k}: pruh ${h}`); return [d, w].join(); };
    over(await st('konvice') === '0 s,0 J' && await st('zarovka') === '0 s,0 J', 'na začátku nic neběží'); await dal(p, 1); over(await st('konvice') === '3 min,360 kJ' && await st('zarovka') === '3 min,1,4 kJ', 'obě 3 minuty'); await dal(p, 1); over(await st('zarovka') === '12,5 h,360 kJ' && await st('konvice') === '3 min,360 kJ', 'žárovka za 12,5 hodiny'); for (const x of [10, 90, 200]) { await posun(p, 'cas-konvice', x); await st('konvice'); } for (const x of [1800, 21600, 48600]) { await posun(p, 'cas-zarovka', x); await st('zarovka'); } await konec();
  },
  async list() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, LIST); // odpovědi podle Vojtova řešení listu 3
    const ma = ODPOVEDI; over(await p.locator('#list .otazky button').count() === ma.length, 'počet otázek');
    for (const [i, slova] of ma.entries()) { await p.click(`#list .otazky button:nth-child(${i + 1})`); const pred = await text(p, '#list .text'); await p.click('#list .odpoved > button'); const t = await text(p, '#list .text') + (await p.locator('#list .text svg text').allTextContents()).join(' '); over(slova.every((s) => t.includes(s)) && !slova.some((s) => pred.includes(s)), `otázka ${i + 1}: chybí ${slova.filter((s) => !t.includes(s))}, předem ${pred}`); if (PRAVE && i === 6) overSchema((await kresba(p, '#list .text svg')).replace(/><\/(path|circle|rect)>/g, '/>'), { bezSipek: true }, 'list, úloha 7'); if (PRAVE && i === 9) over(await p.locator('#list .text svg').count() === 2 && (await p.locator('#list .text svg').allTextContents()).map((x) => x.replace(/\s/g, '')).join() === X.trojuhelniky, 'trojúhelníky v listu'); }
    await p.click('#list .otazky button:nth-child(1)'); await p.click('#list .odpoved > button'); over(await text(p, '#list .text') === '', 'Skrýt odpověď');
    await jdi(p, PRIKLADY); const popis = () => p.locator('#priklady .obrazek svg text').allTextContents().then((t) => t.join(' ').replace(/\u00a0/g, ' ')); const cekam = X.priklady || [];
    for (const [i, [u, a, r, vysl]] of cekam.entries()) { await p.click(`#priklady .cisla button:nth-child(${i + 1})`); const pred = await popis(); over(i === 0 ? /\?/.test(pred) && !/4 Ω/.test(pred) : i === 2 ? /\?/.test(pred) && !/1,5 A/.test(pred) : true, `příklad ${i + 1}: obrázek prozrazuje výsledek`); await dal(p, 3); const po = await popis(), t = await text(p, '#priklady .kroky'); over([u, a, r].every((x) => po.includes(x)) && !/\?/.test(po) && t.includes(vysl), `příklad ${i + 1}: ${po}, ${t}`); if (i < 3) over(ctiSchema((await kresba(p, '#priklady .obrazek svg')).replace(/><\/(path|circle|rect)>/g, '/>')).rada?.co === 'A', 'v příkladu má být ampérmetr v řadě'); } await konec();
  },
  async nahrada() {
    let { p, konec } = await otevri(1280, 720, { klid: true, pred: () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; } });
    const kr = async (q, kde) => { await p.waitForTimeout(80); over(await p.locator('#nahrada .nahradni').isVisible(), `bez WebGL, ${kde}: chybí kresba`); const v = (await p.evaluate(zmer)).vady; over(v.length === 0, `bez WebGL, ${kde}: ${v.slice(0, 2)}`); over(await p.locator('#nahrada svg').evaluate((e) => e.getBoundingClientRect().height > innerHeight * 0.4), `bez WebGL, ${kde}: malá kresba`); return q ? overSchema((await kresba(p, '#nahrada svg')).replace(/><\/(path|circle|rect)>/g, '/>'), q, `bez WebGL, ${kde}`) : null; };
    await jdi(p, OBVOD); await kr(null, 'začátek'); over(await p.locator('#nahrada .z-zarovka').count() === 1 && await p.locator('#nahrada .z-baterie').count() === 0, 'bez WebGL: na začátku je jen žárovka'); await dal(p, 4); await kr({ sepnuto: false }, 'rozepnuto'); await dal(p, 1); await kr({}, 'sepnuto'); await jdi(p, POKUS); for (const co of Object.keys(SPRAVNE)) { await volba(p, 'pokus-vyber', co); await kr({}, co); await dal(p, 1); await kr(co === 'spinac' ? { sepnuto: false } : { vada: co }, co); }
    await jdi(p, MERENI); await dal(p, 2); let k = await kr({ rada: 'A', vedle: 'V' }, 'měření'); over(k.texty.includes('0,30 A') && k.texty.includes('1,5 V'), `bez WebGL: údaje ${k.texty}`); await jdi(p, SPATNE); for (const [co, q, u] of [['radaV', { rada: 'V' }, '1,5 V'], ['vedleA', { vedle: 'A' }, '8,51 A'], ['oba', { rada: 'V', vedle: 'A' }, '0,00 A']]) { await volba(p, 'spatne-vyber', co); await dal(p, 1); k = await kr(q, co); over(k.texty.includes(u), `bez WebGL ${co}: ${k.texty}`); }
    chyby.splice(0, chyby.length, ...chyby.filter((c) => !/WebGL/i.test(c))); await konec();
    ({ p, konec } = await otevri(1280, 720, { klid: true })); await jdi(p, OHM); over(await naprazdno(p) === 0, 'při omezeném pohybu mají elektrony stát'); await jdi(p, POKUS); await volba(p, 'pokus-vyber', 'baterie'); await dal(p, 1); await snimky(p); over(await p.evaluate(() => window.__hodina.model.stoji()) && await naprazdno(p) === 0, 'při omezeném pohybu má být baterie venku hned'); overModel(await model(p), { vada: 'baterie' }, 'omezený pohyb'); await konec();
  },
};

async function pruchod(w, h) {
  const { p, konec } = await otevri(w, h);
  const r = await projdi(p, w, h, { casti: 14, stavy: {
    async spatne(kontrola) { for (const co of ['vedleA', 'oba', 'radaV']) { await volba(p, 'spatne-vyber', co); await dal(p, 2); await kontrola(`chyba ${co}`); } await volba(p, 'spatne-vyber', 'radaV'); },
    async ohm(kontrola) { for (const [u, o] of [[12, 2], [10.5, 23], [0, 24]]) { await posun(p, 'ohm-u', u); await posun(p, 'ohm-r', o); await kontrola(`Ohm ${u} V, ${o} Ω`); } },
    async vzorce(kontrola) { await dal(p, 3); for (let i = 0; i < 9; i += 2) { await p.locator('.tri button').nth(i).click(); await kontrola('zakrytý vzorec'); } },
    async prace(kontrola) { await posun(p, 'cas-konvice', 170); await posun(p, 'cas-zarovka', 48600); await kontrola('práce, dlouhé časy'); },
    async priklady(kontrola) { for (let i = 0; i < 14; i++) { await p.click('.novy'); await kontrola('náhodný příklad'); await dal(p, 3); await kontrola('náhodný příklad s výsledkem'); } await p.click('.cisla button'); },
  } });
  over(r.kroku > 70 && r.kroku < 130, `kroků ${r.kroku}`);
  await p.click('#kolikata'); over(await p.locator('#obsah button').count() === 14, 'obsah má 14 položek'); const v = (await p.evaluate(zmer)).vady; over(v.length === 0 || v.every((x) => /přes sebe/.test(x)), `otevřený obsah: ${v.slice(0, 2)}`);
  r.hotovo(); await konec();
}

spust({ vypocty, chovani, pruchod });
