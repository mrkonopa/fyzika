import { priklady as spolecne } from '../../spolecne/kod/priklady.js';
import { pevne } from '../../spolecne/kod/list.js';
import { NB, cislo, proud, vykon, prace } from './vypocet.js';
import { obvod2d, KONVICE } from './schema.js';

// Typy úloh: PR = příkon a odpor, W = práce z napětí, proudu a času, I = proud z napětí a odporu, Pt = práce z příkonu a času. První dvě jsou z Vojtova listu 3.
export const LIST = [
  { typ: 'PR', U: 12, I: 3, text: 'Urči příkon a odpor 12 V automobilové žárovky, kterou prochází proud 3 A.' },
  { typ: 'W', U: 28, mA: 200, t: 60, text: 'Mezi svorkami spotřebiče je napětí 28 V. Prochází jím proud 200 mA po dobu 60 s. Jakou práci vykonají síly elektrického pole?' },
  { typ: 'I', U: 12, R: 8, text: 'Svítící žárovka má odpor 8 Ω a je připojená k napětí 12 V. Jaký proud jí prochází?' },
  { typ: 'Pt', P: 2000, min: 3, text: 'Rychlovarná konvice s příkonem 2 000 W běží 3 minuty. Jakou práci vykoná elektrický proud?' },
];
const vyber = (a) => a[Math.floor(Math.random() * a.length)];
const TVOR = {
  PR() { const R = vyber([2, 3, 4, 5, 6, 8, 10, 12]), I = vyber([0.5, 1, 1.5, 2, 3, 4]); return { U: R * I, I }; },
  W: () => ({ U: vyber([6, 9, 12, 24, 30]), mA: vyber([100, 200, 300, 400, 500]), t: vyber([10, 20, 30, 60, 100, 120]) }),
  I() { const R = vyber([5, 6, 8, 10, 20]), I = vyber([0.2, 0.5, 1, 2]); return { U: Math.round(R * I * 10) / 10, R }; },
  Pt: () => ({ P: vyber([8, 10, 40, 60, 100, 800, 1000, 2000]), min: vyber([1, 2, 5, 10, 30]) }),
};
const minut = (n) => `${n}${NB}${n === 1 ? 'minutu' : n < 5 ? 'minuty' : 'minut'}`;
const ZNENI = {
  PR: (z) => `Spotřebič je připojený k napětí ${cislo(z.U)} V a prochází jím proud ${cislo(z.I)} A. Urči jeho příkon a odpor.`,
  W: (z) => `Spotřebič je připojený k napětí ${z.U} V a po dobu ${z.t} s jím prochází proud ${z.mA} mA. Jakou práci vykonají síly elektrického pole?`,
  I: (z) => `Spotřebič s odporem ${z.R} Ω je připojený k napětí ${cislo(z.U)} V. Jaký proud jím prochází?`,
  Pt: (z) => `Spotřebič s příkonem ${cislo(z.P)} W běží ${minut(z.min)}. Jakou práci vykoná elektrický proud?`,
};
export function nahodny(minule) {
  const typ = vyber(Object.keys(TVOR).filter((t) => t !== minule.typ)), z = { typ, ...TVOR[typ]() }; return { ...z, text: ZNENI[typ](z) };
}
const v = (p) => `<span class="v">${p}</span>`, je = (p, x, j) => `${v(p)} = ${cislo(x)}${NB}${j}`, radek = (t, c = '') => `<span class="radek${c}">${t}</span>`, hledej = (...p) => radek(`Hledáme ${p.map((q) => `${v(q)}${NB}=${NB}?`).join(', ')}`, ' hled');
// výsledek práce: od tisíce joulů i v kilojoulech
const joule = (w) => `${cislo(w)}${NB}J${w >= 10000 ? ` = ${cislo(w / 1000)}${NB}kJ` : ''}`;
export function reseni(z) {
  if (z.typ === 'PR') {
    const P = vykon(z.U, z.I), R = z.U / z.I;
    return { vysledky: { P, R }, kroky: [radek(`${je('U', z.U, 'V')}, ${je('I', z.I, 'A')}`) + hledej('P', 'R'), radek(`${v('P')} = ${v('U')} · ${v('I')}`) + radek(`${v('R')} = ${v('U')} : ${v('I')}`), radek(`${v('P')} = ${cislo(z.U)}${NB}V · ${cislo(z.I)}${NB}A = <b>${cislo(P)}${NB}W</b>`) + radek(`${v('R')} = ${cislo(z.U)}${NB}V : ${cislo(z.I)}${NB}A = <b>${cislo(R)}${NB}Ω</b>`)] };
  }
  if (z.typ === 'W') {
    const I = z.mA / 1000, W = prace(vykon(z.U, I), z.t);
    return { vysledky: { W }, kroky: [radek(`${je('U', z.U, 'V')}, ${je('t', z.t, 's')}`) + radek(`${je('I', z.mA, 'mA')} = <b>${cislo(I)}${NB}A</b>`) + hledej('W'), radek(`${v('W')} = ${v('U')} · ${v('I')} · ${v('t')}`), radek(`${v('W')} = ${z.U}${NB}V · ${cislo(I)}${NB}A · ${z.t}${NB}s`) + radek(`${v('W')} = <b>${cislo(W)}${NB}J</b>`, ' vysl')] };
  }
  if (z.typ === 'I') {
    const I = proud(z.U, z.R);
    return { vysledky: { I }, kroky: [radek(`${je('U', z.U, 'V')}, ${je('R', z.R, 'Ω')}`) + hledej('I'), radek(`${v('I')} = ${v('U')} : ${v('R')}`), radek(`${v('I')} = ${cislo(z.U)}${NB}V : ${z.R}${NB}Ω`) + radek(`${v('I')} = <b>${cislo(I)}${NB}A</b>`, ' vysl')] };
  }
  const t = z.min * 60, W = prace(z.P, t);
  return { vysledky: { W }, kroky: [radek(je('P', z.P, 'W')) + radek(`${je('t', z.min, 'min')} = <b>${cislo(t)}${NB}s</b>`) + hledej('W'), radek(`${v('W')} = ${v('P')} · ${v('t')}`), radek(`${v('W')} = ${cislo(z.P)}${NB}W · ${cislo(t)}${NB}s`) + radek(`${v('W')} = <b>${joule(W)}</b>`, ' vysl')] };
}
function obrazek(z, r, hotovo) {
  if (z.typ === 'Pt') return z.P === 2000 && z.min === 3 ? KONVICE : `<svg class="schema" viewBox="0 0 420 300" role="img" aria-label="Štítek spotřebiče s příkonem"><rect x="40" y="50" width="340" height="190" rx="18" fill="#fff" stroke="var(--inkoust)" stroke-width="7"/><text x="210" y="118" text-anchor="middle" fill="var(--inkoust)" class="udaj">štítek</text><text x="210" y="200" text-anchor="middle" fill="var(--inkoust)" class="stitek-p">${cislo(z.P)}${NB}W</text></svg>`;
  const iT = z.typ === 'W' ? `${z.mA}${NB}mA` : z.typ === 'I' ? (hotovo ? `${cislo(r.vysledky.I)}${NB}A` : '?') : `${cislo(z.I)}${NB}A`, rT = z.typ === 'PR' ? (hotovo ? `${cislo(r.vysledky.R)}${NB}Ω` : '?') : z.typ === 'I' ? `${z.R}${NB}Ω` : '';
  return obvod2d({ rada: 'A', jas: 0.9, popisy: { baterie: `${cislo(z.U)}${NB}V`, rada: iT, zarovka: rT }, popis: 'Schéma: zdroj, spínač, spotřebič a ampérmetr v řadě' });
}
const ukaz = (z, hotovo) => { const r = reseni(z); return { zadani: `<div class="cele">${pevne(z.text)}</div>`, obrazek: obrazek(z, r, hotovo), kroky: r.kroky }; };
export const priklady = (koren) => spolecne(koren, { LIST, nahodny, ukaz, zListu: 2 });
