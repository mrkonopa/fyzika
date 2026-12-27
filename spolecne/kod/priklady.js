// Příklady: výběr zadání, náhodný příklad a řešení ve třech krocích, které se odkrývají postupně.
// ukaz(zadani, hotovo, krok) vrátí kusy stránky { zadani, obrazek, kroky: [co čekáme, vzorec, výpočet] }
export function priklady(koren, { LIST, nahodny, ukaz }) {
  const $ = (s) => koren.querySelector(s);
  let i = 0, zadani = LIST[0], krok = 0, nahodne = false;
  const mrizka = $('.cisla');
  LIST.forEach((_, j) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = j + 1; b.setAttribute('aria-label', `Příklad ${j + 1}`); b.addEventListener('click', () => { otevri(j); api.zmena(); }); mrizka.append(b); });

  function otevri(j) { i = j; nahodne = false; zadani = LIST[j]; krok = 0; kresli(); }
  function kresli() {
    const r = ukaz(zadani, krok >= 3, krok);
    [...mrizka.children].forEach((b, j) => b.toggleAttribute('aria-current', !nahodne && j === i));
    $('.novy').toggleAttribute('aria-current', nahodne);
    $('.ktery').textContent = nahodne ? 'Náhodný příklad' : `Příklad ${i + 1}`;
    $('.zadani').innerHTML = r.zadani; $('.obrazek').innerHTML = r.obrazek;
    [...$('.kroky').children].forEach((e, j) => { e.querySelector('.telo').innerHTML = r.kroky[j]; e.classList.toggle('odkryto', j < krok); const b = e.querySelector('button'); b.hidden = j < krok; b.disabled = j > krok; });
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
