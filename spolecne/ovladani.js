// Ovládání hodiny jako prezentace: šipky, PageUp a PageDown (dálkové ovladače), tlačítka a obsah.
// Krok „dál“ nejdřív odkryje další kus na obrazovce, a teprve když nic nezbývá, přejde na další část.
export function spustHodinu({ pri, kroky = {}, zmena = () => {} }) {
  const $ = (id) => document.getElementById(id);
  const casti = [...document.querySelectorAll('.cast')];
  let kde = -1;

  // kroky ve vypnuté variantě obrazovky (atribut hidden) se nepočítají
  const vsechny = (c) => [...c.querySelectorAll('[data-krok]')].filter((e) => !e.closest('[hidden]'));
  const skryte = (c) => vsechny(c).filter((e) => !e.classList.contains('odkryto'));
  const odkryte = (c) => vsechny(c).filter((e) => e.classList.contains('odkryto'));
  const cislo = (e) => +e.dataset.krok;
  const zbyva = (c) => (kroky[c.id] ? kroky[c.id].zbyva() : skryte(c).length > 0);

  function obnov() {
    const c = casti[kde];
    $('dal-text').textContent = zbyva(c) ? kroky[c.id]?.popis?.() ?? 'Ukázat' : 'Další';
    $('dal').disabled = kde === casti.length - 1 && !zbyva(c);
    $('zpet').disabled = kde === 0 && !(kroky[c.id] ? kroky[c.id].jdeZpet() : odkryte(c).length);
    $('kolikata').textContent = `${kde + 1} / ${casti.length}`;
    zmena(c.id);
  }
  function jdi(i, zapis = true) {
    if (i < 0 || i >= casti.length || i === kde) return;
    casti[kde]?.classList.remove('je');
    kde = i;
    const c = casti[i];
    c.classList.add('je');
    $('nadpis').textContent = c.dataset.nadpis;
    $('nazev-casti').textContent = c.dataset.nazev;
    document.querySelectorAll('#obsah button').forEach((b, j) => b.toggleAttribute('aria-current', j === i));
    if (zapis) history.replaceState(null, '', `#${c.id}`);
    pri(c.id);
    obnov();
  }
  function dal() {
    const c = casti[kde];
    if (!zbyva(c)) return jdi(kde + 1);
    if (kroky[c.id]) kroky[c.id].dal();
    else { const s = skryte(c), n = Math.min(...s.map(cislo)); s.filter((e) => cislo(e) === n).forEach((e) => e.classList.add('odkryto')); }
    obnov();
  }
  function zpet() {
    const c = casti[kde];
    if (kroky[c.id] ? kroky[c.id].jdeZpet() : odkryte(c).length) {
      if (kroky[c.id]) kroky[c.id].zpet();
      else { const o = odkryte(c), n = Math.max(...o.map(cislo)); o.filter((e) => cislo(e) === n).forEach((e) => e.classList.remove('odkryto')); }
      obnov();
    } else jdi(kde - 1);
  }

  // obsah
  const obsah = $('obsah');
  casti.forEach((c, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = `<span>${i + 1}</span>`; b.append(c.dataset.nazev[0].toUpperCase() + c.dataset.nazev.slice(1));
    b.addEventListener('click', () => { otevri(false); jdi(i); });
    obsah.querySelector('div').append(b);
  });
  obsah.querySelector('div').insertAdjacentHTML('beforeend', '<a href="../">Všechny hodiny</a>');
  const otevri = (ano) => { obsah.hidden = !ano; $('kolikata').setAttribute('aria-expanded', ano); if (ano) obsah.querySelector('[aria-current]')?.focus(); };
  $('kolikata').addEventListener('click', () => otevri(obsah.hidden));
  document.addEventListener('pointerdown', (e) => { if (!obsah.hidden && !e.target.closest('#obsah, #kolikata')) otevri(false); });

  $('dal').addEventListener('click', dal);
  $('zpet').addEventListener('click', zpet);
  // Po tažení prstem nebo myší posuvník pustí klávesnici, aby šipky zase listovaly.
  document.addEventListener('pointerup', (e) => { if (e.target.matches?.('input[type=range]')) e.target.blur(); });
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Escape') return otevri(false);
    const naPosuvniku = document.activeElement?.matches('input[type=range]');
    if (e.key === 'PageDown' || (e.key === 'ArrowRight' && !naPosuvniku)) { e.preventDefault(); dal(); }
    if (e.key === 'PageUp' || (e.key === 'ArrowLeft' && !naPosuvniku)) { e.preventDefault(); zpet(); }
  });
  window.addEventListener('hashchange', () => zAdresy());
  const zAdresy = () => { const i = casti.findIndex((c) => `#${c.id}` === location.hash); jdi(i < 0 ? 0 : i, false); };
  zAdresy();
  return { obnov, jdi: (id) => jdi(casti.findIndex((c) => c.id === id)) };
}
