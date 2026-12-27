import { priklady as spolecne } from '../../spolecne/kod/priklady.js';
import { pevne } from '../../spolecne/kod/list.js';
import { moment } from './vypocet.js';
import { uloha2d } from './schema.js';

// Zadání: natočení rotoru ve stupních, směr proudu v cívce a póly magnetu. Hledá se, kam se rotor otočí.
export const LIST = [{ uhel: 60, i: 1, pole: 1 }, { uhel: 60, i: -1, pole: 1 }, { uhel: 125, i: 1, pole: -1 }, { uhel: 125, i: -1, pole: -1 }];
export function nahodny(minule) {
  const vse = [50, 60, 120, 130].flatMap((uhel) => [1, -1].flatMap((i) => [1, -1].map((pole) => ({ uhel, i, pole })))).filter((z) => z.i !== minule.i || z.pole !== minule.pole);
  return vse[Math.floor(Math.random() * vse.length)];
}
// horní konec rotoru je vždy konec A (úhly 0 až 180°), severní pól má při proudu i = +1
export function reseni({ uhel, i, pole }) {
  const u = (uhel * Math.PI) / 180, horni = i > 0 ? 'N' : 'S', opacny = i > 0 ? 'S' : 'N', kam = Math.sign(moment(u, i, { pole })), kde = (z) => ((z === 'N') === pole > 0 ? 'vlevo' : 'vpravo');
  return { u, kam, horni, kroky: [
    `Prsty pravé ruky polož na závity ve směru šipek. Palec ukazuje k severnímu pólu: má ho <b>${i > 0 ? 'horní' : 'dolní'} konec</b> rotoru.`,
    `Horní konec je ${horni}. Přitahuje ho ${opacny} ${kde(opacny)} a odpuzuje ${horni} ${kde(horni)}.`,
    `${kam < 0 ? 'Po směru' : 'Proti směru'} hodinových ručiček`] };
}
const ukaz = (z, hotovo, krok) => {
  const r = reseni(z);
  return {
    zadani: '<div class="cele">Na kterou stranu se rotor otočí?</div>', obrazek: uloha2d({ u: r.u, i: z.i, pole: z.pole, poly: krok > 0, kam: hotovo ? r.kam : 0 }),
    kroky: [pevne(r.kroky[0]), pevne(r.kroky[1]), `<span class="radek vysl"><b>${pevne(r.kroky[2])}</b></span>`],
  };
};
export const priklady = (koren) => spolecne(koren, { LIST, nahodny, ukaz });
