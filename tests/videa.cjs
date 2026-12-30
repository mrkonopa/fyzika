// Videa k hodinám: každá hodina má právě jedno, odkaz vede do nového okna a z cizího serveru se předem nenačte nic.
// Použití: node tests/videa.cjs [hodina …]; node tests/videa.cjs zive (zeptá se YouTube a ČT edu, jestli videa ještě existují)
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { KOREN, otevri, zmer, chyby, cizi } = require('./pomocnik.cjs'), { HODINY } = require('../sestav.cjs');
const zive = process.argv[2] === 'zive', vybrane = !zive && process.argv.length > 2 ? process.argv.slice(2) : HODINY;
const vady = [], over = (podm, co) => { pocet++; if (!podm) vady.push(co); }; let pocet = 0;
const ODKAZ = /^https:\/\/(www\.youtube\.com\/watch\?v=[\w-]{11}|edu\.ceskatelevize\.cz\/video\/\d+-[a-z0-9-]+)$/;
const cti = (h) => { const t = fs.readFileSync(path.join(KOREN, h, 'index.html'), 'utf8'), s = t.match(/<section class="cast" id="video"[\s\S]*?<\/section>/g) || []; return { t, s, a: (s[0] || '').match(/<a ([^>]*)>/)?.[1] || '', url: (s[0] || '').match(/href="([^"]*)"/)?.[1] }; };
const stahni = (u, ...dal) => { try { return execFileSync('curl', ['-s', '-m', '30', '-A', 'fyzika-kontrola/1.0', '-G', '-w', '\n%{http_code}', u, ...dal], { encoding: 'utf8' }); } catch { return '\n000'; } };
(async () => {
  const videne = new Set();
  for (const h of vybrane) {
    const { t, s, a, url } = cti(h); over(s.length === 1, `${h}: obrazovek s videem je ${s.length}`); if (!s.length) continue;
    over(ODKAZ.test(url), `${h}: divný odkaz ${url}`); over(!videne.has(url), `${h}: stejné video už je u jiné hodiny`); videne.add(url);
    over(/target="_blank"/.test(a) && /rel="noopener"/.test(a), `${h}: odkaz se musí otevřít v novém okně`);
    over(!/<(iframe|video|img|script|embed|object)/.test(s[0]), `${h}: video se nesmí načítat předem`); over(t.indexOf(s[0]) < t.indexOf('id="zapis"') && t.indexOf(s[0]) > t.indexOf('id="otazka"'), `${h}: video má být před zápisem`);
    over(s[0].includes(url.includes('ceskatelevize') ? 'na stránkách ČT edu' : 'na YouTube'), `${h}: napsané je jiné místo, než kam odkaz vede`);
    const ot = [...s[0].matchAll(/<li>(.*?)<\/li>/g)].map((q) => q[1]); over(ot.length === 3 && ot.every((q) => q.endsWith('?')), `${h}: k videu patří tři otázky`);
    if (zive) {
      const q = url.includes('youtube') ? stahni('https://www.youtube.com/oembed', '--data-urlencode', 'format=json', '--data-urlencode', `url=${url}`) : stahni(url), nazev = q.match(/"title":"((?:[^"\\]|\\.)*)"/)?.[1] || q.match(/<h1[^>]*>\s*([^<]*)/)?.[1]?.trim();
      over(q.endsWith('\n200') && nazev, `${h}: video neodpovídá (${q.slice(-3)}) ${url}`); console.log(`${h}: ${nazev && JSON.parse(`"${nazev}"`)}`); continue;
    }
    for (const [w, v, dotyk] of [[1920, 1080], [1366, 641], [1280, 593], [1180, 746, true], [1024, 694, true]]) {
      const pred = cizi.length, { p, konec } = await otevri(w, v, { cesta: `${h}/#video`, dotyk }), kde = `${h} ${w}×${v}`;
      const m = await p.evaluate(zmer); over(m.id === 'video', `${kde}: otevřelo se ${m.id}`); over(!m.vady.length, `${kde}: ${m.vady.slice(0, 3).join(' | ')}`); over(m.nejmensi >= 0.0165, `${kde}: malé písmo ${m.nejmensi.toFixed(4)}`);
      over(cizi.length === pred, `${kde}: něco se načetlo odjinud`);
      if (w === 1366) { // klepnutí jako učitel: video ven, hodina zůstane, kde byla
        await p.context().route(/youtube|ceskatelevize/, (r) => r.fulfill({ contentType: 'text/html', body: '<title>video</title>' }));
        const [okno] = await Promise.all([p.context().waitForEvent('page', { timeout: 8000 }).catch(() => null), p.click('.platno-videa')]); over(okno, `${kde}: video se neotevřelo v novém okně`); if (!okno) { await konec(); continue; } await okno.waitForLoadState(); over(okno.url() === url, `${kde}: otevřelo se ${okno.url()}`); over(await okno.evaluate(() => window.opener === null), `${kde}: cizí stránka vidí na hodinu`);
        await okno.close(); over(await p.evaluate(() => document.querySelector('.cast.je').id) === 'video', `${kde}: hodina po zavření videa utekla`); await p.keyboard.press('ArrowRight'); over(await p.evaluate(() => document.querySelector('.cast.je').id) === 'zapis', `${kde}: po videu má přijít zápis`);
      }
      await konec();
    }
  }
  over(!chyby.length, `chyby na stránce: ${chyby.slice(0, 3).join(' | ')}`); for (const x of vady) console.log(`  ✗ ${x}`); console.log(`videa${zive ? ' naživo' : ''}: ${vybrane.length} hodin, ${pocet - vady.length} z ${pocet} prošlo`); process.exitCode = vady.length ? 1 : 0;
})();
