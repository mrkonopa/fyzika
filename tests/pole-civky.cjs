// Kontrola hodiny Magnetické pole cívky s proudem. Spuštění všeho: npm test, jen téhle hodiny: node tests/pole-civky.cjs
const path = require('path');
const { KOREN, over, otevri, zmer, chyby, projdi, sestaveno, spust } = require('./pomocnik.cjs');
const blizko = (a, b, o = 1e-6) => Math.abs(a - b) <= o;
const krat = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], skal = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0), minus = (a, b) => a.map((v, i) => v - b[i]), delka = (a) => Math.hypot(...a), cosinus = (a, b) => skal(a, b) / delka(a) / delka(b);

// Nezávislý výpočet pole: Biotův–Savartův zákon, součet přes krátké kousky drátu (cívka 8 cm, poloměr 2,5 cm, severní pól vpravo). [x, od osy] v metrech, výsledek v teslách na ampérzávit.
function pole(x, r, kruhu = 80, dilku = 72) {
  let bx = 0, br = 0; const R = 0.025, L = 0.08, a = (2 * Math.PI) / dilku;
  for (let k = 0; k < kruhu; k++) { const x0 = ((k + 0.5) / kruhu - 0.5) * L; for (let i = 0; i < dilku; i++) { const f = (i + 0.5) * a, d = [x - x0, r - R * Math.cos(f), -R * Math.sin(f)], b = krat([0, -R * Math.sin(f) * a, R * Math.cos(f) * a], d), q = delka(d) ** 3; bx += b[0] / q; br += b[1] / q; } }
  return [(1e-7 * bx) / kruhu, (1e-7 * br) / kruhu];
}
const naOse = pole(0.09, 0)[0], stupnu = (z, i, j) => (Math.atan((naOse * z * i * (j ? 5 : 1)) / 20e-6) * 180) / Math.PI;

// Póly cívky vyčtené z kresby: jde se po drátu od levého přívodu, hledá se směr v předních závitech a kde je dlouhá čárka baterie (+).
function zKresby(svg) {
  const cesty = [...svg.matchAll(/<path d="([^"]+)"([^>]*)>/g)].map((m) => ({ d: m[1], a: m[2] })), sire = (n) => cesty.find((c) => c.a.includes(`stroke-width="${n}"`))?.d;
  const useky = [[7, false], [10, true]].flatMap(([n, vpredu]) => [...sire(n).matchAll(/M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)/g)].map((m) => ({ a: [+m[1], +m[2]], b: [+m[3], +m[4]], vpredu })));
  const konce = [...sire(8).matchAll(/M([\d.]+) ([\d.]+)V/g)].map((m) => [+m[1], +m[2]]).sort((a, b) => a[0] - b[0]); let bod = konce[0]; const rada = [];
  while (useky.length) { const i = useky.findIndex((u) => [u.a, u.b].some((q) => Math.hypot(q[0] - bod[0], q[1] - bod[1]) < 0.5)); if (i < 0) break; const [u] = useky.splice(i, 1), otoc = Math.hypot(u.b[0] - bod[0], u.b[1] - bod[1]) < 0.5, k = otoc ? u.a : u.b; rada.push({ vpredu: u.vpredu, dolu: Math.sign(k[1] - bod[1]) }); bod = k; }
  const souvisle = !useky.length && Math.hypot(bod[0] - konce[1][0], bod[1] - konce[1][1]) < 0.5 && rada.every((u, i) => !i || u.vpredu !== rada[i - 1].vpredu), [dolu] = [...new Set(rada.filter((u) => u.vpredu).map((u) => u.dolu))];
  const plus = sire(6)?.match(/^M([\d.]+)/)?.[1], min = sire(15)?.match(/^M([\d.]+)/)?.[1], proud = plus ? (+plus < +min ? 1 : -1) : 0; // proud +1 teče cívkou zleva doprava
  const sipky = cesty.map((c) => c.a.match(/translate\(([\d.]+) ([\d.]+)\) rotate\((-?[\d.]+)\)" fill="var\(--proud\)"/)).filter(Boolean).map((m) => ({ x: +m[1], y: +m[2], dolu: Math.sign(Math.sin((m[3] * Math.PI) / 180)) }));
  const texty = [...svg.matchAll(/<text x="([\d.]+)"[^>]*>([^<]+)</g)].map((m) => ({ x: +m[1], t: m[2] })), kde = (t) => { const q = texty.find((e) => e.t === t); return q && (q.x > 300 ? 'vpravo' : 'vlevo'); };
  return { souvisle, dolu, proud, vpredu: dolu * proud, sever: dolu * proud > 0 ? 'vpravo' : 'vlevo', N: kde('N'), S: kde('S'), otaznik: texty.some((e) => e.t === '?'), sipky, znaky: !plus || (texty.find((e) => e.t === '+')?.x - texty.find((e) => e.t === '−')?.x) * proud < 0 };
}
const sipkySedi = (k) => k.sipky.length === 9 && k.sipky.every((s) => s.dolu === (s.y < 230 ? k.vpredu : (s.x < 300 ? -1 : 1) * k.proud));

// ---------- výpočty ----------
async function vypocty() {
  await sestaveno();
  const nacti = (n) => import(path.join(KOREN, `pole-civky/kod/${n}.js`)), m = await nacti('vypocet'), s = await nacti('schema'), p = await nacti('priklady');
  over(m.CIVKA.delka === 0.08 && m.CIVKA.polomer === 0.025 && m.MAGNETKA === 0.09 && m.ZEME === 20e-6 && m.JADRO === 5 && m.ZAVITY.join() === '10,20,30' && m.NEJVIC === 3, 'jiné rozměry nebo hodnoty, než s jakými počítá test');
  for (const [x, r] of [[0, 0], [0.02, 0.01], [0.04, 0.015], [0.06, 0.02], [0.09, 0], [0.01, 0.05], [-0.07, 0.03], [0.05, 0.045]]) { const a = m.pole(x, r, 1), b = pole(x, r), o = 0.004 * Math.hypot(...b); over(blizko(a[0], b[0], o) && blizko(a[1], b[1], o), `pole v bodě ${x}; ${r}: ${a} místo ${b}`); }
  for (const z of m.ZAVITY) for (let i = 0; i <= 3; i += 0.5) for (const j of [false, true]) over(blizko(m.vychylka({ zavity: z, proud: i, jadro: j }), stupnu(z, i, j), 0.15), `výchylka při ${z} závitech, ${i} A, jádro ${j}`);
  // čáry: po celé délce míří podél pole, uvnitř zleva doprava, uzavřené se opravdu uzavřou
  for (const n of [3, 6]) { const c = m.cary(n, { x: 0.15, r: 0.1 }); over(c.length === n, `čar má být ${n}, je ${c.length}`); for (const { cela, body } of c) { let spatne = 0, kolik = 0; for (let i = 4; i < body.length - 1; i += 9) { const [x, r] = body[i]; if (Math.abs(Math.abs(r) - 0.025) < 0.004 && Math.abs(x) < 0.045) continue; const b = pole(x, r, 40, 40), t = minus(body[i + 1], body[i - 1]); kolik++; if (cosinus(t, b) < 0.999) spatne++; } over(kolik > 5 && !spatne, `čára neleží ve směru pole v ${spatne} z ${kolik} míst`); over(!cela || Math.hypot(...minus(body[0], body[body.length - 1])) < 0.002, 'uzavřená čára se neuzavřela'); } }
  // procvičování: výsledek podle kresby, ne podle vzorce v kódu
  const druhy = new Set(), slovo = (z, r) => r.kroky.join(' ').replace(/<[^>]+>|\u00a0/g, (q) => (q === '\u00a0' ? ' ' : ''));
  for (const z of [...p.LIST, ...Array.from({ length: 400 }, () => p.nahodny())]) {
    const k = zKresby(s.civka({ ...z, sipky: true, poly: 'NS' })), t = slovo(z, p.reseni(z)), jinam = k.sever === 'vpravo' ? 'vlevo' : 'vpravo'; druhy.add(JSON.stringify(z));
    over(k.souvisle && k.znaky && sipkySedi(k), `kresba ${JSON.stringify(z)}: drát nenavazuje nebo šipky nesedí`); over(k.N === k.sever && k.S === jinam, `póly v kresbě ${JSON.stringify(z)}: N ${k.N}, má být ${k.sever}`);
    over(t.includes(k.vpredu > 0 ? 'vpředu míří dolů' : 'vpředu míří nahoru') && t.includes(k.vpredu > 0 ? 'závity jde dolů' : 'závity jde nahoru') && t.includes(k.sever === 'vpravo' ? 'doprava' : 'doleva') && t.includes(k.proud > 0 ? 'zleva' : 'zprava') && !t.includes(k.proud > 0 ? 'zprava' : 'zleva') && t.endsWith(z.co === 'poly' ? `N je ${k.sever}, S je ${jinam}` : `Kladný pól je ${k.proud > 0 ? 'vlevo' : 'vpravo'}`), `řešení ${JSON.stringify(z)}: ${t}`);
  }
  over(druhy.size === 8, `náhodné příklady mají mít všech 8 podob, mají ${druhy.size}`);
  for (let i = 0, z; i < 200; i++) { const n = p.nahodny(z); over(JSON.stringify(n) !== JSON.stringify(z), 'náhodný příklad se opakuje hned po sobě'); z = n; }
}

// ---------- pomůcky ----------
const jdi = async (p, n) => { await p.click('#kolikata'); await p.click(`#obsah button:nth-child(${n})`); await p.waitForTimeout(200); };
const [OTAZKA, VODIC, CIVKA, RUKA, CARY, SILA, ZAPIS, LIST, PRIKLADY] = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const text = async (p, co) => (await p.locator(co).first().innerText()).replace(/\s+/g, ' ').trim();
const dal = async (p, n) => { for (let i = 0; i < n; i++) await p.keyboard.press('ArrowRight'); await p.waitForTimeout(150); };
const volba = async (p, id, h) => { await p.click(`#${id} [data-h="${h}"]`); await p.waitForTimeout(150); };
const model = (p) => p.evaluate(() => window.__hodina.model.kontrola());
const klidne = (p) => p.waitForFunction(() => window.__hodina.model.stoji() && window.__hodina.model.kontrola().strelky.every((s, i, a) => { const m = (window.__m ||= []), r = Math.abs((m[i] ?? 9) - s.uhel) < 1e-6; m[i] = s.uhel; return r; }), null, { polling: 150 });
const stitky = (p) => p.locator('.stitek:visible').evaluateAll((e) => e.map((q) => ({ t: q.textContent, x: q.getBoundingClientRect().left, sever: q.classList.contains('sever'), jih: q.classList.contains('jih') })));
// pravá ruka: prsty se ohýbají kolem osy tak, že podél nich míří palec
function overRuku(r, osa, kde) {
  over(!!r, `${kde}: ruka chybí`); if (!r) return;
  const palec = minus(r.palec[3], r.palec[1]), stred = r.stred; over(cosinus(palec, osa) > 0.9, `${kde}: palec nemíří správným směrem`);
  for (const b of r.prsty) { let o = 0; for (let i = 1; i < b.length; i++) o += skal(krat(minus(b[i - 1], stred), minus(b[i], b[i - 1])), osa); over(o > 0, `${kde}: prsty jdou opačně než u pravé ruky`); }
}
// směr proudu v modelu cívky podle toho, u kterého přívodu je kladný pól; z něj severní pól jako směr magnetického momentu
function overCivku(k, kde, sPoly) {
  over(!k.magnet && (k.rezim === 'sila' || !k.jadro), `${kde}: v cívce straší tyčový magnet nebo jádro`);
  const naproti = k.privody.map(([, b]) => delka(minus(b, k.plus))), proud = naproti[0] < naproti[1] ? 1 : -1; over(Math.min(...naproti) < 0.4 && delka(minus(k.privody[0][0], k.vinuti[0])) < 0.01 && delka(minus(k.privody[1][0], k.vinuti[399])) < 0.01, `${kde}: přívody nevedou od vinutí ke zdroji`);
  let mx = 0; for (let i = 1; i < 400; i++) mx += proud * krat(k.vinuti[i], minus(k.vinuti[i], k.vinuti[i - 1]))[0];
  let otacek = 0; for (let i = 1; i < 400; i++) if (k.vinuti[i - 1][1] < 0 !== k.vinuti[i][1] < 0) otacek += 0.5; over(blizko(otacek, k.zavitu, 0.6), `${kde}: v modelu je ${otacek} závitů, má být ${k.zavitu}`);
  const vid = k.sipky.filter((s) => s.videt), naVinuti = vid.slice(0, -2), naPrivodu = vid.slice(-2); over(naVinuti.length >= 7, `${kde}: šipek proudu je ${vid.length}`);
  for (const s of naVinuti) { const i = k.vinuti.reduce((n, b, j) => (delka(minus(b, s.bod)) < delka(minus(k.vinuti[n], s.bod)) ? j : n), 1), t = minus(k.vinuti[Math.min(399, i + 1)], k.vinuti[i - 1]).map((v) => v * proud); over(cosinus(t, s.smer) > 0.9 && s.bod[2] > 0, `${kde}: šipka na závitu míří proti proudu`); }
  for (const s of naPrivodu) over(s.smer[0] * -proud > 0.9, `${kde}: šipka na přívodu míří proti proudu`);
  if (sPoly) { const n = sPoly.find((s) => s.sever), j = sPoly.find((s) => s.jih); over(n?.t === 'N' && j?.t === 'S' && (n.x > j.x) === mx > 0, `${kde}: N a S jsou obráceně`); }
  return { proud, sever: Math.sign(mx) };
}

const chovani = {
  async otazka() {
    const { p, konec } = await otevri(1280, 720); const uhel = () => p.locator('#obr-otazka .otoc').evaluate((e) => { const m = new DOMMatrix(getComputedStyle(e).transform); return (Math.atan2(m.b, m.a) * 180) / Math.PI; });
    over(blizko(await uhel(), 0, 0.1) && !(await p.locator('#obr-otazka [data-krok]').isVisible()) && !/vychýlí se/i.test(await text(p, '#otazka .slova')), 'odpověď je vidět předem'); await dal(p, 1); await p.waitForTimeout(1400);
    // proud ze zdroje: + je vlevo, levý drát vede nad kompasem nahoru (na sever); pole pod drátem = I × r
    const o = await p.locator('#obr-otazka svg').evaluate((s) => { const t = [...s.querySelectorAll('text')], x = (z) => +t.find((e) => e.textContent === z).getAttribute('x'), sip = [...s.querySelectorAll('[data-krok] path')].map((e) => e.getAttribute('transform').match(/translate\(([\d.]+) ([\d.]+)\) rotate\((-?[\d.]+)\)/).slice(1).map(Number)); return { plus: x('+'), min: x('−'), sip, kompas: +s.querySelector('circle').getAttribute('cx') }; });
    const naSever = o.plus < o.min ? 1 : -1, B = krat([0, naSever, 0], [0, 0, -1]); over(o.sip.filter((q) => q[0] === o.kompas).length === 2 && o.sip.filter((q) => q[0] === o.kompas).every((q) => q[2] === -90 * naSever), 'šipky proudu nejdou od + k −'); const u = await uhel(); over(Math.sign(u) === Math.sign(B[0]) && Math.abs(u) > 30 && Math.abs(u) < 90, `střelka se má vychýlit na západ, úhel ${u}`);
    over(/1820/.test(await text(p, '#otazka .slova')) && !/magnetické pole/.test(await text(p, '#otazka .slova')), 'kroky na první obrazovce'); await dal(p, 1); over(/vzniká magnetické pole/.test(await text(p, '#otazka .slova')), 'závěr první obrazovky'); await konec();
  },

  async vodic() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, VODIC); let k = await model(p); over(!k.magnet && !k.jadro, 'u drátu straší magnet nebo jádro'); over(k.strelky.length === 8 && k.strelky.every((s) => s.uhel === 0) && !k.cary && !k.ruka && k.sipky.every((s) => !s.videt), 'bez proudu mají všechny střelky mířit na sever'); await dal(p, 2); await klidne(p); over(!(await model(p)).ruka, 'ruka je vidět dřív, než se odkryje'); await dal(p, 1);
    for (const [h, I] of [[1, 1], [-1, -1], [1, 1]]) {
      await volba(p, 'proud-dratu', h); await klidne(p); await p.waitForTimeout(100); k = await model(p); const smer = [0, I, 0], kde = `proud ${I > 0 ? 'nahoru' : 'dolů'}`;
      over(k.sipky.length === 2 && k.sipky.every((s) => s.videt && cosinus(s.smer, smer) > 0.99), `${kde}: šipka na drátu`); for (const s of k.strelky) { const B = krat(smer, [s.bod[0], 0, s.bod[2]]); over(cosinus([Math.sin(s.uhel), 0, -Math.cos(s.uhel)], B) > 0.999, `${kde}: střelka nemíří ve směru pole`); }
      over(k.cary && k.smeryCar.length === 12 && k.smeryCar.every((s) => cosinus(s.smer, krat(smer, [s.bod[0], 0, s.bod[2]])) > 0.99), `${kde}: šipky indukčních čar`); overRuku(k.ruka && { ...k.ruka, stred: [0, k.ruka.prsty[1][0][1], 0] }, smer, kde);
    }
    await volba(p, 'proud-dratu', 0); await klidne(p); k = await model(p); over(k.strelky.every((s) => s.uhel === 0) && !k.cary && !k.ruka, 'po vypnutí se mají střelky vrátit k severu'); await konec();
  },

  async civka() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, CIVKA); await dal(p, 2); let k = await model(p); const s = overCivku(k, 'cívka', await stitky(p)); over(k.zavitu === 20 && !k.magnet && k.cary, 'cívka s proudem má mít čáry');
    // šipky čar sedí s polem spočteným zvlášť (1 jednotka modelu = 2,5 cm)
    const sedi = (k, sever) => k.smeryCar.length === 36 && k.smeryCar.every((c) => { const r = Math.hypot(c.bod[1], c.bod[2]) / 40, b = pole(c.bod[0] / 40, r, 40, 40), e = [0, c.bod[1] / 40 / r, c.bod[2] / 40 / r]; return cosinus(c.smer, [b[0] * sever, b[1] * sever * e[1], b[1] * sever * e[2]]) > 0.97; }); over(sedi(k, s.sever), 'šipky indukčních čar u cívky nesedí s polem');
    await dal(p, 1); k = await model(p); const m = await stitky(p); over(k.magnet && k.cary && !(await p.locator('.stitek:visible', { hasText: 'závity' }).count()) && await p.getAttribute('#co-je [data-h=magnet]', 'aria-pressed') === 'true' && sedi(k, m.find((q) => q.sever).x > m.find((q) => q.jih).x ? 1 : -1), 'magnet a jeho čáry');
    await dal(p, 1); k = await model(p); over(!k.baterie, 'bez proudu má být baterie odpojená'); over(!k.magnet && !k.cary && k.sipky.every((q) => !q.videt) && !(await stitky(p)).some((q) => q.sever || q.jih), 'bez proudu nemá mít cívka pole ani póly');
    await volba(p, 'co-je', 'civka'); k = await model(p); over(k.cary && k.baterie, 'tlačítko cívka nevrátí proud'); await p.click('#popisky'); over((await stitky(p)).map((q) => q.t).sort().join() === 'N,S', 'bez popisků mají zůstat jen značky pólů N a S'); await p.click('#popisky'); over(await p.locator('.stitek:visible').count() === 4, 'model má mít 4 popisky');
    const r = await p.locator('#platno').boundingBox(); await p.mouse.move(r.x + r.width * 0.6, r.y + r.height / 2); await p.mouse.down(); await p.mouse.move(r.x + r.width * 0.2, r.y + r.height / 2, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(150); over(await p.evaluate(() => window.__hodina.model.natoceni()) > 0.3, 'model nejde otočit'); await p.click('#narovnat'); await p.waitForTimeout(150); over(await p.evaluate(() => window.__hodina.model.natoceni()) < 0.01, 'Narovnat nevrátí pohled'); await konec();
  },

  async ruka() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, RUKA); over(!(await stitky(p)).some((q) => q.sever) && !(await model(p)).ruka, 'póly nebo ruka jsou vidět předem'); await dal(p, 2); over(!!(await model(p)).ruka && !(await stitky(p)).some((q) => q.sever), 'druhý krok má ukázat jen ruku'); await dal(p, 2);
    for (let i = 0; i < 3; i++) {
      if (i) { await p.click('#prohodit'); await p.waitForTimeout(250); const s = await stitky(p); if (!(await p.evaluate(() => window.__hodina.model.stoji()))) over(!s.some((q) => q.sever || q.t === 'proud') && (await model(p)).sipky.every((q) => !q.videt), 'při otáčení nemají být vidět póly ani proud'); await klidne(p); await p.waitForTimeout(100); }
      const k = await model(p), s = await stitky(p), kde = `přívody prohozené ${i}krát`, c = overCivku(k, kde, s); over(c.sever === (i % 2 ? -1 : 1), `${kde}: severní pól je na špatné straně`); overRuku(k.ruka && { ...k.ruka, stred: [0, 0, 0] }, [c.sever, 0, 0], kde);
      // vpředu (z > 0) jde proud dolů, nebo nahoru
      const j = k.vinuti.findIndex((b, n) => n > 60 && b[2] > 0.95), dolu = (k.vinuti[j + 1][1] - k.vinuti[j][1]) * c.proud < 0; over(await text(p, '#r-kam') === (dolu ? 'dolů' : 'nahoru') && await text(p, '#r-pol') === (c.sever > 0 ? 'vpravo' : 'vlevo'), `${kde}: text říká ${await text(p, '#r-kam')}, ${await text(p, '#r-pol')}`);
    }
    // když nic nejede, nekreslí se
    const n = await p.evaluate(() => new Promise((r) => { let n = 0; const f = window.requestAnimationFrame; window.requestAnimationFrame = (x) => { n++; return f(x); }; setTimeout(() => r(n), 500); })); over(n === 0, `kreslicí smyčka běží naprázdno: ${n} snímků`); await konec();
  },

  async cary() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, CARY); const svg = p.locator('#mapa');
    const stav = () => svg.evaluate((s) => { const r = s.querySelector('#mapa-cary rect'), g = s.querySelector('#magnetka'), t = g.transform.baseVal.consolidate().matrix, u = g.querySelector('.strelka').transform.baseVal.consolidate().matrix, tx = [...s.querySelectorAll('.poly text')]; return { K: (+r.getAttribute('width') - 16) / 0.08, sirka: +r.getAttribute('height'), stred: [+r.getAttribute('x') + r.getAttribute('width') / 2, +r.getAttribute('y') + r.getAttribute('height') / 2], mag: [t.e, t.f], uhel: Math.atan2(u.b, u.a), N: +tx.find((e) => e.textContent === 'N').getAttribute('x'), S: +tx.find((e) => e.textContent === 'S').getAttribute('x'), cary: [...s.querySelectorAll('.cara')].map((e) => ({ cela: /Z$/.test(e.getAttribute('d')), body: e.getAttribute('d').match(/-?[\d.]+ -?[\d.]+/g).map((q) => q.split(' ').map(Number)) })), sipky: [...s.querySelectorAll('path[fill="var(--pole)"]')].map((e) => e.getAttribute('transform').match(/translate\((-?[\d.]+) (-?[\d.]+)\) rotate\((-?[\d.]+)\)/).slice(1).map(Number)) }; });
    let z = await stav(); over(blizko(z.sirka + 10, 0.05 * z.K, 1) && z.N > z.S, 'cívka v mapě má jiný tvar než ve výpočtu'); const B = (z, x, y) => { const b = pole((x - z.stred[0]) / z.K, (z.stred[1] - y) / z.K, 40, 48); return [b[0], -b[1]]; };
    for (const n of [3, 6]) {
      await volba(p, 'hustota', n); z = await stav(); over(z.cary.length === 2 * n && z.cary.some((c) => c.cela), `při volbě ${n} má být ${2 * n} čar`); over(z.sipky.length >= 4 * n && z.sipky.every(([x, y, u]) => cosinus([Math.cos((u * Math.PI) / 180), Math.sin((u * Math.PI) / 180)], B(z, x, y)) > 0.97), 'šipka na čáře nemíří ve směru pole'); for (const c of z.cary.filter((c) => c.cela)) for (const venku of [true, false]) over(z.sipky.some(([x, y]) => Math.abs(y - z.stred[1]) > z.sirka / 2 + 5 === venku && c.body.some((b) => Math.hypot(b[0] - x, b[1] - y) < 0.3)), `uzavřené čáře chybí šipka ${venku ? 'venku' : 'uvnitř'}`);
      const useky = z.cary.map((c) => c.body.slice(1).map((b, i) => [c.body[i], b])), strana = ([a, b], c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])); let kriz = 0; for (let i = 0; i < useky.length; i++) for (let j = i + 1; j < useky.length; j++) for (const u of useky[i]) for (const v of useky[j]) if (strana(u, v[0]) !== strana(u, v[1]) && strana(v, u[0]) !== strana(v, u[1])) kriz++; over(!kriz, 'čáry se kříží');
    }
    // magnetka tažená myší: míří ve směru pole všude, i uvnitř cívky, a neuteče z rámečku
    const o = await svg.boundingBox(), naObr = (x, y) => svg.evaluate((s, [x, y]) => { const q = new DOMPoint(x, y).matrixTransform(s.getScreenCTM()); return [q.x, q.y]; }, [x, y]);
    let [mx, my] = await naObr(...z.mag); await p.mouse.move(mx, my); await p.mouse.down(); for (const [x, y] of [[470, 90], [200, 250], [470, 320], [120, 320], [820, 330], [330, 520], [700, 560], [560, 320]]) { [mx, my] = await naObr(x, y); await p.mouse.move(mx, my, { steps: 3 }); await p.waitForTimeout(40); z = await stav(); over(blizko(z.mag[0], x, 1.5) && blizko(z.mag[1], y, 1.5) && cosinus([Math.sin(z.uhel), -Math.cos(z.uhel)], B(z, ...z.mag)) > 0.999, `magnetka v bodě ${x}; ${y} nemíří ve směru pole nebo nejde za prstem: ${z.mag}`); }
    for (const [x, y] of [[-300, -300], [3000, 2000]]) { await p.mouse.move(o.x + x, o.y + y); await p.waitForTimeout(40); const q = await p.locator('#magnetka').boundingBox(); over(q.x >= o.x - 1 && q.y >= o.y - 1 && q.x + q.width <= o.x + o.width + 1 && q.y + q.height <= o.y + o.height + 1, 'magnetka utekla z rámečku'); } await p.mouse.up();
    const pred = await stav(); await p.mouse.move(o.x + 50, o.y + 50); await p.waitForTimeout(40); over((await stav()).mag.join() === pred.mag.join(), 'magnetka jede za myší i po puštění'); await dal(p, 4); const t = await text(p, '#cary .bok'); over(/Vně cívky vedou od N k S, uvnitř od S k N/.test(t) && /hustší, tam je pole silnější/.test(t), `text: ${t}`); await konec();
  },

  async sila() {
    let { p, konec } = await otevri(1280, 720, { klid: true }); await jdi(p, SILA); await p.focus('#proud');
    for (const zav of [10, 20, 30]) for (const j of [0, 1]) { await volba(p, 'zavity', zav); await volba(p, 'jadro', j); await p.focus('#proud'); await p.keyboard.press('Home'); let minule = -1; for (let i = 0; i <= 3; i += 0.5) { if (i) await p.keyboard.press('ArrowRight'); await p.waitForTimeout(50); const k = await model(p), ma = stupnu(zav, i, j), kde = `${zav} závitů, ${i} A, jádro ${j}`, A = `${String(i).replace('.', ',')} A`; over(await text(p, '#h-uhel') === `${Math.round(ma)}°` && blizko((k.strelky[0].uhel * 180) / Math.PI, ma, 0.3), `${kde}: kompas ukazuje ${await text(p, '#h-uhel')}, má být ${Math.round(ma)}°`); over(ma > minule, 'větší proud má vychýlit víc'); minule = ma; over(k.zavitu === zav && k.jadro === !!j && k.displej.replace(/\u00a0/g, ' ') === A && await text(p, '#proud-h') === A, `${kde}: model ukazuje ${k.zavitu} závitů, ${k.displej}`); if (i) overCivku(k, kde); else over(k.sipky.every((s) => !s.videt), 'při 0 A nemají být vidět šipky proudu'); over(await p.locator('.stitek:visible', { hasText: 'jádro' }).count() === j, 'popisek jádra'); } }
    // severní pól je vpravo, takže střelka vpravo od cívky míří severním pólem od ní, doprava
    const k = await model(p); over(k.strelky[0].uhel > 0 && k.strelky[0].bod[0] > 0, 'střelka se má vychýlit od cívky'); await konec();
    ({ p, konec } = await otevri(1280, 720)); await jdi(p, SILA); await volba(p, 'jadro', 1); const a = (await model(p)).strelky[0].uhel; await klidne(p); const b = (await model(p)).strelky[0].uhel; over(b > a && blizko((b * 180) / Math.PI, stupnu(20, 1, 1), 0.5), 'střelka má dojet plynule'); await konec();
  },

  async list() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, LIST); // odpovědi podle Vojtova řešení listu 1
    const ma = [['Magnetické pole', 'kružnice'], ['mnoha závitů', 'izolací'], ['značka', 'skutečná cívka'], ['severní pól N', 'jižní pól magnetky'], ['Změním směr proudu', 'prohodit přívody'], ['prsty ukazovaly', 'palec ukazuje severní pól N', 'Palec ukazuje směr proudu, prsty směr indukčních čar'], ['větším proudem, větším počtem závitů, vložením jádra', 'menším proudem, menším počtem závitů, vyjmutím jádra'], ['V a) jde předními závity dolů, v b) nahoru'], ['Myšlené uzavřené čáry', 'od severního pólu N k jižnímu pólu S']];
    over(await p.locator('#list .otazky button').count() === ma.length, 'počet otázek'); for (const [i, slova] of ma.entries()) { await p.click(`#list .otazky button:nth-child(${i + 1})`); const pred = await text(p, '#list .text'); if (i === 7) { const s = await p.locator('#list .dvojice svg').evaluateAll((e) => e.map((q) => q.outerHTML)); over(s.length === 2 && s.map(zKresby).every((k) => k.otaznik && !k.N && !k.sipky.length), 'úloha 8 prozrazuje póly'); } await p.click('#list .odpoved > button'); const t = await text(p, '#list .text'); over(slova.every((s) => t.includes(s)), `otázka ${i + 1}: chybí ${slova.filter((s) => !t.includes(s))}`); over(!pred.includes(slova[0]), `otázka ${i + 1}: odpověď je vidět předem`); if (i === 7) { const [a, b] = (await p.locator('#list .dvojice svg').evaluateAll((e) => e.map((q) => q.outerHTML))).map(zKresby); over(a.N === 'vpravo' && b.N === 'vlevo' && [a, b].every((k) => k.N === k.sever && k.souvisle && sipkySedi(k)) && a.vpredu === 1 && b.vpredu === -1, `úloha 8: a ${a.N}, b ${b.N}`); } }
    await jdi(p, ZAPIS); await dal(p, 4); const k = zKresby(await p.locator('#obr-zapis svg').evaluate((e) => e.outerHTML)), t = await text(p, '#zapis .zapis'); over(k.N === k.sever && sipkySedi(k) && /prsty ukazují směr proudu v závitech, palec ukazuje severní pól/.test(t) && /Vně cívky vedou od N k S/.test(t), `zápis: ${t}`);
    // procvičování přečtené z obrazovky
    await jdi(p, PRIKLADY); const obr = () => p.locator('#priklady .obrazek svg').evaluate((e) => e.outerHTML); for (let i = 0; i < 16; i++) {
      if (i < 4) await p.click(`#priklady .cisla button:nth-child(${i + 1})`); else await p.click('.novy'); const poly = /severní pól/.test(await text(p, '#priklady .zadani')); let k = zKresby(await obr()); over(k.otaznik && !k.sipky.length && (poly ? !k.N && k.proud : k.N && !k.proud), 'zadání prozrazuje výsledek nebo mu něco chybí'); const zad = k;
      await dal(p, 1); k = zKresby(await obr()); over(!!k.sipky.length === poly && k.otaznik, 'první krok má ukázat proud jen tam, kde ho známe'); await dal(p, 2); k = zKresby(await obr()); const v = await text(p, '#priklady .vysl'); over(!k.otaznik && k.N === k.sever && sipkySedi(k) && k.dolu === zad.dolu && (poly ? k.proud === zad.proud && v === `N je ${k.sever}, S je ${k.sever === 'vpravo' ? 'vlevo' : 'vpravo'}` : k.N === zad.N && v === `Kladný pól je ${k.proud > 0 ? 'vlevo' : 'vpravo'}`), `příklad ${i + 1}: ${v}`); }
    await konec();
  },

  async nahrada() {
    let { p, konec } = await otevri(1280, 720, { klid: true, pred: () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; } }); const obr = () => p.locator('#nahrada svg').evaluate((e) => e.outerHTML), bezVad = async (kde) => { over(await p.locator('#nahrada .nahradni').isVisible(), 'bez WebGL chybí náhradní kresba'); const v = (await p.evaluate(zmer)).vady; over(v.length === 0, `bez WebGL, ${kde}: ${v.slice(0, 2)}`); };
    await jdi(p, VODIC); for (const I of [0, 1, -1]) { await volba(p, 'proud-dratu', I); const s = await obr(), st = [...s.matchAll(/translate\((-?[\d.]+) (-?[\d.]+)\)"><circle r="25".*?rotate\((-?[\d.]+)\)/g)].map((m) => m.slice(1).map((v) => (+v * 1))); over(st.length === 8 && st.every(([x, y, u]) => { const a = (u * Math.PI) / 180, B = krat([0, 0, I], [x, -y, 0]); return I ? cosinus([Math.sin(a), Math.cos(a), 0], B) > 0.999 : u === 0; }), `bez WebGL, proud ${I}: střelky`); over(/k nám/.test(await text(p, '#nahrada')) === (I > 0) && /od nás/.test(await text(p, '#nahrada')) === (I < 0), 'bez WebGL: popis směru proudu'); await bezVad(`drát ${I}`); }
    await jdi(p, RUKA); await dal(p, 4); for (let i = 0; i < 2; i++) { const k = zKresby(await obr()); over(k.N === k.sever && sipkySedi(k) && k.N === await text(p, '#r-pol') && (k.vpredu > 0 ? 'dolů' : 'nahoru') === await text(p, '#r-kam'), `bez WebGL, ruka: N ${k.N}`); await bezVad('ruka'); await p.click('#prohodit'); await p.waitForTimeout(100); }
    await jdi(p, CIVKA); await dal(p, 2); await bezVad('cívka'); await volba(p, 'co-je', 'bez'); let c = zKresby(await obr()); over(!c.proud && !c.N && !c.sipky.length, 'bez WebGL: cívka bez proudu má mít odpojenou baterii'); await bezVad('bez proudu'); await volba(p, 'co-je', 'magnet'); over((await obr()).includes('Tyčový magnet') && !(await obr()).includes('--med'), 'bez WebGL: místo magnetu je cívka'); await bezVad('magnet'); await jdi(p, SILA); await volba(p, 'zavity', 30); await bezVad('síla'); over(blizko(+(await obr()).match(/class="strelka" transform="rotate\((-?[\d.]+)\)/)[1], stupnu(30, 1, 0), 0.3), 'bez WebGL: střelka vedle cívky');
    chyby.splice(0, chyby.length, ...chyby.filter((c) => !/WebGL/i.test(c))); await konec();
    ({ p, konec } = await otevri(1280, 720, { klid: true })); await jdi(p, RUKA); await dal(p, 4); await p.click('#prohodit'); await p.waitForTimeout(80); over(await p.evaluate(() => window.__hodina.model.stoji()) && overCivku(await model(p), 'omezený pohyb', await stitky(p)).sever === -1, 'při omezeném pohybu se má ruka přehodit hned'); await jdi(p, OTAZKA); over(await p.locator('.otoc').evaluate((e) => getComputedStyle(e).transitionDuration) === '0s', 'při omezeném pohybu se má střelka přehodit hned'); await konec();
  },
};

async function pruchod(w, h) {
  const { p, konec } = await otevri(w, h);
  const r = await projdi(p, w, h, { casti: 9, stavy: {
    async vodic(kontrola) { for (const i of [1, -1, 0]) { await volba(p, 'proud-dratu', i); await klidne(p); await kontrola(`drát, proud ${i}`); } },
    async civka(kontrola) { for (const i of ['magnet', 'bez', 'civka']) { await volba(p, 'co-je', i); await kontrola(`cívka, ${i}`); } },
    async ruka(kontrola) { await dal(p, 4); await kontrola('ruka'); await p.click('#prohodit'); await klidne(p); await kontrola('ruka po prohození'); await p.click('#prohodit'); await klidne(p); },
    async cary(kontrola) { await volba(p, 'hustota', 6); await kontrola('čáry při 2 A'); },
    async sila(kontrola) { await volba(p, 'jadro', 1); for (const n of [10, 30]) { await volba(p, 'zavity', n); await kontrola(`síla, ${n} závitů s jádrem`); } },
    async priklady(kontrola) { for (let i = 0; i < 8; i++) { await p.click('.novy'); await kontrola('náhodný příklad'); await dal(p, 3); await kontrola('náhodný příklad s výsledkem'); } await p.click('.cisla button'); },
  } });
  over(r.kroku > 40 && r.kroku < 80, `kroků ${r.kroku}`);
  await p.click('#kolikata'); over(await p.locator('#obsah button').count() === 9, 'obsah má 9 položek'); const v = (await p.evaluate(zmer)).vady; over(v.length === 0 || v.every((x) => /přes sebe/.test(x)), `otevřený obsah: ${v.slice(0, 2)}`);
  r.hotovo(); await konec();
}

spust({ vypocty, chovani, pruchod });
