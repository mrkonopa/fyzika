// Kresby skutečných věcí ve všech hodinách: stojky chladicích věží, znak radiace, relé a dynamo jsou správnou stranou. Spuštění: node tests/kresby.cjs
const fs = require('fs'), path = require('path'), koren = path.join(__dirname, '..');
const chyby = []; let kontrol = 0;
const over = (ok, co) => { kontrol++; if (!ok) chyby.push(co); };
const hodiny = [...new Set([...fs.readFileSync(path.join(koren, 'index.html'), 'utf8').matchAll(/href="([a-z-]+)\/(?:#[a-z0-9-]*)?"/g)].map((m) => m[1]))];
const cisla = (d) => [...d.matchAll(/-?[\d.]+/g)].map((q) => +q[0]), poCtyrech = (c) => Array.from({ length: c.length / 4 }, (_, i) => c.slice(i * 4, i * 4 + 4));
const VEZE = { 'jaderna-elektrarna': 5, 'dopady-jaderne-energetiky': 7, radioaktivita: 1, 'jaderna-reakce': 1, transformator: 2 }, ZNAKY = { 'jaderna-elektrarna': 2, 'dopady-jaderne-energetiky': 3, radioaktivita: 2, 'jaderna-reakce': 1, elektrarny: 1 };
// všechno, co hodina kreslí: hotové kresby a funkce, které jdou zavolat bez údajů
function sesbirej(x, kam) { if (typeof x === 'function') { try { x = x(); } catch { return; } } if (typeof x === 'string') { if (/<(svg|path|circle)/.test(x)) kam.add(x); } else if (x && typeof x === 'object') Object.values(x).forEach((y) => sesbirej(y, kam)); }

(async () => {
  for (const h of hodiny) {
    const kresby = new Set(); for (const s of ['schema', 'ilustrace']) if (fs.existsSync(path.join(koren, h, 'kod', `${s}.js`))) sesbirej({ ...(await import(path.join(koren, h, 'kod', `${s}.js`))) }, kresby); const vse = [...kresby].join('\n');
    // stojky věží: dvojice má společný vrchol nahoře, patky jsou od sebe a dál od osy
    const veze = [...vse.matchAll(/class="stojky" d="([^"]+)"/g)].map((m) => poCtyrech(cisla(m[1]))); over(veze.length >= (VEZE[h] || 0), `${h}: chladicích věží se stojkami je ${veze.length}`);
    for (const V of veze) {
      const osa = V.reduce((a, q) => a + q[0], 0) / V.length; over(V.length >= 8 && V.length % 2 === 0, `${h}: stojek je ${V.length}`);
      for (let i = 0; i < V.length; i += 2) { const [a, b] = [V[i], V[i + 1]]; over(Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.2 && Math.abs(a[2] - b[2]) > 3 && a[3] > a[1] + 10 && b[3] > b[1] + 10, `${h}: stojky ${i} se mají nahoře sbíhat a dole rozcházet`); }
      const kraj = (k) => Math.max(...V.map((q) => Math.abs(q[k] - osa))); over(kraj(2) > kraj(0) + 5, `${h}: patky mají stát dál od osy než okraj pláště (${kraj(2)} a ${kraj(0)})`);
    }
    over(!/M-86 0C-60 -110|M18 92Q34 52/.test(vse), `${h}: věž bez stojek`);
    // znak radiace: jeden list dole, dva nahoře
    const znaky = [...vse.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"[^>]*\/>((?:<path d="M[^"]*A[^"]*Z" fill="[^"]*"\/>){3})/g)]; over(znaky.length >= (ZNAKY[h] || 0), `${h}: znaků radiace je ${znaky.length}`);
    for (const [, , cy, r, listy] of znaky) { const dole = [...listy.matchAll(/ d="([^"]+)"/g)].map((m) => { const c = cisla(m[1]); return (c[3] + c[10]) / 2 - cy; }); over(dole.filter((y) => y > 2 * r).length === 1 && dole.filter((y) => y < -r).length === 2, `${h}: znak radiace je obráceně (${dole.map((y) => y.toFixed(1))})`); }
    if (h === 'elektromagnet') { const rele = [...kresby].find((k) => /aria-label="Relé/.test(k)), jadro = cisla(rele.match(/<rect ([^>]+)>/)[1]), kotva = 136, kontakty = [...rele.matchAll(/<circle cx="(\d+)" cy="34"/g)].map((q) => +q[1]); over(jadro[0] < kotva && kontakty.length === 2 && kontakty.every((x) => x < kotva), `relé: cívka táhne kotvu od pevného kontaktu (${kontakty})`); }
    if (h === 'indukce') { const d = [...kresby].find((k) => /aria-label="Dynamo/.test(k)), poly = [...d.matchAll(/<rect x="(\d+)" y="(\d+)" width="56" height="24"/g)].map((q) => [+q[1], +q[2]]); over(poly.length === 2 && poly[0][0] === poly[1][0] && poly[0][1] !== poly[1][1], 'dynamo: póly mají být kolmo k ose otáčení'); }
  }
  over(hodiny.length >= 20, `hodin je jen ${hodiny.length}`);
  console.log(`kresby: ${hodiny.length} hodin, ${kontrol - chyby.length} z ${kontrol} prošlo`); for (const c of chyby.slice(0, 12)) console.log('  ✗ ' + c);
  process.exit(chyby.length ? 1 : 0);
})();
