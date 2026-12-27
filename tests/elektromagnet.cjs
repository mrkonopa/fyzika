// Kontrola hodiny Elektromagnet. Spuštění všeho: npm test, jen téhle hodiny: node tests/elektromagnet.cjs
const path = require('path');
const { KOREN, over, otevri, zmer, chyby, projdi, sestaveno, spust } = require('./pomocnik.cjs');
const { krat, minus, delka, cosinus, zKresby, sipkySedi } = require('./civka.cjs');
const blizko = (a, b, o = 1e-6) => Math.abs(a - b) <= o, vedle = (a, b, o = 0.03) => delka(minus(a, b)) <= o;
const nacti = (n) => import(path.join(KOREN, `elektromagnet/kod/${n}.js`));

// ---------- výpočty ----------
async function vypocty() {
  await sestaveno();
  const m = await nacti('vypocet'), r = await nacti('rozmery'), p = await nacti('priklady'), s = await nacti('schema');
  // zvonek: 12 s držíme tlačítko, pak 6 s po puštění; počítá se se dvěma různými dílky času
  const beh = (v, dt) => { const z = m.klidovy(), va = m.VARIANTY[v], uder = []; let sepnuto = 0, spatne = 0; for (let t = 0; t < 12; t += dt) { const u = z.uderu; m.posun(z, dt, true, va); if (z.uderu > u) { uder.push(t); if (!va.most && m.teceProud(z, true, va)) spatne++; } if (m.teceProud(z, true, va)) sepnuto++; if (z.x < 0 || z.x > 1) spatne++; } const drzi = z.x; for (let t = 0; t < 6; t += dt) m.posun(z, dt, false, va); return { uder, drzi, potom: z.x, sepnuto: (sepnuto * dt) / 12, spatne, m: z.m }; };
  const cekam = { bezny: (b) => b.uder.length >= 5 && b.potom === 0 && b.sepnuto > 0.3 && b.sepnuto < 0.95, privody: (b) => b.uder.length >= 5 && b.potom === 0, tvrde: (b) => b.uder.length === 1 && b.drzi === 1 && b.potom === 1 && b.m > 0.5, most: (b) => b.uder.length === 1 && b.drzi === 1 && b.potom === 0 && b.sepnuto > 0.999, mosaz: (b) => b.uder.length === 0 && b.drzi === 0 && b.sepnuto > 0.99 };
  over(Object.keys(m.VARIANTY).join() === Object.keys(cekam).join(), 'jiné varianty zvonku, než zná test');
  for (const [v, plati] of Object.entries(cekam)) { const a = beh(v, 1 / 60), b = beh(v, 1 / 25); over(plati(a) && plati(b) && !a.spatne && !b.spatne, `zvonek ${v}: údery ${a.uder.length}/${b.uder.length}, kotva ${a.drzi} → ${a.potom}, proud teče ${a.sepnuto.toFixed(2)}, chyb ${a.spatne}`); over(a.uder.length === b.uder.length && a.uder.every((t, i) => blizko(t, b.uder[i], 0.06)), `zvonek ${v}: výsledek závisí na rychlosti počítače`); }
  const b = beh('bezny', 1 / 60).uder, per = b.slice(1).map((t, i) => t - b[i]); over(per.every((t) => t > 1.2 && t < 2.8 && blizko(t, per[1], 0.1)), `zvonek bije nepravidelně: ${per.map((t) => t.toFixed(2))}`);
  // prohozené přívody nesmějí na síle nic změnit, je úměrná druhé mocnině magnetismu
  for (const x of [0, 0.3, 0.8]) { const F = (m1, v) => m.tahMagnetu(x, m1, m.VARIANTY[v]); over(F(1, 'bezny') === F(1, 'privody') && F(-1, 'bezny') === F(1, 'bezny') && blizko(F(0.5, 'bezny') * 4, F(1, 'bezny'), 1e-9) && F(1, 'mosaz') === 0 && F(1, 'bezny') > m.pruzina(x) && m.tahMagnetu(x + 0.1, 1, m.VARIANTY.bezny) > F(1, 'bezny'), `síla na kotvu v poloze ${x}`); }
  over(m.SPONKY.vzduch.tece === 0 && m.SPONKY.mekka.potom === 0 && m.SPONKY.tvrda.potom > 0 && m.SPONKY.tvrda.potom < m.SPONKY.tvrda.tece && m.SPONKY.mekka.tece <= 11, 'počty sponek');
  // rozměry: kladívko dosedne přesně na zvon a dřív se ho nedotkne, pérko se od šroubu odtrhne v KONTAKTu, kotva nevjede do jádra
  const odZvonu = (x) => delka(minus(r.zRamene([0, r.KLADIVKO_Y], x), r.ZVON)) - r.ZVON_R - r.KLADIVKO_R; over(blizko(odZvonu(1), 0, 1e-9) && [0, 0.3, 0.6, 0.9].every((x) => odZvonu(x) > 0.01), 'kladívko nedosedá na zvon');
  for (let x = 0; x <= 1.001; x += 0.05) { const od = delka(minus(r.konecPerka(x), r.HROT)); over(x < m.KONTAKT ? od === 0 : blizko(x, m.KONTAKT, 0.001) || od > 0.005, `pérko a šroub při x = ${x.toFixed(2)}: ${od}`); for (const y of [-0.19, 0, 0.19]) over(r.zRamene([0.08, r.KOTVA_Y + y], x)[0] < r.JADRO[0], 'kotva vjíždí do jádra'); }
  over(delka(minus(r.konecPerka(1), r.HROT)) > 0.12, 'mezera v přerušovači není vidět'); over(r.JADRO[0] - r.zRamene([0.08, r.KOTVA_Y], 1)[0] < 0.05, 'přitažená kotva je daleko od jádra');
  // procvičování: výsledek podle kresby, ne podle vzorce v kódu
  const druhy = new Set(), k0 = p.LIST.slice(0, 2).map((z) => zKresby(s.elektromagnet({ ...z, sipky: true, poly: 'NS' }))); over(k0.every((k) => k.dolu === k0[0].dolu) && k0[0].N === 'vpravo' && k0[1].N === 'vlevo', 'první dvě zadání nejsou z listu');
  for (const z of [...p.LIST, ...Array.from({ length: 200 }, () => p.nahodny(p.LIST[0]))]) { druhy.add(`${z.vinuti}${z.plus}`); const k = zKresby(s.elektromagnet({ ...z, sipky: true, poly: 'NS' })); over(k.souvisle && k.znaky && sipkySedi(k) && k.N === k.sever && k.S !== k.sever, `kresba ${JSON.stringify(z)}`); }
  over(druhy.size === 4, `podob příkladu má být 4, je ${druhy.size}`); for (let i = 0, z = p.LIST[0]; i < 100; i++) { const n = p.nahodny(z); over(n.vinuti !== z.vinuti || n.plus !== z.plus, 'náhodný příklad se opakuje hned po sobě'); z = n; }
}

// ---------- pomůcky ----------
const jdi = async (p, n) => { await p.click('#kolikata'); await p.click(`#obsah button:nth-child(${n})`); await p.waitForTimeout(200); };
const [OTAZKA, MODEL, OCEL, ROZDIL, ZVONEK, DEJE, POKUS, VYUZITI, ZAPIS, LIST, PRIKLADY] = Array.from({ length: 11 }, (_, i) => i + 1);
const text = async (p, co) => (await p.locator(co).first().innerText()).replace(/\s+/g, ' ').trim();
const dal = async (p, n) => { for (let i = 0; i < n; i++) await p.keyboard.press('ArrowRight'); await p.waitForTimeout(150); };
const volba = async (p, id, h) => { await p.click(`#${id} [data-h="${h}"]`); await p.waitForTimeout(100); };
const model = (p) => p.evaluate(() => window.__hodina.model.kontrola());
const klidne = async (p) => { await p.waitForFunction(() => { const { model, zv } = window.__hodina; return model.stoji() && !zv.bezi && !zv.dobeh && zv.x === zv.cil && !zv.zvuk; }); await p.waitForTimeout(80); await p.evaluate(() => new Promise((r) => { requestAnimationFrame(() => requestAnimationFrame(r)); })); };
const stitky = (p) => p.locator('.stitek:visible').evaluateAll((e) => e.map((q) => ({ t: q.textContent.replace(/\u00a0/g, ' '), x: q.getBoundingClientRect().left, y: q.getBoundingClientRect().top })));
const maStitky = async (p, cekam, kde) => { const t = (await stitky(p)).map((q) => q.t).sort().join(); over(t === [...cekam].sort().join(), `${kde}: popisky ${t}`); };
// směr proudu ve vinutí z toho, kterým koncem vchází, a z něj magnetický moment (míří k severnímu pólu)
function moment(vinuti, smer) { const s = vinuti.reduce((a, b) => a.map((v, i) => v + b[i] / vinuti.length), [0, 0, 0]); let mm = [0, 0, 0]; for (let i = 1; i < vinuti.length; i++) mm = mm.map((v, k) => v + smer * krat(minus(vinuti[i], s), minus(vinuti[i], vinuti[i - 1]))[k]); return mm; }
function sipkyPodel(vinuti, sipky, smer, kde) { for (const s of sipky) { const i = vinuti.reduce((n, b, j) => (delka(minus(b, s.bod)) < delka(minus(vinuti[n], s.bod)) ? j : n), 1), t = minus(vinuti[Math.min(vinuti.length - 1, i + 1)], vinuti[i - 1]).map((v) => v * smer); over(cosinus(t, s.smer) > 0.9, `${kde}: šipka na závitu míří proti proudu`); } }

// obvod se sponkami: od + baterie po − musí drát navazovat a šipky jít po proudu
function overStul(k, { tece, drzi, jadro = drzi.map(() => true) }, kde) {
  const [d1, d2, d3, mezi] = k.draty, c = k.civky, konce = (v) => [v[0], v[v.length - 1]];
  over(vedle(k.plus, d1[0], 0.05) && vedle(d1[1], konce(c[0].vinuti)[0]) && (c.length === 1 || vedle(mezi[0], konce(c[0].vinuti)[1]) && vedle(mezi[1], konce(c[1].vinuti)[0])) && vedle(d2[0], konce(c.at(-1).vinuti)[1]) && delka(minus(d2[1], k.svorky[1])) < 0.25 && delka(minus(d3[0], k.svorky[0])) < 0.25 && vedle(d3[1], k.minus, 0.05), `${kde}: obvod nenavazuje`);
  over(vedle(k.paka, k.svorky[0], 0.12) === tece, `${kde}: páka vypínače neodpovídá proudu`); over(c.length === drzi.length, `${kde}: elektromagnetů je ${c.length}`);
  const vid = k.sipky.filter((s) => s.videt); over(vid.length === (tece ? k.draty.length : 0), `${kde}: šipek na drátech je ${vid.length}`); if (tece) k.draty.forEach(([a, b], i) => over(cosinus(minus(b, a), vid[i].smer) > 0.2, `${kde}: šipka na drátu ${i + 1} míří proti proudu`));
  c.forEach((e, i) => {
    over(e.jadro === jadro[i], `${kde}: jádro`); const mm = moment(e.vinuti, 1); over(mm[1] < 0 && Math.abs(mm[1]) > 5 * Math.hypot(mm[0], mm[2]), `${kde}: severní pól není dole`);
    const s = e.sipky.filter((q) => q.videt); over(s.length === (tece ? 4 : 0), `${kde}: šipek na cívce je ${s.length}`); sipkyPodel(e.vinuti, s, 1, kde);
    const visi = e.sponky.filter((q) => q.vrch[1] > k.stul + 0.7); over(e.sponky.length === 11 && visi.length === drzi[i], `${kde}: visí ${visi.length} sponek, má jich být ${drzi[i]}`);
    // první se drží jádra, další vždycky jiné sponky; ostatní leží na stole a nepropadají se
    visi.forEach((q) => over(q.vrch[1] > e.konec[1] - 0.05 ? Math.hypot(q.vrch[0] - e.konec[0], q.vrch[2] - e.konec[2]) < 0.24 : visi.some((v) => v !== q && vedle(v.spodek, q.vrch, 0.06)), `${kde}: sponka visí ve vzduchu`)); e.sponky.filter((q) => !visi.includes(q)).forEach((q) => over(q.vrch[1] >= k.stul - 0.001 && q.vrch[1] < k.stul + 0.12 && q.spodek[1] >= k.stul - 0.001 && q.spodek[1] < k.stul + 0.12, `${kde}: sponka neleží na stole`));
  });
}
// zvonek: proud smí téct jen uzavřeným obvodem; vrací, co se dá z modelu vyčíst
function overZvonek(k, kde, { stisk, smer = 1, most = false }) {
  const [d1, d2, d3, d4] = k.draty, v = k.vinuti, dotyk = Math.min(...k.perko.map((q) => delka(minus(q, k.hrot)))) < 1e-4, tl = vedle(k.tlacitko, k.svorkaTl, 0.08);
  const [vlevo, vpravo] = smer > 0 ? [k.plus, k.minus] : [k.minus, k.plus]; over(vedle(vlevo, d1[0], 0.12) && vedle(d1[1], k.drzak, 0.02) && vedle(d2[0], k.cep, 0.02) && vedle(d2[1], v[0]) && vedle(d3[0], v.at(-1)) && vedle(d3[1], k.svorky[1], 0.02) && vedle(d4[0], k.svorky[0], 0.02) && vedle(d4[1], vpravo, 0.12), `${kde}: obvod zvonku nenavazuje`);
  over(tl === stisk, `${kde}: tlačítko v modelu`); over(k.most === most && (!most || vedle(k.mostKonce[0], [k.drzak[0], k.drzak[1] - 0.2, k.drzak[2]], 0.05) && Math.abs(k.mostKonce[1][0] - k.cep[0]) < 0.05), `${kde}: drát navíc`);
  const osa = minus(k.kladivko, k.cep).slice(0, 2), odRamene = k.perko.map((q) => { const u = minus(q, k.cep); return Math.abs(u[0] * osa[1] - u[1] * osa[0]) / delka(osa); }); over(Math.min(...odRamene) < 0.05, `${kde}: pérko se utrhlo od ramene`);
  const proud = tl && (dotyk || most), sip = k.sipky.filter((s) => s.videt), ec = k.sipkyCivky.filter((s) => s.videt), ram = k.sipkaRamene.filter((s) => s.videt), mo = k.sipkaMostu.filter((s) => s.videt);
  over(sip.length === (proud ? 4 : 0) && ec.length === (proud ? 6 : 0) && ram.length === (proud && dotyk && !most ? 2 : 0) && mo.length === (proud && most ? 1 : 0), `${kde}: proud ${proud ? 'teče' : 'neteče'}, ale šipek je ${sip.length} + ${ec.length} + ${ram.length} + ${mo.length}`);
  if (proud) { const ceka = [[0, 1], [1, 0], [0, -1], [-1, 0]]; sip.forEach((s, i) => over((s.smer[0] * ceka[i][0] + s.smer[1] * ceka[i][1]) * smer > 0.75, `${kde}: šipka na drátu ${i + 1} míří proti proudu`)); [...ram, ...mo].forEach((s) => over(s.smer[1] * smer < -0.8, `${kde}: šipka na rameni nebo na drátu navíc míří proti proudu`)); sipkyPodel(v, ec, smer, kde); }
  const od = delka(minus(k.kladivko, k.zvon.stred).slice(0, 2)) - k.zvon.r; return { proud, dotyk, uder: Math.abs(od - 0.15) < 0.01, sever: Math.sign(moment(v, smer)[0]) };
}
// pravidelně čte model během zvonění, dokud nenapočítá dost úderů; nejdéle `ms` (v cloudu se kreslí pomalu)
const sleduj = (p, ms, uderu = 99) => p.evaluate(([ms, uderu]) => new Promise((hotovo) => { const z = [], t0 = performance.now(), krok = () => { const k = window.__hodina.model.kontrola(); z.push({ k, x: window.__hodina.zv.x, n: window.__hodina.zv.s.uderu, ted: document.querySelector('.cast.je .ted')?.textContent.trim().split('.')[0], obvod: document.getElementById('obvod').textContent, udery: document.getElementById('udery').textContent }); if (performance.now() - t0 < ms && window.__hodina.zv.s.uderu < uderu) setTimeout(krok, 90); else hotovo(z); }; krok(); }), [ms, uderu]);

const chovani = {
  async otazka() {
    const { p, konec } = await otevri(1280, 720); const kde = () => p.evaluate(() => { const r = (q) => document.querySelector(`#obr-otazka ${q}`).getBoundingClientRect(), v = (q) => document.querySelector(`#obr-otazka ${q}`).checkVisibility({ visibilityProperty: true }); return { auto: r('.auto'), zem: r('svg > path').top, magnet: r('svg > rect:nth-of-type(5)'), zap: v('.zap'), vyp: v('.vyp'), vidi: v('[data-krok]') }; });
    let k = await kde(); over(Math.abs(k.auto.top - k.magnet.bottom) < 6 && k.auto.bottom < k.zem - 30 && !k.vidi && !/elektromagnet|proud/i.test(await text(p, '#otazka .slova')), 'na začátku má auto viset a odpověď nemá být vidět'); await dal(p, 1); k = await kde(); over(k.vidi && k.zap && !k.vyp && k.auto.bottom < k.zem - 30 && /dokud jím teče proud/.test(await text(p, '#otazka .slova')), 'zapnutý elektromagnet má auto držet');
    await dal(p, 1); await p.waitForTimeout(600); k = await kde(); over(!k.zap && k.vyp && Math.abs(k.auto.bottom - k.zem) < 5, `po vypnutí má auto stát na zemi, chybí ${k.zem - k.auto.bottom}`); await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(600); k = await kde(); over(k.zap && k.auto.bottom < k.zem - 30, 'zpátky má auto zase viset'); await konec();
  },

  async model() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, MODEL); await klidne(p); const zaklad = ['cívka', 'baterie', 'vypínač', 'sponky']; overStul(await model(p), { tece: false, drzi: [0] }, 'na začátku'); await maStitky(p, [...zaklad, 'jádro'], 'vypnuto'); await dal(p, 3); await klidne(p); overStul(await model(p), { tece: true, drzi: [11] }, 'třetí krok');
    for (const [t, j] of [[1, 0], [0, 0], [0, 1], [1, 1]]) { await volba(p, 'm-proud', t); await volba(p, 'm-jadro', j); await klidne(p); overStul(await model(p), { tece: !!t, drzi: [t && j ? 11 : 0], jadro: [!!j] }, `proud ${t}, jádro ${j}`); await maStitky(p, [...zaklad, ...(j ? ['jádro'] : []), ...(t && j ? ['N', 'S'] : [])], `proud ${t}, jádro ${j}`); }
    const s = await stitky(p); over(s.find((q) => q.t === 'N').y > s.find((q) => q.t === 'S').y + 80, 'severní pól má být dole u sponek'); await dal(p, 1); const t = await text(p, '#model .dily'); over(/1824/.test(t) && /200 g/.test(t) && /4 kg/.test(t), `text: ${t}`);
    // sponky padají a zvedají se plynule
    await volba(p, 'm-proud', 0); over(!(await p.evaluate(() => window.__hodina.model.stoji())), 'sponky mají spadnout plynule'); await klidne(p);
    await p.click('#popisky'); over(!(await stitky(p)).length, 'popisky nejdou vypnout'); await p.click('#popisky');
    const r = await p.locator('#platno').boundingBox(); await p.mouse.move(r.x + r.width * 0.6, r.y + r.height / 2); await p.mouse.down(); await p.mouse.move(r.x + r.width * 0.2, r.y + r.height / 2, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(150); over(await p.evaluate(() => window.__hodina.model.natoceni()) > 0.3, 'model nejde otočit'); await p.click('#narovnat'); await p.waitForTimeout(150); over(await p.evaluate(() => window.__hodina.model.natoceni()) < 0.01, 'Narovnat nevrátí pohled');
    const n = await p.evaluate(() => new Promise((r) => { let n = 0; const f = window.requestAnimationFrame; window.requestAnimationFrame = (x) => { n++; return f(x); }; setTimeout(() => r(n), 500); })); over(n === 0, `kreslicí smyčka běží naprázdno: ${n} snímků`); await konec();
  },

  async ocel() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, OCEL); await klidne(p); let k = await model(p); overStul(k, { tece: false, drzi: [0, 0] }, 'dvě jádra na začátku'); over(k.civky[0].konec[0] < k.civky[1].konec[0] && k.civky[0].barva !== k.civky[1].barva, 'jádra mají být různá'); const s = await stitky(p); over(s.length === 2 && s.find((q) => /měkká/.test(q.t)).x < s.find((q) => /tvrdá/.test(q.t)).x, 'měkká ocel má být vlevo');
    await dal(p, 1); await klidne(p); overStul(await model(p), { tece: true, drzi: [11, 9] }, 'dvě jádra s proudem'); await dal(p, 1); await klidne(p); overStul(await model(p), { tece: false, drzi: [0, 6] }, 'dvě jádra po vypnutí'); over(/Měkká ocel magnetické vlastnosti hned ztratí\. Tvrdá zůstane zmagnetovaná/.test(await text(p, '#ocel .bok')), 'text o měkké a tvrdé oceli');
    await volba(p, 'o-proud', 1); await klidne(p); overStul(await model(p), { tece: true, drzi: [11, 9] }, 'znovu zapnuto'); await volba(p, 'o-proud', 0); await klidne(p); overStul(await model(p), { tece: false, drzi: [0, 6] }, 'znovu vypnuto'); await dal(p, 1); over(await p.locator('#ocel .zapis').isVisible(), 'chybí zápis'); await jdi(p, MODEL); await jdi(p, OCEL); await klidne(p); overStul(await model(p), { tece: false, drzi: [0, 6] }, 'po návratu na obrazovku'); await konec();
  },

  async rozdil() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, ROZDIL); // kresba: přední závity jdou zleva nahoře doprava dolů, jako první obrázek listu 2
    const stav = () => p.locator('#obr-vypinany svg').evaluate((s) => { const t = [...s.querySelectorAll('text')], x = (z) => +t.find((e) => e.textContent === z)?.getAttribute('x'), c = [...s.querySelectorAll('path')], svisla = (w) => +c.find((e) => e.getAttribute('stroke-width') === w && /V/.test(e.getAttribute('d'))).getAttribute('d').match(/M(\d+)/)[1], zav = c.filter((e) => e.getAttribute('stroke-width') === '9').map((e) => e.getAttribute('d').match(/[\d.]+/g).map(Number)); return { N: x('N'), S: x('S'), znak: x('+'), dlouha: svisla('6'), kratka: svisla('13'), zavity: zav.map(([a, b, c, d]) => Math.sign((c - a) * (d - b))), sipky: [...s.querySelectorAll('.hrot')].map((e) => e.getAttribute('transform').match(/translate\(([\d.]+) [\d.]+\) rotate\((-?\d+)\)/).slice(1).map(Number)), sepnuto: c.some((e) => /L350 292/.test(e.getAttribute('d'))), sponky: [...s.querySelectorAll('path[stroke="#5f7284"]')].map((e) => e.getBoundingClientRect().top - s.getBoundingClientRect().top) }; });
    const overit = async (tece, kde) => { const z = await stav(), proud = Math.sign(z.kratka - z.dlouha); over(z.sepnuto === tece && Math.sign(z.dlouha - z.znak) === proud && z.zavity.length === 8 && z.zavity.every((q) => q === 1), `${kde}: zapojení`); if (!tece) { over(!z.N && !z.S && !z.sipky.length && z.sponky.length === 6, `${kde}: bez proudu nemá mít póly ani držet sponky`); return 0; } const sever = proud; /* proud zleva jde předními závity dolů, severní pól je vpravo */ over(Math.sign(z.N - z.S) === sever && z.sponky.length === 8 && z.sipky.length === 2 && z.sipky.every(([x, u]) => Math.sign(u) === (x < 280 ? -proud : proud)), `${kde}: póly nebo šipky, N ${z.N}, S ${z.S}`); return sever; };
    const a = await overit(true, 'zapnutý'); await p.click('#r-poly'); over(await overit(true, 'prohozené přívody') === -a, 'prohození přívodů má vyměnit póly'); await p.click('#r-proud'); await overit(false, 'vypnutý'); over(await text(p, '#r-proud') === 'Zapnout proud', 'tlačítko'); await p.click('#r-proud'); await overit(true, 'znovu zapnutý');
    over(!(await p.locator('#rozdil', { hasText: 'nejde' }).locator('p:visible', { hasText: 'nejde' }).count()), 'tabulka je vidět předem'); await dal(p, 4); const t = await text(p, '.srovnani'); over(/Vypnout nejde vypneme proud Vyměnit póly nejde, póly jsou stálé prohodíme přívody ke zdroji Změnit sílu nejde změníme proud Proud nepotřebuje musí téct celou dobu/.test(t), `tabulka: ${t}`); await konec();
  },

  async zvonek() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, ZVONEK); await klidne(p); overZvonek(await model(p), 'díly', { stisk: false }); const poradi = [[], ['zdroj', 'tlačítko'], ['elektromagnet'], ['kotva', 'pružina'], ['kladívko', 'zvon'], ['přerušovač']]; let vse = []; for (const q of poradi) { if (vse.length || q.length) await dal(p, 1); vse = [...vse, ...q]; await maStitky(p, vse, `díly po ${vse.length}`); } await konec();
  },

  async deje() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, DEJE); await klidne(p); let r = overZvonek(await model(p), 'klid', { stisk: false }); over(!r.proud && r.dotyk && await text(p, '#obvod') === 'vypnutý', 'v klidu nemá téct proud');
    const kroky = [[true, false, 'uzavřený, proud teče'], [true, false, 'uzavřený, proud teče'], [false, true, 'přerušený'], [true, false, 'uzavřený, proud teče']]; let x = [];
    for (const [i, [proud, uder, slovo]] of kroky.entries()) { await dal(p, 1); await klidne(p); r = overZvonek(await model(p), `krok ${i + 1}`, { stisk: true }); x.push(await p.evaluate(() => window.__hodina.zv.x)); over(r.proud === proud && r.uder === uder && await text(p, '#obvod') === slovo, `krok ${i + 1}: proud ${r.proud}, úder ${r.uder}, ${await text(p, '#obvod')}`); over(await p.locator('#deje .ted').count() === 1 && await p.locator(`#deje li:nth-child(${i + 1}).ted`).count() === 1, `krok ${i + 1}: zvýrazněný řádek`); await maStitky(p, i === 2 ? ['tady se obvod přerušil'] : [], `krok ${i + 1}`); }
    over(x[0] === 0 && x[1] > 0.2 && x[2] === 1 && x[3] === 0, `polohy kotvy ${x}`); await p.keyboard.press('ArrowLeft'); await klidne(p); over(overZvonek(await model(p), 'zpátky na krok 3', { stisk: true }).uder, 'zpátky na krok 3');
    // zvonění: v každém okamžiku sedí proud, text i zvýrazněný krok a kroky jdou po řadě
    await dal(p, 1); await p.click('#zvonit'); const z = await sleduj(p, 30000, 3); let uderu = 0, byl = false; const rada = []; for (const q of z) { r = overZvonek(q.k, 'zvonění', { stisk: true }); over(q.obvod === (r.proud ? 'uzavřený, proud teče' : 'přerušený'), 'zvonění: text o obvodu'); if (q.x > 0.97 && !byl) uderu++; byl = q.x > 0.97; if (q.ted !== rada.at(-1)) rada.push(q.ted); }
    const nazvy = ['Sepnutí', 'Přitažení', 'Přerušení', 'Návrat'], porusi = rada.slice(1).filter((n, i) => { const d = (nazvy.indexOf(n.replace(/^\d\s*/, '')) - nazvy.indexOf(rada[i].replace(/^\d\s*/, '')) + 4) % 4; return d === 3; }); over(z.length > 25 && uderu >= 1 && z.at(-1).n >= 3 && rada.length > 6 && !porusi.length, `zvonění: ${z.length} čtení, ${uderu} úderů, pořadí ${rada}`);
    await p.click('#zvonit'); await klidne(p); r = overZvonek(await model(p), 'po puštění', { stisk: false }); over(!r.uder && r.dotyk && await text(p, '#zvonit') === 'Držet tlačítko a zvonit', 'po puštění se má kotva vrátit'); await konec();
  },

  async pokus() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, DEJE); const bezny = overZvonek(await model(p), 'běžný zvonek', { stisk: false }).sever; await jdi(p, POKUS); const ma = { privody: ['prohozené přívody', 'Ano, zvoní dál', { smer: -1 }], tvrde: ['jádro z tvrdé oceli', 'Ne, udeří jen jednou', {}], most: ['drát navíc', 'Ne, udeří jen jednou', { most: true }], mosaz: ['mosazná kotva', 'Ne, vůbec neudeří', {}] };
    for (const [i, [v, [stitek, odpoved, co]]] of Object.entries(ma).entries()) {
      over(await p.getAttribute(`#varianty [data-h="${v}"]`, 'aria-pressed') === 'true' && await text(p, '#dal-text') === 'Stisknout' && await text(p, '#udery') === '–' && !(await p.locator('#proc').isVisible()), `${v}: začátek pokusu`); await maStitky(p, [stitek], v); let k = await model(p); overZvonek(k, v, { stisk: false, ...co }); over((k.kotvaBarva === 'mosaz') === (v === 'mosaz') && (k.jadroBarva === 'tvrda') === (v === 'tvrde'), `${v}: změněný díl není vidět`);
      await dal(p, 1); const z = await (v === 'privody' ? sleduj(p, 30000, 2) : sleduj(p, 7000)); for (const q of z) overZvonek(q.k, v, { stisk: true, ...co }); const n = +z.at(-1).udery, r = overZvonek(z.at(-1).k, v, { stisk: true, ...co }); over(v === 'privody' ? n >= 2 : n === (v === 'mosaz' ? 0 : 1), `${v}: úderů je ${n}`); if (v === 'tvrde' || v === 'most') over(r.uder && r.proud === (v === 'most'), `${v}: kotva má zůstat přitažená`); if (v === 'mosaz') over(r.proud && !r.uder && z.every((q) => q.x === 0), 'mosaz: kotva se nemá pohnout'); over(r.sever === (v === 'privody' ? -1 : 1) * bezny, `${v}: póly elektromagnetu`);
      over(await text(p, '#dal-text') === 'Proč?', `${v}: po stisknutí má následovat Proč?`); await dal(p, 1); over(await text(p, '#proc h2') === odpoved && await p.locator('#proc').isVisible(), `${v}: odpověď ${await text(p, '#proc h2')}`); await p.click('#stisk'); await klidne(p); over(await p.evaluate(() => window.__hodina.zv.x) === (v === 'tvrde' ? 1 : 0), `${v}: poloha kotvy po puštění tlačítka`);
      if (i === 1) { await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(100); over(await p.getAttribute('#varianty [data-h=privody]', 'aria-pressed') === 'true' && await p.locator('#proc').isVisible(), 'Zpět nevede na minulý pokus'); await volba(p, 'varianty', 'tvrde'); await dal(p, 2); } await dal(p, 1);
    }
    over(await p.locator('#vyuziti').isVisible(), 'po posledním pokusu má přijít využití'); await konec();
  },

  async list() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, VYUZITI); await dal(p, 6); over(await p.locator('.karta:visible svg').count() === 6 && /Drží dveře zavřené, dokud teče proud/.test(await text(p, '.karty')), 'karty využití'); await jdi(p, LIST); // odpovědi podle Vojtova řešení listu 2
    const ma = [['Cívka s jádrem', 'zapínat a vypínat'], ['po vypnutí proudu magnetické vlastnosti hned ztratí', 'zůstala zmagnetovaná'], ['Na rozdíl od trvalého magnetu lze magnetické pole elektromagnetu zapnout i vypnout. Stane se tak, když bude cívkou elektromagnetu protékat elektrický proud. U trvalého magnetu jsou póly stálé, u elektromagnetu je lze vyměnit tak, že přepólujeme zdroj el. napětí.'], ['Elektromagnet přitáhne kotvu a kladívko udeří do zvonu', 'proud se přeruší', 'Pružná kotva se vrátí zpět', 'dokud držíme tlačítko'], ['zvonek, jistič, relé', 'jeřáby na železný šrot', 'magnetická rezonance', 'maglev'], ['V a) je kladný pól vlevo, v b) vpravo']];
    over(await p.locator('#list .otazky button').count() === ma.length, 'počet otázek'); const cti = async () => (await p.locator('#list .dvojice svg').evaluateAll((e) => e.map((q) => q.outerHTML))).map(zKresby), popisky = () => p.locator('#list .zvonek .popis').allTextContents();
    for (const [i, slova] of ma.entries()) { await p.click(`#list .otazky button:nth-child(${i + 1})`); const pred = await text(p, '#list .text'); if (i === 3) over((await popisky()).join('') === '???????', 'úloha 4 prozrazuje díly'); if (i === 5) over((await cti()).length === 2 && (await cti()).every((k) => k.otaznik && !k.proud && !k.sipky.length && k.N), 'úloha 6 prozrazuje póly zdroje'); await p.click('#list .odpoved > button'); const t = await text(p, '#list .text'); over(slova.every((s) => t.includes(s)) && !pred.includes(slova[0]), `otázka ${i + 1}: chybí ${slova.filter((s) => !t.includes(s))}, předem ${pred.includes(slova[0])}`);
      if (i === 3) over((await popisky()).sort().join() === ['elektromagnet', 'kladívko', 'kotva', 'přerušovač', 'tlačítko', 'zdroj', 'zvon'].sort().join(), 'úloha 4: názvy dílů'); if (i === 5) { const [a, b] = await cti(); over(a.N === 'vpravo' && b.N === 'vlevo' && a.proud === 1 && b.proud === -1 && [a, b].every((k) => k.N === k.sever && k.souvisle && k.znaky && sipkySedi(k)) && a.dolu === b.dolu, `úloha 6: a ${a.proud}, b ${b.proud}`); } }
    await jdi(p, ZAPIS); await dal(p, 4); const k = zKresby(await p.locator('#obr-zapis svg').evaluate((e) => e.outerHTML)), t = await text(p, '#zapis .zapis'); over(k.N === k.sever && sipkySedi(k) && /cívka s jádrem z magneticky měkké oceli/.test(t) && /tvrdá zůstane zmagnetovaná/.test(t), `zápis: ${t}`);
    await jdi(p, PRIKLADY); const obr = () => p.locator('#priklady .obrazek svg').evaluate((e) => e.outerHTML); for (let i = 0; i < 12; i++) { if (i < 4) await p.click(`#priklady .cisla button:nth-child(${i + 1})`); else await p.click('.novy'); const zad = zKresby(await obr()); over(zad.otaznik && !zad.sipky.length && zad.N && !zad.proud, 'zadání prozrazuje výsledek'); await dal(p, 2); const pul = zKresby(await obr()); over(pul.otaznik && pul.sipky.length === 9, 'druhý krok má ukázat směr proudu, ne zdroj'); await dal(p, 1); const k = zKresby(await obr()), v = await text(p, '#priklady .vysl'); over(k.N === k.sever && k.N === zad.N && k.dolu === zad.dolu && sipkySedi(k) && k.sipky.every((s, j) => s.dolu === pul.sipky[j].dolu) && v === `Kladný pól je ${k.proud > 0 ? 'vlevo' : 'vpravo'}`, `příklad ${i + 1}: ${v}`); }
    await konec();
  },

  async nahrada() {
    let { p, konec } = await otevri(1280, 720, { klid: true, pred: () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; } });
    const bezVad = async (kde) => { over(await p.locator('#nahrada .nahradni').first().isVisible(), `bez WebGL, ${kde}: chybí náhradní kresba`); const u = await p.evaluate(() => [...document.querySelectorAll('#nahrada svg')].flatMap((s) => { const o = s.getBoundingClientRect(); return [...(o.width > innerWidth * 0.15 ? [] : [`šířka ${o.width}`]), ...[...s.querySelectorAll('path, circle, rect')].filter((c) => { const q = c.getBoundingClientRect(); return q.top < o.top - 1 || q.bottom > o.bottom + 1 || q.left < o.left - 1 || q.right > o.right + 1; }).map((c) => c.outerHTML.slice(0, 90))]; })); over(!u.length, `bez WebGL, ${kde}: kresba je uříznutá nebo malá: ${u.slice(0, 2)}`); const v = (await p.evaluate(zmer)).vady; over(v.length === 0, `bez WebGL, ${kde}: ${v.slice(0, 2)}`); }, drzi = async () => (await p.locator('#nahrada').innerText()).match(/sponek: \d+/g).map((q) => +q.match(/\d+/)[0]).join();
    await jdi(p, MODEL); over(await drzi() === '0', 'bez WebGL: vypnuto'); await bezVad('vypnuto'); await dal(p, 3); over(await drzi() === '11', 'bez WebGL: zapnuto'); await bezVad('zapnuto'); await volba(p, 'm-jadro', 0); over(await drzi() === '0', 'bez WebGL: bez jádra'); await bezVad('bez jádra');
    await jdi(p, OCEL); await dal(p, 1); over(await drzi() === '11,9', 'bez WebGL: dvě jádra'); await bezVad('dvě jádra'); await dal(p, 1); over(await drzi() === '0,6', 'bez WebGL: po vypnutí'); await bezVad('po vypnutí'); await jdi(p, ZVONEK); await dal(p, 5); await bezVad('díly zvonku');
    const zvon = () => p.locator('#nahrada .zvonek').evaluate((s) => ({ sipek: s.querySelectorAll('.hrot').length, perko: s.querySelector('.perko').getAttribute('d').split('L')[1].split(' ').map(Number), most: !!s.querySelector('.most') })); await jdi(p, DEJE); await dal(p, 1); const a = await zvon(); await bezVad('sepnutí'); await dal(p, 2); const b = await zvon(); await bezVad('přerušení'); over(a.sipek === 5 && b.sipek === 0 && Math.hypot(a.perko[0] - b.perko[0], a.perko[1] - b.perko[1]) > 12, `bez WebGL: přerušovač ${JSON.stringify([a, b])}`);
    await jdi(p, POKUS); for (const v of ['privody', 'tvrde', 'most', 'mosaz']) { await volba(p, 'varianty', v); await dal(p, 1); await p.waitForTimeout(2500); await dal(p, 1); await bezVad(v); over((await zvon()).most === (v === 'most'), 'bez WebGL: drát navíc'); } over(await text(p, '#udery') === '0', 'bez WebGL: počet úderů'); chyby.splice(0, chyby.length, ...chyby.filter((c) => !/WebGL/i.test(c))); await konec();
    ({ p, konec } = await otevri(1280, 720, { klid: true })); await dal(p, 2); over(await p.locator('.auto').evaluate((e) => getComputedStyle(e).transitionDuration) === '0s', 'při omezeném pohybu má auto spadnout hned'); await jdi(p, MODEL); await volba(p, 'm-proud', 1); over(await p.evaluate(() => window.__hodina.model.stoji()), 'při omezeném pohybu mají sponky přeskočit hned'); overStul(await model(p), { tece: true, drzi: [11] }, 'omezený pohyb'); await jdi(p, DEJE); await dal(p, 3); await p.waitForTimeout(100); over(await p.evaluate(() => window.__hodina.zv.x) === 1, 'při omezeném pohybu má kotva přeskočit hned'); await konec();
  },
};

async function pruchod(w, h) {
  const { p, konec } = await otevri(w, h);
  const r = await projdi(p, w, h, { casti: 11, stavy: {
    async model(kontrola) { for (const [t, j] of [[1, 1], [1, 0], [0, 1]]) { await volba(p, 'm-proud', t); await volba(p, 'm-jadro', j); await klidne(p); await kontrola(`model, proud ${t}, jádro ${j}`); } },
    async rozdil(kontrola) { await p.click('#r-proud'); await kontrola('vypnutý elektromagnet'); await p.click('#r-proud'); },
    async ocel(kontrola) { await dal(p, 2); await klidne(p); await kontrola('dvě jádra po vypnutí'); },
    async zvonek(kontrola) { await dal(p, 5); await klidne(p); await kontrola('všechny díly zvonku'); },
    async deje(kontrola) { await dal(p, 3); await klidne(p); await kontrola('přerušený obvod'); await dal(p, 1); await p.click('#zvonit'); await p.waitForTimeout(700); await kontrola('zvonění'); await p.click('#zvonit'); await klidne(p); await kontrola('po zvonění'); },
    async pokus(kontrola) { for (const v of ['tvrde', 'most', 'mosaz', 'privody']) { await volba(p, 'varianty', v); await klidne(p); await kontrola(`pokus ${v}`); await dal(p, 2); await kontrola(`pokus ${v} s odpovědí`); } await volba(p, 'varianty', 'privody'); },
    async priklady(kontrola) { for (let i = 0; i < 6; i++) { await p.click('.novy'); await kontrola('náhodný příklad'); await dal(p, 3); await kontrola('náhodný příklad s výsledkem'); } await p.click('.cisla button'); },
  } });
  over(r.kroku > 45 && r.kroku < 95, `kroků ${r.kroku}`);
  await p.click('#kolikata'); over(await p.locator('#obsah button').count() === 11, 'obsah má 11 položek'); const v = (await p.evaluate(zmer)).vady; over(v.length === 0 || v.every((x) => /přes sebe/.test(x)), `otevřený obsah: ${v.slice(0, 2)}`);
  r.hotovo(); await konec();
}

spust({ vypocty, chovani, pruchod });
