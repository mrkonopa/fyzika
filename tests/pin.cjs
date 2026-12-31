// Kontrola zámku na odpovědi ve všech hodinách. Databáze je tu napodobená, skutečná se nevolá. Spuštění: node tests/pin.cjs
const fs = require('fs'), path = require('path');
const { KOREN, over, otevri, zmer, sestaveno, spust, chyby } = require('./pomocnik.cjs');
const { cisty, text, vidi, dal, jdi, nacti } = require('./jadro.cjs'), { DATA, PRAVE, POCTY, VYKLAD } = require('./odpovedi.cjs'), HODINY = Object.keys(POCTY);
const PIN = '246813', KLIC = 'k'.repeat(64), ULOZENO = 'FYZIKA_ODPOVEDI';
const ulozeno = (p) => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), ULOZENO), otevrene = (p) => p.locator('dialog.pin[open]').count().then((n) => n === 1);
const zprava = (p) => p.locator('dialog.pin .zprava').textContent(), tecek = (p) => p.locator('dialog.pin .plna').count(), zamek = (p, co) => p.locator(`${co} svg.zamek`).count().then((n) => n === 1);
// napodobená databáze: { stav } mění, jak odpovídá; volani = co na ni přišlo
function databaze(jak = {}) {
  const volani = [], fce = async (r) => {
    const co = r.request().url().split('/rpc/')[1], t = r.request().postDataJSON(); volani.push([co, t]); if (jak.cekej) await new Promise((x) => setTimeout(x, jak.cekej)); if (jak.vypadek) return r.abort();
    const hlavicky = r.request().headers(); over(/^sb_publishable_/.test(hlavicky.apikey) && !hlavicky.authorization, 'posílá se jen veřejný klíč');
    const v = co === 'fyzika_odemkni' ? (jak.pockej ? { stav: 'pockej' } : t.p_pin === PIN ? { stav: 'ok', klic: KLIC } : { stav: 'spatne' }) : t.p_klic === KLIC && !jak.zruseno ? DATA : null;
    return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(v) });
  };
  return { fce, volani, jak };
}
const kdeJe = (p, id) => p.evaluate((x) => [...document.querySelectorAll('.cast:not(#video)')].findIndex((c) => c.id === x) + 1, id), jdiNa = async (p, id) => jdi(p, await kdeJe(p, id));

async function vypocty() {
  for (const h of HODINY) {
    const l = await nacti(h, 'list'), n = (l.ULOHY?.length || 0) + l.OTAZKY.length, d = DATA[h]; over(n === POCTY[h].reduce((a, b) => a + b) && d.list.length === POCTY[h][0] && (d.list2?.length || 0) === (POCTY[h][1] || 0), `${h}: otázek ${n}, odpovědí ${d.list.length} + ${d.list2?.length || 0}`);
    over([...(l.ULOHY || []), ...l.OTAZKY].every((q) => Object.keys(q).every((k) => k === 'o' || k === 'vzdy' || k === 'nech')) && !(l.DOPLNOVACKA || []).some((s) => s.slovo), `${h}: v seznamu otázek je něco navíc`);
    over(Object.keys(d).join() === (h === 'elektrarny' ? 'list,list2,krizovka' : POCTY[h][1] ? 'list,list2' : 'list'), `${h}: data ${Object.keys(d)}`);
  }
  await sestaveno('rozcestnik');
  // žádná odpověď ani její kus nesmí zůstat ve veřejném kódu (delší úsek textu, ať se nechytají běžná slova)
  if (PRAVE) {
    // všechno, co jde do repozitáře: kód, stránky, testy i dokumentace; soubory jedné hodiny se hledají i v ostatních
    const soubory = require('child_process').execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { cwd: KOREN, encoding: 'utf8' }).split('\n').filter((f) => /\.(js|cjs|mjs|html|css|md|json|sql|sh)$/.test(f) && fs.existsSync(path.join(KOREN, f)));
    const jenList = (f, x) => !/^[\w-]+\/index\.html$/.test(f) ? x : (x.match(/<section[^>]*id="(list2?|krizovka)"[\s\S]*?<\/section>/g) || []).join('\n'); // výklad na stránce je veřejný schválně
    const texty = soubory.map((f) => [f, cisty(jenList(f, fs.readFileSync(path.join(KOREN, f), 'utf8')).replace(/\\xa0|\\u00a0/g, ' '))]); over(soubory.length > 150 && !soubory.some((f) => f.startsWith('soukrome/')), `veřejných souborů ${soubory.length}`);
    // věty, které má žák posoudit, patří k zadání: smí být v seznamu otázek své hodiny, ale jen bez verdiktu ANO nebo NE
    const keZadani = {}; for (const h of HODINY) { const l = await nacti(h, 'list'); keZadani[h] = [...(l.ULOHY || []), ...l.OTAZKY].map((q) => (q.vzdy && !/(^|\s)(ANO|NE)(\s|$)/.test(cisty(q.vzdy)) ? (q.vzdy.match(/<li>[\s\S]*?<\/li>/g) || []).map((x) => cisty(x).trim()) : [])); }
    let useku = 0; for (const h of HODINY) for (const [i, a] of [...DATA[h].list, ...(DATA[h].list2 || [])].entries()) for (const u of cisty(a.replace(/<svg[\s\S]*?<\/svg>/g, '|').replace(/<\/?(p|li|ul|div|dd|dt|h3)\b[^>]*>/g, '|')).split(/\||(?<=[.!?:]) (?=[A-ZÁČĎÉÍŇÓŘŠŤÚŽ])/).map((x) => x.trim()).filter((x) => x.length > 24 && !VYKLAD.includes(x))) { useku++; const kde = texty.filter(([f, x]) => x.includes(u) && !(keZadani[h][i].includes(u) && [`${h}/kod/list.js`, `${h}/hodina.js`].includes(f))).map(([f]) => f); over(!kde.length, `${h}, odpověď ${i + 1} je veřejně v ${kde}: „${u.slice(0, 60)}“`); }
    over(useku > 400, `prohledalo se jen ${useku} úseků`);
  }
  console.log(PRAVE ? '  s pravými odpověďmi' : '  jen se zkušebními odpověďmi (chybí soukrome/)');
}

const chovani = {};
// bez PINu: v každé hodině každá otázka, listuje se dál, ale odpověď se neukáže a nikam se nic neposílá
for (let cast = 0; cast < 4; cast++) chovani[`zamceno${cast + 1}`] = async () => {
  let otazek = 0; const moje = HODINY.filter((_, i) => i % 4 === cast);
  for (const h of moje) {
    const { p, konec } = await otevri(1366, 768, { zamceno: true, cesta: `${h}/` }), l = await nacti(h, 'list'), seznamy = l.ULOHY ? [['list', l.ULOHY], ['list2', l.OTAZKY]] : [['list', l.OTAZKY.slice(0, POCTY[h][0])], ...(POCTY[h][1] ? [['list2', l.OTAZKY.slice(POCTY[h][0])]] : [])];
    for (const [id, otazky] of seznamy) {
      await jdiNa(p, id);
      for (let i = 0; i < otazky.length; i++) {
        otazek++; const t = await p.locator(`#${id} .text`).innerHTML(), cekam = await p.evaluate((x) => { const d = document.createElement('div'); d.innerHTML = x; return d.innerHTML; }, otazky[i].vzdy || '');
        over(await text(p, `#${id} .odpoved h2`) === cisty(otazky[i].o) && t === cekam, `${h} ${id} ${i + 1}: bez PINu je vidět „${cisty(t).slice(0, 80)}“`); over(await zamek(p, `#${id} .odpoved > button`) && await p.locator(`#${id} .hotova`).count() === 0, `${h} ${id} ${i + 1}: na tlačítku chybí zámek`);
        if (i < otazky.length - 1) { over(await text(p, '#dal-text') === 'Další otázka', `${h} ${id}: Dál má jít na další otázku`); await dal(p); }
      }
      await p.click(`#${id} .odpoved > button`); over(await otevrene(p), `${h} ${id}: tlačítko má otevřít okno na PIN`); await p.keyboard.press('Escape'); over(!(await otevrene(p)) && await vidi(p, `#${id} .odpoved h2`), `${h} ${id}: Esc okno zavře`);
      await p.keyboard.press('ArrowLeft'); over(await text(p, `#${id} .odpoved h2`) === cisty(otazky[otazky.length - 2].o), `${h} ${id}: Zpět na předchozí otázku`);
    }
    over(await ulozeno(p) === null, `${h}: něco se uložilo`); await konec();
  }
  const ma = moje.reduce((s, h) => s + POCTY[h][0] + (POCTY[h][1] || 0), 0); over(moje.length >= 5 && otazek === ma, `prošlo se ${otazek} otázek z ${ma}`);
};
// otázky, kde odpověď odkazuje na písmena v obrázku: obrázek zůstane i u odpovědi, nic nepřetéká a po skrytí odpovědi je zase jen obrázek
for (const [w, h] of [[1366, 641], [1024, 694]]) for (let cast = 0; cast < 2; cast++) chovani[`obrazky${w}${'ab'[cast]}`] = async () => {
  const kde = []; for (const x of HODINY) { const l = await nacti(x, 'list'); (l.OTAZKY || []).forEach((q, i) => { if (q.nech) kde.push([x, i]); }); } over(kde.length === 16, `otázek s obrázkem u odpovědi je ${kde.length}`);
  for (const [x, i] of kde.filter((_, j) => j % 2 === cast)) {
    const { p, konec } = await otevri(w, h, { cesta: `${x}/` }), T = '#list .text', B = '#list .odpoved > button'; await jdiNa(p, 'list'); await p.click(`#list .otazky button:nth-child(${i + 1})`); const obr = () => p.locator(`${T} :is(svg, img)`).count(), n = await obr(); over(n > 0 && await p.locator(`${T} .sobrazkem`).count() === 0, `${x}: obrázek v zadání`);
    await p.click(B); await p.waitForTimeout(60); const pis = cisty(DATA[x].list[i]), m = await p.evaluate(() => { const r = (e) => e.getBoundingClientRect(), t = document.querySelector('#list .text'), b = r(document.querySelector('#list .odpoved > button')), k = [...t.querySelectorAll('li, svg, img, figcaption')].map(r), o = r(t.querySelector('.sobrazkem > div')), a = r(t.querySelector('.sobrazkem > div:last-child')); return { dole: b.top - Math.max(...k.map((q) => q.bottom)), vpravo: innerWidth - Math.max(...k.map((q) => q.right)), pod: a.top - Math.max(...[...t.querySelectorAll('.sobrazkem > div:first-child :is(svg, img)')].map((e) => r(e).bottom)), velky: o.height }; });
    over(await obr() === n && (await text(p, T)).includes(pis), `${x}: obrázek i odpověď zároveň`); over(m.dole > 4 && m.vpravo > 4 && m.pod > 4 && m.velky > 90, `${x} ${w}×${h}: ${JSON.stringify(m)}`);
    await p.click(B); over(await obr() === n && await p.locator(`${T} .sobrazkem`).count() === 0 && !(await text(p, T)).includes(pis), `${x}: po skrytí jen zadání`); await konec();
  }
};
Object.assign(chovani, {
  // celá cesta: špatný PIN, výpadek, moc pokusů, správný PIN, jiná hodina, nové načtení, zamčení na rozcestníku
  async pin() {
    const d = databaze(), { p, konec } = await otevri(1366, 768, { zamceno: true, databaze: d.fce, cesta: 'atom/' }); await jdiNa(p, 'list'); await dal(p, 2); const tl = '#list .odpoved > button', stisk = async (t) => { for (const c of t) await p.click(`dialog.pin [data-c="${c}"]`); };
    await p.click(tl); over(d.volani.length === 0 && await tecek(p) === 0, 'před zadáním se nic neposílá'); await stisk('12'); over(await tecek(p) === 2, 'dvě tečky'); await p.click('dialog.pin .uber'); over(await tecek(p) === 1, 'Smazat'); await p.keyboard.press('Backspace'); over(await tecek(p) === 0, 'Backspace');
    await p.keyboard.type('13579'); over(await tecek(p) === 5 && !/[13579]/.test(await p.locator('dialog.pin .tecky').textContent()) && /5 z 6/.test(await p.getAttribute('dialog.pin .tecky', 'aria-label')), 'čísla z klávesnice jsou jen tečky');
    // dokud je okno otevřené, ovladač ani šipky hodinou nelistují
    const kde = await text(p, '#kolikata'), otazka = await text(p, '#list h2'); for (const k of ['PageDown', 'ArrowRight', 'PageUp', 'ArrowLeft']) await p.keyboard.press(k); over(await text(p, '#kolikata') === kde && await text(p, '#list h2') === otazka && await otevrene(p) && await tecek(p) === 5, 'pod oknem se nelistuje');
    await p.keyboard.press('0'); await p.waitForFunction(() => /nesedí/.test(document.querySelector('dialog.pin .zprava').textContent)); over(await tecek(p) === 0 && await otevrene(p) && await ulozeno(p) === null && await text(p, '#list .text') === '' && d.volani.length === 1 && d.volani[0][1].p_pin === '135790', 'špatný PIN');
    d.jak.vypadek = true; const pred = chyby.length; await stisk(PIN); await p.waitForFunction(() => /internet/.test(document.querySelector('dialog.pin .zprava').textContent)); over(await ulozeno(p) === null && await zamek(p, tl), 'bez internetu'); chyby.splice(pred); d.jak.vypadek = false;
    d.jak.pockej = true; await stisk(PIN); await p.waitForFunction(() => /15 minut/.test(document.querySelector('dialog.pin .zprava').textContent)); over(await ulozeno(p) === null, 'moc pokusů'); d.jak.pockej = false;
    d.jak.cekej = 400; await stisk(PIN); over(/Ověřuju/.test(await zprava(p)), 'během ověřování'); await p.keyboard.press('7'); await p.waitForSelector('dialog.pin', { state: 'hidden' }); d.jak.cekej = 0;
    over(await text(p, '#list .text') === cisty(DATA.atom.list[2]) && !(await zamek(p, tl)) && await text(p, tl) === 'Skrýt odpověď', 'po PINu se rovnou ukáže odpověď, na kterou se klepnulo'); over((await ulozeno(p)).klic === KLIC && !JSON.stringify(await ulozeno(p)).includes(PIN), 'ukládá se klíč, ne PIN');
    // jen odkrytá otázka je vidět, ostatní se dál odkrývají po jedné
    over(await text(p, '#dal-text') === 'Další otázka', 'Dál po odemčení'); await dal(p); over(await text(p, '#list .text') === '' && await text(p, '#dal-text') === 'Ukázat', 'další odpověď se sama neukáže'); await dal(p); over(await text(p, '#list .text') === cisty(DATA.atom.list[3]), 'Dál ukáže odpověď'); await p.keyboard.press('ArrowLeft'); over(await text(p, '#list .text') === '', 'Zpět ji schová');
    const n = d.volani.length; await p.reload(); await jdiNa(p, 'list2'); await dal(p); over(await text(p, '#list2 .text') === cisty(DATA.atom.list2[0]) && !(await zamek(p, '#list2 .odpoved > button')), 'po novém načtení zůstává odemčeno');
    await p.click('a.kap'); await p.waitForSelector('main ol'); over(await text(p, '#odpovedi') === 'Zamknout odpovědi' && /odemčené/.test(await text(p, '#stav-odpovedi')), 'rozcestník ví, že je odemčeno'); await p.click('a[href="jaderna-fuze/"]'); await p.waitForSelector('.cast.je'); await jdiNa(p, 'list'); await dal(p); over(await text(p, '#list .text') === cisty(DATA['jaderna-fuze'].list[0]) && d.volani.length === n, 'platí ve všech hodinách a nic se znovu nestahuje');
    // zamčení: rozcestník, další karta i návrat tlačítkem Zpět
    const p2 = await p.context().newPage(); await p2.goto(p.url().split('#')[0].replace('jaderna-fuze', 'radioaktivita')); await jdiNa(p2, 'list'); await dal(p2); over(await text(p2, '#list .text') !== '', 'druhá karta je odemčená');
    await p.click('a.kap'); await p.waitForSelector('main ol'); await p.click('#odpovedi'); over(await text(p, '#odpovedi') === 'Odemknout odpovědi' && await ulozeno(p) === null && /zamčené/.test(await text(p, '#stav-odpovedi')), 'zamčení na rozcestníku'); await p2.waitForTimeout(200); over(await text(p2, '#list .text') === '' && await zamek(p2, '#list .odpoved > button'), 'druhá karta se zamkla taky');
    await p.goBack(); await p.waitForSelector('.cast.je'); await jdiNa(p, 'list'); over(await text(p, '#list .text') === '' && await zamek(p, '#list .odpoved > button'), 'po tlačítku Zpět je zamčeno');
    // odemčení rovnou na rozcestníku
    await p.click('a.kap'); await p.waitForSelector('main ol'); await p.click('#odpovedi'); await stisk(PIN); await p.waitForSelector('dialog.pin', { state: 'hidden' }); over(await text(p, '#odpovedi') === 'Zamknout odpovědi' && (await ulozeno(p)).klic === KLIC, 'odemčení na rozcestníku'); await konec();
  },
  // odemčené zařízení a změna odpovědí nebo PINu
  async verze() {
    const start = (verze) => `localStorage.setItem('${ULOZENO}', JSON.stringify({ klic: '${KLIC}', verze: '${verze}', data: { atom: { list: ['<p>Stará</p>'], list2: [] } } }))`;
    for (const [jak, cekam, popis] of [[{}, cisty(DATA.atom.list[0]), 'nové odpovědi se stáhnou samy'], [{ vypadek: true }, 'Stará', 'bez internetu zůstanou staré'], [{ zruseno: true }, '', 'zrušené zařízení se zamkne']]) {
      const d = databaze(jak), pred = chyby.length, { p, konec } = await otevri(1366, 768, { zamceno: true, databaze: d.fce, cesta: 'atom/', pred: `if (!sessionStorage.x) { sessionStorage.x = 1; ${start('stará')} }` }); await p.waitForTimeout(300); await jdiNa(p, 'list'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(150);
      if (cekam) over(await text(p, '#list .text') === cekam, `${popis}: ${await text(p, '#list .text')}`); else over(await ulozeno(p) === null && await text(p, '#list .text') === '' && await zamek(p, '#list .odpoved > button'), popis); over(d.volani.length === 1 && d.volani[0][0] === 'fyzika_odpovedi_vse', `${popis}: volání ${d.volani.length}`); chyby.splice(pred); await konec();
    }
  },
  // příklady z listů: bez PINu chybí výsledek, náhodné příklady jsou volné
  async priklady() {
    for (const [h, zListu, volnych] of [['pole-civky', 2, 1], ['elektromagnet', 2, 1], ['mereni-proudu', 3, 2], ['opakovani-elektriny', 2, 2], ['transformator', 12, 2], ['elektromotor', 0, 3]]) {
      const d = databaze(), { p, konec } = await otevri(1366, 768, { zamceno: true, databaze: d.fce, cesta: `${h}/` }); await jdiNa(p, 'priklady'); const n = await p.locator('#priklady .cisla button').count(), odkrytych = () => p.locator('#priklady .kroky .odkryto').count(), telo = (j) => text(p, `#priklady .kroky li:nth-child(${j}) .telo`);
      for (let i = 0; i < n; i++) { await p.click(`#priklady .cisla button:nth-child(${i + 1})`); const max = i < zListu ? volnych : 3; for (let k = 0; k < max; k++) await dal(p); over(await odkrytych() === max && await text(p, '#priklady .ktery') === `Příklad ${i + 1}`, `${h}, příklad ${i + 1}: odkrytých kroků ${await odkrytych()}`); if (max < 3) { for (let j = max + 1; j <= 3; j++) over(await telo(j) === '' && await zamek(p, `#priklady .kroky li:nth-child(${j}) button`), `${h}, příklad ${i + 1}: krok ${j} je vidět`); if (i < n - 1) { await dal(p); over(await text(p, '#priklady .ktery') === `Příklad ${i + 2}`, `${h}: Dál přejde na další příklad`); } } }
      await p.click('#priklady .novy'); await dal(p, 3); over(await odkrytych() === 3 && await telo(3) !== '' && await p.locator('#priklady svg.zamek').count() === 0, `${h}: náhodný příklad je celý`);
      if (zListu) { await p.click('#priklady .cisla button:nth-child(1)'); await dal(p, volnych); await p.click(`#priklady .kroky li:nth-child(${volnych + 1}) button`); await p.keyboard.type(PIN); await p.waitForSelector('dialog.pin', { state: 'hidden' }); over(await odkrytych() === volnych + 1 && await telo(volnych + 1) !== '' && await p.locator('#priklady svg.zamek').count() === 0, `${h}: po PINu se ukáže další krok`); }
      await konec();
    }
  },
  async doplnovacka() {
    const d = databaze(), { p, konec } = await otevri(1366, 768, { zamceno: true, databaze: d.fce, cesta: 'elektrarny/' }); await jdiNa(p, 'krizovka'); const pismena = () => p.locator('#krizovka .slovo').evaluateAll((e) => e.map((r) => [...r.querySelectorAll('span')].map((x) => x.textContent).join(''))), S = DATA.elektrarny.krizovka.slova;
    over((await p.locator('#krizovka .slovo').evaluateAll((e) => e.map((r) => r.querySelectorAll('span').length))).join() === S.map((s) => s.length).join(), 'počty políček'); over(await p.isDisabled('#dal') && (await pismena()).join('') === '' && !(await p.locator('#krizovka').innerHTML()).includes(PRAVE ? 'Gyrobus' : 'Zkušební'), 'bez PINu se nic neprozradí'); await p.click('#krizovka .odemkni'); over(await otevrene(p), 'tlačítko otevře okno na PIN'); await p.click('dialog.pin .zavri');
    await p.click('#krizovka .napovedy button:nth-child(3)'); over(await otevrene(p), 'nápověda otevře okno na PIN'); await p.keyboard.type(PIN); await p.waitForSelector('dialog.pin', { state: 'hidden' }); over((await pismena()).join() === S.map((s, i) => (i === 2 ? s : '')).join(), `po PINu je vidět vybrané slovo: ${await pismena()}`); over(!(await p.isDisabled('#dal')) && await text(p, '#dal-text') === 'Další slovo', 'pak se jde dál'); over(!(await vidi(p, '#krizovka .odemkni')), 'tlačítko po odemčení zmizí'); await konec();
  },
  // bez úložiště (anonymní okno) platí odemčení aspoň na otevřené stránce
  async uloziste() {
    const d = databaze(), { p, konec } = await otevri(1366, 768, { zamceno: true, databaze: d.fce, cesta: 'atom/', pred: () => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('úložiště je vypnuté'); } }); } }); await jdiNa(p, 'list'); over(await zamek(p, '#list .odpoved > button'), 'začíná zamčené'); await p.click('#list .odpoved > button'); await p.keyboard.type(PIN); await p.waitForSelector('dialog.pin', { state: 'hidden' }); over(await text(p, '#list .text') === cisty(DATA.atom.list[0]), 'odpověď bez úložiště'); await konec();
  },
});

// okno na PIN, rozcestník a zamčené obrazovky v jedné velikosti
async function pruchod(w, h) {
  const okno = () => { const o = document.querySelector('dialog.pin'), q = o.getBoundingClientRect(), v = []; if (q.left < 0 || q.top < 0 || q.right > innerWidth || q.bottom > innerHeight) v.push('okno mimo obraz'); if (o.scrollHeight > o.clientHeight + 1 || o.scrollWidth > o.clientWidth + 1) v.push('okno se posouvá'); const deti = [...o.querySelectorAll('h2, p, .tecky, button')].filter((e) => e.textContent.trim() || e.className === 'tecky'), r = deti.map((e) => e.getBoundingClientRect()); r.forEach((a, i) => { if (a.left < q.left || a.right > q.right || a.bottom > q.bottom) v.push(`ven z okna: ${deti[i].textContent}`); if (deti[i].tagName === 'BUTTON' && (a.width < 44 || a.height < 44)) v.push(`malé tlačítko ${deti[i].textContent}`); if (deti[i].scrollWidth > deti[i].clientWidth + 1) v.push(`text přetéká: ${deti[i].textContent}`); for (let j = i + 1; j < r.length; j++) if (Math.min(a.right, r[j].right) - Math.max(a.left, r[j].left) > 1 && Math.min(a.bottom, r[j].bottom) - Math.max(a.top, r[j].top) > 1) v.push(`přes sebe: ${deti[i].textContent} × ${deti[j].textContent}`); }); return { v, pismo: Math.min(...deti.filter((e) => e.textContent.trim()).map((e) => parseFloat(getComputedStyle(e).fontSize))) / innerHeight }; };
  const d = databaze(), { p, konec } = await otevri(w, h, { zamceno: true, databaze: d.fce, cesta: '' }), v = async (kde) => { const m = await p.evaluate(zmer); over(m.vady.length === 0, `${w}×${h} ${kde}: ${m.vady.slice(0, 3).join(' | ')}`); };
  await v('rozcestník zamčený'); await p.click('#odpovedi'); let m = await p.evaluate(okno); over(!m.v.length, `${w}×${h} okno: ${m.v.slice(0, 3)}`); if (w * 9 >= h * 16 - 9) over(m.pismo >= 0.022, `písmo v okně ${(m.pismo * 100).toFixed(2)} %`);
  for (const [t, jak] of [['nesedí', {}], ['15 minut', { pockej: true }]]) { d.jak.pockej = !!jak.pockej; await p.keyboard.type('000000'); await p.waitForFunction((x) => document.querySelector('dialog.pin .zprava').textContent.includes(x), t); m = await p.evaluate(okno); over(!m.v.length, `${w}×${h} okno, zpráva „${t}“: ${m.v.slice(0, 3)}`); } d.jak.pockej = false;
  await p.click('dialog.pin .zavri'); over(!(await otevrene(p)), 'Zavřít'); for (const [cesta, casti] of [['transformator', ['list', 'priklady']], ['elektrarny', ['list', 'krizovka']], ['urychlovac-castic', ['list']], ['mereni-proudu', ['list2', 'priklady']], ['pole-civky', ['priklady']]]) { await p.goto(`${p.url().split('/').slice(0, 3).join('/')}/${cesta}/`); await p.evaluate(() => document.fonts.ready); for (const c of casti) { await jdiNa(p, c); await v(`${cesta} ${c} zamčený`); } }
  await p.click('a.kap'); await p.waitForSelector('main ol'); await p.click('#odpovedi'); await p.keyboard.type(PIN); await p.waitForSelector('dialog.pin', { state: 'hidden' }); await v('rozcestník odemčený'); await konec();
}
spust({ vypocty, chovani, pruchod });
