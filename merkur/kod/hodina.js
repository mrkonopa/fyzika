import { hodinaPlanety, $, NB, napis, dil, jizda, pevne } from '../../spolecne/kod/planeta-hodina.js';
import { denRok, OTOCKA, obeh, hodinovy, denniDoba } from '../../spolecne/kod/den.js';
import { cislo, VRSTVY, VECNY_STIN, vyskaSlunce, merkurskych } from './vypocet.js';
import { vytvorModel } from './model.js';
import { teploty, MRAZ, smrsteni, led, roky, SONDY, NEVIME } from './schema.js';
import { OTAZKY } from './list.js';

const DNES = Date.now(), stav = { zvetseni: 1, den: 0, smrsk: 0, sirka: 45, vek: 14, rokDne: 0 };
const jizdy = { den: jizda(stav, 'den', 24), zvetseni: jizda(stav, 'zvetseni', 2), smrsk: jizda(stav, 'smrsk', 2), sirka: jizda(stav, 'sirka', 16), rokDne: jizda(stav, 'rokDne', 46) };
const GLOB = {
  '': ['Nejmenší planeta', 'Merkur je posetý krátery a vypadá podobně jako náš Měsíc. Zmapovaný ho máme celý, díky sondě MESSENGER.'],
  caloris: ['Pánev Caloris', 'Obří jizva po nárazu, široká asi 1 500 km. Česko by se do ní na délku vešlo třikrát za sebou.'],
  hokusai: ['Kráter Hokusai', 'Je široký asi 100 km a na Merkuru patří k mladým. Náraz z něj rozmetal světlý prach do paprsků dlouhých přes tisíc kilometrů.'],
  utes: ['Útes Carnegie', 'Zlom dlouhý asi 270 km. Vede přímo přes starý kráter a rozřízl ho na dvě půlky. Za chvíli si ho prohlédneme zblízka.'],
  pol: ['Severní pól', 'Na dno některých kráterů tu Slunce nikdy nesvítí. Drží se v nich vodní led, i když je Merkur Slunci nejblíž.'],
};
const VRS = {
  '': ['Rozlož si Merkur', 'Klepni na vrstvu a dozvíš se, co o ní víme. Šrafovaná vrstva ještě není jistá.', ''],
  kura: ['Kůra', 'Tvrdá slupka z hornin. V průměru je silná asi 26 až 35 km, na modelu jsme zvolili 35 km.', '<b>Jak to víme:</b> sonda MESSENGER měřila, jak silně ji které místo přitahuje.'],
  plast: ['Plášť', 'Horká, ale pevná hornina. I s kůrou má jen asi 400 km, na Zemi je to skoro 2 900 km.', '<b>Jak to víme:</b> z toho, jak Merkur přitahuje sondu a jak se při otáčení kývá.'],
  jadro: ['Obří jádro', 'Hlavně železo. Má poloměr asi 2 000 km a zabírá víc než polovinu objemu celé planety. Zvenku je roztavené.', '<b>Jak to víme:</b> Merkur se při otáčení kývá víc, než by se kýval celý pevný.'],
  vnitrni: ['Pevný střed', 'Uprostřed je nejspíš pevná železná koule. Podle studie z roku 2019 je široká asi 2 000 km.', '<b>Velikost není jistá,</b> odhady se dost liší. Na Merkuru ještě nikdo neměřil otřesy.'],
};
const LEGENDA = { glob: 'Mapa je ze skutečných snímků, barvy a nerovnosti jsou zvýrazněné.', vrstvy: 'Tloušťky jsou ve správném poměru, barvy jen pro rozlišení.', utes: 'Skutečné výšky i snímek z měření sondy MESSENGER.', srovnani: (s) => (s.rychle ? 'Merkur se otočí za 59 dní, Měsíc za 27 dní. Země je teď tak rychlá, že splyne do pruhů.' : 'Velikosti jsou ve správném poměru. Merkur i Měsíc se točí hrozně pomalu, zrychli čas.') };

const dilUtes = () => { dil('ute-z', stav.zvetseni); napis('ute-zv', stav.zvetseni === 1 ? 'skutečná' : `${cislo(stav.zvetseni, stav.zvetseni % 1 ? 1 : 0)}krát`); };
const kresbaDen = () => { const t = stav.den; dil('den-d', t); napis('den-dv', `${Math.round(t)}.${NB}den`); napis('den-otocka', `${cislo(t / OTOCKA.merkur, 1)}krát`); napis('den-rok', `${cislo(t / obeh('merkur'), 1)}krát`); napis('den-doba', denniDoba(hodinovy('merkur', t))); napis('obr-den', denRok('merkur', t, { nazev: 'Merkur', barva: '#a89a8c' })); $('den-start').textContent = jizdy.den.jede() ? 'Zastavit' : 'Pustit čas'; };
const kresbaSmrsk = () => { dil('smr-x', stav.smrsk); napis('smr-xv', `o ${cislo(stav.smrsk, 1)}${NB}km`.replace(',0', '')); napis('obr-smrsteni', smrsteni(stav.smrsk / 7)); };
const kresbaLed = () => { const f = Math.round(stav.sirka); dil('led-s', f); napis('led-sv', `${f}°`); napis('led-v', `${vyskaSlunce(f)}°`); napis('led-text', pevne(f >= VECNY_STIN ? '<b class="gama">Věčný stín!</b> Slunce nedosáhne na dno ani v poledne. Led tu vydrží.' : 'V poledne Slunce na dno svítí a rozpálí ho. <b>Led by tu nevydržel.</b>')); napis('obr-led', led(f)); };
const kresbaRoky = () => { dil('rok-v', stav.vek); napis('rok-vv', `${stav.vek}${NB}let`); napis('rok-text', pevne(`${stav.vek} · 365 dní : 88 dní ≐ <b>${cislo(merkurskych(stav.vek))}</b>`)); napis('rok-dny', `${Math.round(stav.rokDne)}`); napis('rok-obehy', `${cislo(stav.rokDne / 88, 1)}`); napis('obr-roky', roky(DNES, stav.rokDne)); $('rok-start').disabled = jizdy.rokDne.jede(); };

const H = hodinaPlanety({
  nazev: 'celý Merkur', vytvorModel, stav, VRSTVY, MISTA: ['caloris', 'hokusai', 'utes', 'pol'], GLOB, VRS, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries(Object.entries(MRAZ).map(([k, o]) => [`m-${k}`, o])), ...Object.fromEntries(Object.entries(SONDY).map(([k, o]) => [`s-${k}`, o])), ...Object.fromEntries(Object.entries(NEVIME).map(([k, o]) => [`n-${k}`, o])), 'obr-zapis': '<img src="data/nahled-glob.webp" alt="Merkur">' },
  obrazovky: {
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-teploty', teploty(n > 0)); } },
    den: {
      krok(n) { if (!n) { stav.den = 0; jizdy.den.stuj(); } else jizdy.den.na([0, OTOCKA.merkur, obeh('merkur'), 2 * obeh('merkur')][n]); },
      prekresli: () => kresbaDen(), snimek(dt) { const d = jizdy.den.snimek(dt); kresbaDen(); return d; },
    },
    utes: {
      model: true, krok(n) { if (!n) { stav.zvetseni = 1; jizdy.zvetseni.stuj(); } else jizdy.zvetseni.na(2.5); }, prekresli: () => dilUtes(), snimek(dt) { const d = jizdy.zvetseni.snimek(dt); dilUtes(); return d; },
    },
    smrsteni: { krok(n) { if (!n) { stav.smrsk = 0; jizdy.smrsk.stuj(); } else jizdy.smrsk.na(7); }, prekresli: () => kresbaSmrsk(), snimek(dt) { const d = jizdy.smrsk.snimek(dt); kresbaSmrsk(); return d; } },
    led: { krok(n) { if (!n) { stav.sirka = 45; jizdy.sirka.stuj(); } else jizdy.sirka.na(85); }, prekresli: () => kresbaLed(), snimek(dt) { const d = jizdy.sirka.snimek(dt); kresbaLed(); return d; } },
    roky: { krok(n) { if (!n) { stav.rokDne = 0; jizdy.rokDne.stuj(); } else if (n === 1) jizdy.rokDne.na(365); }, prekresli: () => kresbaRoky(), snimek(dt) { const d = jizdy.rokDne.snimek(dt); kresbaRoky(); return d; } },
  },
});
for (const [id, co] of [['den-d', 'den'], ['ute-z', 'zvetseni'], ['smr-x', 'smrsk'], ['led-s', 'sirka']]) H.posuvnik(id, (x) => { stav[co] = x; jizdy[co].stuj(); });
H.posuvnik('rok-v', (x) => { stav.vek = x; });
$('den-start').addEventListener('click', () => { if (jizdy.den.jede()) jizdy.den.stuj(); else { if (stav.den >= 2 * obeh('merkur') - 0.5) stav.den = 0; jizdy.den.na(2 * obeh('merkur')); } H.prekresli(); });
$('rok-start').addEventListener('click', () => { stav.rokDne = 0; jizdy.rokDne.na(365); H.prekresli(); });
H.spust();
