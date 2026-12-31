import { hodinaPlanety, $, NB, klid, napis, dil, jizda, vybrano, pevne } from '../../spolecne/kod/planeta-hodina.js';
import { cislo, datum, DEN, VRSTVY, OTOCKA, zemiVeSkvrne, SONDA, teplotaV, tlakV, IO, GALILEI, naObloze, kdy, nejblizsi, minutSvetla } from './vypocet.js';
import { vytvorModel } from './model.js';
import { velikost, vetry, skvrna, sestup, dalekohled, slapy, europa, obloha, SONDY, NEVIME } from './schema.js';
import { OTAZKY } from './list.js';

const DNES = Math.floor(Date.now() / DEN) * DEN + 18 * 3600000, KDY = nejblizsi(DNES), HOD = 3600000;
const stav = { dnyVitr: 0, rok: 1890, hodin: 0, hloubka: 0, uhel: 0, uhelIo: 0.6, tok: 0, tocPole: !klid.matches, cas: 0, letos: false, mesic: null, obeh: 0, led: 20, dny: 0 };
const jizdy = { dnyVitr: jizda(stav, 'dnyVitr', 1.6), rok: jizda(stav, 'rok', 26), hodin: jizda(stav, 'hodin', 3), hloubka: jizda(stav, 'hloubka', 26), cas: jizda(stav, 'cas', 16), obeh: jizda(stav, 'obeh', 16), dny: jizda(stav, 'dny', 60) };
const GLOB = {
  '': ['Jupiter', 'Tohle není povrch, ale mraky. Jupiter je z plynu a kapaliny, pevnou zem nemá.'],
  skvrna: ['Velká rudá skvrna', 'Obří bouře, která trvá nejméně 150 let. Je širší než celá Země.'],
  zona: ['Světlý pruh', 'Studený plyn tu stoupá a ve výšce z něj mrzne čpavek. Bílé mraky jsou z jeho krystalků.'],
  pas: ['Tmavý pruh', 'Plyn tu klesá, mraky jsou níž. Co přesně je barví dohněda, se neví.'],
  pol: ['Severní pól', 'Pruhy tu mizí a mraky se točí ve vírech. Kolem pólu svítí polární záře.'],
};
const VRS = {
  '': ['Rozlož si Jupiter', 'Klepni na vrstvu a dozvíš se, co o ní víme. Hranice nejsou ostré, vrstvy do sebe pomalu přecházejí.', ''],
  plyn: ['Mraky a\u00a0plyn', 'Vodík a trochu helia. Mraky jsou jen tenká slupka nahoře.', '<b>Jak to víme:</b> v roce 1995 tudy klesala sonda a měřila tlak, teplotu a složení.'],
  kapalny: ['Kapalný vodík', 'Čím hlouběji, tím větší tlak. Plyn houstne, až se chová jako kapalina. Hladina ale nikde není.', '<b>Jak to víme:</b> z výpočtů a z pokusů se stlačeným vodíkem.'],
  kovovy: ['Kovový vodík', 'Obrovský tlak změní vodík v tekutý kov. Vede proud a vzniká v něm magnetické pole.', '<b>Jak to víme:</b> magnetické pole měří sonda Juno. Sahá asi do čtyř pětin poloměru.'],
  jadro: ['Rozředěné jádro', 'Prvky těžší než vodík a helium, rozpuštěné ve vodíku. Asi ze třetiny až poloviny poloměru.', '<b>Není to jisté:</b> vyšlo to z toho, jak Jupiter přitahuje sondu Juno.'],
};
const MESICE = {
  '': ['Čtyři velké měsíce', 'Klepni na měsíc a přiblíží se. Všechny čtyři bys ze Země viděl v triedru.'],
  io: ['Io', 'Přes 400 činných sopek, nejvíc v celé Sluneční soustavě. Barvy dělá síra.'],
  europa: ['Europa', 'Hladký led s prasklinami. Pod ním je slaný oceán.'],
  ganymed: ['Ganymed', 'Největší měsíc Sluneční soustavy, větší než planeta Merkur. Jako jediný měsíc má vlastní magnetické pole.'],
  callisto: ['Callisto', 'Samý kráter. Povrch je tak starý, že se na něm nic nepřekrylo.'],
};
const LEGENDA = { glob: 'Mapa ze snímků sondy Cassini z prosince 2000.', den: 'Obě planety jsou tu stejně velké, aby šlo otáčení porovnat.', vrstvy: 'Tloušťky jsou ve správném poměru, barvy jen pro rozlišení.', pole: 'Čáry pole jsou zjednodušené, Io a záře jsou zvětšené.', mesice: 'Velikosti jsou ve správném poměru. Šrafovaná místa ještě nikdo nevyfotil.', srovnani: 'Velikosti jsou ve správném poměru, vzdálenost ne.' };

const casGal = () => (stav.letos ? DNES : GALILEI) + stav.cas * HOD, tl = (id, co, a, b = 'Zastavit') => { $(id).textContent = jizdy[co].jede() ? b : a; };
const kresbaVitr = () => { dil('vit-d', stav.dnyVitr); napis('vit-dv', `${cislo(stav.dnyVitr, 1)}${NB}dne`); napis('obr-vitr', vetry(stav.dnyVitr, H.odkryto() > 2)); tl('vit-start', 'dnyVitr', 'Pustit vítr'); };
const kresbaSkvrna = () => { const r = Math.round(stav.rok); dil('skv-r', r); napis('skv-rv', r === 1890 ? 'konec 19. století' : `${r}`); napis('skv-n', `asi ${cislo(zemiVeSkvrne(r), 1)}${NB}Země`); napis('obr-skvrna', skvrna(r)); };
const panelDen = () => { dil('den-h', stav.hodin); napis('den-hv', `${cislo(stav.hodin, 1)}${NB}h`); napis('den-j', `${cislo(stav.hodin / OTOCKA.jupiter, 1)}krát`); napis('den-z', `${cislo(stav.hodin / OTOCKA.zeme, 1)}krát`); tl('den-start', 'hodin', 'Pustit den'); };
const kresbaSonda = () => { const h = stav.hloubka, t = tlakV(h); dil('son-h', h); napis('son-hv', `${Math.round(h)}${NB}km`); napis('son-t', `${cislo(teplotaV(h))}${NB}°C`); napis('son-p', `${cislo(t, t < 9.5 ? 1 : 0)}krát`); napis('obr-sonda', sestup(h)); };
const kresbaGal = () => { const c = casGal(), d = new Date(c); dil('gal-h', stav.cas); napis('gal-hv', `${datum(c)}, ${d.getUTCHours()}${NB}h`); napis('obr-gal', dalekohled(c)); tl('gal-start', 'cas', 'Pustit'); vybrano('gal-kdy', stav.letos ? 'dnes' : 'tehdy'); };
const kresbaIo = () => { dil('io-o', stav.obeh); napis('io-ov', `${cislo((stav.obeh / 100) * IO.hodin, 1)}${NB}h`); napis('obr-io', slapy(stav.obeh / 100, H.odkryto() > 2)); tl('io-start', 'obeh', 'Pustit oběh'); };
const kresbaEuropa = () => { dil('eur-l', stav.led); napis('eur-lv', `${stav.led}${NB}km`); napis('obr-europa', europa(stav.led, H.odkryto() > 1)); };
const kresbaObloha = () => { const c = DNES + Math.round(stav.dny) * DEN, q = naObloze(c); dil('obl-d', stav.dny); napis('obl-dv', Math.round(stav.dny) ? datum(c) : 'dnes'); napis('obl-n', kdy(q.odSlunce)); napis('obl-v', `${Math.round(q.vzdalenost)}${NB}mil.${NB}km`); napis('obl-s', `${Math.round(minutSvetla(q.vzdalenost))}${NB}min`); napis('obr-obloha', obloha(c)); };
// posuvník, který po kroku dojede na určené místo
const obrazovka = (co, vychozi, cile, kresba, dal = {}) => ({ krok(n) { if (!n) { stav[co] = vychozi; jizdy[co].stuj(); } else if (cile[n - 1] !== undefined) jizdy[co].na(cile[n - 1]); }, prekresli: () => kresba(), snimek(dt) { const d = jizdy[co].snimek(dt); kresba(); return d; }, ...dal });

const H = hodinaPlanety({
  nazev: 'celý Jupiter', vytvorModel, stav, VRSTVY, MISTA: ['skvrna', 'zona', 'pas', 'pol'], GLOB, VRS, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries([['s', SONDY], ['n', NEVIME]].flatMap(([z, o]) => Object.entries(o).map(([k, v]) => [`${z}-${k}`, v]))), 'obr-zapis': '<img src="data/nahled-glob.webp" alt="Jupiter">' },
  obrazovky: {
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-velikost', velikost(n > 0)); } },
    vitr: obrazovka('dnyVitr', 0, [7, 7], () => kresbaVitr()),
    skvrna: obrazovka('rok', 1890, [1979, 2017], () => kresbaSkvrna()),
    den: obrazovka('hodin', 0, [OTOCKA.jupiter, 24], () => panelDen(), { model: true }),
    sonda: obrazovka('hloubka', 0, [25, 60, SONDA.hloubka], () => kresbaSonda()),
    pole: { model: true, krok(n) { if (!n) stav.uhel = 0; }, prekresli() { $('pol-toci').textContent = stav.tocPole ? 'Zastavit' : 'Pustit'; }, snimek(dt) { if (!stav.tocPole || !H.model) return false; stav.uhel += dt * 0.5; stav.uhelIo += dt * 0.117; stav.tok = (stav.tok + dt * 0.12) % 1; return true; } },
    galilei: obrazovka('cas', 0, [24, 72, 144], () => kresbaGal(), { krok(n) { if (!n) { stav.cas = 0; stav.letos = false; jizdy.cas.stuj(); } else { stav.letos = false; jizdy.cas.na([24, 72, 144][n - 1]); } } }),
    mesice: { model: true, krok(n) { zvol([null, 'io', 'europa', 'ganymed', 'callisto'][n]); }, prekresli() { const [n, t] = MESICE[stav.mesic || '']; napis('mes-nadpis', n); napis('mes-text', pevne(t)); vybrano('mes-vyber', stav.mesic); }, viditelny: (p) => !stav.mesic || p.dataset.kotva === `m-${stav.mesic}` },
    io: obrazovka('obeh', 0, [50, 100], () => kresbaIo()),
    europa: { krok(n) { if (!n) stav.led = 20; }, prekresli: () => kresbaEuropa() },
    obloha: obrazovka('dny', 0, [undefined, KDY.blizko, KDY.pryc], () => kresbaObloha()),
  },
});
const zvol = (k) => { stav.mesic = k; H.model?.naMesic(k); };
for (const [id, co] of [['vit-d', 'dnyVitr'], ['skv-r', 'rok'], ['den-h', 'hodin'], ['son-h', 'hloubka'], ['gal-h', 'cas'], ['io-o', 'obeh'], ['obl-d', 'dny']]) H.posuvnik(id, (x) => { stav[co] = x; jizdy[co].stuj(); });
H.posuvnik('eur-l', (x) => { stav.led = x; });
H.klik('mes-vyber', (k) => zvol(stav.mesic === k ? null : k)); H.klik('gal-kdy', (k) => { stav.letos = k === 'dnes'; stav.cas = 0; jizdy.cas.stuj(); });
const klep = (id, fce) => $(id).addEventListener('click', () => { fce(); H.prekresli(); }), pust = (id, co, konec) => klep(id, () => { if (jizdy[co].jede()) jizdy[co].stuj(); else { if (stav[co] >= konec - 0.05) stav[co] = 0; jizdy[co].na(konec); } });
pust('vit-start', 'dnyVitr', 7); pust('den-start', 'hodin', 24); pust('gal-start', 'cas', 192); pust('io-start', 'obeh', 100);
klep('pol-toci', () => { stav.tocPole = !stav.tocPole; });
$('narovnat').addEventListener('click', () => { if (H.cast() === 'mesice') { zvol(null); H.prekresli(); } });
H.spust();
