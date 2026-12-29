// Doplňovačka: slova se odkrývají po jednom (klepnutím nebo „Dál“), nakonec tajenka. Slova a řešení přijdou až po zadání PINu.
import { pevne } from '../../spolecne/kod/list.js';
import { odemceno, odpovedi, sleduj } from '../../spolecne/kod/odpovedi.js';
import { zadejPin, ZAMEK } from '../../spolecne/kod/zamek.js';

export function doplnovacka(koren, SLOVA) {
  const $ = (s) => koren.querySelector(s), odkryte = SLOVA.map(() => false), videt = (i) => odkryte[i] && odemceno(), je = () => odpovedi(koren.id), VLEVO = Math.max(...SLOVA.map((s) => s.t)), SIRKA = VLEVO + Math.max(...SLOVA.map((s) => s.pismen - s.t));
  let tajenka = false, posledni = -1;
  const mrizka = $('.mrizka'), napovedy = $('.napovedy'); mrizka.style.setProperty('--sloupcu', SIRKA);
  const odemkni = document.createElement('button'); odemkni.type = 'button'; odemkni.className = 'odemkni'; odemkni.innerHTML = `${ZAMEK}Odemknout slova`; odemkni.addEventListener('click', () => zadejPin()); mrizka.after(odemkni);
  SLOVA.forEach((s, i) => {
    const r = document.createElement('div'); r.className = 'slovo';
    for (let j = 0; j < s.pismen; j++) { const b = document.createElement('span'); b.style.gridColumn = VLEVO - s.t + j + 2; if (j === s.t) b.className = 'taj'; r.append(b); }
    const c = document.createElement('b'); c.textContent = i + 1; r.prepend(c); mrizka.append(r);
    const n = document.createElement('button'); n.type = 'button'; n.innerHTML = `<span>${i + 1}</span><span>${pevne(s.o)}</span>`; const prepni = () => { odkryte[i] = !videt(i); posledni = odkryte[i] ? i : -1; if (!odkryte[i]) tajenka = false; kresli(); api.zmena(); }; n.addEventListener('click', () => (odemceno() ? prepni() : zadejPin(prepni))); napovedy.append(n);
  });
  function kresli() {
    odemkni.hidden = odemceno();
    [...mrizka.children].forEach((r, i) => { r.classList.toggle('ted', i === posledni && videt(i)); r.querySelectorAll('span').forEach((b, j) => { b.textContent = videt(i) ? je()?.slova[i][j] ?? '?' : ''; }); });
    [...napovedy.children].forEach((b, i) => { b.classList.toggle('hotova', videt(i)); b.setAttribute('aria-pressed', videt(i)); b.title = videt(i) ? 'Skrýt slovo' : 'Ukázat slovo'; });
    const hotovo = tajenka && odemceno(); $('.reseni').innerHTML = hotovo ? je()?.reseni ?? '' : ''; koren.classList.toggle('vylusteno', hotovo);
  }
  kresli();
  const api = {
    zmena() {}, popis: () => (odkryte.every(Boolean) ? 'Tajenka' : 'Další slovo'), zbyva: () => odemceno() && !tajenka,
    dal() { const i = odkryte.indexOf(false); if (i < 0) { tajenka = true; posledni = -1; } else { odkryte[i] = true; posledni = i; } kresli(); },
    jdeZpet: () => odemceno() && (tajenka || odkryte.some(Boolean)),
    zpet() { if (tajenka) tajenka = false; else { odkryte[odkryte.lastIndexOf(true)] = false; } posledni = odkryte.lastIndexOf(true); kresli(); },
  };
  sleduj(() => { kresli(); api.zmena(); });
  return api;
}
