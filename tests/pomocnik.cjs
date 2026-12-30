// Společná část kontrol: otevření hodiny v prohlížeči, měření obrazovky a souběžné spouštění částí.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const { DATA } = require('./odpovedi.cjs');
const KOREN = process.env.KOREN || path.join(__dirname, '..');
const [,, cast, arg] = process.argv, hodina = path.basename(process.argv[1], '.cjs');
const pocet = { ok: 0 }, vady = [];
const over = (podm, popis) => { if (podm) pocet.ok++; else vady.push(popis); };

// ---------- prohlížeč ----------
const TYP = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' };
const chyby = [], cizi = [], DB = 'https://ovajoalbyofenjbbyhcy.supabase.co';
// Hodina se zkouší jako na učitelově zařízení, tedy s odemčenými odpověďmi; `zamceno` ji otevře tak, jak ji vidí všichni ostatní.
async function otevri(w, h, { pred, klid, dotyk, zamceno, databaze, cesta = `${hodina}/` } = {}) {
  const srv = http.createServer((q, r) => { let p = path.join(KOREN, decodeURI(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (e, d) => { r.writeHead(e ? 404 : 200, { 'Content-Type': TYP[path.extname(p)] || 'application/octet-stream' }); r.end(d); }); });
  await new Promise((r) => srv.listen(0, r));
  const zaklad = `http://localhost:${srv.address().port}`;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await (await b.newContext({ viewport: { width: w, height: h }, reducedMotion: klid ? 'reduce' : 'no-preference', hasTouch: !!dotyk })).newPage();
  const kde = cesta.split('/')[0]; if (!zamceno && DATA[kde]) { const { VERZE } = await import(path.join(KOREN, 'spolecne/kod/odpovedi.js')); await p.addInitScript((t) => { try { localStorage.setItem('FYZIKA_ODPOVEDI', t); } catch { /* prázdná stránka úložiště nemá */ } }, JSON.stringify({ klic: 'zkouska', verze: VERZE, data: { [kde]: DATA[kde] } })); }
  if (pred) await p.addInitScript(pred);
  p.on('pageerror', (e) => chyby.push(e.message));
  p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GL Driver|GPU stall/.test(m.text())) chyby.push(m.text()); });
  p.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('favicon')) chyby.push(`${r.status()} ${r.url()}`); });
  if (databaze) await p.route(`${DB}/**`, databaze); // napodobená databáze, jinak se na ni nesmí nic poslat
  p.on('request', (r) => { if (databaze && r.url().startsWith(DB)) return; if (!r.url().startsWith(zaklad) && !/^(data|blob):/.test(r.url())) cizi.push(r.url()); });
  await p.goto(`${zaklad}/${cesta}`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  return { p, konec: async () => { await b.close(); srv.close(); } };
}

// co je na obrazovce špatně: text mimo obraz, texty přes sebe, malé písmo, malá tlačítka
const zmer = () => {
  const W = innerWidth, H = innerHeight, vady = [], radky = [], videt = (e) => e.checkVisibility({ visibilityProperty: true });
  const oblast = document.querySelector('.cast.je') || document.querySelector('main');
  let nejmensi = Infinity;
  for (const koren of [document.querySelector('header'), oblast]) {
    const w = document.createTreeWalker(koren, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode, e = n.parentElement;
      if (!n.data.trim() || !videt(e)) continue;
      const osamele = !e.closest('header, svg') && n.data.match(/(?:^|(?<!\d)[\s(])([aiouksvz]) (?=\p{L})[^.]{0,15}/iu); if (osamele) vady.push(`chybí pevná mezera: „${osamele[0].trim()}“`);
      const odtrzena = !e.closest('svg') && n.data.match(/\d (?:[mk]?[VAWsg]|k?Hz|Ω|%)(?!\p{L})/u); if (odtrzena) vady.push(`chybí pevná mezera před jednotkou: „${odtrzena[0]}“`);
      const tisice = !e.closest('svg') && n.data.match(/\d \d{3}(?!\d)/); if (tisice) vady.push(`chybí pevná mezera uvnitř čísla: „${tisice[0]}“`);
      const r = document.createRange(); r.selectNodeContents(n);
      const svg = e.closest('svg'), px = parseFloat(getComputedStyle(e).fontSize) * (svg ? Math.hypot(e.closest('text').getScreenCTM().a, e.closest('text').getScreenCTM().b) : 1);
      if (!e.closest('sub') && !/^\d$/.test(n.data)) nejmensi = Math.min(nejmensi, px);
      const blok = e.closest('text, .vzorec, .radek, .zl, .stitek, .napeti, p, li, dt, dd, h1, h2, button, label, output') || e;
      for (const q of r.getClientRects()) if (q.width > 1) radky.push({ blok, t: n.data.trim().slice(0, 30), l: q.left, r: q.right, o: q.top + q.height * 0.22, d: q.bottom - q.height * 0.22 });
    }
  }
  for (const x of radky) { const q = document.elementFromPoint((x.l + x.r) / 2, (x.o + x.d) / 2); if (q && getComputedStyle(x.blok).pointerEvents !== 'none' && !q.closest('svg, #obsah') && !x.blok.closest('svg') && !q.contains(x.blok) && !x.blok.contains(q)) vady.push(`text je zakrytý: „${x.t}“ pod ${q.tagName} ${q.className || q.id}`); }
  for (const b of document.querySelectorAll('header button, header a, .cast.je button')) if (videt(b) && !b.closest('#obsah')) { const q = b.getBoundingClientRect(); for (const x of radky) { const v = (x.d - x.o) * 0.2; if (!b.contains(x.blok) && !x.blok.contains(b) && Math.min(x.r, q.right) - Math.max(x.l, q.left) > 2 && Math.min(x.d + v, q.bottom) - Math.max(x.o - v, q.top) > 2) vady.push(`tlačítko překrývá text: „${x.t}“ × „${b.textContent.trim()}“`); } }
  for (const x of radky) if (x.l < -1 || x.r > W + 1 || x.o < 0 || x.d > H) vady.push(`text mimo obraz: „${x.t}“`);
  for (let i = 0; i < radky.length; i++) for (let j = i + 1; j < radky.length; j++) {
    const a = radky[i], b = radky[j];
    if (a.blok === b.blok || a.blok.contains(b.blok) || b.blok.contains(a.blok)) continue;
    if (Math.min(a.r, b.r) - Math.max(a.l, b.l) > 2 && Math.min(a.d, b.d) - Math.max(a.o, b.o) > 2) vady.push(`texty přes sebe: „${a.t}“ × „${b.t}“`);
  }
  for (const svg of oblast.querySelectorAll('svg')) if (videt(svg)) { const o = svg.getBoundingClientRect(); for (const t of svg.querySelectorAll('text')) if (videt(t)) { const q = t.getBoundingClientRect(); if (q.left < o.left - 1 || q.right > o.right + 1 || q.top + (/^[+−]$/.test(t.textContent) ? q.height * 0.25 : 0) < o.top - 3 * Math.max(1, innerWidth / 1920) || q.bottom - q.height * (/[,;()gjpqyQ]/.test(t.textContent) ? 0.06 : 0.2) > o.bottom + 1) vady.push(`popisek uříznutý okrajem kresby: „${t.textContent}“`); } }
  for (const x of radky) { const b = x.blok.closest('button, li a, li b, .karta, .zlute, .otazka, .video-tip, .platno-videa'), q = b?.getBoundingClientRect(), m = (x.d - x.o) / 2; if (q && (x.l < q.left + 2 || x.r > q.right - 2 || x.o < q.top + m || x.d > q.bottom - m)) vady.push(`text přetéká z rámečku: „${x.t}“`); }
  const scena = document.getElementById('scena');
  if (oblast.contains(scena)) { const o = scena.getBoundingClientRect(); for (const e of scena.querySelectorAll('[data-kotva]')) if (videt(e)) { const q = e.getBoundingClientRect(); if (q.left < o.left || q.right > o.right || q.top < o.top || q.bottom > o.bottom) vady.push(`popisek modelu mimo rám: „${e.textContent}“`); } }
  for (const e of document.querySelectorAll('header button, header a, .cast.je button, .cast.je input, main li a')) if (videt(e)) { const q = e.getBoundingClientRect(); if ((q.height < 43.9 || q.width < 43.9) && !(innerHeight <= 760 && matchMedia('(pointer: fine)').matches && q.height > 24 && q.width > 32)) vady.push(`malá dotyková plocha ${q.width.toFixed(0)}×${q.height.toFixed(0)}: ${e.textContent || e.id}`); if (e.scrollWidth > e.clientWidth + 1) vady.push(`text přetéká z tlačítka: ${e.textContent}`); }
  const m = document.querySelector('main').getBoundingClientRect();
  for (const e of oblast.querySelectorAll('*')) if (!e.closest('svg') && videt(e)) { const q = e.getBoundingClientRect(); if (q.bottom > m.bottom + 1.5 || q.right > m.right + 1.5 && !e.closest('#scena')) { vady.push(`přetéká z obrazovky: ${e.tagName} ${e.className || e.id}`); break; } }
  return { vady, nejmensi: nejmensi / H, id: oblast.id, tl: document.getElementById('dal-text')?.textContent, konec: document.getElementById('dal')?.disabled };
};

// text v grafu nesmí ležet na čáře (měří se body podél všech čar)
const naCare = () => [...document.querySelectorAll('.cast.je svg.prubeh')].flatMap((s) => { const m = s.getScreenCTM(), body = [...s.querySelectorAll('path')].filter((c) => !c.closest('.kopce, clipPath')).flatMap((c) => { const d = c.getTotalLength(); return Array.from({ length: Math.ceil(d / 3) + 1 }, (_, i) => c.getPointAtLength(i * 3).matrixTransform(m)); }); return [...s.querySelectorAll('text')].filter((x) => { const q = x.getBoundingClientRect(), o = q.height * 0.2; return body.some((b) => b.x > q.left && b.x < q.right && b.y > q.top + o && b.y < q.bottom - o); }).map((x) => x.textContent); });

// Průchod celou hodinou šipkou tam a zpátky. `stavy` pro jednotlivé obrazovky vyvolají zvláštní stavy.
async function projdi(p, w, h, { casti, stavy = {}, cekat = [] }) {
  const videne = new Set(); let kroku = 0, nejmensi = 1;
  const kontrola = async (kde) => { const m = await p.evaluate(zmer); nejmensi = Math.min(nejmensi, m.nejmensi); over(m.vady.length === 0, `${w}×${h} ${kde}: ${m.vady.slice(0, 3).join(' | ')}`); return m; };
  for (; kroku < 150; kroku++) {
    const m = await kontrola(`krok ${kroku}`);
    if (!videne.has(m.id)) { videne.add(m.id); await stavy[m.id]?.(kontrola); }
    if (m.konec) break;
    await p.keyboard.press('ArrowRight'); if (cekat.includes(m.id)) await p.waitForTimeout(60);
    await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))); // popisky se s modelem překreslují až v dalším snímku
  }
  over(videne.size === casti, `prošlo se ${videne.size} částí z ${casti}`);
  let zpet = 0; while (!(await p.isDisabled('#zpet')) && zpet < 200) { await p.keyboard.press('ArrowLeft'); zpet++; }
  return { kroku, zpet, kontrola, hotovo() {
    if (w * 9 >= h * 16 - 9) over(nejmensi >= 0.022, `${w}×${h}: nejmenší písmo ${(nejmensi * 100).toFixed(2)} % výšky, na projektoru 16 : 9 má být aspoň 2,2 %`);
    console.log(`  ${w}×${h}: ${kroku} kroků, nejmenší písmo ${(nejmensi * 100).toFixed(2)} % výšky`);
  } };
}

// sestavený soubor musí odpovídat zdrojovému kódu
async function sestaveno(co = hodina) {
  const { sestav, soubory } = require('../sestav.cjs'), r = await sestav(co, false);
  over(r.outputFiles[0].text === fs.readFileSync(soubory(co)[1], 'utf8'), `${co}: skript není sestavený z aktuálního kódu, spusť npm run sestav`);
}

const VELIKOSTI = ['1920x1080', '1366x768', '1280x800', '1024x768', '1180x820', '1366x1024'];
function spust({ vypocty, chovani, pruchod }) {
  (async () => {
  if (!cast) { // vše vedle sebe, ale nejvýš tolik částí naráz, kolik má počítač jader
    const { spawn } = require('child_process');
    const casti = [['vypocty'], ...Object.keys(chovani).map((k) => ['chovani', k]), ...VELIKOSTI.map((v) => ['pruchod', v])];
    const beh = (a) => new Promise((r) => { let t = ''; const c = spawn(process.execPath, [process.argv[1], ...a], { env: process.env }); c.stdout.on('data', (d) => { t += d; }); c.stderr.on('data', (d) => { t += d; }); c.on('close', (k) => { process.stdout.write(t); r(k); }); });
    const kody = [], fronta = [...casti]; await Promise.all(Array.from({ length: require('os').cpus().length }, async () => { while (fronta.length) kody.push(await beh(fronta.shift())); }));
    const spatne = kody.filter((k) => k !== 0).length + casti.length - kody.length; console.log(`${hodina}: ${spatne ? `NEPROŠLO ${spatne} z ${casti.length} částí` : `prošlo všech ${casti.length} částí`}`); process.exit(spatne ? 1 : 0);
  }
  if (cast === 'vypocty') await vypocty(); else if (cast === 'chovani') await chovani[arg](); else await pruchod(...arg.split('x').map(Number));
  if (cast !== 'vypocty') { over(chyby.length === 0, `chyby v konzoli: ${chyby.slice(0, 3).join(' | ')}`); over(cizi.length === 0, `požadavky na cizí servery: ${cizi.slice(0, 3)}`); }
  console.log(`${cast} ${arg || ''}: ${pocet.ok} z ${pocet.ok + vady.length} prošlo`); const druhy = new Map(); for (const v of vady) druhy.set(v.replace(/^\S+ (krok \d+|[^:]+): /, ''), v);
  for (const v of [...druhy.values()].slice(0, 6)) console.log('  ✗', v);
  process.exit(vady.length || !pocet.ok ? 1 : 0);
})().catch((e) => { console.log(cast, arg || '', 'SPADLO', e.message.slice(0, 400)); process.exit(1); });
}
// n je pořadí obrazovky bez té s videem, ta je ve všech hodinách navíc
const jdi = async (p, n) => { const v = await p.evaluate(() => [...document.querySelectorAll('.cast')].findIndex((c) => c.id === 'video') + 1); await p.click('#kolikata'); await p.click(`#obsah button:nth-child(${v && n >= v ? n + 1 : n})`); await p.waitForTimeout(200); };
module.exports = { jdi, KOREN, over, otevri, zmer, naCare, chyby, cizi, projdi, sestaveno, spust };
