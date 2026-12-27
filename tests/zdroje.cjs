// Každá hotová hodina má v zdroje.md tabulku „Ověřeno dvěma zdroji“ a v ní všechny roky, megawatty a hertze z obrazovek.
const fs = require('fs'), path = require('path'), koren = path.join(__dirname, '..');
const chyby = []; let kontrol = 0;
const over = (ok, co) => { kontrol++; if (!ok) chyby.push(co); };
// ČEZ provozuje i Svět energie, všechny jazyky Wikipedie jsou jeden zdroj
const puvod = (url) => { const h = new URL(url).hostname.replace(/^www\./, ''); return /wikipedia\.org$/.test(h) ? 'wikipedie' : /(^|\.)(cez|svetenergie)\.cz$/.test(h) ? 'čez' : h; };
const hodiny = [...new Set([...fs.readFileSync(path.join(koren, 'index.html'), 'utf8').matchAll(/href="([a-z-]+)\/(?:#[a-z0-9-]*)?"/g)].map((m) => m[1]))];
over(hodiny.length >= 9, `hodin je jen ${hodiny.length}`);
for (const h of hodiny) {
  const cast = (fs.readFileSync(path.join(koren, h, 'zdroje.md'), 'utf8').split('## Ověřeno dvěma zdroji')[1] || '').split('\n## ')[0];
  const radky = cast.split('\n').filter((r) => r.startsWith('| ')).slice(1).map((r) => r.split('|').slice(1, -1).map((b) => b.trim()));
  over(radky.length > 0, `${h}: chybí tabulka „Ověřeno dvěma zdroji“`);
  for (const [udaj, ...zdroje] of radky) {
    const z = zdroje.join(' '), kolik = new Set([...z.matchAll(/\]\((https?:[^)]+)\)/g)].map((m) => puvod(m[1])));
    for (const [slova, kdo] of [[/od Vojtěcha Konopy/, 'list'], [/metodický list/, 'metodický list'], [/Český statistický úřad/, 'čsú']]) if (slova.test(z)) kolik.add(kdo);
    over(kolik.size >= 2 || /nezávislý druhý zdroj nemáme/.test(z), `${h}: „${udaj}“ má jen ${kolik.size} zdroj`);
  }
  const text = fs.readFileSync(path.join(koren, h, 'index.html'), 'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;|\u00a0/g, ' '), tabulka = radky.map((r) => r[0]).join(' ');
  for (const [rok] of text.matchAll(/\b(1[6-9]\d\d|20\d\d)\b(?! ?(V|W|MW|kg|m|g|J|otáč))/g)) over(tabulka.includes(rok), `${h}: rok ${rok} není ověřený dvěma zdroji`);
  for (const [cislo] of text.matchAll(/\b\d+ Hz\b/g)) over(tabulka.includes(cislo), `${h}: ${cislo} není ověřeno dvěma zdroji`);
}
console.log(`zdroje: ${hodiny.length} hodin, ${kontrol - chyby.length} z ${kontrol} prošlo`); for (const c of chyby) console.log('  ✗ ' + c);
process.exit(chyby.length ? 1 : 0);
