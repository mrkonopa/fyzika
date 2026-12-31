import { odemceno, odpovedi, sleduj } from './odpovedi.js';
import { zadejPin, ZAMEK } from './zamek.js';

// Pracovní list: vlevo otázky, vpravo odpověď, která se odkryje až na pokyn. Bez PINu se listuje jen otázkami.
export function pracovniList(koren, OTAZKY) {
  const seznam = koren.querySelector('.otazky'), karta = koren.querySelector('.odpoved');
  let i = 0; const odkryte = OTAZKY.map(() => false), videt = (j) => odkryte[j] && odemceno();
  OTAZKY.forEach((q, j) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<span>${j + 1}</span><span>${q.o}</span>`; b.addEventListener('click', () => { i = j; kresli(); api.zmena(); }); seznam.append(b); });
  const tl = karta.querySelector('button');
  tl.addEventListener('click', () => {
    if (!odemceno()) return zadejPin(() => { odkryte[i] = true; kresli(); api.zmena(); });
    odkryte[i] = !odkryte[i]; kresli(); api.zmena();
  });
  function kresli() {
    [...seznam.children].forEach((b, j) => { b.toggleAttribute('aria-current', j === i); b.classList.toggle('hotova', videt(j)); });
    if (seznam.scrollHeight > seznam.clientHeight + 2) seznam.children[i].scrollIntoView({ block: 'nearest' }); // jen v malém okně
    karta.querySelector('h2').innerHTML = OTAZKY[i].o;
    const a = videt(i) && odpovedi(koren.id)?.[i];
    const { vzdy = '', nech } = OTAZKY[i], odp = typeof a === 'string' && a ? a : '<p>Odpověď se nenačetla.</p>';
    karta.querySelector('.text').innerHTML = !videt(i) ? vzdy : nech ? `<div class="sobrazkem"><div>${vzdy}</div><div>${odp}</div></div>` : odp;
    karta.classList.toggle('odkryta', videt(i));
    tl.innerHTML = videt(i) ? 'Skrýt odpověď' : `${odemceno() ? '' : ZAMEK}Ukázat odpověď`;
  }
  kresli();
  const api = {
    zmena() {},
    popis: () => (videt(i) || !odemceno() ? 'Další otázka' : 'Ukázat'),
    zbyva: () => (odemceno() && !videt(i)) || i < OTAZKY.length - 1,
    dal() { if (odemceno() && !videt(i)) odkryte[i] = true; else i++; kresli(); },
    jdeZpet: () => videt(i) || i > 0,
    zpet() { if (videt(i)) odkryte[i] = false; else i--; kresli(); },
  };
  sleduj(() => { kresli(); api.zmena(); });
  return api;
}

// pevná mezera za jednopísmennými slovy, aby nezůstala na konci řádku (dvakrát kvůli „a v cívce“)
const mezery = (t) => t.replace(/(^|[\s>(])([aiouksvz]) (?=[^\s=])/gi, '$1$2\u00a0');
const jednotky = (t) => t.replace(/(\d) (?=(?:[mk]?[VAWsg]|k?Hz|Ω|%)(?![A-Za-zÀ-ž]))/g, '$1\u00a0'); // a mezi číslem a jednotkou
const tisice = (t) => t.replace(/(\d) (?=\d{3}(?!\d)(?![^<>]*>))/g, '$1\u00a0'); // a uvnitř čísla (2 000), ne v souřadnicích kreseb
export const pevne = (t) => tisice(jednotky(mezery(mezery(t))));
// otázky { o, vzdy, nech }: znění, co je vidět ještě před odpovědí a jestli obrázek zůstane i u odpovědi
export const otazky = (seznam) => seznam.map((q) => ({ ...q, o: pevne(q.o) }));
