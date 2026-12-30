// Kontrola rozcestníku (index.html v kořeni). Spuštění všeho: npm test, jen rozcestníku: node tests/rozcestnik.cjs
const fs = require('fs'), path = require('path');
const { KOREN, over, otevri, zmer, spust } = require('./pomocnik.cjs');
const { HODINY: VSE, VESMIR } = require('../sestav.cjs'), HODINY = VSE.filter((h) => !VESMIR.includes(h)); // hodiny o vesmíru mají vlastní rozcestník, hlídá ho tests/vesmir.cjs
const cti = (f) => fs.readFileSync(path.join(KOREN, f), 'utf8'), text = (h) => h.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim();

// [číslo, název, odkaz nebo null] ze stránky
const hodiny = [...cti('index.html').matchAll(/<li>(?:<a href="([^"]+)">)?<b>(\d+)<\/b>(.*?)<\/li>/g)].map(([, odkaz, c, n]) => [+c, text(n), odkaz || null]);

async function vypocty() {
  const osnova = [...cti('docs/osnova.md').matchAll(/^\| (\d+) \| ([^|]+?) \|/gm)].map(([, c, n]) => [+c, n]);
  over(osnova.length === 21, `v osnově je ${osnova.length} hodin, čekám 21`);
  over(JSON.stringify(hodiny.map(([c, n]) => [c, n])) === JSON.stringify(osnova), `čísla nebo názvy se liší od osnovy: ${JSON.stringify(osnova.filter(([c, n], i) => hodiny[i]?.[0] !== c || hodiny[i]?.[1] !== n))}`);
  const oblasti = [...cti('docs/osnova.md').matchAll(/^## (.+)\n\| č\. \| Hodina/gm)].map((m) => m[1]), nadpisy = [...cti('index.html').matchAll(/<h2>(.*?)<\/h2>/g)].map((m) => text(m[1])).filter((n) => n !== 'Vesmír');
  over(JSON.stringify(oblasti) === JSON.stringify(nadpisy), `oblasti se liší od osnovy: ${nadpisy}`);
  // každá sestavená hodina má odkaz a každý odkaz vede na hodinu, která existuje
  const slozky = new Set(hodiny.filter((h) => h[2]).map((h) => h[2].split('/')[0]));
  over(JSON.stringify([...slozky].sort()) === JSON.stringify([...HODINY].sort()), `odkazy vedou na ${[...slozky]}, hotové hodiny jsou ${HODINY}`);
  over([...cti('index.html').matchAll(/<ol class="zvlast">\s*<li><a href="([^"]+)"/g)].map((m) => m[1]).join() === 'vesmir/', 'chybí dlaždice Vesmír');
  for (const h of VSE) over(fs.existsSync(path.join(KOREN, h, 'index.html')), `chybí ${h}/index.html`);
  // ikonka na kartě prohlížeče: na každé stránce všechny tři podoby a správná cesta
  for (const f of ['index.html', 'vesmir/index.html', ...VSE.map((h) => `${h}/index.html`)]) { const v = [...cti(f).matchAll(/<link rel="(icon|apple-touch-icon)" href="([^"?]+)\?v=\d{8}[a-z]"/g)].map(([, r, u]) => `${r} ${path.posix.join(path.posix.dirname(f), u)}`); over(v.join() === 'icon spolecne/ikona-32.png,icon spolecne/ikona.svg,apple-touch-icon spolecne/ikona-180.png', `${f}: ikonka ${v}`); }
}

// odkazy tam i zpátky z každé obrazovky; hodiny jsou rozdělené na části, které jdou pustit vedle sebe
const CASTI_ODKAZU = 21, odkazy = async (cast) => {
    const hotove = hodiny.filter((h) => h[2]), moje = hotove.filter((_, i) => i % CASTI_ODKAZU === cast), { p, konec } = await otevri(1366, 768, { cesta: '' });
    let proslo = 0; for (const [c, nazev, odkaz] of moje) {
      await p.click(`main a:has(b:text-is("${c}"))`); await p.waitForSelector('.cast.je'); await p.waitForTimeout(300);
      const kde = await p.evaluate(() => ({ kap: document.getElementById('kap').textContent, cast: document.querySelector('.cast.je'), id: document.querySelector('.cast.je').id, nazev: document.querySelector('.nadpisy p').textContent.replace(/\u00a0/g, ' ') }));
      const kotva = odkaz.split('#')[1];
      over(kotva ? kde.id === kotva : kde.kap === String(c), `hodina ${c} otevřela ${kde.kap}, část ${kde.id}`); over(kde.nazev.startsWith(nazev.split(',')[0]), `hodina ${c} „${nazev}“ otevřela „${kde.nazev}“`);
      // zpátky na výběr témat z každé obrazovky hodiny, na každé je odkaz vidět a jde trefit prstem
      const n = await p.locator('#obsah button').count(), zacatek = p.url().split('#')[0]; over(n >= 8 && n === await p.locator('.cast').count(), `hodina ${c}: v obsahu je ${n} obrazovek`);
      for (let i = 1; i <= n; i++) {
        if (i > 1) { await p.goto(zacatek); await p.waitForSelector('.cast.je'); await p.click('#kolikata'); await p.click(`#obsah button:nth-child(${i})`); await p.waitForTimeout(100); }
        const id = await p.evaluate(() => document.querySelector('.cast.je').id), q = await p.locator('a.kap').boundingBox();
        over(q.height >= 44 && q.width >= 44 && q.x >= 0 && q.y >= 0, `hodina ${c}, ${id}: návrat na témata je malý nebo mimo obraz`);
        await p.click('a.kap'); await p.waitForSelector('main ol'); over(await p.textContent('h1') === 'Fyzika 9' && await p.locator('main li').count() === 22, `z hodiny ${c}, obrazovky ${id} se nejde vrátit`);
      }
      proslo++;
    }
    over(proslo === moje.length && proslo >= 1 && hotove.length === 21, `prošlo se ${proslo} hodin z ${moje.length}, celkem ${hotove.length}`);
    await konec();
};
const chovani = {
  // ikonka: obrázky se načtou, mají správnou velikost a obě PNG vypadají stejně jako SVG
  async ikona() {
    const { p, konec } = await otevri(400, 300, { cesta: '' });
    for (const [f, n] of [['spolecne/ikona-32.png', 32], ['spolecne/ikona-180.png', 180]]) {
      const m = await p.evaluate(async ([png, n]) => { const nacti = async (u) => { const i = new Image(); i.src = u; await i.decode(); return i; }, body = (i) => { const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'); g.drawImage(i, 0, 0, n, n); return g.getImageData(0, 0, n, n).data; }; const a = await nacti(png), b = await nacti('spolecne/ikona.svg'), x = body(a), y = body(b); let jine = 0, kolik = 0; for (let i = 0; i < n * n; i++) { if (y[4 * i + 3] < 255) continue; kolik++; if (Math.max(...[0, 1, 2].map((k) => Math.abs(x[4 * i + k] - y[4 * i + k]))) > 60) jine++; } const s = 4 * (n * (n >> 1) + (n >> 1)); return { w: a.naturalWidth, h: a.naturalHeight, jine: jine / kolik, kolik, stred: [...x.slice(s, s + 3)] }; }, [f, n]);
      over(m.w === n && m.h === n, `${f}: ${m.w} × ${m.h}`); over(m.kolik > n * n * 0.9 && m.jine < 0.03, `${f} se liší od SVG v ${(m.jine * 100).toFixed(1)} % bodů`); over(m.stred[0] > 230 && m.stred[1] > 180 && m.stred[2] < 110, `${f}: jádro uprostřed má být zlaté, je ${m.stred}`);
    }
    await konec();
  },
  // telefon, iPad na výšku a nízké okno: stránka se posouvá jen dolů a dojde se až na konec
  async posouvani() {
    for (const [w, h] of [[360, 740], [390, 844], [820, 1180], [844, 390], [1024, 576]]) {
      const { p, konec } = await otevri(w, h, { cesta: '' });
      const m = await p.evaluate(() => { const vady = []; for (const e of document.querySelectorAll('header *, main *')) { const q = e.getBoundingClientRect(); if (q.right > innerWidth + 0.5 || q.left < -0.5) vady.push(`${e.tagName} „${e.textContent.trim().slice(0, 25)}“`); } for (const a of document.querySelectorAll('main a')) { const q = a.getBoundingClientRect(), r = document.createRange(); r.selectNodeContents(a.lastChild); const t = r.getBoundingClientRect(); if (q.height < 43.9) vady.push('malý odkaz'); if (t.top < q.top + 3 || t.bottom > q.bottom - 3) vady.push(`natěsnaný text: ${a.textContent}`); } return { vady, sirka: document.documentElement.scrollWidth, pismo: parseFloat(getComputedStyle(document.querySelector('li')).fontSize) }; });
      over(m.vady.length === 0 && m.sirka <= w, `${w}×${h}: přečnívá do strany: ${m.vady.slice(0, 3)}`); over(m.pismo >= 16, `${w}×${h}: písmo ${m.pismo}`);
      await p.mouse.move(w / 2, h / 2); await p.mouse.wheel(0, 5000); await p.waitForTimeout(300); const d = await p.evaluate(() => Math.max(...[...document.querySelectorAll('main .pozn, main li')].map((e) => e.getBoundingClientRect().bottom))); over(d <= h && d > 0, `${w}×${h}: na konec stránky se nejde posunout (${d})`);
      await konec();
    }
  },
};

async function pruchod(w, h) {
  const { p, konec } = await otevri(w, h, { cesta: '' }), m = await p.evaluate(zmer);
  over(m.vady.length === 0, `${w}×${h} rozcestník: ${m.vady.slice(0, 3).join(' | ')}`); if (w * 9 >= h * 16 - 9) over(m.nejmensi >= 0.022, `${w}×${h}: nejmenší písmo ${(m.nejmensi * 100).toFixed(2)} % výšky`);
  over(await p.locator('main a').count() === hodiny.filter((x) => x[2]).length + 1 && await p.locator('main li').count() === 22, 'nesedí počet hodin na stránce');
  await p.click('.zvlast a'); await p.waitForSelector('#temata li'); over(await p.textContent('h1') === 'Vyber si planetu', 'dlaždice Vesmír vede jinam');
  await konec();
}

for (let i = 0; i < CASTI_ODKAZU; i++) chovani[`odkazy${i + 1}`] = () => odkazy(i);
spust({ vypocty, chovani, pruchod });
