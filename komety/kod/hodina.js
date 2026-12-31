import { hodinaPlanety, $, NB, klid, napis, dil, jizda, vybrano, pevne } from '../../spolecne/kod/planeta-hodina.js';
import { cislo, VRSTVY, HALLEY, vRoce, rychlost, poloha } from './vypocet.js';
import { vytvorModel } from './model.js';
import { otazka, NEJVIC, tma, probuzeni, casti, dva, halley, LIDE, odkud, zaber, skok, naraz, jadra, srazka, voda, prach, NEVIME } from './schema.js';
import { OTAZKY } from './list.js';

const TED = 2027, stav = { krat: 1, r: 5.5, ktery: 'oba', cas: 0, tece: !klid.matches, den: -120, ohony: 'oba', rok: 1986.11, dalka: 0, skok: 0.1, sl9: 0 };
const jizdy = { krat: jizda(stav, 'krat', 7), r: jizda(stav, 'r', 1), den: jizda(stav, 'den', 32), rok: jizda(stav, 'rok', 11), dalka: jizda(stav, 'dalka', 0.24), skok: jizda(stav, 'skok', 1.1), sl9: jizda(stav, 'sl9', 0.13) };
const GLOB = {
  '': ['Kometa 67P', 'Vypadá jako kachnička do vany. Nejspíš se pomalu srazily dva menší kusy a zůstaly spolu.'],
  hlava: ['Menší kus', 'Nejdelší rozměr má 2,6 km. Říká se mu hlava kachničky.'],
  krk: ['Krk', 'Odtud v roce 2014 tryskalo nejvíc plynu a prachu, i když byla kometa od Slunce ještě daleko.'],
  telo: ['Větší kus', 'Nejdelší rozměr má 4,1 km. Pěšky bys ho přešel za hodinu, jenže bys při každém kroku odletěl.'],
  philae: ['První přistání', 'Tady 12. listopadu 2014 poprvé v historii něco dosedlo na kometu. Modul Philae se ale hned odrazil zase nahoru.'],
};
const VRS = {
  '': ['Rozlož si jádro', 'Klepni na vrstvu a dozvíš se, co o ní víme. Šrafované je to, co si vědci spočítali a nikdo neviděl.', ''],
  prach: ['Tmavý prach', 'Tam, kde přistál modul Philae, ho byla jen tenká vrstva. Odhady jsou od pár centimetrů po čtvrt metru.', '<b>Jak to víme:</b> modul měl v nohách čidla a poslouchal, jak se půdou šíří otřesy.'],
  led: ['Tvrdý led', 'Led smíchaný s prachem. Je to voda, ale také zmrzlý oxid uhličitý a další plyny.', '<b>Jak to víme:</b> modul narazil pod prachem na něco tvrdého a sonda změřila, které plyny z jádra unikají.'],
  nitro: ['Nadýchaný vnitřek', 'Víc než dvě třetiny jádra jsou dutiny a skulinky. Kdybys ho položil na vodu, plavalo by.', '<b>Jak to víme:</b> sonda změřila velikost a hmotnost. Vyšla hustota asi půl gramu na centimetr krychlový.'],
};
const LEGENDA = {
  glob: 'Tvar podle rozměrů ze sondy Rosetta, povrch je kreslený. Místa jsou přibližná.', vrstvy: 'Tloušťky jsou jen naznačené, barvy pro rozlišení.',
  ohon: 'Halleyova kometa v roce 1986: modrý plyn, žlutý prach. Dráhy a prach jsou spočítané, délka plynného ohonu je jen naznačená.', draha: 'Dráhy jsou ve správném poměru, Slunce, planety a kometa jsou zvětšené.',
};

const tl = (id, co, a) => { $(id).textContent = jizdy[co].jede() ? 'Zastavit' : a; }, znovu = (co, konec, a) => (stav[co] >= konec * 0.999 ? 'Pustit znovu' : a);
const nasobek = (r) => `${cislo(r, 1)}krát Země`;
const kresbaTma = () => { const k = Math.round(stav.krat); dil('tma-k', k); napis('tma-kv', k === 1 ? 'žádné' : `${k}krát`); napis('obr-tma', tma(k)); tl('tma-start', 'krat', k >= NEJVIC ? 'Vrátit zpátky' : 'Zesvětlit fotku'); };
const kresbaProbuzeni = () => { dil('pro-r', -stav.r); napis('pro-rv', nasobek(stav.r)); napis('obr-probuzeni', probuzeni(stav.r, (6 - stav.r) * 1.6)); tl('pro-start', 'r', stav.r <= 0.61 ? 'Vrátit do dálky' : 'Letět ke Slunci'); };
const kresbaDva = () => { vybrano('dva-vyber', stav.ktery); napis('obr-dva', dva(stav.ktery, stav.cas)); };
const kdy = (d) => { const n = Math.round(d), a = Math.abs(n), s = a === 1 ? 'den' : a > 1 && a < 5 ? 'dny' : 'dní'; return n ? `${a}${NB}${s} ${n < 0 ? 'před' : 'po'}` : 'průlet'; };
const panelOhon = () => { dil('oho-d', stav.den); napis('oho-dv', kdy(stav.den)); napis('oho-r', nasobek(poloha(stav.den).r)); vybrano('oho-vyber', stav.ohony); tl('oho-start', 'den', znovu('den', 120, 'Pustit čas')); };
const panelDraha = () => { const k = vRoce(stav.rok), v = rychlost(k.r); dil('dra-r', stav.rok); napis('dra-rv', Math.floor(stav.rok + 1e-6)); napis('dra-d', nasobek(k.r)); napis('dra-v', `${cislo(v, v < 10 ? 1 : 0)}${NB}km/s`); tl('dra-start', 'rok', znovu('rok', 2061.57, 'Pustit čas')); };
const kresbaOdkud = () => { const A = zaber(stav.dalka), z = +A.toPrecision(2); dil('odk-z', stav.dalka); napis('odk-zv', `${cislo(z)}krát Země`); napis('obr-odkud', odkud(stav.dalka)); tl('odk-start', 'dalka', stav.dalka > 0.99 ? 'Zpátky ke Slunci' : 'Couvat od Slunce'); };
const kresbaSkok = () => { const v = Math.round(stav.skok * 10) / 10; dil('sko-v', v); napis('sko-vv', `${cislo(v, 1)}${NB}m/s`); napis('obr-philae', skok(v)); };
const kresbaSrazka = () => { dil('sra-t', stav.sl9); napis('sra-tv', stav.sl9 < 0.17 ? 'celá' : stav.sl9 < 0.97 ? 'roztrhaná' : 'dopad'); napis('obr-srazka', srazka(stav.sl9)); tl('sra-start', 'sl9', znovu('sl9', 1, 'Pustit čas')); };
const obrazovka = (co, vychozi, cile, kresba, dal = {}) => ({ krok(n) { if (!n) { stav[co] = vychozi; jizdy[co].stuj(); } else if (cile[n - 1] !== undefined) jizdy[co].na(cile[n - 1]); dal.priKroku?.(n); }, prekresli: () => kresba(), snimek(dt) { const d = jizdy[co].snimek(dt); kresba(); return d; }, ...dal });
const poKrocich = (id, f) => ({ prekresli() { napis(`obr-${id}`, f(H.odkryto())); } });

const H = hodinaPlanety({
  nazev: 'celou kometu', vytvorModel, stav, VRSTVY, MISTA: ['hlava', 'telo', 'krk', 'philae'], GLOB, VRS, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries([['l', LIDE], ['n', NEVIME]].flatMap(([z, o]) => Object.entries(o).map(([k, v]) => [`${z}-${k}`, v]))), 'obr-jadra': jadra(), 'obr-zapis': '<img src="data/foto-67p.webp" alt="Jádro komety 67P, z krku tryská plyn a prach">' },
  obrazovky: {
    srovnani: {},
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-otazka', otazka(n > 0)); } },
    tma: obrazovka('krat', 1, [undefined, 6, NEJVIC], () => kresbaTma()),
    probuzeni: obrazovka('r', 5.5, [undefined, 2.8, 0.8], () => kresbaProbuzeni()),
    casti: poKrocich('casti', casti),
    dva: { toci: null, krok(n) { stav.ktery = ['oba', 'plyn', 'prach', 'oba'][Math.min(n, 3)]; if (!n) stav.cas = 1; }, prekresli() { kresbaDva(); $('dva-start').textContent = stav.tece ? 'Zastavit' : 'Pustit čas'; }, snimek(dt) { if (!stav.tece) return false; stav.cas += dt; kresbaDva(); return true; } },
    ohon: obrazovka('den', -120, [-45, 25, 120], () => panelOhon(), { model: true, priKroku(n) { stav.ohony = 'oba'; }, viditelny: ({ dataset: { kotva: k } }) => (k === 'o-slunce' ? stav.den < -38 || stav.den > -4 : k === 'o-zeme' ? stav.den < 40 : k !== 'o-zeme2' || stav.den >= 40) }),
    draha: obrazovka('rok', 1986.11, [2023.94, TED, HALLEY.pristi], () => panelDraha(), { model: true, viditelny: (p) => p.dataset.kotva !== 'h-slunce' || vRoce(stav.rok).r > 10 }),
    halley: poKrocich('halley', halley),
    odkud: obrazovka('dalka', 0, [undefined, 1], () => kresbaOdkud()),
    philae: obrazovka('skok', 0.1, [0.4, undefined, 3], () => kresbaSkok()),
    naraz: poKrocich('naraz', naraz), srazka: obrazovka('sl9', 0, [0.3, 0.9, 1], () => kresbaSrazka()), voda: poKrocich('voda', voda), prach: poKrocich('prach', prach),
  },
});
for (const [id, co, f = (x) => x] of [['tma-k', 'krat'], ['pro-r', 'r', (x) => -x], ['oho-d', 'den'], ['dra-r', 'rok'], ['odk-z', 'dalka'], ['sko-v', 'skok'], ['sra-t', 'sl9']]) H.posuvnik(id, (x) => { stav[co] = f(x); jizdy[co].stuj(); });
H.klik('dva-vyber', (k) => { stav.ktery = k; }); H.klik('oho-vyber', (k) => { stav.ohony = k; });
const klep = (id, fce) => $(id).addEventListener('click', () => { fce(); H.prekresli(); }), pust = (id, co, konec, od, hotovo = () => stav[co] >= konec * 0.999) => klep(id, () => { if (jizdy[co].jede()) jizdy[co].stuj(); else { if (hotovo()) stav[co] = od; jizdy[co].na(konec); } });
pust('tma-start', 'krat', NEJVIC, 1); pust('pro-start', 'r', 0.6, 5.5, () => stav.r <= 0.61); pust('oho-start', 'den', 120, -120); pust('dra-start', 'rok', HALLEY.pristi, 1986.11); pust('odk-start', 'dalka', 1, 0); pust('sra-start', 'sl9', 1, 0);
klep('dva-start', () => { if (klid.matches) stav.cas += 0.4; else stav.tece = !stav.tece; });
H.spust();
