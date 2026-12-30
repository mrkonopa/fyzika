import { priklady as spolecne } from '../../spolecne/kod/priklady.js';
import { pevne } from '../../spolecne/kod/list.js';
import { SKOLNI, perioda } from './vypocet.js';
import { graf, osa } from './schema.js';

const NB = '\u00a0', cs = (n, mist = 3) => n.toLocaleString('cs-CZ', { maximumFractionDigits: mist });
// Zadání: známá hodnota a co se hledá. `j` je jednotka napětí nebo proudu. První tři jsou příklady z Vojtova listu 7.
export const LIST = [{ co: 'Um', U: 230, j: 'V' }, { co: 'Im', I: 0.6, j: 'A' }, { co: 'U', Um: 30, j: 'V' }];

const vyber = (a) => a[Math.floor(Math.random() * a.length)];
// Náhodný příklad vychází vždy přesně: efektivní hodnota je násobek 7, frekvence má periodu v celých milisekundách.
export function nahodny(minule) {
  let z;
  do {
    const co = vyber(['U', 'Um', 'I', 'Im', 'T', 'f']), k = vyber([1, 2, 3, 4, 5, 6, 8, 9, 10, 20, 40]);
    z = { U: () => ({ co, Um: 10 * k, j: 'V' }), Um: () => ({ co, U: 7 * k, j: 'V' }), I: () => ({ co, Im: 10 * k, j: 'mA' }), Im: () => ({ co, I: 7 * k, j: 'mA' }), T: () => ({ co, f: vyber([10, 20, 25, 40, 50, 100, 200]) }), f: () => ({ co, ms: vyber([5, 10, 20, 25, 40, 50, 100]) }) }[co]();
  } while (JSON.stringify(z) === JSON.stringify(minule));
  return z;
}

const v = (k) => `<span class="v">${k[0]}${k[1] ? `<sub>${k[1]}</sub>` : ''}</span>`, zl = (a, b) => `<span class="zl"><span>${a}</span><span>${b}</span></span>`;
export function reseni(z) {
  if (z.co === 'T') {
    const x = perioda(z.f), text = `= ${cs(x)}${NB}s = ${cs(x * 1000)}${NB}ms`;
    return { x, text, dano: ['f', `${z.f}${NB}Hz`], smer: `Za sekundu proběhne ${z.f} kmitů, jeden tedy trvá jen malý díl sekundy.`, vzorec: `${v('T')} = ${zl('1', v('f'))}`, dosazeni: `${v('T')} = ${zl('1', `${z.f}${NB}Hz`)}` };
  }
  if (z.co === 'f') {
    const T = z.ms / 1000, x = 1 / T, text = `= ${cs(x)}${NB}Hz`;
    return { x, text, dano: ['T', `${z.ms}${NB}ms`], smer: `Periodu nejdřív převeď na sekundy: ${z.ms}${NB}ms = ${cs(T)}${NB}s. Pak spočítej, kolikrát se vejde do jedné sekundy.`, vzorec: `${v('f')} = ${zl('1', v('T'))}`, dosazeni: `${v('f')} = ${zl('1', `${cs(T)}${NB}s`)}` };
  }
  const q = z.co[0], proud = q === 'I', kPrumeru = !z.co[1], znama = kPrumeru ? `${q}m` : q, h = z[znama], x = kPrumeru ? SKOLNI * h : h / SKOLNI, mist = Math.abs(x) < 10 ? 2 : 0, zaokr = +x.toFixed(mist);
  const presne = Math.abs(zaokr - x) < 1e-9, text = `${presne ? '=' : '≐'} ${cs(zaokr)}${NB}${z.j}`, pristroj = proud ? 'ampérmetr' : 'voltmetr';
  return {
    x, zaokr, text, dano: [znama, `${cs(h)}${NB}${z.j}`],
    smer: kPrumeru ? `Známe maximum a hledáme efektivní hodnotu, kterou ukáže ${pristroj}. Bude <b>menší</b> než ${cs(h)}${NB}${z.j}.` : `Známe hodnotu, kterou ukázal ${pristroj}, tedy efektivní. Maximum bude <b>větší</b> než ${cs(h)}${NB}${z.j}.`,
    vzorec: kPrumeru ? `${v(q)} = 0,7 · ${v(`${q}m`)}` : `${v(`${q}m`)} = ${v(q)} : 0,7`, dosazeni: kPrumeru ? `${v(q)} = 0,7 · ${cs(h)}${NB}${z.j}` : `${v(`${q}m`)} = ${cs(h)}${NB}${z.j} : 0,7`,
  };
}

function obrazek(z, r, hotovo) {
  if (z.co === 'T' || z.co === 'f') {
    const T = z.co === 'T' ? r.x : z.ms / 1000, text = `<tspan font-style="italic">T</tspan> = ${z.co === 'T' && !hotovo ? '?' : `${cs(T * 1000)}${NB}ms`}`;
    return graf({ um: 1, f: 1 / T, okno: 2 * T, krok: 2 * T, perioda: text, casy: false, vyska: 520, w: 440 });
  }
  const q = z.co[0], kPrumeru = !z.co[1], um = kPrumeru ? z[`${q}m`] : r.x, uef = kPrumeru ? r.x : z[q], ot = (t, ano) => (ano ? `${t}` : '?');
  const tm = ot(`${cs(kPrumeru ? um : r.zaokr)}${NB}${z.j}`, kPrumeru || hotovo), te = ot(`${cs(kPrumeru ? r.zaokr : uef)}${NB}${z.j}`, !kPrumeru || hotovo);
  return graf({ um, f: 50, okno: 0.04, krok: 0.01, co: q === 'I' ? 'proud' : 'napětí', osaU: osa(um, uef, z.j).map((o, i) => ({ ...o, t: [tm, tm === '?' ? '' : `−${tm}`, te][i] })), vyska: 520, w: 440, casy: false });
}

const ukaz = (z, hotovo) => {
  const r = reseni(z);
  return {
    zadani: `<div>${v(r.dano[0])} = <span class="cis">${r.dano[1]}</span></div><div>${v(z.co)} = <b class="otaznik">?</b></div>`, obrazek: obrazek(z, r, hotovo),
    kroky: [pevne(r.smer), `<span class="radek">${r.vzorec}</span>`, `<span class="radek">${r.dosazeni}</span><span class="radek vysl">${v(z.co)} <b>${r.text}</b></span>`],
  };
};
export const priklady = (koren) => spolecne(koren, { LIST, nahodny, ukaz, zListu: 3 });
