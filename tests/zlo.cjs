// Zlomyslný test: snaží se každou hodinu rozbít. Bubnuje do kláves, kliká naslepo, bere jí model, písmo, úložiště i internet.
// Použití: node tests/zlo.cjs <hodina> [útok …], bez hodiny projde všechny. Náhodné útoky mají semínko, dají se zopakovat: SEMINKO=7 node tests/zlo.cjs atom opice
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const { KOREN, zmer } = require('./pomocnik.cjs'), { DATA } = require('./odpovedi.cjs'), { HODINY } = require('../sestav.cjs');
const [,, H, ...VYBER] = process.argv, DB = 'https://ovajoalbyofenjbbyhcy.supabase.co', FOTO = process.env.FOTO;
const TYP = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' };
const PLATNE = [[1920, 1080], [1366, 768], [1280, 800], [1024, 768], [1180, 820], [1366, 1024]];
const vady = new Map(); let ok = 0, U, b, VERZE;
const over = (podm, utok, popis) => { if (podm || V_PORADKU[H]?.test(`${utok}: ${popis}`)) ok++; else { const k = `${utok}: ${popis}`; vady.set(k, (vady.get(k) || 0) + 1); } };
// prohlédnuto okem a v pořádku: hladina záměrně zaplňuje rámeček s číslem, otáčející se rotor na chvíli zajede za přívod, popisek v kartě bez rámečku je v záložním písmu o 2 body širší
const V_PORADKU = { radioaktivita: /^kresby: pocitani: rect přes/, elektromotor: /^kresby: typy: path přes „[NS]“|^písmo: bez písma Lexend, vyuziti: text přetéká z rámečku/ };
const nahoda = (s) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// stránka se sledovanými chybami; `ticho` jsou hlášky, které k útoku patří
async function stranka({ w = 1366, h = 768, hash = '', pred, arg, dotyk, zamceno, db, bezPisma, klid, ticho = /^$/, media } = {}) {
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: !!dotyk, reducedMotion: klid ? 'reduce' : 'no-preference', ...media }), p = await c.newPage(), chyby = [];
  if (!zamceno && DATA[H]) await p.addInitScript((t) => { try { localStorage.setItem('FYZIKA_ODPOVEDI', t); } catch { /* útok na úložiště */ } }, JSON.stringify({ klic: 'x', verze: VERZE, data: DATA }));
  if (pred) await p.addInitScript(pred, arg);
  p.on('pageerror', (e) => chyby.push(e.message)); p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GL Driver|GPU stall/.test(m.text()) && !ticho.test(m.text())) chyby.push(m.text().slice(0, 160)); });
  p.on('request', (r) => { if (!r.url().startsWith(U) && !/^(data|blob):/.test(r.url()) && !r.url().startsWith(DB)) chyby.push(`cizí server ${r.url()}`); });
  await p.route(`${DB}/**`, db || ((r) => r.abort())); if (bezPisma) await p.route('**/*.woff2', (r) => r.abort());
  await p.goto(`${U}${H === 'temata' ? '' : `${H}/`}${hash}`); await p.evaluate(() => document.fonts.ready.then(() => 0)); await snimek(p);
  return { p, chyby, c, konec: async (utok) => { over(!chyby.length, utok, `chyba v konzoli: ${[...new Set(chyby)].slice(0, 2).join(' | ')}`); await c.close(); } };
}
const snimek = (p) => p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
// základní zdraví: jedna obrazovka, správné počítadlo, žádné undefined ani NaN v textu a kresbách
const zdravi = () => {
  const v = [], casti = [...document.querySelectorAll('.cast')], je = casti.filter((c) => c.classList.contains('je')), i = casti.indexOf(je[0]);
  if (je.length !== 1) return [`aktivních obrazovek ${je.length}`];
  if (document.getElementById('kolikata').textContent !== `${i + 1} / ${casti.length}`) v.push('počítadlo nesedí');
  if (location.hash && location.hash !== `#${je[0].id}`) v.push(`adresa ${location.hash} a obrazovka ${je[0].id}`);
  if (document.getElementById('nadpis').textContent !== je[0].dataset.nadpis) v.push('nadpis nesedí');
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const e = w.currentNode.parentElement; if (!e.closest('script, style') && /\b(undefined|NaN|Infinity|null)\b|\[object/.test(w.currentNode.data) && e.checkVisibility()) v.push(`text „${w.currentNode.data.trim().slice(0, 50)}“`); }
  for (const e of document.querySelectorAll('.cast.je svg *, #scena [style], .cast.je output')) for (const a of e.attributes) if (/NaN|undefined|Infinity/.test(a.value)) { v.push(`${e.tagName} ${a.name}="${a.value.slice(0, 40)}"`); break; }
  if (document.scrollingElement.scrollWidth > innerWidth + 1) v.push('stránka jde posouvat do strany');
  return v.slice(0, 3);
};
const kontrola = async (p, utok, kde, meritko = true) => { await snimek(p); for (const x of await p.evaluate(zdravi)) over(false, utok, `${kde}: ${x}`); ok++; if (meritko) { const m = await p.evaluate(zmer); for (const x of m.vady.slice(0, 3)) over(false, utok, `${kde}: ${x}`); ok++; } };
const casti = (p) => p.evaluate(() => [...document.querySelectorAll('.cast')].map((c) => c.id));
const naCast = async (p, id) => { const je = await p.evaluate((x) => { history.replaceState(null, '', `#${x}`); window.dispatchEvent(new HashChangeEvent('hashchange')); return document.querySelector('.cast.je').id; }, id); if (je !== id) throw new Error(`na obrazovku ${id} se nejde dostat, je tu ${je}`); await snimek(p); };
const PLNE = ['atom', 'elektrarny', 'transformator']; // list a zámek jsou společné, všechny rozbité odpovědi stačí na třech hodinách, jinde pár vybraných
// odkryje všechno na obrazovce poctivě přes tlačítko, aby se s textem změnila i kresba
const odkryj = (p) => p.evaluate(() => { for (let i = 0; i < 30 && document.getElementById('dal-text').textContent === 'Ukázat' && !document.getElementById('dal').disabled; i++) document.getElementById('dal').click(); });
// čára nebo okraj tvaru, který je vidět uvnitř písmen popisku v kresbě
const caraPresText = () => {
  const v = []; for (const s of document.querySelectorAll('.cast.je svg, #scena svg')) { if (!s.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
    const videt = (e) => { for (let x = e; x && x !== s.parentElement; x = x.parentElement) { const c = getComputedStyle(x); if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity < 0.15) return false; } return true; };
    const orez = (e) => { let r = null; for (let x = e; x && x !== s.parentElement; x = x.parentElement) { const id = /#([^"')]+)/.exec(getComputedStyle(x).clipPath)?.[1], c = id && document.getElementById(id)?.firstElementChild, m = x.getScreenCTM?.(); if (!c || !m) continue; const q = c.getBBox(), a = new DOMPoint(q.x, q.y).matrixTransform(m), b = new DOMPoint(q.x + q.width, q.y + q.height).matrixTransform(m); r = { left: Math.min(a.x, b.x), right: Math.max(a.x, b.x), top: Math.min(a.y, b.y), bottom: Math.max(a.y, b.y) }; } return r; }; // co schová ořez, není vidět
    const texty = [...s.querySelectorAll('text')].filter((t) => t.textContent.trim() && videt(t)).map((t) => ({ t, q: t.getBoundingClientRect() })).filter((x) => x.q.width > 3); if (!texty.length) continue;
    for (const e of s.querySelectorAll('path, line, polyline, polygon, rect, circle, ellipse')) { if (e.closest('defs, clipPath, mask, marker, pattern') || !videt(e)) continue; const c = getComputedStyle(e), m = e.getScreenCTM(), g = e.getBoundingClientRect(), z = orez(e), o = z ? { left: Math.max(g.left, z.left), right: Math.min(g.right, z.right), top: Math.max(g.top, z.top), bottom: Math.min(g.bottom, z.bottom) } : g; if (!m || o.right < o.left || o.bottom < o.top) continue; const tah = c.stroke !== 'none' && parseFloat(c.strokeWidth) > 0 && +c.strokeOpacity > 0.15, vypln = c.fill !== 'none' && +c.fillOpacity > 0.15; if (!tah && !vypln) continue;
      const blizko = texty.filter(({ q }) => q.left < o.right && q.right > o.left && q.top < o.bottom && q.bottom > o.top); if (!blizko.length) continue;
      const d = e.getTotalLength?.() || 0, n = Math.min(900, Math.ceil(d * Math.hypot(m.a, m.b) / 2)); for (const { t, q } of blizko) { const obrys = getComputedStyle(t); if (obrys.paintOrder.startsWith('stroke') && obrys.stroke !== 'none' && (e.compareDocumentPosition(t) & 4)) continue; // písmo s bílým obrysem nakreslené až navrch
        let uvnitr = 0; const dy = q.height * 0.26, dx = Math.min(3, q.width * 0.1); for (let i = 0; i <= n; i++) { const b = e.getPointAtLength(d * i / n).matrixTransform(m); if (b.x > q.left + dx && b.x < q.right - dx && b.y > q.top + dy && b.y < q.bottom - dy) { const nad = document.elementsFromPoint(b.x, b.y).filter((x) => x.tagName !== 'text' && x.tagName !== 'tspan'); if (!nad.includes(e) && getComputedStyle(e).pointerEvents !== 'none') { const kryje = nad.find((x) => s.contains(x) && x !== s); if (kryje && (kryje.compareDocumentPosition(e) & 2)) continue; } else if (nad[0] !== e && s.contains(nad[0]) && nad[0] !== s) continue; uvnitr++; } }
        if (uvnitr > 1) v.push(`${e.tagName}${e.getAttribute('class') ? `.${e.getAttribute('class')}` : ''} přes „${t.textContent.trim().slice(0, 30)}“`); } } }
  return [...new Set(v)];
};

const utoky = {
  // naslepo kliká, tahá, píše a otáčí, pokaždé v jiné velikosti; druhé kolo prstem a se zamčenými odpověďmi
  async opice() {
    for (const kolo of [1, 2]) {
      const s = (+process.env.SEMINKO || 1) * 100 + kolo, r = nahoda(s + H.length * 7919), k = (n) => Math.floor(r() * n), [w, h] = PLATNE[k(PLATNE.length)];
      const { p, konec } = await stranka({ w, h, dotyk: kolo === 2, zamceno: kolo === 2, db: (q) => q.fulfill({ json: { stav: ['spatne', 'pockej'][k(2)] } }) }), stopa = [];
      await naCast(p, (await casti(p))[k(3)]);
      for (let n = 0; n < 130; n++) {
        const co = r(), klik = (m) => (kolo === 2 ? m.tap({ timeout: 700, force: true }) : m.click({ timeout: 700, force: true })).catch(() => {});
        if (co < 0.3) { const kl = ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowLeft', 'PageDown', 'PageUp', 'Escape', 'Tab', 'Enter', ' ', 'Home', 'End', 'ArrowUp', '5', 'a'][k(15)]; stopa.push(kl); await p.keyboard.press(kl); }
        else if (co < 0.65) { const m = p.locator('.cast.je button:visible, header button:visible, dialog button:visible, #obsah button:visible, .cast.je summary:visible'), i = k(await m.count() || 1); stopa.push(`klik ${(await m.nth(i).textContent({ timeout: 500 }).catch(() => '')).trim().slice(0, 18)}`); await klik(m.nth(i)); }
        else if (co < 0.85) { const m = p.locator('.cast.je input[type=range]:visible'), c = await m.count(); if (c) { const e = m.nth(k(c)), kam = [0, 1, r(), r()][k(4)]; stopa.push(`posuvník ${kam.toFixed(2)}`); const q = await e.boundingBox({ timeout: 500 }).catch(() => null); if (q) { await p.mouse.move(q.x + q.width / 2, q.y + q.height / 2); await p.mouse.down(); await p.mouse.move(q.x + q.width * kam, q.y + 3, { steps: 3 }); await p.mouse.up(); } } }
        else { const q = await p.locator('#platno').boundingBox({ timeout: 300 }).catch(() => null); if (q) { stopa.push('tah po modelu'); await p.mouse.move(q.x + q.width * r(), q.y + q.height * r()); await p.mouse.down(); await p.mouse.move(q.x + q.width * r(), q.y + q.height * r(), { steps: 4 }); await p.mouse.wheel(0, (r() - 0.5) * 900); await p.mouse.up(); } }
        if (n % 10 === 9) { const v = await p.evaluate(zdravi); for (const x of v) over(false, 'opice', `semínko ${s}, ${w}×${h}, po „${stopa.slice(-4).join(', ')}“: ${x}`); ok++; }
      }
      // po řádění se vrať k výchozímu pohledu na model a změř, jestli je obrazovka čitelná
      await p.keyboard.press('Escape'); await p.evaluate(() => { document.querySelector('dialog[open]')?.close(); const n = document.getElementById('narovnat'); if (n?.checkVisibility()) n.click(); }); await p.waitForTimeout(250);
      await kontrola(p, 'opice', `semínko ${s}, ${w}×${h}, obrazovka ${await p.evaluate(() => document.querySelector('.cast.je').id)} po „${stopa.slice(-6).join(', ')}“`);
      await konec('opice');
    }
  },
  // desítky stisků bez čekání tam a zpátky; na konci musí být přesně začátek hodiny
  async bubnovani() {
    const { p, konec } = await stranka(); const zacatek = await p.evaluate(() => document.querySelector('.cast.je').id);
    const bubnuj = (kl, n) => p.evaluate(([x, m]) => { for (let i = 0; i < m; i++) document.body.dispatchEvent(new KeyboardEvent('keydown', { key: x, bubbles: true, cancelable: true })); }, [kl, n]);
    await bubnuj('ArrowRight', 400); await kontrola(p, 'bubnování', 'po 400× Dál'); over(await p.isDisabled('#dal'), 'bubnování', 'po 400× Dál není konec hodiny'); const vsech = (await casti(p)).length; over(await p.textContent('#kolikata') === `${vsech} / ${vsech}`, 'bubnování', 'neskončilo to na poslední obrazovce');
    await bubnuj('ArrowLeft', 600); await kontrola(p, 'bubnování', 'po 600× Zpět'); over(await p.isDisabled('#zpet') && await p.evaluate(() => document.querySelector('.cast.je').id) === zacatek, 'bubnování', 'po 600× Zpět není začátek hodiny');
    over(await p.locator('[data-krok].odkryto').count() === 0, 'bubnování', `po návratu zůstalo odkryto ${await p.locator('[data-krok].odkryto').count()} kroků`);
    // po jednom stisku: cesta zpátky musí projít přesně stejná místa jako cesta tam, nic nepřeskočit
    const cesty = await p.evaluate(() => { const stav = () => { const c = document.querySelector('.cast.je'), k = [...c.querySelectorAll('[data-krok]')].filter((e) => e.classList.contains('odkryto')).length, o = [...c.querySelectorAll('.otazky button')].findIndex((e) => e.hasAttribute('aria-current')), q = c.querySelector('.odpoved')?.classList.contains('odkryta'), r = [...c.querySelectorAll('.cisla button')].findIndex((e) => e.hasAttribute('aria-current')), s = c.querySelectorAll('.kroky .odkryto').length; return [c.id, k, o, q, r, s].join('/'); };
      const jdi = (id) => { const v = [stav()]; for (let i = 0; i < 500 && !document.getElementById(id).disabled; i++) { document.getElementById(id).click(); const s = stav(); if (s !== v[v.length - 1]) v.push(s); } return v; }; const tam = jdi('dal'), zpet = jdi('zpet').reverse(); return { tam, zpet }; });
    const lisi = cesty.tam.findIndex((x, i) => x !== cesty.zpet[i]); over(cesty.tam.length > 20 && cesty.tam.length === cesty.zpet.length && lisi < 0, 'bubnování', `cesta zpátky je jiná než tam: ${cesty.tam.length} a ${cesty.zpet.length} stisků, poprvé u ${cesty.tam[lisi]} a ${cesty.zpet[lisi]}`); ok += cesty.tam.length;
    await p.evaluate(() => { for (let i = 0; i < 300; i++) document.body.dispatchEvent(new KeyboardEvent('keydown', { key: i % 3 ? 'PageDown' : 'PageUp', bubbles: true, cancelable: true })); }); await kontrola(p, 'bubnování', 'střídavě tam a zpět');
    // dvojklik na každé tlačítko: přepínač má skončit tam, kde byl, a nic nesmí spadnout
    for (const id of await casti(p)) { await naCast(p, id); await odkryj(p); await p.evaluate(() => { for (const x of document.querySelectorAll('.cast.je button')) if (x.checkVisibility() && !x.disabled) { x.click(); x.click(); x.click(); } document.querySelector('dialog[open]')?.close(); }); await kontrola(p, 'bubnování', `${id}: trojklik na všechna tlačítka`, false); }
    await konec('bubnování');
  },
  // posuvníky na doraz ve všech kombinacích krajních poloh, myší nedosažitelné hodnoty a nesmysly
  async posuvniky() {
    const { p, konec } = await stranka(); let kolik = 0;
    for (const id of await casti(p)) {
      await naCast(p, id); await odkryj(p); const n = await p.locator('.cast.je input[type=range]:visible').count(); if (!n) continue;
      const rezimy = await p.locator('.cast.je [data-rezim]:visible').count();
      for (let r = -1; r < rezimy; r++) {
        if (r >= 0) await p.evaluate((i) => [...document.querySelectorAll('.cast.je [data-rezim]')].filter((e) => e.checkVisibility())[i]?.click(), r);
        for (let k = 0; k < 2 ** Math.min(n, 4); k++) {
          await p.evaluate((x) => [...document.querySelectorAll('.cast.je input[type=range]')].filter((e) => e.checkVisibility()).forEach((e, i) => { e.value = (x >> i) & 1 ? e.max : e.min; e.dispatchEvent(new Event('input', { bubbles: true })); }), k); kolik++;
          await kontrola(p, 'posuvníky', `${id}${r >= 0 ? `, režim ${r + 1}` : ''}, krajní polohy ${k.toString(2).padStart(n, '0')}`);
        }
        await p.evaluate(() => [...document.querySelectorAll('.cast.je input[type=range]')].forEach((e) => { for (const v of ['', 'x', '1e9', '-1e9', 'NaN']) { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); } })); await kontrola(p, 'posuvníky', `${id}: nesmyslné hodnoty`, false);
      }
      const popsane = await p.evaluate(() => [...document.querySelectorAll('.cast.je input[type=range]')].filter((e) => !(e.labels?.length || e.getAttribute('aria-label') || e.getAttribute('aria-labelledby'))).map((e) => e.id)); over(!popsane.length, 'posuvníky', `${id}: posuvník bez popisu ${popsane}`);
    }
    await konec('posuvníky');
  },
  // Okno se za běhu natahuje a otáčí. Přísné jsou i velikosti s lištou prohlížeče: Windows při 100, 125 a 150 % (1920×950, 1536×730, 1280×593), Safari na iPadu (1180×746, 1080×736, 1024×694).
  // podporované velikosti musí být bez vady, ostatní aspoň nesmí ztratit text; telefon na výšku podporovaný není
  async okno() {
    const IPADY = [[1210, 834, 1], [1180, 746, 1], [1133, 744, 1], [1080, 810, 1], [1080, 736, 1], [1024, 694, 1], [820, 1180, 0], [768, 1024, 0]];
    for (const dotyk of [false, true]) {
    const { p, konec } = await stranka({ dotyk }), ids = await casti(p);
    for (const [w, h, prisne] of (dotyk ? IPADY : [[3840, 2160, 1], [2560, 1440, 1], [1920, 1200, 1], [1920, 950, 1], [1536, 730, 1], [1366, 641, 1], [1280, 593, 1], [911, 512, 0], [683, 384, 0], [844, 390, 0], [1920, 500, 0]])) {
      await p.setViewportSize({ width: w, height: h }); const spatne = [];
      for (const id of ids) {
        await naCast(p, id); await odkryj(p); await snimek(p);
        if (prisne) await kontrola(p, 'okno', `${w}×${h} ${id}`);
        else { // nouzové velikosti: všechno musí být vidět, nebo aspoň dosažitelné posunem
          const ztraceno = await p.evaluate(() => { const W = innerWidth, S = document.scrollingElement, v = []; const vedle = (e, l) => { for (let x = e; x; x = x.parentElement) if (/auto|scroll/.test(getComputedStyle(x).overflowX) && x.scrollWidth > x.clientWidth + 1 && !l) return true; return false; }, jde = (e) => { for (let x = e; x; x = x.parentElement) if (/auto|scroll/.test(getComputedStyle(x).overflowY) && x.scrollHeight > x.clientHeight + 1) return true; return S.scrollHeight > innerHeight + 1 && getComputedStyle(document.body).overflowY !== 'hidden' && getComputedStyle(document.documentElement).overflowY !== 'hidden'; };
            for (const e of document.querySelectorAll('header *, .cast.je *')) if (!e.closest('svg') && !e.children.length && e.textContent.trim() && e.checkVisibility({ visibilityProperty: true })) { const q = e.getBoundingClientRect(); if ((q.right > W + 2 && !vedle(e)) || q.left < -2 || (q.bottom > innerHeight + 2 && !jde(e))) v.push(e.textContent.trim().slice(0, 25)); } return v; });
          if (ztraceno.length) spatne.push(`${id} (${ztraceno.length})`);
        }
      }
      if (!prisne) over(!spatne.length, 'okno', `${w}×${h}: text mimo obraz a nejde k němu dojet: ${spatne.slice(0, 6).join(', ')}${spatne.length > 6 ? ` a dalších ${spatne.length - 6}` : ''}`);
    }
    await konec('okno');
    }
  },
  // grafická karta zahodí model (na iPadu běžné po přepnutí aplikace) a zase ho vrátí
  async model() {
    const { p, konec } = await stranka({ klid: true, ticho: /context lost|context restored|CONTEXT_LOST|WebGL/i }); if (!(await p.locator('#platno').count())) return konec('model');
    const id = await p.evaluate(() => { const m = document.getElementById('scena').closest('.cast'); return m?.id; }), ids = await casti(p); let kde = id;
    for (const x of ids) { await naCast(p, x); if (await p.locator('#platno').isVisible()) { kde = x; break; } }
    if (!(await p.locator('#platno').isVisible())) return konec('model');
    const foto = async () => { await snimek(p); await p.waitForTimeout(200); return (await p.locator('#platno').screenshot()).toString('base64'); };
    const rozdil = (a, c) => p.evaluate(async ([x, y]) => { const n = async (t) => { const o = new Image(); o.src = `data:image/png;base64,${t}`; await o.decode(); const k = document.createElement('canvas'); k.width = 160; k.height = 90; const g = k.getContext('2d'); g.drawImage(o, 0, 0, 160, 90); return g.getImageData(0, 0, 160, 90).data; }; const [d, e] = [await n(x), await n(y)]; let s = 0; for (let i = 0; i < d.length; i++) s += Math.abs(d[i] - e[i]); return s / d.length; }, [a, c]);
    const pred = await foto(); await p.evaluate(() => { const g = document.getElementById('platno').getContext('webgl2'); window.__ztrata = g.getExtension('WEBGL_lose_context'); window.__ztrata.loseContext(); }); await p.waitForTimeout(300); const ztraceny = await foto();
    over(await rozdil(pred, ztraceny) > 1, 'model', 'ztráta modelu se neprojevila, útok nefunguje'); await kontrola(p, 'model', `${kde} bez grafiky`, false);
    await p.evaluate(() => window.__ztrata.restoreContext()); await p.waitForTimeout(900); const po = await foto(), d = await rozdil(pred, po); if (FOTO) { fs.writeFileSync(`${FOTO}/zlo-${H}-pred.png`, Buffer.from(pred, 'base64')); fs.writeFileSync(`${FOTO}/zlo-${H}-po.png`, Buffer.from(po, 'base64')); }
    over(d < 3, 'model', `${kde}: po návratu grafiky model vypadá jinak nebo chybí (rozdíl ${d.toFixed(1)})`); await konec('model');
  },
  // rozbité úložiště: hodina musí jít spustit a list otevřít s čímkoli, co v něm zbylo
  async uloziste() {
    const z = (d) => JSON.stringify({ klic: 'x', verze: VERZE, data: d });
    for (const t of ['', 'x', 'null', '5', '"text"', '[]', '{}', '{"data":null}', '{"data":5}', '{"data":"ahoj"}', z({}), z({ [H]: null }), z({ [H]: {} }), z({ [H]: { list: null } }), z({ [H]: { list: 5 } }), z({ [H]: { list: [] } }), z({ [H]: { list: [null, 7, { a: 1 }] } }), JSON.stringify({ klic: {}, verze: 'stará', data: DATA }), '{"data":{"__proto__":1}}', 'zakaz', 'plno'].filter((_, i) => PLNE.includes(H) || [1, 13, 15, 19].includes(i))) {
      const { p, konec } = await stranka({ zamceno: true, hash: '#list', arg: t, ticho: /Failed to load resource|ERR_FAILED|network error/, pred: (x) => { if (x === 'zakaz') Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('zakázáno', 'SecurityError'); } }); else if (x === 'plno') Storage.prototype.setItem = () => { throw new DOMException('plno', 'QuotaExceededError'); }; else localStorage.setItem('FYZIKA_ODPOVEDI', x); }, db: (q) => q.fulfill({ json: q.request().url().endsWith('odemkni') ? { stav: 'ok', klic: 'k' } : DATA }) });
      const kde = `v úložišti „${t.slice(0, 45)}“`; await kontrola(p, 'úložiště', kde, false);
      const tl = p.locator('#list .odpoved > button'); if (await tl.count()) { await tl.click(); if (await p.locator('dialog.pin').count() && await p.locator('dialog.pin').evaluate((d) => d.open)) { await p.keyboard.type('123456'); await p.waitForFunction(() => !document.querySelector('dialog.pin').open, null, { timeout: 4000 }).catch(() => over(false, 'úložiště', `${kde}: nejde odemknout`)); } await kontrola(p, 'úložiště', `${kde}, po odemčení`, false); over((await p.locator('#list .text').innerText()).trim().length > 1, 'úložiště', `${kde}: odpověď je prázdná`); for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowRight'); await kontrola(p, 'úložiště', `${kde}, o kus dál`, false); }
      await konec('úložiště');
    }
  },
  // databáze odpovídá nesmysly, chybou, stránkou školního filtru, pozdě, nebo vůbec
  async sit() {
    const o = (x) => (q) => q.fulfill(x), json = (x) => o({ json: x }), dvoje = (x) => (q) => q.fulfill({ json: q.request().url().endsWith('odemkni') ? { stav: 'ok', klic: 'k' } : x });
    for (const [jm, db] of [['chyba 500', o({ status: 500, body: 'x' })], ['404', o({ status: 404, json: { message: 'nic' } })], ['stránka filtru', o({ status: 200, contentType: 'text/html', body: '<html>Blokováno</html>' })], ['prázdná odpověď', o({ status: 200, body: '' })], ['null', json(null)], ['pole', json([])], ['text', json('ok')], ['neznámý stav', json({ stav: 'cosi' })], ['bez stavu', json({})], ['ok bez klíče', json({ stav: 'ok' })], ['data null', dvoje(null)], ['data prázdná', dvoje({})], ['data číslo', dvoje(5)], ['data jiné hodiny', dvoje({ cosi: { list: ['a'] } })], ['málo odpovědí', dvoje({ [H]: { list: ['<p>jen jedna</p>'] } })], ['bez internetu', (q) => q.abort()]].filter((_, i) => PLNE.includes(H) || [2, 11, 14, 15].includes(i))) {
      const { p, konec } = await stranka({ zamceno: true, hash: '#list', db, ticho: /Failed to load resource|ERR_FAILED|network error/ }), tl = p.locator('#list .odpoved > button'); if (!(await tl.count())) { await konec('síť'); return; }
      await tl.click(); await p.keyboard.type('123456'); await p.waitForTimeout(250);
      const s = await p.evaluate(() => { const d = document.querySelector('dialog.pin'); return { je: d.open, z: d.querySelector('.zprava').textContent.trim(), plna: d.querySelectorAll('.plna').length, ceka: d.classList.contains('ceka') }; });
      if (s.je) over(s.z && !s.plna && !s.ceka, 'síť', `${jm}: okno na PIN mlčí nebo zamrzlo (${JSON.stringify(s)})`); await kontrola(p, 'síť', jm, false);
      if (!s.je) { for (let i = 0; i < 6; i++) { await kontrola(p, 'síť', `${jm}, krok ${i}`, false); over((await p.locator('#list .text').innerText()).trim().length > 1 || await p.locator('#dal-text').textContent() !== 'Další otázka', 'síť', `${jm}: odpověď je prázdná a nic nevysvětluje`); await p.keyboard.press('ArrowRight'); } } else { await p.click('dialog.pin .zavri'); await p.keyboard.press('ArrowRight'); over(await p.evaluate(() => !document.querySelector('dialog[open]')), 'síť', `${jm}: okno nejde zavřít`); }
      await konec('síť');
    }
    // zavřít okno dřív, než databáze odpoví; mačkat dál během čekání
    let pusť; const { p, konec } = await stranka({ zamceno: true, hash: '#list', db: async (q) => { if (q.request().url().endsWith('odemkni')) await new Promise((r) => { pusť = r; }); await q.fulfill({ json: q.request().url().endsWith('odemkni') ? { stav: 'ok', klic: 'k' } : DATA }); } });
    await p.click('#list .odpoved > button'); await p.keyboard.type('123456789012345'); await p.click('dialog.pin .zavri'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(100); pusť?.(); await p.waitForTimeout(300); await kontrola(p, 'síť', 'okno zavřené před odpovědí', false); await konec('síť');
  },
  // bez písma, s vysokým kontrastem Windows a s vypnutým pohybem
  async pismo() {
    for (const [jm, v] of [['bez písma Lexend', { bezPisma: true }], ['vysoký kontrast', { media: { forcedColors: 'active' } }]]) { const { p, konec } = await stranka({ ...v, ticho: /Failed to load resource|ERR_FAILED|network error/ }); for (const id of await casti(p)) { await naCast(p, id); await odkryj(p); await kontrola(p, 'písmo', `${jm}, ${id}`); } await konec('písmo'); }
  },
  // čáry přes popisky: každý krok, každé tlačítko a krajní polohy posuvníků
  async kresby() {
    const { p, konec } = await stranka({ w: 1920, h: 1080 }); const dival = async (kde) => { await p.waitForTimeout(30); const x = await p.evaluate(caraPresText); for (const y of x) over(false, 'kresby', `${kde.split('|')[0]}: ${y} [${kde.split('|')[1]}]`); ok++; };
    for (const id of await casti(p)) { await naCast(p, id); await dival(`${id}|začátek`);
      const tl = await p.evaluate(() => [...document.querySelectorAll('.cast.je button')].filter((e) => e.checkVisibility() && !['popisky', 'spust'].includes(e.id)).length);
      for (let i = 0; i < tl; i++) { const jm = await p.evaluate((x) => { const e = [...document.querySelectorAll('.cast.je button')].filter((e) => e.checkVisibility() && !['popisky', 'spust'].includes(e.id))[x]; if (!e || e.disabled) return null; e.click(); return e.textContent.trim().slice(0, 25); }, i); if (jm) await dival(`${id}|${jm}`); if (jm && await p.evaluate(() => document.querySelector('.cast.je').classList.contains('listova'))) { await p.evaluate(() => { const b = document.querySelector('.cast.je .odpoved > button'); if (/Ukázat/.test(b?.textContent)) b.click(); }); await dival(`${id}|odpověď ${i + 1}`); } }
      for (const k of [0, 0.33, 0.66, 1]) { const n = await p.evaluate((f) => { const s = [...document.querySelectorAll('.cast.je input[type=range]')].filter((e) => e.checkVisibility()); s.forEach((e) => { e.value = +e.min + (e.max - e.min) * f; e.dispatchEvent(new Event('input', { bubbles: true })); }); return s.length; }, k); if (n) await dival(`${id}|posuvníky ${k}`); }
      await naCast(p, (await casti(p))[0]); await naCast(p, id); for (let i = 0; i < 12 && await p.evaluate(() => document.getElementById('dal-text').textContent === 'Ukázat' && !document.getElementById('dal').disabled); i++) { await p.evaluate(() => document.getElementById('dal').click()); await dival(`${id}|krok ${i + 1}`); }
    } await konec('kresby');
  },
  // stojí kreslení, když není co kreslit? nepřibývá paměť při dlouhém listování?
  async pamet() {
    const { p, konec, c } = await stranka({ pred: () => { window.__snimku = 0; const f = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = (g) => { window.__snimku++; return f(g); }; } }), ids = await casti(p), cdp = await c.newCDPSession(p);
    const otisk = () => p.evaluate(() => [window.__snimku, document.querySelector('.cast.je').innerHTML]); // kreslit se smí jen model a kresba, která se opravdu hýbe
    const klid = async (kde) => { await p.waitForTimeout(500); const a = await otisk(); await p.waitForTimeout(400); const z = await otisk(), d = z[0] - a[0], model = await p.locator('#platno').isVisible().catch(() => false); over(d <= 1 || model || a[1] !== z[1], 'paměť', `${kde}: kreslí se dál, i když tu model není (${d} snímků za 0,4 s)`); return d; };
    for (const id of ids) { await naCast(p, id); await klid(id); }
    const kolo = async () => { for (const id of ids) { await naCast(p, id); await odkryj(p); await p.evaluate(() => { for (const x of document.querySelectorAll('.cast.je button')) if (x.checkVisibility()) x.click(); for (const x of document.querySelectorAll('.cast.je input[type=range]')) for (const v of [x.min, x.max]) { x.value = v; x.dispatchEvent(new Event('input', { bubbles: true })); } }); await snimek(p); } await cdp.send('HeapProfiler.collectGarbage'); const m = await cdp.send('Runtime.getHeapUsage'), d = await cdp.send('Memory.getDOMCounters'); return { mb: m.usedSize / 1e6, uzlu: d.nodes, posl: d.jsEventListeners }; };
    await kolo(); const a = await kolo(); for (let i = 0; i < 6; i++) await kolo(); const z = await kolo();
    over(z.mb - a.mb < 4, 'paměť', `po 7 průchodech narostla paměť z ${a.mb.toFixed(1)} na ${z.mb.toFixed(1)} MB`); over(z.uzlu < a.uzlu * 1.15 + 200, 'paměť', `prvků na stránce přibylo z ${a.uzlu} na ${z.uzlu}`); over(z.posl <= a.posl + 10, 'paměť', `posluchačů přibylo z ${a.posl} na ${z.posl}`);
    // skrytá karta: animace se má zastavit
    for (const id of ids) { await naCast(p, id); if (await p.locator('#spust').isVisible().catch(() => false)) { await p.click('#spust'); await p.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }); await p.waitForTimeout(200); const x = await p.evaluate(() => window.__snimku); await p.waitForTimeout(300); const d = await p.evaluate(() => window.__snimku) - x; over(d <= 1, 'paměť', `${id}: ve skryté kartě se kreslí dál (${d} snímků)`); await p.evaluate(() => { delete document.hidden; delete document.visibilityState; document.dispatchEvent(new Event('visibilitychange')); }); break; } }
    await konec('paměť');
  },
  // podvržené adresy a obnovení stránky na každé obrazovce
  async adresy() {
    for (const h of ['#nesmysl', '#', '#"><img src=x onerror=alert(1)>', '#%E0%A4%A', '#__proto__', '#dal', '?a=1&b=<script>#list', '#LIST']) { const { p, konec } = await stranka({ hash: h }); const v = (await p.evaluate(zdravi)).filter((x) => !x.startsWith('adresa')); over(!v.length, 'adresy', `${h}: ${v}`); over(await p.locator('img[onerror]').count() === 0, 'adresy', `${h}: vložil se cizí kód`); await konec('adresy'); }
    const { p, konec } = await stranka(); for (const id of await casti(p)) { await naCast(p, id); await p.reload(); await p.evaluate(() => document.fonts.ready.then(() => 0)); over(await p.evaluate(() => document.querySelector('.cast.je').id) === id, 'adresy', `obnovení na ${id} skočilo jinam`); await kontrola(p, 'adresy', `obnovení na ${id}`); } await konec('adresy');
  },
  // kontrast textu proti tomu, co je pod ním (4,5 : 1, velký text 3 : 1)
  async kontrast() {
    const { p, konec } = await stranka({ w: 1920, h: 1080 }); for (const id of await casti(p)) {
      await naCast(p, id); await odkryj(p); await p.waitForTimeout(350);
      const spatne = await p.evaluate(() => {
        const barva = (s) => { const m = s?.match(/^rgba?\(([^)]+)\)/); if (!m) return null; const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).map(Number); return { r, g, b, a }; }, na = (h, d) => ({ r: h.r * h.a + d.r * (1 - h.a), g: h.g * h.a + d.g * (1 - h.a), b: h.b * h.a + d.b * (1 - h.a), a: 1 }), jas = (c) => { const [r, g, b] = [c.r, c.g, c.b].map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
        const prechod = (f) => { const id = /#([^"')]+)/.exec(f)?.[1], z = id ? [...document.getElementById(id)?.querySelectorAll('stop') || []].map((s) => barva(getComputedStyle(s).stopColor)) : []; return z.length ? { r: z.reduce((h, c) => h + c.r, 0) / z.length, g: z.reduce((h, c) => h + c.g, 0) / z.length, b: z.reduce((h, c) => h + c.b, 0) / z.length, a: 1 } : null; };
        const v = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (w.nextNode()) { const n = w.currentNode, e = n.parentElement; if (!n.data.trim() || !e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) || e.closest('[disabled], script, style') || !e.closest('header, .cast.je')) continue; const o = document.createRange(); o.selectNodeContents(n); const q = o.getBoundingClientRect(); if (q.width < 2) continue;
          const st = getComputedStyle(e), svg = e.closest('svg'), text = barva(svg ? st.fill : st.color); if (!text) continue; const px = parseFloat(st.fontSize) * (svg ? e.closest('text').getScreenCTM().a : 1), velky = px >= 24 || (px >= 18.7 && +st.fontWeight >= 700);
          const halo = svg && st.stroke !== 'none' && st.paintOrder.startsWith('stroke') ? barva(st.stroke) : null; let pod = halo, vrstvy = [];
          if (!pod) { const zas = document.elementsFromPoint(q.x + q.width / 2, q.y + q.height / 2); for (const x of zas) { if (x.closest('text') || x.tagName === 'CANVAS') { if (x.tagName === 'CANVAS') { vrstvy = null; break; } continue; } const s = getComputedStyle(x), c = x instanceof SVGElement && x.tagName !== 'svg' ? barva(s.fill) || prechod(s.fill) : barva(s.backgroundColor); if (x instanceof SVGElement && x.tagName !== 'svg') { if (!c || !c.a) continue; c.a *= +s.fillOpacity * +s.opacity; } if (c?.a) { vrstvy.push(c); if (c.a >= 0.99) break; } } if (!vrstvy) continue; pod = vrstvy.reverse().reduce((d, c) => na(c, d), { r: 255, g: 255, b: 255, a: 1 }); }
          const t = na({ ...text, a: text.a * +st.opacity }, pod), [a, c] = [jas(t), jas(pod)].sort((x, y) => y - x), k = (a + 0.05) / (c + 0.05); if (k < (velky ? 3 : 4.5) - 0.05) v.push(`„${n.data.trim().slice(0, 25)}“ ${k.toFixed(1)} : 1`); }
        return v; });
      for (const x of spatne.slice(0, 4)) over(false, 'kontrast', `${id}: ${x}`); ok++;
    } await konec('kontrast');
  },
};

// úvodní stránka s výběrem témat: všech 21 odkazů musí být dosažitelných za všech okolností
const temata = {
  async temata() {
    const vidno = (p) => p.evaluate(() => { const W = innerWidth, v = [], jde = document.scrollingElement.scrollHeight > innerHeight + 1 && getComputedStyle(document.body).overflowY !== 'hidden'; for (const a of document.querySelectorAll('main li a, #odpovedi')) { const q = a.getBoundingClientRect(); if (a.hidden || q.width < 40 || q.left < -1 || q.right > W + 1 || (q.bottom > innerHeight + 1 && !jde)) v.push(a.textContent.trim().slice(0, 30)); const r = document.createRange(); r.selectNodeContents(a); if (r.getBoundingClientRect().right > q.right + 1) v.push(`přetéká ${a.textContent.trim().slice(0, 30)}`); } if (document.documentElement.scrollWidth > W + 1) v.push('jde posouvat do strany'); return { v, n: document.querySelectorAll('main li a').length }; });
    for (const dotyk of [false, true]) { const { p, konec } = await stranka({ dotyk }); for (const [w, h] of [[3840, 2160], [1920, 1080], [1920, 950], [1536, 730], [1366, 768], [1366, 641], [1280, 593], [1180, 746], [1024, 694], [820, 1180], [911, 512], [683, 384], [844, 390], [390, 844], [360, 640], [1920, 400]]) { await p.setViewportSize({ width: w, height: h }); await snimek(p); const x = await vidno(p); over(x.n === 22 && !x.v.length, 'témata', `${w}×${h}: ${x.n} odkazů, ${x.v.slice(0, 4)}`); } await konec('témata'); }
    for (const t of ['', 'x', 'null', '5', '[]', '{}', '{"data":null}', '{"klic":{},"data":5}', 'zakaz', 'plno']) { const { p, konec } = await stranka({ zamceno: true, arg: t, pred: (x) => { if (x === 'zakaz') Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('zakázáno', 'SecurityError'); } }); else if (x === 'plno') Storage.prototype.setItem = () => { throw new DOMException('plno', 'QuotaExceededError'); }; else localStorage.setItem('FYZIKA_ODPOVEDI', x); }, db: (q) => q.fulfill({ json: q.request().url().endsWith('odemkni') ? { stav: 'ok', klic: 'k' } : DATA }) });
      const napis = () => p.textContent('#odpovedi'); if (/Zamknout/.test(await napis())) await p.click('#odpovedi'); over(/Odemknout/.test(await napis()), 'témata', `úložiště „${t}“: nejde zamknout`); await p.dblclick('#odpovedi'); await p.keyboard.type('123456'); await p.waitForFunction(() => /Zamknout/.test(document.getElementById('odpovedi').textContent), null, { timeout: 4000 }).catch(() => over(false, 'témata', `úložiště „${t}“: nejde odemknout`)); over(!(await vidno(p)).v.length, 'témata', `úložiště „${t}“: odkazy`); await konec('témata'); }
    for (const [jm, db] of [['500', (q) => q.fulfill({ status: 500, body: 'x' })], ['stránka filtru', (q) => q.fulfill({ contentType: 'text/html', body: '<html>Blokováno</html>' })], ['null', (q) => q.fulfill({ json: null })], ['bez internetu', (q) => q.abort()]]) { const { p, konec } = await stranka({ zamceno: true, db, ticho: /Failed to load resource|ERR_FAILED/ }); await p.click('#odpovedi'); await p.keyboard.type('123456'); await p.waitForTimeout(300); over((await p.textContent('dialog.pin .zprava')).trim().length > 5, 'témata', `${jm}: okno na PIN mlčí`); await p.keyboard.press('Escape'); over(await p.locator('dialog[open]').count() === 0, 'témata', `${jm}: okno nejde zavřít`); await konec('témata'); }
    const c = await b.newContext({ javaScriptEnabled: false }), p = await c.newPage(); await p.goto(U); over(await p.locator('main li a').count() === 22 && await p.locator('main li a').last().isVisible(), 'témata', 'bez JavaScriptu nejsou vidět odkazy'); await c.close();
  },
};

(async () => {
  if (!H) { // všechny hodiny, nejvýš tolik naráz, kolik má počítač jader
    const { spawn } = require('child_process'), fronta = ['temata', ...HODINY]; let spatne = 0;
    await Promise.all(Array.from({ length: os.cpus().length }, async () => { while (fronta.length) { const h = fronta.shift(); await new Promise((r) => { let t = ''; const c = spawn(process.execPath, [__filename, h], { env: process.env }); c.stdout.on('data', (d) => { t += d; }); c.stderr.on('data', (d) => { t += d; }); c.on('close', (k) => { process.stdout.write(t); spatne += k !== 0; r(); }); }); } }));
    console.log(spatne ? `zlo: rozbilo se ${spatne} z ${HODINY.length + 1} stránek` : `zlo: všech ${HODINY.length + 1} stránek vydrželo`); process.exit(spatne ? 1 : 0);
  }
  const neznamy = VYBER.find((x) => !utoky[x]); if (H === 'temata') for (const u of Object.keys(utoky)) delete utoky[u]; if (H === 'temata') Object.assign(utoky, temata); if (neznamy || !(H === 'temata' || HODINY.includes(H))) { console.log(`neznám ${neznamy || H}`); process.exit(1); }
  ({ VERZE } = await import(path.join(KOREN, 'spolecne/kod/odpovedi.js')));
  const srv = http.createServer((q, r) => { let f; try { f = path.join(KOREN, decodeURI(q.url.split('?')[0])); } catch { f = 'nic'; } if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }); await new Promise((r) => srv.listen(0, r)); U = `http://localhost:${srv.address().port}/`;
  b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const u of VYBER.length ? VYBER : Object.keys(utoky)) { const t = Date.now(); await utoky[u]().catch((e) => over(false, u, `SPADLO ${e.message.split('\n')[0].slice(0, 160)}`)); if (process.env.CAS) console.log(`  ${u} ${((Date.now() - t) / 1000).toFixed(0)} s`); }
  await b.close(); srv.close(); console.log(`zlo ${H}: ${ok} ověření, ${vady.size} vad`); for (const [k, n] of vady) console.log(`  ✗ ${k}${n > 1 ? ` (${n}×)` : ''}`); process.exit(vady.size || !ok ? 1 : 0);
})();
