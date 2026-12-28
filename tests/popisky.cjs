// Popisky u 3D modelů: na každé obrazovce s modelem projede všechny režimy a celou délku posuvníků.
// Popisky nesmí ležet přes sebe ani vylézt z rámu. Použití: node tests/popisky.cjs [hodina …]
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const KOREN = process.env.KOREN || path.join(__dirname, '..');
const maPopisky = fs.readdirSync(KOREN).filter((d) => { const f = path.join(KOREN, d, 'index.html'); return fs.existsSync(f) && fs.readFileSync(f, 'utf8').includes('data-kotva'); });
const hodiny = process.argv.length > 2 ? process.argv.slice(2) : maPopisky;
const TYP = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const vady = new Map(); let mereni = 0, obrazovek = 0;

const zmer = () => {
  const s = document.getElementById('scena'), o = s.getBoundingClientRect(), v = [];
  const b = [...s.querySelectorAll('[data-kotva]')].filter((e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && e.textContent.trim()).map((e) => ({ t: e.textContent.trim(), q: e.getBoundingClientRect() }));
  for (const x of b) if (x.q.left < o.left || x.q.right > o.right || x.q.top < o.top || x.q.bottom > o.bottom) v.push(`mimo rám: „${x.t}“`);
  for (let i = 0; i < b.length; i++) for (let j = i + 1; j < b.length; j++) { const p = b[i].q, q = b[j].q; if (Math.min(p.right, q.right) - Math.max(p.left, q.left) > 1 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > 1) v.push(`přes sebe: „${b[i].t}“ × „${b[j].t}“`); }
  return { v, n: b.length };
};

(async () => {
  const srv = http.createServer((q, r) => { let p = path.join(KOREN, decodeURI(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (e, d) => { r.writeHead(e ? 404 : 200, { 'Content-Type': TYP[path.extname(p)] || 'application/octet-stream' }); r.end(d); }); });
  await new Promise((r) => srv.listen(0, r));
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const h of hodiny) for (const [w, v] of [[1280, 720], [1024, 768]]) {
    const p = await b.newPage({ viewport: { width: w, height: v } });
    await p.goto(`http://localhost:${srv.address().port}/${h}/`); await p.evaluate(() => document.fonts.ready);
    const snimek = () => p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    const mer = async (kde) => { await snimek(); const m = await p.evaluate(zmer); mereni += m.n > 1; for (const x of m.v) { const k = `${h} ${w}×${v} ${kde.cast}: ${x}`; vady.set(k, [...(vady.get(k) || []), kde.stav]); } };
    for (let i = 0; i < 40; i++) {
      const cast = await p.evaluate(() => document.querySelector('.cast.je').contains(document.getElementById('scena')) && document.querySelector('.cast.je').id);
      if (cast) {
        obrazovek++;
        const rezimy = await p.evaluate(() => [...document.querySelectorAll('.cast.je button')].filter((e) => e.checkVisibility() && !['popisky', 'narovnat'].includes(e.id) && !e.closest('#scena')).length);
        for (let r = -1; r < rezimy; r++) {
          const jmeno = r < 0 ? 'začátek' : await p.evaluate((r) => { const e = [...document.querySelectorAll('.cast.je button')].filter((e) => e.checkVisibility() && !['popisky', 'narovnat'].includes(e.id) && !e.closest('#scena'))[r]; if (e && !e.disabled) e.click(); return e?.textContent.trim(); }, r);
          await mer({ cast, stav: jmeno });
          const posuvniku = await p.evaluate(() => [...document.querySelectorAll('.cast.je input[type=range]')].filter((e) => e.checkVisibility()).length);
          for (let s = 0; s < posuvniku; s++) {
            const nastav = (d) => p.evaluate(([s, d]) => { const e = [...document.querySelectorAll('.cast.je input[type=range]')].filter((e) => e.checkVisibility())[s]; if (!e) return; const puvodni = e.value; e.value = typeof d === 'string' ? d : +e.min + (e.max - e.min) * d; e.dispatchEvent(new Event('input', { bubbles: true })); return puvodni; }, [s, d]);
            const puvodni = await nastav(0);
            for (let d = 0; d <= 1.001; d += 0.1) { await nastav(d); await mer({ cast, stav: `${jmeno}, posuvník ${s + 1} na ${Math.round(d * 100)} %` }); }
            if (puvodni != null) await nastav(puvodni);
          }
          if (!posuvniku) for (let t = 0; t < 6; t++) { await p.waitForTimeout(350); await mer({ cast, stav: `${jmeno}, po ${((t + 1) * 0.35).toFixed(1).replace('.', ',')} s` }); }
        }
      }
      // další obrazovka: dokud se nezmění, mačkej Další (odkrývá i kroky)
      const ted = await p.evaluate(() => document.querySelector('.cast.je').id); let dal = false;
      for (let k = 0; k < 30 && !dal; k++) { if (await p.evaluate(() => document.getElementById('dal').disabled)) break; await p.evaluate(() => document.getElementById('dal').click()); dal = await p.evaluate((t) => document.querySelector('.cast.je').id !== t, ted); if (!dal && cast) await mer({ cast, stav: `krok ${k + 1}` }); }
      if (!dal) break;
    }
    await p.close();
  }
  await b.close(); srv.close();
  for (const [k, s] of vady) console.log(`✗ ${k} (${s.length}×: ${s.slice(0, 3).join('; ')})`);
  if (!mereni) { console.log('✗ nic se nezměřilo'); process.exit(1); }
  console.log(`popisky: ${hodiny.length} hodin, ${obrazovek} obrazovek s modelem, ${mereni} měření, ${vady.size} vad`);
  process.exit(vady.size ? 1 : 0);
})();
