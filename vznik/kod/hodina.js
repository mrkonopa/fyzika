import { hodinaPlanety, $, NB, klid, napis, dil, jizda, vybrano } from '../../spolecne/kod/planeta-hodina.js';
import { cislo, VRSTVY, STARI, daleko, rychlost, OD, DO, MINUT, UDALOSTI, hodiny } from './vypocet.js';
import { vytvorModel } from './model.js';
import { otazka, graf, vybuch, mlha, objev, smes, prvky, tyc, ciferNik, slozeni, NEVIME } from './schema.js';
import { OTAZKY } from './list.js';

const stav = { t: STARI, domov: 0, d: 200, vek: OD, kmit: 0, tece: !klid.matches, kg: 60, m: 0 }, kdy = Object.fromEntries(UDALOSTI.map((q) => [q.id, q.m]));
const jizdy = { t: jizda(stav, 't', 3.4), domov: jizda(stav, 'domov', 0.8), d: jizda(stav, 'd', 260), vek: jizda(stav, 'vek', 60), m: jizda(stav, 'm', 7) };
const GLOB = {
  '': ['Tohle světlo je nejstarší', 'Letí k\u00a0nám z\u00a0doby, kdy bylo vesmíru 380 000 let. Dnes má jen −270 °C, takže svítí mikrovlnami a okem ho neuvidíš.'],
  teple: ['Teplejší místo', 'Červená je o\u00a0trochu teplejší. Typický rozdíl je jen asi 0,000 03 °C, proto se musí vybarvit.'],
  studene: ['Chladnější místo', 'Modrá je o\u00a0trochu chladnější. Rozdíly prozradily, že někde bylo hmoty víc a jinde míň. Z\u00a0hustších míst vyrostly galaxie.'],
  skvrna: ['Studená skvrna', 'Je větší a chladnější, než by podle výpočtů měla být. Proč, zatím nikdo neví.'],
};
const VRS = {
  '': ['Čím dál, tím starší', 'Světlo uletí 300 000 km za sekundu, ale vesmír je obrovský. Než k\u00a0tobě dorazí, chvíli to trvá.', ''],
  zareni: ['Nejstarší světlo', 'Letělo asi 13,8 miliardy let. Dál už nevidíme, předtím byla všude svítící mlha.', '<b>Jak to víme:</b> celou oblohu zmapovala evropská sonda Planck.'],
  prvni: ['První galaxie', 'Nejvzdálenější známá galaxie se jmenuje <span class="cele">MoM-z14</span>. Vidíme ji 280 milionů let po velkém třesku.', '<b>Jak to víme:</b> v\u00a0roce 2026 to oznámili z\u00a0dalekohledu Webb. Rekord může brzy padnout.'],
  galaxie: ['Galaxie v\u00a0Andromedě', 'Vidíme ji takovou, jaká byla před 2,5 milionu let. Na podzim ji najdeš i\u00a0bez dalekohledu.', '<b>Jak to víme:</b> vzdálenost se měří podle hvězd, u\u00a0kterých známe skutečnou jasnost.'],
  hvezdy: ['Nejbližší hvězda', 'Proxima Centauri je od nás 4,2 světelného roku. Její světlo je tedy přes čtyři roky staré.', '<b>Jak to víme:</b> během roku se hvězda na obloze nepatrně posune, protože Země obíhá.'],
  slunce: ['Slunce', 'I\u00a0Slunce vidíš opožděně, jak vypadalo před 8 minutami.', '<b>Jak to víme:</b> 150 milionů km vydělíš rychlostí světla.'],
};
const LEGENDA = {
  glob: 'Skutečná mapa ze sondy Planck, barvy jsou zesílené. Díváš se na ni zvenku, ve skutečnosti jsme uprostřed.',
  vrstvy: 'Uprostřed jsme my. Slupky ukazují jen pořadí, vzdálenosti nejsou ve správném poměru.',
  rozpinani: 'Vzdálenosti jsou ve světelných letech a sedí. Galaxie jsou proti nim hodně zvětšené, v mladém vesmíru vypadaly jinak.',
};

const tl = (id, co, a) => { $(id).textContent = jizdy[co].jede() ? 'Zastavit' : a; }, hotovo = (co, konec) => Math.abs(stav[co] - konec) < 1e-3, znovu = (co, konec, a) => (hotovo(co, konec) ? 'Pustit znovu' : a), miliard = (x) => `${cislo(x, 1)}${NB}mld.`;
const panelRozpinani = () => {
  const pred = STARI - stav.t, u = stav.domov > 0.5; dil('roz-t', stav.t); napis('roz-tv', pred < 0.05 ? 'dnes' : `před ${cislo(pred, 1)}${NB}mld. let`); vybrano('roz-vyber', u ? 'daleka' : 'my');
  napis('roz-a', miliard(daleko('blizka', stav.t, u ? 'daleka' : 'my'))); napis('roz-b', miliard(daleko('daleka', stav.t))); napis('roz-bk', u ? 'k\u00a0nám' : 'k\u00a0daleké'); tl('roz-start', 't', hotovo('t', STARI) ? 'Pustit pozpátku' : 'Pustit dopředu');
};
const kresbaGraf = () => { dil('gra-d', stav.d); napis('gra-dv', `${Math.round(stav.d)}${NB}mil. sv.${NB}let`); napis('gra-r', `${cislo(Math.round(rychlost(stav.d) / 100) * 100)}${NB}km/s`); napis('obr-graf', graf(stav.d)); };
const kresbaMlha = () => { dil('mlh-t', stav.vek); napis('mlh-tv', `${cislo(Math.round(stav.vek) * 1000)}${NB}let`); napis('obr-mlha', mlha(stav.vek, stav.kmit)); tl('mlh-start', 'vek', znovu('vek', DO, 'Pustit čas')); };
const kresbaTelo = () => { dil('tel-kg', stav.kg); napis('tel-kgv', `${stav.kg}${NB}kg`); napis('obr-telo', tyc(stav.kg, H.odkryto())); };
const kresbaHodina = () => { dil('hod-m', stav.m); napis('hod-mv', `${hodiny(stav.m)}${NB}min`); napis('obr-hodina', ciferNik(stav.m)); tl('hod-start', 'm', znovu('m', MINUT, 'Pustit hodinu')); };
const obrazovka = (co, vychozi, cile, kresba, dal = {}) => ({ krok(n) { if (!n) { stav[co] = vychozi; jizdy[co].stuj(); } else if (cile[n - 1] !== undefined) jizdy[co].na(cile[n - 1]); }, prekresli: () => kresba(), snimek(dt) { const d = jizdy[co].snimek(dt); kresba(); return d; }, ...dal });
const poKrocich = (id, f) => ({ prekresli() { napis(`obr-${id}`, f(H.odkryto())); } });

const H = hodinaPlanety({
  nazev: 'celou mapu', vytvorModel, stav, VRSTVY, MISTA: ['teple', 'studene', 'skvrna'], GLOB, VRS, LEGENDA, OTAZKY,
  OBRAZKY: { ...Object.fromEntries(Object.entries(NEVIME).map(([k, v]) => [`n-${k}`, v])), 'obr-zapis': '<img src="data/foto-andromeda.webp" alt="Galaxie v Andromedě na snímku z dalekohledu GALEX"><p class="pozn">Galaxie v\u00a0Andromedě v\u00a0ultrafialovém světle, barvy jsou přiřazené. Foto: NASA/JPL-Caltech</p>' },
  obrazovky: {
    srovnani: {},
    otazka: { prekresli() { const n = H.odkryto(); $('otazka').classList.toggle('znam', n > 0); napis('obr-otazka', otazka(n > 0)); } },
    rozpinani: {
      model: true,
      krok(n) { if (!n) { stav.t = STARI; stav.domov = 0; jizdy.t.stuj(); jizdy.domov.stuj(); } else if (n < 3) { jizdy.t.na([1, STARI][n - 1]); jizdy.domov.na(0); } else jizdy.domov.na(1); },
      prekresli: () => panelRozpinani(), snimek(dt) { const a = jizdy.t.snimek(dt), b = jizdy.domov.snimek(dt); panelRozpinani(); return a || b; },
      viditelny: () => stav.t > 2.5,
    },
    graf: obrazovka('d', 200, [undefined, 1000, undefined], () => kresbaGraf()),
    vybuch: poKrocich('vybuch', vybuch),
    mlha: obrazovka('vek', OD, [undefined, undefined, DO], () => kresbaMlha(), { snimek(dt) { const d = jizdy.vek.snimek(dt); if (stav.tece) stav.kmit += dt; kresbaMlha(); return d || stav.tece; } }),
    objev: poKrocich('objev', objev), smes: poKrocich('smes', smes), prvky: poKrocich('prvky', prvky),
    telo: { prekresli: () => kresbaTelo() },
    hodina: obrazovka('m', 0, [1, kdy.zeme, kdy.zivot, MINUT], () => kresbaHodina()),
    slozeni: poKrocich('slozeni', slozeni),
  },
});
for (const [id, co] of [['roz-t', 't'], ['gra-d', 'd'], ['mlh-t', 'vek'], ['hod-m', 'm']]) H.posuvnik(id, (x) => { stav[co] = x; jizdy[co].stuj(); });
H.posuvnik('tel-kg', (x) => { stav.kg = Math.round(x); }); H.klik('roz-vyber', (k) => { jizdy.domov.na(k === 'my' ? 0 : 1); });
const klep = (id, fce) => $(id).addEventListener('click', () => { fce(); H.prekresli(); }), pust = (id, co, konec, od) => klep(id, () => { if (jizdy[co].jede()) jizdy[co].stuj(); else { if (hotovo(co, konec)) stav[co] = od; jizdy[co].na(konec); } });
klep('roz-start', () => { if (jizdy.t.jede()) jizdy.t.stuj(); else jizdy.t.na(hotovo('t', STARI) ? 1 : STARI); });
pust('mlh-start', 'vek', DO, OD); pust('hod-start', 'm', MINUT, 0);
H.spust();
