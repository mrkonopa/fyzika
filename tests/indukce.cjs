// Kontrola hodiny Elektromagnetická indukce. Spuštění všeho: npm test, jen téhle hodiny: node tests/indukce.cjs
const path = require('path');
const { KOREN, over, otevri, zmer, chyby, projdi, sestaveno, spust } = require('./pomocnik.cjs');

// ---------- výpočty ----------
async function vypocty() {
  await sestaveno();
  const m = await import(path.join(KOREN, 'indukce/kod/vypocet.js')), { delka: l, polomer: a } = m.CIVKA, d = m.MAGNET.delka;
  // Pole magnetu v cívce nezávisle, číselně: vzájemná indukčnost závitu a tenkého magnetu, sečteno po délce magnetu i cívky.
  const pole = (x) => { const n = 200; let s = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const z = x + ((j + 0.5) / n - 0.5) * d - ((i + 0.5) / n - 0.5) * l; s += (a * a) / (2 * (z * z + a * a) ** 1.5); } return (s * d) / (n * n); };
  for (let x = -5; x <= 5; x += 0.5) over(Math.abs(m.pole(x) - pole(x)) < 1e-4, `pole v místě ${x}: ${m.pole(x)}, číselně ${pole(x)}`);
  // Zasunutí magnetu pro všechna nastavení: výchylka má být přesně závity/100 · síla · rychlost dílků
  for (const zavity of [100, 200, 300]) for (const sila of [1, 2, 3]) for (const rychlost of [1, 2, 3]) {
    const T = 3 / rychlost, n = 3000, x = (i) => -4 + 2 * (1 - Math.cos((Math.PI * i) / n)); let nej = 0, naboj = 0;
    for (let i = 0; i < n; i++) { const p = m.proud({ zavity, sila }, { x: x(i), pol: 1 }, { x: x(i + 1), pol: 1 }, T / n); nej = Math.max(nej, p); naboj += (p * T) / n; }
    const ceka = (zavity / 100) * sila * rychlost;
    over(Math.abs(nej - ceka) < 0.002 * ceka, `výchylka ${zavity}/${sila}/${rychlost}: ${nej}, má být ${ceka}`); over(Math.abs(m.nejvic({ zavity, sila, rychlost }) - ceka) < 1e-9, 'nejvic()');
    // celkový prošlý náboj na rychlosti nezávisí
    const jednotka = naboj / ((zavity / 100) * sila); vypocty.q ??= jednotka; over(Math.abs(jednotka - vypocty.q) < 1e-6, `náboj závisí na rychlosti: ${jednotka} × ${vypocty.q}`);
  }
  const p = (x1, x2, pol) => m.proud({ zavity: 100, sila: 1 }, { x: x1, pol }, { x: x2, pol }, 0.1);
  over(p(-3, -2, 1) > 0 && p(-2, -3, 1) < 0 && p(-3, -2, -1) < 0 && p(-2, -3, -1) > 0, 'směr proudu se má otočit s pohybem i s pólem'); over(p(-1, -1, 1) === 0, 'stojící magnet nesmí dát proud');
}

// ---------- pomůcky ----------
const ted = (p) => p.evaluate(() => window.__hodina.ted());
const klid = (p) => p.waitForFunction(() => !window.__hodina.ted().jede, null, { timeout: 40000 });
const jdi = async (p, n) => { await p.click('#kolikata'); await p.click(`#obsah button:nth-child(${n})`); await p.waitForTimeout(200); };
const [MODEL, PRINCIP, SMER, VETSI, VYUZITI] = [2, 3, 4, 5, 6];
// zasune magnet do půlky dráhy a pohyb tam 25krát zpomalí; výchylka zůstane stejná
const vPohybu = async (p) => {
  await p.evaluate(() => { const s = window.__hodina.stav; s.rychlost /= 25; s.zavity *= 25; }); await p.click('#zasun'); await p.waitForTimeout(250); await p.evaluate(() => window.__hodina.skoc(0.55)); await p.waitForTimeout(200);
  return () => p.evaluate(() => { const s = window.__hodina.stav; s.rychlost *= 25; s.zavity /= 25; });
};

// doběhne pohyb hned, aby průchod nečekal
const dokonci = async (p) => { await p.waitForTimeout(120); await p.evaluate(() => window.__hodina.skoc(0.98)); await klid(p); };

const chovani = {
  async pohyb() {
    const { p, konec } = await otevri(1280, 720);
    const uhel = () => p.evaluate(() => getComputedStyle(document.querySelector('#obr-otazka .rucka')).transform);
    const u0 = await uhel(); await p.keyboard.press('ArrowRight'); over(await uhel() !== u0, 'na úvodním obrázku se má ručička vychýlit až s magnetem');
    await jdi(p, PRINCIP); const a = await ted(p); await p.waitForTimeout(500); over((await ted(p)).cas === a.cas && a.x === -4, 'magnet se hýbe sám od sebe');
    await p.click('#zasun'); await klid(p); let t = await ted(p);
    over(t.x === 0 && t.dilky === 0 && Math.abs(t.nejvyssi - 4) < 0.05, `zasunutí: ${JSON.stringify(t)}, má být výchylka 4 dílky`);
    over(await p.textContent('#zasun') === 'Vysunout', 'po zasunutí má tlačítko nabízet Vysunout');
    await p.click('#zasun'); await klid(p); t = await ted(p); over(t.x === -4 && Math.abs(t.nejvyssi + 4) < 0.05, `vysunutí má vychýlit ručičku na druhou stranu: ${t.nejvyssi}`);
    // stojí v cívce: pole zůstane, proud je nula
    await p.click('[data-pokus=stoji]'); over(await p.locator('#kdyz-stoji').isVisible(), 'chybí výklad ke stojícímu magnetu'); await klid(p);
    const z = await p.evaluate(() => window.__hodina.zaznam()); over(z[0].t < 0.1 && z[0].pole < 0.03 && z[z.length - 1].t < 8, 'záznam má ukázat celý pokus od začátku, i jak pole naroste');
    const konecZ = z.filter((q) => q.t > z[z.length - 1].t - 4);
    over(konecZ.length > 100 && konecZ.every((q) => q.proud === 0 && Math.abs(q.pole - 0.6612) < 0.001), 'u stojícího magnetu má být pole stálé a proud nula'); over(Math.max(...z.map((q) => q.proud)) > 3.5, 'na záznamu má být vidět proud při zasouvání');
    // sem a tam: běží, střídá směr, tlačítko i odchod z obrazovky ho zastaví
    await p.click('#spust'); await p.waitForTimeout(4600); const s = await p.evaluate(() => window.__hodina.zaznam().slice(-300).map((q) => q.proud)); over(Math.max(...s) > 2 && Math.min(...s) < -2, 'při pohybu sem a tam se má směr proudu střídat');
    over(await p.locator('#kdyz-hybe').isVisible(), 'když se magnet rozjede, výklad má přejít na „Hýbe se“');
    await p.click('#spust'); await klid(p); const c1 = (await ted(p)).cas; await p.waitForTimeout(300); over((await ted(p)).cas === c1, 'Zastavit nezastaví');
    await p.click('#spust'); await p.waitForTimeout(300); await jdi(p, SMER); const c3 = await ted(p); await p.waitForTimeout(300); over(c3.x === -4 && (await ted(p)).cas === c3.cas, 'na další obrazovce s modelem má magnet stát venku'); await jdi(p, PRINCIP);
    await p.click('#spust'); await p.waitForTimeout(300); await jdi(p, VYUZITI); const c2 = (await ted(p)).cas; await p.waitForTimeout(300); over((await ted(p)).cas === c2, 'pohyb běží i na jiné obrazovce');
    await konec();
  },

  async smer() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, SMER);
    // Lenzův zákon z geometrie modelu: indukovaný proud vytváří v cívce pole proti změně, kterou ho magnet vyvolal
    for (const pol of [1, -1]) {
      if (pol < 0) { await p.click('#otocit'); await klid(p); await p.evaluate(() => document.querySelectorAll('.smery .odkryto').forEach((e) => e.classList.remove('odkryto'))); }
      const vrat = await vPohybu(p), k = await p.evaluate(() => window.__hodina.model.kontrola()); await vrat();
      over(k.polX === pol, 'k cívce má být otočený druhý pól'); over(k.sipky.every((s) => s.videt) && k.sipky[0].smer === k.sipky[1].smer && k.sipky[0].x < 0 && k.sipky[1].x > 0, 'obě šipky proudu mají být vidět a ukazovat stejně dokola');
      let obeh = 0; for (let i = 1; i < k.vinuti.length; i++) { const [, y, z] = k.vinuti[i - 1], [, y2, z2] = k.vinuti[i]; obeh += y * (z2 - z) - z * (y2 - y); }
      const podelDratu = k.sipky[0].smer > 0 ? 1 : -1; // šipka vlevo doprava = proud vtéká do levého konce a jde drátem doprava
      over(Math.sign(obeh) * podelDratu === -pol, `směr proudu odporuje Lenzovu zákonu (pól ${pol})`);
      over(Math.sign(k.rucka) === (k.sipky[0].smer < 0 ? 1 : -1), 'proud přitéká zleva, ručička má jít doprava, a naopak'); over(Math.abs((Math.abs(k.rucka) * 180) / Math.PI / 6 - 4) < 0.1, `ručička ukazuje ${(k.rucka * 180) / Math.PI / 6} dílku, má 4`);
      await klid(p);
    }
    // čtyři pokusy vyplní tabulku a ta souhlasí s ručičkou
    await jdi(p, MODEL); await jdi(p, SMER); await p.evaluate(() => document.querySelectorAll('.smery .odkryto').forEach((e) => e.classList.remove('odkryto')));
    for (const [i, otoc] of [[1], [2], [3, true], [4]]) {
      if (otoc) { await p.click('#otocit'); await klid(p); over((await ted(p)).x === -4, 'magnet se má otáčet venku'); }
      over(!(await p.locator(`#smer-${i}`).isVisible()), `políčko ${i} je vyplněné předem`);
      await p.click('#zasun'); await klid(p); const t = await ted(p);
      over(await p.locator(`#smer-${i}`).isVisible() && (await p.textContent(`#smer-${i}`)).trim() === (t.nejvyssi > 0 ? 'doprava' : 'doleva'), `políčko ${i} nesouhlasí s ručičkou (${t.nejvyssi})`);
      const u = +(await p.getAttribute(`#smer-${i} g`, 'transform')).match(/rotate\((-?\d+)/)[1]; over(Math.sign(u) === Math.sign(t.nejvyssi), `obrázek v políčku ${i} ukazuje opačně`);
    }
    await konec();
  },

  async vetsi() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, VETSI);
    for (const [r, n, s] of [[1, 100, 1], [3, 100, 1], [3, 300, 1], [1, 300, 3], [3, 300, 3]]) {
      for (const [id, c, min, krok] of [['rychlost', r, 1, 1], ['zavity', n, 100, 100], ['sila', s, 1, 1]]) { await p.focus(`#${id}`); await p.keyboard.press('Home'); for (let i = 0; i < (c - min) / krok; i++) await p.keyboard.press('ArrowRight'); }
      over(await p.evaluate(() => window.__hodina.model.kontrola().dratu) === n / 25, `v modelu má být ${n / 25} drátů`);
      await p.click('#zasun'); await klid(p);
      const v = (r * n * s) / 100, ceka = v > 10 ? 'přes 10 dílků' : `${v} ${v === 1 ? 'dílek' : v < 5 ? 'dílky' : 'dílků'}`, posl = async (co) => (await p.locator(`#pokusy ${co}`).last().textContent()).replace(/\u00a0/g, ' ');
      over(await posl('b') === ceka, `pokus ${r}/${n}/${s}: zapsáno „${await posl('b')}“, má být „${ceka}“`); over(await posl('span') === `${n} závitů, rychlost ${r}×, magnet ${s}×`, `popis pokusu: ${await posl('span')}`);
      over(Math.abs(+(await p.locator('#pokusy i').last().evaluate((e) => e.style.getPropertyValue('--dil'))) - Math.min(1, v / 10)) < 0.01, 'délka pruhu nesouhlasí s výchylkou');
    }
    over(await p.locator('#pokusy span').count() === 4, 'mají zůstat poslední čtyři pokusy');
    await jdi(p, MODEL); over(await p.evaluate(() => window.__hodina.model.kontrola().dratu) === 8, 'na jiné obrazovce má být zase 200 závitů');
    await konec();
  },

  async tazeni() {
    const { p, konec } = await otevri(1180, 820, { dotyk: true }); await jdi(p, MODEL);
    const r = await p.locator('#platno').boundingBox(), kde = () => p.evaluate(() => window.__hodina.model.bod('magnet'));
    const [mx, my] = await kde(), x = r.x + mx, y = r.y + my - 12;
    await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 260, y, { steps: 12 }); await p.waitForTimeout(700);
    let t = await ted(p); over(t.x > -2.4 && t.x <= 0, `magnet nejde za myší: ${t.x}`); over(Math.abs(t.dilky) < 0.02, `držený magnet nemá dávat proud: ${t.dilky}`); over(await p.evaluate(() => Math.max(...window.__hodina.zaznam().map((q) => q.proud))) > 1, 'při tažení se má ručička vychýlit doprava');
    const [nx] = await kde(); over(Math.abs(nx - mx - 260) < 25, `magnet má zůstat pod ukazatelem, posun ${nx - mx}`);
    await p.mouse.move(x + 900, y, { steps: 5 }); await p.waitForTimeout(600); over((await ted(p)).x <= 0.001, 'magnet nemá projet dál než do středu cívky'); await p.mouse.up(); await klid(p);
    over(await p.evaluate(() => window.__hodina.model.natoceni()) < 0.01, 'tažení magnetu nemá otáčet model');
    // po ručním tažení se pokus rozjede vždycky ze stejného místa
    await p.click('#zasun'); await klid(p); over((await ted(p)).x === -4, 'Vysunout nevrátilo magnet ven');
    // prstem
    const c = await p.context().newCDPSession(p), dotyk = (type, xx) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: xx, y }] });
    await dotyk('touchStart', x); for (let i = 1; i <= 10; i++) { await dotyk('touchMove', x + i * 20); await p.waitForTimeout(16); } await p.waitForTimeout(500); await dotyk('touchEnd'); await klid(p);
    t = await ted(p); over(Math.abs((await kde())[0] - mx - 200) < 20, `magnet nejde za prstem: ${(await kde())[0] - mx} místo 200 bodů`);
    // z půlky dráhy se magnet nejdřív vrátí na začátek, aby vyšla stejná výchylka jako jindy
    await p.click('#zasun'); await klid(p); t = await ted(p); over(Math.abs(Math.abs(t.nejvyssi) - 4) < 0.05, `pokus po tažení dal ${t.nejvyssi} dílku, má být 4`);
    // vedle magnetu se otáčí model, Narovnat ho vrátí
    await p.mouse.move(r.x + r.width * 0.9, r.y + r.height * 0.5); await p.mouse.down(); await p.mouse.move(r.x + r.width * 0.55, r.y + r.height * 0.5, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(200);
    over(await p.evaluate(() => window.__hodina.model.natoceni()) > 0.5 && (await ted(p)).x === t.x, 'tažením mimo magnet se má otočit model'); await p.click('#narovnat'); await p.waitForTimeout(200); over(await p.evaluate(() => window.__hodina.model.natoceni()) < 0.01, 'Narovnat nevrátí pohled');
    // posuvník po tažení pustí klávesnici
    await jdi(p, VETSI); const q = await p.locator('#rychlost').boundingBox(); await p.mouse.move(q.x + q.width * 0.5, q.y + q.height / 2); await p.mouse.down(); await p.mouse.move(q.x + q.width * 0.95, q.y + q.height / 2); await p.mouse.up(); await p.keyboard.press('ArrowRight'); over(await p.evaluate(() => window.__hodina.stav.rychlost === 3 && document.querySelector('#vetsi .odkryto') !== null), 'po tažení posuvníku šipka nelistuje');
    await konec();
  },

  async nahrada() {
    let { p, konec } = await otevri(1280, 720, { klid: true, pred: () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; } });
    for (const n of [MODEL, PRINCIP, SMER, VETSI]) { await jdi(p, n); over(await p.locator('#nahrada .pokus').isVisible(), 'bez WebGL chybí náhradní kresba'); const v = (await p.evaluate(zmer)).vady; over(v.length === 0, `bez WebGL, obrazovka ${n}: ${v.slice(0, 2)}`); }
    const mx = () => p.locator('#nahrada rect').first().getAttribute('x'), x0 = +(await mx()); await p.click('#zasun'); await klid(p); over(+(await mx()) > x0 + 200, 'bez WebGL se má magnet zasunout v kresbě'); over((await p.locator('#pokusy b').textContent()).startsWith('4'), 'bez WebGL se nezapsal pokus');
    chyby.splice(0, chyby.length, ...chyby.filter((c) => !/WebGL/i.test(c))); await konec();
    ({ p, konec } = await otevri(1280, 720, { klid: true })); await jdi(p, MODEL); const a = await ted(p); await p.waitForTimeout(400); over((await ted(p)).cas === a.cas, 'při omezeném pohybu se něco hýbe samo'); await konec();
  },
};

async function pruchod(w, h) {
  const { p, konec } = await otevri(w, h);
  const dej = async (kontrola, kde) => { const vrat = await vPohybu(p); await kontrola(`${kde}, magnet v pohybu`); await vrat(); await dokonci(p); await kontrola(`${kde}, magnet v cívce`); };
  const r = await projdi(p, w, h, { casti: 8, cekat: ['model', 'princip', 'smer', 'vetsi'], stavy: {
    async model(kontrola) { await dej(kontrola, 'model'); },
    async princip(kontrola) { await dej(kontrola, 'princip'); await p.click('[data-pokus=stoji]'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); const s = await kontrola('stojí v cívce'); over(s.tl === 'Další', `po dvou krocích má být „Další“, je „${s.tl}“`); await p.click('[data-pokus=hybe]'); await p.click('#spust'); await klid(p); },
    async smer(kontrola) { await p.click('#otocit'); await dokonci(p); await dej(kontrola, 'směr'); },
    async vetsi(kontrola) { for (const id of ['zavity', 'sila', 'rychlost']) { await p.focus(`#${id}`); await p.keyboard.press('End'); await p.click('#zasun'); await dokonci(p); } await p.click('#zasun'); await dokonci(p); await p.click('#zasun'); await dokonci(p); await kontrola('čtyři pokusy'); await p.evaluate(() => document.activeElement.blur()); },
  } });
  over(r.kroku > 40 && r.kroku < 80, `kroků ${r.kroku}`);
  await p.click('#kolikata'); over(await p.locator('#obsah button').count() === 8, 'obsah má 8 položek');
  r.hotovo(); await konec();
}

spust({ vypocty, chovani, pruchod });
