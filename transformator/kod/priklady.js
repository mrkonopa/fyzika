import { dopocitej, cislo } from './vypocet.js';
import { schema, zn } from './schema.js';

// 12 zadání z Vojtova listu 9. Hledá se veličina, která v zadání chybí.
export const LIST = [
  { N1: 300, N2: 1200, U1: 30, co: 'U2' }, { N1: 690, U1: 230, U2: 9, co: 'N2' }, { U1: 230, U2: 6, co: 'p' },
  { N1: 1100, U1: 220, U2: 6, co: 'N2' }, { U1: 220, U2: 4, co: 'p' }, { N1: 2200, U1: 220, U2: 8, co: 'N2' },
  { N1: 75, U1: 120, U2: 2400, co: 'N2' }, { N1: 3000, N2: 900, U1: 220, co: 'U2' }, { N1: 3000, N2: 6, U1: 220, co: 'U2' },
  { N1: 800, N2: 200, U2: 50, co: 'U1' }, { N2: 1000, U1: 300, U2: 900, co: 'N1' }, { N1: 200, N2: 400, U1: 12, co: 'U2' },
];

const vyber = (a) => a[Math.floor(Math.random() * a.length)];
// Náhodný příklad, kterému vždy vyjdou celá čísla (poměr nejvýš na dvě desetinná místa).
export function nahodny(minule) {
  let z;
  do {
    const k = vyber([2, 3, 4, 5, 10, 20]), nahoru = Math.random() < 0.5, co = vyber(['U2', 'U1', 'N2', 'N1', 'p']);
    if (co === 'p' && !nahoru && k === 3) continue;
    const maleN = vyber([20, 40, 50, 60, 80, 100, 120, 150]), maleU = vyber([4, 5, 6, 8, 9, 12, 15, 20, 24]);
    const N = [maleN, maleN * k], U = [maleU, maleU * k];
    const vse = nahoru ? { N1: N[0], N2: N[1], U1: U[0], U2: U[1] } : { N1: N[1], N2: N[0], U1: U[1], U2: U[0] };
    delete vse[co]; if (co === 'p') { delete vse.N1; delete vse.N2; }
    z = { ...vse, co };
  } while (!z || JSON.stringify(z) === JSON.stringify(minule));
  return z;
}

const NB = '\u00a0', jed = (v) => (v === 'p' ? '' : v[0] === 'N' ? `${NB}z` : `${NB}V`);
const cs = (n) => n.toLocaleString('cs-CZ');
const v = (k) => (k === 'p' ? '<span class="v">p</span>' : `<span class="v ${k[1] === '1' ? 'prim' : 'sek'}">${k[0]}<sub>${k[1]}</sub></span>`);
const zl = (a, b) => `<span class="zl"><span>${a}</span><span>${b}</span></span>`;
const VZOREC = { U2: [['U1', 'N2'], 'N1'], U1: [['U2', 'N1'], 'N2'], N2: [['N1', 'U2'], 'U1'], N1: [['N2', 'U1'], 'U2'], p: [['U2'], 'U1'] };

export function reseni(z) {
  const x = dopocitej(z.co, z), c = cislo(x), [cit, jm] = VZOREC[z.co], h = (k) => cs(z[k]) + jed(k);
  const nahoru = z.U1 && z.U2 ? z.U2 > z.U1 : z.N2 > z.N1;
  const smer = {
    U2: () => `Sekundární cívka má ${nahoru ? 'víc' : 'méně'} závitů než primární. Napětí ${v('U2')} proto vyjde ${nahoru ? 'větší' : 'menší'} než ${h('U1')}.`,
    U1: () => `Primární cívka má ${nahoru ? 'méně' : 'víc'} závitů než sekundární. Napětí ${v('U1')} proto vyjde ${nahoru ? 'menší' : 'větší'} než ${h('U2')}.`,
    N2: () => `Výstupní napětí je ${nahoru ? 'větší' : 'menší'} než vstupní. Sekundární cívka proto bude mít ${nahoru ? 'víc' : 'méně'} závitů než ${cs(z.N1)}.`,
    N1: () => `Výstupní napětí je ${nahoru ? 'větší' : 'menší'} než vstupní. Primární cívka proto bude mít ${nahoru ? 'méně' : 'víc'} závitů než ${cs(z.N2)}.`,
    p: () => `Výstupní napětí je ${nahoru ? 'větší' : 'menší'} než vstupní. Poměr ${v('p')} proto vyjde ${nahoru ? 'větší' : 'menší'} než 1.`,
  }[z.co]();
  const obecne = zl(cit.map(v).join(' · '), v(jm)), dosazeno = zl(cit.map(h).join(' · '), h(jm));
  const cele = z.co[0] === 'N' && !c.presne ? ` ≐ ${cs(Math.round(x))}${jed(z.co)}` : '';
  const vysledek = `${c.presne ? '=' : '≐'} ${c.text}${jed(z.co)}${cele}`;
  const ovod = z.co === 'p' ? `Transformátor napětí ${nahoru ? 'zvyšuje' : 'snižuje'}.` : '';
  return { x, smer, vzorec: `${v(z.co)} = ${obecne}`, dosazeni: `${v(z.co)} = ${dosazeno}`, vysledek: `${v(z.co)} <b>${vysledek}</b>`, ovod, text: vysledek };
}

export function priklady(koren) {
  const $ = (s) => koren.querySelector(s);
  let i = 0, zadani = LIST[0], krok = 0, nahodne = false;
  const mrizka = $('.cisla');
  LIST.forEach((_, j) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = j + 1; b.setAttribute('aria-label', `Příklad ${j + 1}`); b.addEventListener('click', () => { otevri(j); api.zmena(); }); mrizka.append(b); });

  function otevri(j) { i = j; nahodne = false; zadani = LIST[j]; krok = 0; kresli(); }
  function kresli() {
    const r = reseni(zadani), hotovo = krok >= 3;
    [...mrizka.children].forEach((b, j) => b.toggleAttribute('aria-current', !nahodne && j === i));
    $('.novy').toggleAttribute('aria-current', nahodne);
    $('.ktery').textContent = nahodne ? 'Náhodný příklad' : `Příklad ${i + 1}`;
    $('.zadani').innerHTML = (zadani.co === 'p' ? ['U1', 'U2', 'p'] : ['N1', 'N2', 'U1', 'U2']).map((k) => `<div>${v(k)} = ${k === zadani.co ? '<b class="otaznik">?</b>' : `<span class="cis">${cs(zadani[k])}${jed(k)}</span>`}</div>`).join('');
    // do schématu se hledaná hodnota dopíše, až když je vypočítaná
    const pop = (k) => { if (k in zadani) return zn(k[0], k[1], `${NB}= ${cs(zadani[k])}${jed(k)}`); if (k !== zadani.co) return ''; return zn(k[0], k[1], `${NB}${hotovo ? r.text.split(' ≐ ')[0] : '= ?'}`); };
    const n = zadani.co === 'p' ? [zadani.U1, zadani.U2] : [zadani.N1 ?? r.x, zadani.N2 ?? r.x], vetsi = Math.max(...n);
    $('.obrazek').innerHTML = schema({ n1: Math.max(1, Math.round((6 * n[0]) / vetsi)), n2: Math.max(1, Math.round((6 * n[1]) / vetsi)), popisky: { vlevo: pop('N1'), vpravo: pop('N2'), u1: pop('U1'), u2: pop('U2') } });
    const k = $('.kroky').children;
    k[0].querySelector('.telo').innerHTML = r.smer;
    k[1].querySelector('.telo').innerHTML = `<span class="radek">${r.vzorec}</span>`;
    k[2].querySelector('.telo').innerHTML = `<span class="radek">${r.dosazeni}</span><span class="radek vysl">${r.vysledek}</span>${r.ovod ? `<span>${r.ovod}</span>` : ''}`;
    [...k].forEach((e, j) => { e.classList.toggle('odkryto', j < krok); const b = e.querySelector('button'); b.hidden = j < krok; b.disabled = j > krok; });
  }
  [...$('.kroky').children].forEach((e, j) => e.querySelector('button').addEventListener('click', () => { krok = j + 1; kresli(); api.zmena(); }));
  $('.novy').addEventListener('click', () => { nahodne = true; zadani = nahodny(zadani); krok = 0; kresli(); api.zmena(); });
  kresli();
  const api = {
    zmena() {},
    popis: () => (krok < 3 ? 'Ukázat' : 'Další příklad'),
    zbyva: () => krok < 3 || (!nahodne && i < LIST.length - 1),
    dal() { if (krok < 3) { krok++; kresli(); } else otevri(i + 1); },
    jdeZpet: () => krok > 0 || (!nahodne && i > 0),
    zpet() { if (krok > 0) { krok--; kresli(); } else { otevri(i - 1); krok = 3; kresli(); } },
  };
  return api;
}
