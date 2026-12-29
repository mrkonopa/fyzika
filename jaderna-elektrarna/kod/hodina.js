import { spustHodinu } from '../../spolecne/ovladani.js';
import { pracovniList, pevne } from '../../spolecne/kod/list.js';
import { popiskyModelu } from '../../spolecne/kod/popisky.js';
import { NB, cislo, ROVNOVAHA, MEZ, PAD, dalsiVykon, smerVykonu, PODIL, HORKA } from './vypocet.js';
import { vytvorModel } from './model.js';
import { rozklad2d } from './rozklad2d.js';
import { DILY, KROKU, hotovo } from './dily.js';
import { krajina, DRUHY, elektrarna2d, ENERGIE, reaktor2d, POJMY, poVypnuti, bariery2d, cesko, podil, emise, BLIZKO } from './schema.js';
import { OTAZKY } from './list.js';

const $ = (id) => document.getElementById(id);
const css = getComputedStyle(document.documentElement), barva = (n) => css.getPropertyValue(n).trim();
const klid = matchMedia('(prefers-reduced-motion: reduce)');
const POHLED = { okruhy: 'elektrarna', rozklad: 'rozklad', reaktor: 'reaktor' }, S_MODELEM = Object.keys(POHLED);
const krokuVidet = (id) => new Set([...document.querySelectorAll(`#${id} [data-krok].odkryto`)].map((e) => +e.dataset.krok)).size;

// ---------- stav obrazovek ----------
const stav = { okruh: 'vse', bezi: !klid.matches, rea: { z: 0.5, vykon: 50, pada: false }, roz: { t: 0, cil: 0, rychlost: 0, dil: '' } };
let cast = '', ceka = false, posledni = 0, odkryto = 0;

let model = null;
try {
  model = vytvorModel($('platno'), { med: '#c9722c', kostra: barva('--m-kostra'), zem: barva('--m-zem'), inkoust: barva('--inkoust'), proud: barva('--proud'), jadro: barva('--jadro'), stin: 0.16, expozice: 1, okoli: 0.55 });
} catch (e) {
  document.body.classList.add('bez-modelu');
}

// co ukazuje model na obrazovce, která je právě vidět
const zapojeni = () => ({ okruh: stav.okruh, z: stav.rea.z, vykon: stav.rea.vykon, rozebrano: stav.roz.t, dil: stav.roz.dil });

// ---------- řízení reaktoru: výkon se mění podle zasunutí tyčí, nad mezí zasáhne ochrana ----------
const NEJMENE = 0.5, meniSe = () => { const { z, vykon, pada, cil } = stav.rea, s = smerVykonu(z); if (cil && klid.matches) return false; return pada || s === 'roste' || (s === 'klesa' && vykon > NEJMENE); };
function posunReaktor(dt) {
  const r = stav.rea, pred = r.vykon; if (r.pada) { r.z = Math.min(1, r.z + dt / PAD); if (r.z >= 1) r.pada = false; }
  if (smerVykonu(r.z) !== 'stejne') r.vykon = dalsiVykon(r.vykon, r.z, dt); if (r.vykon >= MEZ && !r.pada && r.z < 1) { r.pada = true; r.zasah = true; }
  if (r.cil && (pred - r.cil) * (r.vykon - r.cil) <= 0) Object.assign(r, { vykon: r.cil, z: ROVNOVAHA, cil: 0 }); // krok výkladu: obsluha výkon zastaví na cíli
}
const naraz = () => { for (let i = 0; i < 2000 && meniSe(); i++) posunReaktor(0.02); }; // bez pohybu se ukáže rovnou výsledek

// ---------- rozkládání reaktoru: díly vyjíždějí jeden po druhém, 0 = složený, KROKU = všechno venku ----------
const rozeber = (cil) => { const r = stav.roz; if (klid.matches) r.t = cil; Object.assign(r, { cil, rychlost: Math.max(1 / 1.7, Math.abs(cil - r.t) / 5) }); };
function posunRozklad(dt) { const r = stav.roz, d = r.cil - r.t, k = r.rychlost * dt; r.t = Math.abs(d) <= k ? r.cil : r.t + Math.sign(d) * k; }
const naMiste = (id) => { const i = DILY.findIndex((d) => d.id === id), h = i < 0 ? 0 : hotovo(i, stav.roz.t); return i < 0 || (id === 'viko' ? Number.isInteger(stav.roz.t) : h === 1); }; // popisek má jen díl, který stojí a nic se před ním nepohybuje

// ---------- kreslení, jen když je proč ----------
const scena = $('scena'), umisti = popiskyModelu(scena, $('vodice'), css);
const kresli = () => { if (!ceka) { ceka = true; posledni = performance.now(); requestAnimationFrame(snimek); } };
const viditelny = (p) => (cast === 'rozklad' ? naMiste(p.dataset.kotva) : !p.dataset.typ || p.dataset.typ.split(' ').includes(stav.okruh));
const napis = (id, t) => { if ($(id).innerHTML !== t) $(id).innerHTML = t; };
let faze = 0;
function snimek(cas) {
  ceka = false; const dt = Math.min(Math.max(cas - posledni, 0), 100) / 1000; posledni = cas; let jede = false;
  if (S_MODELEM.includes(cast)) {
    if (cast === 'reaktor' && meniSe()) { if (klid.matches) naraz(); else posunReaktor(dt); textyReaktoru(); jede = meniSe(); }
    if (cast === 'rozklad' && stav.roz.t !== stav.roz.cil) { posunRozklad(dt); textyRozkladu(); jede = stav.roz.t !== stav.roz.cil; }
    const z = zapojeni(), stoji = cast === 'okruhy' ? !stav.bezi : klid.matches; if (model) { model.ukaz(z); jede = model.krok(dt, stoji) || jede; model.kresli(); umisti(model, cast, viditelny); } else { if (!stoji) faze = (faze + dt * 0.8) % 1; nahrada(z); jede = jede || (!stoji && cast === 'okruhy'); }
  }
  if (jede && !ceka && !document.hidden) { ceka = true; requestAnimationFrame(snimek); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) kresli(); });
const nahrada = (z) => napis('nahrada', (cast === 'okruhy' ? elektrarna2d({ okruh: z.okruh, faze }) : cast === 'rozklad' ? rozklad2d(z) : reaktor2d(z)).replace('class="schema', 'class="nahradni schema') + '<p>3D model se tady nespustil, místo něj je kresba.</p>');
$('popisky').addEventListener('click', () => { const vyp = scena.classList.toggle('bez-popisku'); $('popisky').setAttribute('aria-pressed', !vyp); });
$('narovnat').addEventListener('click', () => { if (model) { model.vychozi(); kresli(); } });
model?.ovladani.addEventListener('change', kresli);

// ---------- ovládání ----------
const kroky = { list: pracovniList($('list'), OTAZKY) };
$('okr-vyber').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { stav.okruh = b.dataset.h; prekresli(); } });
$('okr-bezi').addEventListener('click', () => { stav.bezi = !stav.bezi; prekresli(); });
$('roz-t').addEventListener('input', (e) => { const t = (e.target.value * KROKU) / 100; Object.assign(stav.roz, { t, cil: t }); prekresli(); });
$('roz-vse').addEventListener('click', () => { stav.roz.dil = ''; rozeber(stav.roz.cil > 0 ? 0 : KROKU); prekresli(); });
$('roz-vyber').addEventListener('click', (e) => { const h = e.target.closest('button')?.dataset.h; if (!h) return; const stejny = stav.roz.dil === h; stav.roz.dil = stejny ? '' : h; if (!stejny) rozeber(Math.max(stav.roz.cil, DILY.findIndex((d) => d.id === h) + 1)); prekresli(); });
$('rea-z').addEventListener('input', (e) => { Object.assign(stav.rea, { z: +e.target.value / 100, pada: false, zasah: false, cil: 0 }); prekresli(); });
$('rea-hav').addEventListener('click', () => { Object.assign(stav.rea, { pada: true, zasah: false, cil: 0 }); prekresli(); });

// ---------- přepsání textů podle stavu ----------
const dil = (id, x) => { const e = $(id); e.value = x; e.style.setProperty('--dil', (e.value - e.min) / (e.max - e.min)); };
const vybrano = (id, h) => { for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.h === h); };
const POPIS = {
  vse: ['Tři okruhy, tři různé vody', 'Voda z jednoho okruhu se <b>nikdy nesmíchá</b> s vodou z druhého. Teplo mezi nimi přechází jen přes stěny trubek.'],
  primarni: ['Primární okruh', 'Voda se v reaktoru ohřeje až na <b>320 °C</b>. Je pod tlakem asi 155krát větším, než má vzduch kolem nás, a proto se nevaří. V parogenerátoru teplo předá.'],
  sekundarni: ['Sekundární okruh', 'V parogenerátoru se voda mění na <b>páru</b>. Pára roztočí turbínu a ta generátor. V kondenzátoru se zase změní na vodu.'],
  chladici: ['Chladicí okruh', 'Studená voda ochladí páru v kondenzátoru a sama se přitom ohřeje. Ve <b>věži</b> ji ochladí vzduch a trocha se odpaří.'],
};
const DIL = {
  '': ['Složený reaktor', 'V elektrárně ho shora rozebírají, když <b>vyměňují palivo</b>. Štěpení je při tom zastavené.'],
  viko: ['Víko a pohony tyčí', 'Víko drží po obvodu silné ocelové šrouby. Nad ním jsou <b>pohony</b>, které zvedají a spouštějí regulační tyče.'],
  trubky: ['Blok ochranných trubek', 'Sedí na palivu a drží ho na místě. Jeho trubkami procházejí <b>regulační tyče</b>.'],
  tyce: ['Regulační tyče', '<b>Pohlcují neutrony.</b> Zasouvají se přímo do palivových článků a jdou ven i s nimi. V Temelíně je 61 svazků tyčí.'],
  palivo: ['Palivové články', 'V Temelíně jich je 163. Tady se <b>štěpí uran</b> a vzniká teplo. Říká se tomu <b>aktivní zóna</b>.'],
  sachta: ['Šachta', 'Ocelový válec, ve kterém palivo stojí. Voda přitéká <b>děrovaným dnem</b> a stoupá mezi články.'],
  nadoba: ['Tlaková nádoba', 'V Temelíně je vysoká asi <b>11 metrů</b> a stěny má silné skoro <b>20 centimetrů</b>. Musí vydržet obrovský tlak horké vody.'],
};
function textyRozkladu() {
  const { t, cil, dil: d } = stav.roz, [n, x] = d ? DIL[d] : cil === KROKU ? ['Reaktor na díly', 'Klepni na díl a zjistíš, k čemu je.'] : cil > 0 ? ['Vyndávají se shora', 'Každý další díl jde ven, až když ten nad ním nepřekáží.'] : DIL[''];
  dil('roz-t', Math.round((t / KROKU) * 100)); napis('roz-tv', `${Math.round((t / KROKU) * 100)}${NB}%`); napis('roz-vse', cil > 0 ? 'Složit' : 'Rozebrat'); vybrano('roz-vyber', d); napis('roz-nadpis', pevne(n)); napis('roz-text', pevne(x));
}
function textyReaktoru() {
  const { z, vykon, pada, zasah } = stav.rea; dil('rea-z', Math.round(z * 100)); napis('rea-zv', `${Math.round(z * 100)}${NB}%`); napis('rea-vykon', vykon < 1 ? `méně než 1${NB}%` : `${cislo(vykon, 0)}${NB}%`);
  { const s = document.querySelector('[data-kotva="vytok"]'), h = vykon >= HORKA; s.textContent = h ? 'horká voda' : 'voda'; s.classList.toggle('teplo', h); s.classList.toggle('voda', !h); }
  napis('rea-text', pada ? (zasah ? 'Ochrana sama shodila tyče!' : 'Tyče padají mezi palivo.') : z >= 0.99 && vykon < 1 ? 'Řetězová reakce je zastavená.' : { stejne: 'Výkon se nemění.', klesa: vykon <= NEJMENE ? 'Řetězová reakce vyhasla.' : 'Výkon klesá.', roste: 'Výkon roste.' }[smerVykonu(z)]);
}
function prekresli() {
  if (cast === 'okruhy') { vybrano('okr-vyber', stav.okruh); const [n, t] = POPIS[stav.okruh]; napis('okr-nadpis', n); napis('okr-text', pevne(t)); $('okr-bezi').textContent = stav.bezi ? 'Zastavit proudění' : 'Spustit proudění'; }
  if (cast === 'reaktor') textyReaktoru();
  if (cast === 'rozklad') textyRozkladu();
  if (cast === 'vypnuti') napis('obr-vypnuti', poVypnuti(Math.min(3, odkryto)));
  if (cast === 'bariery') napis('obr-bariery', bariery2d(Math.min(4, odkryto)));
  if (cast === 'cesko') napis('obr-cesko', cesko(Math.min(2, odkryto)));
  if (cast === 'emise') napis('obr-emise', emise(odkryto));
  if (cast === 'otazka') $('otazka').classList.toggle('znam', odkryto > 0);
  $('legenda').textContent = pevne({ okruhy: 'Velikosti a vzdálenosti nejsou ve správném poměru, barvy jsou jen pro rozlišení.', rozklad: 'Nádoba i rozmístění tyčí jsou zjednodušené, svazek je jedna tyč. Palivo se vyndává po článcích a pod vodou.', reaktor: model ? 'Přední polovina paliva je odříznutá, nádoba je zkrácená.' : 'Velikosti nejsou ve správném poměru.' }[cast] || '');
  kresli();
}

// ---------- části hodiny, které se nemění ----------
for (const [p, o] of [['d', DRUHY], ['e', ENERGIE], ['j', POJMY], ['b', BLIZKO]]) for (const [k, k2] of Object.entries(o)) $(`${p}-${k}`).innerHTML = k2;
$('obr-krajina').innerHTML = krajina(); $('obr-podil').innerHTML = podil(); $('obr-zapis').innerHTML = elektrarna2d({ popisy: false });
for (const e of document.querySelectorAll('.podil-cr')) e.textContent = `${PODIL}${NB}%`;

function velikost() { if (model && S_MODELEM.includes(cast)) model.velikost(scena.clientWidth, scena.clientHeight); kresli(); }
function podleKroku(id, n) {
  if (id === 'okruhy') stav.okruh = ['vse', 'primarni', 'sekundarni', 'chladici', 'vse'][n];
  if (id === 'rozklad') { stav.roz.dil = ['', ...DILY.map((d) => d.id), 'nadoba', ''][n]; rozeber(Math.min(n, KROKU)); }
  if (id === 'reaktor') stav.rea = [{ z: ROVNOVAHA, vykon: 50 }, { z: 0.7, vykon: klid.matches ? 20 : 50, cil: 20 }, { z: 0.35, vykon: klid.matches ? 100 : 40, cil: 100 }, { z: 0.5, vykon: 100, pada: true }, { z: 1, vykon: NEJMENE }][n];
}
const rizeni = spustHodinu({
  kroky,
  pri(id) {
    cast = id; odkryto = krokuVidet(id); podleKroku(id, odkryto);
    if (S_MODELEM.includes(id)) { $(`misto-${id}`).append($('obr-model')); model?.pohled(POHLED[id]); velikost(); }
    prekresli();
  },
  zmena(id) { const n = krokuVidet(id); if (n !== odkryto) { odkryto = n; podleKroku(id, n); } prekresli(); },
});
for (const k of Object.values(kroky)) k.zmena = rizeni.obnov;
document.fonts.ready.then(() => { model?.prekresli(); kresli(); });
new ResizeObserver(velikost).observe(scena);
window.__hodina = { stav, model, zapojeni };
