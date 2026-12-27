// Kontrola hodiny Transformátor. Spuštění: npm test
// Části běží souběžně: výpočty | průchod po obrazovkách v jedné velikosti | chování modelu a ovládání
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const KOREN = process.env.KOREN || path.join(__dirname, '..');
const [,, cast, arg] = process.argv;
let ok = 0; const vady = [];
const over = (podm, popis) => { if (podm) ok++; else vady.push(popis); };
const blizko = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));

// ---------- výpočty: výsledky opsané z řešení listu 9, ne z programu ----------
const LIST9 = ['= 120\u00a0V', '= 27\u00a0z', '≐ 0,026', '= 30\u00a0z', '≐ 0,018', '= 80\u00a0z', '= 1\u00a0500\u00a0z', '= 66\u00a0V', '= 0,44\u00a0V', '= 200\u00a0V', '≐ 333,3\u00a0z ≐ 333\u00a0z', '= 24\u00a0V'];
async function vypocty() {
  const p = await import(path.join(KOREN, 'transformator/kod/priklady.js'));
  over(p.LIST.length === 12, 'list 9 má mít 12 příkladů');
  p.LIST.forEach((z, i) => over(p.reseni(z).text === LIST9[i], `příklad ${i + 1}: vyšlo „${p.reseni(z).text}“, v řešení je „${LIST9[i]}“`));
  const druhy = new Set();
  for (let i = 0; i < 3000; i++) {
    const z = p.nahodny(), r = p.reseni(z), v = { ...z, [z.co]: r.x };
    druhy.add(z.co);
    // vztah U2 : U1 = N2 : N1 ověřený násobením do kříže
    const plati = z.co === 'p' ? blizko(v.p * v.U1, v.U2) : blizko(v.U2 * v.N1, v.U1 * v.N2);
    const cele = z.co === 'p' ? blizko(Math.round(r.x * 100), r.x * 100) : Number.isInteger(r.x);
    over(plati && cele && r.text.startsWith('='), `náhodný příklad ${JSON.stringify(z)} → ${r.text}`);
    const vic = z.co === 'p' ? z.U2 > z.U1 : v.N2 > v.N1, slovo = { U2: vic ? 'vyjde větší' : 'vyjde menší', U1: vic ? 'vyjde menší' : 'vyjde větší', N2: vic ? 'víc závitů' : 'méně závitů', N1: vic ? 'méně závitů' : 'víc závitů', p: vic ? 'vyjde větší' : 'vyjde menší' }[z.co];
    const duvod = z.co === 'U2' ? `má ${vic ? 'víc' : 'méně'} závitů než primární` : z.co === 'U1' ? `má ${vic ? 'méně' : 'víc'} závitů než sekundární` : `Výstupní napětí je ${vic ? 'větší' : 'menší'} než vstupní`;
    over(r.smer.includes(slovo) && r.smer.includes(duvod), `nápověda ukazuje opačným směrem: ${JSON.stringify(z)}`);
  }
  over(druhy.size === 5, 'náhodné příklady mají hledat všech 5 veličin');
}

// ---------- prohlížeč ----------
const TYP = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2' };
const chyby = [], cizi = [];
async function otevri(w, h, { pred, klid } = {}) {
  const srv = http.createServer((q, r) => { let p = path.join(KOREN, decodeURI(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (e, d) => { r.writeHead(e ? 404 : 200, { 'Content-Type': TYP[path.extname(p)] || 'application/octet-stream' }); r.end(d); }); });
  await new Promise((r) => srv.listen(0, r));
  const zaklad = `http://localhost:${srv.address().port}`;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: klid ? 'reduce' : 'no-preference' });
  if (pred) await p.addInitScript(pred);
  p.on('pageerror', (e) => chyby.push(e.message));
  p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GL Driver|GPU stall/.test(m.text())) chyby.push(m.text()); });
  p.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('favicon')) chyby.push(`${r.status()} ${r.url()}`); });
  p.on('request', (r) => { if (!r.url().startsWith(zaklad) && !/^(data|blob):/.test(r.url())) cizi.push(r.url()); });
  await p.goto(`${zaklad}/transformator/`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  return { p, konec: async () => { await b.close(); srv.close(); } };
}

// co je na obrazovce špatně: text mimo obraz, texty přes sebe, malé písmo, malá tlačítka
const zmer = () => {
  const W = innerWidth, H = innerHeight, vady = [], radky = [], videt = (e) => e.checkVisibility({ visibilityProperty: true });
  const oblast = document.querySelector('.cast.je');
  let nejmensi = Infinity;
  for (const koren of [document.querySelector('header'), oblast]) {
    const w = document.createTreeWalker(koren, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode, e = n.parentElement;
      if (!n.data.trim() || !videt(e)) continue;
      const osamele = !e.closest('header, svg') && n.data.match(/(?:^|[\s(])([aiouksvz]) (?=\p{L})[^.]{0,15}/iu); if (osamele) vady.push(`chybí pevná mezera: „${osamele[0].trim()}“`);
      const r = document.createRange(); r.selectNodeContents(n);
      const svg = e.closest('svg'), px = parseFloat(getComputedStyle(e).fontSize) * (svg ? e.closest('text').getScreenCTM().a : 1);
      if (!e.closest('sub') && !/^\d$/.test(n.data)) nejmensi = Math.min(nejmensi, px);
      const blok = e.closest('text, .vzorec, .radek, .zl, .stitek, .napeti, p, li, dt, dd, h1, h2, button, label, output') || e;
      for (const q of r.getClientRects()) if (q.width > 1) radky.push({ blok, t: n.data.trim().slice(0, 30), l: q.left, r: q.right, o: q.top + q.height * 0.22, d: q.bottom - q.height * 0.22 });
    }
  }
  for (const x of radky) if (x.l < -1 || x.r > W + 1 || x.o < 0 || x.d > H) vady.push(`text mimo obraz: „${x.t}“`);
  for (let i = 0; i < radky.length; i++) for (let j = i + 1; j < radky.length; j++) {
    const a = radky[i], b = radky[j];
    if (a.blok === b.blok || a.blok.contains(b.blok) || b.blok.contains(a.blok)) continue;
    if (Math.min(a.r, b.r) - Math.max(a.l, b.l) > 2 && Math.min(a.d, b.d) - Math.max(a.o, b.o) > 2) vady.push(`texty přes sebe: „${a.t}“ × „${b.t}“`);
  }
  for (const svg of oblast.querySelectorAll('svg')) if (videt(svg)) { const o = svg.getBoundingClientRect(); for (const t of svg.querySelectorAll('text')) if (videt(t)) { const q = t.getBoundingClientRect(); if (q.left < o.left - 1 || q.right > o.right + 1 || q.top < o.top - 3) vady.push(`popisek uříznutý okrajem kresby: „${t.textContent}“`); } }
  const scena = document.getElementById('scena');
  if (oblast.contains(scena)) { const o = scena.getBoundingClientRect(); for (const e of scena.querySelectorAll('[data-kotva]')) if (videt(e)) { const q = e.getBoundingClientRect(); if (q.left < o.left || q.right > o.right || q.top < o.top || q.bottom > o.bottom) vady.push(`popisek modelu mimo rám: „${e.textContent}“`); } }
  for (const e of document.querySelectorAll('header button, .cast.je button, .cast.je input')) if (videt(e)) { const q = e.getBoundingClientRect(); if (q.height < 43.9 || q.width < 43.9) vady.push(`malá dotyková plocha ${q.width.toFixed(0)}×${q.height.toFixed(0)}: ${e.textContent || e.id}`); if (e.scrollWidth > e.clientWidth + 1) vady.push(`text přetéká z tlačítka: ${e.textContent}`); }
  const m = document.querySelector('main').getBoundingClientRect();
  for (const e of oblast.querySelectorAll('*')) if (!e.closest('svg') && videt(e)) { const q = e.getBoundingClientRect(); if (q.bottom > m.bottom + 1.5 || q.right > m.right + 1.5 && !e.closest('#scena')) { vady.push(`přetéká z obrazovky: ${e.tagName} ${e.className || e.id}`); break; } }
  return { vady, nejmensi: nejmensi / H, id: oblast.id, tl: document.getElementById('dal-text').textContent, konec: document.getElementById('dal').disabled };
};

async function pruchod(w, h) {
  const { p, konec } = await otevri(w, h);
  const videne = new Map(); let kroku = 0, nejmensi = 1;
  const kontrola = async (kde) => { const m = await p.evaluate(zmer); nejmensi = Math.min(nejmensi, m.nejmensi); over(m.vady.length === 0, `${w}×${h} ${kde}: ${m.vady.slice(0, 3).join(' | ')}`); return m; };
  // celá hodina šipkou doprava, na každé obrazovce i zvláštní stavy
  for (; kroku < 150; kroku++) {
    const m = await kontrola(`krok ${kroku}`);
    if (!videne.has(m.id)) {
      videne.set(m.id, kroku);
      if (m.id === 'model') { await p.click('#rozebrat'); await p.waitForFunction(() => window.__hodina.rozlozeno() === 1); await p.waitForTimeout(250); await kontrola('rozebraný model'); await p.click('#rozebrat'); await p.waitForFunction(() => window.__hodina.rozlozeno() === 0); }
      if (m.id === 'princip') { await p.click('[data-zdroj=ss]'); for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowRight'); await p.waitForTimeout(150); const s = await kontrola('baterie'); over(s.tl === 'Další', `${w}×${h} baterie: po třech krocích má být „Další“, je „${s.tl}“`); await p.click('[data-zdroj=st]'); }
      if (m.id === 'napeti') for (const [a, b, c] of [[100, 1200, 230], [1200, 100, 230], [900, 700, 220], [700, 700, 120]]) { await nastav(p, a, b, c); await kontrola(`závity ${a}/${b}/${c}`); }
      if (m.id === 'jadro') { await p.focus('#plechy'); await p.keyboard.press('End'); over(await p.locator('#rez rect').count() === 24, 'při 12 pleších má být 12 obdélníků a 12 vírů'); await p.evaluate(() => document.activeElement.blur()); }
    }
    if (m.konec) break;
    await p.keyboard.press('ArrowRight'); if (['model', 'princip', 'napeti'].includes(m.id)) await p.waitForTimeout(60);
  }
  over(videne.size === 9, `prošlo se ${videne.size} částí z 9`);
  over(kroku > 60 && kroku < 150, `kroků ${kroku}`);
  // a celou cestu zpátky
  let zpet = 0; while (!(await p.isDisabled('#zpet')) && zpet < 200) { await p.keyboard.press('ArrowLeft'); zpet++; }
  over(zpet === kroku, `tam ${kroku} kroků, zpátky ${zpet}`);
  over(await p.evaluate(() => document.querySelectorAll('[data-krok].odkryto').length) === 3, 'po návratu má zůstat odkryté jen to z baterie');
  // náhodné příklady a obsah
  await p.click('#kolikata'); over(await p.locator('#obsah button').count() === 9, 'obsah má 9 položek'); await p.click('#obsah button:nth-child(9)');
  for (let i = 0; i < 12; i++) { await p.click('.novy'); await kontrola('náhodný příklad'); for (let k = 0; k < 3; k++) await p.click(`.kroky li:nth-child(${k + 1}) button`); await kontrola('náhodný příklad s výsledkem'); }
  if (w * 9 >= h * 16 - 9) over(nejmensi >= 0.022, `${w}×${h}: nejmenší písmo ${(nejmensi * 100).toFixed(2)} % výšky, na projektoru 16 : 9 má být aspoň 2,2 %`);
  console.log(`  ${w}×${h}: ${kroku} kroků, nejmenší písmo ${(nejmensi * 100).toFixed(2)} % výšky`);
  await konec();
}
async function nastav(p, N1, N2, U1) {
  for (const [id, c] of [['N1', N1], ['N2', N2], ['U1', U1]]) {
    await p.focus(`#${id}`); await p.keyboard.press('Home');
    const krok = +(await p.getAttribute(`#${id}`, 'step')), min = +(await p.getAttribute(`#${id}`, 'min'));
    for (let i = 0; i < (c - min) / krok; i++) await p.keyboard.press('ArrowRight');
  }
  await p.evaluate(() => document.activeElement.blur()); await p.waitForTimeout(80);
}

async function chovani() {
  let { p, konec } = await otevri(1280, 720);
  const cislo = async (s) => +(await p.locator(s).first().textContent()).replace(/\s/g, '').replace(',', '.');
  const faze = () => p.evaluate(() => window.__hodina.faze());
  const jdi = async (n) => { await p.click('#kolikata'); await p.click(`#obsah button:nth-child(${n})`); await p.waitForTimeout(150); };

  // nic se nespustí samo; tlačítko spustí a zastaví; odchod z obrazovky zastaví
  await jdi(3); const f0 = await faze(); await p.waitForTimeout(500); over(await faze() === f0, 'animace běží sama od sebe');
  await p.click('#spust'); await p.waitForTimeout(600); over(await faze() > f0 + 0.05, 'Spustit nic neudělá');
  await p.click('#spust'); await p.waitForTimeout(100); const f1 = await faze(); await p.waitForTimeout(300); over(await faze() === f1, 'Zastavit nezastaví');
  await p.click('#spust'); await jdi(5); const f2 = await faze(); await p.waitForTimeout(300); over(await faze() === f2, 'animace běží i na jiné obrazovce');

  // fyzika modelu: směr vinutí z bodů drátu, pravidlo pravé ruky, soufáznost
  await jdi(3);
  const k = await p.evaluate(() => { const m = window.__hodina.model; m.pole(0.1, { proud: true }); return m.kontrola(); });
  const obeh = (body, stredX) => { let s = 0; for (let i = 1; i < body.length; i++) { const [x, , z] = body[i - 1], [x2, , z2] = body[i]; s += (z - 0) * (x2 - x) - (x - stredX) * (z2 - z); } return Math.sign(s); };
  // proud vtéká dole (šipka u dolní svorky doprava) a jde drátem nahoru; složka y součinu r × dl dává směr pole v noze
  const s1 = obeh(k.primarni, -1.5), s2 = obeh(k.sekundarni, 1.5);
  over(k.proudDole > 0 && k.proudNahore < 0, 'proud má dole vtékat a nahoře vytékat');
  over(s1 * k.proudDole === k.poleNahore, `pravidlo pravé ruky nesedí: vinutí ${s1}, pole v horní příčce ${k.poleNahore}`);
  over(s1 === -s2, 'cívky mají být navinuté zrcadlově, jinak nejsou napětí ve fázi');
  const k2 = await p.evaluate(() => { const m = window.__hodina.model; m.pole(0.1 + Math.PI, { proud: true }); return m.kontrola(); });
  over(k2.poleNahore === -k.poleNahore && k2.proudDole === -k.proudDole, 'po půl periodě se má otočit proud i pole');
  const rychlost = await p.evaluate(async () => { document.getElementById('spust').click(); await new Promise((r) => setTimeout(r, 300)); const a = window.__hodina.faze(), t = performance.now(); await new Promise((r) => setTimeout(r, 1500)); const v = (window.__hodina.faze() - a) / ((performance.now() - t) / 1000); document.getElementById('spust').click(); return (100 * Math.PI) / v; });
  over(rychlost > 170 && rychlost < 260, `popisek říká „asi 200krát“ zpomaleno, naměřeno ${rychlost.toFixed(0)}krát`);

  // posuvníky: zobrazené U2 a p přepočítané nezávisle
  await jdi(4);
  for (const [a, b, c] of [[100, 100, 10], [100, 1200, 230], [1200, 100, 230], [300, 1200, 30], [700, 300, 120], [1100, 200, 50], [200, 1000, 90]]) {
    await nastav(p, a, b, c);
    const u2 = (c * b) / a, pp = b / a, tol = (x) => (x >= 10 ? 0.0501 : x >= 1 ? 0.00501 : 0.000501);
    over(Math.abs(await cislo('.h-U2') - u2) <= tol(u2), `U2 pro ${a}/${b}/${c}`); over(Math.abs(await cislo('.h-p') - pp) <= tol(pp), `p pro ${a}/${b}`);
    const t = await p.textContent('#veta'); over(b === a ? /stejn/.test(t) : (b > a ? /větší/ : /menší/).test(t), `věta pro ${a}/${b}: ${t}`);
  }
  // posuvník po tažení myší pustí klávesnici, šipka zase listuje
  const r = await p.locator('#N1').boundingBox(); await p.mouse.move(r.x + r.width * 0.3, r.y + r.height / 2); await p.mouse.down(); await p.mouse.move(r.x + r.width * 0.6, r.y + r.height / 2); await p.mouse.up();
  await p.keyboard.press('ArrowRight'); over(await p.evaluate(() => document.querySelector('.cast.je').id) === 'jadro', 'po tažení posuvníku šipka nelistuje');
  // otočení modelu a Narovnat
  await jdi(2); const s = await p.locator('#platno').boundingBox(), sx = s.x + s.width / 2, sy = s.y + s.height / 2;
  await p.mouse.move(sx, sy); await p.mouse.down(); await p.mouse.move(sx + 250, sy, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(200);
  over(await p.evaluate(() => document.getElementById('scena').classList.contains('otoceno')), 'model se tažením neotočil');
  await p.click('#narovnat'); await p.waitForTimeout(200); over(!(await p.evaluate(() => document.getElementById('scena').classList.contains('otoceno'))), 'Narovnat nevrátí pohled');
  // baterie: na sekundární cívce nic
  await jdi(3); await p.click('[data-zdroj=ss]'); over(await cislo('#misto-princip .h-U2') === 0, 's baterií má být U2 = 0');
  await jdi(4); over(await cislo('.h-U2') === 120, 'po odchodu od baterie má být U2 zase 120 V');
  await konec();

  // bez WebGL a s omezeným pohybem
  ({ p, konec } = await otevri(1280, 720, { klid: true, pred: () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; } }));
  await p.click('#kolikata'); await p.click('#obsah button:nth-child(4)'); await nastav(p, 100, 200, 50);
  over(await p.locator('#nahrada .schema').isVisible(), 'bez WebGL chybí náhradní schéma'); over(await p.locator('#napeti output .h-U1').textContent() === '50', 'bez WebGL nefungují posuvníky');
  over((await p.evaluate(zmer)).vady.length === 0, `bez WebGL: ${(await p.evaluate(zmer)).vady}`);
  chyby.splice(0, chyby.length, ...chyby.filter((c) => !/WebGL/i.test(c)));
  await konec();
  ({ p, konec } = await otevri(1280, 720, { klid: true }));
  await p.click('#kolikata'); await p.click('#obsah button:nth-child(2)'); await p.click('#rozebrat'); over(await p.evaluate(() => window.__hodina.rozlozeno()) === 1, 'při omezeném pohybu se má model rozebrat hned');
  await konec();
}

(async () => {
  if (!cast) { // vše souběžně
    const { spawn } = require('child_process');
    const casti = [['vypocty'], ['chovani'], ...['1920x1080', '1366x768', '1280x800', '1024x768', '1180x820', '1366x1024'].map((v) => ['pruchod', v])];
    const kody = await Promise.all(casti.map((a) => new Promise((r) => { let t = ''; const c = spawn(process.execPath, [__filename, ...a], { env: process.env }); c.stdout.on('data', (d) => { t += d; }); c.stderr.on('data', (d) => { t += d; }); c.on('close', (k) => { process.stdout.write(t); r(k); }); })));
    const spatne = kody.filter(Boolean).length; console.log(spatne ? `NEPROŠLO: ${spatne} z ${casti.length} částí` : `Prošlo všech ${casti.length} částí`); process.exit(spatne ? 1 : 0);
  }
  if (cast === 'vypocty') await vypocty(); else if (cast === 'chovani') await chovani(); else await pruchod(...arg.split('x').map(Number));
  if (cast !== 'vypocty') { over(chyby.length === 0, `chyby v konzoli: ${chyby.slice(0, 3).join(' | ')}`); over(cizi.length === 0, `požadavky na cizí servery: ${cizi.slice(0, 3)}`); }
  console.log(`${cast} ${arg || ''}: ${ok} z ${ok + vady.length} prošlo`); const druhy = new Map(); for (const v of vady) druhy.set(v.replace(/^\S+ (krok \d+|[^:]+): /, ''), v);
  for (const v of [...druhy.values()].slice(0, 6)) console.log('  ✗', v);
  process.exit(vady.length || !ok ? 1 : 0);
})().catch((e) => { console.log(cast, arg || '', 'SPADLO', e.message.slice(0, 400)); process.exit(1); });
