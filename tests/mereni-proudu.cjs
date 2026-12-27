// Kontrola hodiny Měření střídavého proudu. Spuštění všeho: npm test, jen téhle hodiny: node tests/mereni-proudu.cjs
const path = require('path');
const { KOREN, over, otevri, zmer, naCare, chyby, projdi, sestaveno, spust } = require('./pomocnik.cjs');
const blizko = (a, b, o = 1e-6) => Math.abs(a - b) <= o, NB = '\u00a0';
// stejnosměrné napětí se stejným průměrným výkonem, spočítané ze součtu okamžitých výkonů, ne ze vzorce s odmocninou
const prumer = (um) => { let s = 0; for (let i = 0; i < 2000; i++) s += (um * Math.sin((2 * Math.PI * (i + 0.5)) / 2000)) ** 2; return s / 2000; };
const stejne = (um) => { let nej = 0; for (let u = 0; u <= 30; u++) if (Math.abs(u * u - prumer(um)) < Math.abs(nej * nej - prumer(um))) nej = u; return nej; };

// ---------- výpočty ----------
async function vypocty() {
  await sestaveno();
  const m = await import(path.join(KOREN, 'mereni-proudu/kod/vypocet.js')), p = await import(path.join(KOREN, 'mereni-proudu/kod/priklady.js'));
  over(m.MAXIMA.join() === '10,20,30' && m.FREKVENCE.join() === '25,50,100' && m.ODPOR === 35, 'jiné hodnoty zdroje nebo žárovky než v zadání');
  for (const um of [10, 20, 30, 325]) { over(blizko(m.efektivni(um) ** 2, prumer(um), 1e-6 * um * um), `efektivní hodnota k ${um} V`); over(blizko(m.maximalni(m.efektivni(um)), um, 1e-9), 'maximum a efektivní hodnota nejdou převést tam a zpět'); }
  over(Math.round(m.maximalni(230)) === 325 && Math.round(m.maximalni(120)) === 170, 'maximum v zásuvce má být 325 V');
  for (const um of m.MAXIMA) { over(Math.round(m.efektivni(um)) === stejne(um) && stejne(um) === Math.round(0.7 * um), `při ${um} V má přístroj ukázat ${stejne(um)} V`); for (let u = 0; u <= 30; u++) over(m.porovnej(u, um) === (u === stejne(um) ? 'stejně' : u < stejne(um) ? 'slaběji' : 'silněji'), `porovnání ${u} V a ${um} V`); }
  for (let u = 0; u < 30; u++) over(m.jas(u) < m.jas(u + 1), 'větší napětí má svítit víc'); over(blizko(m.vykon(21), 21 * m.proud(21), 1e-9) && blizko(m.proud(21), 0.6, 1e-9), 'proud a výkon žárovky');
  for (const f of m.FREKVENCE) for (const t of [0, 0.001, 0.0123, 0.031]) over(blizko(m.okamzite(30, f, t), -m.okamzite(30, f, t + 1 / f / 2), 1e-9) && blizko(m.okamzite(30, f, 1 / f / 4), 30, 1e-9), `průběh při ${f} Hz`);
  // příklady z listu 7, výsledky opsané z Vojtova řešení (u příkladu 3 je v listu překlep v značce)
  over(p.LIST.map((z) => p.reseni(z).text).join('|') === `≐ 329${NB}V|≐ 0,86${NB}A|= 21${NB}V`, `příklady z listu: ${p.LIST.map((z) => p.reseni(z).text)}`);
  const druhy = new Set();
  for (let i = 0; i < 3000; i++) {
    const z = p.nahodny(), r = p.reseni(z), x = r.x; druhy.add(z.co);
    const plati = z.co === 'T' ? blizko(x * z.f, 1, 1e-9) && r.text.endsWith(`= ${(1000 / z.f).toLocaleString('cs-CZ')}${NB}ms`) : z.co === 'f' ? blizko((x * z.ms) / 1000, 1, 1e-9) : z.co === 'U' || z.co === 'I' ? blizko(x * 10, z[`${z.co}m`] * 7, 1e-6) : blizko(x * 7, z[z.co[0]] * 10, 1e-6);
    over(plati && r.text.startsWith('=') && blizko(+r.text.match(/= ([\d\u00a0]+(?:,\d+)?)/)[1].replace(/\u00a0/g, '').replace(',', '.'), x, 1e-9), `náhodný příklad ${JSON.stringify(z)} → ${r.text}`);
    if (!'Tf'.includes(z.co)) over(r.smer.includes(z.co[1] ? 'větší' : 'menší') && r.smer.includes(z.co[0] === 'I' ? 'ampérmetr' : 'voltmetr'), `nápověda ukazuje opačným směrem: ${JSON.stringify(z)}`);
    if (z.co === 'f') over(r.smer.includes(`${z.ms}${NB}ms = ${(z.ms / 1000).toLocaleString('cs-CZ')}${NB}s`), `převod na sekundy: ${r.smer}`);
  }
  over(druhy.size === 6, 'náhodné příklady mají hledat všech 6 veličin');
}

// ---------- pomůcky ----------
const jdi = async (p, n) => { await p.click('#kolikata'); await p.click(`#obsah button:nth-child(${n})`); await p.waitForTimeout(200); };
const [MODEL, OSC, POKUS, PROC, SIT, HISTORIE, ZAPIS, LIST, LIST2, PRIKLADY] = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const text = async (p, co) => (await p.locator(co).first().innerText()).replace(/\s+/g, ' ').trim();
const dal = async (p, n) => { for (let i = 0; i < n; i++) await p.keyboard.press('ArrowRight'); await p.waitForTimeout(120); };
const nastav = async (p, obr, co, h) => { await p.click(`#${obr} [data-volba=${co}] [data-h="${h}"]`); await p.waitForTimeout(120); };
const model = (p) => p.evaluate(() => window.__hodina.model.kontrola());
// graf přečtený z obrazovky: měřítko se bere z popisků os, ne z programu
const cti = (p, kde) => p.evaluate((kde) => {
  const s = document.querySelector(`${kde} svg.prubeh`), t = [...s.querySelectorAll('text')].map((e) => ({ t: e.textContent.replace(/\u00a0/g, ' '), x: +e.getAttribute('x'), y: +e.getAttribute('y'), kde: e.getAttribute('text-anchor') })), num = (q) => +q.replace('−', '-').replace(',', '.').replace(/[^\d.-]/g, '');
  const vlevo = t.filter((e) => e.kde === 'end' && /^−?[\d,]+( |$)/.test(e.t)), dole = t.filter((e) => e.kde === 'middle' && /^[\d,]+( m?s)?$/.test(e.t) && e.y > Math.max(...vlevo.map((q) => q.y)));
  const [a, b] = [vlevo.find((e) => e.t === '0'), vlevo.reduce((m, e) => (num(e.t) > num(m.t) ? e : m))], [c, d] = [dole[0], dole[dole.length - 1]];
  const Y = (y) => ((a.y - 9 - y) / (a.y - b.y)) * num(b.t), X = (x) => ((x - c.x) / (d.x - c.x)) * num(d.t);
  const body = s.querySelector('.krivka').getAttribute('d').match(/-?[\d.]+ -?[\d.]+/g).map((q) => q.split(' ').map(Number)).map(([x, y]) => [X(x), Y(y)]), bod = s.querySelector('.bod circle'), ef = [...s.querySelectorAll('path[stroke="var(--prim)"]')].map((e) => Y(+e.getAttribute('d').match(/^M[\d.]+ ([\d.]+)/)[1]));
  const T = [...s.querySelectorAll('path[stroke-dasharray="7 6"]')].map((e) => [...e.getAttribute('d').matchAll(/M([\d.]+)/g)].map((q) => X(+q[1])))[0];
  const sip = [...s.querySelectorAll('path')].map((e) => e.getAttribute('d').match(/^M([\d.]+) 46H([\d.]+)$/)).filter(Boolean).map((m) => [X(m[1] - 14), X(+m[2] + 14)])[0]; // šipka mezi čárkami periody
  return { sip, body, bod: bod && [X(+bod.getAttribute('cx')), Y(+bod.getAttribute('cy'))], ef, T, popisky: t.map((e) => e.t), vlevo: vlevo.map((e) => e.t) };
}, kde);

const chovani = {
  // zapojení se čte z konců drátů v modelu: ampérmetr musí být v řadě, voltmetr na obou svorkách žárovky
  async zapojeni() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, MODEL); let k = await model(p); over(k.rezim === 'mereni', 'špatné uspořádání modelu');
    const svorka = (b) => { for (const [n, s] of Object.entries(k.svorky)) for (const i of [0, 1]) if (Math.hypot(...s[i].map((x, j) => x - b[j])) < 0.02) return n + i; return '?'; };
    const spoje = (rezim) => k.draty.filter((d) => d[0] === rezim).map((d) => [svorka(d[1]), svorka(d[2])]), dosah = (hrany, z) => { const v = new Set([z]); for (let i = 0; i < 20; i++) for (const [a, b] of hrany) { if (v.has(a)) v.add(b); if (v.has(b)) v.add(a); } return v; };
    const s = spoje('mereni'); over(s.length === 5 && !s.flat().includes('?'), `dráty nevedou ke svorkám: ${s}`);
    over(dosah([...s, ['A0', 'A1'], ['B0', 'B1']], 'Z0').has('Z1'), 'obvod se žárovkou není uzavřený'); over(!dosah([...s, ['B0', 'B1']], 'Z0').has('Z1'), 'ampérmetr není v řadě: bez něj obvod dál vede');
    over(!dosah([...s, ['A0', 'A1']], 'Z0').has('Z1'), 'žárovka není v řadě s ampérmetrem'); const u = dosah(s, 'M0'), w = dosah(s, 'M1'); over([...u, ...w].filter((x) => x[0] === 'B').length === 2 && (u.has('B0') !== w.has('B0')), 'voltmetr není připojený na obě svorky žárovky');
    const d = spoje('porovnani'); over(d.length === 4 && [['ZL', 'L'], ['ZP', 'P']].every(([z, b]) => [0, 1].every((i) => d.some(([a, c]) => a === z + i && c === b + i))), `dráty u dvou žárovek: ${d}`);
    over(k.A.prepinac === 1 && k.M.prepinac === -1, 'přepínač nemíří na správný rozsah');
    for (const um of [10, 20, 30]) { await nastav(p, 'model', 'um', um); k = await model(p); const uef = stejne(um), i = (Math.sqrt(prumer(um)) / 35).toFixed(1).replace('.', ','); over(k.M.text === String(uef) && k.A.text === i, `při maximu ${um} V ukazují přístroje ${k.M.text} V a ${k.A.text} A, má být ${uef} V a ${i} A`); }
    await p.click('#popisky'); over(await p.locator('.stitek:visible').count() === 0, 'Popisky nejdou vypnout'); await p.click('#popisky'); over(await p.locator('.stitek:visible').count() === 4, 'model má mít 4 popisky');
    const r = await p.locator('#platno').boundingBox(); await p.mouse.move(r.x + r.width * 0.6, r.y + r.height / 2); await p.mouse.down(); await p.mouse.move(r.x + r.width * 0.2, r.y + r.height / 2, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(150); over(await p.evaluate(() => window.__hodina.model.natoceni()) > 0.3, 'model nejde otočit'); await p.click('#narovnat'); await p.waitForTimeout(150); over(await p.evaluate(() => window.__hodina.model.natoceni()) < 0.01, 'Narovnat nevrátí pohled');
    await konec();
  },

  async osciloskop() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, OSC); let g = await cti(p, '#obr-osc'); over(!g.bod && !g.T && !g.ef.length, 'značky v grafu jsou vidět dřív, než se odkryjí');
    await dal(p, 1); g = await cti(p, '#obr-osc'); over(g.bod && !g.T && !g.ef.length, 'první krok má ukázat jen okamžitou hodnotu'); await dal(p, 3); await p.focus('#cas');
    for (const um of [10, 20, 30]) for (const f of [25, 50, 100]) {
      await nastav(p, 'osciloskop', 'um', um); await nastav(p, 'osciloskop', 'f', f); g = await cti(p, '#obr-osc'); const T = 1000 / f, kde = `${um} V, ${f} Hz`;
      over(g.body.length > 200 && g.body.every(([t, u]) => blizko(u, um * Math.sin((2 * Math.PI * t) / T), 0.25)), `křivka neodpovídá ${kde}`);
      over(g.T && blizko(g.T[1] - g.T[0], T, 0.05) && blizko(g.T[0], T / 4, 0.05) && g.sip && blizko(g.sip[0], g.T[0], 0.05) && blizko(g.sip[1], g.T[1], 0.05) && g.popisky.includes(`${T} ms`), `značka periody při ${kde}: ${g.T}`); over(g.ef.length === 1 && blizko(g.ef[0], stejne(um), 0.05) && g.vlevo.includes(`${stejne(um)} V`), `čára efektivní hodnoty při ${kde}: ${g.ef}`);
      over(await text(p, '#h-um') === `${um} V` && await text(p, '#h-T') === `${T} ms` && await text(p, '#h-Ts') === `${String(T / 1000).replace('.', ',')} s` && await text(p, '#h-f') === `${f} Hz` && await text(p, '#h-U') === `${stejne(um)} V`, `údaje při ${kde}: ${await text(p, '.veliciny')}`);
      for (const t of [2, 7.5, 13, 31]) { await p.evaluate((x) => { const e = document.getElementById('cas'); e.value = x; e.dispatchEvent(new Event('input')); }, t); g = await cti(p, '#obr-osc'); const u = um * Math.sin((2 * Math.PI * t) / T), z = (+u.toFixed(1) || 0).toLocaleString('cs-CZ').replace('-', '−'); over(blizko(g.bod[0], t, 0.03) && blizko(g.bod[1], u, 0.05) && await text(p, '#h-u') === `${z} V`, `okamžitá hodnota v ${t} ms při ${kde}: ${await text(p, '#h-u')}, má být ${z} V`); }
    }
    // spuštění: 250krát zpomalené, na konci se zastaví, znovu začne od nuly
    const cas = () => p.evaluate(() => window.__hodina.stav.t * 1000), nast = (x) => p.evaluate((x) => { const e = document.getElementById('cas'); e.value = x; e.dispatchEvent(new Event('input')); }, x);
    await nast(5); const c0 = await cas(); await p.waitForTimeout(300); over(await cas() === c0, 'bod se hýbe sám od sebe'); await p.click('#spust'); const a = await cas(), ta = Date.now(); await p.waitForTimeout(1500); const b = await cas(), tb = Date.now(); over(blizko((b - a) / (tb - ta), 1 / 250, 0.0012), `za ${tb - ta} ms uběhlo ${(b - a).toFixed(2)} ms, má být 250krát míň`); over(await text(p, '#spust-text') === 'Zastavit', 'tlačítko má nabízet Zastavit');
    await p.click('#spust'); const c = await cas(); await p.waitForTimeout(300); over(await cas() === c, 'Zastavit nezastaví'); await nast(39); await p.click('#spust'); await p.waitForFunction(() => document.getElementById('spust-text').textContent === 'Spustit'); over(await cas() === 40, 'na konci se má zastavit'); await p.click('#spust'); await p.waitForTimeout(300); over(await cas() < 10, 'po konci má začít od nuly');
    await jdi(p, SIT); const d = await cas(); await p.waitForTimeout(300); over(await cas() === d, 'čas běží i na jiné obrazovce'); await konec();
  },

  async pokus() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, POKUS); over((await model(p)).rezim === 'porovnani' && await p.inputValue('#uss') === '10', 'začátek pokusu'); await p.focus('#uss');
    for (const um of [10, 20, 30]) {
      await nastav(p, 'porovnani', 'um', um); await p.focus('#uss'); await p.keyboard.press('Home'); let shod = [];
      for (let u = 0; u <= 30; u++) { if (u) await p.keyboard.press('ArrowRight'); await p.waitForTimeout(60); const j = (await model(p)).jas, v = await text(p, '#verdikt'), P = (u * u) / prumer(um); over(await text(p, '#uss-h') === `${u} V` && (u ? Math.sign(j.P - j.L) === Math.sign(P - 1) : j.P === 0), `${u} V proti ${um} V: jas ${j.L} a ${j.P}`); if (v === 'stejně') { shod.push(u); over(blizko(j.P / j.L, 1, 0.02), `„stejně“, ale jas je ${j.L} a ${j.P}`); } }
      over(shod.join() === String(stejne(um)), `při maximu ${um} V svítí stejně při ${shod} V, má být ${stejne(um)} V`);
    }
    await p.evaluate(() => document.activeElement.blur()); await dal(p, 1); over(await p.inputValue('#uss') === '21' && await text(p, '#verdikt') === 'stejně' && /při 21 V\. Voltmetr vlevo ukáže také 21 V/.test(await text(p, '.vysledek')), `odkrytí výsledku: ${await text(p, '.vysledek')}`);
    await nastav(p, 'porovnani', 'um', 20); over(/při 14 V/.test(await text(p, '.vysledek')) && await p.locator('.stitek:visible').allTextContents().then((t) => t.join().replace(/\u00a0/g, ' ')) === 'střídavé, maximum 20 V,stejnosměrné 21 V', 'popisky se mají měnit s nastavením'); await konec();
  },

  // kopce nad polovinou výkonu po překlopení zakryjí celé údolí a nic navíc
  async vykon() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, PROC); over(await p.locator('#obr-proc .vykon').count() === 0, 'výkon je vidět dřív, než se odkryje'); await dal(p, 1);
    const zakryto = () => p.evaluate(() => { const s = document.querySelector('#obr-proc svg'), m = s.getScreenCTM(), c = s.querySelector('.vykon'), body = c.getAttribute('d').match(/-?[\d.]+ -?[\d.]+/g).map((q) => q.split(' ').map(Number)), y0 = Math.max(...body.map((b) => b[1])), y1 = Math.min(...body.map((b) => b[1])), pul = (y0 + y1) / 2; return body.filter(([, y]) => Math.abs(y - pul) > 25).map(([x, y]) => { const q = new DOMPoint(x < 152 ? 154 : x > 798 ? 796 : x, (y + pul) / 2).matrixTransform(m); return { kopec: y < pul, je: document.elementsFromPoint(q.x, q.y).some((e) => e.getAttribute('fill') === 'var(--prim)' || e.parentElement?.getAttribute('fill') === 'var(--prim)') }; }); });
    let z = await zakryto(); over(z.length > 150 && z.every((q) => q.je === q.kopec), 'před překlopením mají být vybarvené kopce'); await dal(p, 1); await p.waitForTimeout(2600); z = await zakryto(); over(z.every((q) => q.je === !q.kopec), `po překlopení mají být plná údolí a prázdné kopce, neplatí v ${z.filter((q) => q.je === q.kopec).length} z ${z.length} míst`);
    const t = await p.locator('#obr-proc .kopce').evaluate((e) => { e.dataset.x = 1; return 1; }); await dal(p, 2); over(t && await p.locator('#obr-proc .kopce[data-x]').count() === 1, 'překlopení se přehraje znovu při dalším kroku'); const v = await text(p, '#proc .bok'); over(/30² : 2 = 450/.test(v) && 30 ** 2 / 2 === 450 && /√450 ≐ 21,2 V/.test(v) && Math.sqrt(450).toFixed(1) === '21.2' && /0,707/.test(v) && Math.SQRT1_2.toFixed(3) === '0.707', `výpočet: ${v}`); await konec();
  },

  async cisla() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, SIT); let g = await cti(p, '#obr-sit'); over(g.vlevo.join() === '230 V,0' && !g.T, `na začátku má graf ukázat jen 230 V: ${g.vlevo}`); await dal(p, 3); g = await cti(p, '#obr-sit');
    over(g.vlevo.join() === '325 V,−325 V,230 V,0' && g.body.every(([t, u]) => blizko(u, 325 * Math.sin((2 * Math.PI * t) / 20), 2)) && blizko(g.T[1] - g.T[0], 20, 0.05) && blizko(g.ef[0], 230, 1), `graf zásuvky: ${g.vlevo}`); let v = await text(p, '#sit .vypocet');
    over(/230 V : 0,7 ≐ 329 V/.test(v) && Math.round(230 / 0.7) === 329 && /√2 · 230 V ≐ 325 V/.test(v) && /1 : 0,02 s = 50 Hz/.test(v), `výpočet k zásuvce: ${v}`);
    await jdi(p, HISTORIE); await dal(p, 3); v = (await text(p, '#historie .vypocet')) + (await p.locator('#obr-historie text').allTextContents()).join(' ').replace(/\u00a0/g, ' '); over(/16,7 A/.test(v) && /8,7 A/.test(v) && (2000 / 120).toFixed(1) === '16.7' && (2000 / 230).toFixed(1) === '8.7' && /asi 3,7krát menší/.test(v) && ((230 / 120) ** 2).toFixed(1) === '3.7', `konvice: ${v}`);
    const sirky = await p.locator('#obr-historie path[stroke="var(--proud)"]').evaluateAll((e) => e.map((q) => +q.getAttribute('stroke-width'))); over(blizko(sirky[0] / sirky[1], 230 / 120, 0.02), 'tloušťka čar neodpovídá proudu');
    // odpovědi podle Vojtova řešení listu 7
    const ma = { [LIST]: [['maximální', 'efektivní', 'okamžité'], ['0,7', '329 V', '325 V'], ['T = 0,5 s', '= 2 Hz', 'T = 0,2 s', '= 5 Hz'], ['227,5 V', '230 V', '50 Hz', '0,02 s', 'zásuvce'], ['220 V', '120 V', '230 V', 'menší proud', 'ztráty jsou menší', 'tenčí']], [LIST2]: [['sinusoida', 'maxima', 'změní směr', 'periodou'], ['Počet period', 'hertz'], ['stejnosměrného', 'stejné teplo', 'efektivní'], ['230 V', '325 V', '50 Hz', '20 ms'], ['85,7 V', '0,05 s', '50 ms'], ['42 mA'], ['50 V'], ['0,025 s', '25 ms', '214,3 V']] };
    for (const [n, seznam] of Object.entries(ma)) { const id = n == LIST ? 'list' : 'list2'; await jdi(p, +n); over(await p.locator(`#${id} .otazky button`).count() === seznam.length, 'počet otázek'); for (const [i, slova] of seznam.entries()) { await p.click(`#${id} .otazky button:nth-child(${i + 1})`); const pred = await text(p, `#${id} .text`); await p.click(`#${id} .odpoved > button`); const t = await text(p, `#${id} .text`); over(slova.every((s) => t.includes(s)), `${id}, otázka ${i + 1}: chybí ${slova.filter((s) => !t.includes(s))}`); over(!slova.slice(0, 1).some((s) => pred.includes(s)), `${id}, otázka ${i + 1}: odpověď je vidět předem`); } }
    await p.click('#list2 .otazky button:nth-child(5)'); g = await cti(p, '#list2 .text'); over(g.vlevo.join() === '85,7 V,−85,7 V,60 V,0' && blizko(g.T[1] - g.T[0], 50, 0.1) && blizko(Math.max(...g.body.map((b) => b[1])), 60 / 0.7, 0.3), `graf 60 V, 20 Hz: ${g.vlevo}`);
    await p.click('#list2 .otazky button:nth-child(8)'); g = await cti(p, '#list2 .text'); over(g.vlevo.join() === '214,3 V,−214,3 V,150 V,0' && blizko(g.T[1] - g.T[0], 25, 0.1), `graf 150 V, 40 Hz: ${g.vlevo}`);
    // v úloze 3 jsou v grafech periody 0,5 s a 0,2 s
    await jdi(p, LIST); await p.click('#list .otazky button:nth-child(3)'); const per = await p.locator('#list .dvojice svg').evaluateAll((s) => s.map((q) => { const t = [...q.querySelectorAll('text')].filter((e) => /^[\d,]+(\u00a0s)?$/.test(e.textContent) && e.getAttribute('text-anchor') === 'middle').map((e) => [+e.getAttribute('x'), +e.textContent.replace(',', '.').replace(/[^\d.]/g, '')]), k = (t[t.length - 1][1] - t[0][1]) / (t[t.length - 1][0] - t[0][0]), b = q.querySelector('.krivka').getAttribute('d').match(/-?[\d.]+ -?[\d.]+/g).map((e) => e.split(' ').map(Number)), m = Math.min(...b.map((e) => e[1])), v = b.filter((e) => e[1] < m + 1).map((e) => e[0]); return (v[v.length - 1] - v[0]) * k; })); over(blizko(per[0], 0.5, 0.04) && blizko(per[1], 0.2, 0.02), `periody v úloze 3: ${per}`);
    // v příkladech se hledaná hodnota v grafu objeví až s výpočtem
    await jdi(p, PRIKLADY); const gr = () => p.locator('#priklady .obrazek text').allTextContents().then((t) => t.join(' ').replace(/\u00a0/g, ' ')); over(/\?/.test(await gr()) && !/329/.test(await gr()), 'graf prozrazuje výsledek'); await dal(p, 3); over(/329 V/.test(await gr()) && !/\?/.test(await gr()), 'výsledek se do grafu nedoplnil');
    for (const n of [1, OSC, PROC, SIT, ZAPIS]) { await jdi(p, n); for (let i = 0; i < 5 && await p.textContent('#dal-text') === 'Ukázat'; i++) await dal(p, 1); const v = await p.evaluate(naCare); over(v.length === 0, `obrazovka ${n}: text na čáře grafu: ${v}`); } await konec();
  },

  async nahrada() {
    let { p, konec } = await otevri(1280, 720, { klid: true, pred: () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; } });
    for (const [n, slova] of [[MODEL, ['21 V', '0,6 A']], [POKUS, ['maximum 30 V', '10 V']]]) { await jdi(p, n); over(await p.locator('#nahrada .nahradni').isVisible(), 'bez WebGL chybí náhradní kresba'); const t = (await p.locator('#nahrada text').allTextContents()).join(' ').replace(/\u00a0/g, ' '); over(slova.every((s) => t.includes(s)), `bez WebGL chybí údaje: ${t}`); const v = (await p.evaluate(zmer)).vady; over(v.length === 0, `bez WebGL, obrazovka ${n}: ${v.slice(0, 2)}`); }
    chyby.splice(0, chyby.length, ...chyby.filter((c) => !/WebGL/i.test(c))); await konec();
    ({ p, konec } = await otevri(1280, 720, { klid: true })); await jdi(p, PROC); await dal(p, 2); over(await p.locator('.kopce').evaluate((e) => getComputedStyle(e).animationName) === 'none', 'při omezeném pohybu se kopce nemají hýbat'); await konec();
  },
};

async function pruchod(w, h) {
  const { p, konec } = await otevri(w, h);
  const r = await projdi(p, w, h, { casti: 11, stavy: {
    async model(kontrola) { for (const um of [10, 20, 30]) { await nastav(p, 'model', 'um', um); await kontrola(`model, ${um} V`); } },
    async osciloskop(kontrola) { await dal(p, 4); for (const um of [10, 20, 30]) for (const f of [25, 50, 100]) { await nastav(p, 'osciloskop', 'um', um); await nastav(p, 'osciloskop', 'f', f); await kontrola(`osciloskop, ${um} V, ${f} Hz`); } await nastav(p, 'osciloskop', 'f', 50); },
    async porovnani(kontrola) { for (const um of [10, 30]) { await nastav(p, 'porovnani', 'um', um); await kontrola(`pokus, ${um} V`); } },
    async priklady(kontrola) { for (let i = 0; i < 14; i++) { await p.click('.novy'); await kontrola('náhodný příklad'); await dal(p, 3); await kontrola('náhodný příklad s výpočtem'); } await p.click('.cisla button'); },
  } });
  over(r.kroku > 45 && r.kroku < 90, `kroků ${r.kroku}`);
  await p.click('#kolikata'); over(await p.locator('#obsah button').count() === 11, 'obsah má 11 položek'); const v = (await p.evaluate(zmer)).vady; over(v.length === 0 || v.every((x) => /přes sebe/.test(x)), `otevřený obsah: ${v.slice(0, 2)}`);
  r.hotovo(); await konec();
}

spust({ vypocty, chovani, pruchod });
