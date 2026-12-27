// Pracovní list: vlevo otázky, vpravo odpověď, která se odkryje až na pokyn.
export function pracovniList(koren, OTAZKY) {
  const seznam = koren.querySelector('.otazky'), karta = koren.querySelector('.odpoved');
  let i = 0; const videt = OTAZKY.map(() => false);
  OTAZKY.forEach((q, j) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<span>${j + 1}</span><span>${q.o}</span>`; b.addEventListener('click', () => { i = j; kresli(); api.zmena(); }); seznam.append(b); });
  const tl = karta.querySelector('button');
  tl.addEventListener('click', () => { videt[i] = !videt[i]; kresli(); api.zmena(); });
  function kresli() {
    [...seznam.children].forEach((b, j) => { b.toggleAttribute('aria-current', j === i); b.classList.toggle('hotova', videt[j]); });
    karta.querySelector('h2').innerHTML = OTAZKY[i].o;
    karta.querySelector('.text').innerHTML = videt[i] ? OTAZKY[i].a : OTAZKY[i].vzdy || '';
    karta.classList.toggle('odkryta', videt[i]);
    tl.textContent = videt[i] ? 'Skrýt odpověď' : 'Ukázat odpověď';
  }
  kresli();
  const api = {
    zmena() {},
    popis: () => (videt[i] ? 'Další otázka' : 'Ukázat'),
    zbyva: () => !videt[i] || i < OTAZKY.length - 1,
    dal() { if (!videt[i]) videt[i] = true; else i++; kresli(); },
    jdeZpet: () => videt[i] || i > 0,
    zpet() { if (videt[i]) videt[i] = false; else i--; kresli(); },
  };
  return api;
}

// pevná mezera za jednopísmennými slovy, aby nezůstala na konci řádku (dvakrát kvůli „a v cívce“)
const mezery = (t) => t.replace(/(^|[\s>(])([aiouksvz]) (?=[^\s=])/gi, '$1$2\u00a0');
const jednotky = (t) => t.replace(/(\d) (?=(?:[mk]?[VAWsg]|k?Hz|Ω|%)(?![A-Za-zÀ-ž]))/g, '$1\u00a0'); // a mezi číslem a jednotkou
const tisice = (t) => t.replace(/(\d) (?=\d{3}(?!\d)(?![^<>]*>))/g, '$1\u00a0'); // a uvnitř čísla (2 000), ne v souřadnicích kreseb
export const pevne = (t) => tisice(jednotky(mezery(mezery(t))));
// otázky { o, a, vzdy }: znění, odpověď a co je vidět ještě před odkrytím
export const otazky = (seznam) => seznam.map((q) => ({ ...q, o: pevne(q.o), a: q.a.startsWith('<svg') ? q.a : pevne(q.a) }));
