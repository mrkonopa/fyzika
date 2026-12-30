import { hodinaPlanety, $, NB, klid, napis, dil, jizda } from '../../spolecne/kod/planeta-hodina.js';
import { cislo, VRSTVY, zalito, kdy, nahodinky, denVRoce, datumDne, hodiny, doba, denSvetla, vyskaSlunce, odSlunce, TADY, obvod, rychlost, vzduch, naHodinach, predLety, cas3 } from './vypocet.js';
import { vytvorModel } from './model.js';
import { nejbliz, obdobi, magnet, ovzdusi, otaceni, dejiny, ZIVOT, SNIMKY, NEVIME } from './schema.js';
import { OTAZKY } from './list.js';

const TED = nahodinky(Date.now()), ROK = TED.rok, LETO = denVRoce(ROK, 6, 21), ZIMA = denVRoce(ROK, 12, 21), DNES = Math.min(364, TED.den);
const stav = { pokles: 0, den: DNES, hodina: TED.hodina, cas: 0, tociDen: false, rok: DNES, vitr: 0, veje: !klid.matches, pole: true, vyska: 0, sirka: 50, uhel: 0, letim: !klid.matches, vek: 0 };
const jizdy = { pokles: jizda(stav, 'pokles', 2400), den: jizda(stav, 'den', 70), rok: jizda(stav, 'rok', 60), vyska: jizda(stav, 'vyska', 22), sirka: jizda(stav, 'sirka', 26), vek: jizda(stav, 'vek', 4) };
const POKLES = { everest: 0, melciny: 200, hrbet: 3500, prikop: 7000 };
const GLOB = {
  '': ['Modrá planeta', 'Voda pokrývá asi 71 % povrchu. Stáhni hladinu a uvidíš, co je pod ní.'],
  everest: ['Mount Everest', 'Nejvyšší hora nad mořem, 8 849 m. Kdyby stála v Mariánském příkopu, vrchol by byl přes 2 km pod vodou.'],
  melciny: ['Mělčiny', 'Hladina klesla o 200 m a z Anglie bys došel do Francie i do Dánska suchou nohou. Kolem pevnin je moře mělké.'],
  hrbet: ['Středooceánský hřbet', 'Nejdelší pohoří na Zemi, přes 65 000 km. Vzniká tady nové dno: desky se rozestupují a mezi nimi tuhne láva.'],
  prikop: ['Mariánský příkop', 'Nejhlubší místo na Zemi, asi 10,9 km. Když klesne hladina o 7 km, zůstane voda už jen v příkopech.'],
};
const VRS = {
  '': ['Rozlož si Zemi', 'Klepni na vrstvu a dozvíš se, co o ní víme.', ''],
  kura: ['Kůra', 'Pevná hornina. Pod oceány má jen asi 5 km, pod horami až 70 km. Na modelu má 35 km.', '<b>Jak to víme:</b> nejhlubší vrt má 12 km. Ani ten kůrou neprošel.'],
  plast: ['Plášť', 'Horká hornina, sahá do hloubky 2 900 km. Je pevná, ale během milionů let se pomalu přelévá a posouvá desky nad sebou.', '<b>Jak to víme:</b> ze zemětřesných vln a z hornin, které vynesly sopky.'],
  vnejsi: ['Vnější jádro', 'Tekuté železo a nikl. Proudí a vytváří magnetické pole Země.', '<b>Jak to víme:</b> jeden druh zemětřesných vln se kapalinou nešíří a tudy opravdu neprojde.'],
  vnitrni: ['Vnitřní jádro', 'Koule z železa a niklu. Má přes 5 000 °C, asi jako povrch Slunce. Pevná je jen díky obrovskému tlaku.', '<b>Jak to víme:</b> ze záznamů zemětřesení ho v roce 1936 objevila Dánka Inge Lehmannová.'],
};
const LEGENDA = { den: 'Poloha Země a Slunce je spočítaná. Sklon osy je skutečný, světla měst jsou zesílená.', glob: 'Skutečné výšky dna. Voda tu klesá všude stejně, doopravdy by v prohlubních zůstala.', vrstvy: 'Tloušťky jsou ve správném poměru, barvy jen pro rozlišení.', srovnani: (s) => (s.rychle ? 'Merkur se otočí za 59 dní, Venuše za 243 dní a pozpátku. Země a Mars splynou do pruhů.' : 'Velikosti jsou ve správném poměru. Merkur a Venuše se točí hrozně pomalu, zrychli čas.') };

const vRoce = (d) => ((d % 365) + 365) % 365; // den se při přejíždění dopředu počítá i přes Nový rok
const cas = () => kdy(ROK, Math.round(stav.den), stav.hodina), dniVRoce = (d) => kdy(ROK, Math.round(d), 12);
const dilGlob = () => { dil('glo-h', stav.pokles); napis('glo-hv', stav.pokles < 50 ? 'dnešní' : `−${cislo(Math.round(stav.pokles / 100) * 100)}${NB}m`); const z = zalito(stav.pokles); napis('glo-voda', z > 0 && z < 1 ? `méně než 1${NB}%` : `${cislo(z)}${NB}% povrchu`); };
// popisek Česka se drží na opačné straně než osa, ať je hodina a den jakýkoli
const stranou = (p) => { if (p.dataset.kotva === 'cesko') { const [x, y] = H.model.bod('cesko'), [a, b] = H.model.bod('pol'), r = Math.hypot(x - a, y - b) || 1; p.dataset.dx = (8 * (x - a)) / r; p.dataset.dy = (5 * (y - b)) / r; } return true; };
const panelDen = () => {
  stav.cas = cas(); dil('den-h', stav.hodina); napis('den-hv', hodiny(stav.hodina)); dil('den-d', vRoce(stav.den)); napis('den-dv', datumDne(ROK, Math.round(stav.den)));
  napis('den-je', vyskaSlunce(TADY.sirka, TADY.delka, stav.cas) > -0.833 ? 'den' : 'noc'); napis('den-trva', doba(denSvetla(TADY.sirka, dniVRoce(stav.den)).hodin)); $('den-toci').textContent = stav.tociDen ? 'Zastavit' : 'Otáčet';
};
const kresbaObdobi = () => { const c = dniVRoce(stav.rok); dil('obd-d', vRoce(stav.rok)); napis('obd-dv', datumDne(ROK, Math.round(stav.rok))); napis('obd-trva', doba(denSvetla(TADY.sirka, c).hodin)); napis('obd-daleko', `${cislo(odSlunce(c))}${NB}mil.${NB}km`); napis('obr-obdobi', obdobi(c)); $('obd-start').textContent = jizdy.rok.jede() ? 'Zastavit' : 'Pustit rok'; };
const kresbaPole = () => { napis('obr-pole', magnet(stav.vitr, stav.pole, H.odkryto())); $('pol-vyp').textContent = stav.pole ? 'Vypnout pole' : 'Zapnout pole'; $('pol-start').textContent = stav.veje ? 'Zastavit' : 'Pustit'; };
const kresbaOvzdusi = () => { const q = vzduch(stav.vyska), p = (q.tlak / 1013.25) * 100; dil('ovz-h', stav.vyska); napis('ovz-hv', `${Math.round(stav.vyska)}${NB}km`); napis('ovz-t', `${cislo(q.teplota)}${NB}°C`); napis('ovz-p', p < 0.1 ? 'skoro nic' : `${cislo(p, p < 2 ? 1 : 0)}${NB}%`); napis('obr-ovzdusi', ovzdusi(stav.vyska, H.odkryto())); };
const kresbaRychlost = () => { const s = Math.round(stav.sirka); dil('ryc-s', s); napis('ryc-sv', `${s}°`); napis('ryc-o', `${cislo(Math.round(obvod(s) / 100) * 100)}${NB}km`); napis('ryc-v', `${cislo(Math.round(rychlost(s) / 10) * 10)}${NB}km/h`); napis('obr-rychlost', otaceni(s, stav.uhel)); $('ryc-start').textContent = stav.letim ? 'Zastavit' : 'Otáčet'; };
const kresbaVek = () => { const p = predLety(stav.vek); dil('vek-h', stav.vek); napis('vek-hv', cas3(stav.vek)); napis('vek-pred', p < 0.05 ? 'dnes' : p < 1 ? `před ${cislo(p * 1000)}${NB}tisíci let` : p < 995 ? `před ${cislo(p)}${NB}miliony let` : `před ${cislo(p / 1000, 1)}${NB}miliardy let`); napis('obr-vek', dejiny(stav.vek)); };
const vpred = (co, cil) => { stav[co] = vRoce(stav[co]); if (stav[co] > cil) stav[co] -= 365; jizdy[co].na(cil); }; // čas běží jen dopředu
const obrazovka = (co, vychozi, cile, kresba, dal = {}) => ({ krok(n) { if (!n) { stav[co] = vychozi; jizdy[co].stuj(); } else if (cile[n - 1] !== undefined) jizdy[co].na(cile[n - 1]); }, prekresli: () => kresba(), snimek(dt) { const d = jizdy[co].snimek(dt); kresba(); return d; }, ...dal });
const bezi = (pust, co, rychle, kresba) => (dt) => { if (!stav[pust]) return false; stav[co] += dt * rychle; kresba(); return true; };

const H = hodinaPlanety({
  nazev: 'celou Zemi', vytvorModel, stav, VRSTVY, MISTA: ['everest', 'melciny', 'hrbet', 'prikop'], GLOB, VRS, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries(Object.entries(ZIVOT).map(([k, o]) => [`z-${k}`, o])), ...Object.fromEntries(Object.entries(SNIMKY).map(([k, o]) => [`s-${k}`, o])), ...Object.fromEntries(Object.entries(NEVIME).map(([k, o]) => [`n-${k}`, o])), 'obr-zapis': '<img src="data/nahled-glob.webp" alt="Země">' },
  naGlobu: {
    krok(n) { if (n) jizdy.pokles.na(Object.values(POKLES)[n - 1]); else { stav.pokles = 0; jizdy.pokles.stuj(); } }, misto: (h) => jizdy.pokles.na(POKLES[h]), prekresli: dilGlob, snimek(dt) { const d = jizdy.pokles.snimek(dt); dilGlob(); return d; },
  },
  obrazovky: {
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-nejbliz', nejbliz(n > 0)); } },
    den: { model: true, krok(n) { if (!n) { stav.den = DNES; stav.hodina = TED.hodina; stav.tociDen = false; jizdy.den.stuj(); } else { stav.tociDen = !klid.matches; if (n > 1) vpred('den', n === 2 ? LETO : ZIMA); } }, prekresli: panelDen, viditelny: stranou, snimek(dt) { let d = jizdy.den.snimek(dt); if (stav.tociDen) { stav.hodina = (stav.hodina + dt * 2.2) % 24; d = true; } panelDen(); return d; } },
    obdobi: obrazovka('rok', DNES, [], () => kresbaObdobi(), { krok(n) { if (!n) { stav.rok = DNES; jizdy.rok.stuj(); } else vpred('rok', n === 1 ? LETO : ZIMA); } }),
    pole: { krok(n) { stav.pole = n !== 4; }, prekresli: () => kresbaPole(), snimek: bezi('veje', 'vitr', 1, () => kresbaPole()) },
    ovzdusi: obrazovka('vyska', 0, [11, 25, 75, 100], () => kresbaOvzdusi()),
    rychlost: { krok(n) { if (!n) { stav.sirka = 50; jizdy.sirka.stuj(); } else jizdy.sirka.na(n === 2 ? 90 : 50); }, prekresli: () => kresbaRychlost(), snimek(dt) { let d = jizdy.sirka.snimek(dt); if (stav.letim) { stav.uhel = (stav.uhel + (dt * 2 * Math.PI) / 12) % (2 * Math.PI); d = true; } kresbaRychlost(); return d; } },
    vek: obrazovka('vek', 0, [naHodinach(3500), naHodinach(2400), naHodinach(66), 24], () => kresbaVek()),
  },
});
for (const [id, co] of [['glo-h', 'pokles'], ['den-d', 'den'], ['obd-d', 'rok'], ['ovz-h', 'vyska'], ['ryc-s', 'sirka'], ['vek-h', 'vek']]) H.posuvnik(id, (x) => { stav[co] = x; jizdy[co].stuj(); });
H.posuvnik('den-h', (x) => { stav.hodina = x; stav.tociDen = false; });
const klep = (id, fce) => $(id).addEventListener('click', () => { fce(); H.prekresli(); });
klep('den-ted', () => { const t = nahodinky(Date.now()); jizdy.den.stuj(); stav.den = Math.min(364, t.den); stav.hodina = t.hodina; stav.tociDen = false; });
klep('den-toci', () => { stav.tociDen = !stav.tociDen; });
klep('obd-start', () => { if (jizdy.rok.jede()) jizdy.rok.stuj(); else { stav.rok = vRoce(stav.rok); jizdy.rok.na(stav.rok + 365); } });
klep('pol-vyp', () => { stav.pole = !stav.pole; }); klep('pol-start', () => { stav.veje = !stav.veje; }); klep('ryc-start', () => { stav.letim = !stav.letim; });
H.spust();
