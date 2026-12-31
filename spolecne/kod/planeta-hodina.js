// Společný běh hodin o planetách: glóbus, vrstvy, srovnání a pracovní list. Vlastní obrazovky popíše hodina v poli `obrazovky`.
import { spustHodinu } from '../ovladani.js';
import { pracovniList, pevne as mezery } from './list.js';
import { popiskyModelu } from './popisky.js';

export const $ = (id) => document.getElementById(id), NB = '\u00a0';
const css = getComputedStyle(document.documentElement);
export const klid = matchMedia('(prefers-reduced-motion: reduce)');
export const napis = (id, t) => { const e = $(id); if (e.innerHTML !== t) e.innerHTML = t; };
export const dil = (id, x) => { const e = $(id); e.value = x; e.style.setProperty('--dil', (e.value - e.min) / (e.max - e.min)); };
export const vybrano = (id, h) => { for (const b of $(id).querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.h === h); };
export const posun = (ted, cil, krok) => (klid.matches || Math.abs(cil - ted) <= krok ? cil : ted + Math.sign(cil - ted) * krok);
// posuvník, který po kroku dojede sám: jizda(stav, 'den', 30) = 30 dílků za sekundu
export const jizda = (stav, co, rychlost) => { let cil = null; return { na(x) { cil = x; }, stuj() { cil = null; }, jede: () => cil !== null, snimek(dt) { if (cil === null) return false; stav[co] = posun(stav[co], cil, dt * rychlost); if (stav[co] === cil) cil = null; return cil !== null; } }; };
// pevná mezera i mezi číslem a jednotkou nebo slovem za ním
export const pevne = (t) => mezery(t).replace(/(\d) (?=[a-zA-Zá-žÁ-Ž°])/g, `$1${NB}`);

// obrazovka = { model: true, pohled(), toci: 'id tlačítka', stojici: 'Pustit', krok(n), prekresli(), snimek(dt) → běží dál?, legenda(), viditelny(p) }
export function hodinaPlanety({ nazev, vytvorModel, stav: dalsi, VRSTVY, MISTA, GLOB, VRS, LEGENDA, OTAZKY, OBRAZKY, obrazovky, naGlobu }) {
  const stav = Object.assign(dalsi, { misto: null, toci: !klid.matches, rozlozeno: 0, vrstva: null, rychle: false }), krokuVidet = (id) => new Set([...document.querySelectorAll(`#${id} [data-krok].odkryto`)].map((e) => +e.dataset.krok)).size;
  let cast = '', odkryto = 0, ceka = false, posledni = 0, jede = null, model = null; // jede: kam posuvník vrstev sám dojede
  try { model = vytvorModel($('platno')); } catch (e) { document.body.classList.add('bez-modelu'); }
  const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css), leti = (h) => { stav.misto = h; model?.let(h); };

  const O = {
    glob: {
      model: true, toci: 'glo-toci', bezi: () => !stav.misto,
      krok(n) { if (n) { leti(MISTA[n - 1]); } else { stav.misto = null; stav.toci = !klid.matches; model?.vychozi(); } naGlobu?.krok?.(n, H); },
      prekresli() { const [n, t] = GLOB[stav.misto || '']; napis('glo-nadpis', n); napis('glo-text', pevne(t)); vybrano('glo-mista', stav.misto); $('glo-toci').textContent = stav.misto ? `Zpátky na ${nazev}` : stav.toci ? 'Zastavit' : 'Otáčet'; naGlobu?.prekresli?.(H); },
      snimek: (dt) => { let d = model?.letiNekam() ? model.krokLetu(dt, klid.matches) : false; if (naGlobu?.snimek?.(dt, H)) d = true; return d; },
      viditelny: (p) => model.videt(p.dataset.kotva) && !(model.letiNekam() && stav.misto) && (!stav.misto || stav.misto === p.dataset.kotva) && (naGlobu?.popisky?.(H) ?? true),
    },
    vrstvy: {
      model: true,
      krok(n) { if (!n) { stav.rozlozeno = 0; stav.vrstva = null; jede = null; } else { jede = 1; stav.vrstva = n === 1 ? null : VRSTVY[n - 2].id; } },
      prekresli() { rozlozeni(); for (const p of scena.querySelectorAll('[data-v=vrstvy]')) p.classList.toggle('je', p.dataset.typ === stav.vrstva); vybrano('vrs-vyber', stav.vrstva); const [n, t, j] = VRS[stav.vrstva || '']; napis('vrs-nadpis', n); napis('vrs-text', pevne(t)); napis('vrs-jak', pevne(j)); },
      snimek(dt) { if (jede === null) return false; stav.rozlozeno = posun(stav.rozlozeno, jede, dt / 1.8); const dal = stav.rozlozeno !== jede; if (!dal) jede = null; rozlozeni(); return dal; },
      viditelny: () => stav.rozlozeno > 0.75,
    },
    srovnani: { model: true, toci: 'sro-toci', krok(n) { if (!n) stav.rychle = false; }, prekresli() { if ($('sro-rychle')) $('sro-rychle').textContent = stav.rychle ? 'Zpomalit čas' : `Zrychlit čas 250krát`; } },
    ...obrazovky,
  };
  const rozlozeni = () => { dil('vrs-r', Math.round(stav.rozlozeno * 100)); napis('vrs-rv', `${Math.round(stav.rozlozeno * 100)}${NB}%`); };
  const pohled = () => O[cast].pohled?.() || cast;

  // ---------- kreslení, jen když je proč ----------
  const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
  function snimek(cas) {
    ceka = false; const dt = Math.min(Math.max(cas - posledni, 0), 100) / 1000, o = O[cast] || {}; posledni = cas; let dal = !!o.snimek?.(dt);
    if (o.model && model) {
      if (o.toci && stav.toci && (o.bezi?.() ?? true)) { model.otoc(dt); dal = true; }
      model.ukaz(stav); model.kresli(); umisti(model, cast, (p) => o.viditelny?.(p) ?? (!p.dataset.typ || p.dataset.typ === pohled()));
    } else if (o.model) napis('nahrada', `<img class="nahradni" src="data/nahled-${pohled()}.webp" alt=""><p>3D model se tady nespustil, místo něj je obrázek.</p>`);
    if (dal && !ceka && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) kresli(); });
  model?.ovladani.addEventListener('change', kresli);

  function prekresli() {
    const o = O[cast]; if (!o) return kresli(); o.prekresli?.();
    if (o.toci) { if (cast !== 'glob') $(o.toci).textContent = stav.toci ? 'Zastavit' : o.stojici || 'Otáčet'; $(o.toci).style.visibility = model ? '' : 'hidden'; }
    if (o.model) { const l = LEGENDA[pohled()]; $('legenda').textContent = pevne(typeof l === 'function' ? l(stav) : l); for (const e of document.querySelectorAll(`#${cast} [data-jen-3d]`)) e.style.visibility = model ? '' : 'hidden'; }
    kresli();
  }
  const H = { stav, model, prekresli, kresli, nejbliz: null, cast: () => cast, odkryto: () => odkryto };

  // ---------- ovládání ----------
  H.klik = (id, fce) => $(id)?.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { fce(b.dataset.h); prekresli(); } });
  H.posuvnik = (id, fce) => $(id)?.addEventListener('input', (e) => { fce(+e.target.value); prekresli(); });
  $('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
  $('narovnat').addEventListener('click', () => { if (cast === 'glob') stav.misto = null; if (model) { model.vychozi(); prekresli(); } });
  H.klik('glo-mista', (h) => { leti(h); naGlobu?.misto?.(h, H); });
  for (const [k, o] of Object.entries(O)) if (o.toci && $(o.toci)) $(o.toci).addEventListener('click', () => { if (k === 'glob' && stav.misto) { stav.misto = null; stav.toci = true; model?.vychozi(); } else stav.toci = !stav.toci; prekresli(); });
  $('sro-rychle')?.addEventListener('click', () => { stav.rychle = !stav.rychle; stav.toci = true; prekresli(); });
  H.posuvnik('vrs-r', (x) => { stav.rozlozeno = x / 100; jede = null; });
  if ($('vrs-vyber')) $('vrs-vyber').innerHTML = VRSTVY.map((q) => `<button type="button" data-h="${q.id}" class="${q.jiste ? '' : 'nejiste'}" style="--c:#${q.barva.toString(16).padStart(6, '0')}"><i></i>${q.nazev}</button>`).join('');
  H.klik('vrs-vyber', (h) => { stav.vrstva = stav.vrstva === h && stav.rozlozeno === 1 ? null : h; if (stav.vrstva && stav.rozlozeno < 1) jede = 1; });
  for (const [id, o] of Object.entries(OBRAZKY)) $(id).innerHTML = o;

  // ---------- přechody mezi obrazovkami ----------
  const kroky = { list: pracovniList($('list'), OTAZKY) };
  function velikost() { if (model && O[cast]?.model && scena.clientWidth) { const m = stav.misto; model.velikost(scena.clientWidth, scena.clientHeight); if (cast === 'glob' && m) { model.let(m); model.krokLetu(0, true); } } kresli(); }
  H.spust = () => {
    const rizeni = spustHodinu({
      kroky,
      pri(id) {
        cast = id; odkryto = krokuVidet(id); const o = O[id];
        if (o?.model) { $(`misto-${id}`).append($('obr-model')); o.krok?.(odkryto); model?.pohled(pohled()); velikost(); if (id === 'glob' && stav.misto) { leti(stav.misto); model?.krokLetu(0, true); } } else o?.krok?.(odkryto);
        prekresli();
      },
      zmena(id) { const n = krokuVidet(id); if (n !== odkryto) { odkryto = n; O[id]?.krok?.(n); } prekresli(); },
    });
    for (const k of Object.values(kroky)) k.zmena = rizeni.obnov;
    document.fonts.ready.then(() => { model?.prekresli(); kresli(); }); new ResizeObserver(velikost).observe(scena); window.__hodina = H;
  };
  return H;
}
