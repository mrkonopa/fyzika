// Pomůcky společné kontrolám hodin 17 až 21: ovládání stránky, čtení textů a kreseb, společné části.
const fs = require('fs'), path = require('path'), { KOREN, over, otevri, projdi } = require('./pomocnik.cjs');
const nacti = (hodina, n) => import(path.join(KOREN, `${hodina}/kod/${n}.js`)), blizko = (a, b, o = 1e-6) => Math.abs(a - b) <= o;
const cisty = (t) => t.replace(/<\/?(tspan|b|sub|sup|i)\b[^>]*>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
const texty = (svg) => [...svg.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map((q) => cisty(q[1])), kolik = (svg, co) => svg.split(co).length - 1;
const stranka = (hodina) => cisty(fs.readFileSync(path.join(KOREN, hodina, 'index.html'), 'utf8')), tabulka = (hodina) => cisty(fs.readFileSync(path.join(KOREN, hodina, 'zdroje.md'), 'utf8').split('## Ověřeno dvěma zdroji')[1] || '');
const jdi = async (p, n) => { await p.click('#kolikata'); await p.click(`#obsah button:nth-child(${n})`); await p.waitForTimeout(200); };
const text = async (p, co) => cisty(await p.locator(co).first().innerHTML()), dal = async (p, n = 1) => { for (let i = 0; i < n; i++) await p.keyboard.press('ArrowRight'); await p.waitForTimeout(120); };
const model = (p) => p.evaluate(() => window.__hodina.model.kontrola()), vidi = (p, co) => p.locator(co).first().isVisible(), kresba = (p, co) => p.locator(co).first().evaluate((x) => x.outerHTML), viditelnych = (p, co) => p.locator(`${co}:visible`).count();
const maStitky = async (p, cekam, kde) => { const t = (await p.locator('#scena [data-kotva]:visible').allTextContents()).map((q) => q.replace(/\u00a0/g, ' ')).sort().join('; '); over(t === [...cekam].sort().join('; '), `${kde}: popisky ${t}`); };
const naprazdno = (p) => p.evaluate(() => new Promise((r) => { let n = 0; const f = window.requestAnimationFrame; window.requestAnimationFrame = (x) => { n++; return f(x); }; setTimeout(() => { window.requestAnimationFrame = f; r(n); }, 500); }));
const posun = async (p, id, x) => { await p.locator(`#${id}`).fill(String(x)); await p.evaluate(() => document.activeElement.blur()); await p.waitForTimeout(80); }, stisknuto = (p, id, h) => p.getAttribute(`#${id} [data-h="${h}"]`, 'aria-pressed').then((x) => x === 'true');
const bezWebGL = () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; };
const kroky = (p, dt, n) => p.evaluate(([d, k]) => { const m = window.__hodina.model; for (let i = 0; i < k; i++) m.krok(d, false); return m.kontrola(); }, [dt, n]);
// odkrývání po krocích: na obrazovce `cast` je po n krocích vidět přesně to, co má být
const odkryvani = async (p, cast, n, co) => { for (let i = 1; i <= n; i++) { await dal(p); for (const [vyber, kdy] of Object.entries(co)) over(await viditelnych(p, `#${cast} ${vyber}`) === (typeof kdy === 'number' ? +(i >= kdy) : typeof kdy === 'function' ? kdy(i) : Math.min(i, kdy.pocet)), `${cast}, krok ${i}: ${vyber}`); } };
// zápis do sešitu po odstavcích a celý pracovní list: znění otázek doslova, odpověď až po klepnutí
async function zapisAList(p, { zapis, list, odstavcu, otazky, odpovedi }) {
  await jdi(p, zapis); await odkryvani(p, 'zapis', odstavcu, { '.zapis p': { pocet: odstavcu } }); await jdi(p, list); over(await p.locator('#list .otazky button').count() === otazky.length, 'počet otázek');
  for (let q = 0; q < otazky.length; q++) { const b = `#list .otazky button:nth-child(${q + 1})`; await p.click(b); const pred = await text(p, '#list .text'), hlava = (await p.locator(b).innerText()).replace(/\s+/g, ' ').trim(); over(hlava === `${q + 1} ${otazky[q]}` && await text(p, '#list .odpoved h2') === otazky[q], `znění otázky ${q + 1}: ${hlava}`); await p.click('#list .odpoved > button'); const t = await text(p, '#list .text'); over(odpovedi[q].every((x) => t.includes(x) && !pred.includes(x)), `odpověď ${q + 1}: ${t}`); }
  over(await p.isDisabled('#dal'), 'konec hodiny');
}
// průchod celou hodinou v jedné velikosti: každý krok, každá otázka, obsah, písmo, prsty na obrazovce
async function pruchodHodinou(w, h, { casti, cekat, stavy, otazek, krokuOd }) {
  const { p, konec } = await otevri(w, h);
  const r = await projdi(p, w, h, { casti, cekat, stavy: { ...stavy(p), async list(kontrola) { for (let i = 1; i <= otazek; i++) { await p.click(`#list .otazky button:nth-child(${i})`); await p.click('#list .odpoved > button'); await kontrola(`otázka ${i}`); await p.click('#list .odpoved > button'); } await p.click('#list .otazky button:nth-child(1)'); } } });
  over(r.kroku >= krokuOd && r.kroku < krokuOd * 2, `kroků ${r.kroku}`); await p.click('#kolikata'); over(await p.locator('#obsah button').count() === casti, `obsah má ${casti} položek`);
  const o = await p.locator('#obsah').evaluate((x) => { const q = x.getBoundingClientRect(), b = [...x.querySelectorAll('button')]; return { ok: q.left >= 0 && q.bottom <= innerHeight, pres: b.filter((y) => y.scrollWidth > y.clientWidth + 1).length }; }); over(o.ok && !o.pres, `obsah se nevejde ${JSON.stringify(o)}`);
  r.hotovo(); await konec();
}
const prekryv = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
module.exports = { nacti, blizko, cisty, texty, kolik, stranka, tabulka, jdi, text, dal, model, vidi, kresba, viditelnych, maStitky, naprazdno, posun, stisknuto, bezWebGL, kroky, odkryvani, zapisAList, pruchodHodinou, prekryv };
