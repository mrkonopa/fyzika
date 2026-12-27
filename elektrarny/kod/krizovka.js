// Doplňovačka: slova se odkrývají po jednom (klepnutím nebo „Dál“), nakonec tajenka.
import { pevne } from '../../spolecne/kod/list.js';
export function doplnovacka(koren, SLOVA) {
  const $ = (s) => koren.querySelector(s), videt = SLOVA.map(() => false), VLEVO = Math.max(...SLOVA.map((s) => s.t)), SIRKA = VLEVO + Math.max(...SLOVA.map((s) => s.slovo.length - s.t));
  let tajenka = false, posledni = -1;
  const mrizka = $('.mrizka'), napovedy = $('.napovedy'); mrizka.style.setProperty('--sloupcu', SIRKA);
  SLOVA.forEach((s, i) => {
    const r = document.createElement('div'); r.className = 'slovo';
    [...s.slovo].forEach((p, j) => { const b = document.createElement('span'); b.dataset.p = p; b.style.gridColumn = VLEVO - s.t + j + 2; if (j === s.t) b.className = 'taj'; r.append(b); });
    const c = document.createElement('b'); c.textContent = i + 1; r.prepend(c); mrizka.append(r);
    const n = document.createElement('button'); n.type = 'button'; n.innerHTML = `<span>${i + 1}</span><span>${pevne(s.o)}</span>`; n.addEventListener('click', () => { videt[i] = !videt[i]; posledni = videt[i] ? i : -1; if (!videt[i]) tajenka = false; kresli(); api.zmena(); }); napovedy.append(n);
  });
  function kresli() {
    [...mrizka.children].forEach((r, i) => { r.classList.toggle('ted', i === posledni); r.querySelectorAll('span').forEach((b) => { b.textContent = videt[i] ? b.dataset.p : ''; }); });
    [...napovedy.children].forEach((b, i) => { b.classList.toggle('hotova', videt[i]); b.setAttribute('aria-pressed', videt[i]); b.title = videt[i] ? 'Skrýt slovo' : 'Ukázat slovo'; });
    koren.classList.toggle('vylusteno', tajenka);
  }
  kresli();
  const api = {
    zmena() {}, popis: () => (videt.every(Boolean) ? 'Tajenka' : 'Další slovo'), zbyva: () => !tajenka,
    dal() { const i = videt.indexOf(false); if (i < 0) { tajenka = true; posledni = -1; } else { videt[i] = true; posledni = i; } kresli(); },
    jdeZpet: () => tajenka || videt.some(Boolean),
    zpet() { if (tajenka) tajenka = false; else { videt[videt.lastIndexOf(true)] = false; } posledni = videt.lastIndexOf(true); kresli(); },
  };
  return api;
}
