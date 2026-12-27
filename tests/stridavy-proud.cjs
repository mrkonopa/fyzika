// Kontrola hodiny Střídavý proud. Spuštění všeho: npm test, jen téhle hodiny: node tests/stridavy-proud.cjs
const path = require('path');
const { KOREN, over, otevri, zmer, chyby, projdi, sestaveno, spust } = require('./pomocnik.cjs');
const blizko = (a, b, o = 1e-6) => Math.abs(a - b) <= o;

// ---------- výpočty ----------
async function vypocty() {
  await sestaveno();
  const m = await import(path.join(KOREN, 'stridavy-proud/kod/vypocet.js')), h = 1e-6;
  over(m.FREKVENCE.join() === '0.25,0.4,0.5,0.8,1' && m.POMALU === 0.25, 'jiné frekvence než v zadání');
  for (const f of m.FREKVENCE) {
    over(blizko(f * m.perioda(f), 1), `perioda k ${f} Hz`);
    const T = 1 / f; let soucet = 0, nej = 0;
    for (let i = 0; i < 400; i++) {
      const t = ((i + 0.37) * T) / 400, p = m.proud({ f }, t), zmena = -(m.pole(f, t + h) - m.pole(f, t - h)) / (2 * h);
      over(blizko(p, (m.CITLIVE / (2 * Math.PI)) * zmena, 1e-4), `proud při ${f} Hz v čase ${t} neodpovídá rychlosti změny pole`);
      over(blizko(m.proud({ f }, t + T), p) && blizko(m.proud({ f }, t + T / 2), -p), `za periodu se má proud opakovat, za půlku obrátit (${f} Hz, ${t} s)`);
      over(m.proud({ f, komutator: true }, t) >= 0 && blizko(m.proud({ f, komutator: true }, t), Math.abs(p)), 'komutátor má dávat proud jedním směrem');
      soucet += p; nej = Math.max(nej, Math.abs(p));
    }
    over(blizko(soucet, 0, 1e-6), 'za celou periodu má téct stejně sem i tam'); over(blizko(nej, 32 * f, 0.001) && blizko(m.nejvic({ f }), 32 * f), `největší proud při ${f} Hz: ${nej}`);
  }
  let zmen = 0; for (let i = 0; i < 100000; i++) if (Math.sign(m.proud({ f: 50 }, (i + 0.5) / 100000)) !== Math.sign(m.proud({ f: 50 }, (i + 1.5) / 100000))) zmen++;
  over(zmen === 100, `při 50 Hz se směr za sekundu změní ${zmen}krát, v hodině je stokrát`);
}

// ---------- pomůcky ----------
const ted = (p) => p.evaluate(() => window.__hodina.ted());
const klid = (p) => p.waitForFunction(() => !window.__hodina.ted().jede, null, { timeout: 30000 });
const cas = async (p, t) => { await p.evaluate((x) => window.__hodina.cas(x), t); await p.waitForTimeout(120); };
const jdi = async (p, n) => { await p.click('#kolikata'); await p.click(`#obsah button:nth-child(${n})`); await p.waitForTimeout(200); };
// text v grafu nesmí ležet na čáře (měří se body podél všech čar)
const naCare = () => [...document.querySelectorAll('.cast.je svg.prubeh')].flatMap((s) => { const m = s.getScreenCTM(), body = [...s.querySelectorAll('path')].flatMap((c) => { const d = c.getTotalLength(); return Array.from({ length: Math.ceil(d / 3) + 1 }, (_, i) => c.getPointAtLength(i * 3).matrixTransform(m)); }); return [...s.querySelectorAll('text')].filter((x) => { const q = x.getBoundingClientRect(), o = q.height * 0.2; return body.some((b) => b.x > q.left && b.x < q.right && b.y > q.top + o && b.y < q.bottom - o); }).map((x) => x.textContent); });
const [MODEL, PRINCIP, PERIODA, SIT, ELEKTRARNA, DRUHY, ZAPIS] = [2, 3, 4, 5, 6, 7, 8];
const text = async (p, co) => (await p.locator(co).innerText()).replace(/\s+/g, ' ').trim();
const krat = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], skalar = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

const chovani = {
  // V jádru stojících cívek míří pole nahoru nebo dolů podle toho, který pól je u nich.
  // Směr i velikost proudu z tvaru drátu v modelu: tok polem uzavřenou smyčkou a jeho změna (Faradayův zákon a pravidlo pravé ruky)
  async smer() {
    const { p, konec } = await otevri(1280, 720); let pomer = {};
    for (const [obr, rezim] of [[PRINCIP, 'krouzky'], [DRUHY, 'komutator'], [ELEKTRARNA, 'magnet']]) {
      await jdi(p, obr); if (rezim === 'komutator') await p.click('#druhy [data-rezim=komutator]');
      const v = async (t) => { await cas(p, t); return p.evaluate(() => ({ ...window.__hodina.model.kontrola(), dilky: window.__hodina.ted().dilky })); };
      const tok = (k) => { let s = [0, 0, 0]; k.vinuti.forEach((a, i) => { const c = krat(a, k.vinuti[(i + 1) % k.vinuti.length]); s = s.map((x, j) => x + c[j] / 2); }); return skalar(s, rezim === 'magnet' ? [0, k.sever[1], 0] : [0, -1, 0]); };
      for (const t of [1, 0.35, 1.6, 2.3, 3, 3.7, 4.4]) {
        const a = await v(t - 0.02), b = await v(t + 0.02), k = await v(t), napeti = -(tok(b) - tok(a)) / 0.04;
        over(k.rezim === rezim, `model ukazuje ${k.rezim} místo ${rezim}`);
        // drát začíná koncem u horního vodiče; kladné napětí žene proud od začátku ke konci, tedy ven dolním vodičem
        let ven = -napeti; if (rezim === 'komutator') { over(k.lamely[0][1] * k.lamely[1][1] < 0, 'půlky komutátoru mají být proti sobě'); if (k.lamely[0][1] < 0) ven = -ven; }
        over(Math.sign(ven) === Math.sign(k.dilky), `${rezim}, čas ${t} s: z tvaru drátu teče proud ${ven > 0 ? 'k' : 'od'} přístroji, hodina tvrdí opak`);
        // přívody ke komutátoru smyčku o 1,5° natočí, proto dovolená odchylka 3 % z největšího proudu
        pomer[rezim] ??= ven / k.dilky; over(pomer[rezim] > 0 && blizko(ven / pomer[rezim], k.dilky, 0.24), `${rezim}, čas ${t} s: velikost proudu neodpovídá změně pole`);
        over(k.sipky.every((s) => s.videt) && k.sipky[0].odZdroje === Math.sign(k.dilky) && k.sipky[1].odZdroje === -Math.sign(k.dilky), `${rezim}, čas ${t} s: šipky neukazují stejně dokola`);
        over(k.konce[0] < k.konce[1], 'horní vodič má vést do levé svorky'); over(blizko((k.rucka * 180) / Math.PI / 6, k.dilky, 0.01), `ručička ukazuje ${(k.rucka * 180) / Math.PI / 6}, má ${k.dilky}`);
        if (rezim !== 'magnet') over(blizko(k.znacka[1] / 0.85, Math.sin((Math.PI * t) / 2), 0.01), 'výška označené strany má odpovídat výšce bodu v grafu');
        const st = +(await p.getAttribute('#rez g g', 'transform')).match(/rotate\((-?[\d.]+)/)[1]; over(blizko(((st + 90 * t) % 360 + 360) % 360, 0, 0.1) || blizko(((st + 90 * t) % 360 + 360) % 360, 360, 0.1), `řez je natočený o ${st}°, má být ${-90 * t}°`);
      }
    }
    await konec();
  },

  // každý krok otočí cívku o čtvrtinu a zastaví čas
  async kroky() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, PRINCIP);
    const zmena = [8, 0, -8, 0], stoji = p.locator('#stoji'); let t = await ted(p); await p.waitForTimeout(400); over((await ted(p)).t === 0 && t.t === 0 && !(await stoji.isVisible()), 'cívka se točí sama od sebe');
    for (let n = 1; n <= 4; n++) { await p.keyboard.press('ArrowRight'); over((await ted(p)).jede, `krok ${n} cívku neroztočil`); await klid(p); t = await ted(p); over(blizko(t.t, n) && blizko(t.dilky, zmena[n - 1], 1e-6) && await stoji.isVisible(), `po kroku ${n}: čas ${t.t}, proud ${t.dilky}`); }
    // graf: v daném čase leží čára ve výšce sinusovky
    const m = await p.evaluate(() => { const c = document.getElementById('graf'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height), u = parseFloat(getComputedStyle(document.documentElement).fontSize) * (c.width / c.clientWidth), L = 1.4 * u, P = c.width - 9.4 * u; return [0.5, 1, 1.5, 2.5, 3, 3.5].map((s) => { const x = Math.round(L + (s / 8) * (P - L)); let a = 0, n = 0; for (let y = 0; y < c.height; y++) { const i = (y * c.width + x) * 4; if (d.data[i + 3] > 200 && Math.abs(d.data[i] - 143) < 25 && Math.abs(d.data[i + 1] - 74) < 25 && Math.abs(d.data[i + 2] - 20) < 30) { a += y; n++; } } const y0 = (c.height - 2.3 * u) / 2; return [s, n ? (y0 - a / n) / ((62 / 105) * y0) : null]; }); });
    for (const [s, v] of m) over(v !== null && blizko(v, Math.sin((Math.PI * s) / 2), 0.04), `graf v čase ${s} s je ve výšce ${v}, má být ${Math.sin((Math.PI * s) / 2)}`);
    await p.keyboard.press('ArrowRight'); await p.waitForTimeout(200); t = await ted(p); over(t.t === 4 && !t.jede, 'poslední krok už nemá točit'); over(await p.textContent('#dal-text') === 'Další', 'po pěti krocích má být „Další“');
    await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(100); t = await ted(p); over(t.t === 3 && !t.jede, `krok zpátky má vrátit cívku na tři čtvrtiny, je ${t.t}`);
    for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(100); over((await ted(p)).t === 0, 'zpátky na začátek');
    await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await klid(p); over(blizko((await ted(p)).t, 2), 'dva rychlé kroky mají skončit po půlotáčce');
    // roztočit, zastavit, navázat krokem, odejít
    await p.click('#spust'); await p.waitForTimeout(700); over((await ted(p)).jede && (await ted(p)).t > 2.3 && await p.textContent('#spust-text') === 'Zastavit' && !(await stoji.isVisible()), 'Roztočit neroztočí'); await p.click('#spust'); t = await ted(p); await p.waitForTimeout(300); over((await ted(p)).t === t.t && await stoji.isVisible(), 'Zastavit nezastaví čas');
    await p.keyboard.press('ArrowRight'); await klid(p); over(blizko((await ted(p)).t, 3), 'krok po ručním točení má skončit po třech čtvrtinách');
    await p.click('#spust'); await jdi(p, SIT); t = await ted(p); await p.waitForTimeout(300); over(!t.jede && (await ted(p)).t === t.t, 'cívka se točí i na obrazovce bez modelu');
    await jdi(p, PRINCIP); over((await ted(p)).t === 3, 'po návratu má cívka stát tam, kde jsou odkryté kroky');
    await konec();
  },

  async perioda() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, PERIODA);
    const g = async () => (await ted(p)).graf; over((await g()).T === null, 'perioda je v grafu vidět dřív, než se odkryje');
    for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowRight'); await p.focus('#frekvence'); await p.keyboard.press('Home');
    for (const [i, f, T, nej] of [[0, '0,25', '4', 2], [1, '0,4', '2,5', 3.2], [2, '0,5', '2', 4], [3, '0,8', '1,25', 6.4], [4, '1', '1', 8]]) {
      if (i) await p.keyboard.press('ArrowRight'); await p.waitForTimeout(150); const s = +T.replace(',', '.');
      over(await text(p, '.h-otacky') === f && await text(p, '.h-frekvence') === `${f} Hz` && await text(p, '.h-perioda') === `${T} s`, `údaje při ${f}: ${await text(p, '.veliciny')}`);
      const z = (await g()).T; over(z && blizko(z.do - z.od, s) && z.od >= 0 && z.do <= 8, `značka T v grafu má délku ${z && z.do - z.od}, má ${s}`);
      await cas(p, Math.ceil(8 / s) * s + s / 4); over(blizko((await ted(p)).dilky, nej, 1e-6), `největší výchylka při ${f} Hz: ${(await ted(p)).dilky}`);
    }
    await p.click('#spust'); const a = await ted(p); await p.waitForTimeout(1000); const b = await ted(p); over(b.t - a.t > 0.6 && b.t - a.t < 1.4, `za sekundu uběhlo ${b.t - a.t} s pokusu`); await p.click('#spust');
    const q = await p.locator('#frekvence').boundingBox(); await p.mouse.move(q.x + q.width / 2, q.y + q.height / 2); await p.mouse.down(); await p.mouse.move(q.x + 4, q.y + q.height / 2); await p.mouse.up(); over(await text(p, '.h-otacky') === '0,25', 'posuvník nejde táhnout'); await p.keyboard.press('ArrowRight'); over(await p.locator('#sit').isVisible(), 'po tažení posuvníku má šipka listovat');
    // čísla na obrazovce se zásuvkou
    for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowRight'); const v = await text(p, '.vypocet'); over(blizko(1 / 50, 0.02) && /1 50 s = 0,02 s/.test(v) && /1 60 s ≐ 0,017 s/.test(v) && Math.round(1000 / 60) === 17 && /3 000 otáček/.test(v) && 50 * 60 === 3000, `výpočet k zásuvce: ${v}`);
    over((await p.locator('#obr-sit text').allTextContents()).filter((x) => /^0,/.test(x)).join() === '0,01,0,02,0,03,0,04', 'osa grafu zásuvky');
    for (const n of [SIT, ZAPIS]) { await jdi(p, n); for (let i = 0; i < 4 && await p.textContent('#dal-text') === 'Ukázat'; i++) await p.keyboard.press('ArrowRight'); const v = await p.evaluate(naCare); over(await p.locator('.cast.je svg.prubeh').count() === 1 && v.length === 0, `obrazovka ${n}: text na čáře grafu: ${v}`); }
    await konec();
  },

  async prepinani() {
    const { p, konec } = await otevri(1280, 720); const videt = (co) => p.locator(co).isVisible();
    await jdi(p, ELEKTRARNA); over((await ted(p)).rezim === 'magnet', 'v elektrárně se má otáčet magnet'); await cas(p, 5); const a = (await ted(p)).dilky; await p.click('#elektrarna [data-rezim=krouzky]'); await p.waitForTimeout(100); const b = await ted(p); over(b.rezim === 'krouzky' && b.dilky === a, 'přepnutí nemá změnit čas ani proud');
    await jdi(p, DRUHY); over((await ted(p)).rezim === 'krouzky' && await videt('[data-pro=krouzky]') && !(await videt('[data-pro=komutator]')), 'na začátku mají být kroužky'); await cas(p, 7); over((await ted(p)).dilky < -7.9, 'kroužky mají pustit i opačný proud'); const g1 = await p.locator('#maly-ss path').last().getAttribute('d');
    await p.click('#druhy [data-rezim=komutator]'); await p.waitForTimeout(100); over((await ted(p)).dilky > 7.9 && await videt('[data-pro=komutator]') && !(await videt('[data-pro=krouzky]')), 'komutátor má proud otočit'); over(await p.locator('#maly-ss path').last().getAttribute('d') !== g1, 'malý graf se má změnit na tepavý proud');
    over(await p.locator('.stitek:visible', { hasText: 'komutátor' }).count() === 1 && await p.locator('.stitek:visible', { hasText: 'dva kroužky' }).count() === 0, 'popisek neodpovídá modelu');
    await p.click('#popisky'); over(await p.locator('.stitek:visible').count() === 0, 'Popisky nejdou vypnout'); await p.click('#popisky');
    const r = await p.locator('#platno').boundingBox(); await p.mouse.move(r.x + r.width * 0.6, r.y + r.height / 2); await p.mouse.down(); await p.mouse.move(r.x + r.width * 0.2, r.y + r.height / 2, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(150); over(await p.evaluate(() => window.__hodina.model.natoceni()) > 0.3, 'model nejde otočit'); await p.click('#narovnat'); await p.waitForTimeout(150); over(await p.evaluate(() => window.__hodina.model.natoceni()) < 0.01, 'Narovnat nevrátí pohled');
    await jdi(p, PRINCIP); over((await ted(p)).rezim === 'krouzky' && (await ted(p)).t === 0, 'na jiné obrazovce mají být zase kroužky');
    await konec();
  },

  async nahrada() {
    let { p, konec } = await otevri(1280, 720, { klid: true, pred: () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; } });
    for (const n of [MODEL, PRINCIP, PERIODA, ELEKTRARNA, DRUHY]) { await jdi(p, n); over(await p.locator('#nahrada .nahradni').isVisible(), 'bez WebGL chybí náhradní kresba'); const v = (await p.evaluate(zmer)).vady; over(v.length === 0, `bez WebGL, obrazovka ${n}: ${v.slice(0, 2)}`); }
    await jdi(p, PRINCIP); await p.keyboard.press('ArrowRight'); await klid(p); await p.waitForTimeout(100); const u = await p.locator('#nahrada svg > g').last().getAttribute('transform'); over(/rotate\(48\.0 /.test(u), `bez WebGL má ručička ukázat 8 dílků: ${u}`);
    chyby.splice(0, chyby.length, ...chyby.filter((c) => !/WebGL/i.test(c))); await konec();
    ({ p, konec } = await otevri(1280, 720, { klid: true })); await jdi(p, MODEL); const a = await ted(p); await p.waitForTimeout(400); over((await ted(p)).t === a.t && !a.jede, 'při omezeném pohybu se něco hýbe samo'); await konec();
  },
};

async function pruchod(w, h) {
  const { p, konec } = await otevri(w, h);
  const casy = async (kontrola, kde, ...t) => { for (const x of t) { await cas(p, x); await kontrola(`${kde}, čas ${x} s`); } };
  const r = await projdi(p, w, h, { casti: 9, cekat: ['princip', 'perioda'], stavy: {
    async model(kontrola) { await casy(kontrola, 'model', 1, 2.5); },
    async princip(kontrola) { await casy(kontrola, 'krok za krokem', 1, 1.6, 3, 9.3); await cas(p, 0); },
    async perioda(kontrola) { await p.focus('#frekvence'); for (let i = 0; i < 4; i++) { await p.keyboard.press('ArrowRight'); await casy(kontrola, `frekvence ${i + 1}`, 12.7); } await p.evaluate(() => document.activeElement.blur()); },
    async elektrarna(kontrola) { await casy(kontrola, 'alternátor', 1, 7); await p.click('#elektrarna [data-rezim=krouzky]'); await casy(kontrola, 'alternátor s cívkou', 1); await p.click('#elektrarna [data-rezim=magnet]'); },
    async druhy(kontrola) { await casy(kontrola, 'kroužky', 1); await p.click('#druhy [data-rezim=komutator]'); await casy(kontrola, 'komutátor', 1, 7); },
  } });
  over(r.kroku > 45 && r.kroku < 80, `kroků ${r.kroku}`);
  await p.click('#kolikata'); over(await p.locator('#obsah button').count() === 9, 'obsah má 9 položek');
  r.hotovo(); await konec();
}

spust({ vypocty, chovani, pruchod });
