// Kontrola hodiny Merkur. Spuštění všeho: npm test, jen téhle hodiny: node tests/merkur.cjs
const fs = require('fs'), path = require('path');
const { KOREN, over, otevri, sestaveno, spust } = require('./pomocnik.cjs');
const { nacti, blizko, cisty, texty, kolik, stranka, tabulka, jdi, text, dal, model, vidi, naprazdno, posun, zapisAList, pruchodHodinou } = require('./jadro.cjs'), P = require('./planeta.cjs'), H = 'merkur';
const { ODPOVEDI, A } = require('./odpovedi.cjs')(H), rad = Math.PI / 180;
const OTAZKY = ['Doplň do vět chybějící slova.', 'Která tělesa jsou na obrázku? Vyber: Země, Merkur, Měsíc (velikosti jsou ve správném poměru, pomůže ti tabulka).', 'Rozhodni, zda je tvrzení pravdivé (ANO), nebo nepravdivé (NE).', 'Trocha matematiky:', 'Proč je na Merkuru v noci tak velký mráz, když je planeta tak blízko Slunce?'];
const MISTA = [['pánev Caloris', 31, 162], ['kráter Hokusai', 57.8, 16.6], ['útes Carnegie', 58.3, -53], ['severní pól', 76, 0]];

// ---------- výpočty a kresby ----------
async function vypocty() {
  await sestaveno(); const m = await nacti(H, 'vypocet'), s = await nacti(H, 'schema'), l = await nacti(H, 'list'), d = await import(path.join(KOREN, 'spolecne/kod/den.js')), schud = P.mezera(stranka(H)), tab = P.mezera(tabulka(H));
  P.vrstvySedi(m, 'vnitrni'); over(m.VRSTVY[2].r === 2020 && m.VRSTVY[3].r === 1000 && (m.VRSTVY[2].r / m.POLOMER) ** 3 > 0.5 && (m.VRSTVY[2].r / m.POLOMER) ** 3 < 0.61, 'jádro má víc než polovinu objemu');
  // den a rok: tři otočky za dva oběhy, den od východu k východu jsou dva roky
  over(blizko(d.obeh('merkur'), 87.97, 0.02) && blizko((2 * d.obeh('merkur')) / 58.646, 3, 2e-3) && blizko(d.slunecniDen('merkur'), 175.94, 0.1), `den na Merkuru ${d.slunecniDen('merkur')}`);
  { // vlaječka: polohu si přepočítám po malých krocích z plošného zákona, ne ze vzorce hodiny
    const e = 0.20563593, T = 87.969; let u = Math.PI, minule = -90; const N = 40000, h = (2 * T) / N; for (let i = 0; i <= N; i++) { const t = i * h; if (i % 2000 === 0) { const smerSlunce = (u / rad + 180) % 360, vl = 180 + 180 - 90 + (360 * t) / 58.646, ho = ((((vl - smerSlunce + 180) % 360) + 360) % 360) - 180, x = d.hodinovy('merkur', t); over(Math.abs(((ho - x + 540) % 360) - 180) < 0.6, `Slunce nad vlaječkou v čase ${t.toFixed(1)}: ${x} a ${ho}`); minule = x; } const r = (1 - e * e) / (1 + e * Math.cos(u)); u += ((2 * Math.PI * Math.sqrt(1 - e * e)) / (T * r * r)) * h; }
    over([[0, 'Slunce vychází'], [44, 'je poledne'], [88, 'Slunce zapadá'], [132, 'je půlnoc'], [175.94, 'Slunce vychází'], [20, 'je den'], [105, 'je noc']].every(([t, n]) => d.denniDoba(d.hodinovy('merkur', t)) === n), 'denní doba u vlaječky'); void minule;
  }
  // kráter: stín okraje dosáhne na druhou stranu, když je Slunce v poledne níž než spojnice okraje se dnem
  over(blizko(m.VECNY_STIN, 78.69, 0.01) && blizko(m.stin(45), 1, 1e-9) && m.stin(78) < 5 && m.stin(79) === 5 && m.vyskaSlunce(85) === 5, 'stín v kráteru'); over(!/class="led"/.test(s.led(78)) && /class="led"/.test(s.led(79)) && /class="led"/.test(s.led(90)), 'led jen ve věčném stínu');
  { let z = 0; for (const f of [0, 20, 45, 60, 75]) { const konce = [...s.led(f).matchAll(/M([-\d.]+) ([-\d.]+)L([-\d.]+) ([-\d.]+)" fill="none" stroke="#ffd23f"/g)].map((q) => q.slice(1).map(Number)); z += konce.length; for (const [x1, y1, x2, y2] of konce) { over(blizko(Math.atan2(y2 - y1, x2 - x1) / rad, 90 - f, 0.2), `sklon paprsku ${f}`); if (y2 > 525) over((x2 - 250) / 108 >= Math.tan(f * rad) - 0.01, `paprsek na ${f}° prochází stínem`); } } over(z > 25, `paprsků ${z}`); }
  over(blizko(m.merkurskych(14), 58.07, 0.01) && Math.round(m.merkurskych(40)) === 166, 'merkurské roky'); over(blizko(185 / 47, 4, 0.1), 'Praha–Brno za 4 sekundy');
  // výška útesu z mapy: dno kráteru před ním a za ním
  { const b = fs.readFileSync(path.join(KOREN, H, 'data/utes.bin')), v = (x, y) => { let q = 0; for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) q += b.readInt16LE(2 * ((Math.round(y * 255) + j) * 256 + Math.round(x * 255) + i)); return q / 49000; }; const rozdil = v(0.66, 0.6) - v(0.34, 0.6); over(b.length === 131072 && rozdil > 1.8 && rozdil < 3, `útes na mapě ${rozdil.toFixed(2)} km`); }
  // smršťování: planeta se s posunem zmenšuje a kus kůry stoupá
  { const r = (x) => +s.smrsteni(x).match(/<g transform="translate\(940 190\)"><circle cx="0.0" cy="0.0" r="([\d.]+)"/)[1]; over(r(0) === 128 && r(0.5) < r(0) && r(1) < r(0.5) && !/útes/.test(texty(s.smrsteni(0)).join()) && /útes/.test(texty(s.smrsteni(1)).join()), 'smršťování'); }
  over(/\?/.test(texty(s.teploty(false)).join()) && !/−180/.test(texty(s.teploty(false)).join()) && texty(s.teploty(true)).includes('−180 °C'), 'otázka neprozradí odpověď'); over(kolik(s.MRAZ.dlouha, 'width="13"') === 88, 'v kalendáři je 88 dní');
  // tvrzení na obrazovce mají zdroj
  const vse = `${schud} ${P.mezera(cisty(fs.readFileSync(path.join(KOREN, H, 'kod/hodina.js'), 'utf8')))}`;
  P.vZdrojich(vse, tab, ['430 °C', '−180 °C', 'větší rozdíl teplot', 'nejmenší planeta', '1 500 km', 'asi 100 km', 'přes tisíc kilometrů', 'asi 270 km', 'asi 2 km', '59 dní', '88 dní', '176 dní', '26 až 35 km', 'asi 400 km', '2 900 km', 'asi 2 000 km', 'polovinu objemu', '2019', '6 000', '1 až 7 km', '2 440 km', '12 756 km', '4 879 km', '3 475 km', '3,7 N/kg', '1,6 N/kg', '27 dní', '47 km', '1974', '2011', '2026', 'polovinu povrchu', '2027', 'olovo']);
  over(/Schéma/.test(schud) && /mnohokrát zvětšený/.test(schud) && /zvýrazněné/.test(vse), 'přiznané zjednodušení'); over(l.OTAZKY.length === 5 && l.OTAZKY.every((q, i) => cisty(q.o) === OTAZKY[i]), `znění otázek ${l.OTAZKY.map((q) => cisty(q.o))}`); A.forEach((a, i) => over(ODPOVEDI[i].every((x) => cisty(a).includes(x)), `odpověď ${i + 1}: ${cisty(a)}`)); over(!/nejmenší|atmosféru|610|zeme|mesic/.test(l.OTAZKY.map((q) => q.vzdy || '').join()), 'zadání neprozradí odpověď');
}

// ---------- prohlížeč ----------
const [OTAZKA, GLOB, DEN, MRAZ, VRS, UTES, SMRSTENI, LED, SROVNANI, ROKY, SONDY, NEVIME, ZAPIS, LIST] = Array.from({ length: 14 }, (_, i) => i + 1);
const chovani = {
  async uvod() { const { p, konec } = await otevri(1280, 720); over(!(await vidi(p, '#otazka .zlute')) && !/−180/.test(await text(p, '#obr-teploty')), 'bez prozrazení'); await dal(p); over(await vidi(p, '#otazka .zlute') && /−180/.test(await text(p, '#obr-teploty')) && await naprazdno(p) === 0, 'v noci −180 °C'); for (const [i, c] of [[MRAZ, 'mraz'], [SONDY, 'sondy'], [NEVIME, 'nevime']]) await P.karty(p, i, c); await konec(); },
  glob: () => P.glob(GLOB, MISTA, 'celý Merkur'),
  async den() {
    const { p, konec } = await otevri(1280, 720); await jdi(p, DEN); over(await text(p, '#den-doba') === 'Slunce vychází', 'začíná východem'); for (const [d, doba, otocka, rok] of [[58.646, 'je den', '1,0krát', '0,7krát'], [87.969, 'Slunce zapadá', '1,5krát', '1,0krát'], [175.94, 'Slunce vychází', '3,0krát', '2,0krát']]) { await dal(p); await P.pockej(p, (d) => Math.abs(window.__hodina.stav.den - d) < 0.05, d); await p.waitForTimeout(80); over(await text(p, '#den-doba') === doba && await text(p, '#den-otocka') === otocka && await text(p, '#den-rok') === rok && await naprazdno(p) === 0, `den ${d}: ${await text(p, '#den-doba')} ${await text(p, '#den-otocka')} ${await text(p, '#den-rok')}`); }
    await posun(p, 'den-d', 132); over(await text(p, '#den-doba') === 'je půlnoc', 'posuvník'); await p.click('#den-start'); over(await text(p, '#den-start') === 'Zastavit' && await naprazdno(p) > 0, 'běží'); await p.click('#den-start'); await p.waitForTimeout(80); over(await naprazdno(p) === 0 && await text(p, '#den-start') === 'Pustit čas', 'zastavený'); await konec();
  },
  vrstvy: async () => P.vrstvy(VRS, await nacti(H, 'vypocet'), ['kůra', 'plášť', 'tekuté jádro', 'pevný střed?']),
  async utes() { const { p, konec } = await otevri(900, 506); await jdi(p, UTES); await P.pockej(p, () => window.__hodina.model.utes.nacteno); await p.waitForTimeout(150); let k = (await model(p)).utes; over(k.zvetseno === 1 && blizko(k.snezka, (1.6 * 6) / 164, 1e-9) && await text(p, '#ute-zv') === 'skutečná', 'skutečná výška'); await dal(p); await P.dojel(p, 'zvetseni', 2.5); await p.waitForTimeout(120); k = (await model(p)).utes; over(k.zvetseno === 2.5 && blizko(k.snezka, (2.5 * 1.6 * 6) / 164, 1e-9) && await naprazdno(p) === 0, 'zvětšená výška i se Sněžkou'); await posun(p, 'ute-z', 1); over((await model(p)).utes.zvetseno === 1, 'zpátky'); await konec(); },
  async smrsteni() { const { p, konec } = await otevri(1280, 720); await jdi(p, SMRSTENI); over(/starý kráter/.test(await text(p, '#obr-smrsteni')), 'na začátku celý kráter'); await dal(p); await P.dojel(p, 'smrsk', 7); await p.waitForTimeout(80); over(await text(p, '#smr-xv') === 'o 7 km'.replace(/ /g, ' ') && /útes/.test(await text(p, '#obr-smrsteni')) && await naprazdno(p) === 0, 'útes vyrostl');
    await jdi(p, LED); over(/nevydržel/.test(await text(p, '#led-text')), '45°: led nevydrží'); await dal(p); await P.dojel(p, 'sirka', 85); await p.waitForTimeout(80); over(/Věčný stín/.test(await text(p, '#led-text')) && await text(p, '#led-v') === '5°' && await naprazdno(p) === 0, '85°: věčný stín'); await posun(p, 'led-s', 78); over(/nevydržel/.test(await text(p, '#led-text')), '78°'); await posun(p, 'led-s', 79); over(/Věčný stín/.test(await text(p, '#led-text')), '79°'); await konec(); },
  srovnani: () => P.srovnani(SROVNANI, { zeme: 12756, merkur: 4879, mesic: 3475 }, { zeme: 1, merkur: 58.6, mesic: 27.3 }, ['Země', 'Merkur', 'Měsíc'], 6),
  async roky() { const { p, konec } = await otevri(1280, 720); await jdi(p, ROKY); await dal(p); await P.dojel(p, 'rokDne', 365); await p.waitForTimeout(80); over(await text(p, '#rok-obehy') === '4,1' && await naprazdno(p) === 0, 'za rok čtyři oběhy'); await dal(p); over(/≐ 58$/.test(await text(p, '#rok-text')), await text(p, '#rok-text')); await posun(p, 'rok-v', 40); over(/40 · 365 dní : 88 dní ≐ 166/.test(await text(p, '#rok-text')), 'čtyřicet let'); await p.click('#rok-start'); over(await p.isDisabled('#rok-start') && await naprazdno(p) > 0, 'znovu pustit'); await konec(); },
  async list() { const { p, konec } = await otevri(1280, 720); await zapisAList(p, { zapis: ZAPIS, list: LIST, odstavcu: 5, otazky: OTAZKY, odpovedi: ODPOVEDI }); await p.click('#list .otazky button:nth-child(2)'); await p.click('#list .odpoved > button'); const s = await p.locator('#list .telesa img').evaluateAll((x) => x.map((o) => [o.naturalWidth, o.getBoundingClientRect().width])); over(s.length === 3 && s.every((q) => q[0] > 100) && blizko(s[1][1] / s[0][1], 4879 / 12756, 5e-3) && blizko(s[2][1] / s[0][1], 3475 / 12756, 5e-3), `velikosti v zadání ${JSON.stringify(s)}`); await konec(); },
  zpatky: () => P.zpatky([OTAZKA, VRS, LIST], H, '4'), nahrada: () => P.nahrada([GLOB, VRS, UTES, SROVNANI]), klid: () => P.klid([OTAZKA, GLOB, DEN, VRS, UTES, SMRSTENI, LED, SROVNANI, ROKY], VRS),
};

const pruchod = (w, h) => pruchodHodinou(w, h, { casti: 15, cekat: ['glob', 'den', 'vrstvy', 'utes', 'smrsteni', 'led', 'roky'], otazek: 5, krokuOd: 55, stavy: (p) => ({
  async glob(kontrola) { for (const o of ['caloris', 'hokusai', 'utes', 'pol']) { await p.click(`#glo-mista [data-h="${o}"]`); await P.doletel(p); await kontrola(o); } },
  async den(kontrola) { for (const x of [0, 22, 44, 66, 88, 110, 132, 176]) { await posun(p, 'den-d', x); await kontrola(`den ${x}`); } },
  async vrstvy(kontrola) { for (const o of ['kura', 'plast', 'jadro', 'vnitrni']) { await p.click(`#vrs-vyber [data-h="${o}"]`); await P.rozlozeno(p, 1); await kontrola(o); } for (const x of [0, 50, 80]) { await posun(p, 'vrs-r', x); await kontrola(`rozložení ${x}`); } },
  async utes(kontrola) { for (const x of [1, 4, 8]) { await posun(p, 'ute-z', x); await kontrola(`výška ${x}`); } },
  async smrsteni(kontrola) { for (const x of [0, 2, 3.5, 7]) { await posun(p, 'smr-x', x); await kontrola(`smrštění ${x}`); } },
  async led(kontrola) { for (const x of [0, 30, 60, 79, 90]) { await posun(p, 'led-s', x); await kontrola(`šířka ${x}`); } },
}) });
spust({ vypocty, chovani, pruchod });
