import { odemceno, sleduj } from './odpovedi.js';
import { zadejPin, ZAMEK } from './zamek.js';

// Příklady: výběr zadání, náhodný příklad a řešení ve třech krocích, které se odkrývají postupně.
// ukaz(zadani, hotovo, krok) vrátí kusy stránky { zadani, obrazek, kroky: [co čekáme, vzorec, výpočet] }
// Prvních `zListu` příkladů je z pracovního listu: bez PINu je u nich vidět jen `bezPinu` kroků řešení. Náhodné příklady jsou volné.
export function priklady(koren, { LIST, nahodny, ukaz, zListu = 0, bezPinu = 2 }) {
  const $ = (s) => koren.querySelector(s);
  let i = 0, zadani = LIST[0], krok = 0, nahodne = false;
  const strop = () => (!nahodne && i < zListu && !odemceno() ? bezPinu : 3), napisy = [...$('.kroky').children].map((e) => e.querySelector('button').textContent);
  const mrizka = $('.cisla');
  LIST.forEach((_, j) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = j + 1; b.setAttribute('aria-label', `Příklad ${j + 1}`); b.addEventListener('click', () => { otevri(j); api.zmena(); }); mrizka.append(b); });

  function otevri(j) { i = j; nahodne = false; zadani = LIST[j]; krok = 0; kresli(); }
  function kresli() {
    krok = Math.min(krok, strop()); const r = ukaz(zadani, krok >= 3, krok);
    [...mrizka.children].forEach((b, j) => b.toggleAttribute('aria-current', !nahodne && j === i));
    $('.novy').toggleAttribute('aria-current', nahodne);
    $('.ktery').textContent = nahodne ? 'Náhodný příklad' : `Příklad ${i + 1}`;
    $('.zadani').innerHTML = r.zadani; $('.obrazek').innerHTML = r.obrazek;
    [...$('.kroky').children].forEach((e, j) => { const zamceny = j >= strop(), b = e.querySelector('button'); e.querySelector('.telo').innerHTML = zamceny ? '' : r.kroky[j]; e.classList.toggle('odkryto', j < krok); b.innerHTML = (zamceny ? ZAMEK : '') + napisy[j]; b.hidden = j < krok; b.disabled = j > krok; });
  }
  [...$('.kroky').children].forEach((e, j) => e.querySelector('button').addEventListener('click', () => { const f = () => { krok = j + 1; kresli(); api.zmena(); }; if (j >= strop()) zadejPin(f); else f(); }));
  $('.novy').addEventListener('click', () => { nahodne = true; zadani = nahodny(zadani); krok = 0; kresli(); api.zmena(); });
  kresli();
  const api = {
    zmena() {},
    popis: () => (krok < strop() ? 'Ukázat' : 'Další příklad'),
    zbyva: () => krok < strop() || (!nahodne && i < LIST.length - 1),
    dal() { if (krok < strop()) { krok++; kresli(); } else otevri(i + 1); },
    jdeZpet: () => krok > 0 || (!nahodne && i > 0),
    zpet() { if (krok > 0) { krok--; kresli(); } else { otevri(i - 1); krok = strop(); kresli(); } },
  };
  sleduj(() => { kresli(); api.zmena(); });
  return api;
}
